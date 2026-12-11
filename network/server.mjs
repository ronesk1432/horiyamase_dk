import http from 'node:http';
import { createHash, randomBytes } from 'node:crypto';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const port = Number(process.env.PORT || 8080);
const clients = new Map();
const rooms = new Map();
const MAX_PLAYERS = 4;
const GAME_VERSION = '2.0.0';
const NET_PROTOCOL = 200;
const MAX_MESSAGE_BYTES = 512 * 1024;
const MAX_RELAY_BUFFER = 512 * 1024;
const KEEPALIVE_REQ = '__dk_ka__';
const KEEPALIVE_ACK = '__dk_ka_ack__';
const DEFAULT_ICE_SERVERS = [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' }
];

function localIceServers() {
    const base = [...DEFAULT_ICE_SERVERS];
    if (process.env.TURN_URLS) {
        const urls = String(process.env.TURN_URLS).split(',').map((u) => u.trim()).filter(Boolean);
        if (urls.length) {
            const entry = { urls };
            if (process.env.TURN_USERNAME) entry.username = process.env.TURN_USERNAME;
            if (process.env.TURN_CREDENTIAL) entry.credential = process.env.TURN_CREDENTIAL;
            base.push(entry);
        }
    }
    return base;
}

const MIME = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.mjs': 'text/javascript; charset=utf-8',
    '.cjs': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.md': 'text/markdown; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.ttf': 'font/ttf',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2'
};

function id(size = 6) {
    const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const bytes = randomBytes(size);
    let out = '';
    for (let i = 0; i < size; i += 1) out += alphabet[bytes[i] % alphabet.length];
    return out;
}

function cleanName(value) {
    let cleaned = String(value || 'KNIGHT');
    if (cleaned.normalize) cleaned = cleaned.normalize('NFC');
    try { cleaned = cleaned.replace(/[^\p{L}\p{M}\p{N} _-]/gu, ''); }
    catch { cleaned = cleaned.replace(/[^a-z0-9 _\-\u0E00-\u0E7F\u3040-\u30FF\u3400-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF\uFF00-\uFFEF]/gi, ''); }
    cleaned = cleaned.trim();
    if (typeof Intl !== 'undefined' && Intl.Segmenter) {
        cleaned = Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(cleaned), (part) => part.segment).slice(0, 16).join('');
    } else cleaned = Array.from(cleaned).slice(0, 16).join('');
    return cleaned || 'KNIGHT';
}

function roomView(room) {
    const host = clients.get(room.hostId);
    return {
        id: room.id,
        hostId: room.hostId,
        name: `${host?.name || room.hostName || 'KNIGHT'}'S ROOM`,
        players: room.members.length,
        maxPlayers: MAX_PLAYERS,
        state: room.state,
        createdAt: room.createdAt,
        meta: room.meta || {}
    };
}

function roster(room) {
    return room.members.map((memberId, slot) => {
        const member = clients.get(memberId);
        return { id: memberId, slot, name: member?.name || 'KNIGHT', meta: member?.meta || {} };
    });
}

function availableRooms() {
    return [...rooms.values()].sort((a, b) => b.createdAt - a.createdAt).map(roomView);
}

function encodeFrame(payload, opcode = 1) {
    const body = Buffer.isBuffer(payload) ? payload : Buffer.from(String(payload));
    let header;
    if (body.length < 126) {
        header = Buffer.from([0x80 | opcode, body.length]);
    } else if (body.length < 65536) {
        header = Buffer.allocUnsafe(4);
        header[0] = 0x80 | opcode;
        header[1] = 126;
        header.writeUInt16BE(body.length, 2);
    } else {
        header = Buffer.allocUnsafe(10);
        header[0] = 0x80 | opcode;
        header[1] = 127;
        header.writeBigUInt64BE(BigInt(body.length), 2);
    }
    return Buffer.concat([header, body]);
}

function send(client, message, options = {}) {
    if (!client || client.socket.destroyed) return false;
    if (options.droppable && client.socket.writableLength > MAX_RELAY_BUFFER) return false;
    try {
        const text = typeof message === 'string' ? message : JSON.stringify(message);
        client.socket.write(encodeFrame(text));
        return true;
    } catch {
        return false;
    }
}

function broadcastRoom(room, message, exceptId = '') {
    const encoded = typeof message === 'string' ? message : JSON.stringify(message);
    room.members.forEach((memberId) => {
        if (memberId !== exceptId) send(clients.get(memberId), encoded);
    });
}

