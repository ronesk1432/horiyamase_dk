/* network/client/multiplayer.js — Build sync, Armory/Cache readiness, Party HUD, simulation loops, and message router. */
'use strict';

function serializeBuild(member) {
    member = member || mainPlayer || player;
    if (!member) return null;
    return {
        revision: ++netBuildSeq,
        inventory: (member.inventory || []).map(function (w) { return { id: w.id, level: w.level || 1, shots: w.shots || 0 }; }),
        weapon: member.weapon && member.weapon.id,
        floatingSlots: (member.floatingSlots || [null, null, null, null]).slice(0, 4).map(function (s) { return s && s.id ? { id: s.id } : null; }),
        stats: Object.assign({}, member.stats),
        passives: Object.assign({}, member.passives),
        pacts: Object.assign({}, member.pacts),
        items: Object.assign({}, member.items),
        itemOrder: Array.isArray(member.itemOrder) ? member.itemOrder.slice() : [],
        activeSkills: Object.assign({}, member.activeSkills),
        activeCooldowns: Object.assign({}, member.activeCooldowns),
        active: member.active,
        memories: Object.assign({}, member.memories),
        memoryProgress: Object.assign({}, member.memoryProgress),
        primeMemory: member.primeMemory || '',
        maxHp: member.maxHp,
        hp: member.hp,
        maxArmor: member.maxArmor,
        armor: member.armor,
        maxMana: member.maxMana,
        mana: member.mana,
        coins: walletFor(member),
        armoryReady: !!member.armoryReady,
        cacheReady: !!member.cacheReady
    };
}

function applyBuild(member, build) {
    if (!member || !build || typeof build !== 'object') return false;
    var revision = Math.max(0, Math.floor(Number(build.revision) || 0));
    if (revision && revision <= (member.lastBuildRevision || 0)) return false;
    if (revision) member.lastBuildRevision = revision;

    var seen = Object.create(null), nextInventory = [];
    (Array.isArray(build.inventory) ? build.inventory : []).forEach(function (entry) {
        if (!entry || !WEAPON_DEFS[entry.id] || seen[entry.id]) return;
        seen[entry.id] = true;
        var w = weaponCopy(entry.id);
        w.level = clamp(Math.round(Number(entry.level) || 1), 1, 12);
        w.shots = Math.max(0, Math.floor(Number(entry.shots) || 0));
        nextInventory.push(w);
    });
    if (nextInventory.length) {
        member.inventory = nextInventory;
        member.weapon = member.inventory.find(function (w) { return w.id === build.weapon; }) || member.inventory[0];
        member.weaponIndex = member.inventory.indexOf(member.weapon);
    }

    if (Array.isArray(build.floatingSlots)) {
        member.floatingSlots = [null, null, null, null];
        for (var fs = 0; fs < 4; fs++) {
            var slotEntry = build.floatingSlots[fs];
            if (slotEntry && slotEntry.id && member.getWeapon(slotEntry.id)) {
                var anchors = runtime.content.floatingWeaponConfig.anchors;
                member.floatingSlots[fs] = {
                    id: slotEntry.id, x: member.x + anchors[fs][0], y: member.y + anchors[fs][1],
                    angle: member.angle || 0, phase: 'idle', timer: 8 + fs * 4, windup: 12, cooldown: 24, recoil: 0
                };
            }
        }
    }

    if (build.stats && typeof build.stats === 'object') {
        Object.keys(member.stats).forEach(function (k) { if (isFinite(build.stats[k])) member.stats[k] = Number(build.stats[k]); });
    }
    if (build.passives && typeof build.passives === 'object') member.passives = Object.assign({}, build.passives);
    if (build.pacts && typeof build.pacts === 'object') member.pacts = Object.assign({}, build.pacts);
    if (build.items && typeof build.items === 'object') {
        member.items = Object.assign({}, build.items);
        member.itemOrder = Array.isArray(build.itemOrder) ? build.itemOrder.slice() : Object.keys(member.items);
        withActivePlayer(member, function () {
            if (runtime.items && typeof runtime.items.recalculate === 'function') runtime.items.recalculate(member);
        });
    }
    if (build.activeSkills && typeof build.activeSkills === 'object') member.activeSkills = Object.assign({}, build.activeSkills);
    if (build.active && ACTIVE_DEFS[build.active] && member.activeSkills[build.active]) {
        member.active = build.active;
        member.activeLevel = member.activeSkills[build.active];
    }
    if (isFinite(build.maxHp)) member.maxHp = Math.max(1, Number(build.maxHp));
    if (isFinite(build.hp)) member.hp = clamp(Number(build.hp), 0, member.maxHp);
    if (isFinite(build.maxArmor)) member.maxArmor = Math.max(0, Number(build.maxArmor));
    if (isFinite(build.armor)) member.armor = clamp(Number(build.armor), 0, member.maxArmor);
    if (isFinite(build.maxMana)) member.maxMana = Math.max(1, Number(build.maxMana));
    if (isFinite(build.mana)) member.mana = clamp(Number(build.mana), 0, member.maxMana);
    if (isFinite(build.coins)) setWallet(member, Number(build.coins));
    if (build.armoryReady !== undefined) member.armoryReady = !!build.armoryReady;
    if (build.cacheReady !== undefined) member.cacheReady = !!build.cacheReady;
    return true;
}

