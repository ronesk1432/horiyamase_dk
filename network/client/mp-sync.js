/* network/client/mp-sync.js — Client prediction, reconciliation, interpolation, and host/guest combat sync. */
'use strict';

/* ============================================================================
 * CLIENT-SIDE PREDICTION & INPUT-REPLAY RECONCILIATION (Guest)
 * ============================================================================ */
function recordAndPumpLocalInput(input, step, dashMeta) {
    if (networkRole !== 'guest' || !window.DKNet) return;
    var seq = ++netInputSeq;
    var me = mainPlayer || player;
    netPendingInputs.push({
        seq: seq,
        dx: input.dx,
        dy: input.dy,
        step: step,
        terrainSlow: me && isFinite(me.terrainSlow) ? me.terrainSlow : 1,
        dashTriggered: !!(dashMeta && dashMeta.triggered),
        dashVx: dashMeta ? Number(dashMeta.vx) || 0 : 0,
        dashVy: dashMeta ? Number(dashMeta.vy) || 0 : 0,
        dashTime: dashMeta ? Number(dashMeta.time) || 0 : 0
    });
    if (netPendingInputs.length > 120) {
        netPendingInputs.splice(0, netPendingInputs.length - 120);
    }

    netInputClock += step;
    netInputAccumSteps += step;
    var sig = networkInputSignature(input);
    var changed = sig !== netLastInputSignature;
    if (changed || netInputClock >= NET_INPUT_FRAMES) {
        netInputClock = 0;
        netInputAccumSteps = 0;
        netLastInputSignature = sig;
        // Send tiny (~140B) inputs reliably on control channel so steady movement never stalls acks
        window.DKNet.sendToHost(
            {
                type: 'input',
                input: {
                    dx: input.dx,
                    dy: input.dy,
                    angle: input.angle,
                    fire: input.fire,
                    dash: input.dash,
                    switch: input.switch,
                    ability: input.ability,
                    reload: input.reload,
                    seq: seq,
                    sceneRevision: Math.max(0, netAppliedSceneRevision)
                }
            },
            { droppable: false }
        );
    }
}

function reconcileLocalPlayer(me, state) {
    var ack = Math.max(0, Math.floor(Number(state.ack) || 0));

    /* Fresh spawn / scene start before Host has processed any Guest input */
    if (ack === 0 && netPendingInputs.length === 0) {
        me.x = state.x;
        me.y = state.y;
        me._visualOffsetX = 0;
        me._visualOffsetY = 0;
        return;
    }
    if (ack < netLastAckSeq) return;
    netLastAckSeq = ack;

    /* Drop acknowledged inputs */
    var keepFrom = 0;
    while (keepFrom < netPendingInputs.length && netPendingInputs[keepFrom].seq <= ack) {
        keepFrom++;
    }
    if (keepFrom > 0) netPendingInputs.splice(0, keepFrom);

    /* Save current predicted visual position (including existing visual offset) */
    var visualX = me.x + (Number(me._visualOffsetX) || 0);
    var visualY = me.y + (Number(me._visualOffsetY) || 0);
    var savedDashState = {
        isDashing: me.isDashing,
        dashTime: me.dashTime,
        dashVector: me.dashVector ? { x: me.dashVector.x, y: me.dashVector.y } : null
    };

    /* Snap simulation state to authoritative Host state at ack */
    me.x = state.x;
    me.y = state.y;
    if (state.isDashing && isFinite(state.dashTime) && state.dashTime > 0 && state.dashVx !== undefined) {
        me.isDashing = true;
        me.dashTime = Number(state.dashTime) || 0;
        me.dashVector = { x: Number(state.dashVx) || 0, y: Number(state.dashVy) || 0 };
    } else {
        me.isDashing = false;
        me.dashTime = 0;
    }

    /* Deterministically replay all unacknowledged local inputs (including dashes!) */
    var savedSlow = me.terrainSlow;
    for (var i = 0; i < netPendingInputs.length; i++) {
        var entry = netPendingInputs[i];
        if (entry.dashTriggered && !me.isDashing && entry.dashTime > 0) {
            me.isDashing = true;
            me.dashTime = entry.dashTime;
            me.dashVector = { x: entry.dashVx, y: entry.dashVy };
        }
        me.terrainSlow = entry.terrainSlow || 1;
        integratePlayerMovement(me, entry.dx, entry.dy, entry.step);
    }
    me.terrainSlow = savedSlow;
    // Preserve live local dash animation if still dashing locally and Host hasn't caught up yet
    if (!me.isDashing && savedDashState.isDashing && netPendingInputs.length > 0 && savedDashState.dashTime > 0) {
        me.isDashing = savedDashState.isDashing;
        me.dashTime = savedDashState.dashTime;
        if (savedDashState.dashVector) me.dashVector = savedDashState.dashVector;
    }

    /* Compute residual visual error and smoothly ease it out at render time */
    var errX = visualX - me.x;
    var errY = visualY - me.y;
    var errDist = Math.hypot(errX, errY);

    if (errDist < NET_RECONCILE_DEADZONE) {
        me._visualOffsetX = 0;
        me._visualOffsetY = 0;
    } else if (errDist > NET_RECONCILE_HARD_SNAP) {
        me._visualOffsetX = 0;
        me._visualOffsetY = 0;
        netReconcileCount++;
    } else {
        me._visualOffsetX = clamp(errX, -180, 180);
        me._visualOffsetY = clamp(errY, -180, 180);
        netReconcileCount++;
    }
}