function broadcastRooms() {
    const encoded = JSON.stringify({ type: 'rooms', rooms: availableRooms() });
    clients.forEach((client) => send(client, encoded));
}

function leaveRoom(client, disconnected = false) {
    if (!client.roomId) return;
    const room = rooms.get(client.roomId);
    client.roomId = '';
    if (!room) return;
    room.members = room.members.filter((memberId) => memberId !== client.id);
    if (room.hostId === client.id || room.members.length === 0) {
        room.members.forEach((memberId) => {
            const member = clients.get(memberId);
            if (member) member.roomId = '';
            send(member, { type: 'peer_left', peerId: client.id, roster: [] });
            send(member, { type: 'error', code: 'HOST_LEFT', message: 'The host closed the room.' });
        });
        rooms.delete(room.id);
    } else {
        broadcastRoom(room, { type: 'peer_left', peerId: client.id, roster: roster(room) });
    }
    if (!disconnected) send(client, { type: 'left' });
    broadcastRooms();
}

function handleMessage(client, message) {
    if (!message || typeof message.type !== 'string') return;
    client.lastSeen = Date.now();
    if (message.type === 'heartbeat') {
        send(client, { type: 'heartbeat_ack', at: message.at || client.lastSeen });
        return;
    }
    if (message.type === 'ping') {
        send(client, { type: 'ping_ack', at: Number(message.at) || client.lastSeen, sequence: Number(message.sequence) || 0 });
        return;
    }
    if (message.type === 'hello') {
        client.name = cleanName(message.name);
        client.version = String(message.version || '');
        client.protocol = Number(message.protocol) || 0;
        if (client.version !== GAME_VERSION || client.protocol !== NET_PROTOCOL) {
            send(client, {
                type: 'error',
                code: 'VERSION_MISMATCH',
                message: `Dungeon Knight ${GAME_VERSION} / protocol ${NET_PROTOCOL} is required.`
            });
            return;
        }
        send(client, {
            type: 'welcome',
            peerId: client.id,
            rooms: availableRooms(),
            iceServers: localIceServers(),
            version: GAME_VERSION,
            protocol: NET_PROTOCOL
        });
        return;
    }
    const sanitizeMeta = (raw) => {
        if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
        try {
            const json = JSON.stringify(raw);
            if (json.length <= 1024) return JSON.parse(json);
        } catch {}
        return {};
    };
    if (message.type === 'list_rooms') {
        send(client, { type: 'rooms', rooms: availableRooms() });
        return;
    }
    if (message.type === 'presence') {
        client.name = cleanName(message.name || client.name);
        client.meta = sanitizeMeta({ ...client.meta, ...sanitizeMeta(message.meta) });
        const room = rooms.get(client.roomId);
        if (room) {
            if (room.hostId === client.id) room.hostName = client.name;
            broadcastRoom(room, { type: 'roster', roster: roster(room) });
        }
        broadcastRooms();
        return;
    }
    if ((message.type === 'create_room' || message.type === 'join_room') && (client.version !== GAME_VERSION || client.protocol !== NET_PROTOCOL)) {
        send(client, { type: 'error', code: 'VERSION_MISMATCH', message: `Dungeon Knight ${GAME_VERSION} is required.` });
        return;
    }
    if (message.type === 'create_room') {
        if (rooms.size >= 250 && !rooms.has(client.roomId)) {
            send(client, { type: 'error', code: 'SERVER_FULL', message: 'Room capacity reached.' });
            return;
        }
        leaveRoom(client);
        let roomId;
        do { roomId = id(6); } while (rooms.has(roomId));
        client.meta = sanitizeMeta(message.meta);
        const initialMeta = sanitizeMeta(message.roomMeta);
        const room = {
            id: roomId,
            hostId: client.id,
            hostName: client.name,
            state: 'waiting',
            createdAt: Date.now(),
            members: [client.id],
            meta: { ...initialMeta, snapshotHz: 30 }
        };
        rooms.set(roomId, room);
        client.roomId = roomId;
        send(client, { type: 'room_created', room: roomView(room), roster: roster(room) });
        broadcastRooms();
        return;
    }
    if (message.type === 'join_room') {
        const room = rooms.get(String(message.roomId || '').trim().toUpperCase());
        if (!room) {
            send(client, { type: 'error', code: 'ROOM_MISSING', message: 'That room no longer exists.' });
            return;
        }
        if (client.roomId === room.id) {
            send(client, { type: 'room_joined', room: roomView(room), roster: roster(room) });
            return;
        }
        if (room.state !== 'waiting') {
            send(client, { type: 'error', code: 'RUN_STARTED', message: 'That run already started.' });
            return;
        }
        if (room.members.length >= MAX_PLAYERS) {
            send(client, { type: 'error', code: 'ROOM_FULL', message: 'That room is full.' });
            return;
        }
        leaveRoom(client);
        client.meta = sanitizeMeta(message.meta);
        client.roomId = room.id;
        if (!room.members.includes(client.id)) room.members.push(client.id);
        const nextRoster = roster(room);
        send(client, { type: 'room_joined', room: roomView(room), roster: nextRoster });
        broadcastRoom(room, { type: 'peer_joined', peer: nextRoster.find((entry) => entry.id === client.id), roster: nextRoster }, client.id);
        broadcastRooms();
        return;
    }
    if (message.type === 'leave_room') {
        leaveRoom(client);
        return;
    }
    const room = rooms.get(client.roomId);
    if (!room) return;
    if (message.type === 'update_room' && room.hostId === client.id) {
        room.state = ['waiting', 'run', 'armory', 'cache', 'ended'].includes(message.state) ? message.state : room.state;
        const nextMeta = sanitizeMeta(message.meta);
        room.meta = Object.keys(nextMeta).length
            ? sanitizeMeta({ ...room.meta, ...nextMeta, snapshotHz: room.meta.snapshotHz })
            : room.meta;
        broadcastRoom(room, { type: 'room_update', room: roomView(room) });
        broadcastRooms();
        return;
    }
    if (message.type === 'kick_peer' && room.hostId === client.id) {
        const targetId = String(message.targetId || '');
        if (!targetId || targetId === room.hostId || !room.members.includes(targetId)) return;
        room.members = room.members.filter((id) => id !== targetId);
        const target = clients.get(targetId);
        if (target) {
            target.roomId = '';
            send(target, { type: 'kicked', roomId: room.id, reason: 'KICKED BY HOST' });
        }
        broadcastRoom(room, { type: 'peer_left', peerId: targetId, kicked: true, roster: roster(room) });
        broadcastRooms();
        return;
    }
    if ((message.type === 'signal' || message.type === 'relay') && room.members.includes(message.to)) {
        const target = clients.get(message.to);
        if (!target) return;
        if (message.type === 'signal') send(target, { type: 'signal', from: client.id, data: message.data });
        else send(target, { type: 'relay', from: client.id, data: message.data }, { droppable: !!message.droppable });
    }
}

