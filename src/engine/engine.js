/* Core utilities, shared state, main game loop, runtime services, catalogs, and settings registry */

/* === src/engine/utilities.js === */
/* engine/utilities.js — data, mechanics, and static art belong to this content family. */
'use strict';



function copyData181(value) {
    return JSON.parse(JSON.stringify(value));
}

function mergeData181(target, values) {
    Object.keys(values).forEach(function (key) {
        if (key === '__proto__' || key === 'prototype' || key === 'constructor') return;
        var value = values[key];
        if (value && typeof value === 'object' && !Array.isArray(value)) {
            if (!target[key] || typeof target[key] !== 'object' || Array.isArray(target[key])) target[key] = {};
            mergeData181(target[key], value);
        } else target[key] = copyData181(value);
    });
    return target;
}

function el(id) {
        return document.getElementById(id);
    }

function hudNode(id) {
        var cached = hudNodes[id];
        if (!cached || !cached.node.isConnected)
            cached = hudNodes[id] = { node: el(id), styles: Object.create(null) };
        return cached;
    }

function getUIHooks() {
        var rt = typeof runtime !== 'undefined' ? runtime : (typeof window !== 'undefined' ? window.DKRuntime : null);
        if (!rt) return null;
        if (!rt.uiHooks) rt.uiHooks = { settingsSync: [], hudText: null };
        return rt.uiHooks;
    }

function hudTextRaw(id, value) {
        var node = hudNode(id).node,
            text = String(value);
        if (node.textContent !== text) node.textContent = text;
    }

function hudText(id, value) {
        var hooks = getUIHooks();
        if (hooks && typeof hooks.hudText === 'function') {
            return hooks.hudText(id, value, hudTextRaw);
        }
        return hudTextRaw(id, value);
    }

function hudStyle(id, property, value) {
        var cached = hudNode(id),
            prior = cached.styles[property],
            style = cached.node.style;
        if (prior && prior.value === value && style[property] === prior.applied) return;
        style[property] = value;
        cached.styles[property] = { value: value, applied: style[property] };
    }

function clamp(v, min, max) {
        return Math.max(min, Math.min(max, v));
    }

function rand(min, max) {
        return min + Math.random() * (max - min);
    }

function chance(p) {
        return Math.random() < p;
    }

function pick(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    }

function dist(a, b) {
        return Math.hypot(a.x - b.x, a.y - b.y);
    }

function angleDiff(a, b) {
        return Math.atan2(Math.sin(a - b), Math.cos(a - b));
    }

function fmt(v) {
        return Math.round(v * 10) / 10;
    }

function capArray(arr, size) {
        if (arr.length > size) {
            var removed = arr.splice(0, arr.length - size);
            for (var i = 0; i < removed.length; i++) {
                if (removed[i] && typeof removed[i] === 'object') removed[i].dead = true;
            }
        }
    }

function compactInPlace(arr, keep) {
        var write = 0;
        for (var read = 0; read < arr.length; read++) {
            var item = arr[read];
            if (keep(item)) arr[write++] = item;
        }
        arr.length = write;
        return arr;
    }

function compactDead(arr) {
        var write = 0;
        for (var read = 0; read < arr.length; read++) {
            var item = arr[read];
            if (!item.dead) arr[write++] = item;
        }
        arr.length = write;
        return arr;
    }

function compactLife(arr) {
        var write = 0;
        for (var read = 0; read < arr.length; read++) {
            var item = arr[read];
            if (item.life > 0) arr[write++] = item;
        }
        arr.length = write;
        return arr;
    }

function intervalElapsed(obj, key, step, period) {
        obj[key] = (obj[key] || 0) + step;
        if (obj[key] + 1e-7 < period) return false;
        obj[key] %= period;
        return true;
    }

function frameBlend(base, step) {
        return 1 - Math.pow(1 - base, step);
    }

function syncFrameRates(step) {
        if (frameRates.step === step) return frameRates;
        frameRates.step = step;
        frameRates.particle = Math.pow(0.96, step);
        frameRates.pickup = Math.pow(0.89, step);
        frameRates.chrono = Math.pow(0.985, step);
        frameRates.frost = Math.pow(0.986, step);
        frameRates.shake = Math.pow(0.88, step);
        frameRates.ring = frameBlend(0.18, step);
        return frameRates;
    }

function withinRadius(ax, ay, bx, by, r) {
        var dx = ax - bx,
            dy = ay - by;
        return dx * dx + dy * dy < r * r;
    }

function rarityColor(r) {
        return (RARITIES[r] || RARITIES.common).color;
    }

DKBoot.add(1, "utilities", function () {
(canvas = document.getElementById('gameCanvas'));

(ctx = canvas.getContext('2d'));

(TAU = Math.PI * 2);

(WORLD_LIMIT = 1125);

(ARENA_LIMIT = 1008);

(nextEntityId = 1);

(hudNodes = Object.create(null));

(frameRates = {
        step: NaN,
        particle: 0.96,
        pickup: 0.89,
        chrono: 0.985,
        frost: 0.986,
        shake: 0.88,
        ring: 0.18,
    });

(runtime = window.DKRuntime);
});

DKBoot.add(5, "rarities", function () {
(RARITIES = {
        common: { name: 'COMMON', color: '#ecf0f1', price: 1 },
        uncommon: { name: 'UNCOMMON', color: '#2ecc71', price: 1.22 },
        rare: { name: 'RARE', color: '#3498db', price: 1.55 },
        epic: { name: 'EPIC', color: '#9b59b6', price: 2.05 },
        mythical: { name: 'MYTHICAL', color: '#ff354d', price: 2.75 },
        legendary: { name: 'LEGENDARY', color: '#f1c40f', price: 3.2 },
    });
});

/* === src/engine/state.js === */
/* engine/state.js — data, mechanics, and static art belong to this content family. */
'use strict';



function gameplayZoom(base) {
        return base * runtimeSettings.cameraZoom;
    }

function cameraFollowFactor(base) {
        return Math.min(0.32, Math.max(0.025, base * runtimeSettings.cameraFollow));
    }

function gridKey(cx, cy) {
        var gx = cx + ENEMY_GRID_OFFSET,
            gy = cy + ENEMY_GRID_OFFSET;
        if (!Number.isFinite(gx) || !Number.isFinite(gy) || gx < 0 || gy < 0 || gx >= ENEMY_GRID_SIZE || gy >= ENEMY_GRID_SIZE) return -1;
        return gx * ENEMY_GRID_SIZE + gy;
    }

function rebuildEnemyGrid() {
        for (var k = 0; k < enemyGridActiveKeys.length; k++) enemyGrid[enemyGridActiveKeys[k]].length = 0;
        enemyGridActiveKeys.length = 0;
        for (var i = 0; i < enemies.length; i++) {
            var e = enemies[i];
            if (e.dead) continue;
            var key = gridKey(Math.floor(e.x / ENEMY_CELL), Math.floor(e.y / ENEMY_CELL));
            if (key < 0) continue;
            var cell = enemyGrid[key];
            if (!cell) cell = enemyGrid[key] = [];
            if (cell.length === 0) enemyGridActiveKeys.push(key);
            cell.push(e);
        }
        enemyGridReady = true;
    }

function fillEnemyCandidates(x, y, r, out) {
        out.length = 0;
        if (!enemyGridReady) {
            for (var ei = 0; ei < enemies.length; ei++) if (!enemies[ei].dead) out.push(enemies[ei]);
            return out;
        }
        var minX = Math.max(-ENEMY_GRID_OFFSET, Math.floor((x - r) / ENEMY_CELL)),
            maxX = Math.min(ENEMY_GRID_SIZE - ENEMY_GRID_OFFSET - 1, Math.floor((x + r) / ENEMY_CELL)),
            minY = Math.max(-ENEMY_GRID_OFFSET, Math.floor((y - r) / ENEMY_CELL)),
            maxY = Math.min(ENEMY_GRID_SIZE - ENEMY_GRID_OFFSET - 1, Math.floor((y + r) / ENEMY_CELL));
        for (var gx = minX; gx <= maxX; gx++)
            for (var gy = minY; gy <= maxY; gy++) {
                var cell = enemyGrid[(gx + ENEMY_GRID_OFFSET) * ENEMY_GRID_SIZE + (gy + ENEMY_GRID_OFFSET)];
                if (cell) for (var ci = 0; ci < cell.length; ci++) out.push(cell[ci]);
            }
        return out;
    }

function refreshViewBounds() {
        if (
            viewBounds.cameraX === camera.x &&
            viewBounds.cameraY === camera.y &&
            viewBounds.zoom === currentZoom &&
            viewBounds.width === viewportWidth &&
            viewBounds.height === viewportHeight
        )
            return viewBounds;
        var worldW = viewportWidth / currentZoom,
            worldH = viewportHeight / currentZoom;
        viewBounds.cameraX = camera.x;
        viewBounds.cameraY = camera.y;
        viewBounds.zoom = currentZoom;
        viewBounds.width = viewportWidth;
        viewBounds.height = viewportHeight;
        viewBounds.left = camera.x - 90;
        viewBounds.right = camera.x + worldW + 90;
        viewBounds.top = camera.y - 90;
        viewBounds.bottom = camera.y + worldH + 90;
        return viewBounds;
    }

function isWorldVisible(x, y, r) {
        r = r || 0;
        var v = refreshViewBounds();
        return x + r >= v.left && x - r <= v.right && y + r >= v.top && y - r <= v.bottom;
    }

var _partySoloCache = [];
var _partyCoopCache = [];
var _partyCoopPrimary = null;
var _partyCoopKeys = '';