function decayVisualOffset(member, step) {
    if (!member) return;
    var vx = Number(member._visualOffsetX) || 0;
    var vy = Number(member._visualOffsetY) || 0;
    if (Math.abs(vx) < 0.08 && Math.abs(vy) < 0.08) {
        member._visualOffsetX = 0;
        member._visualOffsetY = 0;
        return;
    }
    var factor = Math.pow(0.76, step);
    member._visualOffsetX = vx * factor;
    member._visualOffsetY = vy * factor;
}

/* ============================================================================
 * HOST-CLOCK ADAPTIVE SNAPSHOT INTERPOLATION (Remote Players, Enemies, Bullets, Pickups)
 * ============================================================================ */
function refreshEstimatedRtt() {
    if (window.DKNet && typeof window.DKNet.state === 'function') {
        var st = window.DKNet.state();
        var rtt = Number(st && (st.rttMs || st.serverRttMs)) || 0;
        if (rtt > 0) {
            netEstimatedRttMs = netEstimatedRttMs ? netEstimatedRttMs * 0.8 + rtt * 0.2 : rtt;
        }
    }
    return clamp(netEstimatedRttMs || 60, 10, 350);
}

function updateInterpDelay(now, serverTime) {
    if (isFinite(serverTime) && serverTime >= 0) {
        var sampleOffset = serverTime - now;
        if (!netServerClockReady || Math.abs(sampleOffset - netServerClockOffsetMs) > 250) {
            netServerClockOffsetMs = sampleOffset;
            netServerClockReady = true;
        } else {
            // Smoothly track clock drift without letting single jittery packets skew playback
            netServerClockOffsetMs = netServerClockOffsetMs * 0.92 + sampleOffset * 0.08;
        }
    }
    if (netLastSnapshotArrivalMs > 0) {
        var gap = clamp(now - netLastSnapshotArrivalMs, 10, 220);
        var jitterSample = Math.abs(gap - netLastInterArrivalMs);
        netLastInterArrivalMs = netLastInterArrivalMs * 0.85 + gap * 0.15;
        netJitterMs = netJitterMs * 0.85 + jitterSample * 0.15;
        var baseSpan = clamp(netLastInterArrivalMs, 33, 66);
        var desired = clamp(baseSpan + netJitterMs * 2.2 + 12, NET_INTERP_MIN_MS, NET_INTERP_MAX_MS);
        netInterpDelayMs = netInterpDelayMs * 0.88 + desired * 0.12;
    }
    netLastSnapshotArrivalMs = now;
    refreshEstimatedRtt();
}