function sendLocalBuildUpdate() {
    var me = mainPlayer || player;
    if (!me || networkRole === 'local' || !window.DKNet) return;
    var build = serializeBuild(me);
    if (networkRole === 'guest') {
        window.DKNet.sendToHost({
            type: 'build_update',
            build: build,
            armoryReady: !!me.armoryReady,
            cacheReady: !!me.cacheReady
        });
    } else if (networkRole === 'host') {
        sendNetworkSnapshot(false);
    }
}

function requiredPartyIds() {
    var ids = (partyRoster || []).map(function (entry) { return entry.id; });
    if (ids.indexOf(localPeerId) < 0) ids.push(localPeerId || 'local');
    return ids.filter(Boolean);
}

function syncArmoryReadyButton() {
    var btn = el('continue-btn'), sub = el('shop-subtitle');
    if (!btn) return;
    if (networkRole === 'local') {
        btn.disabled = false;
        btn.classList.remove('coop-ready-btn');
        btn.textContent = 'GO (WAVE ' + (wave + 1) + ')';
        return;
    }
    btn.classList.add('coop-ready-btn');
    var me = mainPlayer || player;
    var req = requiredPartyIds();
    var readyCount = req.filter(function (id) { return !!armoryReady[id]; }).length;
    var isReady = !!(me && me.armoryReady);
    btn.disabled = false;
    btn.classList.toggle('gold', !isReady);
    btn.textContent = isReady
        ? 'READY ✓ (' + readyCount + '/' + req.length + ' · CLICK TO UNREADY)'
        : 'READY (' + readyCount + '/' + req.length + ' · WAVE ' + (wave + 1) + ')';
    if (sub) {
        sub.textContent = isReady
            ? 'READY (' + readyCount + '/' + req.length + ') — You can still buy, reroll, and edit Inventory while waiting for the party!'
            : 'PRIVATE STOCK · Each player has independent offers & rerolls. Click READY when prepared (' + readyCount + '/' + req.length + ' ready).';
    }
}

function finishArmory() {
    netPendingInputs = [];
    remoteInputs = Object.create(null);
    el('shop-room-ui').style.display = 'none';
    el('cache-screen').style.display = 'none';
    if (el('pause-screen')) el('pause-screen').style.display = 'none';
    if (inventoryOpen) closeInventory();
    shopMode = false;
    cacheMode = false;
    gamePaused = false;
    pauseReason = '';
    waveTransition = false;
    sceneMode = 'run';
    if (networkRole === 'guest') guestScene = 'run';
    partyPlayers().forEach(function (member) {
        member.armoryReady = false;
        member.cacheReady = false;
        member._visualOffsetX = 0;
        member._visualOffsetY = 0;
        member.lastProcessedInputSeq = 0;
        if (typeof member.resetRrharil === 'function') member.resetRrharil();
    });
    armoryReady = Object.create(null);
    cacheReady = Object.create(null);
    resetInputState();
    netWorldRevision++;
    applyControlLayout();
    updateCooldownHUD();
    lastTime = performance.now();
}

function maybeFinishArmory() {
    syncArmoryReadyButton();
    if (networkRole !== 'host' || !shopMode) return false;
    var req = requiredPartyIds();
    if (!req.every(function (id) { return !!armoryReady[id]; })) {
        if (window.DKNet) {
            window.DKNet.broadcast({ type: 'control', action: 'armory_ready_state', readyMap: Object.assign({}, armoryReady) });
        }
        return false;
    }
    netSceneRevision++;
    finishArmory();
    startWave();
    if (window.DKNet) {
        window.DKNet.updateRoom('run', { wave: wave, sceneRevision: netSceneRevision });
        window.DKNet.broadcast({ type: 'control', action: 'resume', wave: wave, sceneRevision: netSceneRevision });
        sendNetworkSnapshot(true);
    }
    return true;
}

function maybeFinishCache() {
    if (networkRole !== 'host' || !cacheMode) return false;
    var req = requiredPartyIds();
    if (!req.every(function (id) { return !!cacheReady[id]; })) {
        if (window.DKNet) {
            window.DKNet.broadcast({ type: 'control', action: 'cache_ready_state', readyMap: Object.assign({}, cacheReady) });
        }
        if (player && player.cacheReady && typeof renderCacheWaiting === 'function') renderCacheWaiting();
        return false;
    }
    netSceneRevision++;
    finishArmory();
    startWave();
    if (window.DKNet) {
        window.DKNet.updateRoom('run', { wave: wave, sceneRevision: netSceneRevision });
        window.DKNet.broadcast({ type: 'control', action: 'resume', wave: wave, sceneRevision: netSceneRevision });
        sendNetworkSnapshot(true);
    }
    return true;
}

function toggleArmoryReady() {
    var me = mainPlayer || player;
    if (!shopMode || !me) return;
    if (networkRole === 'local') {
        finishArmory();
        startWave();
        return;
    }
    me.armoryReady = !me.armoryReady;
    armoryReady[localPeerId] = !!me.armoryReady;
    syncArmoryReadyButton();
    showToast(me.armoryReady ? 'READY · YOU CAN STILL SHOP & EDIT GEAR' : 'UNREADY · TAKE YOUR TIME', me.armoryReady ? '#2ecc71' : '#f1c40f');
    if (networkRole === 'guest' && window.DKNet) {
        window.DKNet.sendToHost({ type: 'armory_ready', ready: !!me.armoryReady, build: serializeBuild(me) });
    } else if (networkRole === 'host') {
        maybeFinishArmory();
    }
}

