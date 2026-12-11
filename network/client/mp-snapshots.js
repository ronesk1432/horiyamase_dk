/* network/client/mp-snapshots.js — Snapshot serialization and guest state application. */
'use strict';

function sampleNetMotion(entity) {
    var tickNow = Number(timeSteps18) || 0;
    if (entity._netSampledTick === tickNow && isFinite(entity._netSampledVx) && isFinite(entity._netSampledVy)) {
        return { x: entity._netSampledVx, y: entity._netSampledVy };
    }
    var elapsed = Math.max(1, tickNow - (isFinite(entity._netLastSentTick) ? entity._netLastSentTick : tickNow - 1));
    var vx = clamp((entity.x - (isFinite(entity._netLastSentX) ? entity._netLastSentX : entity.x)) / elapsed, -32, 32);
    var vy = clamp((entity.y - (isFinite(entity._netLastSentY) ? entity._netLastSentY : entity.y)) / elapsed, -32, 32);
    entity._netLastSentX = entity.x;
    entity._netLastSentY = entity.y;
    entity._netLastSentTick = tickNow;
    entity._netSampledTick = tickNow;
    entity._netSampledVx = vx;
    entity._netSampledVy = vy;
    return { x: vx, y: vy };
}

function serializeFloatingSlots(member) {
    if (!member || !Array.isArray(member.floatingSlots)) return [null, null, null, null];
    return member.floatingSlots.slice(0, 4).map(function (s) {
        if (!s || !s.id) return null;
        return {
            id: s.id,
            x: Math.round((Number(s.x) || member.x) * 10) / 10,
            y: Math.round((Number(s.y) || member.y) * 10) / 10,
            angle: Math.round((Number(s.angle) || 0) * 100) / 100,
            phase: s.phase || 'idle',
            timer: Math.round((Number(s.timer) || 0) * 10) / 10,
            windup: Math.round((Number(s.windup) || 10) * 10) / 10,
            recoil: Math.round((Number(s.recoil) || 0) * 10) / 10
        };
    });
}

function r1(v) { return Math.round((Number(v) || 0) * 10) / 10; }
function r2(v) { return Math.round((Number(v) || 0) * 100) / 100; }

function playerSnapshot(member) {
    var motion = sampleNetMotion(member),
        w = member.weapon;
    return {
        id: member.netId || 'local',
        name: member.playerName || 'KNIGHT',
        slot: member.slot || 0,
        color: member.color || PARTY_COLORS[member.slot || 0],
        x: r1(member.x),
        y: r1(member.y),
        vx: r2(motion.x),
        vy: r2(motion.y),
        ack: member.lastProcessedInputSeq || 0,
        coins: walletFor(member),
        angle: r2(member.angle || 0),
        hp: r1(member.hp),
        maxHp: r1(member.maxHp),
        armor: r1(member.armor),
        maxArmor: r1(member.maxArmor),
        mana: Math.round(member.mana || 0),
        maxMana: Math.round(member.maxMana || 0),
        downed: !!member.downed,
        revive: Math.round(member.reviveProgress || 0),
        armoryReady: !!member.armoryReady,
        cacheReady: !!member.cacheReady,
        weapon: w && w.id,
        weaponLevel: (w && w.level) || 1,
        attackAnim: r1(member.attackAnim || 0),
        attackAnimMax: r1(member.attackAnimMax || 1),
        attackAnimKind: member.attackAnimKind || 'gun',
        attackSide: member.attackSide || 1,
        charge: Math.round(member.charge || 0),
        isDashing: !!member.isDashing,
        dashTime: member.isDashing ? r1(member.dashTime || 0) : 0,
        dashVx: member.isDashing && member.dashVector ? r2(member.dashVector.x) : 0,
        dashVy: member.isDashing && member.dashVector ? r2(member.dashVector.y) : 0,
        invuln: Math.round(member.invuln || 0),
        overclock: Math.round(member.overclock || 0),
        berserk: Math.round(member.berserk || 0),
        echoSealTimer: Math.round(member.echoSealTimer || 0),
        bladeHaloTimer: Math.round(member.bladeHaloTimer || 0),
        bladeHaloAngle: r2(member.bladeHaloAngle || 0),
        wardAngle: r2(member.wardAngle || 0),
        solarTemper: Math.round(member.solarTemperTimer || 0),
        hearthWarmth: Math.round(member.hearthWarmthTimer20 || 0),
        glacierGlide: Math.round(member.glacierGlideTimer20 || 0),
        voidPhase: Math.round(member.voidPhaseTimer20 || 0),
        rrActive: !!member.rrActive,
        rrTime: Math.round(member.rrTime || 0),
        rrTargetIds: Array.isArray(member.rrTargetIds) ? member.rrTargetIds.slice(0, 6) : [],
        floatingSlots: serializeFloatingSlots(member)
    };
}

function resetNetDeltaCache() {
    netDeltaEnemyMeta = Object.create(null);
    netDeltaBulletSeen = Object.create(null);
    netDeltaPickupSeen = Object.create(null);
}

function enemyMetaSignature(e) {
    return [
        e.kind, r1(e.hp), r1(e.maxHp), Math.round(e.radius), e.color, Math.round(e.flash || 0),
        e.elite ? 1 : 0, e.hidden ? 1 : 0, Math.round(e.burn || 0), Math.round(e.freeze || 0),
        Math.round(e.poison || 0), Math.round(e.curse || 0), e.stars || 0, e.shards || 0,
        e.state || '', r1(e.shieldHp || 0), r1(e.shieldMax || 0), Math.round(e.oathTime || 0),
        Math.round(e.summonTagTime || 0), e.summonTagKind || '', e.bubbleWard ? 1 : 0, Math.round(e.bubbleTimer || 0)
    ].join('|');
}

function enemyDeltaSnapshot(e, full) {
    var motion = sampleNetMotion(e);
    var sig = enemyMetaSignature(e);
    var entry = netDeltaEnemyMeta[e.id];
    // Send full 29-field row on checkpoint, first 4 sightings (UDP loss redundancy), or whenever any status/HP changes
    if (full || !entry || entry.sig !== sig || entry.fullCount < 4) {
        netDeltaEnemyMeta[e.id] = { sig: sig, fullCount: entry && entry.sig === sig ? entry.fullCount + 1 : 1 };
        return enemySnapshot(e);
    }
    // Compact 7-field motion-only delta: [id, x, y, aim, vx, vy, orbit] (~65% smaller!)
    return [e.id, r1(e.x), r1(e.y), r2(e.aim || 0), r2(motion.x), r2(motion.y), r2(e.orbit || 0)];
}

