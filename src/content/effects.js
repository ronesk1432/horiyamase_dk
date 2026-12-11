/* Status effects, bullets, visual effects, and timed fields */

/* === src/content/statuses.js === */
/* content/statuses.js — data, mechanics, and static art belong to this content family. */
'use strict';

DKContentData.define("statusEffects", {
  "burn": {
    "duration": 180,
    "field": "burn",
    "id": "burn",
    "tickField": "burnTick",
    "tickFrames": 30,
    "damage": 1.1,
    "alchemistMultiplier": 1.35
  },
  "curse": {
    "duration": 300,
    "field": "curse",
    "id": "curse",
    "resetTick": true,
    "tickField": "curseTick",
    "tickFrames": 60,
    "damage": 1,
    "alchemistMultiplier": 1
  },
  "freeze": {
    "duration": 115,
    "field": "freeze",
    "id": "freeze"
  },
  "nf172Tessellated": {
    "duration": 80,
    "field": "nf172TessellationTime",
    "id": "nf172Tessellated"
  },
  "oathVow": {
    "duration": 360,
    "field": "oathTime",
    "id": "oathVow"
  },
  "poison": {
    "duration": 300,
    "field": "poison",
    "id": "poison",
    "resetTick": true,
    "tickField": "poisonTick",
    "tickFrames": 45,
    "damage": 1.35,
    "alchemistMultiplier": 1.35
  },
  "rift": {
    "duration": 240,
    "field": "rift",
    "id": "rift"
  },
  "shock": {
    "duration": 7,
    "field": "stun",
    "id": "shock"
  },
  "summonTag": {
    "duration": 240,
    "field": "summonTagTime",
    "id": "summonTag"
  },
  "widowSilk": {
    "duration": 110,
    "field": "widowTime",
    "id": "widowSilk"
  }
});



DKBoot.add(48, "burn", function () {
runtime.defineStatus('burn', {
        field: 'burn',
        duration: 180,
        tickField: 'burnTick',
        update: function (e, step) {
            e.burn = Math.max(0, e.burn - step);
            e.burnTick += step;
            if (e.burnTick > GAME_DATA.statusEffects.burn.tickFrames) {
                e.burnTick = 0;
                var hasAlch = !!(player && player.passives && player.passives.alchemist);
                damageEnemy(e, GAME_DATA.statusEffects.burn.damage * (hasAlch ? GAME_DATA.statusEffects.burn.alchemistMultiplier : 1), { direct: false, silent: true });
            }
        },
    });

/* freeze */
runtime.defineStatus('freeze', {
        field: 'freeze',
        duration: 115,
        update: function (e, step) {
            e.freeze = Math.max(0, e.freeze - step);
        },
    });

/* shock */
runtime.defineStatus('shock', {
        field: 'stun',
        duration: 7,
        update: function (e, step) {
            e.stun = Math.max(0, e.stun - step);
        },
    });

/* rift */
runtime.defineStatus('rift', {
        field: 'rift',
        duration: 240,
        update: function (e, step) {
            e.rift = Math.max(0, e.rift - step);
        },
    });

/* poison */
runtime.defineStatus('poison', {
        field: 'poison',
        duration: 300,
        tickField: 'poisonTick',
        resetTick: true,
        update: function (e, step) {
            e.poison = Math.max(0, e.poison - step);
            e.poisonTick += step;
            if (e.poisonTick >= GAME_DATA.statusEffects.poison.tickFrames) {
                e.poisonTick -= GAME_DATA.statusEffects.poison.tickFrames;
                var hasAlchP = !!(player && player.passives && player.passives.alchemist);
                damageEnemy(e, GAME_DATA.statusEffects.poison.damage * (hasAlchP ? GAME_DATA.statusEffects.poison.alchemistMultiplier : 1), {
                    direct: false,
                    silent: true,
                });
            }
        },
    });

/* curse */
runtime.defineStatus('curse', {
        field: 'curse',
        duration: 300,
        tickField: 'curseTick',
        resetTick: true,
        update: function (e, step) {
            e.curse = Math.max(0, e.curse - step);
            e.curseTick += step;
            if (e.curseTick >= GAME_DATA.statusEffects.curse.tickFrames) {
                e.curseTick -= GAME_DATA.statusEffects.curse.tickFrames;
                var curseDmg = GAME_DATA.statusEffects.curse.damage * (player && player.passives && player.passives.alchemist ? GAME_DATA.statusEffects.curse.alchemistMultiplier : 1);
                damageEnemy(e, curseDmg, { direct: false, silent: true });
                addFloat(fmt(curseDmg) + ' CURSE', e.x, e.y - e.radius - 10, '#b784ff');
            }
        },
    });
});

DKBoot.add(74, "oath-vow", function () {
runtime.defineStatus('oathVow', {
        field: 'oathTime',
        duration: 360,
        update: function (e, s) {
            e.oathTime = Math.max(0, e.oathTime - s);
            if (!e.oathTime) e.oathBonus = 0;
        },
    });

/* widow-silk */
runtime.defineStatus('widowSilk', {
        field: 'widowTime',
        duration: 110,
        update: function (e, s) {
            e.widowTime = Math.max(0, e.widowTime - s);
            if (e.widowTime > 0) e.fieldSlow = Math.min(e.fieldSlow, 0.6);
        },
    });
});

DKBoot.add(78, "summon-tag", function () {
runtime.defineStatus('summonTag', {
        field: 'summonTagTime',
        duration: 240,
        update: function (e, step) {
            e.summonTagTime = Math.max(0, e.summonTagTime - step);
            e.briarBloomCooldown = Math.max(0, (e.briarBloomCooldown || 0) - step);
            e.briarBloomPulse = Math.max(0, (e.briarBloomPulse || 0) - step);
            if (e.summonTagTime <= 0) {
                e.summonTagDamage = 0;
                e.firecrackerBrand = false;
                e.summonTagKind = '';
                e.briarBloomPulse = 0;
            }
        },
    });
});

DKBoot.add(109, "nf172tessellated", function () {
runtime.defineStatus('nf172Tessellated', {
    field: 'nf172TessellationTime',
    duration: 80,
    update: function (e, step) {
        e.nf172TessellationTime = Math.max(0, e.nf172TessellationTime - step);
        e.fieldSlow = Math.min(e.fieldSlow, 0.64);
    },
});
});

/* === src/content/effects.js === */
/* Bullet definitions and visual effects */

/* --- src/content/bullets.js --- */
/* content/bullets.js — data, mechanics, and static art belong to this content family. */
'use strict';

GAME_DATA.bullets = {
  "defaults": {
    "x": 0,
    "y": 0,
    "angle": 0,
    "speed": 10,
    "damage": 1,
    "friendly": true,
    "color": "#fff",
    "radius": 4,
    "life": 120,
    "pierce": 0,
    "bounce": 0,
    "blast": 0,
    "status": "",
    "homing": 0,
    "type": "orb",
    "knockback": 0,
    "sourceId": "",
    "dead": false,
    "age": 0,
    "split": 0,
    "vortex": 0,
    "prism": false,
    "mark": false,
    "chrono": false,
    "rift": false,
    "crit": false,
    "returning": false,
    "returnAge": 34,
    "returningHome": false,
    "clearsBullets": false,
    "pollen": false,
    "shatterMark": false,
    "starMark": false,
    "hive": 0,
    "harpoon": false,
    "oracleStorm": false,
    "nailMark": false,
    "tesla": false,
    "ghost": false,
    "distanceScale": false,
    "resonance": "",
    "moonSplit": false
  },
  "types": [
    "orb",
    "arrow",
    "shell",
    "shard",
    "seed",
    "gearTooth",
    "emberTooth",
    "beam",
    "tracer",
    "wasp",
    "moonBlade",
    "note",
    "page",
    "card",
    "chalk",
    "cog",
    "coilSlug",
    "die",
    "disc",
    "drop",
    "dust",
    "flare",
    "harpoon",
    "nail",
    "phase",
    "portalRound",
    "tesla"
  ]
};



DKBoot.add(2, "register", function () {
GAME_DATA.bullets.types.forEach(function (id) {
    runtime.defineProjectileModel(id, { type: id, engine: 'runtime2-projectile' });
});
});

/* --- src/content/effects.js --- */
/* content/effects.js — data, mechanics, and static art belong to this content family. */
'use strict';

GAME_DATA.effects = {
  "types": [
    "text",
    "ring",
    "beam",
    "lightning",
    "darkBloom",
    "muzzle",
    "rune",
    "bowFlash",
    "slashFlash",
    "impact",
    "mythicSigil",
    "organWave"
  ]
};

function Particle(x, y, color, speed, size) {
        var a = rand(0, TAU);
        this.x = x;
        this.y = y;
        this.color = color;
        this.vx = Math.cos(a) * rand(0.4, speed || 3.2);
        this.vy = Math.sin(a) * rand(0.4, speed || 3.2);
        this.life = 1;
        this.size = size || rand(2, 4);
    }

function addParticles(x, y, color, count, speed) {
        if (gameActive && !isPartyVisible(x, y, 260)) return;
        for (var i = 0; i < count; i++) particles.push(new Particle(x, y, color, speed));
        capArray(particles, 560);
    }

function pushEffect(effect) {
        return runtime.effects.spawn(effect);
    }

function addFloat(text, x, y, color) {
        if (!gameActive || isPartyVisible(x, y, 180))
            pushEffect({ type: 'text', text: String(text), x: x, y: y, color: color || '#fff' });
    }

function addRing(x, y, color, maxRadius, width) {
        if (!gameActive || isPartyVisible(x, y, maxRadius || 90))
            pushEffect({
                type: 'ring',
                x: x,
                y: y,
                color: color,
                radius: 4,
                maxRadius: maxRadius,
                width: width || 4,
            });
    }

function addBeam(x1, y1, x2, y2, color, width) {
        if (
            !gameActive ||
            isPartyVisible(x1, y1, 120) ||
            isPartyVisible(x2, y2, 120) ||
            lineIntersectsView(x1, y1, x2, y2)
        )
            pushEffect({ type: 'beam', x: x1, y: y1, x2: x2, y2: y2, color: color, width: width || 5 });
    }

function addLightning(points, color) {
        pushEffect({ type: 'lightning', points: points, color: color || '#74b9ff' });
    }

function addDarkBloom(x, y, radius) {
        if (!gameActive || isPartyVisible(x, y, radius || 90))
            pushEffect({
                type: 'darkBloom',
                x: x,
                y: y,
                color: '#9b4dff',
                radius: radius,
                spin: rand(0, TAU),
            });
    }

function addWeaponFlash(w, x, y, angle) {
        var wfx = w && runtime.weapons && typeof runtime.weapons.effectLevel === 'function'
            ? runtime.weapons.effectLevel(w)
            : 'max';
        var auraMode = runtimeSettings && runtimeSettings.graphicsWeaponAuras || 'full';
        var type =
            w.handler === 'sauce'
                ? 'bowFlash'
                : w.category === 'MAGIC'
                  ? 'rune'
                  : w.category === 'ARCHER'
                    ? 'bowFlash'
                    : w.category === 'MELEE'
                      ? 'slashFlash'
                      : 'muzzle';
        pushEffect({
            type: type,
            x: x,
            y: y,
            angle: angle,
            color: w.color,
            spin: rand(0, TAU),
            rarity: w.rarity,
        });
        if (wfx === 'minimal' || auraMode === 'minimal') return;
        if (w.rarity === 'mythical' || w.rarity === 'legendary')
            pushEffect({
                type: 'mythicSigil',
                x: x,
                y: y,
                angle: angle,
                color: w.color,
                spin: rand(0, TAU),
                sourceId: w.id,
            });
        var amount = w.rarity === 'mythical' ? 8 : w.rarity === 'legendary' ? 7 : w.rarity === 'epic' ? 6 : 3;
        if (wfx === 'reduced' || auraMode === 'reduced') amount = Math.max(1, Math.ceil(amount * 0.5));
        var forcedMax = !!(w && w.id && runtimeSettings && runtimeSettings.weaponGraphics && runtimeSettings.weaponGraphics[w.id] === 'max');
        if (forcedMax && runtimeSettings.graphicsParticles !== 'full') {
            var savedPart = runtimeSettings.graphicsParticles;
            runtimeSettings.graphicsParticles = 'full';
            try { addParticles(x, y, w.color, amount, w.category === 'MAGIC' ? 3.5 : 2.6); }
            finally { runtimeSettings.graphicsParticles = savedPart; }
        } else {
            addParticles(x, y, w.color, amount, w.category === 'MAGIC' ? 3.5 : 2.6);
        }
    }