function updatePartyHud() {
    var node = el('party-hud');
    if (!node) return;
    var list = partyPlayers();
    if (!isOnlineCoop() && list.length <= 1) {
        if (lastPartyHudKey !== 'off') {
            lastPartyHudKey = 'off';
            node.textContent = '';
            node.style.display = 'none';
        }
        return;
    }
    var sorted = list.slice().sort(function (a, b) { return (a.slot || 0) - (b.slot || 0); });
    var key = sorted.map(function (m) {
        return (m.netId || m.slot) + ':' + (m.playerName || '') + ':' + (m.downed ? 'D' : Math.ceil(m.hp) + '/' + Math.ceil(m.maxHp)) + ':' + (shopMode && m.armoryReady ? 'R' : '') + (cacheMode && m.cacheReady ? 'C' : '');
    }).join('|');
    if (key === lastPartyHudKey) return;
    lastPartyHudKey = key;
    node.textContent = '';
    node.style.display = 'flex';
    sorted.forEach(function (member) {
        var row = document.createElement('div');
        row.className = 'party-row' + (member.downed ? ' down' : '');
        var dot = document.createElement('i');
        dot.style.background = member.color || PARTY_COLORS[0];
        var name = document.createElement('span');
        var readyMark = (shopMode && member.armoryReady) || (cacheMode && member.cacheReady) ? ' ✓' : '';
        name.textContent = (member.playerName || 'KNIGHT') + readyMark;
        var vitals = document.createElement('b');
        vitals.textContent = member.downed ? 'DOWN' : fmt(Math.max(0, member.hp)) + '/' + fmt(member.maxHp);
        row.appendChild(dot);
        row.appendChild(name);
        row.appendChild(vitals);
        node.appendChild(row);
    });
}

function enterOfflineMode() {
    if (window.DKNet) window.DKNet.disconnect();
    networkRole = 'local';
    localPeerId = 'local';
    lobbyActive = false;
    sceneMode = 'menu';
    guestScene = 'menu';
    remotePlayers = Object.create(null);
    remoteInputs = Object.create(null);
    armoryReady = Object.create(null);
    cacheReady = Object.create(null);
    partyRoster = [];
    hostRunModifiers = null;
    hostStartCoins = 0;
    lastPartyHudKey = '';
    if (typeof resetMultiplayerRunState === 'function') {
        resetMultiplayerRunState();
    }
    netSceneRevision = 0;
    netAppliedSceneRevision = -1;
    if (typeof syncCoopBgTicker === 'function') syncCoopBgTicker();
    var pill = el('network-pill');
    if (pill) pill.style.display = 'none';
    var hud = el('party-hud');
    if (hud) { hud.textContent = ''; hud.style.display = 'none'; }
}

function drawPartyMemberOverlay(member, g) {
    if (!member || !isOnlineCoop()) return;
    g = g || ctx;
    g.save();
    g.textAlign = 'center';
    var label = (member.playerName || 'P' + ((member.slot || 0) + 1)) + (member.downed ? ' · DOWN' : '');
    g.font = '700 11.5px Ubuntu, "Noto Sans Thai", "Noto Sans SC", "Noto Sans JP", sans-serif';
    g.lineWidth = 3.2;
    g.lineJoin = 'round';
    g.strokeStyle = '#111';
    g.fillStyle = member.downed ? '#ff8d8d' : member.color || '#e74c3c';
    var labelY = member.y - 30;
    var crowdList = partyPlayers();
    for (var ci = 0; ci < crowdList.length; ci++) {
        var other = crowdList[ci];
        if (other && other !== member && Math.abs(other.x - member.x) < 82 && Math.abs(other.y - member.y) < 28) {
            labelY -= ((member.slot || 0) % 2) * 14;
            break;
        }
    }
    g.strokeText(label, member.x, labelY);
    g.fillText(label, member.x, labelY);
    g.restore();

    if (member.downed) {
        g.save();
        g.globalAlpha = 0.78;
        g.strokeStyle = member.color || '#2ecc71';
        g.lineWidth = 4;
        g.beginPath();
        g.arc(member.x, member.y, 26, -Math.PI / 2, -Math.PI / 2 + TAU * clamp((member.reviveProgress || 0) / 120, 0, 1));
        g.stroke();
        g.restore();
    }
}

/* Guest 60 Hz Hybrid Dual-Sim step:
 * - Local player prediction + dash-aware input replay
 * - Real non-destructive projectile physics + local impact sparks for own bullets
 * - Host-clock (serverTime) interpolation for remote players, enemies, remote bullets & pickups
 * - Local TimedField animation & terrainSlow parity
 */