function bulletDeltaSnapshot(b, full) {
    ensureEntityNetId(b, 'b');
    var seen = netDeltaBulletSeen[b.netId] || 0;
    // Send full 23-field bullet on checkpoint or first 4 frames (protects against burst UDP drops)
    if (full || seen < 4 || b.returningHome) {
        netDeltaBulletSeen[b.netId] = seen + 1;
        return bulletSnapshot(b);
    }
    // Compact 6-field flight delta: [netId, x, y, vx, vy, life] (~70% smaller!)
    return [b.netId, r1(b.x), r1(b.y), r2(b.vx), r2(b.vy), Math.round(b.life)];
}

function pickupDeltaSnapshot(p, full) {
    ensureEntityNetId(p, 'p');
    var seen = netDeltaPickupSeen[p.netId] || 0;
    if (full || seen < 4) {
        netDeltaPickupSeen[p.netId] = seen + 1;
        return pickupSnapshot(p);
    }
    // Compact 5-field motion delta: [netId, x, y, vx, vy]
    return [p.netId, r1(p.x), r1(p.y), r2(p.vx || 0), r2(p.vy || 0)];
}

function pruneNetDeltaCache() {
    if (Object.keys(netDeltaEnemyMeta).length > 300) {
        var aliveE = Object.create(null);
        for (var i = 0; i < enemies.length; i++) aliveE[enemies[i].id] = true;
        Object.keys(netDeltaEnemyMeta).forEach(function (k) { if (!aliveE[k]) delete netDeltaEnemyMeta[k]; });
    }
    if (Object.keys(netDeltaBulletSeen).length > 400) {
        var aliveB = Object.create(null);
        for (var j = 0; j < bullets.length; j++) if (bullets[j].netId) aliveB[bullets[j].netId] = true;
        Object.keys(netDeltaBulletSeen).forEach(function (k) { if (!aliveB[k]) delete netDeltaBulletSeen[k]; });
    }
    if (Object.keys(netDeltaPickupSeen).length > 250) {
        var aliveP = Object.create(null);
        for (var m = 0; m < pickups.length; m++) if (pickups[m].netId) aliveP[pickups[m].netId] = true;
        Object.keys(netDeltaPickupSeen).forEach(function (k) { if (!aliveP[k]) delete netDeltaPickupSeen[k]; });
    }
    if (typeof seenConsumedBullets === 'object' && seenConsumedBullets) {
        var consumedKeys = Object.keys(seenConsumedBullets);
        if (consumedKeys.length > 400) {
            var liveNetIds = Object.create(null);
            for (var bi = 0; bi < bullets.length; bi++) if (bullets[bi].netId) liveNetIds[bullets[bi].netId] = true;
            for (var ci = 0; ci < consumedKeys.length; ci++) {
                if (!liveNetIds[consumedKeys[ci]]) delete seenConsumedBullets[consumedKeys[ci]];
            }
        }
    }
}

function effectiveSnapshotFrames() {
    if (window.DKNet && typeof window.DKNet.state === 'function') {
        var st = window.DKNet.state();
        var onRelay = st && st.totalPeers > 0 && st.directPeers < st.totalPeers;
        var highRtt = st && (st.rttMs || st.serverRttMs || 0) > 160;
        if (onRelay && highRtt) return 3; // 20 Hz on congested high-RTT TCP relay to prevent bufferbloat
    }
    return NET_SNAPSHOT_FRAMES;
}

function enemySnapshot(e) {
    var motion = sampleNetMotion(e);
    return [
        e.id, e.kind, r1(e.x), r1(e.y), r1(e.hp), r1(e.maxHp), Math.round(e.radius), e.color, r2(e.aim || 0), Math.round(e.flash || 0),
        e.elite ? 1 : 0, e.hidden ? 1 : 0, Math.round(e.burn || 0), Math.round(e.freeze || 0), Math.round(e.poison || 0), Math.round(e.curse || 0),
        e.stars || 0, e.shards || 0, e.state || '', r2(e.orbit || 0), r1(e.shieldHp || 0), r1(e.shieldMax || 0),
        r2(motion.x), r2(motion.y), Math.round(e.oathTime || 0), Math.round(e.summonTagTime || 0), e.summonTagKind || '',
        e.bubbleWard ? 1 : 0, Math.round(e.bubbleTimer || 0)
    ];
}

function ensureEntityNetId(entity, prefix) {
    if (!entity) return '';
    if (!entity.netId) {
        if (prefix === 'b') entity.netId = 'b' + nextBulletNetId++;
        else if (prefix === 's') entity.netId = 's' + nextSlashNetId++;
        else if (prefix === 'p') entity.netId = 'p' + nextPickupNetId++;
        else if (prefix === 'f') entity.netId = 'f' + nextFieldNetId++;
        else entity.netId = prefix + nextEffectNetId++;
    }
    return entity.netId;
}

function emitNetEvent(ev) {
    if (networkRole !== 'host' || !ev) return;
    netPendingEvents.push(ev);
    if (netPendingEvents.length > 140) netPendingEvents.shift();
}

function serializeTimedFields() {
    var out = [];
    if (!Array.isArray(hazards)) return out;
    for (var i = 0; i < hazards.length; i++) {
        var h = hazards[i];
        if (!h || h.dead) continue;
        if (typeof TimedField !== 'undefined' && h instanceof TimedField) {
            ensureEntityNetId(h, 'f');
            out.push([
                h.netId,
                h.kind || 'fire',
                r1(h.x),
                r1(h.y),
                r1(h.radius),
                r1(h.life),
                r1(h.timer || 0),
                h.targetId || 0
            ]);
        }
    }
    return out;
}