function addImpactFlash(b, x, y) {
        if (b.ballistic) {
            sisuBallisticImpact(x, y, Math.atan2(b.vy, b.vx), b.crit, b.impactMetal);
            return;
        }
        pushEffect({
            type: 'arsenalSignatureImpact',
            x: x,
            y: y,
            angle: Math.atan2(b.vy, b.vx),
            color: b.color,
            sourceId: b.sourceId,
        });
        if (b.sourceId === 'prismRifle') addRing(x, y, '#fff', 28, 2);
        if (b.sourceId === 'ricochetRevolver') addRing(x, y, b.color, 22, 2);
        if (b.sourceId === 'emberWand') addRing(x, y, '#ffb142', 26, 3);
        if (b.sourceId === 'glassNeedler') addRing(x, y, '#dffcff', 18, 1);
        if (b.sourceId === 'hiveLauncher') addRing(x, y, '#ffe66d', 34, 3);
        if (b.sourceId === 'constellationBow') addRing(x, y, '#6c8cff', 30, 2);
        if (b.sourceId === 'auroraHarpoon') addRing(x, y, '#7efff5', 38, 2);
    }

function effectFade(e, step) {
        e.life -= 0.07 * step;
    }

function updateEffects(step) {
        // Update the original batch, then remove expired effects in one stable pass.
        for (var i = effects.length - 1; i >= 0; i--) runtime.effects.update(effects[i], step);
        compactInPlace(effects, function(e){return !(e.life<=0);});
    }

function effectVisible(e) {
        return runtime.effects.visible(e);
    }

function drawEffects() {
        ctx.save();
        ctx.font = '10px "Press Start 2P", monospace';
        ctx.textAlign = 'center';
        for (var ei = 0; ei < effects.length; ei++) {
            var e = effects[ei];
            if (!effectVisible(e)) {
                perfStats.culledDraws++;
                continue;
            }
            ctx.globalAlpha = Math.max(0, e.life);
            runtime.effects.draw(e, ctx);
        }
        ctx.restore();
    }

function explode(x, y, radius, damage, friendly, color, status, chrono) {
        return runtime.effects.trigger('explosion', {
            x: x,
            y: y,
            radius: radius,
            damage: damage,
            friendly: friendly,
            color: color,
            status: status,
            chrono: chrono,
        });
    }

function addDamageNumber(amount, enemy, opts) {
        var dmgMode = runtimeSettings && runtimeSettings.graphicsDamageNumbers || 'full';
        if (dmgMode === 'off' || (dmgMode === 'crits' && !(opts && opts.crit))) return;
        if (gameActive && !isPartyVisible(enemy.x, enemy.y, 380)) return;
        var critical = !!opts.crit,
            text = String(fmt(amount)),
            fontSize = critical ? 12 : 8,
            width = Math.max(text.length * fontSize, critical ? 28 : 12) * 1.18,
            height = critical ? 23 : 12,
            serial = enemy.damageNumberSerial || 0,
            baseY = enemy.y - enemy.radius - 3,
            x = enemy.x,
            y = baseY;
        enemy.damageNumberSerial = serial + 1;
        var slot = serial % 5,
            column = slot === 0 ? 0 : Math.ceil(slot / 2) * (slot % 2 ? -1 : 1),
            row = Math.floor((serial % 15) / 5);
        x = enemy.x + column * 20;
        y = baseY - row * 15 - (slot % 2) * 3;
        pushEffect({
            type: 'damageNumber',
            text: text,
            x: x,
            y: y,
            originX: x,
            originY: y,
            fontSize: fontSize,
            critical: critical,
            color: critical ? '#ffe879' : '#fff7e6',
            textWidth: width,
            textHeight: height,
            duration: critical ? 38 : 32,
            age: 0,
            drift: ((serial % 5) - 2) * 0.08,
        });
    }

function sisuGunHitFeedback(enemy, opts) {
        enemy.ballisticFlinch = 8;
        enemy.ballisticFlinchAngle = Number(opts.angle) || 0;
        enemy.ballisticFlinchStrength = opts.crit ? 3.8 : 2.4;
    }

function sisuBallisticImpact(x, y, angle, critical, metal) {
        if (gameActive && !isPartyVisible(x, y, 90)) return;
        var sparks = [];
        for (var i = 0; i < (critical || metal ? 6 : 4); i++) {
            var direction = angle + Math.PI + rand(-1.0, 1.0),
                speed = rand(0.7, metal ? 3.5 : 2.4);
            sparks.push({ x: Math.cos(direction) * speed, y: Math.sin(direction) * speed });
        }
        pushEffect({
            type: 'ballisticImpact',
            x: x,
            y: y,
            angle: angle,
            sparks: sparks,
            metal: !!metal,
            critical: !!critical,
            age: 0,
        });
    }

DKBoot.add(3, "register", function () {
GAME_DATA.effects.types.forEach(function (id) {
    runtime.defineEffectModel(id, { type: id, engine: 'runtime2-effect' });
});
});