function guestSimulationStep(step) {
    var me = mainPlayer || player;
    if (!me) return;
    var now = performance.now();
    var renderServerTime = guestRenderServerTime(now);
    var input = localInputState();
    var beforeBullets = bullets.length,
        beforeSlashes = slashes.length,
        beforeEffects = effects.length,
        beforeHazards = hazards.length;

    var prevHp = me.hp, prevDowned = !!me.downed, wasDashing = !!me.isDashing;
    if (!me.downed && !shopMode && !cacheMode) {
        runMemberUpdateClean(me, input, step, gameTimeMs);
    }
    me._visualOffsetX = 0;
    me._visualOffsetY = 0;

    processPendingShots(step);

    var newLocalBullets = [], newLocalSlashes = [];
    for (var bi = beforeBullets; bi < bullets.length; bi++) {
        var b = bullets[bi];
        if (b && !b.netId) {
            b._localPredicted = true;
            b._isLocalSimBullet = true;
            b._spawnSeq = ++netInputSeq;
            b._spawnedAt = now;
            b.ownerId = localPeerId;
            newLocalBullets.push(b);
        }
    }
    for (var si = beforeSlashes; si < slashes.length; si++) {
        var s = slashes[si];
        if (s && !s.netId) {
            s._localPredicted = true;
            s._spawnSeq = ++netInputSeq;
            s._spawnedAt = now;
            s.ownerId = localPeerId;
            newLocalSlashes.push(s);
        }
    }
    if (newLocalBullets.length || newLocalSlashes.length) {
        broadcastGuestNewShots(newLocalBullets, newLocalSlashes);
    }
    var stateUrgent = (!wasDashing && me.isDashing) || (me.hp !== prevHp) || (!!me.downed !== prevDowned) || newLocalBullets.length > 0 || newLocalSlashes.length > 0;
    if (!shopMode && !cacheMode) {
        pumpGuestPeerState(me, step, stateUrgent);
    }

    Object.keys(remotePlayers).forEach(function (id) {
        var rp = remotePlayers[id];
        if (!rp) return;
        interpolateNetworkEntity(rp, renderServerTime, 'angle');
        if (rp.attackAnim > 0) rp.attackAnim = Math.max(0, rp.attackAnim - step);
        if (rp.invuln > 0) rp.invuln = Math.max(0, rp.invuln - step);
        if (rp.bladeHaloTimer > 0) {
            rp.bladeHaloTimer = Math.max(0, rp.bladeHaloTimer - step);
            rp.bladeHaloAngle = (rp.bladeHaloAngle || 0) + 0.055 * step;
        }
        rp.wardAngle = (rp.wardAngle || 0) + 0.035 * step;
    });

    enemies.forEach(function (e) {
        interpolateNetworkEntity(e, renderServerTime, 'aim');
        if (e.flash > 0) e.flash = Math.max(0, e.flash - step);
        if (e._guestTouchCooldown > 0) e._guestTouchCooldown = Math.max(0, e._guestTouchCooldown - step);
        if (e._guestPrevState !== e.state) {
            if (e.kind === 'fireward' && e.state === 'charge') {
                e.stateTimer = 38;
                e.chargeMax20 = 38;
                if (typeof sfxAt === 'function') sfxAt('firewardCharge20', e.x, e.y, 460, 105);
            } else if (e.kind === 'snowball') {
                if (e.state === 'windup') {
                    e.stateTimer = 16;
                } else if (e.state === 'swing') {
                    e.stateTimer = 12;
                    e.stickHitDone20 = false;
                    if (typeof sfxAt === 'function') sfxAt('snowballStick20', e.x, e.y, 430, 95);
                }
            }
            e._guestPrevState = e.state;
        }
        if (e.stateTimer > 0) e.stateTimer = Math.max(0, e.stateTimer - step);
        if (e.kind === 'voidlude') {
            e.hoverTick20 = (e.hoverTick20 || 0) + step;
        } else if (e.kind === 'fireward') {
            e.wardTick20 = (e.wardTick20 || 0) + step;
            if (e.state === 'idle') e.walkBob20 = (e.walkBob20 || 0) + 0.16 * step;
        } else if (e.kind === 'snowling') {
            e.hopPhase20 = (e.hopPhase20 !== undefined ? e.hopPhase20 : ((e.id || 1) * 1.3)) + 0.28 * step;
        } else if (e.kind === 'snowball') {
            e.snowTick20 = (e.snowTick20 || 0) + step;
            if (e.state === 'idle') e.waddle20 = (e.waddle20 || 0) + 0.21 * step;
            if (e.state === 'swing' && !e.stickHitDone20 && (e.stateTimer || 0) <= 8 && me && !me.downed && !me.isDashing && !shopMode && !cacheMode) {
                var sbDist = Math.hypot(me.x - e.x, me.y - e.y);
                var sbAng = Math.atan2(me.y - e.y, me.x - e.x);
                if (sbDist <= (e.radius || 21) + (me.radius || 12) + 32 && Math.abs(angleDiff(sbAng, e.aim || 0)) <= 1.05) {
                    e.stickHitDone20 = true;
                    if (me.hit(1.15, 'snowball stick') && typeof me.applyKnockback20 === 'function') {
                        me.applyKnockback20(e.aim || 0, 5.5);
                    }
                }
            }
        }
        if (!e.dead && !e.hidden && me && !me.downed && !me.isDashing && !shopMode && !cacheMode && !(e._guestTouchCooldown > 0)) {
            if (Math.hypot(e.x - me.x, e.y - me.y) < (e.radius || 14) + (me.radius || 12)) {
                me.hit(1, e.kind || 'enemy');
                e._guestTouchCooldown = 48;
            }
        }
    });
    rebuildEnemyGrid();

    var preColB = bullets.length, preColS = slashes.length;
    if (!shopMode && !cacheMode) {
        for (var bpi = 0; bpi < biomeProps.length; bpi++) {
            if (biomeProps[bpi] && !biomeProps[bpi].dead && typeof biomeProps[bpi].update === 'function') {
                biomeProps[bpi].update(step);
            }
        }
    }

    var guestTrailMode = (runtimeSettings && runtimeSettings.graphicsTrails) || 'full';
    var simBulletCount = bullets.length;
    for (var ubi = 0; ubi < simBulletCount; ubi++) {
        var gb = bullets[ubi];
        if (!gb || gb.dead) continue;
        if (gb._isLocalSimBullet) {
            // Full native 60 Hz Bullet.prototype.update for Guest's own weapons!
            gb.update(step);
            continue;
        }
        // Remote & enemy bullets glide smoothly along Host serverTime samples (zero backward yank)
        interpolateNetworkEntity(gb, renderServerTime, null);
        gb.life -= step;
        gb.age = (gb.age || 0) + step;
        if (gb.life <= 0) gb.dead = true;
        // Keep circular trail buffer advancing just like Host
        if (!gb.dead && guestTrailMode !== 'off' && gb.trailX && gb.trailY) {
            gb.trailClock = (gb.trailClock || 0) + step;
            var tStep = guestTrailMode === 'lowfps' ? 2 : 1;
            if (gb.trailClock >= tStep) {
                gb.trailClock %= tStep;
                var tMax = (gb.vortex || gb.chrono || gb.sourceId === 'cometLongbow' || gb.sourceId === 'eclipseBow')
                    ? 11
                    : guestTrailMode === 'lowfps'
                      ? (gb.friendly ? 6 : 3)
                      : (gb.friendly ? 10 : 5);
                gb.trailX[gb.trailHead] = gb.x;
                gb.trailY[gb.trailHead] = gb.y;
                gb.trailHead = (gb.trailHead + 1) % 12;
                gb.trailCount = Math.min(tMax, (gb.trailCount || 0) + 1);
            }
        }
    }
    var simSlashCount = slashes.length;
    for (var usi = 0; usi < simSlashCount; usi++) {
        if (!slashes[usi].dead) slashes[usi].update(step);
    }

    // Animate synced TimedFields & static biome hazards locally at 60 Hz
    for (var hi = 0; hi < hazards.length; hi++) {
        var hz = hazards[hi];
        if (!hz || hz.dead) continue;
        if (typeof TimedField !== 'undefined' && hz instanceof TimedField) {
            hz.timer = (hz.timer || 0) + step;
            hz.life -= step;
            if (hz.life <= 0) hz.dead = true;
            if (!hz.dead && hz.kind === 'aurora' && hz.targetId) {
                for (var aei = 0; aei < enemies.length; aei++) {
                    if (enemies[aei] && enemies[aei].id === hz.targetId) {
                        hz.x = enemies[aei].x;
                        hz.y = enemies[aei].y;
                        break;
                    }
                }
            }
            if (!hz.dead && me && !me.downed && Math.hypot(me.x - hz.x, me.y - hz.y) < hz.radius) {
                if (hz.kind === 'frostZone') me.terrainSlow = Math.min(me.terrainSlow || 1, 0.62);
                else if (hz.kind === 'enemyFrost') me.terrainSlow = Math.min(me.terrainSlow || 1, 0.56);
                else if (hz.kind === 'enemySpore') {
                    me.terrainSlow = Math.min(me.terrainSlow || 1, 0.6);
                    if (!me.isDashing && hz.timer % 75 < step) me.hit(1, 'spore mine');
                } else if (hz.kind === 'enemyFire') {
                    if (!me.isDashing && hz.timer % 60 < step) me.hit(1, 'slag trail');
                } else if (hz.kind === 'rootTrap' && hz.timer >= 48) {
                    me.terrainSlow = Math.min(me.terrainSlow || 1, 0.42);
                    if (!me.isDashing && hz.timer % 60 < step) me.hit(1, 'root snare');
                } else if (hz.kind === 'gearMine' && hz.timer >= 54 && hz.timer - step < 54) {
                    if (!me.isDashing) me.hit(1, 'gear mine');
                } else if ((hz.kind === 'wayfarerGlassSeed' || hz.kind === 'glassSeed') && hz.timer >= 48 && hz.timer - step < 48) {
                    if (!me.isDashing) me.hit(1.15, 'glass seed');
                }
            }
        } else if (!shopMode && !cacheMode && typeof hz.update === 'function') {
            hz.update(step);
        }
    }

    if (!shopMode && !cacheMode) {
        if (typeof updateNewBiomeMechanics === 'function') updateNewBiomeMechanics(step, gameTimeMs);
        if (typeof updateSolarCrucible20 === 'function') updateSolarCrucible20(step);
        if (typeof updateCatacombBiome20 === 'function') updateCatacombBiome20(step);
        if (typeof updateFrostBiome20 === 'function') updateFrostBiome20(step);
    }

    for (var di = 0; di < dyingEnemies.length; di++) dyingEnemies[di].life -= step;
    pickups.forEach(function (p) {
        interpolateNetworkEntity(p, renderServerTime, null);
        p.spark = (p.spark || 0) + 0.16 * step;
    });
    for (var pai = 0; pai < particles.length; pai++) particles[pai].update(step);
    updateEffects(step);
    if (!shopMode && !cacheMode) {
        handleCollisions();
        var newColBullets = [], newColSlashes = [];
        for (var cbi = preColB; cbi < bullets.length; cbi++) {
            var cb = bullets[cbi];
            if (cb && !cb.netId) {
                cb._localPredicted = true;
                cb._isLocalSimBullet = true;
                cb._spawnSeq = ++netInputSeq;
                cb._spawnedAt = now;
                cb.ownerId = localPeerId;
                newColBullets.push(cb);
            }
        }
        for (var csi = preColS; csi < slashes.length; csi++) {
            var cs = slashes[csi];
            if (cs && !cs.netId) {
                cs._localPredicted = true;
                cs._spawnSeq = ++netInputSeq;
                cs._spawnedAt = now;
                cs.ownerId = localPeerId;
                newColSlashes.push(cs);
            }
        }
        if ((newColBullets.length || newColSlashes.length) && typeof broadcastGuestNewShots === 'function') {
            broadcastGuestNewShots(newColBullets, newColSlashes);
        }
        flushGuestHits();
        broadcastGuestNewFxAndFields(beforeEffects, beforeHazards);
    }
    cleanArrays();
    updateView18(step * TIME_STEP18);
    if (typeof updateSpatialAudio20 === 'function') updateSpatialAudio20();
    if (toastTimer > 0) {
        toastTimer -= step;
        if (toastTimer <= 0) el('toast').classList.remove('show');
    }
}

