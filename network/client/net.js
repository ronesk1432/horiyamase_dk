/* net/net.js — WebRTC P2P data channels + Cloudflare Workers WebSocket signaling/relay client for Dungeon Knight v2.0.0. */
'use strict';

(function () {
    var KEEPALIVE_REQ = '__dk_ka__';
    var KEEPALIVE_ACK = '__dk_ka_ack__';
    var MAX_RELAY_BUFFER = 128 * 1024;
    var MAX_DIRECT_BUFFER = 64 * 1024;

    var listeners = Object.create(null);
    var socket = null;
    var peerId = '';
    var hostId = '';
    var roomId = '';
    var role = 'local';
    var displayName = 'KNIGHT';
    var peers = new Map();
    var roomRoster = [];
    var roomState = 'menu';
    var roomMeta = {};
    var reconnectTimer = 0;
    var reconnectAttempts = 0;
    var heartbeatTimer = 0;
    var serverPingTimer = 0;
    var serverRttMs = 0;
    var serverPingSequence = 0;
    var manualClose = false;
    var signalUrl = '';
    var transportStats = {
        sentState: 0,
        sentControl: 0,
        droppedState: 0,
        relayFallbacks: 0,
        lastPacketBytes: 0
    };
    var rtcSupported = typeof RTCPeerConnection !== 'undefined';
    var iceServers = window.DK_ICE_SERVERS || [
        { urls: 'stun:stun.l.google.com:19302' },
        { urls: 'stun:stun1.l.google.com:19302' }
    ];

    function on(type, handler) {
        (listeners[type] || (listeners[type] = [])).push(handler);
        return function () {
            listeners[type] = (listeners[type] || []).filter(function (fn) {
                return fn !== handler;
            });
        };
    }

    function emit(type, detail) {
        (listeners[type] || []).slice().forEach(function (handler) {
            try {
                handler(detail);
            } catch (error) {
                console.error('[DKNet]', type, error);
            }
        });
    }

    function safeParse(value) {
        if (value && typeof value === 'object') return value;
        if (typeof value !== 'string') return null;
        try {
            return JSON.parse(value);
        } catch (error) {
            return null;
        }
    }

    function serializeNetworkPayload(value) {
        return typeof value === 'string' ? value : JSON.stringify(value);
    }

    function limitGraphemes(value, max) {
        if (typeof Intl !== 'undefined' && Intl.Segmenter) {
            return Array.from(
                new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(value),
                function (part) { return part.segment; }
            ).slice(0, max).join('');
        }
        return Array.from(value).slice(0, max).join('');
    }

    function cleanPlayerName(value) {
        value = String(value || 'KNIGHT');
        if (value.normalize) value = value.normalize('NFC');
        try {
            value = value.replace(/[^\p{L}\p{M}\p{N} _-]/gu, '');
        } catch (error) {
            value = value.replace(/[^a-z0-9 _\-\u0E00-\u0E7F\u3040-\u30FF\u3400-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF\uFF00-\uFFEF]/gi, '');
        }
        return limitGraphemes(value.trim(), 16) || 'KNIGHT';
    }

    function isLocalHost(host) {
        return /^(localhost|127\.\d+\.\d+\.\d+|0\.0\.0\.0|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+|dk\.test)(:\d+)?$/i.test(
            String(host || '').trim()
        );
    }

    function isStaticOnlyHost(host) {
        return /\.(github\.io|pages\.dev|netlify\.app|vercel\.app)$/i.test(String(host || '').trim());
    }

    function normalizeSignalUrl(raw) {
        raw = String(raw || '').trim();
        if (!raw) return '';
        raw = raw.replace(/[?#].*$/, '').replace(/\/index\.html$/i, '').replace(/\/+$/, '');
        var hasScheme = /^[a-z]+:\/\//i.test(raw);
        var hostPart = raw.replace(/^[a-z]+:\/\//i, '').split('/')[0];
        var forceSecure =
            (typeof location !== 'undefined' && location.protocol === 'https:' && !isLocalHost(hostPart)) ||
            /\.(trycloudflare\.com|cloudflare\.com|workers\.dev|pages\.dev|onrender\.com|railway\.app|fly\.dev)$/i.test(hostPart);
        if (/^wss?:\/\//i.test(raw)) {
            var wsFixed = forceSecure ? raw.replace(/^ws:\/\//i, 'wss://') : raw;
            return wsFixed + (/\/signal$/i.test(wsFixed) ? '' : '/signal');
        }
        if (/^https?:\/\//i.test(raw)) {
            var fromHttp = raw.replace(/^http/i, 'ws');
            if (forceSecure) fromHttp = fromHttp.replace(/^ws:\/\//i, 'wss://');
            return fromHttp + (/\/signal$/i.test(fromHttp) ? '' : '/signal');
        }
        var scheme = forceSecure || !isLocalHost(hostPart) ? 'wss://' : 'ws://';
        if (!hasScheme && isLocalHost(hostPart)) scheme = 'ws://';
        return scheme + raw + (/\/signal$/i.test(raw) ? '' : '/signal');
    }

    function wsAddress() {
        if (signalUrl) return normalizeSignalUrl(signalUrl);
        if (typeof window !== 'undefined' && window.DK_SIGNAL_URL) {
            return normalizeSignalUrl(window.DK_SIGNAL_URL);
        }
        try {
            var params = new URLSearchParams(location.search || '');
            var qServer = params.get('server') || params.get('signal');
            if (qServer) return normalizeSignalUrl(qServer);
        } catch (e) {}
        if (location.protocol === 'file:' || !location.host) {
            return 'ws://localhost:8080/signal';
        }
        if (isStaticOnlyHost(location.hostname)) {
            try {
                var saved = localStorage.getItem('dungeonKnightSignalUrl');
                if (saved) return normalizeSignalUrl(saved);
            } catch (e) {}
            return normalizeSignalUrl('https://dk.horiyamase.workers.dev');
        }
        return (location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/signal';
    }

    function stopHeartbeat() {
        if (heartbeatTimer) clearInterval(heartbeatTimer);
        if (serverPingTimer) clearInterval(serverPingTimer);
        heartbeatTimer = 0;
        serverPingTimer = 0;
    }

    function sampleServerPing() {
        sendSignal({ type: 'ping', at: Date.now(), sequence: ++serverPingSequence }, { droppable: true });
    }

    function startHeartbeat() {
        stopHeartbeat();
        // Use Cloudflare Hibernation auto-response keepalive string so idle rooms burn zero DO duration
        heartbeatTimer = setInterval(function () {
            if (socket && socket.readyState === WebSocket.OPEN) {
                try { socket.send(KEEPALIVE_REQ); } catch (e) {}
            }
        }, 25000);
        sampleServerPing();
        // Measure RTT periodically (every 8s to stay ultra-lightweight on Cloudflare Free Plan)
        serverPingTimer = setInterval(sampleServerPing, 8000);
    }

    function sendSignal(message, options) {
        if (!socket || socket.readyState !== WebSocket.OPEN) return false;
        if (options && options.droppable && socket.bufferedAmount > MAX_RELAY_BUFFER) return false;
        try {
            var wire = typeof message === 'string' ? message : serializeNetworkPayload(message);
            transportStats.lastPacketBytes = wire.length;
            socket.send(wire);
            return true;
        } catch (error) {
            return false;
        }
    }

    function connect(name, customUrl) {
        displayName = cleanPlayerName(name || displayName);
        if (customUrl !== undefined) signalUrl = String(customUrl || '').trim();
        var address = wsAddress();
        if (!address) {
            emit('error', { code: 'SERVER_REQUIRED', message: 'Online rooms require a Cloudflare Worker or local server.' });
            return Promise.reject(new Error('Online rooms require a server.'));
        }
        if (socket && socket.readyState === WebSocket.OPEN && socket._dkAddress === address) {
            sendSignal({ type: 'presence', name: displayName });
            return Promise.resolve();
        }
        clearTimeout(reconnectTimer);
        reconnectTimer = 0;
        if (socket) {
            var oldSocket = socket;
            socket = null;
            try { oldSocket.close(); } catch (e) {}
        }
        manualClose = false;
        return new Promise(function (resolve, reject) {
            var settled = false;
            var ws;
            try {
                ws = new WebSocket(address);
                ws._dkAddress = address;
                socket = ws;
            } catch (error) {
                reject(error);
                return;
            }
            ws.addEventListener('open', function () {
                if (ws !== socket) return;
                reconnectAttempts = 0;
                sendSignal({ type: 'hello', name: displayName, version: '2.0.0', protocol: 200 });
                startHeartbeat();
                if (!settled) {
                    settled = true;
                    resolve();
                }
                emit('signal', { state: 'connected', address: address });
            });
            ws.addEventListener('message', function (event) {
                if (ws !== socket) return;
                if (event.data === KEEPALIVE_ACK) return;
                var message = safeParse(event.data);
                if (message) handleSignal(message);
            });
            ws.addEventListener('close', function () {
                if (ws !== socket) return;
                socket = null;
                stopHeartbeat();
                serverRttMs = 0;
                emit('signal', { state: 'disconnected' });
                if (!settled) {
                    settled = true;
                    reject(new Error('Could not reach the room server at ' + address + '.'));
                }
                if (!manualClose) {
                    reconnectAttempts = Math.min(reconnectAttempts + 1, 6);
                    var delay = Math.min(5000, 1000 * Math.pow(1.4, reconnectAttempts - 1));
                    clearTimeout(reconnectTimer);
                    reconnectTimer = setTimeout(function () {
                        connect(displayName, signalUrl).catch(function () {});
                    }, delay);
                }
            });
            ws.addEventListener('error', function () {
                if (ws !== socket) return;
                emit('signal', { state: 'error' });
            });
        });
    }

    function handleSignal(message) {
        if (message.type === 'welcome') {
            var hasActiveDirectPeer = false;
            if (roomId && peerId) {
                peers.forEach(function (entry) {
                    if (entry && entry.direct) hasActiveDirectPeer = true;
                });
            }
            if (!hasActiveDirectPeer) {
                peerId = message.peerId;
            }
            if (Array.isArray(message.iceServers) && message.iceServers.length) {
                iceServers = message.iceServers;
            }
            emit('rooms', message.rooms || []);
            emit('ready', { peerId: peerId });
            if (!hasActiveDirectPeer && roomId && role === 'guest' && roomState === 'waiting') {
                joinRoom(roomId, { name: displayName });
            }
        } else if (message.type === 'heartbeat_ack') {
            return;
        } else if (message.type === 'ping_ack') {
            var sample = Math.max(0, Date.now() - (Number(message.at) || Date.now()));
            serverRttMs = serverRttMs ? Math.round(serverRttMs * 0.65 + sample * 0.35) : Math.round(sample);
            emit('server-ping', { rttMs: serverRttMs, sequence: message.sequence || 0 });
            return;
        } else if (message.type === 'rooms') {
            emit('rooms', message.rooms || []);
        } else if (message.type === 'room_created' || message.type === 'room_joined') {
            roomId = message.room.id;
            hostId = message.room.hostId;
            role = peerId === hostId ? 'host' : 'guest';
            roomRoster = message.roster || [];
            roomState = message.room.state || 'waiting';
            roomMeta = (message.room && message.room.meta) || {};
            emit('room', { room: message.room, roster: roomRoster.slice(), role: role });
        } else if (message.type === 'peer_joined') {
            mergeRoster(message.roster || []);
            emit('roster', roomRoster.slice());
            if (role === 'host' && message.peer && message.peer.id !== peerId) createPeer(message.peer.id, true);
        } else if (message.type === 'peer_left') {
            closePeer(message.peerId);
            mergeRoster(message.roster || []);
            emit('roster', roomRoster.slice());
            if (message.peerId === hostId) emit('host-left', {});
        } else if (message.type === 'kicked') {
            Array.from(peers.keys()).forEach(closePeer);
            roomId = '';
            hostId = '';
            role = 'local';
            roomRoster = [];
            roomState = 'menu';
            roomMeta = {};
            emit('kicked', { reason: message.reason || 'KICKED BY HOST' });
        } else if (message.type === 'roster') {
            mergeRoster(message.roster || []);
            emit('roster', roomRoster.slice());
        } else if (message.type === 'room_update') {
            roomState = message.room.state;
            roomMeta = (message.room && message.room.meta) || roomMeta;
            emit('room-update', message.room);
        } else if (message.type === 'signal') {
            acceptSignal(message.from, message.data);
        } else if (message.type === 'relay') {
            var relayed = safeParse(message.data);
            if (relayed) emit('data', { from: message.from, data: relayed, transport: 'relay' });
        } else if (message.type === 'error') {
            emit('error', message);
        }
    }

    function mergeRoster(next) {
        roomRoster = next.slice(0, 4);
        var known = new Set(roomRoster.map(function (entry) { return entry.id; }));
        Array.from(peers.keys()).forEach(function (id) {
            if (!known.has(id)) closePeer(id);
        });
    }

    function createPeer(id, initiator) {
        if (!rtcSupported || !id || id === peerId) return null;
        if (peers.has(id)) return peers.get(id);
        var pc;
        try {
            pc = new RTCPeerConnection({ iceServers: iceServers, iceCandidatePoolSize: 4 });
        } catch (error) {
            pc = new RTCPeerConnection({ iceServers: iceServers });
        }
        var entry = {
            id: id,
            pc: pc,
            channel: null,
            controlChannel: null,
            stateChannel: null,
            direct: false,
            createdAt: Date.now(),
            pendingCandidates: [],
            statsTimer: 0,
            rttMs: 0,
            availableOutgoingBitrate: 0
        };
        peers.set(id, entry);
        pc.addEventListener('icecandidate', function (event) {
            if (event.candidate) sendSignal({ type: 'signal', to: id, data: { candidate: event.candidate } });
        });
        pc.addEventListener('connectionstatechange', function () {
            entry.direct = pc.connectionState === 'connected' && hasOpenChannel(entry);
            if (pc.connectionState === 'failed' || pc.connectionState === 'closed' || pc.connectionState === 'disconnected') {
                entry.direct = false;
                if (
                    role === 'host' &&
                    pc.connectionState === 'failed' &&
                    typeof pc.restartIce === 'function' &&
                    !entry._iceRestarting
                ) {
                    entry._iceRestarting = true;
                    try {
                        pc.restartIce();
                        pc.createOffer({ iceRestart: true })
                            .then(function (offer) { return pc.setLocalDescription(offer); })
                            .then(function () {
                                sendSignal({ type: 'signal', to: id, data: { description: pc.localDescription } });
                            })
                            .catch(function () {})
                            .finally(function () {
                                setTimeout(function () { entry._iceRestarting = false; }, 4000);
                            });
                    } catch (e) {
                        entry._iceRestarting = false;
                    }
                }
            }
            emitConnection();
        });
        pc.addEventListener('datachannel', function (event) {
            attachChannel(entry, event.channel);
        });
        if (initiator) {
            attachChannel(entry, pc.createDataChannel('dungeon-control', { ordered: true }));
            attachChannel(entry, pc.createDataChannel('dungeon-state', { ordered: false, maxRetransmits: 0 }));
            pc.createOffer()
                .then(function (offer) { return pc.setLocalDescription(offer); })
                .then(function () {
                    sendSignal({ type: 'signal', to: id, data: { description: pc.localDescription } });
                })
                .catch(function (error) {
                    emit('error', { code: 'RTC_OFFER', message: error.message });
                });
        }
        emitConnection();
        return entry;
    }

    function hasOpenChannel(entry) {
        return !!(
            (entry.controlChannel && entry.controlChannel.readyState === 'open') ||
            (entry.stateChannel && entry.stateChannel.readyState === 'open')
        );
    }

    function samplePeerStats(entry) {
        if (!entry || !entry.pc || typeof entry.pc.getStats !== 'function') return;
        entry.pc.getStats()
            .then(function (report) {
                report.forEach(function (stat) {
                    if (
                        stat.type !== 'candidate-pair' ||
                        (stat.state && stat.state !== 'succeeded') ||
                        (!stat.nominated && stat.selected === false)
                    ) return;
                    if (isFinite(stat.currentRoundTripTime))
                        entry.rttMs = Math.max(0, Math.round(stat.currentRoundTripTime * 1000));
                    if (isFinite(stat.availableOutgoingBitrate))
                        entry.availableOutgoingBitrate = Math.max(0, Math.round(stat.availableOutgoingBitrate));
                });
                emitConnection();
            })
            .catch(function () {});
    }

    function startPeerStats(entry) {
        if (entry.statsTimer) return;
        samplePeerStats(entry);
        entry.statsTimer = setInterval(function () { samplePeerStats(entry); }, 3000);
    }

    function directBufferLimit(entry) {
        if (
            (entry.rttMs && entry.rttMs > 240) ||
            (entry.availableOutgoingBitrate && entry.availableOutgoingBitrate < 900000)
        ) return 32 * 1024;
        return MAX_DIRECT_BUFFER;
    }

    function attachChannel(entry, channel) {
        var kind = channel.label === 'dungeon-state' ? 'state' : 'control';
        if (kind === 'state') entry.stateChannel = channel;
        else entry.controlChannel = channel;
        entry.channel = entry.controlChannel || entry.stateChannel;
        channel.binaryType = 'arraybuffer';
        channel.bufferedAmountLowThreshold = kind === 'state' ? 32 * 1024 : 128 * 1024;
        channel.addEventListener('open', function () {
            entry.direct = true;
            startPeerStats(entry);
            emitConnection();
            emit('peer-open', { peerId: entry.id, channel: kind });
        });
        channel.addEventListener('close', function () {
            entry.direct = hasOpenChannel(entry);
            emitConnection();
        });
        channel.addEventListener('message', function (event) {
            var payload = safeParse(event.data);
            if (payload) emit('data', { from: entry.id, data: payload, transport: 'direct-' + kind });
        });
    }

    function acceptSignal(from, data) {
        if (!rtcSupported) return;
        var entry = peers.get(from) || createPeer(from, false);
        if (!entry) return;
        if (data.description) {
            entry.pc.setRemoteDescription(data.description)
                .then(function () {
                    var queued = entry.pendingCandidates.splice(0);
                    queued.forEach(function (candidate) {
                        entry.pc.addIceCandidate(candidate).catch(function () {});
                    });
                    if (data.description.type !== 'offer') return null;
                    return entry.pc.createAnswer()
                        .then(function (answer) { return entry.pc.setLocalDescription(answer); })
                        .then(function () {
                            sendSignal({ type: 'signal', to: from, data: { description: entry.pc.localDescription } });
                        });
                })
                .catch(function (error) {
                    emit('error', { code: 'RTC_DESCRIPTION', message: error.message });
                });
        } else if (data.candidate) {
            if (entry.pc.remoteDescription) entry.pc.addIceCandidate(data.candidate).catch(function () {});
            else entry.pendingCandidates.push(data.candidate);
        }
    }

    function emitConnection() {
        var entries = Array.from(peers.values()),
            direct = entries.filter(function (entry) { return entry.direct; }).length,
            rttSamples = entries.map(function (entry) { return entry.rttMs; }).filter(function (v) { return v > 0; }),
            bitrateSamples = entries.map(function (entry) { return entry.availableOutgoingBitrate; }).filter(function (v) { return v > 0; });
        emit('connection', {
            direct: direct,
            total: Math.max(peers.size, role === 'guest' ? 1 : 0),
            fallback: direct < peers.size,
            rttMs: rttSamples.length
                ? Math.round(rttSamples.reduce(function (s, v) { return s + v; }, 0) / rttSamples.length)
                : 0,
            availableOutgoingBitrate: bitrateSamples.length ? Math.min.apply(Math, bitrateSamples) : 0
        });
    }

    function sendToPeer(id, payload, options) {
        if (!id || id === peerId) return false;
        var entry = peers.get(id);
        var droppable = !!(options && options.droppable);
        var bulk = !!(options && options.bulk);
        if (entry) {
            var preferred = droppable ? entry.stateChannel : entry.controlChannel;
            var fallback = droppable && !bulk ? entry.controlChannel : null;
            var channel =
                preferred && preferred.readyState === 'open'
                    ? preferred
                    : fallback && fallback.readyState === 'open'
                      ? fallback
                      : null;
            if (channel) {
                if (droppable && channel.bufferedAmount > directBufferLimit(entry)) {
                    transportStats.droppedState++;
                    return false;
                }
                try {
                    var serialized = typeof payload === 'string' ? payload : serializeNetworkPayload(payload);
                    transportStats.lastPacketBytes = serialized.length;
                    channel.send(serialized);
                    if (droppable) transportStats.sentState++;
                    else transportStats.sentControl++;
                    return true;
                } catch (error) {}
            }
        }
        // Fallback to WebSocket relay — pass raw object so JSON is serialized ONCE (zero double-escaping)
        transportStats.relayFallbacks++;
        return sendSignal({ type: 'relay', to: id, data: payload, droppable: droppable }, options);
    }

    function sendToHost(payload, options) {
        if (role === 'host') {
            emit('data', { from: peerId, data: payload, transport: 'local' });
            return true;
        }
        return sendToPeer(hostId, payload, options);
    }

    function broadcast(payload, options) {
        if (role !== 'host') return false;
        roomRoster.forEach(function (member) {
            if (member.id !== peerId) sendToPeer(member.id, payload, options);
        });
        return true;
    }

    function closePeer(id) {
        var entry = peers.get(id);
        if (!entry) return;
        try { if (entry.controlChannel) entry.controlChannel.close(); } catch (error) {}
        try { if (entry.stateChannel && entry.stateChannel !== entry.controlChannel) entry.stateChannel.close(); } catch (error) {}
        try { entry.pc.close(); } catch (error) {}
        if (entry.statsTimer) clearInterval(entry.statsTimer);
        peers.delete(id);
        emitConnection();
    }

    function listRooms() { return sendSignal({ type: 'list_rooms' }); }
    function createRoom(meta, rMeta) { return sendSignal({ type: 'create_room', meta: meta || {}, roomMeta: rMeta || {} }); }
    function joinRoom(id, meta) { return sendSignal({ type: 'join_room', roomId: id, meta: meta || {} }); }
    function updatePresence(meta) { return sendSignal({ type: 'presence', name: displayName, meta: meta || {} }); }
    function updateRoom(state, meta) {
        if (role !== 'host') return false;
        roomState = state || roomState;
        if (meta && typeof meta === 'object') roomMeta = Object.assign({}, roomMeta, meta);
        return sendSignal({ type: 'update_room', state: roomState, meta: meta || {} });
    }
    function leaveRoom() {
        sendSignal({ type: 'leave_room' });
        Array.from(peers.keys()).forEach(closePeer);
        roomId = '';
        hostId = '';
        role = 'local';
        roomRoster = [];
        roomState = 'menu';
        roomMeta = {};
        emit('left', {});
    }

    function disconnect() {
        manualClose = true;
        clearTimeout(reconnectTimer);
        reconnectTimer = 0;
        stopHeartbeat();
        serverRttMs = 0;
        leaveRoom();
        if (socket) {
            var oldSocket = socket;
            socket = null;
            try { oldSocket.close(); } catch (e) {}
        }
        peerId = '';
    }

    window.DKNet = {
        on: on,
        wsAddress: wsAddress,
        connect: connect,
        disconnect: disconnect,
        listRooms: listRooms,
        createRoom: createRoom,
        joinRoom: joinRoom,
        leaveRoom: leaveRoom,
        kickPeer: function (targetId) {
            if (role !== 'host' || !targetId || targetId === peerId) return false;
            var tid = String(targetId);
            // Send direct P2P kick notice as fallback in case signaling WebSocket lags or reconnects
            var sentDirect = sendToPeer(tid, { type: 'control', action: 'kicked', reason: 'KICKED BY HOST' }, { droppable: false });
            var sentSignal = sendSignal({ type: 'kick_peer', targetId: tid });
            if (sentDirect || sentSignal) {
                setTimeout(function () { closePeer(tid); }, 120);
                return true;
            }
            return false;
        },
        updatePresence: updatePresence,
        updateRoom: updateRoom,
        send: sendToPeer,
        sendToHost: sendToHost,
        broadcast: broadcast,
        setSignalUrl: function (url) { signalUrl = String(url || '').trim(); },
        getSignalUrl: function () { return signalUrl; },
        setIceServers: function (servers) { if (Array.isArray(servers) && servers.length) iceServers = servers; },
        state: function () {
            var entries = Array.from(peers.values()),
                rtt = entries.map(function (e) { return e.rttMs; }).filter(function (v) { return v > 0; });
            return {
                peerId: peerId,
                hostId: hostId,
                roomId: roomId,
                role: role,
                name: displayName,
                roster: roomRoster.slice(),
                roomState: roomState,
                roomMeta: Object.assign({}, roomMeta),
                rtcSupported: rtcSupported,
                online: !!(socket && socket.readyState === WebSocket.OPEN),
                directPeers: entries.filter(function (e) { return e.direct; }).length,
                totalPeers: entries.length,
                serverRttMs: serverRttMs,
                rttMs: rtt.length
                    ? Math.round(rtt.reduce(function (s, v) { return s + v; }, 0) / rtt.length)
                    : serverRttMs,
                transport: Object.assign({}, transportStats)
            };
        }
    };
}());