DKBoot.add(23, "base", function () {
Particle.prototype.update = function (step) {
        var rates = syncFrameRates(step);
        this.x += this.vx * step;
        this.y += this.vy * step;
        this.vx *= rates.particle;
        this.vy *= rates.particle;
        this.life -= 0.045 * step;
    };

Particle.prototype.draw = function () {
        ctx.globalAlpha = Math.max(0, this.life);
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, TAU);
        ctx.fill();
        ctx.globalAlpha = 1;
    };

/* text */
runtime.defineEffectModel('text', {
        update: function (e, step) {
            e.life -= 0.018 * step;
            e.y -= 0.45 * step;
        },
        draw: function (e) {
            ctx.save();
            ctx.lineJoin = 'round';
            ctx.lineWidth = 3;
            ctx.strokeStyle = 'rgba(6, 10, 14, 0.85)';
            ctx.strokeText(e.text, e.x, e.y);
            ctx.fillStyle = e.color;
            ctx.fillText(e.text, e.x, e.y);
            ctx.restore();
        },
    });

/* graze-spark-185 */
runtime.defineEffectModel('grazeSpark185', {
        update: function (e, step) {
            e.life -= 0.085 * step;
        },
        draw: function (e, g) {
            g = g || ctx;
            var u = 1 - Math.max(0, e.life);
            g.save();
            g.translate(e.x, e.y);
            g.rotate(e.angle || 0);
            g.globalAlpha = Math.max(0, e.life) * 0.9;
            g.strokeStyle = e.color || '#ffffff';
            g.lineWidth = 1.6;
            g.lineCap = 'round';
            for (var s = -1; s <= 1; s += 2) {
                var a = s * (0.42 + u * 0.25),
                    r0 = 2 + u * 4,
                    r1 = 7 + u * 8;
                g.beginPath();
                g.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
                g.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
                g.stroke();
            }
            g.fillStyle = '#fff9d6';
            g.beginPath();
            g.arc(0, 0, Math.max(0.8, 2.2 * e.life), 0, TAU);
            g.fill();
            g.restore();
        },
    });

/* ring */
runtime.defineEffectModel('ring', {
        update: function (e, step) {
            effectFade(e, step);
            e.radius += (e.maxRadius - e.radius) * syncFrameRates(step).ring;
        },
        draw: function (e) {
            ctx.strokeStyle = e.color;
            ctx.lineWidth = e.width;
            ctx.beginPath();
            ctx.arc(e.x, e.y, e.radius, 0, TAU);
            ctx.stroke();
        },
    });

/* beam */
runtime.defineEffectModel('beam', {
        update: effectFade,
        visible: function (e) {
            return (
                isWorldVisible(e.x, e.y, 100) ||
                isWorldVisible(e.x2, e.y2, 100) ||
                lineIntersectsView(e.x, e.y, e.x2, e.y2)
            );
        },
        draw: function (e) {
            ctx.strokeStyle = e.color;
            ctx.lineWidth = e.width * Math.max(0.2, e.life);
            ctx.beginPath();
            ctx.moveTo(e.x, e.y);
            ctx.lineTo(e.x2, e.y2);
            ctx.stroke();
        },
    });

/* muzzle */
runtime.defineEffectModel('muzzle', {
        update: effectFade,
        draw: function (e) {
            ctx.save();
            ctx.translate(e.x, e.y);
            ctx.rotate(e.angle);
            ctx.fillStyle = e.color;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(22 * e.life, -8 * e.life);
            ctx.lineTo(15 * e.life, 0);
            ctx.lineTo(22 * e.life, 8 * e.life);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(12 * e.life, -3);
            ctx.lineTo(12 * e.life, 3);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        },
    });

/* rune */
runtime.defineEffectModel('rune', {
        update: effectFade,
        draw: function (e) {
            ctx.save();
            ctx.translate(e.x, e.y);
            ctx.rotate(e.spin + (1 - e.life) * 1.8);
            ctx.strokeStyle = e.color;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(0, 0, 18 * e.life, 0, TAU);
            ctx.stroke();
            for (var r = 0; r < 4; r++) {
                ctx.rotate(Math.PI / 2);
                ctx.beginPath();
                ctx.moveTo(7 * e.life, 0);
                ctx.lineTo(16 * e.life, 0);
                ctx.stroke();
            }
            ctx.restore();
        },
    });

/* bow-flash */
runtime.defineEffectModel('bowFlash', {
        update: effectFade,
        draw: function (e) {
            ctx.save();
            ctx.translate(e.x, e.y);
            ctx.rotate(e.angle);
            ctx.strokeStyle = e.color;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(-12 * e.life, -12 * e.life);
            ctx.quadraticCurveTo(12 * e.life, 0, -12 * e.life, 12 * e.life);
            ctx.stroke();
            ctx.restore();
        },
    });

/* slash-flash */
runtime.defineEffectModel('slashFlash', {
        update: effectFade,
        draw: function (e) {
            ctx.save();
            ctx.translate(e.x, e.y);
            ctx.rotate(e.angle);
            ctx.strokeStyle = e.color;
            ctx.lineCap = 'round';
            ctx.lineWidth = 7 * e.life;
            ctx.beginPath();
            ctx.arc(0, 0, 34 + (1 - e.life) * 20, -0.95, 0.95);
            ctx.stroke();
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(0, 0, 39 + (1 - e.life) * 20, -0.88, 0.88);
            ctx.stroke();
            ctx.restore();
        },
    });

/* impact */
runtime.defineEffectModel('impact', {
        update: effectFade,
        draw: function (e) {
            ctx.save();
            ctx.translate(e.x, e.y);
            ctx.rotate(e.angle);
            ctx.strokeStyle = e.color;
            ctx.lineWidth = 2.5;
            for (var k = 0; k < 6; k++) {
                ctx.rotate(TAU / 6);
                ctx.beginPath();
                ctx.moveTo(3, 0);
                ctx.lineTo((8 + (k % 2) * 5) * e.life, 0);
                ctx.stroke();
            }
            ctx.restore();
        },
    });

/* dark-bloom */
runtime.defineEffectModel('darkBloom', {
        update: effectFade,
        draw: function (e) {
            ctx.save();
            ctx.translate(e.x, e.y);
            ctx.rotate(e.spin + (1 - e.life) * 0.7);
            ctx.fillStyle = 'rgba(5,2,10,.82)';
            ctx.strokeStyle = e.color;
            ctx.lineWidth = 5 * e.life;
            for (var db = 0; db < 8; db++) {
                ctx.rotate(TAU / 8);
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.quadraticCurveTo(
                    e.radius * 0.35 * e.life,
                    -e.radius * 0.22 * e.life,
                    e.radius * e.life,
                    0,
                );
                ctx.quadraticCurveTo(e.radius * 0.34 * e.life, e.radius * 0.22 * e.life, 0, 0);
                ctx.fill();
                ctx.stroke();
            }
            ctx.strokeStyle = '#e7c6ff';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(0, 0, e.radius * 0.58 * e.life, 0, TAU);
            ctx.stroke();
            ctx.restore();
        },
    });

/* mythic-sigil */
runtime.defineEffectModel('mythicSigil', {
        update: effectFade,
        draw: function (e) {
            ctx.save();
            ctx.translate(e.x, e.y);
            ctx.rotate(e.spin + (1 - e.life) * 2.2);
            ctx.globalCompositeOperation = 'lighter';
            ctx.strokeStyle = e.color;
            ctx.lineWidth = 2.5 * e.life;
            for (var ms = 0; ms < 3; ms++) {
                ctx.rotate(TAU / 3);
                ctx.beginPath();
                ctx.arc(0, 0, (18 + ms * 9) * (1.15 - e.life * 0.15), -0.7, 0.7);
                ctx.stroke();
                ctx.beginPath();
                ctx.moveTo(9 + ms * 6, 0);
                ctx.lineTo(17 + ms * 9, 0);
                ctx.stroke();
            }
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            for (var mp = 0; mp < 8; mp++) {
                var ma = (mp * TAU) / 8,
                    mr = 25 + (mp % 2) * 9;
                if (mp === 0) ctx.moveTo(Math.cos(ma) * mr, Math.sin(ma) * mr);
                else ctx.lineTo(Math.cos(ma) * mr, Math.sin(ma) * mr);
            }
            ctx.closePath();
            ctx.stroke();
            ctx.restore();
        },
    });

/* organ-wave */
runtime.defineEffectModel('organWave', {
        update: effectFade,
        draw: function (e) {
            ctx.save();
            ctx.translate(e.x, e.y);
            ctx.rotate(e.angle);
            ctx.globalCompositeOperation = 'lighter';
            for (var ow = 0; ow < 3; ow++) {
                var or = (75 + ow * 55) * (1 - e.life * 0.28);
                ctx.strokeStyle = ow === 1 ? '#ffe6ff' : e.color;
                ctx.lineWidth = (9 - ow * 2) * e.life;
                ctx.beginPath();
                ctx.arc(0, 0, or, -0.86, 0.86);
                ctx.stroke();
                for (var og = 0; og < 5; og++) {
                    var oa = -0.7 + og * 0.35;
                    ctx.beginPath();
                    ctx.moveTo(Math.cos(oa) * (or - 10), Math.sin(oa) * (or - 10));
                    ctx.lineTo(Math.cos(oa) * (or + 10), Math.sin(oa) * (or + 10));
                    ctx.stroke();
                }
            }
            ctx.restore();
        },
    });

/* tool-pulse */
runtime.defineEffectModel('toolPulse', {
        update: effectFade,
        draw: function (e) {
            ctx.save();
            ctx.translate(e.x, e.y);
            ctx.rotate(e.angle);
            ctx.lineCap = 'round';
            var reach = e.reach * (0.65 + (1 - e.life) * 0.35),
                half = e.arc * 0.5;
            if (e.mode === 'microwave') {
                ctx.fillStyle = 'rgba(255,189,109,.09)';
                ctx.beginPath();
                ctx.moveTo(12, -12);
                ctx.lineTo(reach, -reach * Math.tan(half));
                ctx.lineTo(reach, reach * Math.tan(half));
                ctx.lineTo(12, 12);
                ctx.closePath();
                ctx.fill();
            }
            for (var t = -2; t <= 2; t++) {
                var a = (t * half) / 2,
                    outer = reach * (0.83 + (t % 2) * 0.05),
                    start = e.mode === 'vacuum' ? outer : 20,
                    end = e.mode === 'vacuum' ? 22 : outer;
                ctx.globalAlpha = e.life * (t === 0 ? 0.74 : 0.36);
                ctx.strokeStyle = t === 0 ? '#fff' : e.color;
                ctx.lineWidth = (e.mode === 'microwave' ? 7 : 4) * e.life;
                ctx.beginPath();
                ctx.moveTo(Math.cos(a) * start, Math.sin(a) * start);
                ctx.quadraticCurveTo(
                    reach * 0.55,
                    Math.sin(a) * reach * 0.18 +
                        (e.mode === 'vacuum'
                            ? Math.sin(visualTick * 0.32 + t) * 8
                            : Math.sin(visualTick * 0.25 + t) * 13),
                    Math.cos(a) * end,
                    Math.sin(a) * end,
                );
                ctx.stroke();
            }
            if (e.mode === 'blower') {
                ctx.globalAlpha = e.life * 0.65;
                ctx.fillStyle = '#c5ed81';
                for (var leaf = 0; leaf < 5; leaf++) {
                    var distance = 45 + (leaf * reach) / 6,
                        side = Math.sin(leaf * 2.3 + visualTick * 0.14) * distance * 0.25;
                    ctx.save();
                    ctx.translate(distance, side);
                    ctx.rotate(leaf * 1.4 + visualTick * 0.15);
                    ctx.beginPath();
                    ctx.ellipse(0, 0, 7, 3, 0, 0, TAU);
                    ctx.fill();
                    ctx.restore();
                }
            }
            ctx.globalAlpha = e.life * 0.65;
            ctx.strokeStyle = e.color;
            ctx.lineWidth = e.mode === 'microwave' ? 9 : 5;
            ctx.beginPath();
            ctx.arc(0, 0, reach, -half, half);
            ctx.stroke();
            ctx.restore();
        },
    });

/* rain-mark */
runtime.defineEffectModel('rainMark', {
        update: function (e, step) {
            e.life -= 0.032 * step;
        },
        draw: function (e) {
            ctx.save();
            ctx.strokeStyle = '#a4e9ff';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.ellipse(e.x, e.y, 16, 6, 0, 0, TAU);
            ctx.stroke();
            var height = Math.max(0, e.life - 0.22) * 105;
            ctx.fillStyle = '#d4f8ff';
            ctx.beginPath();
            ctx.moveTo(e.x, e.y - height - 12);
            ctx.quadraticCurveTo(e.x - 7, e.y - height + 2, e.x, e.y - height + 7);
            ctx.quadraticCurveTo(e.x + 7, e.y - height + 2, e.x, e.y - height - 12);
            ctx.fill();
            ctx.restore();
        },
    });

/* lightning */
runtime.defineEffectModel('lightning', {
        update: function (e, step) {
            e.age = (e.age || 0) + step;
            e.life -= 0.062 * step;
        },
        visible: function (e) {
            if (!e.points) return false;
            for (var lp = 0; lp < e.points.length; lp++)
                if (isWorldVisible(e.points[lp].x, e.points[lp].y, 110)) return true;
            return false;
        },
        draw: function (e) {
            if (!e.points || e.points.length < 2) return;
            var life = clamp(e.life || 1, 0, 1);
            var mainCol = e.color || '#74b9ff';
            var useGlow = runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off';
            ctx.save();
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            if (useGlow && runtime.legendaryArt184 && typeof runtime.legendaryArt184.drawGlowStamp === 'function') {
                for (var gp = 0; gp < e.points.length; gp++) {
                    var pt = e.points[gp];
                    runtime.legendaryArt184.drawGlowStamp(ctx, pt.x, pt.y, (gp === 0 ? 44 : 58) * (0.55 + 0.45 * life), mainCol, 0.38 * life);
                    if (gp > 0) {
                        var prevPt = e.points[gp - 1];
                        runtime.legendaryArt184.drawGlowStamp(ctx, (pt.x + prevPt.x) * 0.5, (pt.y + prevPt.y) * 0.5, 42 * life, mainCol, 0.24 * life);
                    }
                }
            }
            if (useGlow) ctx.globalCompositeOperation = 'lighter';
            var phase = (e.age || 0) * 0.85 + (e.points[0].x * 0.03);
            for (var layer = 0; layer < 4; layer++) {
                ctx.beginPath();
                ctx.strokeStyle = layer === 0 ? mainCol : layer === 1 ? mainCol : layer === 2 ? '#bdf6ff' : '#ffffff';
                ctx.lineWidth = (layer === 0 ? 12.5 : layer === 1 ? 5.6 : layer === 2 ? 2.8 : 1.35) * Math.max(0.32, life);
                ctx.globalAlpha = (layer === 0 ? 0.22 : layer === 1 ? 0.54 : layer === 2 ? 0.88 : 0.98) * life;
                for (var j = 0; j < e.points.length; j++) {
                    var p = e.points[j];
                    if (j === 0) {
                        ctx.moveTo(p.x, p.y);
                    } else {
                        var prev = e.points[j - 1];
                        var dx = p.x - prev.x, dy = p.y - prev.y;
                        var distSeg = Math.hypot(dx, dy) || 1;
                        var nx = -dy / distSeg, ny = dx / distSeg;
                        var jit = Math.min(14, distSeg * 0.18) * (layer === 3 ? 0.55 : 1);
                        var s1 = Math.sin(phase + j * 4.1 + layer * 0.7) * jit;
                        var s2 = Math.cos(phase * 1.3 + j * 7.3 - layer * 0.5) * jit * 0.85;
                        var s3 = Math.sin(phase * 1.7 + j * 11.1 + layer) * jit * 0.7;
                        var m1x = prev.x + dx * 0.25 + nx * s1, m1y = prev.y + dy * 0.25 + ny * s1;
                        var m2x = prev.x + dx * 0.52 + nx * s2, m2y = prev.y + dy * 0.52 + ny * s2;
                        var m3x = prev.x + dx * 0.78 + nx * s3, m3y = prev.y + dy * 0.78 + ny * s3;
                        ctx.lineTo(m1x, m1y);
                        ctx.lineTo(m2x, m2y);
                        ctx.lineTo(m3x, m3y);
                        ctx.lineTo(p.x, p.y);
                        if (layer === 2 && runtimeSettings.graphicsParticles !== 'off' && distSeg > 22) {
                            var fang = Math.atan2(dy, dx) + (j % 2 ? 0.64 : -0.64);
                            var flen = Math.min(28, distSeg * 0.36) * life;
                            ctx.moveTo(m1x, m1y);
                            ctx.lineTo(m1x + Math.cos(fang) * flen * 0.55 + nx * 4, m1y + Math.sin(fang) * flen * 0.55 + ny * 4);
                            ctx.lineTo(m1x + Math.cos(fang) * flen, m1y + Math.sin(fang) * flen);
                            var fang2 = Math.atan2(dy, dx) + (j % 2 ? -0.52 : 0.52);
                            ctx.moveTo(m2x, m2y);
                            ctx.lineTo(m2x + Math.cos(fang2) * flen * 0.72, m2y + Math.sin(fang2) * flen * 0.72);
                            ctx.moveTo(p.x, p.y);
                        }
                    }
                }
                ctx.stroke();
            }
            if (runtimeSettings.graphicsParticles !== 'off') {
                for (var np = 0; np < e.points.length; np++) {
                    var node = e.points[np];
                    var nr = (np === 0 ? 5.5 : 7.5) * life;
                    ctx.globalAlpha = 0.92 * life;
                    ctx.fillStyle = '#ffffff';
                    ctx.beginPath();
                    ctx.arc(node.x, node.y, nr * 0.55, 0, TAU);
                    ctx.fill();
                    ctx.strokeStyle = mainCol;
                    ctx.lineWidth = 1.6 * life;
                    ctx.beginPath();
                    ctx.arc(node.x, node.y, nr * 1.45, 0, TAU);
                    ctx.stroke();
                }
            }
            ctx.restore();
        },
    });

/* wifi-signal-pulse-19 */
runtime.defineEffectModel('wifiSignalPulse19', {
        update: function (e, step) {
            e.age = (e.age || 0) + step;
            e.life -= 0.065 * step;
        },
        visible: function (e) {
            return isWorldVisible(e.x, e.y, 140);
        },
        draw: function (e, g) {
            g = g || ctx;
            var life = clamp(e.life || 1, 0, 1), u = 1 - life;
            var col = e.color || '#61f2ff';
            g.save();
            if (runtimeSettings.graphicsGlow && runtime.legendaryArt184 && typeof runtime.legendaryArt184.drawGlowStamp === 'function') {
                runtime.legendaryArt184.drawGlowStamp(g, e.x, e.y, 52 * life, col, 0.36 * life);
            }
            g.translate(e.x, e.y);
            g.rotate(e.angle || 0);
            if (runtimeSettings.graphicsGlow) g.globalCompositeOperation = 'lighter';
            g.lineCap = 'round';
            for (var band = 0; band < 3; band++) {
                var r = 14 + band * 14 + u * 44;
                var span = 0.62 + band * 0.12;
                g.globalAlpha = life * (0.88 - band * 0.18);
                g.strokeStyle = band === 0 ? '#ffffff' : col;
                g.lineWidth = (3.4 - band * 0.6) * life;
                g.beginPath();
                g.arc(0, 0, r, -span, span);
                g.stroke();
            }
            g.fillStyle = '#ffffff';
            g.globalAlpha = life;
            g.beginPath();
            g.arc(0, 0, 3.8 * life, 0, TAU);
            g.fill();
            g.restore();
        },
    });

/* sky-thunder-bolt-19 */
runtime.defineEffectModel('skyThunderBolt19', {
        update: function (e, step) {
            e.age = (e.age || 0) + step;
            e.life = Math.max(0, 1 - e.age / (e.duration || 26));
        },
        visible: function (e) {
            return isWorldVisible(e.x, e.y, 260);
        },
        draw: function (e, g) {
            g = g || ctx;
            var life = clamp(e.life || 1, 0, 1), u = 1 - life;
            var col = e.color || '#70e6ff';
            var skyY = e.y - (e.height || 520);
            var useGlow = runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off';
            g.save();
            g.lineCap = 'round';
            g.lineJoin = 'round';
            if (useGlow && runtime.legendaryArt184 && typeof runtime.legendaryArt184.drawGlowStamp === 'function') {
                runtime.legendaryArt184.drawGlowStamp(g, e.x, e.y, 135 * (0.45 + 0.55 * life), col, 0.55 * life);
                runtime.legendaryArt184.drawGlowStamp(g, e.x, e.y - 160, 95 * life, '#bfefff', 0.32 * life);
                runtime.legendaryArt184.drawGlowStamp(g, e.x, e.y - 340, 85 * life, col, 0.25 * life);
            }
            if (useGlow) g.globalCompositeOperation = 'lighter';
            /* Ground shockwave crater & sky cloud aperture */
            var craterR = (e.radius || 76) * (0.32 + 0.78 * Math.sqrt(u));
            g.globalAlpha = 0.78 * life;
            g.strokeStyle = col;
            g.lineWidth = 4.5 * life;
            g.beginPath();
            g.ellipse(e.x, e.y, craterR, craterR * 0.48, 0, 0, TAU);
            g.stroke();
            g.strokeStyle = '#ffffff';
            g.lineWidth = 2 * life;
            g.beginPath();
            g.ellipse(e.x, e.y, craterR * 0.64, craterR * 0.3, 0, 0, TAU);
            g.stroke();
            /* Main jagged sky-to-ground bolt */
            var segs = 10, seedBase = (e.seed || (e.x * 0.13 + e.y * 0.07)) + (e.age || 0) * 0.65;
            for (var layer = 0; layer < 3; layer++) {
                g.beginPath();
                g.strokeStyle = layer === 0 ? col : layer === 1 ? '#b8f4ff' : '#ffffff';
                g.lineWidth = (layer === 0 ? 16 : layer === 1 ? 7.5 : 3.2) * Math.max(0.25, life);
                g.globalAlpha = (layer === 0 ? 0.28 : layer === 1 ? 0.76 : 0.98) * life;
                g.moveTo(e.x + Math.sin(seedBase) * 14, skyY);
                for (var s = 1; s < segs; s++) {
                    var t = s / segs;
                    var py = skyY + (e.y - skyY) * t;
                    var sway = Math.sin(seedBase * 1.3 + s * 3.7) * (1 - t * 0.4) * 26;
                    var px = e.x + sway;
                    g.lineTo(px, py);
                    if (layer === 1 && runtimeSettings.graphicsParticles !== 'off' && s % 2 === 1) {
                        var dir = (s % 4 === 1) ? 1 : -1;
                        var bLen = 36 + (s * 7) % 28;
                        g.moveTo(px, py);
                        g.lineTo(px + dir * bLen * 0.6, py + bLen * 0.45);
                        g.lineTo(px + dir * bLen, py + bLen * 0.95);
                        g.moveTo(px, py);
                    }
                }
                g.lineTo(e.x, e.y);
                g.stroke();
            }
            /* Ground radial lightning tendrils */
            if (runtimeSettings.graphicsParticles !== 'off') {
                g.strokeStyle = '#e6fbff';
                g.lineWidth = 2.2 * life;
                g.globalAlpha = 0.9 * life;
                for (var k = 0; k < 6; k++) {
                    var ang = (k * TAU) / 6 + (e.seed || 0);
                    var r0 = 8 + u * 16, r1 = craterR * (0.75 + (k % 2) * 0.25);
                    g.beginPath();
                    g.moveTo(e.x + Math.cos(ang) * r0, e.y + Math.sin(ang) * r0 * 0.55);
                    g.lineTo(e.x + Math.cos(ang + 0.14) * ((r0 + r1) * 0.5), e.y + Math.sin(ang + 0.14) * ((r0 + r1) * 0.5) * 0.55);
                    g.lineTo(e.x + Math.cos(ang) * r1, e.y + Math.sin(ang) * r1 * 0.55);
                    g.stroke();
                }
            }
            g.restore();
        },
    });
});