function bulletSnapshot(b) {
    ensureEntityNetId(b, 'b');
    return [
        b.netId, r1(b.x), r1(b.y), r2(b.vx), r2(b.vy), r1(b.radius), b.color, b.type || 'orb', b.sourceId || '',
        b.friendly ? 1 : 0, Math.round(b.life), Math.round(b.age || 0), b.vortex || 0, b.chrono ? 1 : 0,
        b.returning ? 1 : 0, b.returningHome ? 1 : 0, b.resonance || '', b.ownerId || '',
        b.pierce || 0, b.homing || 0, b.ballistic ? 1 : 0, b.bounce || 0, r1(b.speed || Math.hypot(b.vx, b.vy)),
        r1(b.damage || 1), r1(b.knockback || 0), Math.round(b.blast || 0)
    ];
}

function slashSnapshot(s) {
    ensureEntityNetId(s, 's');
    return [
        s.netId, r1(s.x), r1(s.y), r2(s.angle), Math.round(s.radius), r2(s.arc), s.color, r1(s.life), r1(s.maxLife),
        s.sourceId || '', s.friendly !== false ? 1 : 0, s.ownerId || ''
    ];
}

function pickupSnapshot(p) {
    ensureEntityNetId(p, 'p');
    return [p.netId, r1(p.x), r1(p.y), r2(p.vx || 0), r2(p.vy || 0), p.kind || 'coin', p.value || 1, p.ownerId || ''];
}

function plainState(obj) {
    var result = {};
    Object.keys(obj || {}).forEach(function (key) {
        if (key.indexOf('_net') === 0 || key.indexOf('_visual') === 0 || key === 'follow18' || key === 'owner' || key === 'enemy' || key === 'weaponRef') return;
        var value = obj[key];
        if (typeof value === 'number' || typeof value === 'string' || typeof value === 'boolean' || value === null) {
            result[key] = value;
        } else if (Array.isArray(value) && value.length < 24) {
            if (value.every(function (item) { return typeof item === 'number' || typeof item === 'string' || typeof item === 'boolean'; })) {
                result[key] = value.slice();
            } else if (value.every(function (item) { return item && typeof item.x === 'number' && typeof item.y === 'number'; })) {
                result[key] = value.map(function (item) { return { x: item.x, y: item.y }; });
            }
        }
    });
    return result;
}

function serializeWorld() {
    return {
        protocol: DK_NET_PROTOCOL,
        version: DK_GAME_VERSION,
        seed: runSeed,
        revision: netWorldRevision,
        sceneRevision: netSceneRevision,
        scene: sceneMode,
        biome: Math.max(0, BIOMES.indexOf(currentBiome)),
        obstacles: obstacles.map(plainState),
        hazards: hazards.filter(function (h) { return h && !h.dead && !(typeof TimedField !== 'undefined' && h instanceof TimedField); }).map(plainState),
        props: biomeProps.filter(function (p) { return p && !p.dead; }).map(plainState),
        runModifiers: effectiveRunModifiers(),
        startCoins: effectiveStartCoins()
    };
}

function sendNetworkSnapshot(forceWorld, targetId, recovery) {
    if (networkRole !== 'host' || !window.DKNet) return null;
    var sequence = ++netSnapshotSeq,
        checkpoint = !!forceWorld || !!recovery,
        includeWorld = checkpoint || netSentWorldRevision !== netWorldRevision;

    var newEffects = [];
    for (var ei = Math.max(0, effects.length - 80); ei < effects.length; ei++) {
        var ef = effects[ei];
        if (!ef || !(ef.life > 0)) continue;
        if (!ef._netId) ef._netId = 'fx' + nextEffectNetId++;
        if (!ef._netSent || recovery) {
            ef._netSent = true;
            var ps = plainState(ef);
            ps._netId = ef._netId;
            if (ef._fromPeer) ps._fromPeer = ef._fromPeer;
            newEffects.push(ps);
        }
    }

    if (!targetId) {
        var eventsToSend = netPendingEvents.length ? netPendingEvents.splice(0, netPendingEvents.length) : [];
        if (newEffects.length || eventsToSend.length) {
            // Send one-shot FX & combat events reliably on control channel so beams, rings, kills, and hit sparks never drop
            window.DKNet.broadcast(
                { type: 'events', seq: sequence, fx: newEffects, ev: eventsToSend },
                { droppable: false }
            );
        }
    }

    var packet = {
        type: 'snapshot',
        protocol: DK_NET_PROTOCOL,
        version: DK_GAME_VERSION,
        seed: runSeed,
        seq: sequence,
        checkpoint: checkpoint,
        recovery: !!recovery,
        snapshotHz: NET_SNAPSHOT_HZ,
        scene: sceneMode,
        sceneRevision: netSceneRevision,
        worldRevision: netWorldRevision,
        wave: wave,
        score: score,
        kills: kills,
        biome: Math.max(0, BIOMES.indexOf(currentBiome)),
        players: partyPlayers().map(playerSnapshot),
        enemies: enemies.map(function (e) { return enemyDeltaSnapshot(e, checkpoint); }),
        bullets: bullets.slice(-220).map(function (b) { return bulletDeltaSnapshot(b, checkpoint); }),
        slashes: slashes.slice(-80).map(slashSnapshot),
        fields: serializeTimedFields(),
        pickups: pickups.slice(-120).map(function (p) { return pickupDeltaSnapshot(p, checkpoint); }),
        totems: totems.map(plainState),
        serverTime: Math.round(gameTimeMs)
    };
    if (currentBiome && currentBiome.hazard === 'crucible' && typeof emberCrucibleState19 !== 'undefined' && emberCrucibleState19) {
        var cs = emberCrucibleState19;
        packet.crucible = [cs.phase || 'calm', cs.axis || 'h', cs.coord || 0, r1(cs.timer || 0), r1(cs.duration || 330), cs.friendlyOnly ? 1 : 0, cs.surges || 0];
    }
    if (targetId && newEffects.length) {
        packet.effects = newEffects;
    }

    if (sequence % 30 === 0) pruneNetDeltaCache();
    if (includeWorld) {
        packet.world = serializeWorld();
        netSentWorldRevision = netWorldRevision;
    }

    if (targetId) window.DKNet.send(targetId, packet, { droppable: false, bulk: true });
    else window.DKNet.broadcast(packet, { droppable: !checkpoint && !includeWorld, bulk: true });
    return packet;
}

