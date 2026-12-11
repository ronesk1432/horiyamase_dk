import { createGameVM, createRunner } from './test-harness.mjs';

function runCoopScenario({ rttMs, jitterMs, dropRate, durationFrames = 240 }) {
    const host = createGameVM('HOST');
    const guest = createGameVM('GUEST');

    let netSeed = 2026;
    const netRand = () => {
        netSeed = (Math.imul(netSeed, 1664525) + 1013904223) >>> 0;
        return netSeed / 4294967296;
    };

    const wire = [];
    let droppedSnaps = 0, sentSnaps = 0, sentEvents = 0, snapBytesTotal = 0, maxSnapBytes = 0;
    const CLOCK_SKEW = 54321;

    function enqueue(sender, receiver, fromId, payload, options = {}) {
        const serialized = JSON.stringify(payload);
        const bytes = serialized.length;
        const droppable = !!options.droppable;
        if (payload.type === 'snapshot') {
            sentSnaps++;
            snapBytesTotal += bytes;
            if (bytes > maxSnapBytes) maxSnapBytes = bytes;
            if (droppable && netRand() < dropRate) {
                droppedSnaps++;
                return false;
            }
        }
        if (payload.type === 'events') sentEvents++;
        const oneWay = rttMs * 0.5 + (netRand() * 2 - 1) * jitterMs;
        const senderElapsed = sender === host ? sender.getNow() : sender.getNow() - CLOCK_SKEW;
        wire.push({ deliverElapsed: senderElapsed + Math.max(4, oneWay), receiver, fromId, data: JSON.parse(serialized) });
        return true;
    }

    host.ctx.window.DKNet = {
        state: () => ({ peerId: 'H1', hostId: 'H1', role: 'host', rttMs, serverRttMs: rttMs, directPeers: 1, totalPeers: 1 }),
        broadcast: (payload, opts) => enqueue(host, guest, 'H1', payload, opts),
        send: (to, payload, opts) => enqueue(host, guest, 'H1', payload, opts),
        sendToHost: (payload) => host.ctx.DKMultiplayer.handleNetworkMessage('H1', payload),
        updateRoom: () => {},
        disconnect: () => {}
    };
    guest.ctx.window.DKNet = {
        state: () => ({ peerId: 'G1', hostId: 'H1', role: 'guest', rttMs, serverRttMs: rttMs, directPeers: 1, totalPeers: 1 }),
        broadcast: () => false,
        send: () => false,
        sendToHost: (payload, opts) => enqueue(guest, host, 'G1', payload, opts),
        updateRoom: () => {},
        disconnect: () => {}
    };

    const roster = [
        { id: 'H1', slot: 0, name: 'HOST_KNIGHT' },
        { id: 'G1', slot: 1, name: 'GUEST_KNIGHT' }
    ];
    host.ctx.DKMultiplayer.configureNetwork({ role: 'host', peerId: 'H1', name: 'HOST_KNIGHT', roster });
    guest.ctx.DKMultiplayer.configureNetwork({ role: 'guest', peerId: 'G1', name: 'GUEST_KNIGHT', roster });
    host.ctx.DKMultiplayer.startRun();

    guest.setNow(host.getNow() + CLOCK_SKEW);
    const DT = 1000 / 60;
    const prevEnemies = new Map();
    const prevBullets = new Map();
    const prevBulletVel = new Map();
    const seenGuestDeaths = new Set();

    let enemyMaxJump = 0, enemyTeleports = 0, bulletMaxExcess = 0, bulletReversals = 0;
    let maxParticles = 0, maxEffects = 0, maxTimedFields = 0, maxVisualOffset = 0;

    for (let f = 0; f < durationFrames; f++) {
        host.advanceNow(DT);
        guest.advanceNow(DT);
        const elapsed = host.getNow();

        for (let i = wire.length - 1; i >= 0; i--) {
            if (wire[i].deliverElapsed <= elapsed) {
                const pkt = wire.splice(i, 1)[0];
                pkt.receiver.ctx.DKMultiplayer.handleNetworkMessage(pkt.fromId, pkt.data);
            }
        }

        if (f === 10) {
            guest.run('runtimeSettings.pcAutoAim = true; keys.d = true; mouse.down = true;');
            host.run("spawnField(60, 0, 95, 'chrono', 360); spawnField(-60, 40, 80, 'fire', 360);");
        }
        if (f === 50) guest.run('keys.space = true;');
        if (f === 54) guest.run('keys.space = false; keys.d = false; keys.w = true;');
        if (f === 90) host.run("if (enemies[0]) damageEnemy(enemies[0], 9999, { direct: true, crit: true, sourceId: 'rustPistol' }); if (enemies[1]) damageEnemy(enemies[1], 9999, { direct: true, sourceId: 'rustPistol' });");
        if (f === 140) guest.run('keys.w = false; keys.a = true; keys.space = true;');
        if (f === 144) guest.run('keys.space = false;');
        if (f === 180) host.run("if (enemies[0]) damageEnemy(enemies[0], 9999, { direct: true, crit: true, sourceId: 'rustPistol' });");
        if (f === durationFrames - 14) guest.run('mouse.down = false;');

        host.run(`advanceTime18(${DT});`);
        guest.run(`if (gameActive) advanceTime18(${DT});`);

        if (f > 20 && guest.run('gameActive')) {
            const gState = guest.run(`({
                enemies: enemies.map(e => ({ id: e.id, x: e.x, y: e.y })),
                bullets: bullets.map(b => ({ key: b.netId || ('L' + b._spawnSeq), x: b.x, y: b.y, vx: b.vx, vy: b.vy, ret: !!b.returning, bnc: b.bounce || 0, fr: !!b.friendly })),
                particles: particles.length,
                effects: effects.length,
                dying: dyingEnemies.map(d => d.enemy && d.enemy.id),
                fields: hazards.filter(h => typeof TimedField !== 'undefined' && h instanceof TimedField).length,
                voff: player ? Math.hypot(player._visualOffsetX || 0, player._visualOffsetY || 0) : 0
            })`);
            maxParticles = Math.max(maxParticles, gState.particles);
            maxEffects = Math.max(maxEffects, gState.effects);
            maxTimedFields = Math.max(maxTimedFields, gState.fields);
            maxVisualOffset = Math.max(maxVisualOffset, gState.voff);
            for (const id of gState.dying) if (id) seenGuestDeaths.add(id);

            for (const e of gState.enemies) {
                const prev = prevEnemies.get(e.id);
                if (prev) {
                    const jump = Math.hypot(e.x - prev.x, e.y - prev.y);
                    if (jump > enemyMaxJump) enemyMaxJump = jump;
                    if (jump > 30) enemyTeleports++;
                }
                prevEnemies.set(e.id, { x: e.x, y: e.y });
            }
            for (const b of gState.bullets) {
                const prev = prevBullets.get(b.key);
                if (prev) {
                    const dx = b.x - prev.x, dy = b.y - prev.y;
                    const jump = Math.hypot(dx, dy);
                    const excess = Math.max(0, jump - Math.hypot(b.vx, b.vy));
                    if (excess > bulletMaxExcess) bulletMaxExcess = excess;
                    const pv = prevBulletVel.get(b.key);
                    if (pv && jump > 2 && Math.hypot(pv.dx, pv.dy) > 2) {
                        if (dx * pv.dx + dy * pv.dy < -10 && !b.ret && !b.bnc && pv.fr === b.fr) bulletReversals++;
                    }
                    prevBulletVel.set(b.key, { dx, dy, fr: b.fr });
                }
                prevBullets.set(b.key, { x: b.x, y: b.y });
            }
        }
    }

    return {
        avgSnapBytes: sentSnaps ? Math.round(snapBytesTotal / sentSnaps) : 0,
        droppedSnaps,
        sentEvents,
        enemyMaxJump: Math.round(enemyMaxJump * 10) / 10,
        enemyTeleports,
        bulletMaxExcess: Math.round(bulletMaxExcess * 10) / 10,
        bulletReversals,
        maxParticles,
        maxEffects,
        maxTimedFields,
        guestDeaths: seenGuestDeaths.size,
        hostKills: host.run('kills'),
        maxVisualOffset: Math.round(maxVisualOffset * 10) / 10,
        serverClockReady: guest.ctx.DKMultiplayer.snapshotState().serverClockReady
    };
}