function enterWaitingLobby(options) {
    options = options || {};
    networkRole = options.role || 'local';
    localPeerId = options.peerId || (networkRole === 'local' ? 'local' : localPeerId);
    localPlayerName = String(options.name || localPlayerName || 'KNIGHT');
    if (options.runModifiers) hostRunModifiers = Object.assign({}, options.runModifiers);
    if (options.startCoins !== undefined) hostStartCoins = Number(options.startCoins) || 0;

    arsenalTrial = false;
    closeSandbox(true);
    gameActive = false;
    gamePaused = false;
    shopMode = false;
    cacheMode = false;
    inventoryOpen = false;
    lobbyActive = true;
    sceneMode = 'lobby';
    guestScene = 'lobby';
    wave = 0;
    score = 0;
    kills = 0;
    coins = effectiveStartCoins();
    visualTick = 0;
    visualTimeMs = 0;
    gameTimeMs = 0;
    resetTime18();

    if (typeof resetMultiplayerRunState === 'function') {
        resetMultiplayerRunState();
    }
    netSceneRevision = 0;
    netAppliedSceneRevision = -1;

    enemies = [];
    dyingEnemies = [];
    bullets = [];
    slashes = [];
    particles = [];
    effects = [];
    pickups = [];
    obstacles = [];
    hazards = [];
    biomeProps = [];
    totems = [];
    pendingShots = [];
    remotePlayers = Object.create(null);
    remoteInputs = Object.create(null);
    armoryReady = Object.create(null);
    cacheReady = Object.create(null);

    var slot = clamp(Math.floor(Number(options.slot) || 0), 0, 3);
    player = new Player((slot - 1.5) * 72, 180);
    mainPlayer = player;
    configureMemberProfile(player, {
        netId: localPeerId,
        name: localPlayerName,
        slot: slot,
        color: PARTY_COLORS[slot],
        coins: coins
    });
    applyRunModifiersToMember(player, effectiveRunModifiers());

    var dummy = new Enemy(0, -120, 'tank', { elite: false });
    dummy.maxHp = 999999;
    dummy.hp = dummy.maxHp;
    dummy.speed = 0;
    dummy.trainingDummy = true;
    enemies = [dummy];
    enemyGridReady = false;

    currentBiome = BIOMES[1] || BIOMES[0];
    currentZoom = gameplayZoom(0.75);
    targetZoom = currentZoom;
    camera = {
        x: player.x - viewportWidth / currentZoom / 2,
        y: player.y - viewportHeight / currentZoom / 2
    };
    netWorldRevision++;
    netSentWorldRevision = -1;
    setPartyRoster(options.roster || partyRoster);
    syncSandboxButton();
    updateHUD();
    updateWeaponHUD();
    updatePartyHud();
    lastTime = performance.now();
}