DKBoot.add(29, "explosion", function () {
runtime.defineEffectAction('explosion', {
        run: function (o) {
            addRing(o.x, o.y, o.color, o.radius, 6);
            addParticles(o.x, o.y, o.color, 13, 5);
            screenShake = Math.max(screenShake, 5);
            if (o.friendly) {
                enemies.forEach(function (e) {
                    var d = Math.hypot(e.x - o.x, e.y - o.y);
                    if (!e.dead && d < o.radius + e.radius)
                        damageEnemy(e, o.damage * (1 - d / (o.radius * 2.1)), {
                            status: o.status,
                            knockback: 3,
                            angle: Math.atan2(e.y - o.y, e.x - o.x),
                            direct: true,
                            chrono: o.chrono,
                        });
                });
                if (o.chrono) spawnField(o.x, o.y, o.radius, 'chrono', 250);
            } else {
                forEachLivingPlayer(function (p) {
                    if (Math.hypot(p.x - o.x, p.y - o.y) < o.radius + p.radius) p.hit(o.damage, 'blast');
                });
            }
        },
    });
});

DKBoot.add(47, "damage-number", function () {
runtime.defineEffectModel('damageNumber', {
        update: function (effect, step) {
            effect.age += step;
            effect.life = 1 - effect.age / effect.duration;
            effect.x = effect.originX + effect.drift * effect.age;
            effect.y =
                effect.originY - effect.age * 0.30 - 2.5 * (1 - Math.exp(-effect.age * 0.24));
        },
        draw: function (effect) {
            var age = effect.age,
                scale = 1;
            if (age < 5) scale = 0.58 + 0.67 * (1 - Math.pow(1 - age / 5, 3));
            else if (age < 12) {
                var settle = (age - 5) / 7;
                scale = 1.25 - 0.25 * settle * settle * (3 - 2 * settle);
            }
            ctx.save();
            ctx.translate(effect.x, effect.y);
            ctx.scale(scale, scale);
            ctx.globalAlpha = clamp(effect.life / 0.32, 0, 1);
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.font = effect.fontSize + 'px "Press Start 2P", monospace';
            ctx.lineWidth = effect.critical ? 3.5 : 3;
            ctx.lineJoin = 'round';
            ctx.strokeStyle = '#21190f';
            ctx.strokeText(effect.text, 0, 0);
            ctx.fillStyle = effect.color;
            ctx.fillText(effect.text, 0, 0);
            if (effect.critical) {
                ctx.font = '5px "Press Start 2P", monospace';
                ctx.lineWidth = 2.5;
                ctx.strokeText('CRIT', 0, -11);
                ctx.fillText('CRIT', 0, -11);
            }
            ctx.restore();
        },
    });

/* ballistic-impact */
runtime.defineEffectModel('ballisticImpact', {
        update: function (effect, step) {
            effect.age += step;
            effect.life = 1 - effect.age / 9;
        },
        draw: function (effect) {
            ctx.save();
            ctx.translate(effect.x, effect.y);
            ctx.globalCompositeOperation = 'lighter';
            ctx.lineWidth = 1.1;
            ctx.strokeStyle = effect.metal ? '#ffdb70' : '#e9dfbd';
            for (var i = 0; i < effect.sparks.length; i++) {
                var spark = effect.sparks[i],
                    travel = effect.age + 1,
                    tail = Math.max(0, travel - 1.7);
                ctx.beginPath();
                ctx.moveTo(spark.x * tail, spark.y * tail);
                ctx.lineTo(spark.x * travel, spark.y * travel + effect.age * effect.age * 0.012);
                ctx.stroke();
            }
            if (effect.age < 3) {
                ctx.globalAlpha *= Math.max(0, 1 - effect.age / 3);
                ctx.fillStyle = '#fff8d4';
                ctx.beginPath();
                ctx.ellipse(0, 0, effect.critical ? 4 : 2.8, 2, effect.angle, 0, TAU);
                ctx.fill();
            }
            ctx.restore();
        },
    });

/* combat-feedback-3: ballistic flinch folded into Enemy.prototype.updateStatus and Enemy.prototype.draw */
});

DKBoot.add(59, "arsenal-cloud-puff", function () {
runtime.defineEffectModel('arsenalCloudPuff', {
        update: function (e, step) {
            e.life -= step / 31;
        },
        draw: function (e, g) {
            g.save();
            g.translate(e.x, e.y);
            var t = 1 - e.life;
            g.globalAlpha = e.life * 0.65;
            g.fillStyle = e.color;
            for (var i = 0; i < 8; i++) {
                var a = (i * TAU) / 8,
                    r = 8 + t * 43;
                g.beginPath();
                g.arc(Math.cos(a) * r, Math.sin(a) * r * 0.7, 5 + e.life * 9, 0, TAU);
                g.fill();
            }
            g.restore();
        },
    });

/* arsenal-cloud-dash-burst */
runtime.defineEffectModel('arsenalCloudDashBurst', {
        update: function (e, step) {
            e.life -= step / 26;
        },
        draw: function (e, g) {
            g.save();
            g.translate(e.x, e.y);
            g.rotate(e.angle || 0);
            var t = 1 - e.life,
                spread = 1 + t * 0.95,
                fade = Math.pow(Math.max(0, e.life), 0.65);
            g.scale(spread, spread);
            g.globalAlpha = fade * 0.75;
            g.fillStyle = '#a6d8ed';
            g.beginPath();
            g.ellipse(-4, 5, 28, 12, 0, 0, TAU);
            g.fill();
            g.fillStyle = '#effaff';
            var lobes = [
                [-21, 2, 9],
                [-11, -3, 12],
                [0, -7, 14],
                [12, -2, 11],
                [21, 4, 8],
            ];
            for (var i = 0; i < lobes.length; i++) {
                var l = lobes[i];
                g.beginPath();
                g.arc(l[0], l[1] - t * (i % 2 ? 4 : 2), l[2], 0, TAU);
                g.fill();
            }
            g.strokeStyle = '#fff';
            g.lineWidth = 2;
            g.globalAlpha = fade * 0.65;
            for (var i = 0; i < 3; i++) {
                var wy = 16 + i * 5;
                g.beginPath();
                g.moveTo(-25, wy);
                g.quadraticCurveTo(-9, wy + 5, 7 + i * 6, wy);
                g.stroke();
            }
            g.globalAlpha = fade * 0.9;
            for (var i = 0; i < 5; i++) {
                var a = (i * TAU) / 5,
                    r = 29 + t * 12;
                drawAccessoryStar(g, Math.cos(a) * r, Math.sin(a) * r * 0.6, 1.8, '#fff');
            }
            g.restore();
        },
    });
});

DKBoot.add(61, "arsenal-veil-star", function () {
runtime.defineEffectModel('arsenalVeilStar', {
        update: function (e, step) {
            e.life -= step / 43;
            e.age = (e.age || 0) + step;
            if (!e.struck && e.age >= 23) {
                e.struck = true;
                explode(e.x, e.y, 49, 7 * e.damageScale, true, '#cfc2ff', '', false);
                addRing(e.x, e.y, '#f0e6ff', 65, 3);
            }
        },
        draw: function (e, g) {
            g.save();
            var y = e.y - Math.max(0, 23 - (e.age || 0)) * 12;
            g.globalAlpha = Math.min(1, e.life * 2);
            g.strokeStyle = '#b6b1ff';
            g.lineWidth = 4;
            g.beginPath();
            g.moveTo(e.x - 21, y - 67);
            g.lineTo(e.x, y);
            g.stroke();
            drawAccessoryStar(g, e.x, y, 13, '#fff4cb');
            g.globalAlpha = 0.35;
            g.strokeStyle = '#e6d7ff';
            g.lineWidth = 2;
            g.beginPath();
            g.ellipse(e.x, e.y, 44, 20, 0, 0, TAU);
            g.stroke();
            g.restore();
        },
    });
});