function reconstructList(data, Proto) {
    return (data || []).map(function (item) {
        return Object.assign(Object.create(Proto.prototype), item);
    });
}

function applyWorldState(world) {
    if (!world || Number(world.protocol) !== DK_NET_PROTOCOL) return;
    if ((Number(world.seed) >>> 0) !== runSeed) resetRunRandom(world.seed);
    if (world.runModifiers) hostRunModifiers = Object.assign({}, world.runModifiers);
    if (world.startCoins !== undefined) hostStartCoins = Number(world.startCoins) || 0;
    netAppliedWorldRevision = Math.max(netAppliedWorldRevision, Number(world.revision) || 0);
    currentBiome = BIOMES[clamp(Number(world.biome) || 0, 0, BIOMES.length - 1)] || BIOMES[0];
    obstacles = reconstructList(world.obstacles, Obstacle);
    var liveFields = Array.isArray(hazards)
        ? hazards.filter(function (h) { return h && !h.dead && typeof TimedField !== 'undefined' && h instanceof TimedField; })
        : [];
    var prevStaticHazards = Array.isArray(hazards)
        ? hazards.filter(function (h) { return h && !(typeof TimedField !== 'undefined' && h instanceof TimedField); })
        : [];
    var nextStaticHazards = (world.hazards || []).filter(function (item) { return item && !item.dead; }).map(function (item, idx) {
        var prevH = prevStaticHazards[idx];
        var inst = Object.assign(Object.create(Hazard.prototype), item);
        if (prevH && prevH.kind === inst.kind && Math.hypot((prevH.x || 0) - (inst.x || 0), (prevH.y || 0) - (inst.y || 0)) < 4) {
            inst.pulse = prevH.pulse || inst.pulse || 0;
        }
        return inst;
    });
    hazards = nextStaticHazards.concat(liveFields);

    var oldPropsById = Object.create(null);
    if (Array.isArray(biomeProps)) {
        for (var pi = 0; pi < biomeProps.length; pi++) {
            var op = biomeProps[pi];
            if (op && op.id !== undefined) oldPropsById[op.id] = op;
        }
    }
    biomeProps = (world.props || []).filter(function (item) { return item && !item.dead; }).map(function (item) {
        var existing = item.id !== undefined ? oldPropsById[item.id] : null;
        if (existing) {
            var savedPulse = existing.pulse;
            Object.assign(existing, item);
            if (isFinite(savedPulse)) existing.pulse = savedPulse;
            return existing;
        }
        return Object.assign(Object.create(BiomeProp.prototype), item);
    });
}

function ensureSnapshotPlayer(state) {
    var member = playerByNetId(state.id);
    if (!member) {
        member = new Player(state.x, state.y);
        configureMemberProfile(member, {
            netId: state.id,
            name: state.name,
            slot: state.slot,
            color: state.color,
            coins: state.coins
        });
        remotePlayers[state.id] = member;
    }
    return member;
}

function applyPlayerSnapshot(state, now) {
    var member = ensureSnapshotPlayer(state),
        isSelf = state.id === localPeerId,
        wasDowned = !!member.downed;
    configureMemberProfile(member, {
        netId: state.id,
        name: state.name,
        slot: state.slot,
        color: state.color,
        downed: isSelf ? wasDowned : state.downed,
        reviveProgress: state.revive,
        armoryReady: state.armoryReady,
        cacheReady: state.cacheReady
    });
    armoryReady[state.id] = !!state.armoryReady;
    cacheReady[state.id] = !!state.cacheReady;

    if (isSelf) {
        // Dual-Sim: Guest is authoritative for its own position, dodging & vitals (0ms feel, zero rubber-banding)
        member._visualOffsetX = 0;
        member._visualOffsetY = 0;
        if (state.coins !== undefined) setWallet(member, state.coins);
        member.reviveProgress = state.revive || 0;
        if (wasDowned && !state.downed && (state.hp > 0 || state.invuln > 0)) {
            member.downed = false;
            member.hp = Math.max(1, state.hp || member.maxHp * 0.5);
            member.armor = Math.min(member.maxArmor, state.armor || 2);
            member.invuln = 150;
            updateHUD();
        }
        return;
    } else {
        pushEntitySnapshotSample(member, state.x, state.y, state.vx, state.vy, state.angle, now);
    }

    if (isSelf && (shopMode || cacheMode)) return;

    if (!isSelf) {
        member.attackAnim = state.attackAnim || 0;
        member.attackAnimMax = state.attackAnimMax || 1;
        member.attackAnimKind = state.attackAnimKind || 'gun';
        member.attackSide = state.attackSide || 1;
        member.charge = state.charge || 0;
        member.isDashing = !!state.isDashing;
        member.bladeHaloTimer = state.bladeHaloTimer || 0;
        member.bladeHaloAngle = state.bladeHaloAngle || 0;
        member.overclock = state.overclock || 0;
        member.berserk = state.berserk || 0;
        member.echoSealTimer = state.echoSealTimer || 0;
        member.solarTemperTimer = state.solarTemper || 0;
        member.hearthWarmthTimer20 = state.hearthWarmth || 0;
        member.glacierGlideTimer20 = state.glacierGlide || 0;
        member.voidPhaseTimer20 = state.voidPhase || 0;
        member.wardAngle = state.wardAngle || 0;
        member.rrActive = !!state.rrActive;
        member.rrTime = state.rrTime || 0;
        member.rrTargetIds = Array.isArray(state.rrTargetIds) ? state.rrTargetIds.slice() : [];
        if (Array.isArray(state.floatingSlots)) {
            member.floatingSlots = state.floatingSlots.slice(0, 4).map(function (s) {
                if (!s || !s.id || !WEAPON_DEFS[s.id]) return null;
                if (!member.getWeapon(s.id)) member.inventory.push(weaponCopy(s.id));
                return Object.assign({}, s);
            });
        }
        if (state.weapon && (!member.weapon || member.weapon.id !== state.weapon)) {
            var owned = member.getWeapon(state.weapon);
            if (!owned && WEAPON_DEFS[state.weapon]) {
                owned = weaponCopy(state.weapon);
                member.inventory.push(owned);
            }
            if (owned) {
                member.weapon = owned;
                member.weaponIndex = member.inventory.indexOf(owned);
            }
        }
        if (member.weapon && state.weaponLevel) member.weapon.level = state.weaponLevel;
    }

    member.hp = state.hp;
    member.maxHp = state.maxHp;
    member.armor = state.armor;
    member.maxArmor = state.maxArmor;
    if (!isSelf) {
        member.mana = state.mana;
        member.maxMana = state.maxMana;
    }
    member.downed = !!state.downed;
    member.reviveProgress = state.revive || 0;
    if (!member.downed && member.invuln > 300) {
        member.invuln = state.invuln || 0;
    }
    setWallet(member, state.coins);
}