function lobbySimulationStep(step) {
    if (!lobbyActive || !player) return;
    if (networkRole === 'guest') {
        guestSimulationStep(step);
        return;
    }
    runMemberUpdateClean(player, localInputState(), step, gameTimeMs);
    if (networkRole === 'host') {
        updateRemoteParty(step, gameTimeMs);
    }
    processPendingShots(step);
    for (var ei = 0; ei < enemies.length; ei++) {
        var e = enemies[ei];
        if (e.trainingDummy) {
            if (e.flash > 0) e.flash = Math.max(0, e.flash - step);
            if (e.hp < e.maxHp * 0.5) e.hp = e.maxHp;
            e.x = 0;
            e.y = -120;
        } else if (!e.dead) {
            e.update(step);
        }
    }
    rebuildEnemyGrid();
    updateBullets(step);
    for (var pai = 0; pai < particles.length; pai++) particles[pai].update(step);
    updateEffects(step);
    handleCollisions();
    cleanArrays();
    updateView18(step * TIME_STEP18);
    if (networkRole === 'host') {
        netSnapshotClock += step;
        if (netSnapshotClock >= NET_SNAPSHOT_FRAMES) {
            netSnapshotClock %= NET_SNAPSHOT_FRAMES;
            sendNetworkSnapshot(false);
        }
    }
}

function broadcastHostModifiers() {
    if (networkRole !== 'host' || !window.DKNet) return;
    var rm = effectiveRunModifiers();
    var sc = effectiveStartCoins();
    hostRunModifiers = Object.assign({}, rm);
    hostStartCoins = sc;
    window.DKNet.updateRoom(lobbyActive ? 'waiting' : 'run', { runModifiers: rm, startCoins: sc });
    window.DKNet.broadcast({ type: 'control', action: 'modifiers', runModifiers: rm, startCoins: sc });
}

function leaveToMenu() {
    enterOfflineMode();
    gameActive = false;
    gamePaused = false;
    shopMode = false;
    cacheMode = false;
    inventoryOpen = false;
    ['room-screen', 'waiting-screen', 'game-over-screen', 'pause-screen', 'shop-room-ui', 'cache-screen', 'inventory-screen', 'run-setup-screen'].forEach(function (id) {
        var n = el(id);
        if (n) n.style.display = 'none';
    });
    el('start-screen').style.display = 'flex';
    v18ReturnToMainMenu();
    updatePartyHud();
}

