/* worker.js — Native Cloudflare Workers + SQLite-backed Durable Objects (Free-tier compatible)
 * WebSocket Hibernation room browser, WebRTC signaling, and low-overhead relay for Dungeon Knight v1.9.2.
 */
import { DurableObject } from 'cloudflare:workers';

const MAX_PLAYERS = 4;
const MAX_ROOMS = 250;
const GAME_VERSION = '2.0.0';
const NET_PROTOCOL = 200;
const MAX_MESSAGE_BYTES = 512 * 1024;
const KEEPALIVE_REQ = '__dk_ka__';
const KEEPALIVE_ACK = '__dk_ka_ack__';

const DEFAULT_ICE_SERVERS = [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' }
];

let cachedTurnIce = null;
let cachedTurnExpiresAt = 0;

async function resolveIceServers(env) {
    if (cachedTurnIce && Date.now() < cachedTurnExpiresAt) {
        return cachedTurnIce;
    }
    const base = [...DEFAULT_ICE_SERVERS];
    // Option A: Cloudflare Calls TURN (Free 1,000 GB/mo) via Worker secrets CF_TURN_TOKEN_ID + CF_TURN_API_TOKEN
    if (env && env.CF_TURN_TOKEN_ID && env.CF_TURN_API_TOKEN) {
        try {
            const resp = await fetch(
                `https://rtc.live.cloudflare.com/v1/turn/keys/${env.CF_TURN_TOKEN_ID}/credentials/generate-ice-servers`,
                {
                    method: 'POST',
                    headers: {
                        Authorization: `Bearer ${env.CF_TURN_API_TOKEN}`,
                        'content-type': 'application/json'
                    },
                    body: JSON.stringify({ ttl: 43200 })
                }
            );
            if (resp.ok) {
                const json = await resp.json();
                const list = Array.isArray(json.iceServers) ? json.iceServers : (json.iceServers ? [json.iceServers] : []);
                if (list.length) {
                    cachedTurnIce = [...base, ...list];
                    cachedTurnExpiresAt = Date.now() + 6 * 60 * 60 * 1000;
                    return cachedTurnIce;
                }
            }
        } catch {}
    }
    // Option B: Static TURN server via env.TURN_URLS (comma-separated) + TURN_USERNAME + TURN_CREDENTIAL
    if (env && env.TURN_URLS) {
        const urls = String(env.TURN_URLS).split(',').map((s) => s.trim()).filter(Boolean);
        if (urls.length) {
            const entry = { urls };
            if (env.TURN_USERNAME) entry.username = String(env.TURN_USERNAME);
            if (env.TURN_CREDENTIAL) entry.credential = String(env.TURN_CREDENTIAL);
            cachedTurnIce = [...base, entry];
            cachedTurnExpiresAt = Date.now() + 6 * 60 * 60 * 1000;
            return cachedTurnIce;
        }
    }
    return base;
}

const CORS_HEADERS = {
    'access-control-allow-origin': '*',
    'access-control-allow-methods': 'GET, HEAD, OPTIONS',
    'access-control-allow-headers': 'content-type'
};

function randomId(size = 6) {
    const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const bytes = new Uint8Array(size);
    crypto.getRandomValues(bytes);
    let out = '';
    for (let i = 0; i < size; i += 1) out += alphabet[bytes[i] % alphabet.length];
    return out;
}

function cleanName(value) {
    let cleaned = String(value || 'KNIGHT');
    if (cleaned.normalize) cleaned = cleaned.normalize('NFC');
    try {
        cleaned = cleaned.replace(/[^\p{L}\p{M}\p{N} _-]/gu, '');
    } catch {
        cleaned = cleaned.replace(/[^a-z0-9 _\-\u0E00-\u0E7F\u3040-\u30FF\u3400-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF\uFF00-\uFFEF]/gi, '');
    }
    cleaned = cleaned.trim();
    if (typeof Intl !== 'undefined' && Intl.Segmenter) {
        cleaned = Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(cleaned), (p) => p.segment)
            .slice(0, 16)
            .join('');
    } else {
        cleaned = Array.from(cleaned).slice(0, 16).join('');
    }
    return cleaned || 'KNIGHT';
}