function consumeFrames(client, chunk) {
    if (client.buffer.length + chunk.length > MAX_MESSAGE_BYTES * 2) { client.socket.destroy(); return; }
    client.buffer = Buffer.concat([client.buffer, chunk]);
    while (client.buffer.length >= 2) {
        const first = client.buffer[0], second = client.buffer[1];
        const fin = (first & 0x80) !== 0, opcode = first & 0x0f, masked = (second & 0x80) !== 0;
        let length = second & 0x7f, offset = 2;
        if (length === 126) {
            if (client.buffer.length < 4) return;
            length = client.buffer.readUInt16BE(2);
            offset = 4;
        } else if (length === 127) {
            if (client.buffer.length < 10) return;
            const big = client.buffer.readBigUInt64BE(2);
            if (big > BigInt(MAX_MESSAGE_BYTES)) { client.socket.destroy(); return; }
            length = Number(big);
            offset = 10;
        }
        if (length > MAX_MESSAGE_BYTES) { client.socket.destroy(); return; }
        const maskLength = masked ? 4 : 0;
        if (client.buffer.length < offset + maskLength + length) return;
        const mask = masked ? client.buffer.subarray(offset, offset + 4) : null;
        offset += maskLength;
        const payload = Buffer.from(client.buffer.subarray(offset, offset + length));
        client.buffer = client.buffer.subarray(offset + length);
        if (mask) for (let i = 0; i < payload.length; i += 1) payload[i] ^= mask[i % 4];
        if (opcode === 8) { client.socket.end(encodeFrame('', 8)); return; }
        if (opcode === 9) { client.socket.write(encodeFrame(payload, 10)); continue; }
        if (opcode === 10) continue;
        let text = '';
        if (opcode === 1 || opcode === 0) {
            if (opcode === 1) client.fragChunks = [payload];
            else if (client.fragChunks) client.fragChunks.push(payload);
            else continue;
            if (!fin) {
                const fragLen = client.fragChunks.reduce((n, b) => n + b.length, 0);
                if (fragLen > MAX_MESSAGE_BYTES) { client.socket.destroy(); return; }
                continue;
            }
            const fullPayload = client.fragChunks.length === 1 ? client.fragChunks[0] : Buffer.concat(client.fragChunks);
            client.fragChunks = null;
            text = fullPayload.toString('utf8');
        } else {
            continue;
        }
        if (text === KEEPALIVE_REQ) {
            client.lastSeen = Date.now();
            send(client, KEEPALIVE_ACK);
            continue;
        }
        try { handleMessage(client, JSON.parse(text)); } catch {}
    }
}