export async function runMultiplayerTests() {
    const { test, assert, finish } = createRunner('DEEP MULTIPLAYER HYBRID-SIM SUITE');

    const profiles = [
        { label: 'LAN / Direct WebRTC (24ms, 0% drop)', rttMs: 24, jitterMs: 4, dropRate: 0.0, maxBulletExcess: 15 },
        { label: 'Online Wi-Fi (85ms, ±18ms, 3% drop)', rttMs: 85, jitterMs: 18, dropRate: 0.03, maxBulletExcess: 28 },
        { label: 'Harsh Lag (140ms, ±35ms, 10% drop)', rttMs: 140, jitterMs: 35, dropRate: 0.10, maxBulletExcess: 35 }
    ];

    for (const p of profiles) {
        await test(p.label, () => {
            const m = runCoopScenario(p);
            assert(m.serverClockReady === true, 'Guest Host-clock sync failed');
            assert(m.enemyTeleports === 0, `Enemy teleported ${m.enemyTeleports} times`);
            assert(m.enemyMaxJump < 12, `Enemy max jump too high: ${m.enemyMaxJump}px`);
            assert(m.bulletReversals === 0, `Bullet backward reversals: ${m.bulletReversals}`);
            assert(m.bulletMaxExcess <= p.maxBulletExcess, `Bullet excess jump ${m.bulletMaxExcess}px > ${p.maxBulletExcess}px`);
            assert(m.guestDeaths === m.hostKills && m.hostKills > 0, `Death anim mismatch: guest=${m.guestDeaths}, host=${m.hostKills}`);
            assert(m.maxTimedFields >= 2, `TimedFields synced: ${m.maxTimedFields}/2`);
            assert(m.maxParticles >= 15, `Too few Guest particles: ${m.maxParticles}`);
            return `enemyJump=${m.enemyMaxJump}px, bulletExcess=${m.bulletMaxExcess}px, rev=0, deaths=${m.guestDeaths}/${m.hostKills}, fields=${m.maxTimedFields}, avgSnap=${m.avgSnapBytes}B`;
        });
    }

    await test('Cache claim (Guest first & Host first) leaves Guest 100% movable on both screens', () => {
        const host = createGameVM('HOST_CACHE');
        const guest = createGameVM('GUEST_CACHE');
        const wire = [];
        const enqueue = (recv, from, payload) => {
            wire.push({ deliverAt: host.getNow() + 35, recv, from, data: JSON.parse(JSON.stringify(payload)) });
            return true;
        };
        host.ctx.window.DKNet = {
            state: () => ({ peerId: 'H1', hostId: 'H1', role: 'host', rttMs: 70, serverRttMs: 70, directPeers: 1, totalPeers: 1 }),
            broadcast: (p) => enqueue(guest, 'H1', p),
            send: (to, p) => enqueue(guest, 'H1', p),
            sendToHost: (p) => host.ctx.DKMultiplayer.handleNetworkMessage('H1', p),
            updateRoom: () => {}, disconnect: () => {}
        };
        guest.ctx.window.DKNet = {
            state: () => ({ peerId: 'G1', hostId: 'H1', role: 'guest', rttMs: 70, serverRttMs: 70, directPeers: 1, totalPeers: 1 }),
            broadcast: () => false, send: () => false,
            sendToHost: (p) => enqueue(host, 'G1', p),
            updateRoom: () => {}, disconnect: () => {}
        };
        const roster = [{ id: 'H1', slot: 0, name: 'HOST' }, { id: 'G1', slot: 1, name: 'GUEST' }];
        host.ctx.DKMultiplayer.configureNetwork({ role: 'host', peerId: 'H1', name: 'HOST', roster });
        guest.ctx.DKMultiplayer.configureNetwork({ role: 'guest', peerId: 'G1', name: 'GUEST', roster });
        host.ctx.DKMultiplayer.startRun();

        const stepBoth = (frames) => {
            for (let f = 0; f < frames; f++) {
                host.advanceNow(16.6667);
                guest.advanceNow(16.6667);
                const now = host.getNow();
                for (let i = wire.length - 1; i >= 0; i--) {
                    if (wire[i].deliverAt <= now) {
                        const pkt = wire.splice(i, 1)[0];
                        pkt.recv.ctx.DKMultiplayer.handleNetworkMessage(pkt.from, pkt.data);
                    }
                }
                host.run('if (isSimRunning()) advanceTime18(16.6667);');
                guest.run('if (isSimRunning()) advanceTime18(16.6667);');
            }
        };

        // Play 40 frames first so seq counters are non-zero
        guest.run('keys.d = true;');
        stepBoth(40);
        guest.run('keys.d = false;');

        // Trigger Wave 2 -> Cache intermission from Host
        host.run(`
            wave = 2;
            netSceneRevision++;
            sceneMode = 'cache';
            window.DKNet.broadcast({ type: 'control', action: 'cache', wave: wave, sceneRevision: netSceneRevision, players: partyPlayers().map(playerSnapshot) });
            openCache();
        `);
        stepBoth(10);
        assert(guest.run('cacheMode === true'), 'Guest should enter cacheMode');

        // Guest claims cache FIRST, then Host claims cache
        guest.run('claimCache(0);');
        stepBoth(10);
        host.run('claimCache(0);');
        stepBoth(15);

        assert(guest.run('cacheMode === false && gamePaused === false'), 'Guest must exit cacheMode & unpause');
        assert(guest.elements.get('cache-screen').style.display === 'none', 'cache-screen must be hidden on Guest');

        // Now move Guest right + dash and verify BOTH Guest and Host reflect full movement!
        const gx0 = guest.run('player.x');
        const hx0 = host.run("remotePlayers['G1'].x");
        guest.run('keys.d = true; keys.space = true;');
        stepBoth(4);
        guest.run('keys.space = false;');
        stepBoth(36);
        guest.run('keys.d = false;');
        stepBoth(8);

        const gx1 = guest.run('player.x');
        const hx1 = host.run("remotePlayers['G1'].x");
        assert(gx1 > gx0 + 120, `Guest stuck after cache! moved only ${(gx1 - gx0).toFixed(1)}px`);
        assert(hx1 > hx0 + 100, `Host did not receive Guest movement after cache! moved ${(hx1 - hx0).toFixed(1)}px`);
        return `Guest moved ${(gx1 - gx0).toFixed(1)}px, Host tracked ${(hx1 - hx0).toFixed(1)}px after Cache`;
    });

    await test('0ms Guest shooter-auth hit-reg, Host kill credit & double-kill deduplication', () => {
        const host = createGameVM('HOST_HIT');
        const guest = createGameVM('GUEST_HIT');
        const wire = [];
        const enqueue = (recv, from, payload) => {
            wire.push({ deliverAt: host.getNow() + 50, recv, from, data: JSON.parse(JSON.stringify(payload)) });
            return true;
        };
        host.ctx.window.DKNet = {
            state: () => ({ peerId: 'H1', hostId: 'H1', role: 'host', rttMs: 100, serverRttMs: 100, directPeers: 1, totalPeers: 1 }),
            broadcast: (p) => enqueue(guest, 'H1', p),
            send: (to, p) => enqueue(guest, 'H1', p),
            sendToHost: (p) => host.ctx.DKMultiplayer.handleNetworkMessage('H1', p),
            updateRoom: () => {}, disconnect: () => {}
        };
        guest.ctx.window.DKNet = {
            state: () => ({ peerId: 'G1', hostId: 'H1', role: 'guest', rttMs: 100, serverRttMs: 100, directPeers: 1, totalPeers: 1 }),
            broadcast: () => false, send: () => false,
            sendToHost: (p) => enqueue(host, 'G1', p),
            updateRoom: () => {}, disconnect: () => {}
        };
        const roster = [{ id: 'H1', slot: 0, name: 'HOST' }, { id: 'G1', slot: 1, name: 'GUEST' }];
        host.ctx.DKMultiplayer.configureNetwork({ role: 'host', peerId: 'H1', name: 'HOST', roster });
        guest.ctx.DKMultiplayer.configureNetwork({ role: 'guest', peerId: 'G1', name: 'GUEST', roster });
        host.ctx.DKMultiplayer.startRun();

        const stepBoth = (frames) => {
            for (let f = 0; f < frames; f++) {
                host.advanceNow(16.6667);
                guest.advanceNow(16.6667);
                const now = host.getNow();
                for (let i = wire.length - 1; i >= 0; i--) {
                    if (wire[i].deliverAt <= now) {
                        const pkt = wire.splice(i, 1)[0];
                        pkt.recv.ctx.DKMultiplayer.handleNetworkMessage(pkt.from, pkt.data);
                    }
                }
                host.run('if (isSimRunning()) advanceTime18(16.6667);');
                guest.run('if (isSimRunning()) advanceTime18(16.6667);');
            }
        };
        stepBoth(15);

        // Place an enemy right next to Guest on both sides, let Guest kill it locally at 0ms
        const targetId = host.run('enemies[0].id');
        const guestSawKillAt0ms = guest.run(`(() => {
            const e = enemies.find(x => x.id === ${targetId});
            if (!e) return false;
            damageEnemy(e, 9999, { direct: true, crit: true, sourceId: 'rustPistol' });
            return e.dead === true && dyingEnemies.length > 0;
        })()`);
        assert(guestSawKillAt0ms === true, 'Guest must see instant 0ms death animation on own kill');

        // Send duplicate lethal hit from Host simultaneously to test double-kill deduplication
        const killsBefore = host.run('kills');
        host.run(`(() => { const e = enemies.find(x => x.id === ${targetId}); if (e) damageEnemy(e, 9999, { direct: true, sourceId: 'rustPistol' }); })()`);
        // Flush Guest's peer_hit to Host and step 15 frames
        guest.run('flushGuestHits();');
        stepBoth(15);
        const killsAfter = host.run('kills');
        assert(killsAfter === killsBefore + 1, `Double-kill bug! kills went ${killsBefore} -> ${killsAfter}`);

        // Verify killed enemy did NOT resurrect on Guest from in-flight snapshots
        const resurrected = guest.run(`enemies.some(x => x.id === ${targetId} && !x.dead)`);
        assert(resurrected === false, 'Killed enemy resurrected on Guest!');

        // Test Guest downed + Host revive flow
        guest.run('player.downed = true; player.hp = 0; pumpGuestPeerState(player, 2, true);');
        stepBoth(10);
        assert(host.run("remotePlayers['G1'].downed === true"), 'Host should see Guest downed');
        host.run("player.x = remotePlayers['G1'].x + 10; player.y = remotePlayers['G1'].y;");
        stepBoth(135);
        assert(host.run("remotePlayers['G1'].downed === false"), 'Host should revive Guest');
        assert(guest.run('player.downed === false && player.hp > 0'), 'Guest should wake up on revive');
        return '0ms Guest kill, double-kill dedup=1, zero resurrection, and revive flow OK';
    });

    await test('Guest contact/hazard damage, 60FPS Host-side Guest lerp, Guest FX/TimedFields & biomeProp sync', () => {
        const host = createGameVM('HOST_4FIX');
        const guest = createGameVM('GUEST_4FIX');
        const wire = [];
        const enqueue = (recv, from, payload) => {
            wire.push({ deliverAt: host.getNow() + 30, recv, from, data: JSON.parse(JSON.stringify(payload)) });
            return true;
        };
        host.ctx.window.DKNet = {
            state: () => ({ peerId: 'H1', hostId: 'H1', role: 'host', rttMs: 60, serverRttMs: 60, directPeers: 1, totalPeers: 1 }),
            broadcast: (p) => enqueue(guest, 'H1', p),
            send: (to, p) => enqueue(guest, 'H1', p),
            sendToHost: (p) => host.ctx.DKMultiplayer.handleNetworkMessage('H1', p),
            updateRoom: () => {}, disconnect: () => {}
        };
        guest.ctx.window.DKNet = {
            state: () => ({ peerId: 'G1', hostId: 'H1', role: 'guest', rttMs: 60, serverRttMs: 60, directPeers: 1, totalPeers: 1 }),
            broadcast: () => false, send: () => false,
            sendToHost: (p) => enqueue(host, 'G1', p),
            updateRoom: () => {}, disconnect: () => {}
        };
        const roster = [{ id: 'H1', slot: 0, name: 'HOST' }, { id: 'G1', slot: 1, name: 'GUEST' }];
        host.ctx.DKMultiplayer.configureNetwork({ role: 'host', peerId: 'H1', name: 'HOST', roster });
        guest.ctx.DKMultiplayer.configureNetwork({ role: 'guest', peerId: 'G1', name: 'GUEST', roster });
        host.ctx.DKMultiplayer.startRun();

        const stepBoth = (frames, onHostFrame) => {
            for (let f = 0; f < frames; f++) {
                host.advanceNow(16.6667);
                guest.advanceNow(16.6667);
                const now = host.getNow();
                for (let i = wire.length - 1; i >= 0; i--) {
                    if (wire[i].deliverAt <= now) {
                        const pkt = wire.splice(i, 1)[0];
                        pkt.recv.ctx.DKMultiplayer.handleNetworkMessage(pkt.from, pkt.data);
                    }
                }
                host.run('if (isSimRunning()) advanceTime18(16.6667);');
                guest.run('if (isSimRunning()) advanceTime18(16.6667);');
                if (onHostFrame) onHostFrame(f);
            }
        };
        stepBoth(15);

        // 1. Test Guest enemy contact damage + hostile TimedField damage
        const hpArmorBefore = guest.run('player.hp + player.armor');
        host.run(`
            if (enemies[0] && remotePlayers['G1']) {
                enemies[0].x = remotePlayers['G1'].x;
                enemies[0].y = remotePlayers['G1'].y;
                enemies[0].hidden = false;
            }
        `);
        guest.run(`
            player.invuln = 0;
            player.isDashing = false;
            player.stats.dodge = 0;
        `);
        stepBoth(10);
        const hpArmorAfterContact = guest.run('player.hp + player.armor');
        assert(hpArmorAfterContact < hpArmorBefore, `Guest did not take enemy contact damage (${hpArmorBefore} -> ${hpArmorAfterContact})`);

        // 2. Test 60 FPS smooth Guest interpolation on Host (measure Host-side remotePlayer jump)
        guest.run('player.invuln = 300; keys.d = true;');
        let prevHx = null, hostGuestMaxJump = 0, hostGuestMovingFrames = 0;
        stepBoth(30, () => {
            const hx = host.run("remotePlayers['G1'].x");
            if (prevHx !== null) {
                const j = Math.abs(hx - prevHx);
                if (j > 0.1) hostGuestMovingFrames++;
                if (j > hostGuestMaxJump) hostGuestMaxJump = j;
            }
            prevHx = hx;
        });
        guest.run('keys.d = false;');
        assert(hostGuestMovingFrames >= 10, `Guest barely moved on Host (${hostGuestMovingFrames} frames)`);
        assert(hostGuestMaxJump < 16, `Guest jumped too sharply on Host: ${hostGuestMaxJump.toFixed(1)}px`);

        // 3. Test Guest-spawned TimedField + non-bullet FX sync to Host
        const hostFieldsBefore = host.run('hazards.filter(h => h instanceof TimedField).length');
        const hostFxBefore = host.run('effects.length');
        guest.run(`
            const bFx = effects.length, bHz = hazards.length;
            spawnField(120, 40, 88, 'chrono', 240);
            addLightning([{ x: 0, y: 0 }, { x: 120, y: 40 }], '#74b9ff');
            broadcastGuestNewFxAndFields(bFx, bHz);
        `);
        stepBoth(8);
        const hostFieldsAfter = host.run('hazards.filter(h => h instanceof TimedField).length');
        const hostFxAfter = host.run('effects.length');
        assert(hostFieldsAfter > hostFieldsBefore, `Host did not receive Guest TimedField (${hostFieldsBefore} -> ${hostFieldsAfter})`);
        assert(hostFxAfter > hostFxBefore || hostFxAfter > 0, 'Host did not receive Guest lightning FX');

        // 4. Test Guest biomeProp hit sync to Host
        host.run(`
            const tp = new BiomeProp(200, 0, 'arcCapacitor');
            tp.id = 98765;
            tp.hits = 0;
            tp.requiredHits = 3;
            biomeProps.push(tp);
        `);
        guest.run(`
            const gp = new BiomeProp(200, 0, 'arcCapacitor');
            gp.id = 98765;
            gp.hits = 0;
            gp.requiredHits = 3;
            biomeProps.push(gp);
            hitBiomeProp(gp, null);
        `);
        stepBoth(8);
        const hostPropHits = host.run('biomeProps.find(p => p.id === 98765)?.hits || 0');
        assert(hostPropHits >= 1, `Host biomeProp did not receive Guest hit (hits=${hostPropHits})`);

        return `contactDmg=${(hpArmorBefore - hpArmorAfterContact).toFixed(1)}, hostLerpMaxJump=${hostGuestMaxJump.toFixed(1)}px, field+FX+propSync OK`;
    });

    await test('v2.0 Part I Multiplayer Parity (Fireward knockback, Snowball stick/anim, secondary shots, Crucible & dynamic props, Co-op Retry)', () => {
        const host = createGameVM('HOST_V20');
        const guest = createGameVM('GUEST_V20');

        const wire = [];
        const enqueue = (recv, from, payload) => {
            wire.push({ deliverAt: host.getNow() + 20, recv, from, data: JSON.parse(JSON.stringify(payload)) });
            return true;
        };
        host.ctx.window.DKNet = {
            state: () => ({ peerId: 'H1', hostId: 'H1', role: 'host', rttMs: 40, serverRttMs: 40, directPeers: 1, totalPeers: 1 }),
            broadcast: (p) => enqueue(guest, 'H1', p),
            send: (id, p) => (id === 'G1' ? enqueue(guest, 'H1', p) : false),
            sendToHost: () => false,
            updateRoom: () => {}, disconnect: () => {}
        };
        guest.ctx.window.DKNet = {
            state: () => ({ peerId: 'G1', hostId: 'H1', role: 'guest', rttMs: 40, serverRttMs: 40, directPeers: 1, totalPeers: 1 }),
            broadcast: () => false, send: () => false,
            sendToHost: (p) => enqueue(host, 'G1', p),
            updateRoom: () => {}, disconnect: () => {}
        };
        const roster = [{ id: 'H1', slot: 0, name: 'HOST' }, { id: 'G1', slot: 1, name: 'GUEST' }];
        host.ctx.DKMultiplayer.configureNetwork({ role: 'host', peerId: 'H1', name: 'HOST', roster });
        guest.ctx.DKMultiplayer.configureNetwork({ role: 'guest', peerId: 'G1', name: 'GUEST', roster });
        host.ctx.DKMultiplayer.startRun();

        const stepBoth = (frames) => {
            for (let f = 0; f < frames; f++) {
                host.advanceNow(16.6667);
                guest.advanceNow(16.6667);
                const now = host.getNow();
                for (let i = wire.length - 1; i >= 0; i--) {
                    if (wire[i].deliverAt <= now) {
                        const pkt = wire.splice(i, 1)[0];
                        pkt.recv.ctx.DKMultiplayer.handleNetworkMessage(pkt.from, pkt.data);
                    }
                }
                host.run('if (isSimRunning()) advanceTime18(16.6667);');
                guest.run('if (isSimRunning()) advanceTime18(16.6667);');
                guest.run('drawGame();');
            }
        };
        stepBoth(10);

        // 1. Fireward projectile knockback + damage synced to Guest
        host.run(`
            var gRef = remotePlayers['G1'];
            bullets.push(new Bullet({
                x: gRef.x - 18,
                y: gRef.y,
                angle: 0,
                speed: 6.5,
                damage: 1.45,
                friendly: false,
                color: '#ff9234',
                radius: 9.5,
                life: 80,
                knockback: 11.8,
                type: 'firewardBall20',
                sourceId: 'firewardBall20'
            }));
            sendNetworkSnapshot(true);
        `);
        guest.run('player.invuln = 0; player.isDashing = false; player.stats.dodge = 0; player.kvx20 = 0; player.kvy20 = 0;');
        let sawGuestKnockback = false;
        for (let f = 0; f < 14; f++) {
            stepBoth(1);
            if (guest.run('Math.hypot(player.kvx20 || 0, player.kvy20 || 0) > 1.0')) {
                sawGuestKnockback = true;
                break;
            }
        }
        assert(sawGuestKnockback, 'Fireward projectile did not apply knockback on Guest');

        // 2. v2.0 enemy states (fireward charge, snowball swing, voidlude, snowling) render with zero NaNs & Snowball stick hits Guest
        host.run(`
            var gRef2 = remotePlayers['G1'];
            enemies = [];
            var fw = new Enemy(gRef2.x + 120, gRef2.y, 'fireward');
            fw.state = 'charge';
            fw.stateTimer = 38;
            var sb = new Enemy(gRef2.x - 46, gRef2.y, 'snowball');
            sb.state = 'swing';
            sb.stateTimer = 12;
            sb.aim = 0;
            var vl = new Enemy(gRef2.x, gRef2.y + 130, 'voidlude');
            var sl = new Enemy(gRef2.x, gRef2.y - 130, 'snowling');
            enemies.push(fw, sb, vl, sl);
            sendNetworkSnapshot(true);
        `);
        guest.run('player.invuln = 0; player.isDashing = false; player.kvx20 = 0; player.kvy20 = 0;');
        let sawSnowballStickKb = false;
        for (let f = 0; f < 10; f++) {
            stepBoth(1);
            if (guest.run('Math.hypot(player.kvx20 || 0, player.kvy20 || 0) > 0.8')) {
                sawSnowballStickKb = true;
            }
        }
        const animTimersValid = guest.run(`
            enemies.every(e => Number.isFinite(e.x) && Number.isFinite(e.y) && (e.stateTimer === undefined || Number.isFinite(e.stateTimer))) &&
            enemies.some(e => e.kind === 'fireward' && (e.wardTick20 || 0) > 0) &&
            enemies.some(e => e.kind === 'voidlude' && (e.hoverTick20 || 0) > 0)
        `);
        assert(animTimersValid, 'v2.0 enemy Guest animation timers missing or NaN');
        assert(sawSnowballStickKb, 'Snowball stick swing did not hit/knockback Guest');

        // 3. Collision-spawned Guest secondary projectiles reach Host via broadcastGuestNewShots
        host.run(`
            obstacles = [];
            enemies = [new Enemy(180, 0, 'grunt')];
            enemies[0].hp = 500;
            enemies[0].maxHp = 500;
            netWorldRevision++;
            sendNetworkSnapshot(true);
        `);
        stepBoth(4);
        guest.run(`
            bullets.push(new Bullet({
                x: 170,
                y: 0,
                angle: 0,
                speed: 12,
                damage: 4,
                friendly: true,
                color: '#a8f9ff',
                radius: 7,
                life: 40,
                moonSplit: true,
                sourceId: 'lunarIdol',
                ownerId: localPeerId
            }));
            bullets[bullets.length - 1]._localPredicted = true;
            bullets[bullets.length - 1]._isLocalSimBullet = true;
        `);
        stepBoth(8);
        const hostSplitBullets = host.run("bullets.filter(b => b && b.ownerId === 'G1').length");
        assert(hostSplitBullets >= 2, `Host did not receive collision-spawned split bullets from Guest (got ${hostSplitBullets})`);

        // 4. Dynamic mid-wave Rift Crystal spawn & Solar Crucible surge sync to Guest
        host.run(`
            var voidIdx = BIOMES.findIndex(b => b.hazard === 'void');
            currentBiome = BIOMES[voidIdx];
            biomeProps = [];
            spawnVoidRiftCrystal20(true);
            sendNetworkSnapshot(true);
        `);
        stepBoth(4);
        const guestCrystals = guest.run("biomeProps.filter(p => p && !p.dead && p.kind === 'riftCrystal').length");
        assert(guestCrystals >= 1, `Guest did not receive mid-wave spawned Rift Crystal (got ${guestCrystals})`);

        host.run(`
            var crucIdx = BIOMES.findIndex(b => b.hazard === 'crucible');
            currentBiome = BIOMES[crucIdx];
            initSolarCrucible20();
            emberCrucibleState19.phase = 'surge';
            emberCrucibleState19.axis = 'h';
            emberCrucibleState19.coord = 0;
            emberCrucibleState19.timer = 45;
            emberCrucibleState19.duration = 56;
            sendNetworkSnapshot(true);
        `);
        stepBoth(4);
        const guestCrucPhase = guest.run("emberCrucibleState19 && emberCrucibleState19.phase");
        assert(guestCrucPhase === 'surge', `Guest did not sync Solar Crucible surge phase (got ${guestCrucPhase})`);

        // 5. Co-op Game Over -> Host clicks RETRY CO-OP RUN -> Room stays alive & both restart cleanly
        host.run("endGame('PARTY DEFEATED');");
        stepBoth(4);
        assert(host.run("!gameActive && el('retry-btn').textContent === 'RETRY CO-OP RUN'"), 'Host retry button did not show RETRY CO-OP RUN');
        assert(guest.run("!gameActive && el('retry-btn').disabled === true"), 'Guest retry button was not disabled waiting for Host');
        host.run("el('retry-btn').click();");
        stepBoth(6);
        assert(host.run("gameActive && networkRole === 'host' && !!remotePlayers['G1']"), 'Host lost Co-op session on Retry');
        assert(guest.run("gameActive && networkRole === 'guest' && wave === 1"), 'Guest did not restart Co-op run when Host clicked Retry');

        return 'Fireward KB + Snowball stick/anim + split shots + dynamic props/Crucible + Co-op Retry ALL OK';
    });

    return finish();
}

if (import.meta.url === `file://${process.argv[1]}`) {
    const out = await runMultiplayerTests();
    process.exit(out.failed ? 1 : 0);
}
