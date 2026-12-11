/* network/client/mp-state.js — Multiplayer constants, state, modifiers, RNG, and party roster. */
'use strict';

var DK_GAME_VERSION = '2.0.0';
var DK_NET_PROTOCOL = 200;
var PARTY_COLORS = ['#e74c3c', '#3498db', '#2ecc71', '#f1c40f'];
var NET_SNAPSHOT_HZ = 30;
var NET_SNAPSHOT_FRAMES = 2;
var NET_INPUT_FRAMES = 2;
var NET_RECONCILE_DEADZONE = 1.5;
var NET_RECONCILE_HARD_SNAP = 220;
var NET_STALE_ACTION_MS = 480;
var NET_STALE_MOVE_MS = 650;
var NET_INTERP_MIN_MS = 50;
var NET_INTERP_MAX_MS = 115;
var NET_MAX_EXTRAPOLATE_MS = 100;
var lastPartyHudKey = '';

var lobbyActive = false;
var sceneMode = 'menu';
var guestScene = 'menu';
var localPlayerName = 'KNIGHT';
var runSeed = 0x6d2b79f5;
var worldRng = null;
var lootRng = null;

networkRole = networkRole || 'local';
localPeerId = localPeerId || 'local';
partyRoster = Array.isArray(partyRoster) ? partyRoster : [];
remotePlayers = remotePlayers || Object.create(null);
var remoteInputs = Object.create(null);
var armoryReady = Object.create(null);
var cacheReady = Object.create(null);

/* Client-side prediction & input replay state */
var netInputSeq = 0;
var netLastAckSeq = 0;
var netInputClock = 0;
var netInputAccumSteps = 0;
var netLastInputSignature = '';
var netPendingInputs = [];

/* Adaptive snapshot interpolation & recovery state */
var netSnapshotSeq = 0;
var netLastSnapshotSeq = 0;
var netSnapshotClock = 0;
var netLastSnapshotArrivalMs = 0;
var netInterpDelayMs = 66;
var netSceneRevision = 0;
var netAppliedSceneRevision = -1;
var netWorldRevision = 0;
var netSentWorldRevision = -1;
var netAppliedWorldRevision = -1;
var netBuildSeq = 0;
var netLastRecoveryRequestAt = 0;
var netReconcileCount = 0;
var netRecoveryCount = 0;

var nextBulletNetId = 1;
var nextSlashNetId = 1;
var nextPickupNetId = 1;
var nextFieldNetId = 1;
var nextEffectNetId = 1;
var seenNetEffects = Object.create(null);
var seenNetEffectsOrder = [];
var netPendingEvents = [];
var seenKillIds = Object.create(null);
var seenKillOrder = [];
var seenConsumedBullets = Object.create(null);
var netServerClockOffsetMs = 0;
var netServerClockReady = false;
var netLastRenderServerTime = -Infinity;
var netJitterMs = 10;
var netLastInterArrivalMs = 33;
var netEstimatedRttMs = 60;
var netLastGuestHitSfxMs = 0;
var netDeltaEnemyMeta = Object.create(null);
var netDeltaBulletSeen = Object.create(null);
var netDeltaPickupSeen = Object.create(null);
var netPeerStateSeq = 0;
var netPeerStateClock = 0;
var netPendingGuestHits = [];
var netLastPeerStateSeqByPeer = Object.create(null);

var hostRunModifiers = null;
var hostStartCoins = 0;

function resetMultiplayerRunState() {
    netInputSeq = 0;
    netLastAckSeq = 0;
    netInputClock = 0;
    netInputAccumSteps = 0;
    netLastInputSignature = '';
    netPendingInputs = [];
    netSnapshotClock = 0;
    netSnapshotSeq = 0;
    netLastSnapshotSeq = 0;
    netLastSnapshotArrivalMs = 0;
    netInterpDelayMs = 66;
    netServerClockOffsetMs = 0;
    netServerClockReady = false;
    netLastRenderServerTime = -Infinity;
    netJitterMs = 10;
    netLastInterArrivalMs = 33;
    netAppliedWorldRevision = -1;
    netSentWorldRevision = -1;
    netPeerStateSeq = 0;
    netPeerStateClock = 0;
    netLastPeerStateSeqByPeer = Object.create(null);
    netPendingEvents = [];
    netPendingGuestHits = [];
    seenKillIds = Object.create(null);
    seenKillOrder = [];
    seenNetEffects = Object.create(null);
    seenNetEffectsOrder = [];
    seenConsumedBullets = Object.create(null);
    if (typeof resetNetDeltaCache === 'function') resetNetDeltaCache();
}