export class DungeonKnightRoom extends DurableObject {
    constructor(ctx, env) {
        super(ctx, env);
        this.rooms = new Map();
        this.liveClients = new Map();

        // Free-tier Hibernation optimization: answer keepalives at edge without waking the DO.
        if (typeof this.ctx.setWebSocketAutoResponse === 'function' && typeof WebSocketRequestResponsePair !== 'undefined') {
            this.ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair(KEEPALIVE_REQ, KEEPALIVE_ACK));
        }

        this.ctx.blockConcurrencyWhile(async () => {
            const saved = await this.ctx.storage.get('rooms');
            if (Array.isArray(saved)) {
                for (const room of saved) {
                    if (room && room.id) this.rooms.set(room.id, room);
                }
            }
            const clients = this.clientMap();
            if (this.pruneRooms(clients)) {
                await this.saveRooms();
            }
        });
    }

    async saveRooms() {
        await this.ctx.storage.put('rooms', Array.from(this.rooms.values()));
    }

    clientMap() {
        const map = new Map();
        for (const ws of this.ctx.getWebSockets()) {
            const meta = ws.deserializeAttachment();
            if (meta && meta.id) map.set(meta.id, { ws, state: meta });
        }
        this.liveClients = map;
        return map;
    }

    getLiveClient(peerId) {
        let entry = this.liveClients.get(peerId);
        if (entry && entry.ws && entry.ws.readyState === 1) return entry;
        this.clientMap();
        return this.liveClients.get(peerId) || null;
    }

    /**
     * Reconcile persisted rooms against live Hibernation WebSockets so crashed/evicted
     * sessions never leave behind ghost rooms or phantom members.
     */
    pruneRooms(clients) {
        let dirty = false;
        for (const [roomId, room] of this.rooms.entries()) {
            const liveMembers = (Array.isArray(room.members) ? room.members : []).filter((id) => clients.has(id));
            if (!clients.has(room.hostId) || liveMembers.length === 0) {
                for (const memberId of liveMembers) {
                    const member = clients.get(memberId);
                    if (member && member.state.roomId === roomId) {
                        member.state.roomId = '';
                        member.ws.serializeAttachment(member.state);
                        this.send(member.ws, { type: 'peer_left', peerId: room.hostId, roster: [] });
                        this.send(member.ws, { type: 'error', code: 'HOST_LEFT', message: 'The host closed the room.' });
                    }
                }
                this.rooms.delete(roomId);
                dirty = true;
            } else if (liveMembers.length !== room.members.length) {
                room.members = liveMembers;
                dirty = true;
            }
        }
        return dirty;
    }

    send(ws, message) {
        try {
            ws.send(typeof message === 'string' ? message : JSON.stringify(message));
            return true;
        } catch {
            return false;
        }
    }

    roomView(room, clients) {
        const host = clients.get(room.hostId);
        return {
            id: room.id,
            hostId: room.hostId,
            name: `${host?.state?.name || room.hostName || 'KNIGHT'}'S ROOM`,
            players: room.members.length,
            maxPlayers: MAX_PLAYERS,
            state: room.state,
            createdAt: room.createdAt,
            meta: room.meta || {}
        };
    }

    roster(room, clients) {
        return room.members.map((memberId, slot) => {
            const member = clients.get(memberId);
            return {
                id: memberId,
                slot,
                name: member?.state?.name || 'KNIGHT',
                meta: member?.state?.meta || {}
            };
        });
    }

    availableRooms(clients) {
        return Array.from(this.rooms.values())
            .sort((a, b) => b.createdAt - a.createdAt)
            .map((room) => this.roomView(room, clients));
    }

    broadcastRoom(room, clients, message, exceptId = '') {
        const encoded = typeof message === 'string' ? message : JSON.stringify(message);
        for (const memberId of room.members) {
            if (memberId === exceptId) continue;
            const entry = clients.get(memberId);
            if (entry) this.send(entry.ws, encoded);
        }
    }

    broadcastRooms(clients) {
        const encoded = JSON.stringify({ type: 'rooms', rooms: this.availableRooms(clients) });
        for (const entry of clients.values()) {
            this.send(entry.ws, encoded);
        }
    }

    async leaveRoom(ws, state, disconnected = false) {
        if (!state.roomId) return false;
        const room = this.rooms.get(state.roomId);
        state.roomId = '';
        ws.serializeAttachment(state);
        if (!room) return false;

        const clients = this.clientMap();
        room.members = room.members.filter((memberId) => memberId !== state.id && clients.has(memberId));

        if (room.hostId === state.id || room.members.length === 0) {
            for (const memberId of room.members) {
                const member = clients.get(memberId);
                if (member) {
                    member.state.roomId = '';
                    member.ws.serializeAttachment(member.state);
                    this.send(member.ws, { type: 'peer_left', peerId: state.id, roster: [] });
                    this.send(member.ws, { type: 'error', code: 'HOST_LEFT', message: 'The host closed the room.' });
                }
            }
            this.rooms.delete(room.id);
        } else {
            this.broadcastRoom(room, clients, {
                type: 'peer_left',
                peerId: state.id,
                roster: this.roster(room, clients)
            });
        }

        if (!disconnected) this.send(ws, { type: 'left' });
        await this.saveRooms();
        this.broadcastRooms(clients);
        return true;
    }

    async fetch(request) {
        if (request.method === 'OPTIONS') {
            return new Response(null, { status: 204, headers: CORS_HEADERS });
        }

        const url = new URL(request.url);
        if (url.pathname === '/ice') {
            const reqOrigin = request.headers.get('Origin') || '';
            const allowedOrigin = this.env && this.env.ALLOWED_ORIGIN ? String(this.env.ALLOWED_ORIGIN).trim() : '';
            if (allowedOrigin && reqOrigin && reqOrigin !== allowedOrigin) {
                return new Response(JSON.stringify({ ok: false, error: 'Forbidden origin' }), { status: 403, headers: { 'content-type': 'application/json; charset=utf-8' } });
            }
            const iceServers = await resolveIceServers(this.env);
            return new Response(JSON.stringify({ ok: true, iceServers }), {
                status: 200,
                headers: {
                    ...CORS_HEADERS,
                    'access-control-allow-origin': allowedOrigin || '*',
                    'content-type': 'application/json; charset=utf-8',
                    'cache-control': 'no-store'
                }
            });
        }

        if (url.pathname === '/health') {
            const clients = this.clientMap();
            if (this.pruneRooms(clients)) {
                await this.saveRooms();
            }
            return new Response(
                JSON.stringify({
                    ok: true,
                    runtime: 'cloudflare-workers',
                    rooms: this.rooms.size,
                    players: clients.size,
                    version: GAME_VERSION,
                    protocol: NET_PROTOCOL
                }),
                {
                    status: 200,
                    headers: {
                        ...CORS_HEADERS,
                        'content-type': 'application/json; charset=utf-8',
                        'cache-control': 'no-store'
                    }
                }
            );
        }

        if (url.pathname === '/signal' && request.headers.get('Upgrade')?.toLowerCase() === 'websocket') {
            const pair = new WebSocketPair();
            const [client, server] = Object.values(pair);
            const clients = this.clientMap();
            let peerId = '';
            do {
                peerId = randomId(8);
            } while (clients.has(peerId));

            this.ctx.acceptWebSocket(server);
            server.serializeAttachment({
                id: peerId,
                name: 'KNIGHT',
                meta: {},
                roomId: '',
                version: '',
                protocol: 0
            });

            return new Response(null, { status: 101, webSocket: client });
        }

        return new Response('Not found', { status: 404, headers: CORS_HEADERS });
    }

    async webSocketMessage(ws, raw) {
        if (typeof raw === 'string') {
            if (raw === KEEPALIVE_REQ) {
                this.send(ws, KEEPALIVE_ACK);
                return;
            }
            if (raw.length > MAX_MESSAGE_BYTES) return;
        } else if (raw && raw.byteLength > MAX_MESSAGE_BYTES) {
            return;
        }

        const state = ws.deserializeAttachment();
        if (!state || !state.id) return;

        let message = null;
        try {
            message = JSON.parse(typeof raw === 'string' ? raw : new TextDecoder().decode(raw));
        } catch {
            return;
        }
        if (!message || typeof message.type !== 'string') return;

        // Fast-path lightweight ping/heartbeat without touching attachment storage
        if (message.type === 'heartbeat') {
            this.send(ws, { type: 'heartbeat_ack', at: message.at || Date.now() });
            return;
        }

        if (message.type === 'ping') {
            this.send(ws, { type: 'ping_ack', at: Number(message.at) || Date.now(), sequence: Number(message.sequence) || 0 });
            return;
        }

        if (message.type === 'hello') {
            state.name = cleanName(message.name);
            state.version = String(message.version || '');
            state.protocol = Number(message.protocol) || 0;
            ws.serializeAttachment(state);
            if (state.version !== GAME_VERSION || state.protocol !== NET_PROTOCOL) {
                this.send(ws, {
                    type: 'error',
                    code: 'VERSION_MISMATCH',
                    message: `Dungeon Knight ${GAME_VERSION} / protocol ${NET_PROTOCOL} is required.`
                });
                return;
            }
            const clients = this.clientMap();
            if (this.pruneRooms(clients)) await this.saveRooms();
            const iceServers = await resolveIceServers(this.env);
            this.send(ws, {
                type: 'welcome',
                peerId: state.id,
                rooms: this.availableRooms(clients),
                iceServers,
                version: GAME_VERSION,
                protocol: NET_PROTOCOL
            });
            return;
        }

        if (message.type === 'list_rooms') {
            const clients = this.clientMap();
            if (this.pruneRooms(clients)) await this.saveRooms();
            this.send(ws, { type: 'rooms', rooms: this.availableRooms(clients) });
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

        if (message.type === 'presence') {
            state.name = cleanName(message.name || state.name);
            state.meta = sanitizeMeta({ ...state.meta, ...sanitizeMeta(message.meta) });
            ws.serializeAttachment(state);
            const room = this.rooms.get(state.roomId);
            if (room && room.hostId === state.id) {
                room.hostName = state.name;
                await this.saveRooms();
            }
            // Build clientMap AFTER serializeAttachment so broadcasts reflect updated name/meta
            const clients = this.clientMap();
            if (room) {
                this.broadcastRoom(room, clients, { type: 'roster', roster: this.roster(room, clients) });
            }
            this.broadcastRooms(clients);
            return;
        }

        if ((message.type === 'create_room' || message.type === 'join_room') && (state.version !== GAME_VERSION || state.protocol !== NET_PROTOCOL)) {
            this.send(ws, { type: 'error', code: 'VERSION_MISMATCH', message: `Dungeon Knight ${GAME_VERSION} is required.` });
            return;
        }

        if (message.type === 'create_room') {
            if (this.rooms.size >= MAX_ROOMS && !this.rooms.has(state.roomId)) {
                this.send(ws, { type: 'error', code: 'SERVER_FULL', message: 'Room capacity reached.' });
                return;
            }
            await this.leaveRoom(ws, state);
            let roomId = '';
            do {
                roomId = randomId(6);
            } while (this.rooms.has(roomId));
            state.meta = sanitizeMeta(message.meta);
            const initialMeta = sanitizeMeta(message.roomMeta);
            const room = {
                id: roomId,
                hostId: state.id,
                hostName: state.name,
                state: 'waiting',
                createdAt: Date.now(),
                members: [state.id],
                meta: { ...initialMeta, snapshotHz: 30 }
            };
            this.rooms.set(roomId, room);
            state.roomId = roomId;
            ws.serializeAttachment(state);
            await this.saveRooms();
            const refreshed = this.clientMap();
            this.send(ws, { type: 'room_created', room: this.roomView(room, refreshed), roster: this.roster(room, refreshed) });
            this.broadcastRooms(refreshed);
            return;
        }

        if (message.type === 'join_room') {
            const preClients = this.clientMap();
            if (this.pruneRooms(preClients)) await this.saveRooms();

            const room = this.rooms.get(String(message.roomId || '').trim().toUpperCase());
            if (!room) {
                this.send(ws, { type: 'error', code: 'ROOM_MISSING', message: 'That room no longer exists.' });
                return;
            }
            if (state.roomId === room.id) {
                this.send(ws, { type: 'room_joined', room: this.roomView(room, preClients), roster: this.roster(room, preClients) });
                return;
            }
            if (room.state !== 'waiting') {
                this.send(ws, { type: 'error', code: 'RUN_STARTED', message: 'That run already started.' });
                return;
            }
            if (room.members.length >= MAX_PLAYERS) {
                this.send(ws, { type: 'error', code: 'ROOM_FULL', message: 'That room is full.' });
                return;
            }
            await this.leaveRoom(ws, state);
            state.meta = sanitizeMeta(message.meta);
            state.roomId = room.id;
            ws.serializeAttachment(state);
            if (!room.members.includes(state.id)) room.members.push(state.id);
            await this.saveRooms();
            const refreshed = this.clientMap();
            const nextRoster = this.roster(room, refreshed);
            this.send(ws, { type: 'room_joined', room: this.roomView(room, refreshed), roster: nextRoster });
            this.broadcastRoom(
                room,
                refreshed,
                { type: 'peer_joined', peer: nextRoster.find((entry) => entry.id === state.id), roster: nextRoster },
                state.id
            );
            this.broadcastRooms(refreshed);
            return;
        }

        if (message.type === 'leave_room') {
            await this.leaveRoom(ws, state);
            return;
        }

        const room = this.rooms.get(state.roomId);
        if (!room) return;

        // O(1) fast-path for high-frequency relay & WebRTC signaling without full WebSocket scan
        if ((message.type === 'signal' || message.type === 'relay') && room.members.includes(message.to)) {
            const target = this.getLiveClient(message.to);
            if (!target) return;
            if (message.type === 'signal') {
                this.send(target.ws, { type: 'signal', from: state.id, data: message.data });
            } else {
                this.send(target.ws, { type: 'relay', from: state.id, data: message.data });
            }
            return;
        }

        const clients = this.clientMap();

        if (message.type === 'update_room' && room.hostId === state.id) {
            room.state = ['waiting', 'run', 'armory', 'cache', 'ended'].includes(message.state) ? message.state : room.state;
            const nextMeta = sanitizeMeta(message.meta);
            room.meta = Object.keys(nextMeta).length
                ? sanitizeMeta({ ...room.meta, ...nextMeta, snapshotHz: room.meta.snapshotHz })
                : room.meta;
            await this.saveRooms();
            this.broadcastRoom(room, clients, { type: 'room_update', room: this.roomView(room, clients) });
            this.broadcastRooms(clients);
            return;
        }

        if (message.type === 'kick_peer' && room.hostId === state.id) {
            const targetId = String(message.targetId || '');
            if (!targetId || targetId === room.hostId || !room.members.includes(targetId)) return;
            room.members = room.members.filter((id) => id !== targetId);
            const target = clients.get(targetId);
            if (target) {
                target.state.roomId = '';
                target.ws.serializeAttachment(target.state);
                this.send(target.ws, { type: 'kicked', roomId: room.id, reason: 'KICKED BY HOST' });
            }
            await this.saveRooms();
            const refreshed = this.clientMap();
            this.broadcastRoom(room, refreshed, {
                type: 'peer_left',
                peerId: targetId,
                kicked: true,
                roster: this.roster(room, refreshed),
            });
            this.broadcastRooms(refreshed);
            return;
        }
    }

    async webSocketClose(ws) {
        const state = ws.deserializeAttachment();
        if (state && state.id) {
            this.liveClients.delete(state.id);
            await this.leaveRoom(ws, state, true);
        }
    }

    async webSocketError(ws) {
        const state = ws.deserializeAttachment();
        if (state && state.id) {
            this.liveClients.delete(state.id);
            await this.leaveRoom(ws, state, true);
        }
    }
}