function guestRenderServerTime(now) {
    var estServerNow = netServerClockReady ? now + netServerClockOffsetMs : now;
    var target = estServerNow - netInterpDelayMs;
    if (netLastRenderServerTime === -Infinity || Math.abs(target - netLastRenderServerTime) > 400) {
        netLastRenderServerTime = target;
    } else {
        // Strictly monotonic render clock so jitter adjustments never step entities backward in time
        netLastRenderServerTime = Math.max(netLastRenderServerTime, target);
    }
    return netLastRenderServerTime;
}

function pushEntitySnapshotSample(entity, x, y, vx, vy, angle, sampleTime) {
    if (!entity) return;
    if (!Array.isArray(entity._netBuffer)) {
        entity._netBuffer = [];
        entity.x = x;
        entity.y = y;
    }
    var buf = entity._netBuffer;
    var sample = { t: sampleTime, x: x, y: y, vx: Number(vx) || 0, vy: Number(vy) || 0, angle: isFinite(angle) ? angle : null };
    if (buf.length && sampleTime <= buf[buf.length - 1].t) {
        buf[buf.length - 1] = sample;
    } else {
        buf.push(sample);
        if (buf.length > 8) buf.shift();
    }
}

function interpolateNetworkEntity(entity, renderTime, angleProp) {
    if (!entity || !Array.isArray(entity._netBuffer) || !entity._netBuffer.length) return;
    var buf = entity._netBuffer;

    if (buf.length === 1) {
        var only = buf[0];
        if (renderTime > only.t) {
            var leadMs = Math.min(renderTime - only.t, NET_MAX_EXTRAPOLATE_MS);
            var leadFrames = leadMs / 16.6667;
            entity.x = clamp(only.x + only.vx * leadFrames, -ARENA_LIMIT - 200, ARENA_LIMIT + 200);
            entity.y = clamp(only.y + only.vy * leadFrames, -ARENA_LIMIT - 200, ARENA_LIMIT + 200);
        } else {
            entity.x = only.x;
            entity.y = only.y;
        }
        if (angleProp && only.angle !== null) entity[angleProp] = only.angle;
        return;
    }

    if (renderTime <= buf[0].t) {
        entity.x = buf[0].x;
        entity.y = buf[0].y;
        if (angleProp && buf[0].angle !== null) entity[angleProp] = buf[0].angle;
        return;
    }

    var latest = buf[buf.length - 1];
    if (renderTime >= latest.t) {
        var extraMs = Math.min(renderTime - latest.t, NET_MAX_EXTRAPOLATE_MS);
        var extraFrames = extraMs / 16.6667;
        var damp = 1 - (extraMs / NET_MAX_EXTRAPOLATE_MS) * 0.45;
        entity.x = clamp(latest.x + latest.vx * extraFrames * damp, -ARENA_LIMIT - 200, ARENA_LIMIT + 200);
        entity.y = clamp(latest.y + latest.vy * extraFrames * damp, -ARENA_LIMIT - 200, ARENA_LIMIT + 200);
        if (angleProp && latest.angle !== null) entity[angleProp] = latest.angle;
        if (!entity.trailX) entity._netExtrapolating = 3;
        return;
    }

    for (var i = buf.length - 2; i >= 0; i--) {
        var s0 = buf[i], s1 = buf[i + 1];
        if (renderTime >= s0.t && renderTime <= s1.t) {
            var span = Math.max(1, s1.t - s0.t);
            var alpha = clamp((renderTime - s0.t) / span, 0, 1);
            var tx, ty;
            if (Math.hypot(s1.x - s0.x, s1.y - s0.y) > 320) {
                tx = s1.x;
                ty = s1.y;
                entity._netExtrapolating = 0;
            } else {
                tx = s0.x + (s1.x - s0.x) * alpha;
                ty = s0.y + (s1.y - s0.y) * alpha;
            }
            if (entity._netExtrapolating > 0 && !entity.trailX && Math.hypot(tx - entity.x, ty - entity.y) < 48) {
                entity.x += (tx - entity.x) * 0.55;
                entity.y += (ty - entity.y) * 0.55;
                entity._netExtrapolating--;
            } else {
                entity.x = tx;
                entity.y = ty;
                entity._netExtrapolating = 0;
            }
            if (angleProp && s0.angle !== null && s1.angle !== null) {
                entity[angleProp] = s0.angle + angleDiff(s1.angle, s0.angle) * alpha;
            }
            return;
        }
    }
}