function spawnGuestEnemyDeath(id, x, y, radius, color, kind, elite, refEnemy) {
    if (id && seenKillIds[id]) return;
    if (id) {
        seenKillIds[id] = true;
        seenKillOrder.push(id);
        if (seenKillOrder.length > 400) delete seenKillIds[seenKillOrder.shift()];
    }
    var deadObj = refEnemy || {
        id: id || 0,
        x: x,
        y: y,
        radius: radius || 16,
        color: color || '#ff6b6b',
        kind: kind || 'grunt',
        elite: !!elite,
        draw: Entity.prototype.drawBody
    };
    dyingEnemies.push({
        enemy: deadObj,
        life: 22,
        maxLife: 22,
        x: x,
        y: y,
        radius: radius || deadObj.radius || 16,
        draw: drawDyingEnemy
    });
    if (dyingEnemies.length > 95) dyingEnemies.shift();
    addParticles(x, y, color || deadObj.color || '#ff6b6b', elite ? 14 : 9, 4);
}

function applyEnemySnapshots(list, sampleTime, sameWave) {
    var old = Object.create(null);
    enemies.forEach(function (e) { old[e.id] = e; });
    var aliveIds = Object.create(null);
    var next = [];
    var wallNow = performance.now();
    (list || []).forEach(function (s) {
        // If Guest just killed this enemy locally, ignore stale in-flight Host snapshots for 1.2s
        if (seenKillIds[s[0]] && (seenKillIds[s[0]] === true || wallNow - seenKillIds[s[0]] < 1200)) return;
        aliveIds[s[0]] = true;
        var e = old[s[0]];
        // Compact 7-field motion-only delta: [id, x, y, aim, vx, vy, orbit]
        if (s.length <= 8) {
            if (!e) return;
            pushEntitySnapshotSample(e, s[1], s[2], s[4], s[5], s[3], sampleTime);
            e.orbit = s[6] || e.orbit || 0;
            e.dead = false;
            next.push(e);
            return;
        }
        if (!e) {
            e = new Enemy(s[2], s[3], s[1]);
            e.id = s[0];
        }
        e.kind = s[1];
        pushEntitySnapshotSample(e, s[2], s[3], s[22], s[23], s[8], sampleTime);
        if (e.hp > s[4] && s[4] <= 0 && !e.dead) {
            spawnGuestEnemyDeath(e.id, e.x, e.y, e.radius, e.color, e.kind, e.elite, e);
        }
        if (e._guestLocalDmgAt && wallNow - e._guestLocalDmgAt < 260) {
            e.hp = Math.min(e.hp, s[4]);
        } else {
            e.hp = s[4];
        }
        e.maxHp = s[5];
        e.radius = s[6];
        e.color = s[7];
        e.flash = s[9];
        e.elite = !!s[10];
        e.hidden = !!s[11];
        e.burn = s[12];
        e.freeze = s[13];
        e.poison = s[14];
        e.curse = s[15];
        e.stars = s[16];
        e.shards = s[17];
        e.state = s[18];
        e.orbit = s[19];
        e.shieldHp = s[20];
        e.shieldMax = s[21];
        e.oathTime = s[24] || 0;
        e.summonTagTime = s[25] || 0;
        e.summonTagKind = s[26] || '';
        e.bubbleWard = !!s[27];
        e.bubbleTimer = s[28] || 0;
        e.dead = false;
        next.push(e);
    });
    if (sameWave) {
        Object.keys(old).forEach(function (oldId) {
            if (aliveIds[oldId] || seenKillIds[oldId]) return;
            var oe = old[oldId];
            if (oe && !oe.dead) {
                spawnGuestEnemyDeath(oe.id, oe.x, oe.y, oe.radius, oe.color, oe.kind, oe.elite, oe);
            }
        });
    }
    enemies = next;
    enemyGridReady = false;
}