function isMultiplayerSession() {
    return !!(lobbyActive || (typeof networkRole === 'string' && networkRole !== 'local'));
}

function isOnlineCoop() {
    return typeof networkRole === 'string' && networkRole !== 'local';
}

function isSandboxAllowed() {
    return !isMultiplayerSession();
}

function canEditRunStatus() {
    return typeof networkRole !== 'string' || networkRole === 'local' || networkRole === 'host';
}

function effectiveRunModifiers() {
    if (networkRole === 'guest' && hostRunModifiers) {
        return Object.assign({}, hostRunModifiers);
    }
    if (runtimeSettings && runtimeSettings.runModifiers) {
        return Object.assign({}, runtimeSettings.runModifiers);
    }
    return {
        preset: 'standard',
        enemyCountPct: 100,
        enemyHpPct: 100,
        enemySpeedPct: 100,
        eliteRatePct: 100,
        weaponDamagePct: 100,
        attackSpeedPct: 100,
        playerHpPct: 100,
        coinRatePct: 100,
        dropRatePct: 100,
        varietyRatePct: 100,
        startWeapon: 'rustPistol',
        shopEvery: 5
    };
}

function effectiveStartCoins() {
    if (networkRole === 'guest') {
        return Math.max(0, Math.floor(Number(hostStartCoins) || 0));
    }
    return Math.max(0, Math.floor(Number(runtimeSettings && runtimeSettings.startCoins) || 0));
}

function resetRunRandom(seed) {
    var D = window.DKDeterminism;
    if (!D) return;
    runSeed = (Number(seed) >>> 0) || D.seedFrom(Date.now(), Math.random(), localPeerId || 'local');
    worldRng = new D.Stream(runSeed, 'world');
    lootRng = new D.Stream(runSeed, 'loot');
}

function playerShopStream(peerId, waveNum, rerolls) {
    var D = window.DKDeterminism;
    if (!D) return null;
    var s = D.seedFrom(runSeed, 'shop191', String(peerId || localPeerId || 'local'), Number(waveNum) || 0, Number(rerolls) || 0);
    return new D.Stream(s, 'shop');
}

function withDeterministicShopRandom(peerId, waveNum, rerolls, fn) {
    var stream = playerShopStream(peerId, waveNum, rerolls);
    if (!stream || typeof fn !== 'function') return typeof fn === 'function' ? fn() : undefined;
    var savedRandom = Math.random;
    Math.random = function () { return stream.next(); };
    try {
        return fn(stream);
    } finally {
        Math.random = savedRandom;
    }
}

function partyCount() {
    return Math.max(1, partyPlayers().length);
}

function coopSpawnMultiplier() {
    var count = partyCount();
    return count <= 1 ? 1 : 1 + (count - 1) * 0.28;
}

function coopEnemyHpMultiplier() {
    var count = partyCount();
    return count <= 1 ? 1 : 1 + (count - 1) * 0.35;
}

function nearestLivingPlayer(x, y) {
    var list = partyPlayers(),
        best = null,
        bestDist = Infinity;
    for (var i = 0; i < list.length; i++) {
        var m = list[i];
        if (!m || m.downed || m.hp <= 0) continue;
        var d = Math.hypot(m.x - x, m.y - y);
        if (d < bestDist) {
            bestDist = d;
            best = m;
        }
    }
    return best || mainPlayer || player;
}

function walletFor(member) {
    if (!member) return 0;
    if (member === (mainPlayer || player)) return Math.max(0, Math.floor(Number(coins) || 0));
    return Math.max(0, Math.floor(Number(member.walletCoins) || 0));
}

function setWallet(member, amount) {
    var val = Math.max(0, Math.floor(Number(amount) || 0));
    if (!member) return val;
    member.walletCoins = val;
    if (member === (mainPlayer || player)) coins = val;
    return val;
}

function addWallet(member, delta) {
    if (!member) return 0;
    return setWallet(member, walletFor(member) + (Number(delta) || 0));
}

