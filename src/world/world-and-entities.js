/* World generation, entities, and projectile base */

/* --- src/engine/entities.js --- */
/* engine/entities.js — data, mechanics, and static art belong to this content family. */
'use strict';



function Entity(x, y, radius, color) {
        this.id = nextEntityId++;
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.color = color;
        this.dead = false;
        this.flash = 0;
        this.maxHp = 10;
        this.hp = 10;
    }

function Pickup(x, y, kind, value, ownerId) {
        this.x = x;
        this.y = y;
        this.kind = kind;
        this.value = value || 1;
        this.ownerId = ownerId || '';
        this.prevX = x;
        this.prevY = y;
        this.radius = kind === 'coin' ? 6 : 7;
        this.dead = false;
        this.magnet = false;
        this.vacuum = false;
        this.spark = rand(0, TAU);
        this.vx = rand(-4, 4);
        this.vy = rand(-4, 4);
    }

DKBoot.add(24, "entity", function () {
Entity.prototype.resolveObstacles = function () {
        for (var i = 0; i < obstacles.length; i++) {
            var o = obstacles[i];
            var dx = this.x - o.x,
                dy = this.y - o.y;
            var d = Math.hypot(dx, dy) || 0.001;
            var minD = this.radius + o.radius;
            if (d < minD) {
                this.x = o.x + (dx / d) * minD;
                this.y = o.y + (dy / d) * minD;
            }
        }
    };

Entity.prototype.drawBody = function () {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.fillStyle = 'rgba(0,0,0,.32)';
        ctx.beginPath();
        ctx.ellipse(0, this.radius, this.radius, this.radius * 0.4, 0, 0, TAU);
        ctx.fill();
        if (this.elite && runtimeSettings.graphicsGlow) {
            if (runtime.legendaryArt184 && typeof runtime.legendaryArt184.drawGlowStamp === 'function') {
                runtime.legendaryArt184.drawGlowStamp(ctx, 0, 0, this.radius * 1.9, '#f1c40f', 0.34);
            } else {
                ctx.fillStyle = 'rgba(241,196,15,.18)';
                ctx.beginPath();
                ctx.arc(0, 0, this.radius + 6, 0, TAU);
                ctx.fill();
            }
        }
        ctx.fillStyle = this.flash > 0 ? '#fff' : this.color;
        ctx.beginPath();
        ctx.arc(0, 0, this.radius, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = this.elite ? '#f1c40f' : '#000';
        ctx.lineWidth = this.elite ? 3 : 2;
        ctx.stroke();
        ctx.restore();
    };

/* pickups */
Pickup.prototype.update = function (step) {
        var owner = player,
            boost = owner && hasAccessory(owner, 'celestialMagnet') && this.kind === 'mana' && !this.dead;
        if (boost) {
            var d = Math.hypot(owner.x - this.x, owner.y - this.y),
                speed = clamp(14 + d * 0.055, 14, 65) * 0.5 * step,
                travel = Math.min(d, speed),
                a = Math.atan2(owner.y - this.y, owner.x - this.x);
            this.x += Math.cos(a) * travel;
            this.y += Math.sin(a) * travel;
        }
        var wasDead = this.dead;
        this.prevX = this.x;
        this.prevY = this.y;
        this.spark += 0.16 * step;
        var rates = syncFrameRates(step);
        this.vx *= rates.pickup;
        this.vy *= rates.pickup;
        this.x += this.vx * step;
        this.y += this.vy * step;
        var d = dist(this, player);
        if (this.kind === 'coin' || this.kind === 'mana' || d < 92) this.magnet = true;
        if (this.magnet) {
            var a = Math.atan2(player.y - this.y, player.x - this.x);
            var flySpeed = this.kind === 'coin' || this.kind === 'mana' ? clamp(14 + d * 0.055, 14, 65) : 12;
            var travel = Math.min(d, flySpeed * step);
            this.x += Math.cos(a) * travel;
            this.y += Math.sin(a) * travel;
        }
        d = dist(this, player);
        if (d < this.radius + player.radius + 3) {
            if (this.kind === 'coin') {
                if (typeof isOnlineCoop === 'function' && isOnlineCoop() && typeof addWallet === 'function') {
                    addWallet(player, this.value);
                } else {
                    coins += this.value;
                }
                if (!(typeof isOnlineCoop === 'function' && isOnlineCoop()) || player === mainPlayer) sfx('coin');
            } else if (this.kind === 'mana') player.mana = Math.min(player.maxMana, player.mana + this.value);
            else player.hp = Math.min(player.maxHp, player.hp + this.value);
            addParticles(this.x, this.y, this.kind === 'coin' ? '#f1c40f' : '#3498db', 4, 2);
            this.dead = true;
        }

        if (boost && !wasDead && this.dead) {
            var s = accessoryState(owner, 'celestialMagnet');
            s.collected = (s.collected || 0) + 1;
            if (s.collected % 3 === 0) {
                owner.mana = Math.min(owner.maxMana, owner.mana + 12);
                addFloat('CELESTIAL +12', owner.x, owner.y - 35, '#c0e8ff');
                addRing(owner.x, owner.y, '#c5e8ff', 72, 3);
            }
        }
    };

Pickup.prototype.draw = function () {
        var c = this.kind === 'coin' ? '#f1c40f' : this.kind === 'mana' ? '#3498db' : '#2ecc71';
        if (this.magnet && (this.kind === 'coin' || this.kind === 'mana')) {
            ctx.save();
            ctx.globalAlpha = 0.38;
            ctx.strokeStyle = c;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(this.x, this.y);
            ctx.lineTo(this.x - (player.x - this.x) * 0.055, this.y - (player.y - this.y) * 0.055);
            ctx.stroke();
            ctx.restore();
        }
        ctx.save();
        ctx.translate(this.x, this.y);
        if (runtimeSettings.graphicsGlow) {
            if (runtime.legendaryArt184 && typeof runtime.legendaryArt184.drawGlowStamp === 'function') {
                runtime.legendaryArt184.drawGlowStamp(ctx, 0, 0, this.radius * (this.magnet ? 2.8 : 2.1), c, this.magnet ? 0.36 : 0.24);
            } else {
                ctx.globalAlpha = this.magnet ? 0.28 : 0.18;
                ctx.fillStyle = c;
                ctx.beginPath();
                ctx.arc(0, 0, this.radius + (this.magnet ? 5 : 3), 0, TAU);
                ctx.fill();
                ctx.globalAlpha = 1;
            }
        }
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.arc(0, 0, this.radius, 0, TAU);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.55)';
        ctx.beginPath();
        ctx.arc(-2, -2, this.radius * 0.35, 0, TAU);
        ctx.fill();
        if (this.kind === 'coin') {
            ctx.rotate(this.spark);
            ctx.strokeStyle = 'rgba(255,255,255,.7)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(this.radius + 3, 0);
            ctx.lineTo(this.radius + 7, 0);
            ctx.stroke();
        }
        ctx.restore();
    };
});