function applyBulletSnapshots(list, now, sampleTime) {
    var byNetId = Object.create(null);
    var localUnmatched = [];
    var leadFrames = clamp((netEstimatedRttMs * 0.5) / TIME_STEP18, 0, 8);

    var next = [];
    for (var i = 0; i < bullets.length; i++) {
        var existing = bullets[i];
        if (!existing || existing.dead) continue;
        // Guest owns 100% of its own local projectiles — keep them running locally with zero Host snap-back!
        if (existing._isLocalSimBullet) {
            next.push(existing);
            continue;
        }
        if (existing.netId) byNetId[existing.netId] = existing;
    }

    (list || []).forEach(function (s) {
        // Compact 6-field flight delta: [netId, x, y, vx, vy, life]
        if (s.length <= 7) {
            var dNetId = s[0], dbx = s[1], dby = s[2], dbvx = s[3], dbvy = s[4];
            if (dNetId && seenConsumedBullets[dNetId] && now - seenConsumedBullets[dNetId] < 280) return;
            var eb = byNetId[dNetId];
            if (!eb) return;
            eb.vx = dbvx;
            eb.vy = dbvy;
            eb.life = s[5];
            eb.dead = false;
            if (eb._isLocalSimBullet || eb._localPredicted) {
                var tX = dbx + dbvx * leadFrames;
                var tY = dby + dbvy * leadFrames;
                var ddx = tX - eb.x, ddy = tY - eb.y;
                var dErr = Math.hypot(ddx, ddy);
                var dSnap = Math.max(240, (eb.speed || Math.hypot(dbvx, dbvy)) * 12);
                if (dErr > dSnap) {
                    eb.x = tX; eb.y = tY; eb._netCorrectionX = 0; eb._netCorrectionY = 0;
                } else if (dErr > 6) {
                    eb._netCorrectionX = clamp(ddx, -120, 120);
                    eb._netCorrectionY = clamp(ddy, -120, 120);
                } else {
                    eb._netCorrectionX = 0; eb._netCorrectionY = 0;
                }
            } else {
                pushEntitySnapshotSample(eb, dbx, dby, dbvx, dbvy, Math.atan2(dbvy, dbvx), sampleTime);
            }
            next.push(eb);
            return;
        }
        var netId = s[0], bx = s[1], by = s[2], bvx = s[3], bvy = s[4], ownerId = s[17] || '';
        if (ownerId === localPeerId) return; // Guest already simulates its own bullets locally at 0ms!
        var isOwnBullet = false;
        if (isOwnBullet && netId && seenConsumedBullets[netId] && now - seenConsumedBullets[netId] < 280) {
            return;
        }
        var bSpeed = s[22] !== undefined ? Number(s[22]) : Math.hypot(bvx, bvy);
        var b = byNetId[netId];

        if (!b && isOwnBullet && localUnmatched.length) {
            var predX = bx + bvx * leadFrames;
            var predY = by + bvy * leadFrames;
            var maxMatchDist = Math.max(220, bSpeed * (leadFrames + 5));
            var bestIdx = -1, bestDist = maxMatchDist;
            for (var li = 0; li < localUnmatched.length; li++) {
                var cand = localUnmatched[li];
                if (cand.sourceId !== s[8]) continue;
                var dot = (cand.vx || 0) * bvx + (cand.vy || 0) * bvy;
                if (bSpeed > 1 && dot < -0.25 * bSpeed * bSpeed) continue;
                var d = Math.hypot(cand.x - predX, cand.y - predY);
                if (d < bestDist) { bestDist = d; bestIdx = li; }
            }
            if (bestIdx >= 0) {
                b = localUnmatched.splice(bestIdx, 1)[0];
                b.netId = netId;
                b._hostBound = true;
            }
        }

        var bDamage = s[23] !== undefined ? Number(s[23]) : 1;
        var bKnockback = s[24] || 0;
        var bBlast = s[25] || 0;
        if (!b) {
            b = new Bullet({
                x: isOwnBullet ? bx + bvx * leadFrames : bx,
                y: isOwnBullet ? by + bvy * leadFrames : by,
                angle: Math.atan2(bvy, bvx),
                speed: bSpeed,
                damage: bDamage,
                friendly: !!s[9],
                color: s[6],
                sourceId: s[8],
                type: s[7],
                radius: s[5],
                life: s[10],
                pierce: s[18] || 0,
                homing: s[19] || 0,
                ballistic: !!s[20],
                bounce: s[21] || 0,
                knockback: bKnockback,
                blast: bBlast
            });
            b.netId = netId;
            b._isLocalSimBullet = isOwnBullet;
            if (!isOwnBullet) {
                pushEntitySnapshotSample(b, bx, by, bvx, bvy, Math.atan2(bvy, bvx), sampleTime);
            }
        } else if (isOwnBullet || b._localPredicted) {
            // Latency-compensated soft error correction so Guest's own bullets never get pulled backward!
            b._isLocalSimBullet = true;
            var targetX = bx + bvx * leadFrames;
            var targetY = by + bvy * leadFrames;
            var dx = targetX - b.x;
            var dy = targetY - b.y;
            var err = Math.hypot(dx, dy);
            var hardSnapErr = Math.max(240, bSpeed * 12);
            if (err > hardSnapErr) {
                b.x = targetX;
                b.y = targetY;
                b._netCorrectionX = 0;
                b._netCorrectionY = 0;
            } else if (err > 6) {
                b._netCorrectionX = clamp(dx, -120, 120);
                b._netCorrectionY = clamp(dy, -120, 120);
            } else {
                b._netCorrectionX = 0;
                b._netCorrectionY = 0;
            }
        } else {
            // Remote / enemy bullets use smooth Host-clock interpolation buffer (zero backward yank)
            b._isLocalSimBullet = false;
            pushEntitySnapshotSample(b, bx, by, bvx, bvy, Math.atan2(bvy, bvx), sampleTime);
        }

        b.vx = bvx;
        b.vy = bvy;
        b.speed = bSpeed;
        b.damage = bDamage;
        b.knockback = bKnockback;
        b.blast = bBlast;
        b.radius = s[5];
        b.color = s[6];
        b.type = s[7];
        b.sourceId = s[8];
        b.friendly = !!s[9];
        b.life = s[10];
        b.age = s[11];
        b.vortex = s[12];
        b.chrono = !!s[13];
        b.returning = !!s[14];
        b.returningHome = !!s[15];
        b.resonance = s[16];
        b.ownerId = ownerId;
        b.pierce = s[18] || 0;
        b.homing = s[19] || 0;
        b.bounce = s[21] || 0;
        b.dead = false;
        next.push(b);
    });

    for (var ui = 0; ui < localUnmatched.length; ui++) {
        var localBullet = localUnmatched[ui];
        var ageMs = now - (localBullet._spawnedAt || 0);
        if (!localBullet.dead && ((localBullet._spawnSeq || 0) > netLastAckSeq || ageMs < 260)) {
            next.push(localBullet);
        }
    }
    bullets = next;
}

function applyFieldSnapshots(list) {
    if (!Array.isArray(list)) return;
    var staticHazards = [];
    var oldFields = Object.create(null);
    for (var i = 0; i < hazards.length; i++) {
        var h = hazards[i];
        if (!h) continue;
        if (typeof TimedField !== 'undefined' && h instanceof TimedField) {
            if (h.netId) oldFields[h.netId] = h;
        } else {
            staticHazards.push(h);
        }
    }
    for (var j = 0; j < list.length; j++) {
        var d = list[j];
        var f = oldFields[d[0]];
        if (!f && typeof TimedField !== 'undefined') {
            f = new TimedField(d[2], d[3], d[4], d[1], d[5]);
            f.netId = d[0];
        }
        if (f) {
            f.kind = d[1];
            f.x = d[2];
            f.y = d[3];
            f.radius = d[4];
            f.life = d[5];
            f.timer = d[6] || 0;
            if (d[7]) f.targetId = d[7];
            f.dead = false;
            staticHazards.push(f);
        }
    }
    hazards = staticHazards;
}