/* ============================================================================
 * HOST AUTHORITATIVE REMOTE PLAYER SIMULATION (Zero global mutation)
 * ============================================================================ */
function runMemberUpdateClean(member, input, step, now) {
    if (!member || member.downed) return;
    input = input || {};
    if (input.reload && !member._netReloadLock) {
        withActivePlayer(member, function () {
            if (typeof member.reloadFirearm === 'function') member.reloadFirearm();
        });
        member._netReloadLock = true;
    } else if (!input.reload) {
        member._netReloadLock = false;
    }
    withActivePlayer(member, function () {
        member.update(step, now, input);
    });
}

function recordGuestLocalKill(enemyId) {
    if (!enemyId) return;
    seenKillIds[enemyId] = performance.now();
    seenKillOrder.push(enemyId);
    if (seenKillOrder.length > 400) delete seenKillIds[seenKillOrder.shift()];
}

function queueGuestHitToHost(e, appliedAmount, opts) {
    if (networkRole !== 'guest' || !e || !e.id) return;
    opts = opts || {};
    netPendingGuestHits.push({
        id: e.id,
        dmg: r2(appliedAmount),
        crit: opts.crit ? 1 : 0,
        status: opts.status || '',
        kb: r1(opts.knockback || 0),
        a: r2(opts.angle || 0),
        src: opts.sourceId || '',
        chrono: opts.chrono ? 1 : 0,
        bal: opts.ballistic ? 1 : 0
    });
    if (netPendingGuestHits.length > 80) netPendingGuestHits.shift();
}

function flushGuestHits() {
    if (networkRole !== 'guest' || !window.DKNet || !netPendingGuestHits.length) return;
    var batch = netPendingGuestHits.splice(0, netPendingGuestHits.length);
    window.DKNet.sendToHost({ type: 'peer_hits', hits: batch }, { droppable: false });
}

function broadcastGuestNewShots(newBullets, newSlashes) {
    if (networkRole !== 'guest' || !window.DKNet) return;
    if (!newBullets.length && !newSlashes.length) return;
    var bOut = [];
    for (var i = 0; i < newBullets.length; i++) {
        var b = newBullets[i];
        bOut.push([
            r1(b.x), r1(b.y), r2(b.vx), r2(b.vy), r1(b.radius || 4), b.color || '#fff',
            b.type || 'orb', b.sourceId || '', Math.round(b.life || 60), b.pierce || 0,
            b.homing || 0, b.ballistic ? 1 : 0, b.bounce || 0, r1(b.speed || Math.hypot(b.vx, b.vy))
        ]);
    }
    var sOut = [];
    for (var j = 0; j < newSlashes.length; j++) {
        var s = newSlashes[j];
        sOut.push([
            r1(s.x), r1(s.y), r2(s.angle || 0), Math.round(s.radius || 48), r2(s.arc || 1.2),
            s.color || '#fff', r1(s.life || 8), r1(s.maxLife || 8), s.sourceId || ''
        ]);
    }
    window.DKNet.sendToHost({ type: 'peer_shots', b: bOut, s: sOut }, { droppable: true });
}

