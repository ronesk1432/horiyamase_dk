import { spawn } from 'node:child_process';
import http from 'node:http';
import net from 'node:net';
import crypto from 'node:crypto';
import path from 'node:path';
import { ROOT, createRunner } from './test-harness.mjs';

function httpGet(url) {
    return new Promise((resolve, reject) => {
        http.get(url, res => {
            let body = '';
            res.on('data', c => body += c);
            res.on('end', () => resolve({ status: res.statusCode, body }));
        }).on('error', reject);
    });
}

class TestWS {
    constructor(port) {
        this.port = port;
        this.buf = Buffer.alloc(0);
        this.queue = [];
        this.waiters = [];
    }
    connect() {
        return new Promise((resolve, reject) => {
            const key = crypto.randomBytes(16).toString('base64');
            this.sock = net.connect(this.port, '127.0.0.1', () => {
                this.sock.write(
                    `GET /signal HTTP/1.1\r\nHost: 127.0.0.1:${this.port}\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: ${key}\r\nSec-WebSocket-Version: 13\r\n\r\n`
                );
            });
            let upgraded = false;
            this.sock.on('data', chunk => {
                if (!upgraded) {
                    this.buf = Buffer.concat([this.buf, chunk]);
                    const idx = this.buf.indexOf('\r\n\r\n');
                    if (idx !== -1) {
                        upgraded = true;
                        const rest = this.buf.subarray(idx + 4);
                        this.buf = Buffer.alloc(0);
                        resolve();
                        if (rest.length) this._consume(rest);
                    }
                } else this._consume(chunk);
            });
            this.sock.on('error', reject);
        });
    }
    _consume(chunk) {
        this.buf = Buffer.concat([this.buf, chunk]);
        while (this.buf.length >= 2) {
            const op = this.buf[0] & 0x0f;
            let len = this.buf[1] & 0x7f, off = 2;
            if (len === 126) { if (this.buf.length < 4) return; len = this.buf.readUInt16BE(2); off = 4; }
            else if (len === 127) { if (this.buf.length < 10) return; len = Number(this.buf.readBigUInt64BE(2)); off = 10; }
            if (this.buf.length < off + len) return;
            const text = this.buf.subarray(off, off + len).toString('utf8');
            this.buf = this.buf.subarray(off + len);
            if (op === 1) {
                const msg = text.startsWith('{') ? JSON.parse(text) : text;
                const wIdx = this.waiters.findIndex(w => w.pred(msg));
                if (wIdx >= 0) this.waiters.splice(wIdx, 1)[0].resolve(msg);
                else this.queue.push(msg);
            }
        }
    }
    send(payload) {
        const text = typeof payload === 'string' ? payload : JSON.stringify(payload);
        const body = Buffer.from(text, 'utf8');
        const mask = crypto.randomBytes(4);
        const header = body.length < 126
            ? Buffer.from([0x81, 0x80 | body.length])
            : Buffer.from([0x81, 0x80 | 126, (body.length >> 8) & 0xff, body.length & 0xff]);
        const masked = Buffer.alloc(body.length);
        for (let i = 0; i < body.length; i++) masked[i] = body[i] ^ mask[i % 4];
        this.sock.write(Buffer.concat([header, mask, masked]));
    }
    waitFor(pred, timeoutMs = 3000) {
        const qIdx = this.queue.findIndex(pred);
        if (qIdx >= 0) return Promise.resolve(this.queue.splice(qIdx, 1)[0]);
        return new Promise((resolve, reject) => {
            const timer = setTimeout(() => reject(new Error('WS waitFor timeout')), timeoutMs);
            this.waiters.push({ pred, resolve: (m) => { clearTimeout(timer); resolve(m); } });
        });
    }
    close() { try { this.sock.destroy(); } catch {} }
}