/* --- src/world/world.js --- */
/* world/world.js — data, mechanics, and static art belong to this content family. */
'use strict';



function Obstacle(x, y, radius) {
        this.x = x;
        this.y = y;
        this.radius = radius || rand(36, 52);
        this.variant = Math.floor(rand(0, 3));
        this.turn = rand(-0.12, 0.12);
    }

function spawnEnemy(x, y, kind, plain) {
        var e = new Enemy(x, y, kind, plain ? { elite: false } : undefined);
        enemies.push(e);
        return e;
    }

var waveBannerTimer = 0;
function clearOfParty(x, y, minDist) {
        var members = typeof partyPlayers === 'function' ? partyPlayers() : (player ? [player] : []);
        for (var i = 0; i < members.length; i++) {
            var m = members[i];
            if (m && Math.hypot(x - m.x, y - m.y) <= minDist) return false;
        }
        return true;
    }

function edgeSpawn() {
        for (var attempt = 0; attempt < 16; attempt++) {
            var a = rand(0, TAU),
                d = rand(610, 920),
                x = clamp(player.x + Math.cos(a) * d, -ARENA_LIMIT + 24, ARENA_LIMIT - 24),
                y = clamp(player.y + Math.sin(a) * d, -ARENA_LIMIT + 24, ARENA_LIMIT - 24);
            if (clearOfParty(x, y, 430)) return { x: x, y: y };
        }
        return {
            x: player.x > 0 ? -ARENA_LIMIT + 70 : ARENA_LIMIT - 70,
            y: clamp(-player.y, -ARENA_LIMIT + 70, ARENA_LIMIT - 70),
        };
    }

function enemyPoolForWave() {
        var pool = wave >= 12 ? ['chaser', 'shooter', 'cinderling'] : ['chaser', 'chaser', 'shooter'];
        if (wave >= 3) pool.push('tank', 'charger');
        if (wave >= 6) pool.push('spiral', 'nova', 'orbiter');
        if (wave >= 10) pool.push('summoner', 'shield', 'bomber');
        if (wave >= 14) pool.push('leech', 'charger', 'shield');
        if (currentBiome && currentBiome.hazard === 'void') {
            if (wave >= 2) pool.push('voidlude');
            if (wave >= 4) pool.push('voidlude', 'riftWeaver');
            if (wave >= 5) pool.push('voidMaw');
        } else if (currentBiome && currentBiome.hazard === 'frost') {
            if (wave >= 2) pool.push('snowball');
            if (wave >= 3) pool.push('snowball', 'fireward');
            if (wave >= 4) pool.push('fireward');
            if (wave >= 6) pool.push('iceBomber');
        } else {
            if (wave >= 3 && currentBiome && currentBiome.enemy)
                pool.push(currentBiome.enemy, currentBiome.enemy);
            if (wave >= 4 && currentBiome && currentBiome.enemy2)
                pool.push(currentBiome.enemy2, currentBiome.enemy2);
        }
        var wandering = {
            ember: 'slagKnight',
            crucible: 'slagKnight',
            catacomb: 'boneArcher',
            frost: 'boneArcher',
            glacier: 'boneArcher',
            thorn: 'sporeHost',
            tide: 'prism',
            void: 'riftWeaver',
            gear: 'scribe',
            spore: 'briar',
            mirror: 'chronomancer',
            skycoil: 'scribe',
            sundrift: 'glassDuelist',
            moontide: 'drownedDrummer',
            emberglass: 'slagKnight',
        };
        if (wave >= 15 && currentBiome && wandering[currentBiome.hazard])
            pool.push(wandering[currentBiome.hazard]);
        if (wave >= 26) pool.push('splitter');
        return pool;
    }