var GUEST_SYNC_FX_TYPES = {
    beam: 1, lightning: 1, ring: 1, darkBloom: 1, organWave: 1,
    skyThunderBolt19: 1, legendary184Bloom: 1, legendary184Cast: 1,
    phoenixForgeBloom: 1, thunderForgeImpact: 1, furnaceBloom: 1,
    summonBurst: 1, briarBloom: 1, arsenalPrismBurst: 1, arsenalGate: 1
};

function broadcastGuestNewFxAndFields(beforeEffects, beforeHazards) {
    if (networkRole !== 'guest' || !window.DKNet) return;
    var fxOut = [];
    for (var ei = beforeEffects; ei < effects.length; ei++) {
        var ef = effects[ei];
        if (!ef || !(ef.life > 0) || ef._netId) continue;
        if (!GUEST_SYNC_FX_TYPES[ef.type]) continue;
        ef._netId = 'gfx' + nextEffectNetId++;
        var ps = plainState(ef);
        ps._netId = ef._netId;
        fxOut.push(ps);
    }
    if (fxOut.length) {
        window.DKNet.sendToHost({ type: 'peer_fx', fx: fxOut.slice(0, 16) }, { droppable: true });
    }
    var fieldsOut = [];
    for (var hi = beforeHazards; hi < hazards.length; hi++) {
        var hz = hazards[hi];
        if (!hz || hz.dead || hz.netId || hz._guestSent) continue;
        if (typeof TimedField !== 'undefined' && hz instanceof TimedField) {
            hz._guestSent = true;
            fieldsOut.push([hz.kind || 'fire', r1(hz.x), r1(hz.y), r1(hz.radius), r1(hz.life), hz.targetId || 0]);
        }
    }
    if (fieldsOut.length) {
        window.DKNet.sendToHost({ type: 'peer_fields', fields: fieldsOut }, { droppable: false });
    }
}

function emitGuestPropHit(propId) {
    if (networkRole !== 'guest' || !window.DKNet || propId === undefined) return;
    window.DKNet.sendToHost({ type: 'peer_prop_hit', id: propId }, { droppable: false });
}

function applyPeerFxOnHost(from, fxList) {
    if (networkRole !== 'host' || !Array.isArray(fxList)) return;
    for (var i = 0; i < fxList.length; i++) {
        var ef = fxList[i];
        if (!ef || !(ef.life > 0)) continue;
        var copy = Object.assign({}, ef);
        copy._fromPeer = from; // Host displays locally & forwards to other Guests (sender skips its own echo)
        effects.push(copy);
    }
    capArray(effects, 420);
}

function applyPeerFieldsOnHost(from, list) {
    if (networkRole !== 'host' || !Array.isArray(list)) return;
    var owner = remotePlayers[from];
    withActivePlayer(owner, function () {
        for (var i = 0; i < list.length; i++) {
            var d = list[i];
            if (!Array.isArray(d)) continue;
            spawnField(d[1], d[2], d[3], d[0], d[4], d[5] ? { targetId: d[5] } : null);
        }
    });
}

function applyPeerPropHitOnHost(from, propId) {
    if (networkRole !== 'host' || propId === undefined || !Array.isArray(biomeProps)) return;
    for (var i = 0; i < biomeProps.length; i++) {
        var prop = biomeProps[i];
        if (prop && !prop.dead && prop.id === propId) {
            var shooter = remotePlayers[from];
            withActivePlayer(shooter, function () {
                hitBiomeProp(prop, null);
            });
            break;
        }
    }
}

function pumpGuestPeerState(me, step, forceImmediate) {
    if (networkRole !== 'guest' || !window.DKNet || !me) return;
    netPeerStateClock += step;
    if (!forceImmediate && netPeerStateClock < NET_INPUT_FRAMES) return;
    netPeerStateClock = 0;
    var seq = ++netPeerStateSeq;
    var st = playerSnapshot(me);
    st.id = localPeerId;
    window.DKNet.sendToHost(
        {
            type: 'peer_state',
            seq: seq,
            sceneRevision: Math.max(0, netAppliedSceneRevision),
            state: st
        },
        { droppable: !forceImmediate }
    );
}