export async function runServerTests() {
    const { test, assert, finish } = createRunner('SERVER & LIVE WEBSOCKET SUITE');
    const PORT = 8779;
    const srv = spawn('node', [path.join(ROOT, 'network', 'server.mjs')], {
        env: { ...process.env, PORT: String(PORT), TURN_URLS: 'turn:test.example:3478', TURN_USERNAME: 'u', TURN_CREDENTIAL: 'p' },
        stdio: 'pipe'
    });

    try {
        for (let i = 0; i < 20; i++) {
            try { await httpGet(`http://127.0.0.1:${PORT}/health`); break; }
            catch { await new Promise(r => setTimeout(r, 100)); }
        }

        await test('HTTP /health, /ice, and /dist/index.html respond cleanly', async () => {
            const h = await httpGet(`http://127.0.0.1:${PORT}/health`);
            const hj = JSON.parse(h.body);
            assert(h.status === 200 && hj.version === '2.0.0' && hj.protocol === 200, `bad health: ${h.body}`);
            const ice = await httpGet(`http://127.0.0.1:${PORT}/ice`);
            const ij = JSON.parse(ice.body);
            assert(ice.status === 200 && ij.iceServers.length >= 3, `bad /ice: ${ice.body}`);
            const rootHtml = await httpGet(`http://127.0.0.1:${PORT}/`);
            assert(rootHtml.status === 200 && rootHtml.body.includes('network/client/bootstrap.js'), 'root index.html missing bootstrap.js');
            const netBoot = await httpGet(`http://127.0.0.1:${PORT}/network/client/bootstrap.js`);
            assert(netBoot.status === 200 && netBoot.body.includes('DKNetworkLoader'), 'network/client/bootstrap.js not served');
            const blockedWorker = await httpGet(`http://127.0.0.1:${PORT}/network/worker/worker.js`);
            assert(blockedWorker.status === 403, 'network/worker/worker.js should be blocked from static serving');
            const dist = await httpGet(`http://127.0.0.1:${PORT}/dist/index.html`);
            assert(dist.status === 200 && dist.body.includes('2.0.0'), 'dist/index.html missing 2.0.0');
            return `v${hj.version}, protocol=${hj.protocol}, iceServers=${ij.iceServers.length}`;
        });

        await test('Live WebSocket handshake, room create/join, relay, ping, keepalive & kick', async () => {
            const wsHost = new TestWS(PORT);
            const wsGuest = new TestWS(PORT);
            await wsHost.connect();
            await wsGuest.connect();

            wsHost.send({ type: 'hello', name: 'HOST', version: '2.0.0', protocol: 200 });
            const w1 = await wsHost.waitFor(m => m.type === 'welcome');
            assert(Array.isArray(w1.iceServers) && w1.iceServers.length >= 3, 'welcome missing iceServers');

            wsGuest.send({ type: 'hello', name: 'GUEST', version: '2.0.0', protocol: 200 });
            const w2 = await wsGuest.waitFor(m => m.type === 'welcome');

            wsHost.send({ type: 'create_room', meta: {}, roomMeta: {} });
            const rc = await wsHost.waitFor(m => m.type === 'room_created');
            wsGuest.send({ type: 'join_room', roomId: rc.room.id, meta: {} });
            const rj = await wsGuest.waitFor(m => m.type === 'room_joined');
            assert(rj.roster.length === 2, 'roster should have 2 players');

            wsHost.send({ type: 'relay', to: w2.peerId, data: { type: 'snapshot', seq: 77 } });
            const rel = await wsGuest.waitFor(m => m.type === 'relay');
            assert(rel.data && rel.data.seq === 77, 'relay payload mismatch');

            wsHost.send('__dk_ka__');
            const ka = await wsHost.waitFor(m => m === '__dk_ka_ack__');
            assert(ka === '__dk_ka_ack__', 'keepalive failed');

            wsHost.send({ type: 'ping', at: Date.now(), sequence: 1 });
            const pa = await wsHost.waitFor(m => m.type === 'ping_ack');
            assert(pa.sequence === 1, 'ping_ack failed');

            wsHost.send({ type: 'kick_peer', targetId: w2.peerId });
            const kicked = await wsGuest.waitFor(m => m.type === 'kicked');
            assert(kicked.type === 'kicked', 'kick_peer failed');

            wsHost.close();
            wsGuest.close();
            return `room=${rc.room.id}, relay+ping+keepalive+kick OK`;
        });
    } finally {
        try { srv.kill('SIGKILL'); } catch {}
    }

    return finish();
}

if (import.meta.url === `file://${process.argv[1]}`) {
    const out = await runServerTests();
    process.exit(out.failed ? 1 : 0);
}