function applyNetworkEvents(data) {
    if (networkRole !== 'guest' || !data) return;
    if (Array.isArray(data.fx) && data.fx.length) mergeEffectSnapshots(data.fx);
    if (!Array.isArray(data.ev)) return;
    var now = performance.now();
    for (var i = 0; i < data.ev.length; i++) {
        var ev = data.ev[i];
        if (!ev || !ev.k) continue;
        if (ev.by && ev.by === localPeerId) continue;
        if (ev.k === 'kill') {
            var ref = null;
            for (var ei = 0; ei < enemies.length; ei++) {
                if (enemies[ei] && enemies[ei].id === ev.id) { ref = enemies[ei]; break; }
            }
            spawnGuestEnemyDeath(ev.id, ev.x, ev.y, ev.r, ev.c, ev.kind, ev.elite, ref);
        } else if (ev.k === 'hit') {
            if (!ev.bal) {
                addParticles(ev.x, ev.y, ev.c || '#fff', ev.crit ? 7 : 3, ev.crit ? 3.5 : 2);
            }
            if (isWorldVisible(ev.x, ev.y, 90)) {
                if (ev.crit) screenShake = Math.max(screenShake, ev.bal ? 1.0 : 2.6);
                if (now - netLastGuestHitSfxMs > 65) {
                    netLastGuestHitSfxMs = now;
                    if (ev.crit) sfx('critHit19');
                    if (!runtime.weaponAudio || !runtime.weaponAudio.action(ev.src || '', 'impact')) sfx('hit');
                }
            }
        }
    }
}

function applySlashSnapshots(list, now) {
    var byNetId = Object.create(null);
    var localUnmatched = [];

    var next = [];
    for (var i = 0; i < slashes.length; i++) {
        var existing = slashes[i];
        if (!existing || existing.dead) continue;
        if (existing._localPredicted) {
            next.push(existing);
            continue;
        }
        if (existing.netId) byNetId[existing.netId] = existing;
    }

    (list || []).forEach(function (d) {
        var netId = d[0], ownerId = d[11] || '';
        if (ownerId === localPeerId) return;
        var s = byNetId[netId];
        if (!s && ownerId === localPeerId && localUnmatched.length) {
            s = localUnmatched.shift();
            s.netId = netId;
            s._hostBound = true;
        }
        if (!s) {
            s = new Slash({
                x: d[1], y: d[2], angle: d[3], radius: d[4], arc: d[5],
                color: d[6], life: d[7], maxLife: d[8], sourceId: d[9],
                damage: 0, friendly: false
            });
            s.netId = netId;
        }
        s.x = d[1]; s.y = d[2]; s.angle = d[3]; s.radius = d[4]; s.arc = d[5];
        s.color = d[6]; s.life = d[7]; s.maxLife = d[8]; s.sourceId = d[9]; s.ownerId = ownerId; s.dead = false;
        s.damage = 0; s.friendly = false; s._visualOnly = true;
        next.push(s);
    });

    for (var ui = 0; ui < localUnmatched.length; ui++) {
        var ls = localUnmatched[ui];
        if (!ls.dead && now - (ls._spawnedAt || 0) < 220) next.push(ls);
    }
    slashes = next;
}

function mergeEffectSnapshots(list) {
    if (!Array.isArray(list)) return;
    for (var i = 0; i < list.length; i++) {
        var ef = list[i];
        if (!ef || !(ef.life > 0)) continue;
        if (ef._fromPeer && ef._fromPeer === localPeerId) continue;
        var id = ef._netId;
        if (id && seenNetEffects[id]) continue;
        if (id) {
            seenNetEffects[id] = true;
            seenNetEffectsOrder.push(id);
            if (seenNetEffectsOrder.length > 600) {
                delete seenNetEffects[seenNetEffectsOrder.shift()];
            }
        }
        var duplicateLocal = false;
        for (var j = effects.length - 1; j >= Math.max(0, effects.length - 25); j--) {
            var loc = effects[j];
            if (loc && loc.type === ef.type && Math.hypot((loc.x || 0) - (ef.x || 0), (loc.y || 0) - (ef.y || 0)) < 28 && Math.abs((loc.life || 1) - (ef.life || 1)) < 0.45) {
                duplicateLocal = true;
                break;
            }
        }
        if (!duplicateLocal) effects.push(Object.assign({}, ef));
    }
    capArray(effects, 320);
}

function applyPickupSnapshots(list, now) {
    var old = Object.create(null);
    for (var i = 0; i < pickups.length; i++) {
        if (pickups[i] && pickups[i].netId) old[pickups[i].netId] = pickups[i];
    }
    var next = [];
    (list || []).forEach(function (d) {
        var isCompact = Array.isArray(d) && d.length <= 5;
        var netId = Array.isArray(d) ? d[0] : d.netId;
        var px = Array.isArray(d) ? d[1] : d.x;
        var py = Array.isArray(d) ? d[2] : d.y;
        var pvx = Array.isArray(d) ? d[3] : d.vx;
        var pvy = Array.isArray(d) ? d[4] : d.vy;
        if (isCompact) {
            var existingP = old[netId];
            if (!existingP) return;
            pushEntitySnapshotSample(existingP, px, py, pvx, pvy, null, now);
            existingP.dead = false;
            next.push(existingP);
            return;
        }
        var kind = Array.isArray(d) ? d[5] : d.kind;
        var val = Array.isArray(d) ? d[6] : d.value;
        var ownerId = Array.isArray(d) ? (d[7] || '') : (d.ownerId || '');
        var item = old[netId];
        if (!item) {
            item = new Pickup(px, py, kind, val, ownerId);
            item.netId = netId;
        } else {
            item.kind = kind;
            item.value = val;
            item.ownerId = ownerId;
        }
        pushEntitySnapshotSample(item, px, py, pvx, pvy, null, now);
        item.dead = false;
        next.push(item);
    });
    pickups = next;
}

function applyTotemSnapshots(list) {
    totems = (list || []).map(function (data) {
        return Object.assign(Object.create(Totem.prototype), data, { dead: false });
    });
}