function configureMemberProfile(member, opts) {
    if (!member) return null;
    opts = opts || {};
    var slot = clamp(Math.floor(Number(opts.slot) || 0), 0, 3);
    member.slot = slot;
    member.netId = String(opts.netId || opts.id || member.netId || 'local');
    member.playerName = String(opts.name || member.playerName || 'KNIGHT');
    member.color = opts.color || PARTY_COLORS[slot] || PARTY_COLORS[0];
    member.downed = !!opts.downed;
    member.reviveProgress = Number(opts.reviveProgress) || 0;
    member.armoryReady = !!opts.armoryReady;
    member.cacheReady = !!opts.cacheReady;
    if (member.walletCoins === undefined) {
        member.walletCoins = opts.coins !== undefined ? Number(opts.coins) || 0 : (member === mainPlayer ? coins : 0);
    }
    return member;
}

function applyRunModifiersToMember(member, rm) {
    if (!member) return;
    rm = rm || effectiveRunModifiers();
    member.runModifiers185 = Object.assign({}, rm);
    var vitMult = clamp((Number(rm.playerHpPct) || 100) / 100, 0.5, 3);
    member.maxHp = Math.max(1, Math.round(10 * vitMult * 2) / 2);
    member.hp = member.maxHp;
    member.maxArmor = Math.max(0, Math.round(6 * vitMult * 2) / 2);
    member.armor = member.maxArmor;

    var sw = rm.startWeapon || 'rustPistol';
    var chosenId = 'rustPistol';
    if (sw !== 'rustPistol') {
        var allWeaponIds = Object.keys(WEAPON_DEFS);
        if (WEAPON_DEFS[sw]) chosenId = sw;
        else {
            var stream = playerShopStream(member.netId || 'local', 0, 0);
            var pickFrom = function (pool) {
                if (!pool.length) return chosenId;
                return stream ? stream.pick(pool) : pool[0];
            };
            if (sw === 'randomCommon') {
                chosenId = pickFrom(allWeaponIds.filter(function (id) { return WEAPON_DEFS[id].rarity === 'common' || WEAPON_DEFS[id].rarity === 'uncommon'; }));
            } else if (sw === 'randomRare') {
                chosenId = pickFrom(allWeaponIds.filter(function (id) { return WEAPON_DEFS[id].rarity === 'rare' || WEAPON_DEFS[id].rarity === 'epic'; }));
            } else if (sw === 'randomLegendary') {
                chosenId = pickFrom(allWeaponIds.filter(function (id) { return WEAPON_DEFS[id].rarity === 'legendary' || WEAPON_DEFS[id].rarity === 'mythical'; }));
            } else if (sw === 'randomAny') {
                chosenId = pickFrom(allWeaponIds);
            }
        }
    }
    if (WEAPON_DEFS[chosenId]) {
        member.inventory = [weaponCopy(chosenId)];
        member.weaponIndex = 0;
        member.weapon = member.inventory[0];
    }
}

function setPartyRoster(roster) {
    if (!remotePlayers) remotePlayers = Object.create(null);
    partyRoster = (roster || []).slice(0, 4);
    var live = Object.create(null);
    partyRoster.forEach(function (entry, idx) {
        if (!entry || !entry.id) return;
        live[entry.id] = true;
        var slot = entry.slot !== undefined ? entry.slot : idx;
        var color = PARTY_COLORS[slot] || PARTY_COLORS[3];
        if (entry.id === localPeerId) {
            if (mainPlayer) {
                configureMemberProfile(mainPlayer, {
                    netId: entry.id,
                    name: entry.name || localPlayerName,
                    slot: slot,
                    color: color
                });
            }
            return;
        }
        var remote = remotePlayers[entry.id];
        if (!remote && (gameActive || lobbyActive)) {
            remote = new Player((slot - 1.5) * 72, lobbyActive ? 180 : 40);
            configureMemberProfile(remote, {
                netId: entry.id,
                name: entry.name || 'KNIGHT',
                slot: slot,
                color: color,
                coins: effectiveStartCoins()
            });
            applyRunModifiersToMember(remote, effectiveRunModifiers());
            remotePlayers[entry.id] = remote;
        } else if (remote) {
            configureMemberProfile(remote, {
                netId: entry.id,
                name: entry.name || remote.playerName,
                slot: slot,
                color: color
            });
        }
    });
    Object.keys(remotePlayers).forEach(function (id) {
        if (!live[id]) {
            delete remotePlayers[id];
            delete remoteInputs[id];
            delete armoryReady[id];
            delete cacheReady[id];
        }
    });
    updatePartyHud();
    if (networkRole === 'host' && shopMode) maybeFinishArmory();
    if (networkRole === 'host' && cacheMode) maybeFinishCache();
    if (networkRole === 'host' && gameActive && !shopMode && !cacheMode && !lobbyActive) {
        var remaining = partyPlayers();
        if (remaining.length && remaining.every(function (m) { return m && m.downed; })) {
            endGame();
        }
    }
}