function partyPlayers() {
        var primary = mainPlayer || player;
        if (!remotePlayers || typeof remotePlayers !== 'object') {
            _partySoloCache.length = primary ? 1 : 0;
            if (primary) _partySoloCache[0] = primary;
            return _partySoloCache;
        }
        var hasRemote = false;
        for (var rk in remotePlayers) {
            if (Object.prototype.hasOwnProperty.call(remotePlayers, rk) && remotePlayers[rk]) {
                hasRemote = true;
                break;
            }
        }
        if (!hasRemote) {
            _partySoloCache.length = primary ? 1 : 0;
            if (primary) _partySoloCache[0] = primary;
            return _partySoloCache;
        }
        var ids = Object.keys(remotePlayers).sort();
        var sig = ids.join(',');
        if (sig === _partyCoopKeys && primary === _partyCoopPrimary) {
            var unchanged = _partyCoopCache.length === (primary ? 1 : 0) + ids.length;
            if (unchanged) {
                var idx = primary ? 1 : 0;
                for (var ci = 0; ci < ids.length; ci++) {
                    if (_partyCoopCache[idx++] !== remotePlayers[ids[ci]]) { unchanged = false; break; }
                }
                if (unchanged) return _partyCoopCache;
            }
        }
        _partyCoopKeys = sig;
        _partyCoopPrimary = primary;
        _partyCoopCache.length = 0;
        if (primary) _partyCoopCache.push(primary);
        for (var i = 0; i < ids.length; i++) {
            var rp = remotePlayers[ids[i]];
            if (rp && _partyCoopCache.indexOf(rp) < 0) _partyCoopCache.push(rp);
        }
        return _partyCoopCache;
    }

function forEachLivingPlayer(fn) {
        if (typeof fn !== 'function') return;
        var members = partyPlayers();
        for (var i = 0; i < members.length; i++) {
            var m = members[i];
            if (m && !m.downed && m.hp > 0) fn(m);
        }
    }

function playerByNetId(id) {
        if (!id) return mainPlayer || player;
        var primary = mainPlayer || player;
        if (primary && (primary.netId || 'local') === id) return primary;
        if (remotePlayers && remotePlayers[id]) return remotePlayers[id];
        return null;
    }

function withActivePlayer(member, fn) {
        var target = member || mainPlayer || player;
        if (!target || typeof fn !== 'function') return typeof fn === 'function' ? fn() : undefined;
        var prevPlayer = player;
        var bStart = Array.isArray(bullets) ? bullets.length : 0;
        var sStart = Array.isArray(slashes) ? slashes.length : 0;
        var pStart = Array.isArray(pendingShots) ? pendingShots.length : 0;
        player = target;
        try {
            return fn();
        } finally {
            var ownerId = target.netId || 'local';
            if (Array.isArray(bullets)) {
                for (var bi = bStart; bi < bullets.length; bi++) {
                    if (bullets[bi] && !bullets[bi].ownerId) bullets[bi].ownerId = ownerId;
                }
            }
            if (Array.isArray(slashes)) {
                for (var si = sStart; si < slashes.length; si++) {
                    if (slashes[si] && !slashes[si].ownerId) slashes[si].ownerId = ownerId;
                }
            }
            if (Array.isArray(pendingShots)) {
                for (var pi = pStart; pi < pendingShots.length; pi++) {
                    if (pendingShots[pi] && !pendingShots[pi].ownerId) pendingShots[pi].ownerId = ownerId;
                }
            }
            player = prevPlayer;
        }
    }

function isPartyVisible(x, y, r) {
        r = r || 0;
        if (isWorldVisible(x, y, r)) return true;
        if (!networkRole || networkRole === 'local') return false;
        var members = partyPlayers();
        var reach = 1100 + r;
        var reachSq = reach * reach;
        for (var i = 0; i < members.length; i++) {
            var m = members[i];
            if (!m || m.dead) continue;
            var dx = x - m.x,
                dy = y - m.y;
            if (dx * dx + dy * dy <= reachSq) return true;
        }
        return false;
    }

function lineIntersectsView(x1, y1, x2, y2) {
        var v = refreshViewBounds();
        if (
            Math.max(x1, x2) < v.left ||
            Math.min(x1, x2) > v.right ||
            Math.max(y1, y2) < v.top ||
            Math.min(y1, y2) > v.bottom
        )
            return false;
        return true;
    }

function drawWorldList(list, margin) {
        var len = list.length;
        if (!len) return;
        var v = refreshViewBounds(),
            left = v.left,
            right = v.right,
            top = v.top,
            bottom = v.bottom,
            m = margin || 0;
        for (var i = 0; i < len; i++) {
            var item = list[i],
                radius = (item.radius || m || 16) + m,
                x = item.x,
                y = item.y;
            if (x + radius >= left && x - radius <= right && y + radius >= top && y - radius <= bottom) {
                item.draw();
                perfStats.drawnEntities++;
            } else perfStats.culledDraws++;
        }
    }

function safeRecord() {
        try {
            return JSON.parse(localStorage.getItem('dungeonKnightInfiniteRecord')) || { wave: 0, score: 0 };
        } catch (err) {
            return { wave: 0, score: 0 };
        }
    }

function saveRecord() {
        var record = safeRecord();
        record.wave = Math.max(record.wave || 0, wave);
        record.score = Math.max(record.score || 0, score);
        try {
            localStorage.setItem('dungeonKnightInfiniteRecord', JSON.stringify(record));
        } catch (err) {}
        updateRecordLine();
    }

function updateRecordLine() {
        var r = safeRecord();
        el('record-line').textContent = 'BEST WAVE ' + (r.wave || 0) + ' · HIGH SCORE ' + (r.score || 0);
    }

DKBoot.add(21, "world-state", function () {
(runtimeSettings = runtime.settings);

(gameActive = false);

(gamePaused = false);

(pauseReason = '');

(lastTime = performance.now());

(visualTick = 0);

(visualTimeMs = 0);

(gameTimeMs = 0);

(hudRefreshMs = 0);

(inventoryOpen = false);

(inventoryReturnPause = false);

(stopConfirmUntil = 0);

(score = 0);

(wave = 0);

(coins = 0);

(kills = 0);

(shopVisits = 0);

(shopRerolls = 0);

(shopMode = false);

(cacheMode = false);

(cacheOffers = []);

(waveTransition = false);

(transitionTimer = 0);

(currentBiome = BIOMES[0]);

(biomeBag = []);

(runBiomeChapter = -1);

(waveVacuum = false);

(currentZoom = gameplayZoom(0.75));

(targetZoom = gameplayZoom(0.75));

(screenShake = 0);

(worldSlowTimer = 0);

(hitstopTimer = 0);

(hitstopCooldownMs = 0);

(toastTimer = 0);

(pixelRatio = 1);

(viewportWidth = innerWidth);

(viewportHeight = innerHeight);

(touchMode = false);

(renderScale = (function () {
        try {
            return clamp(Number(localStorage.getItem('dungeonKnightRenderScale')) || 1, 0.7, 1);
        } catch (err) {
            return 1;
        }
    })());

(ENEMY_CELL = 180, ENEMY_GRID_SIZE = 40, ENEMY_GRID_OFFSET = 20);

(enemyGrid = new Array(ENEMY_GRID_SIZE * ENEMY_GRID_SIZE));

(enemyGridActiveKeys = []);

(enemyGridReady = false);

(collisionCandidates = []);

(viewBounds = {
        cameraX: NaN,
        cameraY: NaN,
        zoom: NaN,
        width: NaN,
        height: NaN,
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
    });

(perfStats = {
        collisionCandidates: 0,
        collisionChecks: 0,
        closestCandidates: 0,
        culledDraws: 0,
        drawnEntities: 0,
    });

(player = null);

(enemies = []);

(dyingEnemies = []);

(bullets = []);

(slashes = []);

(particles = []);

(effects = []);

(pickups = []);

(obstacles = []);

(hazards = []);

(biomeProps = []);

(totems = []);

(pendingShots = []);

(shopOffers = []);

(camera = { x: 0, y: 0 });

(keys = { w: false, a: false, s: false, d: false, q: false, e: false, space: false });

(mouse = { x: 0, y: 0, down: false });

(joystick = { active: false, x: 0, y: 0, originX: 0, originY: 0, id: null });

(buttons = { fire: false, dash: false, switch: false, ability: false });

(audio = {
        ctx: null,
        muted: !!runtimeSettings.sfxMuted,
        volume: clamp(Number(runtimeSettings.sfxVolume), 0, 1),
    });
});

/* === src/engine/game-loop.js === */
/* engine/game-loop.js — data, mechanics, and static art belong to this content family. */
'use strict';

// Integrate at the original 60 Hz; display refresh rate never changes game speed.
var frameTiming18 = { maxCatchUpSteps: 15, renderHz: 60, renderRemainderMs: 0, forceDraw: true, renderedFrames: 0, skippedRenderFrames: 0, pausedMode: '', droppedMs: 0,
    droppedSteps: 0, pausedDraws: 0, skippedWorldDraws: 0 };

function updateSlashes(step) {
        for (var si = 0; si < slashes.length; si++) if (!slashes[si].dead) slashes[si].update(step);
    }

function updateBullets(step, includeSlashes) {
        for (var bi = 0; bi < bullets.length; bi++) if (!bullets[bi].dead) bullets[bi].update(step);
        if (includeSlashes !== false) updateSlashes(step);
    }

function triggerHitstop(frames) {
        if (!frames || frames <= 0) return;
        if (typeof isOnlineCoop === 'function' && isOnlineCoop()) return;
        if (typeof runtimeSettings !== 'undefined' && runtimeSettings.screenShake === 0) return;
        if (gameTimeMs - (hitstopCooldownMs || 0) < 120) return;
        hitstopCooldownMs = gameTimeMs;
        hitstopTimer = Math.max(hitstopTimer || 0, clamp(frames, 1, 4));
    }

function cleanArrays() {
        compactDead(bullets);
        compactDead(slashes);
        compactLife(particles);
        compactLife(effects);
        compactDead(pickups);
        compactDead(enemies);
        compactDead(hazards);
        compactDead(biomeProps);
        compactDead(totems);
        enemyGridReady = false;
        for (var di = dyingEnemies.length - 1; di >= 0; di--)
            if (dyingEnemies[di].life <= 0) dyingEnemies.splice(di, 1);
    }

function resetTime18() { timeRemainder18 = 0; timeSteps18 = 0; timeOrigin18 = gameTimeMs; viewSeed18 = 0x142ab7; hitstopTimer = 0; hitstopCooldownMs = 0; frameTiming18.pausedMode = ''; frameTiming18.renderRemainderMs = 0; frameTiming18.forceDraw = true; }

function resetFrameClock18(now) {
        lastTime = Number.isFinite(now) ? now : performance.now();
        timeRemainder18 = 0;
        frameTiming18.pausedMode = '';
        frameTiming18.renderRemainderMs = 0; frameTiming18.forceDraw = true;
    }

