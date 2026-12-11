/* ui/lobby.js — Multiplayer Room Browser, Co-Op Waiting Room, and Host-only Expedition Status UI for Dungeon Knight v2.0.0. */
'use strict';

(function () {
    var net = window.DKNet;
    var mp = window.DKMultiplayer;
    var rooms = [];
    var roster = [];
    var currentRoom = null;
    var lastConnection = null;
    var cachedPing = 0;
    var lastPingRead = 0;
    var waitingCardHidden = false;

    function byId(id) {
        return document.getElementById(id);
    }

    function limitGraphemes(value, max) {
        if (typeof Intl !== 'undefined' && Intl.Segmenter) {
            return Array.from(
                new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(value),
                function (part) {
                    return part.segment;
                }
            )
                .slice(0, max)
                .join('');
        }
        return Array.from(value).slice(0, max).join('');
    }

    function cleanPlayerName(value) {
        value = String(value || 'KNIGHT');
        if (value.normalize) value = value.normalize('NFC');
        try {
            value = value.replace(/[^\p{L}\p{M}\p{N} _-]/gu, '');
        } catch (error) {
            value = value.replace(
                /[^a-z0-9 _\-\u0E00-\u0E7F\u3040-\u30FF\u3400-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF\uFF00-\uFFEF]/gi,
                ''
            );
        }
        return limitGraphemes(value.trim(), 16) || 'KNIGHT';
    }

    function safeName() {
        var field = byId('player-name-input');
        var value = cleanPlayerName(field ? field.value : 'KNIGHT');
        if (field) field.value = value;
        try {
            localStorage.setItem('dungeonKnightPlayerName', value);
        } catch (error) {}
        return value;
    }

    function showScreen(id) {
        ['start-screen', 'room-screen', 'waiting-screen', 'run-setup-screen'].forEach(function (key) {
            var node = byId(key);
            if (node) node.style.display = key === id ? 'flex' : 'none';
        });
        if (typeof v18WakeMenuScene === 'function') v18WakeMenuScene();
    }

    function setSignal(text, state) {
        var node = byId('signal-state');
        if (!node) return;
        node.textContent = text;
        node.setAttribute('data-state', state || '');
    }

    function setNetworkLabel(connection, refreshPing) {
        var pill = byId('network-pill'),
            label = byId('network-text');
        if (!pill || !label) return;
        if (connection) lastConnection = connection;
        connection = connection || lastConnection;
        var state = net ? net.state() : { role: 'local', online: false };
        if (!mp.isMultiplayer() && !state.roomId) {
            pill.style.display = 'none';
            return;
        }
        pill.style.display = 'inline-flex';
        var now = Date.now();
        if (refreshPing || !lastPingRead || now - lastPingRead >= 4000) {
            cachedPing = Math.max(
                0,
                Math.round(Number(state.rttMs) || Number(connection && connection.rttMs) || Number(state.serverRttMs) || 0)
            );
            lastPingRead = now;
        }
        var roleLabel = state.role === 'host' ? 'HOST' : state.role === 'guest' ? 'GUEST' : 'CO-OP';
        var transportLabel = connection && connection.direct ? 'P2P' : 'RELAY';
        label.textContent = roleLabel + ' · ' + transportLabel + ' · ' + (cachedPing ? cachedPing + ' ms' : '-- ms');
        pill.className = !state.online ? 'offline' : connection && connection.direct ? 'direct' : 'relay';
    }

    function refreshModifiersSummary() {
        var container = byId('waiting-modifiers-summary');
        if (!container) return;
        var rm = mp.effectiveRunModifiers();
        var sc = mp.effectiveStartCoins();
        var weaponLabel = 'RUST PISTOL';
        if (rm.startWeapon === 'randomCommon') weaponLabel = 'RANDOM COMMON';
        else if (rm.startWeapon === 'randomRare') weaponLabel = 'RANDOM RARE+';
        else if (rm.startWeapon === 'randomLegendary') weaponLabel = 'RANDOM LEGEND';
        else if (rm.startWeapon === 'randomAny') weaponLabel = 'RANDOM ANY';
        else if (typeof WEAPON_DEFS !== 'undefined' && WEAPON_DEFS[rm.startWeapon]) {
            weaponLabel = WEAPON_DEFS[rm.startWeapon].name;
        }
        var items = [
            ['PRESET', String(rm.preset || 'standard').toUpperCase(), rm.preset && rm.preset !== 'standard'],
            ['ENEMIES', rm.enemyCountPct + '% CNT · ' + rm.enemyHpPct + '% HP · ' + rm.enemySpeedPct + '% SPD', rm.enemyCountPct !== 100 || rm.enemyHpPct !== 100 || rm.enemySpeedPct !== 100],
            ['KNIGHT POWER', 'DMG ' + rm.weaponDamagePct + '% · SPD ' + rm.attackSpeedPct + '% · VIT ' + rm.playerHpPct + '%', rm.weaponDamagePct !== 100 || rm.attackSpeedPct !== 100 || rm.playerHpPct !== 100],
            ['ECONOMY & SHOP', 'COINS ' + rm.coinRatePct + '% · VAR ' + rm.varietyRatePct + '% · SHOP /' + (rm.shopEvery || 5) + 'W', rm.coinRatePct !== 100 || rm.varietyRatePct !== 100 || (rm.shopEvery && Number(rm.shopEvery) !== 5)],
            ['START GEAR', weaponLabel + ' · ' + sc + ' GOLD', rm.startWeapon !== 'rustPistol' || sc > 0]
        ];
        container.textContent = '';
        items.forEach(function (row) {
            var pill = document.createElement('div');
            pill.className = 'run-summary-pill' + (row[2] ? ' is-modified' : '');
            var span = document.createElement('span');
            span.textContent = row[0];
            var strong = document.createElement('strong');
            strong.textContent = row[1];
            pill.appendChild(span);
            pill.appendChild(strong);
            container.appendChild(pill);
        });

        var editBtn = byId('waiting-edit-status-btn');
        var roleNote = byId('waiting-status-role-note');
        var isHost = networkRole === 'host' || networkRole === 'local';
        if (editBtn) {
            editBtn.disabled = false;
            editBtn.textContent = isHost ? 'EDIT GAME STATUS & DIFFICULTY' : 'VIEW HOST GAME STATUS (READ-ONLY)';
        }
        if (roleNote) {
            roleNote.textContent = isHost
                ? 'HOST AUTHORITY · You can customize enemy density, Knight vitality, starting weapon, and coins before starting.'
                : 'GUEST MODE · Only the Host can edit pre-game status. Sandbox is disabled in Multiplayer.';
        }
    }

    function renderWaiting() {
        var node = byId('waiting-party');
        if (!node) return;
        node.textContent = '';
        var list = roster.length
            ? roster
            : [{ id: localPeerId || 'local', slot: 0, name: safeName(), meta: {} }];
        list.forEach(function (member, idx) {
            var slot = member.slot !== undefined ? member.slot : idx;
            var card = document.createElement('div');
            card.className = 'waiting-member';
            var dot = document.createElement('i');
            dot.style.background = PARTY_COLORS[slot] || PARTY_COLORS[3];
            var copy = document.createElement('div');
            var name = document.createElement('strong');
            var isHostSlot = currentRoom ? member.id === currentRoom.hostId : slot === 0;
            name.textContent = (slot + 1) + 'P · ' + (member.name || 'KNIGHT') + (member.id === localPeerId ? ' (YOU)' : '');
            var detail = document.createElement('span');
            detail.textContent = (isHostSlot ? 'ROOM HOST' : 'CO-OP KNIGHT') + ' · INDEPENDENT SHOP & REROLLS';
            copy.appendChild(name);
            copy.appendChild(detail);
            card.appendChild(dot);
            card.appendChild(copy);
            var canKick = !!(net && currentRoom && currentRoom.hostId === localPeerId && member.id && member.id !== localPeerId);
            if (canKick) {
                var kickBtn = document.createElement('button');
                kickBtn.type = 'button';
                kickBtn.className = 'mp-kick-btn';
                kickBtn.textContent = 'KICK';
                kickBtn.addEventListener('click', function (ev) {
                    if (ev && typeof ev.stopPropagation === 'function') ev.stopPropagation();
                    if (net.kickPeer(member.id)) {
                        showToast('KICKED ' + (member.name || 'PLAYER'), '#f39c12');
                    } else {
                        showToast('COULD NOT KICK (NOT CONNECTED)', '#ff6b6b');
                    }
                });
                card.appendChild(kickBtn);
            }
            node.appendChild(card);
        });
        for (var i = list.length; i < 4; i++) {
            var empty = document.createElement('div');
            empty.className = 'waiting-member empty';
            empty.textContent = (i + 1) + 'P · OPEN CO-OP SLOT';
            node.appendChild(empty);
        }
        refreshModifiersSummary();
        renderPauseParty();
    }

    function renderPauseParty() {
        var box = byId('coop-pause-party');
        if (!box) return;
        var isCoop = typeof isOnlineCoop === 'function' && isOnlineCoop();
        if (!isCoop) {
            box.style.display = 'none';
            box.textContent = '';
            return;
        }
        var list = (roster && roster.length) ? roster : [];
        if (!list.length) {
            box.style.display = 'none';
            box.textContent = '';
            return;
        }
        box.style.display = 'flex';
        box.textContent = '';
        var title = document.createElement('div');
        title.className = 'coop-pause-party-title';
        title.textContent = 'CO-OP PARTY' + (currentRoom && currentRoom.id ? ' · ROOM ' + currentRoom.id : '');
        box.appendChild(title);
        var isHost = !!(currentRoom && currentRoom.hostId === localPeerId && networkRole === 'host');
        list.forEach(function (member, idx) {
            var row = document.createElement('div');
            row.className = 'coop-pause-row';
            var dot = document.createElement('i');
            dot.style.background = PARTY_COLORS[member.slot !== undefined ? member.slot : idx] || PARTY_COLORS[0];
            var label = document.createElement('span');
            label.textContent = (member.name || 'KNIGHT') + (member.id === localPeerId ? ' (YOU)' : '');
            row.appendChild(dot);
            row.appendChild(label);
            if (isHost && member.id && member.id !== localPeerId && net) {
                var btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'mp-kick-btn';
                btn.textContent = 'KICK';
                btn.addEventListener('click', function (ev) {
                    if (ev && typeof ev.stopPropagation === 'function') ev.stopPropagation();
                    if (net.kickPeer(member.id)) {
                        showToast('KICKED ' + (member.name || 'PLAYER'), '#f39c12');
                    } else {
                        showToast('COULD NOT KICK (NOT CONNECTED)', '#ff6b6b');
                    }
                });
                row.appendChild(btn);
            }
            box.appendChild(row);
        });
    }

    function enterWaiting(nextRoom, nextRoster) {
        currentRoom = nextRoom || null;
        roster = (nextRoster || []).slice(0, 4);
        var state = net ? net.state() : { role: 'local', peerId: 'local' };
        var name = safeName();
        var role = state.role || 'host';
        var peerId = state.peerId || 'local';
        var me =
            roster.find(function (entry) {
                return entry.id === peerId;
            }) || { slot: 0 };
        var roomMeta = (nextRoom && nextRoom.meta) || state.roomMeta || {};
        mp.configureNetwork({
            role: role,
            peerId: peerId,
            name: name,
            roster: roster,
            runModifiers: roomMeta.runModifiers,
            startCoins: roomMeta.startCoins
        });
        mp.enterLobby({
            role: role,
            peerId: peerId,
            name: name,
            slot: me.slot || 0,
            roster: roster,
            runModifiers: roomMeta.runModifiers,
            startCoins: roomMeta.startCoins
        });
        var titleEl = byId('waiting-title'),
            codeEl = byId('room-code-line'),
            launchBtn = byId('launch-run-btn');
        if (titleEl) titleEl.textContent = 'CO-OP WAITING ROOM · ' + (nextRoom && nextRoom.name ? nextRoom.name : 'PARTY');
        if (codeEl) {
            codeEl.textContent =
                'ROOM CODE: ' +
                ((nextRoom && nextRoom.id) || state.roomId || '------') +
                ' · ' +
                (role === 'host' ? 'YOU ARE HOST' : 'WAITING FOR HOST TO START');
        }
        if (launchBtn) {
            launchBtn.disabled = role === 'guest';
            launchBtn.textContent = role === 'guest' ? 'WAITING FOR HOST…' : '▶ START CO-OP EXPEDITION';
        }
        waitingCardHidden = false;
        var waitingShell = document.querySelector('#waiting-screen .settings-shell');
        if (waitingShell) waitingShell.style.display = '';
        var toggleBtn = byId('waiting-ui-toggle');
        if (toggleBtn) toggleBtn.textContent = 'PRACTICE IN ARENA (HIDE UI)';
        renderWaiting();
        showScreen('waiting-screen');
        setNetworkLabel(null, true);
    }

    function renderRooms() {
        var list = byId('room-list');
        if (!list) return;
        list.textContent = '';
        var open = (rooms || []).filter(function (entry) {
            return entry.state === 'waiting' && entry.players < entry.maxPlayers;
        });
        var serverPing = net ? Math.max(0, Math.round(Number(net.state().serverRttMs) || 0)) : 0;
        if (!open.length) {
            var empty = document.createElement('div');
            empty.className = 'empty-room';
            empty.textContent = 'NO OPEN ROOMS · CLICK "CREATE ROOM" TO HOST A CO-OP EXPEDITION';
            list.appendChild(empty);
            return;
        }
        open.forEach(function (entry) {
            var row = document.createElement('div'),
                copy = document.createElement('div'),
                title = document.createElement('strong'),
                detail = document.createElement('span'),
                join = document.createElement('button');
            row.className = 'room-entry';
            title.textContent = entry.name + ' [' + entry.id + ']';
            var presetName = entry.meta && entry.meta.runModifiers && entry.meta.runModifiers.preset
                ? String(entry.meta.runModifiers.preset).toUpperCase()
                : 'STANDARD';
            detail.textContent =
                entry.players +
                '/' +
                entry.maxPlayers +
                ' PLAYERS · ' +
                presetName +
                ' · ' +
                (serverPing ? serverPing + ' MS' : 'ONLINE');
            copy.appendChild(title);
            copy.appendChild(detail);
            join.className = 'menu-btn v18-play-btn';
            join.textContent = 'JOIN ROOM';
            join.addEventListener('click', function () {
                setSignal('JOINING ' + entry.id + '…', 'busy');
                net.joinRoom(entry.id, { name: safeName() });
            });
            row.appendChild(copy);
            row.appendChild(join);
            list.appendChild(row);
        });
    }

    function readServerUrlInput() {
        var serverInput = byId('server-url-input');
        var customUrl = serverInput ? serverInput.value.trim() : '';
        try {
            if (customUrl) localStorage.setItem('dungeonKnightSignalUrl', customUrl);
            else localStorage.removeItem('dungeonKnightSignalUrl');
        } catch (e) {}
        return customUrl;
    }

    function openMultiplayerBrowser() {
        var name = safeName();
        var customUrl = readServerUrlInput();
        showScreen('room-screen');
        setSignal('CONNECTING…', 'busy');
        net.connect(name, customUrl)
            .then(function () {
                net.updatePresence({});
                net.listRooms();
                setSignal('ONLINE', 'online');
                setNetworkLabel(null, true);
            })
            .catch(function (error) {
                setSignal('SERVER OFFLINE', 'error');
                var list = byId('room-list');
                if (list) {
                    list.textContent = '';
                    var box = document.createElement('div');
                    box.className = 'empty-room';
                    var msg = document.createElement('div');
                    msg.textContent = (error && error.message) ? error.message : 'Room server unreachable.';
                    var hint = document.createElement('div');
                    hint.style.marginTop = '8px';
                    hint.textContent = 'Deploy with "npx wrangler deploy" (Cloudflare Workers Free Plan) or paste your https://dk.horiyamase.workers.dev URL into SIGNAL SERVER above and click REFRESH.';
                    box.appendChild(msg);
                    box.appendChild(hint);
                    list.appendChild(box);
                }
            });
    }

    function bindLobbyEvents() {
        var mpBtn = byId('start-multiplayer-btn');
        if (mpBtn) {
            mpBtn.addEventListener('click', openMultiplayerBrowser);
        }
        var backBtn = byId('room-back-btn');
        if (backBtn) {
            backBtn.addEventListener('click', function () {
                if (mp && typeof mp.enterOfflineMode === 'function') mp.enterOfflineMode();
                else if (net) net.disconnect();
                setNetworkLabel();
                showScreen('start-screen');
            });
        }
        var refreshBtn = byId('refresh-rooms-btn');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', function () {
                openMultiplayerBrowser();
            });
        }
        var lobbyActionBusyUntil = 0;
        var playerNameInput = byId('player-name-input');
        if (playerNameInput) {
            playerNameInput.addEventListener('change', function () {
                var updated = safeName();
                if (net && net.state().online) net.updatePresence({ name: updated });
            });
        }
        var createBtn = byId('create-room-btn');
        if (createBtn) {
            createBtn.addEventListener('click', function () {
                if (Date.now() < lobbyActionBusyUntil) return;
                lobbyActionBusyUntil = Date.now() + 1200;
                var name = safeName();
                var customUrl = readServerUrlInput();
                setSignal('CREATING ROOM…', 'busy');
                net.connect(name, customUrl)
                    .then(function () {
                        net.createRoom(
                            { name: name },
                            {
                                snapshotHz: 30,
                                runModifiers: Object.assign({}, runtimeSettings.runModifiers || {}),
                                startCoins: Math.max(0, Math.floor(Number(runtimeSettings.startCoins) || 0))
                            }
                        );
                    })
                    .catch(function (err) {
                        lobbyActionBusyUntil = 0;
                        setSignal('SERVER OFFLINE', 'error');
                        showToast(err.message || 'Start node server.mjs first', '#ff6b6b');
                    });
            });
        }
        var joinCodeBtn = byId('join-code-btn');
        var joinCodeInput = byId('join-code-input');
        function submitJoinCode() {
            if (Date.now() < lobbyActionBusyUntil) return;
            var code = joinCodeInput ? joinCodeInput.value.trim().toUpperCase() : '';
            if (!code) {
                showToast('ENTER A 6-CHARACTER ROOM CODE', '#f1c40f');
                return;
            }
            lobbyActionBusyUntil = Date.now() + 1200;
            var name = safeName();
            var customUrl = readServerUrlInput();
            setSignal('JOINING ' + code + '…', 'busy');
            net.connect(name, customUrl)
                .then(function () {
                    net.joinRoom(code, { name: name });
                })
                .catch(function (err) {
                    lobbyActionBusyUntil = 0;
                    setSignal('SERVER OFFLINE', 'error');
                    showToast(err.message || 'Could not join room', '#ff6b6b');
                });
        }
        if (joinCodeBtn) {
            joinCodeBtn.addEventListener('click', submitJoinCode);
        }
        if (joinCodeInput) {
            joinCodeInput.addEventListener('keydown', function (ev) {
                if (ev && ev.key === 'Enter') {
                    ev.preventDefault();
                    submitJoinCode();
                }
            });
        }
        var copyCodeBtn = byId('copy-room-code-btn');
        if (copyCodeBtn) {
            copyCodeBtn.addEventListener('click', function () {
                var state = net ? net.state() : {};
                var code = (currentRoom && currentRoom.id) || state.roomId || '';
                if (!code) return;
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(code).then(function () {
                        showToast('ROOM CODE COPIED: ' + code, '#2ecc71');
                    }).catch(function () {
                        showToast('ROOM CODE: ' + code, '#f1c40f');
                    });
                } else {
                    showToast('ROOM CODE: ' + code, '#f1c40f');
                }
            });
        }
        var leaveLobbyBtn = byId('leave-lobby-btn');
        if (leaveLobbyBtn) {
            leaveLobbyBtn.addEventListener('click', function () {
                mp.leaveToMenu();
                setNetworkLabel();
            });
        }
        var editStatusBtn = byId('waiting-edit-status-btn');
        if (editStatusBtn) {
            editStatusBtn.addEventListener('click', function () {
                if (typeof openRunSetup === 'function') {
                    openRunSetup('waiting');
                }
            });
        }
        var launchBtn = byId('launch-run-btn');
        if (launchBtn) {
            launchBtn.addEventListener('click', function () {
                if (networkRole === 'guest') return;
                mp.startRun();
            });
        }
        var toggleUiBtn = byId('waiting-ui-toggle');
        if (toggleUiBtn) {
            toggleUiBtn.addEventListener('click', function () {
                waitingCardHidden = !waitingCardHidden;
                var shell = document.querySelector('#waiting-screen .settings-shell');
                if (shell) shell.style.display = waitingCardHidden ? 'none' : '';
                var scr = byId('waiting-screen');
                if (scr) scr.classList.toggle('waiting-arena-peek', waitingCardHidden);
                toggleUiBtn.textContent = waitingCardHidden ? 'SHOW LOBBY MENU' : 'PRACTICE IN ARENA (HIDE UI)';
            });
        }

        if (net) {
            net.on('ready', function () {
                setSignal('ONLINE', 'online');
                setNetworkLabel(null, true);
                net.listRooms();
            });
            net.on('rooms', function (next) {
                rooms = next || [];
                renderRooms();
            });
            net.on('room', function (event) {
                lobbyActionBusyUntil = 0;
                currentRoom = event.room;
                roster = event.roster || [];
                enterWaiting(currentRoom, roster);
            });
            net.on('roster', function (next) {
                roster = next || [];
                mp.setRoster(roster);
                renderWaiting();
            });
            net.on('data', function (event) {
                mp.handleNetworkMessage(event.from, event.data);
            });
            net.on('connection', function (event) {
                setNetworkLabel(event);
            });
            net.on('server-ping', function () {
                setNetworkLabel(lastConnection, true);
                renderRooms();
            });
            net.on('signal', function (event) {
                setSignal(event.state === 'connected' ? 'ONLINE' : event.state.toUpperCase(), event.state);
                setNetworkLabel();
            });
            net.on('room-update', function (nextRoom) {
                currentRoom = nextRoom;
                if (nextRoom && nextRoom.meta && networkRole === 'guest') {
                    mp.configureNetwork({
                        runModifiers: nextRoom.meta.runModifiers,
                        startCoins: nextRoom.meta.startCoins
                    });
                    refreshModifiersSummary();
                }
            });
            net.on('host-left', function () {
                showToast('THE HOST CLOSED THE CO-OP ROOM', '#ff6b6b');
                mp.leaveToMenu();
                setNetworkLabel();
            });
            net.on('kicked', function () {
                showToast('REMOVED FROM ROOM BY HOST', '#ff6b6b');
                mp.leaveToMenu();
                setNetworkLabel();
            });
            net.on('error', function (error) {
                lobbyActionBusyUntil = 0;
                setSignal(((error && error.message) || 'NETWORK ERROR').toUpperCase(), 'error');
                showToast((error && error.message) || 'Network error', '#ff6b6b');
                if (error && error.code === 'HOST_LEFT') {
                    mp.leaveToMenu();
                    setNetworkLabel();
                }
            });
        }

        try {
            var nameField = byId('player-name-input');
            if (nameField) nameField.value = localStorage.getItem('dungeonKnightPlayerName') || 'KNIGHT';
            var serverField = byId('server-url-input');
            var params = new URLSearchParams(location.search || '');
            var qServer = params.get('server') || params.get('signal') || localStorage.getItem('dungeonKnightSignalUrl') || '';
            if (serverField) {
                if (net && typeof net.wsAddress === 'function') serverField.placeholder = 'Auto (' + net.wsAddress() + ')';
                if (qServer) serverField.value = qServer;
            }
            var qRoom = params.get('room');
            var codeField = byId('join-code-input');
            if (codeField && qRoom) {
                codeField.value = String(qRoom).trim().toUpperCase().slice(0, 6);
                openMultiplayerBrowser();
            }
        } catch (error) {}

        setInterval(function () {
            if (mp.isMultiplayer()) setNetworkLabel(lastConnection, true);
        }, 4000);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bindLobbyEvents);
    } else {
        bindLobbyEvents();
    }

    window.DKLobby = {
        open: openMultiplayerBrowser,
        enterWaiting: enterWaiting,
        refreshModifiersSummary: refreshModifiersSummary,
        setNetworkLabel: setNetworkLabel,
        renderPauseParty: renderPauseParty
    };
}());