function chooseRunBiome(chapter) {
        if (chapter === runBiomeChapter) return currentBiome;
        if (!biomeBag.length) {
            for (var bi = 0; bi < BIOMES.length; bi++) biomeBag.push(bi);
            for (var si = biomeBag.length - 1; si > 0; si--) {
                var ri = Math.floor(rand(0, si + 1)),
                    saved = biomeBag[si];
                biomeBag[si] = biomeBag[ri];
                biomeBag[ri] = saved;
            }
            // Keep the last chapter of one tour from repeating at the start of the next.
            if (
                biomeBag.length > 1 &&
                BIOMES[biomeBag[biomeBag.length - 1]] === currentBiome &&
                runBiomeChapter >= 0
            ) {
                var swap = biomeBag[0];
                biomeBag[0] = biomeBag[biomeBag.length - 1];
                biomeBag[biomeBag.length - 1] = swap;
            }
        }
        runBiomeChapter = chapter;
        return BIOMES[biomeBag.pop()];
    }

function prepareEnvironment(explicitBiomeIndex) {
        currentBiome = typeof explicitBiomeIndex === 'number'
            ? BIOMES[clamp(Math.floor(explicitBiomeIndex), 0, BIOMES.length - 1)]
            : chooseRunBiome(Math.max(0, Math.floor((wave - 1) / 5)));
        obstacles = [];
        hazards = [];
        biomeProps = [];
        catacombState20 = null;
        frostBiomeState20 = null;
        glacierBiomeState20 = null;
        if (createNewBiomeEncounter(currentBiome, wave)) {
            if (typeof initSolarCrucible20 === 'function') initSolarCrucible20();
            if (typeof initVoidBiome20 === 'function') initVoidBiome20();
            if (typeof initFrostBiome20 === 'function') initFrostBiome20();
            if (typeof initGlacierBiome20 === 'function') initGlacierBiome20();
            return;
        }
        for (var i = 0; i < 9; i++) {
            var x,
                y,
                valid = false,
                tries = 0;
            do {
                x = rand(-945, 945);
                y = rand(-945, 945);
                valid =
                    clearOfParty(x, y, 290) &&
                    obstacles.every(function (o) {
                        return Math.hypot(o.x - x, o.y - y) > o.radius + 85;
                    });
                tries++;
            } while (!valid && tries < 65);
            if (valid) obstacles.push(new Obstacle(x, y));
        }
        var hazardCount = (currentBiome.hazard === 'crucible' || currentBiome.hazard === 'catacomb' || currentBiome.hazard === 'void' || currentBiome.hazard === 'frost' || currentBiome.hazard === 'glacier')
            ? Math.max(3, Math.min(5, 3 + Math.floor(wave / 20)))
            : (wave <= 5 ? 2 : Math.min(5, 3 + Math.floor(wave / 20)));
        for (var h = 0; h < hazardCount; h++) {
            var hx,
                hy,
                validHazard = false,
                ht = 0;
            do {
                hx = rand(-882, 882);
                hy = rand(-882, 882);
                validHazard =
                    clearOfParty(hx, hy, 250) &&
                    obstacles.every(function (o) {
                        return Math.hypot(o.x - hx, o.y - hy) > o.radius + 95;
                    }) &&
                    hazards.every(function (z) {
                        return Math.hypot(z.x - hx, z.y - hy) > 170;
                    });
                ht++;
            } while (!validHazard && ht < 65);
            if (validHazard) hazards.push(new Hazard(hx, hy, currentBiome.hazard));
        }
        var propCount = (currentBiome.hazard === 'crucible' || currentBiome.hazard === 'catacomb' || currentBiome.hazard === 'void' || currentBiome.hazard === 'frost' || currentBiome.hazard === 'glacier') ? 5 : 4;
        for (var bp = 0; bp < propCount; bp++) {
            var px,
                py,
                valid = false,
                pt = 0;
            do {
                px = rand(-882, 882);
                py = rand(-882, 882);
                valid =
                    clearOfParty(px, py, (currentBiome.hazard === 'catacomb' || currentBiome.hazard === 'frost') ? 210 : 280) &&
                    biomeProps.every(function (p) {
                        return Math.hypot(p.x - px, p.y - py) > 145;
                    }) &&
                    obstacles.every(function (o) {
                        return Math.hypot(o.x - px, o.y - py) > o.radius + 80;
                    }) &&
                    hazards.every(function (z) {
                        return Math.hypot(z.x - px, z.y - py) > z.radius + 75;
                    });
                pt++;
            } while (!valid && pt < 65);
            if (valid) {
                var propKind = currentBiome.hazard === 'crucible'
                    ? (bp < 2 ? 'forgeAnvil' : 'emberCask')
                    : currentBiome.hazard === 'void'
                      ? (bp >= 3 ? 'riftCrystal' : 'gravityCore')
                      : currentBiome.hazard === 'frost'
                        ? (bp < 3 ? 'hearthBrazier' : 'iceCrate')
                        : currentBiome.hazard === 'glacier'
                          ? 'cryoPrism'
                          : currentBiome.prop;
                var spawnedProp = new BiomeProp(px, py, propKind);
                if (propKind === 'forgeAnvil') spawnedProp.requiredHits = 2;
                if ((propKind === 'ironBrazier' || propKind === 'hearthBrazier') && bp === 0) spawnedProp.litTimer = 600;
                biomeProps.push(spawnedProp);
            }
        }
        if (typeof initSolarCrucible20 === 'function') initSolarCrucible20();
        if (typeof initVoidBiome20 === 'function') initVoidBiome20();
        if (typeof initFrostBiome20 === 'function') initFrostBiome20();
        if (typeof initGlacierBiome20 === 'function') initGlacierBiome20();
        if (runtime.graphics && typeof runtime.graphics.invalidate === 'function') runtime.graphics.invalidate();
    }