async function serveFile(request, response) {
    if (request.method === 'OPTIONS') {
        response.writeHead(204, { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'GET, HEAD, OPTIONS' });
        response.end();
        return;
    }
    const requestUrl = new URL(request.url, `http://${request.headers.host || 'localhost'}`);
    if (requestUrl.pathname === '/ice') {
        response.writeHead(200, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'access-control-allow-origin': '*' });
        response.end(JSON.stringify({ ok: true, iceServers: localIceServers() }));
        return;
    }
    if (requestUrl.pathname === '/health') {
        response.writeHead(200, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'access-control-allow-origin': '*' });
        response.end(JSON.stringify({ ok: true, runtime: 'node', rooms: rooms.size, players: clients.size, version: GAME_VERSION, protocol: NET_PROTOCOL }));
        return;
    }
    const rawPath = requestUrl.pathname === '/' ? '/index.html' : requestUrl.pathname;
    const safePath = normalize(decodeURIComponent(rawPath)).replace(/^(\.\.(\/|\\|$))+/, '');
    let target = resolve(join(root, safePath));
    if (requestUrl.pathname === '/') {
        try { await stat(target); } catch { target = resolve(join(root, 'dist', 'index.html')); }
    }
    if (target !== root && !target.startsWith(root + sep)) {
        response.writeHead(403);
        response.end('Forbidden');
        return;
    }
    const relPath = target.slice(root.length + 1).replace(/\\/g, '/');
    const allowedStatic = relPath === 'index.html' || relPath === 'dist/index.html' || relPath.startsWith('src/') || relPath.startsWith('assets/') || relPath.startsWith('network/client/');
    if (!allowedStatic) {
        response.writeHead(403, { 'content-type': 'text/plain; charset=utf-8' });
        response.end('Forbidden');
        return;
    }
    try {
        const info = await stat(target);
        const filePath = info.isDirectory() ? join(target, 'index.html') : target;
        const content = await readFile(filePath);
        response.writeHead(200, {
            'content-type': MIME[extname(filePath)] || 'application/octet-stream',
            'cache-control': 'no-cache'
        });
        response.end(content);
    } catch {
        response.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
        response.end('Not found');
    }
}

const server = http.createServer((request, response) => {
    serveFile(request, response);
});

server.on('upgrade', (request, socket) => {
    const requestUrl = new URL(request.url, `http://${request.headers.host || 'localhost'}`);
    const key = request.headers['sec-websocket-key'];
    if (requestUrl.pathname !== '/signal' || !key) {
        socket.destroy();
        return;
    }
    const accept = createHash('sha1').update(`${key}258EAFA5-E914-47DA-95CA-C5AB0DC85B11`).digest('base64');
    socket.write([
        'HTTP/1.1 101 Switching Protocols',
        'Upgrade: websocket',
        'Connection: Upgrade',
        `Sec-WebSocket-Accept: ${accept}`,
        '\r\n'
    ].join('\r\n'));
    socket.setNoDelay(true);
    let clientId;
    do { clientId = id(8); } while (clients.has(clientId));
    const client = {
        id: clientId,
        name: 'KNIGHT',
        meta: {},
        roomId: '',
        version: '',
        protocol: 0,
        socket,
        buffer: Buffer.alloc(0),
        lastSeen: Date.now()
    };
    clients.set(client.id, client);
    socket.on('data', (chunk) => consumeFrames(client, chunk));
    const disconnect = () => {
        if (!clients.has(client.id)) return;
        clients.delete(client.id);
        leaveRoom(client, true);
    };
    socket.on('close', disconnect);
    socket.on('error', disconnect);
});

setInterval(() => {
    const cutoff = Date.now() - 90000;
    clients.forEach((client) => {
        if (client.lastSeen < cutoff) client.socket.destroy();
    });
}, 30000).unref();

server.listen(port, () => {
    console.log(`Dungeon Knight v${GAME_VERSION} Co-Op Server running at http://localhost:${port}`);
});