DKBoot.add(66, "arsenal-gate", function () {
runtime.defineEffectModel('arsenalGate', {
        create: function (e) {
            e.life = 1;
            e.maxRadius = e.radius || 25;
            return e;
        },
        update: function (e, s) {
            e.life -= 0.058 * s;
        },
        draw: function (e, g) {
            g.save();
            g.translate(e.x, e.y);
            g.rotate(e.angle || 0);
            g.globalAlpha = e.life * 0.72;
            g.strokeStyle = e.color;
            g.lineWidth = 2;
            g.beginPath();
            g.ellipse(0, 0, 6 + 10 * (1 - e.life), e.radius * (1.5 - e.life * 0.5), 0, 0, TAU);
            g.stroke();
            g.strokeStyle = '#fff';
            g.globalAlpha *= 0.6;
            g.beginPath();
            g.ellipse(0, 0, 3 + 5 * (1 - e.life), e.radius * 0.62, 0, 0, TAU);
            g.stroke();
            g.restore();
        },
    });

/* arsenal-landing */
runtime.defineEffectModel('arsenalLanding', {
        create: function (e) {
            e.life = 1;
            return e;
        },
        update: function (e, s) {
            e.life -= 0.04 * s;
        },
        draw: function (e, g) {
            g.save();
            g.translate(e.x, e.y);
            g.globalAlpha = e.life * 0.58;
            g.strokeStyle = e.color;
            g.lineWidth = 2;
            g.beginPath();
            g.ellipse(0, 0, 22 + 12 * (1 - e.life), 12 + 7 * (1 - e.life), 0, 0, TAU);
            g.stroke();
            g.beginPath();
            g.moveTo(-9, 0);
            g.lineTo(9, 0);
            g.moveTo(0, -7);
            g.lineTo(0, 7);
            g.stroke();
            g.restore();
        },
    });
});

DKBoot.add(73, "arsenal-reforge-impact", function () {
runtime.defineEffectModel('arsenalReforgeImpact', {
        create: function (e) {
            e.life = 1;
            e.age = 0;
            e.maxRadius = e.radius;
            return e;
        },
        update: function (e, s) {
            e.age += s;
            e.life = Math.max(0, 1 - e.age / 24);
        },
        draw: function (e, g) {
            var t = e.age / 24,
                r = e.radius * (0.15 + 0.85 * Math.sqrt(t));
            g.save();
            g.translate(e.x, e.y);
            g.shadowBlur = 0;
            g.strokeStyle = e.color;
            g.globalAlpha = e.life * 0.65;
            g.lineWidth = 2.5 * (1 - t) + 0.6;
            if (e.style === 'water') {
                for (var w = 0; w < 3; w++) {
                    g.beginPath();
                    g.ellipse(0, 0, r * (0.6 + w * 0.18), r * (0.26 + w * 0.1), 0, 0, TAU);
                    g.stroke();
                }
                for (var wd = 0; wd < 6; wd++) {
                    var wa = (wd * TAU) / 6;
                    g.fillStyle = e.color;
                    g.beginPath();
                    g.ellipse(Math.cos(wa) * r, Math.sin(wa) * r, 1.5, 3, wa, 0, TAU);
                    g.fill();
                }
            } else if (e.style === 'oath') {
                g.rotate(t * 0.4);
                g.strokeRect(-r * 0.5, -r * 0.5, r, r);
                g.rotate(Math.PI / 4);
                g.strokeRect(-r * 0.4, -r * 0.4, r * 0.8, r * 0.8);
                g.beginPath();
                g.moveTo(-r * 0.3, 0);
                g.lineTo(r * 0.3, 0);
                g.moveTo(0, -r * 0.3);
                g.lineTo(0, r * 0.3);
                g.stroke();
            } else {
                var count = e.style === 'glass' ? 8 : 6;
                for (var k = 0; k < count; k++) {
                    var a = (k * TAU) / count + 0.17;
                    g.save();
                    g.rotate(a);
                    g.fillStyle = e.style === 'glass' ? ['#a2e8ff', '#e7a1e8', '#ffe3a2'][k % 3] : e.color;
                    g.beginPath();
                    g.moveTo(r * 0.5, -2);
                    g.lineTo(r + 4, 0);
                    g.lineTo(r * 0.5, 2);
                    g.fill();
                    g.restore();
                }
                g.beginPath();
                g.arc(0, 0, r * 0.7, 0, TAU);
                g.stroke();
            }
            if (e.age < 6) {
                g.globalAlpha = (1 - e.age / 6) * 0.85;
                g.fillStyle = '#fff8e8';
                g.beginPath();
                g.arc(0, 0, 6 * (1 - e.age / 8), 0, TAU);
                g.fill();
            }
            g.restore();
        },
    });

/* arsenal-life-ribbon */
runtime.defineEffectModel('arsenalLifeRibbon', {
        create: function (e) {
            e.age = 0;
            e.life = 1;
            e.maxRadius = 300;
            return e;
        },
        update: function (e, s) {
            e.age += s;
            e.life = 1 - e.age / 20;
        },
        draw: function (e, g) {
            var target = player;
            if (!target) return;
            var t = clamp(e.age / 20, 0, 1),
                dx = target.x - e.x,
                dy = target.y - e.y,
                n = Math.hypot(dx, dy) || 1,
                nx = -dy / n,
                ny = dx / n;
            g.save();
            g.lineCap = 'round';
            g.shadowBlur = 0;
            g.strokeStyle = e.color;
            g.lineWidth = 2;
            g.globalAlpha = e.life * 0.6;
            g.beginPath();
            g.moveTo(e.x, e.y);
            g.quadraticCurveTo(e.x + dx * 0.5 + nx * 22, e.y + dy * 0.5 + ny * 22, target.x, target.y);
            g.stroke();
            var bx = e.x + dx * t + nx * Math.sin(t * Math.PI) * 22,
                by = e.y + dy * t + ny * Math.sin(t * Math.PI) * 22;
            g.fillStyle = '#ffe0e7';
            g.beginPath();
            g.arc(bx, by, 2.5, 0, TAU);
            g.fill();
            g.restore();
        },
    });

/* arsenal-prism-burst */
runtime.defineEffectModel('arsenalPrismBurst', {
        create: function (e) {
            e.life = 1;
            e.age = 0;
            e.maxRadius = e.radius + 35;
            return e;
        },
        update: function (e, s) {
            e.age += s;
            e.life = 1 - e.age / 36;
        },
        draw: function (e, g) {
            var t = clamp(e.age / 36, 0, 1),
                grow = 1 - Math.pow(1 - t, 3),
                r = e.radius * grow;
            g.save();
            g.translate(e.x, e.y);
            g.shadowBlur = 0;
            g.globalCompositeOperation = 'lighter';
            for (var ring = 0; ring < 3; ring++) {
                g.lineWidth = ring === 0 ? 3.4 : 1.7;
                g.globalAlpha = (1 - t) * (0.7 - ring * 0.14);
                for (var h = 0; h < 6; h++) {
                    g.strokeStyle = 'hsl(' + (h * 60 + ring * 17) + ',95%,75%)';
                    g.beginPath();
                    g.arc(
                        0,
                        0,
                        Math.max(1, r * (0.64 + ring * 0.15)),
                        (h * TAU) / 6 + 0.06,
                        (h * TAU) / 6 + 0.88,
                    );
                    g.stroke();
                }
            }
            for (var wedge = 0; wedge < 6; wedge++) {
                var a = (wedge * TAU) / 6 + 0.16,
                    wr = r * (0.75 + 0.2 * Math.sin(wedge * 2.7)),
                    base = r * 0.18;
                g.save();
                g.rotate(a);
                g.globalAlpha = (1 - t) * 0.42;
                g.fillStyle = 'hsl(' + (wedge * 60 + 12) + ',100%,72%)';
                g.beginPath();
                g.moveTo(base, -r * 0.08);
                g.quadraticCurveTo(wr * 0.66, -r * 0.14, wr, 0);
                g.quadraticCurveTo(wr * 0.66, r * 0.1, base, r * 0.05);
                g.closePath();
                g.fill();
                g.restore();
            }
            for (var f = 0; f < 12; f++) {
                var fa = (f * TAU) / 12 + 0.15,
                    fr = r * (0.8 + (f % 3) * 0.13),
                    sz = (6 + (f % 3) * 2) * (1 - t);
                g.save();
                g.translate(Math.cos(fa) * fr, Math.sin(fa) * fr + 24 * t * t);
                g.rotate(fa + t * (f % 2 ? 2 : -2));
                g.globalAlpha = (1 - t) * 0.9;
                g.fillStyle = 'hsl(' + f * 30 + ',95%,80%)';
                g.beginPath();
                g.moveTo(-sz, 0);
                g.lineTo(0, -sz * 0.5);
                g.lineTo(sz, 0);
                g.lineTo(0, sz * 0.5);
                g.closePath();
                g.fill();
                g.restore();
            }
            if (e.age < 8) {
                g.globalAlpha = 1 - e.age / 8;
                g.fillStyle = '#fff';
                g.beginPath();
                g.arc(0, 0, 9 * (1 - e.age / 12), 0, TAU);
                g.fill();
            }
            g.restore();
        },
    });
});

DKBoot.add(79, "summon-burst", function () {
runtime.defineEffectModel('summonBurst', {
        update: function (e, step) {
            e.life -= 0.055 * step;
        },
        draw: function (e, g) {
            g.save();
            g.translate(e.x, e.y);
            g.globalCompositeOperation = 'lighter';
            g.strokeStyle = e.color;
            g.lineWidth = 4 * e.life;
            for (var i = 0; i < 10; i++) {
                g.rotate(TAU / 10);
                g.beginPath();
                g.moveTo((1 - e.life) * e.radius * 0.3, 0);
                g.lineTo((1 - e.life) * e.radius + 9, -4);
                g.stroke();
            }
            g.restore();
        },
    });

/* briar-seed */
runtime.defineEffectModel('briarSeed', {
        update: function (e, step) {
            e.life -= 0.055 * step;
        },
        draw: function (e, g) {
            g.save();
            g.translate(e.x, e.y);
            g.rotate((1 - e.life) * 0.35);
            g.strokeStyle = e.color;
            g.lineWidth = 1.5;
            for (var k = 0; k < 5; k++) {
                g.rotate(TAU / 5);
                g.beginPath();
                g.moveTo(e.radius * 0.7, 0);
                g.quadraticCurveTo(e.radius + 8, -7, e.radius + 12, 0);
                g.stroke();
            }
            g.restore();
        },
    });

/* briar-bloom */
runtime.defineEffectModel('briarBloom', {
        update: function (e, step) {
            e.life -= 0.042 * step;
        },
        draw: function (e, g) {
            var open = 1 - e.life,
                petalRadius = 8 + open * 25;
            g.save();
            g.translate(e.x, e.y);
            g.rotate(open * 0.5);
            g.globalCompositeOperation = 'lighter';
            g.strokeStyle = '#aad67b';
            g.lineWidth = 1.5;
            g.globalAlpha *= 0.48;
            g.beginPath();
            g.arc(0, 0, e.radius * (0.35 + open * 0.65), 0, TAU);
            g.stroke();
            g.globalAlpha = Math.max(0, e.life) * 0.7;
            for (var k = 0; k < 5; k++) {
                g.rotate(TAU / 5);
                g.fillStyle = k % 2 ? 'rgba(236,201,215,.22)' : 'rgba(169,222,136,.23)';
                g.strokeStyle = k % 2 ? '#f7d6e4' : '#d9f2ba';
                g.beginPath();
                g.moveTo(4, 0);
                g.bezierCurveTo(
                    petalRadius * 0.45,
                    -petalRadius * 0.65,
                    petalRadius,
                    -petalRadius * 0.35,
                    petalRadius,
                    0,
                );
                g.bezierCurveTo(
                    petalRadius,
                    petalRadius * 0.35,
                    petalRadius * 0.45,
                    petalRadius * 0.65,
                    4,
                    0,
                );
                g.fill();
                g.stroke();
                g.strokeStyle = '#c3e899';
                g.beginPath();
                g.moveTo(petalRadius * 0.7, 0);
                g.bezierCurveTo(petalRadius + 7, -3, petalRadius + 9, -15, petalRadius + 15, -12);
                g.stroke();
            }
            g.globalAlpha = e.life;
            g.fillStyle = '#fff5d8';
            g.beginPath();
            g.arc(0, 0, 2 + e.life * 3, 0, TAU);
            g.fill();
            g.restore();
        },
    });

/* ossuary-sweep */
runtime.defineEffectModel('ossuarySweep', {
        update: function (e, step) {
            e.life -= 0.08 * step;
        },
        draw: function (e, g) {
            g.save();
            g.translate(e.x, e.y);
            g.rotate(e.angle);
            g.lineCap = 'round';
            g.strokeStyle = '#a783d7';
            g.lineWidth = 8 * e.life;
            g.globalAlpha *= 0.23;
            g.beginPath();
            g.arc(0, 0, e.radius, -0.9, 0.9);
            g.stroke();
            g.globalAlpha = e.life;
            g.strokeStyle = '#f5e6cc';
            g.lineWidth = 2;
            g.beginPath();
            g.arc(0, 0, e.radius, -0.85, 0.85);
            g.stroke();
            for (var k = -2; k <= 2; k++) {
                var a = k * 0.31,
                    r = e.radius + 3;
                g.save();
                g.translate(Math.cos(a) * r, Math.sin(a) * r);
                g.rotate(a);
                g.fillStyle = '#e5d4bc';
                g.beginPath();
                g.moveTo(-3, -5);
                g.lineTo(7, 0);
                g.lineTo(-3, 5);
                g.closePath();
                g.fill();
                g.restore();
            }
            g.restore();
        },
    });

/* minion-cut */
runtime.defineEffectModel('minionCut', {
        update: function (e, step) {
            e.life -= 0.13 * step;
        },
        draw: function (e, g) {
            g.save();
            g.translate(e.x, e.y);
            g.rotate(e.angle);
            g.strokeStyle = e.color;
            g.lineWidth = 2.5 * e.life;
            g.beginPath();
            g.moveTo(-20, -10);
            g.quadraticCurveTo(0, 3, 23, 10);
            g.stroke();
            g.strokeStyle = '#fff8e3';
            g.lineWidth = e.life;
            g.beginPath();
            g.moveTo(-12, -9);
            g.lineTo(17, 6);
            g.stroke();
            g.restore();
        },
    });
});