function applyPeerStateOnHost(from, data) {
    if (networkRole !== 'host' || !data || !data.state) return;
    var member = remotePlayers[from];
    if (!member) return;
    var seq = Math.max(0, Math.floor(Number(data.seq) || 0));
    var prevSeq = netLastPeerStateSeqByPeer[from] || 0;
    if (seq && seq < prevSeq) return;
    if (seq) netLastPeerStateSeqByPeer[from] = seq;
    var st = data.state;
    var arrivalNow = performance.now();
    if (member._clientAuthAt > 0) {
        var peerGap = clamp(arrivalNow - member._clientAuthAt, 10, 180);
        var prevGap = member._peerInterArrivalMs || 33;
        var peerJit = Math.abs(peerGap - prevGap);
        member._peerInterArrivalMs = prevGap * 0.84 + peerGap * 0.16;
        member._peerJitterMs = (member._peerJitterMs || 6) * 0.84 + peerJit * 0.16;
        var desiredPeerDelay = clamp(member._peerInterArrivalMs + member._peerJitterMs * 2.0 + 8, 42, 96);
        member._peerInterpMs = (member._peerInterpMs || 48) * 0.88 + desiredPeerDelay * 0.12;
    } else {
        member._peerInterpMs = 48;
    }
    member._clientAuthActive = true;
    member._clientAuthAt = arrivalNow;
    // Push Guest's authoritative position into Host-side interpolation buffer for silky 60 FPS rendering on Host!
    if (isFinite(st.x) && isFinite(st.y)) {
        var cx = clamp(Number(st.x), -ARENA_LIMIT, ARENA_LIMIT);
        var cy = clamp(Number(st.y), -ARENA_LIMIT, ARENA_LIMIT);
        var cvx = isFinite(st.vx) ? Number(st.vx) : 0;
        var cvy = isFinite(st.vy) ? Number(st.vy) : 0;
        var cang = isFinite(st.angle) ? Number(st.angle) : member.angle;
        pushEntitySnapshotSample(member, cx, cy, cvx, cvy, cang, arrivalNow);
    } else if (isFinite(st.angle)) {
        member.angle = Number(st.angle);
    }
    if (isFinite(st.hp)) member.hp = clamp(Number(st.hp), 0, member.maxHp || Number(st.maxHp) || 10);
    if (isFinite(st.armor)) member.armor = clamp(Number(st.armor), 0, member.maxArmor || Number(st.maxArmor) || 6);
    if (isFinite(st.mana)) member.mana = clamp(Number(st.mana), 0, member.maxMana || Number(st.maxMana) || 100);
    member.isDashing = !!st.isDashing;
    member.dashTime = st.isDashing ? Number(st.dashTime) || 0 : 0;
    if (st.isDashing && st.dashVx !== undefined) {
        member.dashVector = { x: Number(st.dashVx) || 0, y: Number(st.dashVy) || 0 };
    }
    member.invuln = Number(st.invuln) || 0;
    member.attackAnim = Number(st.attackAnim) || 0;
    member.attackAnimMax = Number(st.attackAnimMax) || 1;
    member.attackAnimKind = st.attackAnimKind || 'gun';
    member.attackSide = st.attackSide || 1;
    member.charge = Number(st.charge) || 0;
    member.overclock = Number(st.overclock) || 0;
    member.berserk = Number(st.berserk) || 0;
    member.echoSealTimer = Number(st.echoSealTimer) || 0;
    member.bladeHaloTimer = Number(st.bladeHaloTimer) || 0;
    member.bladeHaloAngle = Number(st.bladeHaloAngle) || 0;
    member.wardAngle = Number(st.wardAngle) || 0;
    member.solarTemperTimer = Number(st.solarTemper) || 0;
    member.hearthWarmthTimer20 = Number(st.hearthWarmth) || 0;
    member.glacierGlideTimer20 = Number(st.glacierGlide) || 0;
    member.voidPhaseTimer20 = Number(st.voidPhase) || 0;
    member.rrActive = !!st.rrActive;
    member.rrTime = Number(st.rrTime) || 0;
    if (Array.isArray(st.rrTargetIds)) member.rrTargetIds = st.rrTargetIds.slice(0, 6);
    if (Array.isArray(st.floatingSlots)) {
        member.floatingSlots = st.floatingSlots.slice(0, 4).map(function (s) {
            return s && s.id ? Object.assign({}, s) : null;
        });
    }
    if (st.weapon && (!member.weapon || member.weapon.id !== st.weapon)) {
        var owned = member.getWeapon(st.weapon);
        if (!owned && WEAPON_DEFS[st.weapon]) {
            owned = weaponCopy(st.weapon);
            member.inventory.push(owned);
        }
        if (owned) {
            member.weapon = owned;
            member.weaponIndex = member.inventory.indexOf(owned);
        }
    }
    if (member.weapon && st.weaponLevel) member.weapon.level = st.weaponLevel;
    // Track downed state reported by Guest; if all party members are downed, Host ends run
    if (st.downed && !member.downed && arrivalNow >= (member._revivedGraceUntil || 0)) {
        member.downed = true;
        member.reviveProgress = 0;
        updatePartyHud();
        var allMembers = partyPlayers();
        if (gameActive && !shopMode && !cacheMode && !lobbyActive && allMembers.length && allMembers.every(function (m) { return m && m.downed; })) {
            endGame();
        }
    }
}