function simulationStep18(ms, hooks) {
        var step = ms / TIME_STEP18;
        var previousTime = timeOrigin18 + timeSteps18 * TIME_STEP18;
        if (Math.abs(gameTimeMs - previousTime) > 1e-6) timeOrigin18 += gameTimeMs - previousTime;
        gameTimeMs = timeOrigin18 + (timeSteps18 + step) * TIME_STEP18;
        syncFrameRates(step);
        if (typeof lobbyActive !== 'undefined' && lobbyActive && (!hooks || !hooks.stop)) {
            lobbySimulationStep(step);
            timeSteps18 += step;
            return;
        }
        if (networkRole === 'guest' && (!hooks || !hooks.stop)) {
            guestSimulationStep(step);
            timeSteps18 += step;
            return;
        }
        if (hitstopTimer > 0 && !hooks && !(typeof isOnlineCoop === 'function' && isOnlineCoop())) {
            hitstopTimer = Math.max(0, hitstopTimer - step);
            updateView18(ms);
            for (var hpai = 0; hpai < particles.length; hpai++) particles[hpai].update(step * 0.35);
            updateEffects(step * 0.35);
            timeSteps18 += step;
            return;
        }
        if (hooks && hooks.beforeStep) hooks.beforeStep(ms);
        if (!hooks || hooks.world !== false) updateView18(ms);
        rebuildEnemyGrid();
        if (player && !player.downed) {
            if (typeof isOnlineCoop === 'function' && isOnlineCoop() && typeof localOverlaysBlockingInput === 'function' && localOverlaysBlockingInput()) {
                player.update(step, gameTimeMs, localInputState());
            } else {
                player.update(step, gameTimeMs);
            }
        }
        if (networkRole === 'host' && typeof updateRemoteParty === 'function')
            updateRemoteParty(step, gameTimeMs);
        if (!hooks || hooks.world !== false) {
            for (var hi = 0; hi < hazards.length; hi++) {
                var hz = hazards[hi];
                if (!hz || hz.dead || !hz.update) continue;
                if (networkRole === 'guest' && typeof TimedField !== 'undefined' && hz instanceof TimedField) continue;
                hz.update(step);
            }
            if (worldSlowTimer > 0) worldSlowTimer = Math.max(0, worldSlowTimer - step);
            updateNewBiomeMechanics(step, gameTimeMs);
            if (typeof updateSolarCrucible20 === 'function') updateSolarCrucible20(step);
            if (typeof updateCatacombBiome20 === 'function') updateCatacombBiome20(step);
            if (typeof updateVoidBiome20 === 'function') updateVoidBiome20(step);
            if (typeof updateFrostBiome20 === 'function') updateFrostBiome20(step);
            if (typeof updateGlacierBiome20 === 'function') updateGlacierBiome20(step);
            if (typeof updateSpatialAudio20 === 'function') updateSpatialAudio20();
        }
        if (hooks && hooks.afterPlayer) hooks.afterPlayer(ms);
        processPendingShots(step);
        updateSlashes(step);
        if (networkRole === 'host' && typeof nearestLivingPlayer === 'function') {
            var prevHostPlayer = player;
            for (var ei = 0; ei < enemies.length; ei++) {
                var foe = enemies[ei];
                var targetPlayer = nearestLivingPlayer(foe.x, foe.y);
                player = targetPlayer || prevHostPlayer;
                try {
                    foe.update(step);
                } finally {
                    player = prevHostPlayer;
                }
            }
        } else {
            for (var ei = 0; ei < enemies.length; ei++) enemies[ei].update(step);
        }
        if (hooks && hooks.afterEnemies) hooks.afterEnemies(ms);
        rebuildEnemyGrid();
        for (var di = 0; di < dyingEnemies.length; di++) dyingEnemies[di].life -= step;
        for (var pi = 0; pi < biomeProps.length; pi++) biomeProps[pi].update(step);
        for (var ti = 0; ti < totems.length; ti++) totems[ti].update(step);
        updateBullets(step, false);
        if (hooks && hooks.afterBullets) hooks.afterBullets(ms);
        if (!hooks || hooks.pickups !== false) {
            if (networkRole === 'host' && typeof nearestLivingPlayer === 'function') {
                var prevPickupPlayer = player;
                for (var ui = 0; ui < pickups.length; ui++) {
                    var pk = pickups[ui];
                    var targetPickupPlayer = null;
                    if (pk.kind === 'coin' && pk.ownerId && typeof playerByNetId === 'function') {
                        var coinOwner = playerByNetId(pk.ownerId);
                        if (coinOwner) {
                            if (coinOwner.downed) {
                                // Owner is downed: keep coin waiting for them rather than magnetizing to another player
                                var pr = syncFrameRates(step);
                                pk.prevX = pk.x;
                                pk.prevY = pk.y;
                                pk.spark += 0.16 * step;
                                pk.vx *= pr.pickup;
                                pk.vy *= pr.pickup;
                                pk.x += pk.vx * step;
                                pk.y += pk.vy * step;
                                continue;
                            }
                            targetPickupPlayer = coinOwner;
                        }
                    }
                    if (!targetPickupPlayer) targetPickupPlayer = nearestLivingPlayer(pk.x, pk.y);
                    player = targetPickupPlayer || prevPickupPlayer;
                    try {
                        pk.update(step);
                    } finally {
                        player = prevPickupPlayer;
                    }
                }
            } else {
                for (var ui = 0; ui < pickups.length; ui++) pickups[ui].update(step);
            }
        }
        for (var pai = 0; pai < particles.length; pai++) particles[pai].update(step);
        updateEffects(step);
        handleCollisions();
        if (networkRole === 'host') {
            if (typeof updatePartyRevives === 'function') updatePartyRevives(step);
        }
        cleanArrays();
        if (!hooks || hooks.world !== false) {
            checkWaveClear(step);
            updateTransition(step);
            if (toastTimer > 0) {
                toastTimer -= step;
                if (toastTimer <= 0) el('toast').classList.remove('show');
            }
        }
        if (networkRole === 'host' && typeof sendNetworkSnapshot === 'function') {
            netSnapshotClock += step;
            var snapInterval = typeof effectiveSnapshotFrames === 'function' ? effectiveSnapshotFrames() : NET_SNAPSHOT_FRAMES;
            if (netSnapshotClock >= snapInterval) {
                netSnapshotClock %= snapInterval;
                sendNetworkSnapshot(false);
            }
        }
        if (hooks && hooks.afterStep) hooks.afterStep(ms);
        timeSteps18 += step;
    }

function isSimRunning() {
        if (typeof lobbyActive !== 'undefined' && lobbyActive) return true;
        if (!gameActive || shopMode || cacheMode) return false;
        if (typeof isOnlineCoop === 'function' && isOnlineCoop()) return true;
        return !document.hidden && !gamePaused && !inventoryOpen;
    }

function advanceTime18(deltaMs, hooks) {
        if (!Number.isFinite(deltaMs) || deltaMs < 0) return 0;
        if ((!hooks || !hooks.force) && !isSimRunning()) {
            timeRemainder18 = 0;
            return 0;
        }
        timeRemainder18 += deltaMs;
        var count = 0, limit = hooks && hooks.unlimitedSteps ? Infinity : frameTiming18.maxCatchUpSteps;
        if (limit !== Infinity) {
            var excess = Math.max(0, Math.floor((timeRemainder18 + 1e-7) / TIME_STEP18) - limit);
            if (excess) {
                var discarded = excess * TIME_STEP18;
                timeRemainder18 = Math.max(0, timeRemainder18 - discarded);
                frameTiming18.droppedSteps += excess;
                frameTiming18.droppedMs += discarded;
            }
        }
        while (timeRemainder18 + 1e-7 >= TIME_STEP18 && count < limit) {
            timeRemainder18 = Math.max(0, timeRemainder18 - TIME_STEP18);
            simulationStep18(TIME_STEP18, hooks);
            count++;
            if (hooks && hooks.stop && hooks.stop()) break;
            if ((!hooks || !hooks.force) && !isSimRunning()) {
                timeRemainder18 = 0;
                break;
            }
        }
        return count;
    }

function attackDeadline18(p, now, rate) {
        var continuous = now - p.lastShot <= rate + TIME_STEP18 + 1e-5;
        return continuous ? p.lastShot + rate : now;
    }

function updateView18(deltaMs) {
        if (!player) return;
        var step = deltaMs / TIME_STEP18;
        targetZoom = gameplayZoom(player.weapon && player.weapon.handler === 'rail' ? .66 : .75);
        currentZoom += (targetZoom - currentZoom) * frameBlend(.05, step);
        var follow = frameBlend(cameraFollowFactor(.1), step);
        camera.x += (player.x - viewportWidth / currentZoom / 2 - camera.x) * follow;
        camera.y += (player.y - viewportHeight / currentZoom / 2 - camera.y) * follow;
        if (screenShake > 0) {
            var shake = screenShake * runtimeSettings.screenShake;
            camera.x += viewRandom18() * shake * 2 - shake;
            camera.y += viewRandom18() * shake * 2 - shake;
            screenShake *= Math.pow(.88, step);
        }
    }

function viewRandom18() {
        viewSeed18 = (Math.imul(viewSeed18, 1664525) + 1013904223) >>> 0;
        return viewSeed18 / 4294967296;
    }

function visualRandom18() {
        visualSeed18 = (Math.imul(visualSeed18, 1664525) + 1013904223) >>> 0;
        return visualSeed18 / 4294967296;
    }

function renderTime18() {
        var random = Math.random;
        Math.random = visualRandom18;
        try { if (shopMode && inventoryOpen) drawShopRoom(); else drawGame(); }
        finally { Math.random = random; }
    }

function presentationDue18(deltaMs) {
        var targetHz = runtimeSettings && Number.isFinite(Number(runtimeSettings.graphicsTargetFps))
            ? Number(runtimeSettings.graphicsTargetFps)
            : frameTiming18.renderHz;
        frameTiming18.renderHz = targetHz > 0 ? targetHz : 0;
        if (targetHz <= 0) {
            frameTiming18.forceDraw = false;
            frameTiming18.renderedFrames++;
            return true;
        }
        var interval = 1000 / targetHz;
        frameTiming18.renderRemainderMs += Math.min(Math.max(0, deltaMs), frameTiming18.maxCatchUpSteps * TIME_STEP18);
        var due = frameTiming18.renderRemainderMs + 1e-7 >= interval;
        if (due) frameTiming18.renderRemainderMs = Math.max(0, frameTiming18.renderRemainderMs - Math.floor((frameTiming18.renderRemainderMs + 1e-7) / interval) * interval);
        if (frameTiming18.forceDraw || graphicsLastDraw === -Infinity) { due = true; frameTiming18.forceDraw = false; }
        if (due) frameTiming18.renderedFrames++; else frameTiming18.skippedRenderFrames++;
        return due;
    }