function syncGuestSceneFromSnapshot(packet, sceneRevision) {
    if (!packet.scene) return;
    if (packet.scene === 'run' && (shopMode || cacheMode)) {
        finishArmory();
        guestScene = 'run';
        sceneMode = 'run';
        return;
    }
    if (sceneRevision <= netAppliedSceneRevision) return;
    var nextScene = packet.scene;
    if (nextScene === 'run' && !gameActive) {
        startGame(true);
    } else if (nextScene === 'armory' && !shopMode) {
        var selfState = (packet.players || []).find(function (st) { return st.id === localPeerId; });
        if (selfState && player) {
            setWallet(player, selfState.coins);
            player.hp = selfState.hp;
            player.armor = selfState.armor;
            player.mana = selfState.mana;
        }
        wave = Number(packet.wave) || wave;
        openShop();
    } else if (nextScene === 'cache' && !cacheMode && !(player && player.cacheReady)) {
        wave = Number(packet.wave) || wave;
        openCache();
    } else if (nextScene === 'run' && (shopMode || cacheMode)) {
        finishArmory();
    }
    guestScene = nextScene;
    sceneMode = nextScene;
}

function maybeRequestWorldResync(packet, now) {
    if (!window.DKNet || networkRole !== 'guest') return;
    var hostWorldRev = Number(packet.worldRevision) || 0;
    if (hostWorldRev > netAppliedWorldRevision && !packet.world && now - netLastRecoveryRequestAt > 600) {
        netLastRecoveryRequestAt = now;
        netRecoveryCount++;
        window.DKNet.sendToHost({ type: 'resync_request' }, { droppable: false });
    }
}

function applyNetworkSnapshot(packet) {
    if (networkRole !== 'guest' || !packet) return;
    var sequence = Number(packet.seq) || 0,
        sceneRevision = Math.max(0, Number(packet.sceneRevision) || 0);
    if (Number(packet.protocol) !== DK_NET_PROTOCOL) return;
    if (sequence && sequence <= netLastSnapshotSeq) return;
    if (sceneRevision < netAppliedSceneRevision) return;

    var now = performance.now();
    var sampleTime = isFinite(packet.serverTime) ? Number(packet.serverTime) : now;
    updateInterpDelay(now, sampleTime);

    if ((Number(packet.seed) >>> 0) !== runSeed) resetRunRandom(packet.seed);
    syncGuestSceneFromSnapshot(packet, sceneRevision);
    netAppliedSceneRevision = Math.max(netAppliedSceneRevision, sceneRevision);

    if (packet.world && (Number(packet.world.revision) || 0) > netAppliedWorldRevision) {
        applyWorldState(packet.world);
    } else {
        maybeRequestWorldResync(packet, now);
    }

    netLastSnapshotSeq = Math.max(netLastSnapshotSeq, sequence);
    guestScene = packet.scene || guestScene;
    sceneMode = guestScene;
    var prevWave = wave;
    var nextWave = Number(packet.wave) || wave;
    wave = nextWave;
    if (nextWave > prevWave && gameActive && guestScene === 'run') {
        var wd = el('wave-display');
        if (wd) wd.textContent = 'WAVE ' + wave;
        var wb = el('wave-banner');
        if (wb) {
            wb.textContent = 'WAVE ' + wave;
            wb.classList.add('show');
            setTimeout(function () { wb.classList.remove('show'); }, 1300);
        }
    }
    score = packet.score !== undefined ? packet.score : score;
    kills = packet.kills !== undefined ? packet.kills : kills;
    currentBiome = BIOMES[clamp(Number(packet.biome) || 0, 0, BIOMES.length - 1)] || currentBiome;
    if (Array.isArray(packet.crucible) && currentBiome && currentBiome.hazard === 'crucible') {
        if (!emberCrucibleState19 && typeof initSolarCrucible20 === 'function') initSolarCrucible20();
        if (emberCrucibleState19) {
            var prevCrucPhase = emberCrucibleState19.phase;
            var nextCrucPhase = packet.crucible[0] || 'calm';
            emberCrucibleState19.phase = nextCrucPhase;
            emberCrucibleState19.axis = packet.crucible[1] || 'h';
            emberCrucibleState19.coord = Number(packet.crucible[2]) || 0;
            emberCrucibleState19.timer = Number(packet.crucible[3]) || 0;
            emberCrucibleState19.duration = Math.max(1, Number(packet.crucible[4]) || 75);
            emberCrucibleState19.friendlyOnly = !!packet.crucible[5];
            emberCrucibleState19.surges = Number(packet.crucible[6]) || 0;
            if (prevCrucPhase !== nextCrucPhase && typeof sfxAtLine === 'function') {
                if (nextCrucPhase === 'telegraph') {
                    sfxAtLine('crucibleBell19', emberCrucibleState19.axis, emberCrucibleState19.coord, 440, 95);
                } else if (nextCrucPhase === 'surge') {
                    screenShake = Math.max(screenShake, 3.4);
                    sfxAtLine('conduitSurge19', emberCrucibleState19.axis, emberCrucibleState19.coord, 460, 105);
                }
            }
        }
    }

    (packet.players || []).forEach(function (st) { applyPlayerSnapshot(st, sampleTime); });
    Object.keys(remotePlayers).forEach(function (id) {
        if (id === localPeerId) return;
        if (!(packet.players || []).some(function (st) { return st.id === id; })) {
            delete remotePlayers[id];
        }
    });

    applyEnemySnapshots(packet.enemies, sampleTime, nextWave === prevWave);
    if (Object.prototype.hasOwnProperty.call(packet, 'bullets')) applyBulletSnapshots(packet.bullets, now, sampleTime);
    if (Object.prototype.hasOwnProperty.call(packet, 'slashes')) applySlashSnapshots(packet.slashes, now);
    if (Object.prototype.hasOwnProperty.call(packet, 'effects')) mergeEffectSnapshots(packet.effects);
    if (Object.prototype.hasOwnProperty.call(packet, 'fields')) applyFieldSnapshots(packet.fields);
    if (Object.prototype.hasOwnProperty.call(packet, 'pickups')) applyPickupSnapshots(packet.pickups, sampleTime);
    if (Object.prototype.hasOwnProperty.call(packet, 'totems')) applyTotemSnapshots(packet.totems);

    if (shopMode) syncArmoryReadyButton();
    if (cacheMode && player && player.cacheReady && typeof renderCacheWaiting === 'function') renderCacheWaiting();
}