DKBoot.add(89, "sisu-brass", function () {
runtime.defineEffectModel('sisuBrass', {
        update: function (e, step) {
            e.age += step;
            e.life = Math.max(0, 1 - e.age / 150);
            if (e.age < 24) {
                e.x += e.vx * step; e.y += e.vy * step;
                e.vx *= Math.pow(0.90, step); e.vy *= Math.pow(0.90, step);
                e.height = Math.max(0, e.height + e.lift * step); e.lift -= 0.25 * step;
                if (e.height === 0 && e.lift < 0) e.lift = -e.lift * 0.28;
                e.angle += e.spin * step;
            }
        },
        draw: function (e, g) {
            g.save(); g.shadowBlur = 0;
            g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(e.x - 2, e.y + 1, e.long ? 5 : 3, 1.4);
            g.translate(e.x, e.y - e.height); g.rotate(e.angle);
            g.fillStyle = '#ac813f'; g.fillRect(-2.6, -1, e.long ? 5.2 : 3.6, 1.7);
            g.fillStyle = '#e7c875'; g.fillRect(-2.6, -1, e.long ? 4.4 : 2.9, 0.7);
            g.fillStyle = '#765e35'; g.fillRect(-2.6, -1.2, 0.8, 2.1); g.restore();
        },
    });

/* sisu-muzzle */
runtime.defineEffectModel('sisuMuzzle', {
        update: function (e, step) { e.age += step; e.life = Math.max(0, 1 - e.age / 3.6); },
        draw: function (e, g) {
            g.save(); g.translate(e.x, e.y); g.rotate(e.angle); g.shadowBlur = 0;
            g.fillStyle = '#ffd65a'; g.beginPath(); g.moveTo(-1, -2);
            g.lineTo(9 * e.life + 2, -3); g.lineTo(6, 0); g.lineTo(12 * e.life + 2, 2);
            g.lineTo(-1, 2); g.closePath(); g.fill();
            g.fillStyle = '#fff3b3'; g.fillRect(0, -1, 6 * e.life + 1, 2); g.restore();
        },
    });
});

DKBoot.add(101, "wayfarer-intent", function () {
runtime.defineEffectModel('wayfarerIntent', {
    update: function (f) {
        var e = f.owner;
        if (!e || e.dead || e.state !== 'wind172') {
            f.life = 0;
            return;
        }
        f.x = e.x;
        f.y = e.y;
        f.angle = e.aim;
        f.progress = clamp(1 - e.stateTimer / e.windDuration172, 0, 1);
    },
    visible: function (f) {
        if (f.targetRadius) return isWorldVisible(f.targetX, f.targetY, f.targetRadius + 22);
        if (isWorldVisible(f.x, f.y, 52)) return true;
        for (var i = 0; i < f.lanes.length; i++) {
            var a = f.angle + f.lanes[i];
            if (
                lineIntersectsView(
                    f.x,
                    f.y,
                    f.x + Math.cos(a) * f.length,
                    f.y + Math.sin(a) * f.length,
                )
            )
                return true;
        }
        return false;
    },
    draw: function (f) {
        var p = f.progress || 0,
            t = visualTick;
        ctx.save();
        ctx.lineCap = 'round';
        if (f.targetRadius) {
            ctx.translate(f.targetX, f.targetY);
            ctx.strokeStyle = f.color;
            ctx.fillStyle = f.color;
            ctx.globalAlpha = 0.08 + p * 0.08;
            ctx.beginPath();
            ctx.arc(0, 0, f.targetRadius, 0, TAU);
            ctx.fill();
            ctx.globalAlpha = 0.55 + p * 0.35;
            ctx.lineWidth = 2;
            ctx.setLineDash([6, 6]);
            ctx.beginPath();
            ctx.arc(0, 0, f.targetRadius + 3, t * 0.012, t * 0.012 + TAU);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.strokeStyle = '#fff2e7';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(0, 0, f.targetRadius - 6, -Math.PI / 2, -Math.PI / 2 + p * TAU);
            ctx.stroke();
            for (var petal = 0; petal < 4; petal++) {
                var pa = (petal * TAU) / 4 + t * 0.015;
                ctx.beginPath();
                ctx.moveTo(Math.cos(pa) * 10, Math.sin(pa) * 10);
                ctx.lineTo(Math.cos(pa) * 20, Math.sin(pa) * 20);
                ctx.stroke();
            }
        } else {
            for (var lane = 0; lane < f.lanes.length; lane++) {
                ctx.save();
                ctx.translate(f.x, f.y);
                ctx.rotate(f.angle + f.lanes[lane]);
                ctx.fillStyle = f.color;
                ctx.globalAlpha = 0.035 + p * 0.055;
                ctx.fillRect(19, -f.width, f.length - 19, f.width * 2);
                ctx.globalAlpha = 0.38 + p * 0.45;
                ctx.strokeStyle = f.color;
                ctx.lineWidth = 1.5;
                ctx.setLineDash([8, 8]);
                ctx.lineDashOffset = -t * 0.7;
                ctx.beginPath();
                ctx.moveTo(20, -f.width);
                ctx.lineTo(f.length, -f.width);
                ctx.moveTo(20, f.width);
                ctx.lineTo(f.length, f.width);
                ctx.stroke();
                ctx.setLineDash([]);
                ctx.strokeStyle = '#eefaff';
                for (var arrow = 0; arrow < 3; arrow++) {
                    var ax = 45 + (arrow * (f.length - 70)) / 3 + p * 15;
                    ctx.beginPath();
                    ctx.moveTo(ax - 6, -5);
                    ctx.lineTo(ax, 0);
                    ctx.lineTo(ax - 6, 5);
                    ctx.stroke();
                }
                ctx.restore();
            }
        }
        ctx.restore();
        if (f.blinkX != null) {
            ctx.save();
            ctx.strokeStyle = f.color;
            ctx.globalAlpha = 0.28 + p * 0.24;
            ctx.lineWidth = 1.5;
            ctx.setLineDash([4, 4]);
            ctx.beginPath();
            ctx.ellipse(f.blinkX, f.blinkY + 10, 19, 9, 0, 0, TAU);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.restore();
        }
    },
});

/* wayfarer-afterimage */
runtime.defineEffectModel('wayfarerAfterimage', {
    update: function (f, step) {
        f.life -= step / 25;
    },
    draw: function (f) {
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.angle || 0);
        ctx.strokeStyle = f.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-16, 13);
        ctx.lineTo(0, -21);
        ctx.lineTo(16, 13);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, 8, 0, TAU);
        ctx.stroke();
        ctx.restore();
    },
});
});

DKBoot.add(111, "nf172bloom", function () {
runtime.defineEffectModel('nf172Bloom', {
    create: function (e) {
        e.age = 0;
        e.duration = e.duration || 27;
        e.life = 1;
        return e;
    },
    update: function (e, step) {
        e.age += step;
        e.life = Math.max(0, 1 - e.age / e.duration);
    },
    visible: function (e) {
        return isWorldVisible(e.x, e.y, (e.radius || 60) + 18);
    },
    draw: function (e, g) {
        var t = 1 - e.life,
            fade = e.life,
            radius = (e.radius || 50) * Math.sin(Math.min(1, t * 1.4) * Math.PI * 0.5);
        g.save();
        g.translate(e.x, e.y);
        g.rotate(e.angle || 0);
        g.shadowBlur = runtimeSettings.graphicsGlow ? (3) : 0;
        g.shadowColor = e.color;
        g.lineCap = 'round';
        g.globalAlpha = fade * 0.13;
        g.fillStyle = e.color;
        g.beginPath();
        g.arc(0, 0, radius * 0.65, 0, TAU);
        g.fill();
        if (e.kind === 'muzzle') {
            g.globalAlpha = fade;
            g.fillStyle = '#fff3cf';
            g.beginPath();
            g.moveTo(-4, -3);
            g.lineTo(radius, 0);
            g.lineTo(-4, 3);
            g.lineTo(4, 0);
            g.closePath();
            g.fill();
        } else if (e.kind === 'crystal') {
            for (var i = 0; i < 8; i++) {
                var angle = (i * TAU) / 8 + t * 0.2;
                g.save();
                g.rotate(angle);
                g.translate(radius * 0.65, 0);
                g.rotate(0.32 + t);
                g.globalAlpha = fade * 0.85;
                arsenalPolygon(
                    g,
                    [
                        [9, 0],
                        [0, -3],
                        [-8, 0],
                        [0, 3],
                    ],
                    i % 2 ? '#f7e3ff' : e.color,
                    '#d4b9f0',
                );
                g.restore();
            }
            g.globalAlpha = fade * 0.65;
            g.strokeStyle = '#e9cdfd';
            g.lineWidth = 2.7;
            g.beginPath();
            g.arc(0, 0, radius, 0, TAU);
            g.stroke();
        } else if (e.kind === 'geometry') {
            g.rotate(t * 0.52);
            g.globalAlpha = fade * 0.7;
            g.strokeStyle = e.color;
            g.lineWidth = 1.6;
            g.strokeRect(-radius * 0.5, -radius * 0.5, radius, radius);
            g.rotate(Math.PI / 4);
            g.globalAlpha = fade * 0.4;
            g.strokeRect(-radius * 0.42, -radius * 0.42, radius * 0.84, radius * 0.84);
        } else if (e.kind === 'wind') {
            g.strokeStyle = '#edfaff';
            g.lineWidth = 2;
            for (var k = 0; k < 3; k++) {
                g.globalAlpha = fade * (0.68 - k * 0.13);
                g.beginPath();
                g.arc(0, 0, radius * (0.58 + k * 0.2), t * 1.7 + k * 2.1, t * 1.7 + k * 2.1 + 2.4);
                g.stroke();
            }
        } else if (e.kind === 'bubble') {
            g.globalAlpha = fade * 0.65;
            g.strokeStyle = e.color;
            g.lineWidth = 1.6;
            for (var b = 0; b < 3; b++) {
                var ba = (b * TAU) / 3 + 0.3;
                g.beginPath();
                g.arc(
                    Math.cos(ba) * radius * 0.48,
                    Math.sin(ba) * radius * 0.48,
                    radius * 0.28,
                    0,
                    TAU,
                );
                g.stroke();
            }
        } else if (e.kind === 'leaf') {
            for (var l = 0; l < 5; l++) {
                var la = (l * TAU) / 5 + t * 0.4;
                g.save();
                g.rotate(la);
                g.translate(radius * 0.64, 0);
                g.globalAlpha = fade * 0.8;
                g.fillStyle = l % 2 ? '#f5f8c7' : e.color;
                g.beginPath();
                g.ellipse(0, 0, 3 + fade * 3, 1.6, 0.2, 0, TAU);
                g.fill();
                g.restore();
            }
        } else if (e.kind === 'sun') {
            g.globalAlpha = fade * 0.75;
            g.strokeStyle = '#ffdf9f';
            g.lineWidth = 1.8;
            for (var s = 0; s < 8; s++) {
                var sa = (s * TAU) / 8 + t * 0.3;
                g.beginPath();
                g.moveTo(Math.cos(sa) * radius * 0.35, Math.sin(sa) * radius * 0.35);
                g.lineTo(Math.cos(sa) * radius, Math.sin(sa) * radius);
                g.stroke();
            }
            g.beginPath();
            g.arc(0, 0, radius * 0.75, 0, TAU);
            g.stroke();
        } else {
            g.globalAlpha = fade * 0.8;
            g.strokeStyle = e.color;
            g.lineWidth = e.kind === 'thread' ? 1.2 : 2.2;
            g.beginPath();
            g.arc(0, 0, radius, 0, TAU);
            g.stroke();
            g.globalAlpha = fade * 0.55;
            g.strokeStyle = '#fff4df';
            for (var j = 0; j < 6; j++) {
                var a = (j * TAU) / 6;
                g.beginPath();
                g.moveTo(Math.cos(a) * radius * 0.68, Math.sin(a) * radius * 0.68);
                g.lineTo(Math.cos(a) * (radius + 8 * fade), Math.sin(a) * (radius + 8 * fade));
                g.stroke();
            }
        }
        g.restore();
    },
});

/* nf172cage */
runtime.defineEffectModel('nf172Cage', {
    create: function (e) {
        e.age = 0;
        e.life = 1;
        return e;
    },
    update: function (e, step) {
        var target = nf172Target(e.targetId);
        e.age += step;
        e.life = Math.max(0, 1 - e.age / e.duration);
        if (target) {
            e.x = target.x;
            e.y = target.y;
        } else e.life = Math.max(0, e.life - step / 9);
    },
    visible: function (e) {
        return isWorldVisible(e.x, e.y, e.radius + 20);
    },
    draw: function (e, g) {
        g.save();
        g.translate(e.x, e.y);
        g.rotate(Math.sin(e.age * 0.05) * 0.1);
        g.globalAlpha = Math.min(0.65, e.life * 2);
        g.strokeStyle = '#b7eafa';
        g.lineWidth = 1.4;
        var r = e.radius;
        for (var i = 0; i < 4; i++) {
            g.rotate(Math.PI / 2);
            g.beginPath();
            g.moveTo(r - 7, -r);
            g.lineTo(r, -r);
            g.lineTo(r, -r + 7);
            g.stroke();
        }
        g.globalAlpha = e.life * 0.32;
        g.strokeStyle = '#6fbbdb';
        g.strokeRect(-r, -r, r * 2, r * 2);
        g.restore();
    },
});
});