function waveSpawnCount(n) {
        var early = Math.min(n, 10),
            late = Math.max(0, n - 10),
            baseCount = Math.min(48, 5 + Math.floor(early * 1.7) + Math.floor(late * 0.85) + (n % 5 === 0 ? 2 : 0)) * 0.92,
            countMult = player && player.runModifiers185 && Number.isFinite(player.runModifiers185.enemyCountPct)
                ? clamp(player.runModifiers185.enemyCountPct / 100, 0.25, 3)
                : 1,
            coopMult = typeof coopSpawnMultiplier === 'function' ? coopSpawnMultiplier() : 1;
        return Math.max(1, Math.min(160, Math.round(baseCount * countMult * coopMult)));
    }

function startWave() {
        if (!gameActive) return;
        wave++;
        waveTransition = false;
        transitionTimer = 0;
        waveVacuum = false;
        prepareEnvironment();
        el('wave-display').textContent = 'WAVE ' + wave;
        el('wave-banner').textContent = 'WAVE ' + wave;
        el('wave-banner').classList.add('show');
        clearTimeout(waveBannerTimer);
        waveBannerTimer = setTimeout(function () {
            el('wave-banner').classList.remove('show');
        }, 1300);
        if ((wave - 1) % 5 === 0) showToast(currentBiome.name, currentBiome.accent);
        var count = waveSpawnCount(wave);
        var pool = enemyPoolForWave();
        for (var i = 0; i < count; i++) {
            var ep = edgeSpawn();
            spawnEnemy(ep.x, ep.y, pick(pool));
        }
        var revivedAny = false;
        partyPlayers().forEach(function (member) {
            if (!member) return;
            if (member.downed) {
                member.downed = false;
                member.reviveProgress = 0;
                member.hp = Math.max(1, Math.ceil(member.maxHp * 0.5));
                member.invuln = Math.max(member.invuln || 0, 90);
                revivedAny = true;
            }
            if (!member.itemOrder) return;
            for (var itemIndex = 0; itemIndex < member.itemOrder.length; itemIndex++) {
                var id = member.itemOrder[itemIndex],
                    def = ITEM_DEFS[id];
                if (def && typeof def.onWaveStart === 'function') {
                    withActivePlayer(member, function () {
                        def.onWaveStart(
                            member,
                            member.itemState[id] || (member.itemState[id] = {}),
                            member.items[id] || 0,
                        );
                    });
                }
            }
        });
        if (typeof netWorldRevision === 'number') netWorldRevision++;
        if (networkRole === 'host' && typeof sendNetworkSnapshot === 'function') sendNetworkSnapshot(true);
        updateHUD();
    }

function checkWaveClear(step) {
        if (!arsenalTrial) {
            if (waveTransition || !gameActive) return;
            var alive = enemies.some(function (e) {
                return !e.dead;
            });
            if (alive) return;
            waveTransition = true;
            waveVacuum = false;
            transitionTimer = 55;
            el('wave-banner').textContent = 'WAVE ' + wave + ' CLEARED';
            el('wave-banner').classList.add('show');
            clearTimeout(waveBannerTimer);
            waveBannerTimer = setTimeout(function () {
                el('wave-banner').classList.remove('show');
            }, 1050);
            var coinMult185 = player && player.runModifiers185 && Number.isFinite(player.runModifiers185.coinRatePct)
                ? clamp(player.runModifiers185.coinRatePct / 100, 0, 5)
                : 1;
            var completionBonus = Math.max(0, Math.round((3 + Math.min(10, wave * 2)) * coinMult185));
            if (typeof isOnlineCoop === 'function' && isOnlineCoop() && typeof addWallet === 'function') {
                partyPlayers().forEach(function (m) { addWallet(m, completionBonus); });
            } else {
                coins += completionBonus;
            }
            addRing(player.x, player.y, '#f1c40f', 150, 4);
            showToast('WAVE CLEARED · +' + completionBonus + ' COINS', '#f1c40f');
            sfx('clear');
            updateHUD();
            return;
        }
        if (
            !enemies.some(function (e) {
                return !e.dead;
            })
        ) {
            trialWaveClock += step;
            if (trialWaveClock > 85) {
                spawnTrialEnemies();
                trialWaveClock = 0;
            }
        } else trialWaveClock = 0;
    }