function handleNetworkMessage(from, data) {
    if (!data || !data.type) return;
    if (data.type === 'resync_request' && networkRole === 'host') {
        sendNetworkSnapshot(true, from, true);
        return;
    }
    if (data.type === 'peer_state' && networkRole === 'host') {
        applyPeerStateOnHost(from, data);
        return;
    }
    if (data.type === 'peer_hits' && networkRole === 'host') {
        applyPeerHitsOnHost(from, data.hits);
        return;
    }
    if (data.type === 'peer_shots' && networkRole === 'host') {
        applyPeerShotsOnHost(from, data);
        return;
    }
    if (data.type === 'peer_fx' && networkRole === 'host') {
        applyPeerFxOnHost(from, data.fx);
        return;
    }
    if (data.type === 'peer_fields' && networkRole === 'host') {
        applyPeerFieldsOnHost(from, data.fields);
        return;
    }
    if (data.type === 'peer_prop_hit' && networkRole === 'host') {
        applyPeerPropHitOnHost(from, data.id);
        return;
    }
    if (data.type === 'input' && networkRole === 'host') {
        var clean = sanitizeNetworkInput(data.input),
            previous = remoteInputs[from];
        if (clean.sceneRevision < netSceneRevision && sceneMode === 'run') return;
        if (!previous || !clean.seq || clean.seq >= (previous.seq || 0)) {
            remoteInputs[from] = clean;
        }
        return;
    }
    if (data.type === 'build_update' && networkRole === 'host') {
        var member = remotePlayers[from];
        if (member && data.build) {
            applyBuild(member, data.build);
            if (data.armoryReady !== undefined) {
                member.armoryReady = !!data.armoryReady;
                armoryReady[from] = !!data.armoryReady;
            }
            if (data.cacheReady !== undefined) {
                member.cacheReady = !!data.cacheReady;
                cacheReady[from] = !!data.cacheReady;
            }
            updatePartyHud();
            if (shopMode) maybeFinishArmory();
            if (cacheMode) maybeFinishCache();
        }
        return;
    }
    if (data.type === 'armory_ready' && networkRole === 'host') {
        if (!shopMode) return;
        var rMember = remotePlayers[from];
        var nextReady = data.ready !== undefined ? !!data.ready : true;
        if (rMember) {
            if (data.build) applyBuild(rMember, data.build);
            rMember.armoryReady = nextReady;
        }
        armoryReady[from] = nextReady;
        updatePartyHud();
        maybeFinishArmory();
        return;
    }
    if (data.type === 'cache_ready' && networkRole === 'host') {
        var cMember = remotePlayers[from];
        if (cMember) {
            if (data.build) applyBuild(cMember, data.build);
            cMember.cacheReady = true;
        }
        cacheReady[from] = true;
        updatePartyHud();
        if (!cacheMode && sceneMode === 'run' && window.DKNet) {
            window.DKNet.send(from, { type: 'control', action: 'resume', wave: wave, sceneRevision: netSceneRevision }, { droppable: false });
            sendNetworkSnapshot(true, from, true);
        } else {
            maybeFinishCache();
        }
        return;
    }
    if (data.type === 'events' && networkRole === 'guest') {
        applyNetworkEvents(data);
        return;
    }
    if (data.type === 'snapshot' && networkRole === 'guest') {
        applyNetworkSnapshot(data);
        return;
    }
    if (data.type !== 'control' || networkRole !== 'guest') return;

    if (data.action === 'revived') {
        var meRev = mainPlayer || player;
        if (meRev && (meRev.downed || meRev.hp <= 0)) {
            meRev.downed = false;
            meRev.reviveProgress = 0;
            meRev.hp = Math.max(1, Number(data.hp) || meRev.maxHp * 0.5);
            meRev.armor = Math.min(meRev.maxArmor, Number(data.armor) || 2);
            meRev.invuln = 150;
            addRing(meRev.x, meRev.y, meRev.color || '#2ecc71', 115, 8);
            addFloat('REVIVED!', meRev.x, meRev.y - 44, '#bdf7ce');
            updateHUD();
        }
        return;
    }
    if (data.action === 'kicked') {
        showToast('REMOVED FROM ROOM BY HOST', '#ff6b6b');
        leaveToMenu();
        return;
    }

    if (data.action === 'modifiers') {
        if (data.runModifiers) hostRunModifiers = Object.assign({}, data.runModifiers);
        if (data.startCoins !== undefined) hostStartCoins = Number(data.startCoins) || 0;
        if (lobbyActive && player) {
            coins = effectiveStartCoins();
            setWallet(player, coins);
            applyRunModifiersToMember(player, effectiveRunModifiers());
            updateHUD();
            updateWeaponHUD();
        }
        if (typeof syncRunSetupUI === 'function') syncRunSetupUI();
        if (window.DKLobby && typeof window.DKLobby.refreshModifiersSummary === 'function') {
            window.DKLobby.refreshModifiersSummary();
        }
        showToast('HOST UPDATED EXPEDITION STATUS', '#f3d488');
        return;
    }

    if (data.action === 'armory_ready_state') {
        if (data.readyMap && typeof data.readyMap === 'object') {
            armoryReady = Object.assign({}, data.readyMap);
            partyPlayers().forEach(function (m) { if (m && m.netId) m.armoryReady = !!armoryReady[m.netId]; });
            syncArmoryReadyButton();
            updatePartyHud();
        }
        return;
    }

    if (data.action === 'cache_ready_state') {
        if (data.readyMap && typeof data.readyMap === 'object') {
            cacheReady = Object.assign({}, data.readyMap);
            partyPlayers().forEach(function (m) { if (m && m.netId) m.cacheReady = !!cacheReady[m.netId]; });
            if (cacheMode && player && player.cacheReady && typeof renderCacheWaiting === 'function') {
                renderCacheWaiting();
            }
            updatePartyHud();
        }
        return;
    }

    var controlRevision = Math.max(0, Number(data.sceneRevision) || 0);
    if (controlRevision < netAppliedSceneRevision) return;

    if (data.action === 'start') {
        if (gameActive && controlRevision <= netAppliedSceneRevision) return;
        if (Number(data.protocol) !== DK_NET_PROTOCOL) {
            showToast('CO-OP VERSION MISMATCH', '#ff6b6b');
            return;
        }
        if (data.runModifiers) hostRunModifiers = Object.assign({}, data.runModifiers);
        if (data.startCoins !== undefined) hostStartCoins = Number(data.startCoins) || 0;
        resetRunRandom(data.seed);
        netAppliedSceneRevision = controlRevision;
        startGame(true);
        guestScene = 'run';
        sceneMode = 'run';
    } else if (data.action === 'armory') {
        if (shopMode && controlRevision <= netAppliedSceneRevision) return;
        netAppliedSceneRevision = controlRevision;
        var selfState = (data.players || []).find(function (st) { return st.id === localPeerId; });
        if (selfState && player) {
            setWallet(player, selfState.coins);
            player.hp = selfState.hp;
            player.armor = selfState.armor;
            player.mana = selfState.mana;
        }
        wave = Number(data.wave) || wave;
        openShop();
        guestScene = 'armory';
        sceneMode = 'armory';
    } else if (data.action === 'cache') {
        if (cacheMode && controlRevision <= netAppliedSceneRevision) return;
        netAppliedSceneRevision = controlRevision;
        var cacheSelf = (data.players || []).find(function (st) { return st.id === localPeerId; });
        if (cacheSelf && player) {
            setWallet(player, cacheSelf.coins);
            player.hp = cacheSelf.hp;
            player.armor = cacheSelf.armor;
            player.mana = cacheSelf.mana;
        }
        wave = Number(data.wave) || wave;
        openCache();
        guestScene = 'cache';
        sceneMode = 'cache';
    } else if (data.action === 'resume') {
        if (!shopMode && !cacheMode && sceneMode === 'run' && controlRevision <= netAppliedSceneRevision) return;
        netAppliedSceneRevision = controlRevision;
        finishArmory();
        wave = Number(data.wave) || wave;
        guestScene = 'run';
        sceneMode = 'run';
        showToast('PARTY DESCENDS · WAVE ' + wave, '#bdf7ce');
    } else if (data.action === 'end') {
        netAppliedSceneRevision = controlRevision;
        endGame(data.reason || 'RUN ENDED');
    }
}