function localOverlaysBlockingInput() {
    if (inventoryOpen || controlsCustomizing) return true;
    var checkIds = ['pause-screen', 'settings-screen', 'wiki-screen', 'sandbox-screen', 'run-setup-screen', 'cache-screen', 'shop-room-ui', 'room-screen'];
    for (var i = 0; i < checkIds.length; i++) {
        var node = el(checkIds[i]);
        if (node && node.style.display !== 'none' && node.style.display !== '') return true;
    }
    var waitNode = el('waiting-screen');
    if (waitNode && waitNode.style.display !== 'none' && waitNode.style.display !== '' && !waitNode.classList.contains('waiting-arena-peek')) {
        return true;
    }
    return false;
}

function localInputState() {
    var me = mainPlayer || player;
    if (!me || me.downed || localOverlaysBlockingInput()) {
        return {
            dx: 0,
            dy: 0,
            angle: me ? me.angle : 0,
            fire: false,
            dash: false,
            switch: false,
            ability: false,
            reload: false
        };
    }
    var dx = 0, dy = 0;
    if (keys.w) dy -= 1;
    if (keys.s) dy += 1;
    if (keys.a) dx -= 1;
    if (keys.d) dx += 1;
    if (joystick.active) {
        dx = joystick.x;
        dy = joystick.y;
    }
    var len = Math.hypot(dx, dy);
    if (len > 1) { dx /= len; dy /= len; }

    var aim = me.angle || 0;
    if (!touchMode && !runtimeSettings.pcAutoAim) {
        var wx = mouse.x / currentZoom + camera.x,
            wy = mouse.y / currentZoom + camera.y;
        aim = Math.atan2(wy - me.y, wx - me.x);
    } else {
        var aimTarget = typeof closestEnemy === 'function' ? closestEnemy(me.x, me.y, 520) : null;
        if (aimTarget) aim = Math.atan2(aimTarget.y - me.y, aimTarget.x - me.x);
        else if (dx || dy) aim = Math.atan2(dy, dx);
    }
    return {
        dx: dx,
        dy: dy,
        angle: aim,
        fire: !!(mouse.down || buttons.fire),
        dash: !!(keys.space || buttons.dash),
        switch: !!(keys.q || buttons.switch),
        ability: !!(keys.e || buttons.ability),
        reload: !!keys.r
    };
}

function sanitizeNetworkInput(input) {
    input = input || {};
    var dx = clamp(Number(input.dx) || 0, -1, 1),
        dy = clamp(Number(input.dy) || 0, -1, 1),
        len = Math.hypot(dx, dy);
    if (len > 1) { dx /= len; dy /= len; }
    return {
        dx: dx,
        dy: dy,
        angle: isFinite(input.angle) ? Number(input.angle) : 0,
        fire: !!input.fire,
        dash: !!input.dash,
        switch: !!input.switch,
        ability: !!input.ability,
        reload: !!input.reload,
        seq: Math.max(0, Math.floor(Number(input.seq) || 0)),
        sceneRevision: Math.max(0, Math.floor(Number(input.sceneRevision) || 0)),
        receivedAt: performance.now()
    };
}

function networkInputSignature(input) {
    return [
        Math.round((Number(input.dx) || 0) * 10),
        Math.round((Number(input.dy) || 0) * 10),
        Math.round((Number(input.angle) || 0) * 20),
        input.fire ? 1 : 0,
        input.dash ? 1 : 0,
        input.switch ? 1 : 0,
        input.ability ? 1 : 0,
        input.reload ? 1 : 0
    ].join(':');
}