function waveIntermissionType(n) {
        var period = gameActive && !arsenalTrial && player && player.runModifiers185 && Number(player.runModifiers185.shopEvery)
            ? Number(player.runModifiers185.shopEvery)
            : GAME_DATA.game.progression.shopEvery;
        if (n % period === 0) return 'shop';
        if (period === 5) return GAME_DATA.game.progression.cacheOffsets.indexOf(n % period) >= 0 ? 'cache' : 'wave';
        var rem = n % period;
        return (rem === Math.max(1, Math.floor(period * 0.4)) || (period >= 4 && rem === period - 1)) ? 'cache' : 'wave';
    }

function updateTransition(step) {
        if (!waveTransition || transitionTimer <= 0) return;
        transitionTimer -= step;
        if (transitionTimer <= 0) {
            collectAllPickups();
            var intermission = waveIntermissionType(wave);
            if (intermission === 'shop') {
                if (networkRole === 'host' && window.DKNet) {
                    netSceneRevision++;
                    sceneMode = 'armory';
                    window.DKNet.updateRoom('armory', { wave: wave, sceneRevision: netSceneRevision });
                    window.DKNet.broadcast({
                        type: 'control',
                        action: 'armory',
                        wave: wave,
                        sceneRevision: netSceneRevision,
                        players: partyPlayers().map(playerSnapshot)
                    });
                }
                openShop();
            } else if (intermission === 'cache') {
                if (networkRole === 'host' && window.DKNet) {
                    netSceneRevision++;
                    sceneMode = 'cache';
                    window.DKNet.updateRoom('cache', { wave: wave, sceneRevision: netSceneRevision });
                    window.DKNet.broadcast({
                        type: 'control',
                        action: 'cache',
                        wave: wave,
                        sceneRevision: netSceneRevision,
                        players: partyPlayers().map(playerSnapshot)
                    });
                }
                openCache();
            } else startWave();
        }
    }

function collectAllPickups() {
        pickups.forEach(function (p) {
            if (p.kind === 'coin') {
                if (typeof isOnlineCoop === 'function' && isOnlineCoop() && typeof addWallet === 'function') {
                    var coinOwner = p.ownerId && typeof playerByNetId === 'function' ? playerByNetId(p.ownerId) : null;
                    if (coinOwner) {
                        addWallet(coinOwner, p.value);
                    } else {
                        partyPlayers().forEach(function (m) { addWallet(m, p.value); });
                    }
                } else {
                    coins += p.value;
                }
            } else if (p.kind === 'mana') {
                partyPlayers().forEach(function (m) {
                    if (!m) return;
                    m.mana = Math.min(m.maxMana, m.mana + p.value);
                    if (typeof hasAccessory === 'function' && hasAccessory(m, 'celestialMagnet')) {
                        var magState = accessoryState(m, 'celestialMagnet');
                        magState.collected = (magState.collected || 0) + 1;
                        if (magState.collected % 3 === 0) {
                            m.mana = Math.min(m.maxMana, m.mana + 12);
                            addFloat('CELESTIAL +12', m.x, m.y - 35, '#c0e8ff');
                        }
                    }
                });
            } else {
                forEachLivingPlayer(function (m) {
                    m.hp = Math.min(m.maxHp, m.hp + (p.value || 1));
                });
            }
        });
        pickups = [];
        updateHUD();
    }