function loop(now, fromBgTimer) {
        if (!fromBgTimer) requestAnimationFrame(loop);
        var deltaMs = Math.max(0, now - lastTime);
        lastTime = now;
        var onlineCoop = typeof isOnlineCoop === 'function' && isOnlineCoop();
        if (document.hidden && !onlineCoop) { timeRemainder18 = 0; frameTiming18.renderRemainderMs = 0; frameTiming18.forceDraw = true; frameTiming18.pausedMode = ''; return; }
        if (!isSimRunning()) {
            timeRemainder18 = 0; frameTiming18.renderRemainderMs = 0; frameTiming18.forceDraw = true;
            var mode = [gameActive, pauseReason, inventoryOpen, shopMode, cacheMode].join('|');
            if (!gameActive && el('start-screen').style.display !== 'none') {
                frameTiming18.pausedMode = '';
                frameTiming18.skippedWorldDraws++;
            } else if (mode !== frameTiming18.pausedMode || graphicsLastDraw === -Infinity) {
                frameTiming18.pausedMode = mode;
                frameTiming18.pausedDraws++;
                renderTime18();
            } else frameTiming18.skippedWorldDraws++;
            return;
        }
        frameTiming18.pausedMode = '';
        visualTimeMs += Math.min(deltaMs, frameTiming18.maxCatchUpSteps * TIME_STEP18);
        visualTick = visualTimeMs / TIME_STEP18;
        advanceTime18(deltaMs);
        hudRefreshMs += deltaMs;
        if (hudRefreshMs >= 120) {
            hudRefreshMs %= 120;
            updateHUD(); updateWeaponHUD();
            if (typeof updatePartyHud === 'function') updatePartyHud();
        }
        if (!document.hidden && presentationDue18(deltaMs)) renderTime18();
    }

function startGame(fromNetwork, isCoopHost) {
        fromNetwork = fromNetwork === true;
        isCoopHost = isCoopHost === true;
        if (!fromNetwork && !isCoopHost && typeof enterOfflineMode === 'function') enterOfflineMode();
        if (!fromNetwork && typeof resetRunRandom === 'function') resetRunRandom();
        arsenalTrial = false;
        lobbyActive = false;
        sceneMode = 'run';
        if (fromNetwork) guestScene = 'run';
        el('trial-tools').style.display = 'none';
        el('trial-screen').style.display = 'none';
        if (el('run-setup-screen')) el('run-setup-screen').style.display = 'none';
        if (el('room-screen')) el('room-screen').style.display = 'none';
        if (el('waiting-screen')) el('waiting-screen').style.display = 'none';
        resetInputState();
        el('start-screen').style.display = 'none';
        el('game-over-screen').style.display = 'none';
        el('pause-screen').style.display = 'none';
        el('shop-room-ui').style.display = 'none';
        el('wiki-screen').style.display = 'none';
        el('cache-screen').style.display = 'none';
        if (el('inventory-screen')) el('inventory-screen').style.display = 'none';
        if (el('settings-screen')) el('settings-screen').style.display = 'none';
        if (el('sandbox-screen')) el('sandbox-screen').style.display = 'none';
        if (el('toast')) el('toast').classList.remove('show');
        if (el('wave-banner')) el('wave-banner').classList.remove('show');
        toastTimer = 0;
        inventoryReturnPause = false;
        stopConfirmUntil = 0;
        if (typeof resetBlastClock183 === 'function') resetBlastClock183();
        cacheMode = false;
        cacheOffers = [];
        gameActive = true;
        gamePaused = false;
        shopMode = false;
        pauseReason = '';
        visualTick = 0;
        visualTimeMs = 0;
        gameTimeMs = 0;
        resetTime18();
        hudRefreshMs = 0;
        inventoryOpen = false;
        score = 0;
        wave = 0;
        biomeBag = [];
        runBiomeChapter = -1;
        newBiomeMechanics = null;
        var startGold = typeof effectiveStartCoins === 'function'
            ? effectiveStartCoins()
            : Math.max(0, Math.min(Number.MAX_SAFE_INTEGER, Math.floor(Number(runtimeSettings.startCoins) || 0)));
        coins = startGold;
        kills = 0;
        shopVisits = 0;
        shopRerolls = 0;
        waveTransition = false;
        waveVacuum = false;
        transitionTimer = 0;
        currentZoom = gameplayZoom(0.75);
        targetZoom = gameplayZoom(0.75);
        screenShake = 0;
        worldSlowTimer = 0;
        hitstopTimer = 0;
        hitstopCooldownMs = 0;
        enemies = [];
        for (var egk = 0; egk < enemyGridActiveKeys.length; egk++) {
            if (enemyGrid[enemyGridActiveKeys[egk]]) enemyGrid[enemyGridActiveKeys[egk]].length = 0;
        }
        enemyGridActiveKeys.length = 0;
        enemyGridReady = false;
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
        shopOffers = [];

        if (typeof resetMultiplayerRunState === 'function') {
            resetMultiplayerRunState();
        } else {
            netInputSeq = 0;
            netLastAckSeq = 0;
            netInputClock = 0;
            netInputAccumSteps = 0;
            netSnapshotClock = 0;
            netSnapshotSeq = 0;
            netLastSnapshotSeq = 0;
            netAppliedWorldRevision = -1;
            netPendingInputs = [];
            netLastInputSignature = '';
        }
        remotePlayers = Object.create(null);
        remoteInputs = Object.create(null);
        armoryReady = Object.create(null);
        cacheReady = Object.create(null);

        var mySlot = 0;
        if (Array.isArray(partyRoster) && partyRoster.length) {
            var meEntry = partyRoster.find(function (r) { return r && r.id === localPeerId; });
            if (meEntry && meEntry.slot !== undefined) mySlot = meEntry.slot;
        }
        var spawnX = (typeof isOnlineCoop === 'function' && isOnlineCoop()) ? (mySlot - 1.5) * 64 : 0;
        player = new Player(spawnX, 0);
        mainPlayer = player;
        if (typeof configureMemberProfile === 'function') {
            configureMemberProfile(player, {
                netId: localPeerId || 'local',
                name: localPlayerName || 'KNIGHT',
                slot: mySlot,
                color: PARTY_COLORS[mySlot] || PARTY_COLORS[0],
                coins: coins
            });
        }
        var rm = typeof effectiveRunModifiers === 'function'
            ? effectiveRunModifiers()
            : (runtimeSettings && runtimeSettings.runModifiers ? Object.assign({}, runtimeSettings.runModifiers) : null);
        if (rm) {
            if (typeof applyRunModifiersToMember === 'function') {
                applyRunModifiersToMember(player, rm);
            } else {
                player.runModifiers185 = Object.assign({}, rm);
                var vitMult = clamp((Number(rm.playerHpPct) || 100) / 100, 0.5, 3);
                player.maxHp = Math.max(1, Math.round(10 * vitMult * 2) / 2);
                player.hp = player.maxHp;
                player.maxArmor = Math.max(0, Math.round(6 * vitMult * 2) / 2);
                player.armor = player.maxArmor;
                var sw = rm.startWeapon || 'rustPistol';
                var chosenId = 'rustPistol';
                if (sw !== 'rustPistol' && typeof WEAPON_DEFS !== 'undefined') {
                    var allWeaponIds = Object.keys(WEAPON_DEFS);
                    if (WEAPON_DEFS[sw]) chosenId = sw;
                    else {
                        var pickFrom = function (pool) { return pool.length ? pool[Math.floor(Math.random() * pool.length)] : chosenId; };
                        if (sw === 'randomCommon') chosenId = pickFrom(allWeaponIds.filter(function (id) { return WEAPON_DEFS[id].rarity === 'common' || WEAPON_DEFS[id].rarity === 'uncommon'; }));
                        else if (sw === 'randomRare') chosenId = pickFrom(allWeaponIds.filter(function (id) { return WEAPON_DEFS[id].rarity === 'rare' || WEAPON_DEFS[id].rarity === 'epic'; }));
                        else if (sw === 'randomLegendary') chosenId = pickFrom(allWeaponIds.filter(function (id) { return WEAPON_DEFS[id].rarity === 'legendary' || WEAPON_DEFS[id].rarity === 'mythical'; }));
                        else if (sw === 'randomAny') chosenId = pickFrom(allWeaponIds);
                    }
                }
                if (typeof WEAPON_DEFS !== 'undefined' && WEAPON_DEFS[chosenId]) {
                    var startW = weaponCopy(chosenId);
                    player.inventory = [startW];
                    player.weaponIndex = 0;
                    player.weapon = startW;
                }
            }
        }
        if (networkRole === 'host' && Array.isArray(partyRoster)) {
            partyRoster.forEach(function (entry, idx) {
                if (!entry || entry.id === localPeerId) return;
                var rSlot = entry.slot !== undefined ? entry.slot : idx;
                var remote = new Player((rSlot - 1.5) * 64, 0);
                configureMemberProfile(remote, {
                    netId: entry.id,
                    name: entry.name || 'KNIGHT',
                    slot: rSlot,
                    color: PARTY_COLORS[rSlot] || PARTY_COLORS[3],
                    coins: startGold
                });
                if (rm) applyRunModifiersToMember(remote, rm);
                remotePlayers[entry.id] = remote;
            });
        }
        camera = { x: player.x - viewportWidth / currentZoom / 2, y: player.y - viewportHeight / currentZoom / 2 };
        lastTime = performance.now();
        updateHUD();
        updateWeaponHUD();
        if (typeof updatePartyHud === 'function') updatePartyHud();
        if (networkRole !== 'guest') {
            if (networkRole === 'host') netSceneRevision++;
            startWave();
            if (networkRole === 'host' && window.DKNet) {
                window.DKNet.updateRoom('run', {
                    wave: wave,
                    players: partyCount(),
                    sceneRevision: netSceneRevision,
                    seed: runSeed,
                    protocol: DK_NET_PROTOCOL,
                    runModifiers: rm,
                    startCoins: startGold
                });
                window.DKNet.broadcast({
                    type: 'control',
                    action: 'start',
                    sceneRevision: netSceneRevision,
                    seed: runSeed,
                    protocol: DK_NET_PROTOCOL,
                    version: DK_GAME_VERSION,
                    runModifiers: rm,
                    startCoins: startGold
                });
                sendNetworkSnapshot(true);
            }
        }
        syncSandboxButton();
    }