window.DKMultiplayer = {
    version: DK_GAME_VERSION,
    protocol: DK_NET_PROTOCOL,
    isMultiplayer: isMultiplayerSession,
    isOnlineCoop: isOnlineCoop,
    isSandboxAllowed: isSandboxAllowed,
    canEditRunStatus: canEditRunStatus,
    effectiveRunModifiers: effectiveRunModifiers,
    effectiveStartCoins: effectiveStartCoins,
    configureNetwork: function (options) {
        options = options || {};
        if (options.role) networkRole = options.role;
        if (options.peerId) localPeerId = options.peerId;
        if (options.name) localPlayerName = options.name;
        if (options.runModifiers) hostRunModifiers = Object.assign({}, options.runModifiers);
        if (options.startCoins !== undefined) hostStartCoins = Number(options.startCoins) || 0;
        if (options.roster) setPartyRoster(options.roster);
        if (typeof syncCoopBgTicker === 'function') syncCoopBgTicker();
        return { role: networkRole, peerId: localPeerId, snapshotHz: NET_SNAPSHOT_HZ };
    },
    enterLobby: enterWaitingLobby,
    leaveToMenu: leaveToMenu,
    setRoster: setPartyRoster,
    handleNetworkMessage: handleNetworkMessage,
    broadcastHostModifiers: broadcastHostModifiers,
    sendLocalBuildUpdate: sendLocalBuildUpdate,
    toggleArmoryReady: toggleArmoryReady,
    syncArmoryReadyButton: syncArmoryReadyButton,
    enterOfflineMode: enterOfflineMode,
    startRun: function () {
        if (networkRole === 'guest') return false;
        startGame(false, true);
        return true;
    },
    snapshotState: function () {
        var me = mainPlayer || player;
        return {
            role: networkRole,
            peerId: localPeerId,
            scene: sceneMode,
            wave: wave,
            shopMode: shopMode,
            cacheMode: cacheMode,
            partyCount: partyCount(),
            players: partyPlayers().map(playerSnapshot),
            armoryReady: Object.assign({}, armoryReady),
            visualOffset: me ? Math.hypot(Number(me._visualOffsetX) || 0, Number(me._visualOffsetY) || 0) : 0,
            interpDelayMs: Math.round(netInterpDelayMs),
            jitterMs: Math.round(netJitterMs),
            estimatedRttMs: Math.round(netEstimatedRttMs),
            serverClockReady: !!netServerClockReady,
            pendingInputs: netPendingInputs.length,
            reconcileCount: netReconcileCount,
            recoveryCount: netRecoveryCount,
            lastAckSeq: netLastAckSeq,
            inputSeq: netInputSeq
        };
    }
};