DKBoot.add(117, "classic-casing", function () {
runtime.defineEffectModel('classicCasing',{
    update:function(e,step){e.age+=step;e.life=Math.max(0,1-e.age/90);if(e.age<23){e.x+=e.vx*step;e.y+=e.vy*step;e.vx*=Math.pow(.88,step);e.vy*=Math.pow(.88,step);e.height=Math.max(0,e.height+e.lift*step);e.lift-=.25*step;e.angle+=e.spin*step;}},
    draw:function(e,g){g.save();g.shadowBlur=0;g.globalAlpha*=e.life;g.translate(e.x,e.y-e.height);g.rotate(e.angle);g.fillStyle=e.shell?'#bf6842':'#d2ad62';g.fillRect(-3,-1.3,e.shell?6:4.5,2.6);g.fillStyle='#f2d986';g.fillRect(-3,-1.3,1.2,2.6);g.restore();}
});
});

DKBoot.add(126, "arsenal-signature-flash", function () {
runtime.defineEffectModel('arsenalSignatureFlash', {
        update:function(e,step){e.age+=step;e.life=Math.max(0,1-e.age/8);},
        draw:function(e,g) {
            g=g||ctx;g.save();g.translate(e.x,e.y);g.rotate(e.angle);g.shadowBlur=0;
            g.strokeStyle=e.color;g.fillStyle=e.color;g.lineWidth=1.7;g.lineCap='round';
            var u=1-e.life,r=5+u*6;
            g.beginPath();
            if(e.theme==='metal' || e.theme==='fire') {
                g.moveTo(-2,-2);g.lineTo(7,-3*e.life);g.lineTo(4,-1);g.lineTo(12*e.life,0);
                g.lineTo(4,1);g.lineTo(7,3*e.life);g.lineTo(-2,2);g.closePath();g.fill();
                g.fillStyle='#fff1bd';g.fillRect(-1,-1,4*e.life+1,2);
            } else if(e.theme==='bow') {
                g.moveTo(-6,-8*e.life);g.quadraticCurveTo(5+u*7,0,-6,8*e.life);g.stroke();
                g.beginPath();g.moveTo(0,0);g.lineTo(9*e.life,0);g.stroke();
            } else if(e.theme==='air') {
                g.moveTo(-7,-4);g.quadraticCurveTo(r,-5,r+3,0);g.moveTo(-4,4);g.quadraticCurveTo(r,5,r+3,0);g.stroke();
            } else if(e.theme==='water') {
                g.arc(0,-3,r*.53,0,TAU);g.moveTo(7+r*.36,3);g.arc(7,3,r*.36,0,TAU);g.stroke();
            } else if(e.theme==='glass') {
                for(var i=0;i<3;i++){var yy=(i-1)*6;g.moveTo(-2,yy);g.lineTo(4+u*8,yy-2);g.lineTo(7+u*8,yy);g.lineTo(4+u*8,yy+2);g.closePath();}g.fill();
            } else if(e.theme==='paper') {
                g.rotate(-.3+u*.7);g.fillRect(-5,-4,8,6);g.strokeStyle='#fff';g.lineWidth=1;g.moveTo(-3,-1);g.lineTo(1,-1);g.stroke();
            } else if(e.theme==='organic') {
                for(var j=0;j<3;j++){var a=(j-1)*1.1;g.moveTo(0,0);g.quadraticCurveTo(Math.cos(a)*r,Math.sin(a)*r,Math.cos(a)*r*1.4,Math.sin(a)*r*1.4);}g.stroke();
            } else {
                g.rotate(u*.6);g.moveTo(-r,0);g.lineTo(0,-r);g.lineTo(r,0);g.lineTo(0,r);g.closePath();g.stroke();
                g.beginPath();g.arc(0,0,2,0,TAU);g.fill();
            }
            g.restore();
        },
    });

/* arsenal-signature-impact */
runtime.defineEffectModel('arsenalSignatureImpact', {
        update:function(e,step){e.life=Math.max(0,e.life-.12*step);},
        draw:function(e,g) {
            if(runtimeSettings.graphicsParticles==='off')return;
            g=g||ctx;g.save();g.translate(e.x,e.y);g.rotate(e.angle);g.shadowBlur=0;
            g.strokeStyle=e.color;g.fillStyle=e.color;g.lineWidth=1.5;g.lineCap='round';
            var theme=arsenalFxFamily183(e.sourceId),r=3+(1-e.life)*8;
            g.beginPath();
            if(theme==='water') {
                g.ellipse(0,0,r,r*.63,0,0,TAU);g.stroke();
                g.beginPath();g.arc(3,-5,1.3*e.life,0,TAU);g.fill();
            } else if(theme==='glass') {
                for(var j=0;j<3;j++){g.rotate(TAU/3);g.moveTo(2,0);g.lineTo(r,-2);g.lineTo(r+2,0);g.lineTo(r,2);g.closePath();}g.fill();
            } else if(theme==='rune') {
                g.rotate((1-e.life)*.7);g.moveTo(-r,0);g.lineTo(0,-r);g.lineTo(r,0);g.lineTo(0,r);g.closePath();g.stroke();
            } else {
                // One batched path replaces six independent radial spark paths.
                for(var k=0;k<4;k++){var a=(k-.5)*Math.PI/2;g.moveTo(Math.cos(a)*3,Math.sin(a)*3);g.lineTo(Math.cos(a)*r,Math.sin(a)*r);}g.stroke();
                g.fillStyle='#fff6d6';g.fillRect(-1,-1,2,2);
            }
            g.restore();
        },
    });
});

DKBoot.add(131, "gun184bank-spark", function () {
runtime.defineEffectModel('gun184BankSpark',{update:function(e,step){e.life-=step*.12;},draw:function(e){
    ctx.save();ctx.translate(e.x,e.y);ctx.rotate(e.angle);ctx.globalAlpha=clamp(e.life,0,1);
    ctx.strokeStyle='#eaffd6';ctx.lineWidth=1.6;ctx.beginPath();
    ctx.moveTo(-6,-5);ctx.lineTo(1,0);ctx.lineTo(-6,5);ctx.moveTo(2,0);ctx.lineTo(17+(1-e.life)*11,0);ctx.stroke();ctx.restore();
}});
});

DKBoot.add(141, "ammo185nail-pop", function () {
runtime.defineEffectModel('ammo185NailPop',{update:function(e,step){e.age+=step;e.life=Math.max(0,1-e.age/(e.rip?19:9));},draw:function(e){
    ctx.save();ctx.translate(e.x,e.y);ctx.globalAlpha=e.life;ctx.strokeStyle=e.rip?'#ffd84d':'#b9f9ff';ctx.lineWidth=e.rip?2:1.2;
    var radius=8+e.age*(e.rip?3:1.3);ctx.beginPath();for(var n=0;n<(e.rip?6:3);n++){var a=n*TAU/(e.rip?6:3);
        ctx.moveTo(Math.cos(a)*radius*.65,Math.sin(a)*radius*.65);ctx.lineTo(Math.cos(a)*radius,Math.sin(a)*radius);}ctx.stroke();ctx.restore();
}});
});

DKBoot.add(143, "ammo185chalk-sketch", function () {
runtime.defineEffectModel('ammo185ChalkSketch',{update:function(e,step){e.age+=step;e.life=Math.max(0,1-e.age/26);},draw:function(e){
    ctx.save();ctx.translate(e.x,e.y);ctx.globalAlpha=e.life*.65;ctx.strokeStyle='#fff7ec';ctx.lineWidth=2;
    var r=12+Math.min(12,e.age)*2;ctx.beginPath();for(var n=0;n<5;n++){var a=n*TAU/5-Math.PI/2,x=Math.cos(a)*r,y=Math.sin(a)*r;
        if(!n)ctx.moveTo(x,y);else ctx.lineTo(x,y);}ctx.closePath();ctx.stroke();
    ctx.strokeStyle='#ffb7dd';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(0,0,r*.7,.2,4.9);ctx.stroke();ctx.restore();
}});
});

/* === src/content/fields.js === */
/* content/fields.js — data, mechanics, and static art belong to this content family. */
'use strict';



function TimedField(x, y, radius, kind, life) {
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.kind = kind;
        this.life = life;
        this.timer = 0;
        this.dead = false;
    }

function spawnField(x, y, radius, kind, life, props) {
        return runtime.fields.spawn(kind, { x: x, y: y, radius: radius, life: life, props: props || null });
    }

function drawRuntimeFieldBase(field, model) {
        /* Optional per-field tint (e.g. Void biome Bismuth Core singularity uses ash-violet) */
        var c = field.fieldColor20 || model.color || '#ff4d8d';
        ctx.save();
        ctx.globalAlpha = 0.15 + Math.sin(field.timer * 0.08) * 0.06;
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.arc(field.x, field.y, field.radius, 0, TAU);
        ctx.fill();
        ctx.globalAlpha = 0.5;
        ctx.strokeStyle = c;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(field.x, field.y, field.radius * (0.75 + Math.sin(field.timer * 0.05) * 0.1), 0, TAU);
        ctx.stroke();
        ctx.translate(field.x, field.y);
        if (typeof model.decorate === 'function') model.decorate(field);
        ctx.restore();
    }