function endGame(reason) {
        if (!arsenalTrial) {
            if (!gameActive) return;
            if (networkRole === 'host' && window.DKNet) {
                netSceneRevision++;
                window.DKNet.updateRoom('ended', { wave: wave, sceneRevision: netSceneRevision });
                window.DKNet.broadcast({
                    type: 'control',
                    action: 'end',
                    sceneRevision: netSceneRevision,
                    reason: reason || 'PARTY DEFEATED'
                });
            }
            resetInputState();
            var stopped = reason === 'RUN ENDED';
            gameActive = false;
            gamePaused = false;
            shopMode = false;
            cacheMode = false;
            cacheOffers = [];
            inventoryOpen = false;
            el('shop-room-ui').style.display = 'none';
            el('cache-screen').style.display = 'none';
            el('inventory-screen').style.display = 'none';
            el('pause-screen').style.display = 'none';
            if (!stopped) sfx('death');
            saveRecord();
            el('game-over-title').textContent = stopped ? 'RUN ENDED' : 'YOU DIED';
            el('final-wave').textContent = wave;
            el('final-score').textContent = score;
            var itemStacks = 0;
            for (var itemId in player.items) itemStacks += player.items[itemId] || 0;
            var build = player.inventory.length - 1 + itemStacks + Object.keys(player.activeSkills).length;
            el('final-build').textContent = build;
            el('death-line').textContent =
                (stopped ? 'LEFT' : 'DEFEATED') +
                ' IN ' +
                currentBiome.name +
                ' · ' +
                kills +
                ' ENEMIES FELLED';
            var retryBtn = el('retry-btn');
            if (retryBtn) {
                if (networkRole === 'guest') {
                    retryBtn.disabled = true;
                    retryBtn.textContent = 'WAITING FOR HOST…';
                } else if (networkRole === 'host') {
                    retryBtn.disabled = false;
                    retryBtn.textContent = 'RETRY CO-OP RUN';
                } else {
                    retryBtn.disabled = false;
                    retryBtn.textContent = 'RETRY';
                }
            }
            el('game-over-screen').style.display = 'flex';
            syncSandboxButton();
            return;
        }
        exitArsenalTrial();
        showToast(reason === 'RUN ENDED' ? 'TRIAL ENDED' : 'TRIAL COMPLETE · TRY ANOTHER BUILD', '#b9edff');
    }

function togglePause(forceResume) {
        if (
            !gameActive ||
            inventoryOpen ||
            pauseReason === 'shop' ||
            pauseReason === 'cache' ||
            pauseReason === 'sandbox' ||
            pauseReason === 'wiki' ||
            pauseReason === 'settings'
        )
            return;
        var pauseEl = el('pause-screen');
        var isCoop = typeof isOnlineCoop === 'function' && isOnlineCoop();
        if (forceResume || gamePaused) {
            gamePaused = false;
            pauseReason = '';
            if (pauseEl) pauseEl.style.display = 'none';
            lastTime = performance.now();
        } else {
            resetInputState();
            gamePaused = true;
            pauseReason = 'pause';
            if (pauseEl) {
                var h1 = pauseEl.querySelector('h1');
                var p = pauseEl.querySelector('p');
                if (h1) h1.textContent = isCoop ? 'CO-OP MENU' : 'PAUSED';
                if (p) p.textContent = isCoop ? 'ONLINE RUN CONTINUES LIVE.' : 'THE DUNGEON WILL WAIT.';
                if (window.DKLobby && typeof window.DKLobby.renderPauseParty === 'function') {
                    window.DKLobby.renderPauseParty();
                }
                pauseEl.style.display = 'flex';
            }
        }
    }

function init() {
        resize();
        window.addEventListener('resize', resize);
        document.addEventListener('visibilitychange', resetFrameClock18);
        bindWiki();
        bindInputs();
        bindSettings();
        setupTouch();
        bindSandbox();
        bindArsenalTrial();
        updateRecordLine();
        currentBiome = BIOMES[0];
        requestAnimationFrame(loop);
    }

DKBoot.add(52, "simulation", function () {
(TIME_STEP18 = GAME_DATA.game.combat.simulationStepMs, timeRemainder18 = 0, timeSteps18 = 0, timeOrigin18 = 0);
frameTiming18.maxCatchUpSteps = Math.max(1, Math.floor(GAME_DATA.game.combat.maxCatchUpSteps || 15));
runtime.frameTiming18 = { snapshot: function () { return {
    integrationMs: TIME_STEP18, maxCatchUpSteps: frameTiming18.maxCatchUpSteps,
    maxForegroundDeltaMs: frameTiming18.maxCatchUpSteps * TIME_STEP18, renderHz: frameTiming18.renderHz,
    renderedFrames: frameTiming18.renderedFrames, skippedRenderFrames: frameTiming18.skippedRenderFrames,
    droppedMs: frameTiming18.droppedMs, droppedSteps: frameTiming18.droppedSteps,
    pausedDraws: frameTiming18.pausedDraws, skippedWorldDraws: frameTiming18.skippedWorldDraws
}; } };

(visualSeed18 = 0x716d3a29);

(viewSeed18 = 0x142ab7);
});


var dkCoopBgTicker = null;
function syncCoopBgTicker() {
    var active = typeof isMultiplayerSession === 'function' && isMultiplayerSession();
    if (active && !dkCoopBgTicker) {
        dkCoopBgTicker = setInterval(function () {
            if (typeof isMultiplayerSession === 'function' && isMultiplayerSession()) {
                var now = performance.now();
                if (document.hidden || now - lastTime > 42) loop(now, true);
            } else {
                syncCoopBgTicker();
            }
        }, 16);
    } else if (!active && dkCoopBgTicker) {
        clearInterval(dkCoopBgTicker);
        dkCoopBgTicker = null;
    }
}

/* === src/engine/services.js === */
/* engine/services.js — data, mechanics, and static art belong to this content family. */
'use strict';





DKBoot.add(56, "runtime-services", function () {
runtime.installServices({
        effectSpawnObject: function (effect) {
            effects.push(effect);
            if (effects.length > 420) {
                var excess = effects.length - 420;
                for (var ei = 0; ei < effects.length && excess > 0; ) {
                    if (effects[ei] && effects[ei].type === 'wayfarerIntent') {
                        ei++;
                    } else {
                        effects.splice(ei, 1);
                        excess--;
                    }
                }
                if (effects.length > 420) capArray(effects, 420);
            }
            return effect;
        },
        effectVisibleDefault: function (e) {
            return isWorldVisible(e.x, e.y, e.maxRadius || e.radius || 90);
        },
        spawnFieldObject: function (kind, o) {
            var f = new TimedField(o.x || 0, o.y || 0, o.radius || 0, kind, o.life || 0);
            if (o.props) Object.assign(f, o.props);
            hazards.push(f);
            return f;
        },
        defaultWeaponAttack: function (p, w, c) {
            return p.fireWeapon(w, c.angle == null ? p.angle : c.angle, c.power || 1, c.burstIndex || 0);
        },
        particles: addParticles,
        ring: addRing,
        beam: addBeam,
        lightning: addLightning,
        darkBloom: addDarkBloom,
        weaponFlash: addWeaponFlash,
        impactFlash: addImpactFlash,
        text: addFloat,
        applyStatus: function (e, status, chrono) {
            return runtime.status.apply(e, status, { chrono: chrono });
        },
        spawnBullet: function (opts) {
            var b = new Bullet(opts || {});
            bullets.push(b);
            return b;
        },
        spawnSlash: function (opts) {
            var s = new Slash(opts || {});
            slashes.push(s);
            return s;
        },
        explode: explode,
        screenShake: function (amount) {
            screenShake = Math.max(screenShake, Number(amount) || 0);
            return screenShake;
        },
    });
});

/* === src/engine/registry.js === */
/* Content catalogs and settings/save registry */

/* --- src/engine/catalogs.js --- */
/* engine/catalogs.js — data, mechanics, and static art belong to this content family. */
'use strict';



function applyCatalogs181() {
    ['weapons', 'items', 'activeSkills', 'statusEffects', 'enemies', 'biomeArt', 'memories', 'synergies'].forEach(function (bucket) {
        var definitions = GAME_DATA[bucket] || {}, registry = runtime.content[bucket];
        if (!registry) return;
        Object.keys(definitions).forEach(function (id) {
            if (registry[id]) mergeData181(registry[id], definitions[id]);
            else if (bucket === 'weapons') runtime.defineWeapon(id, copyData181(definitions[id]));
            else if (bucket === 'items') runtime.defineItem(id, copyData181(definitions[id]));
        });
    });
    (runtime.content.biomes || []).forEach(function (biome) {
        var data = GAME_DATA.biomes[biome.hazard];
        if (data) mergeData181(biome, data);
    });
    if (GAME_DATA.floatingWeaponConfig) mergeData181(runtime.content.floatingWeaponConfig, GAME_DATA.floatingWeaponConfig);
    Object.keys(GAME_DATA.ammunition).forEach(function (id) {
        var data = GAME_DATA.ammunition[id], weapon = WEAPON_DEFS[id];
        // One magazine source for each physical supply controller.
        if (weapon) { weapon.magazine = data.capacity; weapon.reloadMs = data.reload; }
    });
    runtime.version = GAME_DATA.game.version;
    runtime.data = GAME_DATA;
    runtime.buildInfo = { version: GAME_DATA.game.version, format: 'direct-scripts-or-standalone', architecture: 'grouped-content-and-recipes', dataDriven: true };
}

/* --- src/engine/registry.js --- */
/*
 * Dungeon Knight Runtime 2.6 — restored mobile attack button, floating Stick item, optional Sandbox tools.
 * The runtime owns content lookup and dispatch. The original game's numeric
 * combat/render tuning remains authoritative so modernization does not change feel.
 * Editor, graph-authoring and networking are intentionally absent.
 */