function applyPeerHitsOnHost(from, hits) {
    if (networkRole !== 'host' || !Array.isArray(hits) || !hits.length) return;
    var shooter = remotePlayers[from];
    if (!shooter) return;
    var byId = Object.create(null);
    for (var i = 0; i < enemies.length; i++) {
        if (enemies[i] && !enemies[i].dead) byId[enemies[i].id] = enemies[i];
    }
    withActivePlayer(shooter, function () {
        for (var j = 0; j < hits.length; j++) {
            var h = hits[j];
            if (!h || !h.id) continue;
            var e = byId[h.id];
            if (!e || e.dead) continue; // Deduplicates double-kills cleanly!
            var maxReasonableDmg = Math.max(250, (e.maxHp || 100) * 6);
            var dmg = clamp(Number(h.dmg) || 0, 0, Math.min(25000, maxReasonableDmg));
            if (!(dmg > 0)) continue;
            damageEnemy(e, dmg, {
                direct: true,
                crit: !!h.crit,
                status: h.status || '',
                knockback: Number(h.kb) || 0,
                angle: Number(h.a) || 0,
                sourceId: h.src || '',
                chrono: !!h.chrono,
                ballistic: !!h.bal,
                ownerId: from,
                fromPeer: from
            });
        }
    });
}

function applyPeerShotsOnHost(from, data) {
    if (networkRole !== 'host' || !data) return;
    if (Array.isArray(data.b)) {
        for (var i = 0; i < data.b.length; i++) {
            var d = data.b[i];
            var b = new Bullet({
                x: d[0], y: d[1], angle: Math.atan2(d[3], d[2]), speed: d[13] || Math.hypot(d[2], d[3]),
                damage: 0, friendly: true, color: d[5], type: d[6], sourceId: d[7],
                radius: d[4], life: d[8], pierce: d[9] || 0, homing: d[10] || 0,
                ballistic: !!d[11], bounce: d[12] || 0
            });
            b.vx = d[2];
            b.vy = d[3];
            b.ownerId = from;
            b._visualOnly = true;
            b.noContact = true;
            bullets.push(b);
        }
        capArray(bullets, 1200);
    }
    if (Array.isArray(data.s)) {
        for (var j = 0; j < data.s.length; j++) {
            var sd = data.s[j];
            var sl = new Slash({
                x: sd[0], y: sd[1], angle: sd[2], radius: sd[3], arc: sd[4],
                color: sd[5], life: sd[6], maxLife: sd[7], sourceId: sd[8],
                damage: 0, friendly: false
            });
            sl.ownerId = from;
            sl._visualOnly = true;
            slashes.push(sl);
        }
    }
}