export default {
    async fetch(request, env) {
        const url = new URL(request.url);
        const path = url.pathname.replace(/\/+$/, '') || '/';

        if (path === '/health' || path === '/signal' || path === '/ice') {
            const id = env.DK_ROOMS.idFromName('global-lobby');
            const stub = env.DK_ROOMS.get(id);
            return stub.fetch(request);
        }

        if (env && env.ASSETS) {
            let response = await env.ASSETS.fetch(request);
            // Prevent bare HTTP 404 on navigation requests (e.g. / or clean paths on *.workers.dev)
            if (response.status === 404 && (request.method === 'GET' || request.method === 'HEAD')) {
                const accept = request.headers.get('Accept') || '';
                const hasExtension = /\.[a-z0-9]+$/i.test(path);
                if (path === '/' || !hasExtension || accept.includes('text/html')) {
                    const indexUrl = new URL('/index.html', url.origin);
                    response = await env.ASSETS.fetch(new Request(indexUrl, request));
                }
            }
            return response;
        }

        // Standalone Worker mode (deployed from network/worker/wrangler.toml without static assets)
        if (path === '/') {
            return new Response(
                JSON.stringify({
                    ok: true,
                    service: 'dungeon-knight-signal',
                    version: GAME_VERSION,
                    protocol: NET_PROTOCOL,
                    endpoints: ['/health', '/ice', '/signal']
                }),
                {
                    status: 200,
                    headers: {
                        ...CORS_HEADERS,
                        'content-type': 'application/json; charset=utf-8',
                        'cache-control': 'no-store'
                    }
                }
            );
        }

        return new Response('Not found', { status: 404, headers: CORS_HEADERS });
    }
};