(function () {
    'use strict';
    var STORAGE_KEY = 'dungeonKnightLegacyRuntime2';
    var defaults = clone(GAME_DATA.settings);
    function clone(v) {
        return JSON.parse(JSON.stringify(v));
    }
    function boundedSetting(value, fallback, min, max) {
        var number = typeof value === 'number' ? value : typeof value === 'string' && value.trim() !== '' ? Number(value) : NaN;
        return Number.isFinite(number) ? Math.max(min, Math.min(max, number)) : fallback;
    }
    function normalizeInterfaceSettings(value) {
        value.uiScale = boundedSetting(value.uiScale, defaults.uiScale || 1, .8, 1.3);
        value.textScale = boundedSetting(value.textScale, defaults.textScale || 1, .9, 1.4);
        if (['default', 'darker', 'obsidian', 'midnight', 'crimson', 'emerald', 'amethyst'].indexOf(value.uiColorMode) < 0) value.uiColorMode = defaults.uiColorMode || 'default';
        if (['normal', 'compact', 'ultra', 'spacious'].indexOf(value.uiSpaceMode) < 0) value.uiSpaceMode = defaults.uiSpaceMode || 'normal';
        var nativeIds = ['joystick-zone','fire-btn','switch-btn','ability-btn','dash-btn','sisu-reload-btn'],
            source = value.controlLayout && typeof value.controlLayout === 'object' && !Array.isArray(value.controlLayout) ? value.controlLayout : {},
            layout = {};
        nativeIds.forEach(function(id) {
            var entry = source[id];
            if (!entry || typeof entry !== 'object' || Array.isArray(entry)) return;
            layout[id] = {
                x: boundedSetting(entry.x, 0, -10000, 10000),
                y: boundedSetting(entry.y, 0, -10000, 10000),
                size: boundedSetting(entry.size, 1, .5, id === 'joystick-zone' ? 1.5 : 2)
            };
        });
        value.controlLayout = layout;
        var actions = ['fire','dash','ability','swap','reload','inventory','pause','settings','guide','autoAim','weapon1','weapon2','weapon3','weapon4','skill1','skill2','skill3'],
            seen = Object.create(null), custom = [];
        (Array.isArray(value.customButtons) ? value.customButtons : []).forEach(function(entry) {
            if (custom.length >= 12 || !entry || typeof entry !== 'object' || Array.isArray(entry) || typeof entry.id !== 'string' ||
                !/^shortcut-[A-Za-z0-9_-]{1,48}$/.test(entry.id) || seen[entry.id] || actions.indexOf(entry.action) < 0) return;
            seen[entry.id] = true;
            custom.push({id:entry.id,action:entry.action,
                x:boundedSetting(entry.x, .5, 0, 1), y:boundedSetting(entry.y, .5, 0, 1),
                size:boundedSetting(entry.size, 1, .5, 2)});
        });
        value.customButtons = custom;
        var fpsAllowed = [0, 60, 90, 120];
        var fpsVal = Number(value.graphicsTargetFps);
        value.graphicsTargetFps = fpsAllowed.indexOf(fpsVal) >= 0 ? fpsVal : 60;
        if (['full', 'reduced', 'off'].indexOf(value.graphicsWeaponGlow) < 0) value.graphicsWeaponGlow = 'full';
        if (['on', 'reduced', 'off'].indexOf(value.graphicsWeaponGrow) < 0) value.graphicsWeaponGrow = 'on';
        if (['full', 'reduced', 'lowfps', 'off'].indexOf(value.graphicsTrails) < 0) value.graphicsTrails = 'full';
        if (['full', 'reduced', 'minimal'].indexOf(value.graphicsWeaponAuras) < 0) value.graphicsWeaponAuras = 'full';
        if (['full', 'crits', 'off'].indexOf(value.graphicsDamageNumbers) < 0) value.graphicsDamageNumbers = 'full';
        if (typeof value.graphicsSpriteCache !== 'boolean') value.graphicsSpriteCache = true;
        if (['max', 'reduced', 'minimal'].indexOf(value.weaponGraphicsDefault) < 0) value.weaponGraphicsDefault = 'max';
        var wgSource = value.weaponGraphics && typeof value.weaponGraphics === 'object' && !Array.isArray(value.weaponGraphics) ? value.weaponGraphics : {},
            wgClean = {};
        Object.keys(wgSource).forEach(function (wid) {
            if (['max', 'reduced', 'minimal'].indexOf(wgSource[wid]) >= 0) wgClean[wid] = wgSource[wid];
        });
        value.weaponGraphics = wgClean;
        var rmDef = defaults.runModifiers || {
            preset: 'standard', enemyCountPct: 100, enemyHpPct: 100, enemySpeedPct: 100, eliteRatePct: 100,
            weaponDamagePct: 100, attackSpeedPct: 100, playerHpPct: 100, coinRatePct: 100, dropRatePct: 100,
            varietyRatePct: 100, shopEvery: 5, startWeapon: 'rustPistol'
        };
        var rmSrc = value.runModifiers && typeof value.runModifiers === 'object' && !Array.isArray(value.runModifiers) ? value.runModifiers : {};
        value.runModifiers = {
            preset: typeof rmSrc.preset === 'string' ? rmSrc.preset : 'standard',
            enemyCountPct: Math.round(boundedSetting(rmSrc.enemyCountPct, rmDef.enemyCountPct, 25, 300)),
            enemyHpPct: Math.round(boundedSetting(rmSrc.enemyHpPct, rmDef.enemyHpPct, 25, 500)),
            enemySpeedPct: Math.round(boundedSetting(rmSrc.enemySpeedPct, rmDef.enemySpeedPct, 50, 200)),
            eliteRatePct: Math.round(boundedSetting(rmSrc.eliteRatePct, rmDef.eliteRatePct, 0, 400)),
            weaponDamagePct: Math.round(boundedSetting(rmSrc.weaponDamagePct, rmDef.weaponDamagePct, 25, 500)),
            attackSpeedPct: Math.round(boundedSetting(rmSrc.attackSpeedPct, rmDef.attackSpeedPct, 50, 300)),
            playerHpPct: Math.round(boundedSetting(rmSrc.playerHpPct, rmDef.playerHpPct, 50, 300)),
            coinRatePct: Math.round(boundedSetting(rmSrc.coinRatePct, rmDef.coinRatePct, 0, 500)),
            dropRatePct: Math.round(boundedSetting(rmSrc.dropRatePct, rmDef.dropRatePct, 0, 400)),
            varietyRatePct: Math.round(boundedSetting(rmSrc.varietyRatePct, rmDef.varietyRatePct, 50, 500)),
            shopEvery: [3, 4, 5, 7].indexOf(Number(rmSrc.shopEvery)) >= 0 ? Number(rmSrc.shopEvery) : 5,
            startWeapon: typeof rmSrc.startWeapon === 'string' && rmSrc.startWeapon ? rmSrc.startWeapon : 'rustPistol'
        };
        return value;
    }
    function load() {
        var value = clone(defaults);
        try {
            var saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
            if (saved && typeof saved === 'object') {
                var hasNum = function (v) { return v !== null && v !== '' && typeof v !== 'boolean' && Number.isFinite(Number(v)); };
                if (hasNum(saved.cameraZoom)) value.cameraZoom = Math.max(0.1, Math.min(5, Number(saved.cameraZoom)));
                if (hasNum(saved.cameraFollow))
                    value.cameraFollow = Math.max(0.01, Math.min(1, Number(saved.cameraFollow)));
                if (hasNum(saved.screenShake)) value.screenShake = Math.max(0, Math.min(3, Number(saved.screenShake)));
                if (hasNum(saved.sfxVolume))
                    value.sfxVolume = Math.max(0, Math.min(1, Number(saved.sfxVolume)));
                if (typeof saved.sfxMuted === 'boolean') value.sfxMuted = saved.sfxMuted;
                if (hasNum(saved.startCoins))
                    value.startCoins = Math.max(
                        0,
                        Math.min(Number.MAX_SAFE_INTEGER, Math.floor(Number(saved.startCoins))),
                    );
                if (typeof saved.sandboxEnabled === 'boolean') value.sandboxEnabled = saved.sandboxEnabled;
                if (saved.language === 'en' || saved.language === 'th') value.language = saved.language;
                value.uiScale = saved.uiScale === undefined ? value.uiScale : saved.uiScale;
                value.textScale = saved.textScale === undefined ? value.textScale : saved.textScale;
                if (saved.uiColorMode !== undefined) value.uiColorMode = saved.uiColorMode;
                if (saved.uiSpaceMode !== undefined) value.uiSpaceMode = saved.uiSpaceMode;
                value.customButtons = saved.customButtons;
                ['showEnemyHP','pcAutoAim','graphicsLighting','graphicsSnow','graphicsAmbient','graphicsGlow','graphicsSpriteCache'].forEach(function(key){
                    if(typeof saved[key]==='boolean')value[key]=saved[key];
                });
                if(['full','reduced','off'].indexOf(saved.graphicsParticles)>=0)value.graphicsParticles=saved.graphicsParticles;
                if(saved.graphicsTargetFps !== undefined) value.graphicsTargetFps = saved.graphicsTargetFps;
                if(saved.graphicsWeaponGlow !== undefined) value.graphicsWeaponGlow = saved.graphicsWeaponGlow;
                if(saved.graphicsWeaponGrow !== undefined) value.graphicsWeaponGrow = saved.graphicsWeaponGrow;
                if(saved.graphicsTrails !== undefined) value.graphicsTrails = saved.graphicsTrails;
                if(saved.graphicsWeaponAuras !== undefined) value.graphicsWeaponAuras = saved.graphicsWeaponAuras;
                if(saved.graphicsDamageNumbers !== undefined) value.graphicsDamageNumbers = saved.graphicsDamageNumbers;
                if(saved.weaponGraphicsDefault !== undefined) value.weaponGraphicsDefault = saved.weaponGraphicsDefault;
                if(saved.weaponGraphics && typeof saved.weaponGraphics === 'object') value.weaponGraphics = saved.weaponGraphics;
                if(saved.runModifiers && typeof saved.runModifiers === 'object') value.runModifiers = saved.runModifiers;
                if (saved.controlLayout && typeof saved.controlLayout === 'object') {
                    value.controlLayout = saved.controlLayout;
                    if (value.controlLayout['attack-stick-zone'])
                        delete value.controlLayout['attack-stick-zone'];
                }
            }
        } catch (err) {}
        return normalizeInterfaceSettings(value);
    }
    var settings = load();
    var content = {
        weapons: Object.create(null),
        weaponHandlers: Object.create(null),
        enemies: Object.create(null),
        enemyBehaviors: Object.create(null),
        enemyOverlays: [],
        enemyDamageHooks: [],
        biomes: [],
        biomeArt: Object.create(null),
        memories: Object.create(null),
        projectileModels: Object.create(null),
        projectileRenderers: Object.create(null),
        effectModels: Object.create(null),
        effectActions: Object.create(null),
        fieldModels: Object.create(null),
        statusEffects: Object.create(null),
        activeSkills: Object.create(null),
        items: Object.create(null),
        weaponGrips: Object.create(null),
        heldWeaponRenderers: Object.create(null),
        handPoses: Object.create(null),
        slashMechanics: Object.create(null),
        playerAttackAnimations: [],
    };
    var services = Object.create(null),
        servicesInstalled = false;
    function save() {
        normalizeInterfaceSettings(settings);
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
        } catch (err) {}
    }
    function reset() {
        settings.language = defaults.language;
        settings.cameraZoom = defaults.cameraZoom;
        settings.cameraFollow = 1;
        settings.screenShake = 1;
        settings.sfxVolume = 1;
        settings.sfxMuted = false;
        settings.startCoins = 0;
        settings.sandboxEnabled = false;
        settings.showEnemyHP = false;
        settings.pcAutoAim = false;
        settings.graphicsLighting = true;
        settings.graphicsSnow = true;
        settings.graphicsAmbient = true;
        settings.graphicsGlow = true;
        settings.graphicsWeaponGlow = 'full';
        settings.graphicsWeaponGrow = 'on';
        settings.graphicsParticles = 'full';
        settings.graphicsTargetFps = 60;
        settings.graphicsTrails = 'full';
        settings.graphicsWeaponAuras = 'full';
        settings.graphicsDamageNumbers = 'full';
        settings.graphicsSpriteCache = true;
        settings.weaponGraphicsDefault = 'max';
        settings.weaponGraphics = {};
        settings.runModifiers = clone(defaults.runModifiers || {});
        settings.controlLayout = {};
        settings.customButtons = [];
        settings.uiScale = defaults.uiScale || 1;
        settings.textScale = defaults.textScale || 1;
        settings.uiColorMode = defaults.uiColorMode || 'default';
        settings.uiSpaceMode = defaults.uiSpaceMode || 'normal';
        save();
    }
    function bind(name, value) {
        content[name] = value;
        return value;
    }
    function register(bucket, id, definition) {
        if (!content[bucket]) content[bucket] = Object.create(null);
        content[bucket][id] = definition;
        return definition;
    }
    function installServices(definitions) {
        if (servicesInstalled) throw new Error('DKRuntime services already installed');
        definitions = definitions || {};
        for (var key in definitions)
            if (typeof definitions[key] === 'function') services[key] = definitions[key];
        servicesInstalled = true;
        return services;
    }
    function mergeDef(bucket, id, definition) {
        var old = content[bucket] && content[bucket][id];
        var next = Object.assign({}, old || {}, definition || {}, { id: id });
        return register(bucket, id, next);
    }
    var statusUpdateDefs = [],
        statusDefsDirty = true,
        EMPTY_CONTEXT = {};
    function defineWeapon(id, definition) {
        if (!id || !definition) throw new Error('defineWeapon requires id and definition');
        return mergeDef('weapons', id, definition);
    }
    function defineWeaponHandler(id, definition) {
        return mergeDef('weaponHandlers', id, definition);
    }
    function defineEnemyBehavior(id, definition) {
        return mergeDef('enemyBehaviors', id, definition);
    }
    function defineStatus(id, definition) {
        statusDefsDirty = true;
        return mergeDef('statusEffects', id, definition);
    }
    function defineProjectileModel(id, definition) {
        return mergeDef('projectileModels', id, definition);
    }
    function defineProjectileRenderer(id, definition) {
        return mergeDef('projectileRenderers', id, definition);
    }
    function defineEffectModel(id, definition) {
        return mergeDef('effectModels', id, definition);
    }
    function defineEffectAction(id, definition) {
        return mergeDef('effectActions', id, definition);
    }
    function defineFieldModel(id, definition) {
        return mergeDef('fieldModels', id, definition);
    }
    function defineItem(id, definition) {
        return mergeDef('items', id, definition);
    }
    function defineWeaponGrip(id, definition) {
        return mergeDef('weaponGrips', id, definition);
    }
    function defineHeldWeaponRenderer(id, definition) {
        return mergeDef(
            'heldWeaponRenderers',
            id,
            typeof definition === 'function' ? { draw: definition } : definition,
        );
    }
    function defineHandPose(id, definition) {
        return mergeDef(
            'handPoses',
            id,
            typeof definition === 'function' ? { apply: definition } : definition,
        );
    }
    function defineSlashMechanic(id, definition) {
        return mergeDef('slashMechanics', id, definition);
    }
    function onEnemyDraw(idOrFn, maybeFn) {
        var fn = typeof idOrFn === 'function' ? idOrFn : maybeFn;
        if (typeof fn === 'function' && content.enemyOverlays.indexOf(fn) < 0)
            content.enemyOverlays.push(fn);
        return fn;
    }
    function onEnemyDamaged(idOrFn, maybeFn) {
        var fn = typeof idOrFn === 'function' ? idOrFn : maybeFn;
        if (typeof fn === 'function' && content.enemyDamageHooks.indexOf(fn) < 0)
            content.enemyDamageHooks.push(fn);
        return fn;
    }
    function onPlayerAttackAnimation(fn) {
        if (typeof fn === 'function' && content.playerAttackAnimations.indexOf(fn) < 0)
            content.playerAttackAnimations.push(fn);
        return fn;
    }

    var statusEngine = {
        apply: function (target, id, context) {
            if (!target || !id) return target;
            var def = content.statusEffects[id];
            if (!def) return target;
            if (def.field) {
                target[def.field] = Math.max(Number(target[def.field]) || 0, Number(def.duration) || 0);
                if (def.resetTick && def.tickField) target[def.tickField] = 0;
            }
            if (typeof def.onApply === 'function') def.onApply(target, context || EMPTY_CONTEXT, def);
            if (context && context.chrono) target.fieldSlow = Math.min(Number(target.fieldSlow) || 1, 0.4);
            return target;
        },
        update: function (target, step, context) {
            if (statusDefsDirty) {
                statusUpdateDefs.length = 0;
                var seen = Object.create(null),
                    ids = Object.keys(content.statusEffects);
                for (var si = 0; si < ids.length; si++) {
                    var sd = content.statusEffects[ids[si]];
                    if (sd && sd.field && !seen[sd.field]) {
                        seen[sd.field] = true;
                        statusUpdateDefs.push(sd);
                    }
                }
                statusDefsDirty = false;
            }
            var ctx = context || EMPTY_CONTEXT;
            for (var i = 0; i < statusUpdateDefs.length; i++) {
                var def = statusUpdateDefs[i];
                if (!(target[def.field] > 0)) continue;
                if (typeof def.update === 'function') def.update(target, step, ctx, def);
                else target[def.field] = Math.max(0, target[def.field] - step);
            }
        },
    };
    var projectileEngine = {
        normalize: function (opts) {
            opts = opts || {};
            var type = opts.type || 'orb',
                def = content.projectileModels[type] || content.projectileModels.orb,
                defaults = def && def.defaults;
            if (defaults) for (var key in defaults) if (opts[key] === undefined) opts[key] = defaults[key];
            opts.type = type;
            return opts;
        },
        renderer: function (projectile) {
            return (
                content.projectileRenderers[projectile.rendererId] ||
                content.projectileRenderers[projectile.sourceId] ||
                content.projectileRenderers[projectile.type] ||
                content.projectileRenderers.default ||
                null
            );
        },
        draw: function (projectile, ctx) {
            var renderer = this.renderer(projectile);
            if (renderer && typeof renderer.draw === 'function') return renderer.draw(projectile, ctx);
            return services.drawProjectileFallback
                ? services.drawProjectileFallback(projectile, ctx)
                : undefined;
        },
    };
    var effectEngine = {
        spawn: function (effect) {
            effect = effect || {};
            if (effect.life === undefined) effect.life = 1;
            var model = content.effectModels[effect.type];
            if (model && typeof model.create === 'function') effect = model.create(effect) || effect;
            return services.effectSpawnObject ? services.effectSpawnObject(effect) : effect;
        },
        update: function (effect, step) {
            var model = content.effectModels[effect.type];
            if (model && typeof model.update === 'function') return model.update(effect, step);
            effect.life -= (effect.type === 'text' ? 0.018 : 0.07) * step;
            if (effect.type === 'text') effect.y -= 0.45 * step;
        },
        visible: function (effect) {
            var model = content.effectModels[effect.type];
            if (model && typeof model.visible === 'function') return model.visible(effect);
            return services.effectVisibleDefault ? services.effectVisibleDefault(effect) !== false : true;
        },
        draw: function (effect, ctx) {
            var model = content.effectModels[effect.type];
            if (model && typeof model.draw === 'function') return model.draw(effect, ctx);
            return services.drawEffectFallback ? services.drawEffectFallback(effect, ctx) : undefined;
        },
        trigger: function (id, payload) {
            var action = content.effectActions[id];
            if (action && typeof action.run === 'function') return action.run(payload || {});
            return services.effectActionFallback
                ? services.effectActionFallback(id, payload || {})
                : undefined;
        },
    };
    var fieldEngine = {
        update: function (field, step) {
            field.life -= step;
            field.timer += step;
            var model = content.fieldModels[field.kind];
            if (field.life <= 0) {
                field.dead = true;
                if (model && typeof model.onExpire === 'function') model.onExpire(field);
                return;
            }
            if (model && typeof model.update === 'function') model.update(field, step);
        },
        draw: function (field, ctx) {
            var model = content.fieldModels[field.kind];
            if (model && typeof model.draw === 'function') return model.draw(field, ctx, model);
            return services.drawFieldDefault ? services.drawFieldDefault(field, ctx, model || {}) : undefined;
        },
        enemyPresence: function (field, enemy) {
            var model = content.fieldModels[field.kind];
            if (model && typeof model.onEnemyInside === 'function') model.onEnemyInside(field, enemy);
        },
        spawn: function (kind, opts) {
            return services.spawnFieldObject ? services.spawnFieldObject(kind, opts || {}) : null;
        },
    };
    var itemEngine = {
        acquire: function (player, id) {
            if (!player || !id) return false;
            var def = content.items[id];
            if (!def) return false;
            if (!player.items) player.items = {};
            if (!player.itemOrder) player.itemOrder = [];
            if (!player.itemState) player.itemState = {};
            var count = player.items[id] || 0;
            if (def.unique && count > 0) return false;
            if (typeof def.apply === 'function') def.apply(player, count + 1, def);
            player.items[id] = count + 1;
            if (player.itemOrder.indexOf(id) < 0) player.itemOrder.push(id);
            if (!player.itemState[id]) player.itemState[id] = {};
            return true;
        },
        update: function (player, step) {
            if (!player) return;
            player.itemSpeedMultiplier = 1;
            player.itemDamageMultiplier = 1;
            player.floatRateMultiplier = 1;
            if (!player.itemOrder) return;
            for (var i = 0; i < player.itemOrder.length; i++) {
                var id = player.itemOrder[i],
                    def = content.items[id];
                if (def && typeof def.onUpdate === 'function')
                    def.onUpdate(
                        player,
                        step,
                        player.itemState[id] || (player.itemState[id] = {}),
                        player.items[id] || 0,
                        def,
                    );
            }
        },
        beforeHit: function (player, hit) {
            if (!player || !player.itemOrder) return hit;
            for (var i = 0; i < player.itemOrder.length; i++) {
                var id = player.itemOrder[i],
                    def = content.items[id];
                if (def && typeof def.onBeforeHit === 'function')
                    def.onBeforeHit(
                        player,
                        hit,
                        player.itemState[id] || (player.itemState[id] = {}),
                        player.items[id] || 0,
                        def,
                    );
            }
            return hit;
        },
        afterAttackHit: function (player, enemy, damage, opts) {
            if (!player || !player.itemOrder || !opts.direct) return;
            for (var i = 0; i < player.itemOrder.length; i++) {
                var id = player.itemOrder[i],
                    def = content.items[id];
                if (def && typeof def.onAttackHit === 'function')
                    def.onAttackHit(
                        player,
                        enemy,
                        damage,
                        opts,
                        player.itemState[id] || (player.itemState[id] = {}),
                        player.items[id] || 0,
                        def,
                    );
            }
        },
        draw: function (player, ctx) {
            if (!player || !player.itemOrder) return;
            for (var i = 0; i < player.itemOrder.length; i++) {
                var id = player.itemOrder[i],
                    def = content.items[id];
                if (def && typeof def.onDraw === 'function')
                    def.onDraw(
                        player,
                        ctx,
                        player.itemState[id] || (player.itemState[id] = {}),
                        player.items[id] || 0,
                        def,
                    );
            }
        },
    };
    var weaponEngine = {
        effectLevel: function (weaponOrId) {
            var id = typeof weaponOrId === 'string' ? weaponOrId : (weaponOrId && weaponOrId.id) || '';
            var map = settings.weaponGraphics;
            if (id && map && ['max', 'reduced', 'minimal'].indexOf(map[id]) >= 0) return map[id];
            return settings.weaponGraphicsDefault || 'max';
        },
        setEffectLevel: function (weaponOrId, mode) {
            var id = typeof weaponOrId === 'string' ? weaponOrId : (weaponOrId && weaponOrId.id) || '';
            if (!id) return false;
            if (!settings.weaponGraphics || typeof settings.weaponGraphics !== 'object') settings.weaponGraphics = {};
            if (!mode || mode === 'auto' || mode === 'default') delete settings.weaponGraphics[id];
            else if (['max', 'reduced', 'minimal'].indexOf(mode) >= 0) settings.weaponGraphics[id] = mode;
            else return false;
            save();
            return true;
        },
        resetEffectLevels: function () {
            settings.weaponGraphics = {};
            settings.weaponGraphicsDefault = 'max';
            save();
        },
        handler: function (weapon) {
            return content.weaponHandlers[weapon && weapon.handler] || content.weaponHandlers.default || null;
        },
        grip: function (weapon) {
            var choice = weapon && weapon.grip;
            if (choice === false) return content.weaponGrips.none || { hands: [] };
            if (choice && typeof choice === 'object') return choice;
            return (
                content.weaponGrips[choice] ||
                content.weaponGrips[weapon && weapon.id] ||
                content.weaponGrips[weapon && weapon.category] ||
                content.weaponGrips.default || { hands: [] }
            );
        },
        handPositions: function (weapon, state) {
            var grip = this.grip(weapon),
                hands = typeof grip.hands === 'function' ? grip.hands(state || {}, weapon) : grip.hands || [];
            if (typeof grip.resolve === 'function') hands = grip.resolve(state || {}, weapon, hands) || hands;
            return hands.map(function (hand) {
                var h = Array.isArray(hand) ? { x: hand[0], y: hand[1] } : Object.assign({}, hand);
                if (typeof h.position === 'function')
                    h = Object.assign(h, h.position(state || {}, weapon, h) || {});
                h.x = Number.isFinite(Number(h.x)) ? Number(h.x) : 0;
                h.y = Number.isFinite(Number(h.y)) ? Number(h.y) : 0;
                return h;
            });
        },
        pose: function (weapon) {
            var choice = weapon && weapon.pose;
            if (choice && typeof choice === 'object') return choice;
            if (typeof choice === 'function') return { apply: choice };
            return (
                content.handPoses[choice] ||
                content.handPoses[weapon && weapon.id] ||
                content.handPoses[weapon && weapon.handler] ||
                content.handPoses[weapon && weapon.category] ||
                content.handPoses.default ||
                null
            );
        },
        heldRenderer: function (weapon) {
            return (
                content.heldWeaponRenderers[weapon && weapon.heldRenderer] ||
                content.heldWeaponRenderers[weapon && weapon.id] ||
                null
            );
        },
        execute: function (player, weapon, context) {
            var h = this.handler(weapon);
            if (h && typeof h.attack === 'function') return h.attack(player, weapon, context || {});
            return services.defaultWeaponAttack
                ? services.defaultWeaponAttack(player, weapon, context || {})
                : undefined;
        },
        prepareVolley: function (player, weapon, state) {
            var h = this.handler(weapon);
            if (h && typeof h.prepareVolley === 'function') h.prepareVolley(player, weapon, state);
            return state;
        },
        configureProjectile: function (player, weapon, opts, state) {
            var h = this.handler(weapon);
            if (h && typeof h.configureProjectile === 'function')
                h.configureProjectile(player, weapon, opts, state);
            return opts;
        },
        afterVolley: function (player, weapon, state) {
            var h = this.handler(weapon);
            if (h && typeof h.afterVolley === 'function') return h.afterVolley(player, weapon, state);
        },
    };
    var enemyEngine = {
        update: function (enemy, step, context) {
            var h = content.enemyBehaviors[enemy.kind] || content.enemyBehaviors.default;
            if (h && typeof h.update === 'function') return h.update(enemy, step, context || {});
            return services.defaultEnemyBehavior
                ? services.defaultEnemyBehavior(enemy, step, context || {})
                : undefined;
        },
        draw: function (enemy, context) {
            var h = content.enemyBehaviors[enemy.kind];
            if (h && typeof h.draw === 'function') h.draw(enemy, context);
        },
        drawOverlays: function (enemy, context) {
            for (var i = 0; i < content.enemyOverlays.length; i++)
                content.enemyOverlays[i].call(enemy, enemy, context);
        },
        afterDamaged: function (enemy, appliedAmount, beforeHp, opts) {
            for (var i = 0; i < content.enemyDamageHooks.length; i++)
                content.enemyDamageHooks[i].call(enemy, enemy, appliedAmount, beforeHp, opts || EMPTY_CONTEXT);
        },
    };
    function invokeService(name, args) {
        var fn = services[name];
        if (typeof fn !== 'function') return;
        return fn.apply(null, args);
    }
    var fx = {
        particles: function () {
            return invokeService('particles', arguments);
        },
        ring: function () {
            return invokeService('ring', arguments);
        },
        beam: function () {
            return invokeService('beam', arguments);
        },
        lightning: function () {
            return invokeService('lightning', arguments);
        },
        darkBloom: function () {
            return invokeService('darkBloom', arguments);
        },
        weaponFlash: function () {
            return invokeService('weaponFlash', arguments);
        },
        impactFlash: function () {
            return invokeService('impactFlash', arguments);
        },
        text: function () {
            return invokeService('text', arguments);
        },
    };

    window.DKRuntime = {
        version: '2.0.0',
        profile: 'classic-runtime-driven',
        settings: settings,
        defaults: defaults,
        content: content,
        services: services,
        fx: fx,
        status: statusEngine,
        projectiles: projectileEngine,
        effects: effectEngine,
        fields: fieldEngine,
        weapons: weaponEngine,
        enemies: enemyEngine,
        items: itemEngine,
        capabilities: {
            editor: false,
            multiplayer: true,
            networking: true,
            graphAuthoring: false,
            firstPartyContent: true,
            runtimeDriven: true,
            legacyPatchBus: false,
        },
        saveSettings: save,
        resetSettings: reset,
        bindContent: bind,
        register: register,
        installServices: installServices,
        defineWeapon: defineWeapon,
        defineWeaponHandler: defineWeaponHandler,
        defineEnemyBehavior: defineEnemyBehavior,
        defineStatus: defineStatus,
        defineItem: defineItem,
        defineWeaponGrip: defineWeaponGrip,
        defineHeldWeaponRenderer: defineHeldWeaponRenderer,
        defineHandPose: defineHandPose,
        defineProjectileModel: defineProjectileModel,
        defineProjectileRenderer: defineProjectileRenderer,
        defineEffectModel: defineEffectModel,
        defineEffectAction: defineEffectAction,
        defineFieldModel: defineFieldModel,
        defineSlashMechanic: defineSlashMechanic,
        onEnemyDraw: onEnemyDraw,
        onEnemyDamaged: onEnemyDamaged,
        onPlayerAttackAnimation: onPlayerAttackAnimation,
    };
})();