function fieldModel(id, color, update, decorate, extra) {
        runtime.defineFieldModel(
            id,
            Object.assign(
                {
                    color: color,
                    update: update,
                    decorate: decorate,
                    draw: function (field) {
                        drawRuntimeFieldBase(field, this);
                    },
                },
                extra || {},
            ),
        );
    }

DKBoot.add(30, "base", function () {
fieldModel(
        'chrono',
        '#5f27cd',
        function (f, step) {
            enemies.forEach(function (e) {
                if (!e.dead && Math.hypot(e.x - f.x, e.y - f.y) < f.radius) e.fieldSlow = 0.42;
            });
            bullets.forEach(function (b) {
                if (!b.friendly && Math.hypot(b.x - f.x, b.y - f.y) < f.radius) {
                    var rates = syncFrameRates(step);
                    b.vx *= rates.chrono;
                    b.vy *= rates.chrono;
                }
            });
        },
        null,
        {
            onEnemyInside: function (f, e) {
                e.fieldSlow = 0.42;
            },
        },
    );

fieldModel('fire', '#ff6b35', function (f, step) {
        if (intervalElapsed(f, 'fireTickClock19', step, 28))
            enemies.forEach(function (e) {
                if (!e.dead && Math.hypot(e.x - f.x, e.y - f.y) < f.radius)
                    damageEnemy(e, 1.2, { status: 'burn', direct: false });
            });
    });

fieldModel(
        'singularity',
        '#ff4d8d',
        function (f, step) {
            var tickNow = intervalElapsed(f, 'singularityTickClock19', step, 22);
            enemies.forEach(function (e) {
                var d = Math.hypot(e.x - f.x, e.y - f.y);
                if (e.dead || d >= f.radius * 1.8) return;
                var a = Math.atan2(f.y - e.y, f.x - e.x);
                e.x += Math.cos(a) * 1.35 * step;
                e.y += Math.sin(a) * 1.35 * step;
                if (tickNow && d < f.radius)
                    damageEnemy(e, 3.2, { status: 'rift', direct: false });
            });
            bullets.forEach(function (b) {
                if (!b.friendly && !b.dead && Math.hypot(b.x - f.x, b.y - f.y) < f.radius * 1.3) {
                    var ba = Math.atan2(f.y - b.y, f.x - b.x);
                    b.vx += Math.cos(ba) * 0.32 * step;
                    b.vy += Math.sin(ba) * 0.32 * step;
                    if (Math.hypot(b.x - f.x, b.y - f.y) < 24) b.dead = true;
                }
            });
        },
        function (f) {
            ctx.rotate(visualTick * 0.02);
            for (var si = 0; si < 3; si++) {
                ctx.rotate(TAU / 3);
                ctx.beginPath();
                ctx.ellipse(0, 0, f.radius * 0.67, f.radius * 0.2, 0, 0, TAU);
                ctx.stroke();
            }
            ctx.fillStyle = '#050207';
            ctx.beginPath();
            ctx.arc(0, 0, 15, 0, TAU);
            ctx.fill();
        },
    );

fieldModel(
        'frostZone',
        '#8edbff',
        function (f, step) {
            forEachLivingPlayer(function (p) {
                if (Math.hypot(p.x - f.x, p.y - f.y) < f.radius)
                    p.terrainSlow = Math.min(p.terrainSlow, 0.62);
            });
            var rates = syncFrameRates(step);
            bullets.forEach(function (b) {
                if (!b.dead && Math.hypot(b.x - f.x, b.y - f.y) < f.radius) {
                    b.vx *= rates.frost;
                    b.vy *= rates.frost;
                }
            });
        },
        function (f) {
            ctx.rotate(visualTick * 0.006);
            for (var fi = 0; fi < 8; fi++) {
                ctx.rotate(TAU / 8);
                ctx.beginPath();
                ctx.moveTo(16, 0);
                ctx.lineTo(f.radius * 0.72, 0);
                ctx.moveTo(f.radius * 0.46, 0);
                ctx.lineTo(f.radius * 0.58, -10);
                ctx.moveTo(f.radius * 0.46, 0);
                ctx.lineTo(f.radius * 0.58, 10);
                ctx.stroke();
            }
        },
        {
            onEnemyInside: function (f, e) {
                e.fieldSlow = Math.min(e.fieldSlow, 0.44);
            },
        },
    );

fieldModel(
        'rootBloom',
        '#6fe38b',
        function (f, step) {
            if (f.timer % 40 < step)
                enemies.forEach(function (e) {
                    if (!e.dead && Math.hypot(e.x - f.x, e.y - f.y) < f.radius)
                        damageEnemy(e, 1.5, { direct: false, silent: true });
                });
        },
        function (f) {
            ctx.rotate(visualTick * 0.003);
            for (var ri = 0; ri < 9; ri++) {
                ctx.rotate(TAU / 9);
                ctx.beginPath();
                ctx.moveTo(8, 0);
                ctx.bezierCurveTo(f.radius * 0.3, -16, f.radius * 0.48, 17, f.radius * 0.82, 0);
                ctx.stroke();
            }
        },
        {
            onEnemyInside: function (f, e) {
                e.fieldSlow = Math.min(e.fieldSlow, 0.5);
            },
        },
    );

fieldModel(
        'rootTrap',
        '#6fe38b',
        function (f, step) {
            if (f.timer >= 48) {
                forEachLivingPlayer(function (p) {
                    if (Math.hypot(p.x - f.x, p.y - f.y) < f.radius) {
                        p.terrainSlow = Math.min(p.terrainSlow, 0.42);
                        if (f.timer % 60 < step) p.hit(1, 'root snare');
                    }
                });
            }
            if (f.timer >= 48 && f.timer - step < 48)
                enemies.forEach(function (e) {
                    if (!e.dead && Math.hypot(e.x - f.x, e.y - f.y) < f.radius) e.stun = Math.max(e.stun, 38);
                });
        },
        function (f) {
            ctx.rotate(visualTick * 0.003);
            for (var ri = 0; ri < 9; ri++) {
                ctx.rotate(TAU / 9);
                ctx.beginPath();
                ctx.moveTo(8, 0);
                ctx.bezierCurveTo(f.radius * 0.3, -16, f.radius * 0.48, 17, f.radius * 0.82, 0);
                ctx.stroke();
            }
            if (f.timer < 48) {
                ctx.globalAlpha = 0.8;
                ctx.setLineDash([8, 7]);
                ctx.beginPath();
                ctx.arc(0, 0, f.radius, 0, TAU);
                ctx.stroke();
                ctx.setLineDash([]);
            }
        },
        {
            onEnemyInside: function (f, e) {
                if (f.timer >= 48) e.fieldSlow = Math.min(e.fieldSlow, 0.5);
            },
        },
    );

fieldModel(
        'poisonBloom',
        '#b6e86b',
        function (f, step) {
            if (f.timer % 36 < step)
                enemies.forEach(function (e) {
                    if (!e.dead && Math.hypot(e.x - f.x, e.y - f.y) < f.radius)
                        damageEnemy(e, 1.8 * player.damageMultiplier(), {
                            status: 'poison',
                            direct: false,
                            silent: true,
                        });
                });
        },
        function (f) {
            ctx.rotate(visualTick * 0.006);
            for (var pb = 0; pb < 12; pb++) {
                ctx.rotate(TAU / 12);
                ctx.beginPath();
                ctx.arc(f.radius * (0.25 + (pb % 3) * 0.2), 0, 3 + (pb % 2) * 2, 0, TAU);
                ctx.stroke();
            }
        },
    );

fieldModel('enemyFire', '#ff6b35', function (f, step) {
        if (f.timer % 60 < step) {
            forEachLivingPlayer(function (p) {
                if (Math.hypot(p.x - f.x, p.y - f.y) < f.radius) p.hit(1, 'slag trail');
            });
        }
    });

fieldModel('enemySpore', '#b6e86b', function (f, step) {
        forEachLivingPlayer(function (p) {
            if (Math.hypot(p.x - f.x, p.y - f.y) < f.radius) {
                p.terrainSlow = Math.min(p.terrainSlow, 0.6);
                if (f.timer % 75 < step) p.hit(1, 'spore mine');
            }
        });
    });

fieldModel(
        'enemyFrost',
        '#b8edff',
        function (f, step) {
            forEachLivingPlayer(function (p) {
                if (withinRadius(p.x, p.y, f.x, f.y, f.radius))
                    p.terrainSlow = Math.min(p.terrainSlow, 0.56);
            });
        },
        function (f) {
            ctx.lineWidth = 2;
            for (var i = 0; i < 7; i++) {
                ctx.rotate(TAU / 7);
                ctx.beginPath();
                ctx.moveTo(14, 0);
                ctx.lineTo(f.radius * 0.7, 0);
                ctx.moveTo(f.radius * 0.48, -7);
                ctx.lineTo(f.radius * 0.55, 0);
                ctx.lineTo(f.radius * 0.48, 7);
                ctx.stroke();
            }
        },
    );

fieldModel(
        'gearMine',
        '#ffd36a',
        function (f, step) {
            if (f.timer < 54) return;
            if (f.timer - step < 54) {
                addRing(f.x, f.y, '#ffe4a2', f.radius, 5);
                forEachLivingPlayer(function (p) {
                    if (withinRadius(p.x, p.y, f.x, f.y, f.radius + p.radius))
                        p.hit(1, 'gear mine');
                });
            }
            if (f.timer >= 100 && f.timer - step < 100) {
                for (var i = 0; i < 5; i++)
                    bullets.push(
                        new Bullet({
                            x: f.x,
                            y: f.y,
                            angle: (i * TAU) / 5 + f.x * 0.01,
                            speed: 4.4,
                            damage: 1,
                            friendly: false,
                            color: '#e9bd73',
                            radius: 4,
                            life: 100,
                            type: 'gearTooth',
                            sourceId: 'gearMine',
                        }),
                    );
                f.dead = true;
            }
        },
        function (f) {
            ctx.rotate(f.timer * 0.09);
            for (var i = 0; i < 8; i++) {
                ctx.rotate(TAU / 8);
                ctx.strokeRect(f.radius * 0.49, -5, 12, 10);
            }
            ctx.beginPath();
            ctx.arc(0, 0, 14, 0, TAU);
            ctx.stroke();
            if (f.timer < 54) {
                ctx.strokeStyle = '#fff0c1';
                ctx.globalAlpha = 0.7;
                ctx.beginPath();
                ctx.arc(0, 0, f.radius, 0, TAU * (f.timer / 54));
                ctx.stroke();
            }
        },
    );

runtime.defineFieldModel('aurora', {
        color: '#7efff5',
        update: function (f, step) {
            var tethered = null;
            for (var at = 0; at < enemies.length; at++)
                if (enemies[at].id === f.targetId && !enemies[at].dead) {
                    tethered = enemies[at];
                    break;
                }
            if (!tethered) {
                f.dead = true;
                return;
            }
            f.x = tethered.x;
            f.y = tethered.y;
            if (f.timer % 30 < step)
                damageEnemy(tethered, f.damage, { status: 'shock', direct: false, silent: true });
        },
        draw: function (f) {
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            ctx.strokeStyle = '#7efff5';
            ctx.lineCap = 'round';
            for (var au = 0; au < 4; au++) {
                ctx.globalAlpha = 0.18 + au * 0.08;
                ctx.lineWidth = 8 - au * 1.7;
                ctx.beginPath();
                ctx.moveTo(player.x, player.y);
                var amx = (player.x + f.x) / 2,
                    amy = (player.y + f.y) / 2 + Math.sin(visualTick * 0.09 + au) * 18;
                ctx.quadraticCurveTo(amx, amy, f.x, f.y);
                ctx.stroke();
            }
            ctx.fillStyle = '#eaffff';
            ctx.globalAlpha = 0.8;
            ctx.beginPath();
            ctx.arc(f.x, f.y, 5 + Math.sin(visualTick * 0.14) * 2, 0, TAU);
            ctx.fill();
            ctx.restore();
        },
    });

TimedField.prototype.update = function (step) {
        runtime.fields.update(this, step);
    };

TimedField.prototype.draw = function () {
        runtime.fields.draw(this, ctx);
    };
});