function updateRemoteParty(step, now) {
    if (networkRole !== 'host') return;
    var clock = performance.now();
    Object.keys(remotePlayers).forEach(function (id) {
        var member = remotePlayers[id];
        if (!member) return;
        // Soul Knight Dual-Sim: interpolate Guest's authoritative peer_state at 60 FPS on Host
        if (member._clientAuthActive) {
            var peerDelay = member._peerInterpMs || 48;
            var targetClock = clock - peerDelay;
            if (!isFinite(member._lastHostRenderClock) || Math.abs(targetClock - member._lastHostRenderClock) > 350) {
                member._lastHostRenderClock = targetClock;
            } else {
                member._lastHostRenderClock = Math.max(member._lastHostRenderClock, targetClock);
            }
            interpolateNetworkEntity(member, member._lastHostRenderClock, 'angle');
            if (member.attackAnim > 0) member.attackAnim = Math.max(0, member.attackAnim - step);
            if (member.invuln > 0) member.invuln = Math.max(0, member.invuln - step);
            return;
        }
        var input = remoteInputs[id] || {},
            age = clock - (input.receivedAt || 0),
            safeInput = input;
        if (age > NET_STALE_ACTION_MS) {
            safeInput = Object.assign({}, safeInput, {
                fire: false,
                dash: false,
                switch: false,
                ability: false,
                reload: false
            });
        }
        if (age > NET_STALE_MOVE_MS) {
            safeInput = Object.assign({}, safeInput, { dx: 0, dy: 0 });
        }
        runMemberUpdateClean(member, safeInput, step, now);
        var sequence = Math.max(0, Number(input.seq) || 0);
        if (sequence > (member.lastProcessedInputSeq || 0)) {
            member.lastProcessedInputSeq = sequence;
        }
    });
}

function updatePartyRevives(step) {
    if (networkRole === 'local') return;
    var list = partyPlayers();
    for (var i = 0; i < list.length; i++) {
        var fallen = list[i];
        if (!fallen || !fallen.downed) continue;
        var rescuer = null;
        for (var j = 0; j < list.length; j++) {
            var ally = list[j];
            if (ally && ally !== fallen && !ally.downed && ally.hp > 0 && Math.hypot(ally.x - fallen.x, ally.y - fallen.y) < 88) {
                rescuer = ally;
                break;
            }
        }
        fallen.reviveProgress = rescuer ? (fallen.reviveProgress || 0) + step : Math.max(0, (fallen.reviveProgress || 0) - step * 0.45);
        if (fallen.reviveProgress >= 120) {
            fallen.downed = false;
            fallen.reviveProgress = 0;
            fallen._revivedGraceUntil = performance.now() + 1200;
            fallen.hp = Math.max(1, fallen.maxHp * 0.5);
            fallen.armor = Math.min(fallen.maxArmor, 2);
            fallen.invuln = 150;
            addRing(fallen.x, fallen.y, fallen.color || '#2ecc71', 115, 8);
            addFloat('REVIVED!', fallen.x, fallen.y - 44, '#bdf7ce');
            if (fallen === (mainPlayer || player)) updateHUD();
            else if (networkRole === 'host' && window.DKNet && fallen.netId) {
                window.DKNet.send(fallen.netId, { type: 'control', action: 'revived', hp: fallen.hp, armor: fallen.armor }, { droppable: false });
            }
        }
    }
}