DKBoot.add(25, "obstacles", function () {
Obstacle.prototype.draw = function () {
        if (this.arsenalGlass) {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.shadowBlur = 0;
            ctx.fillStyle = 'rgba(88,46,108,.22)';
            ctx.beginPath();
            ctx.ellipse(0, 6, 24, 9, 0, 0, TAU);
            ctx.fill();
            ctx.globalAlpha = Math.min(1, this.glassLife / 25);
            arsenalGlassPanel(ctx, 38, '#ffc778');
            ctx.restore();
            return;
        }

        if (currentBiome.hazard === 'spore') {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.fillStyle = '#152b49';
            ctx.strokeStyle = '#3e688c';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.ellipse(0, 8, this.radius * 0.85, this.radius * 0.65, 0, 0, TAU);
            ctx.fill();
            ctx.stroke();
            ctx.restore();
            expansionMushroom(ctx, this.x - 9, this.y - 9, this.radius * 0.78, this.variant, 1);
            expansionMushroom(ctx, this.x + 22, this.y + 11, this.radius * 0.43, this.variant + 1, 1);
            return;
        }
        if (currentBiome.hazard === 'mirror') {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.fillStyle = '#3e344f';
            ctx.strokeStyle = '#8f78aa';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.ellipse(0, 12, this.radius, this.radius * 0.64, 0, 0, TAU);
            ctx.fill();
            ctx.stroke();
            expansionCrystal(ctx, -9, 0, this.radius * 0.91, '#9d79ce', -0.16);
            expansionCrystal(ctx, 22, 13, this.radius * 0.58, '#86c7df', 0.4);
            expansionCrystal(ctx, -29, 16, this.radius * 0.46, '#d892ca', -0.39);
            ctx.restore();
            return;
        }

        var art = BIOME_ART[currentBiome.hazard],
            r = this.radius,
            v = this.variant;
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.turn);
        ctx.fillStyle = 'rgba(0,0,0,.34)';
        ctx.beginPath();
        ctx.ellipse(0, r * 0.72, r * 1.05, r * 0.38, 0, 0, TAU);
        ctx.fill();
        ctx.lineJoin = 'round';
        ctx.strokeStyle = art.seam;
        ctx.lineWidth = 4;
        if (currentBiome.hazard === 'frost') {
            /* PINEHEARTH HOMESTEAD: Snow-Capped Homestead Stone Cairn & Split-Cedar Woodpile */
            ctx.fillStyle = '#3b4a5e';
            ctx.strokeStyle = '#7c9ab8';
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            if (typeof ctx.roundRect === 'function') {
                ctx.roundRect(-r * 0.78, -r * 0.62, r * 1.56, r * 1.24, 10);
            } else {
                ctx.rect(-r * 0.78, -r * 0.62, r * 1.56, r * 1.24);
            }
            ctx.fill();
            ctx.stroke();
            for (var lg = -1; lg <= 1; lg++) {
                ctx.fillStyle = '#593b28';
                ctx.beginPath();
                ctx.arc(lg * r * 0.42, r * 0.24, r * 0.22, 0, TAU);
                ctx.fill();
                ctx.fillStyle = '#8c6245';
                ctx.beginPath();
                ctx.arc(lg * r * 0.42, r * 0.24, r * 0.11, 0, TAU);
                ctx.fill();
            }
            ctx.fillStyle = '#b9dcf5';
            ctx.beginPath();
            ctx.moveTo(-r * 0.78, -r * 0.20);
            ctx.quadraticCurveTo(-r * 0.25, -r * 0.82, r * 0.22, -r * 0.64);
            ctx.quadraticCurveTo(r * 0.72, -r * 0.52, r * 0.78, -r * 0.15);
            ctx.quadraticCurveTo(0, -r * 0.02, -r * 0.78, -r * 0.20);
            ctx.closePath();
            ctx.fill();
        } else if (currentBiome.hazard === 'glacier') {
            /* AURORA GLACIER VAULT: Faceted Hexagonal Aquamarine Glacier Crystal Cluster */
            var gShards = [[0, -6, 0.82], [-r * 0.36, 8, 0.54], [r * 0.38, 6, 0.50]];
            for (var gsi = 0; gsi < gShards.length; gsi++) {
                var gsx = gShards[gsi][0], gsy = gShards[gsi][1], gsr = r * gShards[gsi][2];
                ctx.fillStyle = gsi === 0 ? '#245875' : '#1d4761';
                ctx.strokeStyle = '#a8efff';
                ctx.lineWidth = 2.2;
                ctx.beginPath();
                for (var gk = 0; gk < 6; gk++) {
                    var ga = (gk * TAU) / 6 - Math.PI * 0.5;
                    var gpx = gsx + Math.cos(ga) * gsr, gpy = gsy + Math.sin(ga) * gsr;
                    if (gk === 0) ctx.moveTo(gpx, gpy);
                    else ctx.lineTo(gpx, gpy);
                }
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
                ctx.fillStyle = 'rgba(185, 245, 255, 0.24)';
                ctx.beginPath();
                ctx.moveTo(gsx, gsy - gsr * 0.85);
                ctx.lineTo(gsx + gsr * 0.6, gsy);
                ctx.lineTo(gsx, gsy + gsr * 0.3);
                ctx.closePath();
                ctx.fill();
            }
        } else if (currentBiome.hazard === 'glyph') {
            ctx.fillStyle = '#5b4323';
            for (var shelf = -1; shelf <= 1; shelf++) {
                ctx.fillRect(-r * 0.68, shelf * r * 0.38 - r * 0.12, r * 1.36, r * 0.24);
                ctx.strokeRect(-r * 0.68, shelf * r * 0.38 - r * 0.12, r * 1.36, r * 0.24);
            }
            for (var book = 0; book < 7; book++) {
                ctx.fillStyle = book % 3 === 0 ? '#8c3f33' : book % 3 === 1 ? '#3f6c62' : '#766027';
                ctx.fillRect(-r * 0.58 + book * r * 0.17, -r * 0.47, r * 0.12, r * 0.33);
                ctx.fillRect(-r * 0.58 + book * r * 0.17, r * 0.02, r * 0.12, r * 0.3);
            }
            ctx.fillStyle = art.trim;
            ctx.fillRect(-r * 0.52, -r * 0.76, r * 1.04, r * 0.08);
        } else if (currentBiome.hazard === 'thorn') {
            ctx.fillStyle = '#3b492b';
            ctx.beginPath();
            ctx.arc(0, 0, r * 0.72, 0, TAU);
            ctx.fill();
            ctx.stroke();
            ctx.strokeStyle = '#70472d';
            ctx.lineWidth = 8;
            for (var root = 0; root < 6; root++) {
                ctx.beginPath();
                ctx.moveTo(0, -r * 0.15);
                var ra = (root * TAU) / 6;
                ctx.quadraticCurveTo(
                    Math.cos(ra) * r * 0.5,
                    Math.sin(ra) * r * 0.5,
                    Math.cos(ra) * r,
                    Math.sin(ra) * r * 0.72,
                );
                ctx.stroke();
            }
            ctx.fillStyle = '#74a657';
            for (var leaf = 0; leaf < 5; leaf++) {
                var la = (leaf * TAU) / 5 + 0.3;
                ctx.beginPath();
                ctx.ellipse(Math.cos(la) * r * 0.65, Math.sin(la) * r * 0.48, 8, 4, la, 0, TAU);
                ctx.fill();
            }
        } else if (currentBiome.hazard === 'tide') {
            ctx.fillStyle = '#456a70';
            ctx.fillRect(-r * 0.55, -r * 0.65, r * 1.1, r * 1.3);
            ctx.strokeRect(-r * 0.55, -r * 0.65, r * 1.1, r * 1.3);
            ctx.fillStyle = '#76979a';
            ctx.fillRect(-r * 0.7, -r * 0.72, r * 1.4, r * 0.22);
            ctx.fillRect(-r * 0.68, r * 0.48, r * 1.36, r * 0.2);
            ctx.fillStyle = '#86c8bf';
            for (var barn = 0; barn < 6; barn++) {
                var ba = (barn * TAU) / 6;
                ctx.beginPath();
                ctx.arc(Math.cos(ba) * r * 0.5, Math.sin(ba) * r * 0.4, 3 + (barn % 2), 0, TAU);
                ctx.fill();
            }
        } else if (currentBiome.hazard === 'gear') {
            ctx.fillStyle = '#65572f';
            ctx.beginPath();
            ctx.arc(0, 0, r * 0.68, 0, TAU);
            ctx.fill();
            ctx.stroke();
            ctx.strokeStyle = art.trim;
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.arc(0, 0, r * 0.42, 0, TAU);
            ctx.stroke();
            for (var tooth = 0; tooth < 10; tooth++) {
                ctx.save();
                ctx.rotate((tooth * TAU) / 10);
                ctx.fillStyle = '#938044';
                ctx.fillRect(r * 0.58, -5, r * 0.34, 10);
                ctx.restore();
            }
            ctx.fillStyle = '#221f18';
            ctx.beginPath();
            ctx.arc(0, 0, r * 0.14, 0, TAU);
            ctx.fill();
        } else if (currentBiome.hazard === 'moon') {
            ctx.fillStyle = '#4a527b';
            ctx.fillRect(-r * 0.5, -r * 0.7, r, r * 1.38);
            ctx.strokeRect(-r * 0.5, -r * 0.7, r, r * 1.38);
            ctx.fillStyle = '#858daf';
            ctx.fillRect(-r * 0.65, -r * 0.77, r * 1.3, r * 0.2);
            ctx.strokeStyle = art.trim;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(-r * 0.06, -r * 0.05, r * 0.27, -1.2, 1.2);
            ctx.arc(r * 0.09, -r * 0.05, r * 0.22, 1.2, -1.2, true);
            ctx.stroke();
            ctx.fillStyle = '#d8d7cc';
            for (var bone = 0; bone < 4; bone++) {
                var by = -r * 0.42 + bone * r * 0.27;
                ctx.fillRect(-r * 0.3, by, r * 0.6, 4);
                ctx.beginPath();
                ctx.arc(-r * 0.3, by + 2, 4, 0, TAU);
                ctx.arc(r * 0.3, by + 2, 4, 0, TAU);
                ctx.fill();
            }
        } else if (currentBiome.hazard === 'crucible') {
            /* SOLAR CRUCIBLE: Balanced Sandstone & Burnished Bronze Foundry Block */
            ctx.fillStyle = '#523128';
            ctx.strokeStyle = '#9c7146';
            ctx.lineWidth = 3.5;
            ctx.fillRect(-r * 0.64, -r * 0.56, r * 1.28, r * 1.14);
            ctx.strokeRect(-r * 0.64, -r * 0.56, r * 1.28, r * 1.14);
            ctx.fillStyle = '#b5844e';
            ctx.fillRect(-r * 0.72, -r * 0.66, r * 1.44, r * 0.22);
            ctx.strokeStyle = '#d4a35d';
            ctx.lineWidth = 2.0;
            ctx.strokeRect(-r * 0.32, -r * 0.22, r * 0.64, r * 0.52);
            ctx.fillStyle = '#edd093';
            ctx.beginPath();
            ctx.arc(0, r * 0.04, 4.6, 0, TAU);
            ctx.fill();
        } else if (currentBiome.hazard === 'catacomb') {
            /* TORCHLIT CATACOMB: Iron-Bound Crypt Stone Pillar with Glowing Firebox Slit */
            ctx.fillStyle = '#2d2226';
            ctx.strokeStyle = '#5a4344';
            ctx.lineWidth = 4;
            ctx.fillRect(-r * 0.60, -r * 0.56, r * 1.20, r * 1.14);
            ctx.strokeRect(-r * 0.60, -r * 0.56, r * 1.20, r * 1.14);
            ctx.fillStyle = '#4b383b';
            ctx.fillRect(-r * 0.70, -r * 0.66, r * 1.40, r * 0.22);
            ctx.fillStyle = '#140d11';
            ctx.fillRect(-r * 0.34, -r * 0.16, r * 0.68, r * 0.44);
            ctx.fillStyle = 'rgba(255, 136, 48, 0.58)';
            ctx.fillRect(-r * 0.28, -r * 0.10, r * 0.56, r * 0.32);
            ctx.strokeStyle = '#2a1d20';
            ctx.lineWidth = 3;
            for (var cb = -1; cb <= 1; cb++) {
                ctx.beginPath();
                ctx.moveTo(cb * r * 0.16, -r * 0.16);
                ctx.lineTo(cb * r * 0.16, r * 0.28);
                ctx.stroke();
            }
            ctx.strokeStyle = '#9c6e54';
            ctx.lineWidth = 2;
            ctx.strokeRect(-r * 0.34, -r * 0.16, r * 0.68, r * 0.44);
        } else if (currentBiome.hazard === 'void') {
            /* NEBULA RUINS (Option 3): Stepped Ancient Ruin Monolith with Lavender Ash Cap */
            ctx.fillStyle = '#382d47';
            ctx.strokeStyle = '#8c74ab';
            ctx.lineWidth = 3.2;
            ctx.fillRect(-r * 0.62, -r * 0.54, r * 1.24, r * 1.08);
            ctx.strokeRect(-r * 0.62, -r * 0.54, r * 1.24, r * 1.08);
            ctx.fillStyle = '#534369';
            ctx.fillRect(-r * 0.70, -r * 0.64, r * 1.40, r * 0.22);
            ctx.fillStyle = 'rgba(208, 184, 236, 0.24)';
            ctx.beginPath();
            ctx.ellipse(-r * 0.12, -r * 0.62, r * 0.46, r * 0.10, -0.08, 0, TAU);
            ctx.fill();
            ctx.strokeStyle = '#c59ef0';
            ctx.lineWidth = 2.0;
            ctx.strokeRect(-r * 0.28, -r * 0.18, r * 0.56, r * 0.44);
            ctx.fillStyle = '#e8cfff';
            ctx.beginPath();
            ctx.arc(0, r * 0.04, 3.8, 0, TAU);
            ctx.fill();
        } else if (currentBiome.hazard === 'magma' || currentBiome.hazard === 'ember') {
            /* ASH HALLS: Ash-Capped Charred Cathedral Kiln */
            ctx.fillStyle = currentBiome.hazard === 'magma' ? '#612b1e' : '#3d2c28';
            ctx.strokeStyle = currentBiome.hazard === 'magma' ? art.seam : '#614d49';
            ctx.fillRect(-r * 0.62, -r * 0.55, r * 1.24, r * 1.12);
            ctx.strokeRect(-r * 0.62, -r * 0.55, r * 1.24, r * 1.12);
            ctx.fillStyle = currentBiome.hazard === 'magma' ? art.wallTop : '#695854';
            ctx.fillRect(-r * 0.72, -r * 0.65, r * 1.44, r * 0.23);
            ctx.strokeStyle = '#e08955';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(-r * 0.45, -r * 0.28);
            ctx.lineTo(-r * 0.1, -r * 0.02);
            ctx.lineTo(-r * 0.28, r * 0.32);
            ctx.moveTo(r * 0.42, -r * 0.18);
            ctx.lineTo(r * 0.12, r * 0.04);
            ctx.lineTo(r * 0.34, r * 0.35);
            ctx.stroke();
            ctx.fillStyle = '#ffb45c';
            ctx.beginPath();
            ctx.arc(0, 0, 5, 0, TAU);
            ctx.fill();
            if (currentBiome.hazard === 'ember') {
                ctx.fillStyle = 'rgba(196, 182, 176, 0.56)';
                ctx.beginPath();
                ctx.moveTo(-r * 0.72, -r * 0.66);
                ctx.quadraticCurveTo(-r * 0.1, -r * 0.78, r * 0.58, -r * 0.62);
                ctx.lineTo(r * 0.35, -r * 0.46);
                ctx.quadraticCurveTo(-r * 0.2, -r * 0.54, -r * 0.70, -r * 0.44);
                ctx.closePath();
                ctx.fill();
            }
        } else {
            ctx.fillStyle = art.wall;
            ctx.beginPath();
            ctx.moveTo(0, -r * 0.88);
            ctx.lineTo(r * 0.68, -r * 0.5);
            ctx.lineTo(r * 0.66, r * 0.58);
            ctx.lineTo(0, r * 0.82);
            ctx.lineTo(-r * 0.66, r * 0.58);
            ctx.lineTo(-r * 0.68, -r * 0.5);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.strokeStyle = art.trim;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(0, -r * 0.64);
            ctx.lineTo(r * 0.42, -r * 0.36);
            ctx.lineTo(r * 0.42, r * 0.36);
            ctx.lineTo(0, r * 0.58);
            ctx.lineTo(-r * 0.42, r * 0.36);
            ctx.lineTo(-r * 0.42, -r * 0.36);
            ctx.closePath();
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(0, 0, r * 0.18, 0, TAU);
            ctx.stroke();
        }
        ctx.restore();
    };
});

/* --- src/engine/projectile.js --- */
/* engine/projectile.js — data, mechanics, and static art belong to this content family. */
'use strict';



function Bullet(opts) {
        opts = runtime.projectiles.normalize(opts || {});
        Object.assign(
            this,
            GAME_DATA.bullets.defaults,
            { hitIds: {} },
            opts,
        );
        this.vx = Math.cos(this.angle) * this.speed;
        this.vy = Math.sin(this.angle) * this.speed;
        this.startX = this.x;
        this.startY = this.y;
        this.trailX = new Float32Array(12);
        this.trailY = new Float32Array(12);
        this.trailX[0] = Number(this.x) || 0;
        this.trailY[0] = Number(this.y) || 0;
        this.trailHead = 1;
        this.trailCount = opts && opts.trailCount === 0 ? 0 : 1;
        this.trailClock = 0;
    }
