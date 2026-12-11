/* All classic enemies and wayfarers */

/* === src/content/enemies/enemies.js === */
/* content/enemies/enemies.js — data, mechanics, and static art belong to this content family. */
'use strict';

DKContentData.define("enemies", {
  "arcSkimmer": {
    "color": "#70dfe9",
    "expansion": "1.7.2",
    "hp": 20,
    "name": "Arc Skimmer",
    "radius": 15,
    "speed": 1.85
  },
  "bomber": {
    "color": "#f39c12",
    "hp": 16,
    "name": "Cinder Lobber",
    "radius": 15,
    "speed": 1.1
  },
  "boneArcher": {
    "color": "#c9d1ff",
    "hp": 19,
    "name": "Moonbone Archer",
    "radius": 15,
    "speed": 1.3
  },
  "briar": {
    "color": "#62c370",
    "hp": 24,
    "name": "Briar Burrower",
    "radius": 17,
    "speed": 1.45
  },
  "charger": {
    "color": "#c0392b",
    "hp": 22,
    "name": "Red Ram",
    "radius": 17,
    "speed": 1.2
  },
  "chaser": {
    "color": "#e67e22",
    "hp": 11,
    "name": "Gnawer",
    "radius": 14,
    "speed": 2.25
  },
  "chronomancer": {
    "color": "#ffd36a",
    "hp": 22,
    "name": "Second Thief",
    "radius": 16,
    "speed": 1.05
  },
  "theBubble": {
    "color": "#74e8ff",
    "expansion": "1.7.2",
    "hp": 24,
    "name": "The Bubble",
    "radius": 17,
    "speed": 1.18
  },
  "cinderling": {
    "color": "#ff7a2f",
    "desc": "Sprints toward nearby dungeon props and triggers them early.",
    "hp": 14,
    "name": "Cask Imp",
    "radius": 13,
    "speed": 2.15
  },
  "coilSentinel": {
    "color": "#89b8ff",
    "expansion": "1.7.2",
    "hp": 31,
    "name": "Coil Sentinel",
    "radius": 19,
    "speed": 0.82
  },
  "drownedDrummer": {
    "color": "#5cc6c8",
    "hp": 31,
    "name": "Drowned Drummer",
    "radius": 19,
    "speed": 0.82
  },
  "duneStalker": {
    "color": "#dfad63",
    "expansion": "1.7.2",
    "hp": 25,
    "name": "Dune Stalker",
    "radius": 17,
    "speed": 1.25
  },
  "frostshaper": {
    "color": "#8edbff",
    "desc": "Conjures freezing frost zones and ice crates near the knight while firing triple frozen bolts.",
    "hp": 22,
    "name": "Ice Mason",
    "radius": 17,
    "speed": 1.05
  },
  "gearCourier": {
    "color": "#d8ac65",
    "hp": 20,
    "name": "Gear Courier",
    "radius": 15,
    "speed": 2.55
  },
  "glassDuelist": {
    "color": "#a8efff",
    "hp": 20,
    "name": "Mirror Duelist",
    "radius": 15,
    "speed": 1.75
  },
  "glassMoth": {
    "color": "#efadcc",
    "expansion": "1.7.2",
    "hp": 22,
    "name": "Glass Moth",
    "radius": 15,
    "speed": 1.12
  },
  "iceBomber": {
    "color": "#87c8ed",
    "hp": 20,
    "name": "Ice Bomber",
    "radius": 16,
    "speed": 1.25
  },
  "leech": {
    "color": "#ff4757",
    "hp": 12,
    "name": "Blood Leech",
    "radius": 12,
    "speed": 2.65
  },
  "mirageArcher": {
    "color": "#f7cf93",
    "expansion": "1.7.2",
    "hp": 23,
    "name": "Mirage Archer",
    "radius": 15,
    "speed": 1.05
  },
  "nova": {
    "color": "#27ae60",
    "hp": 20,
    "name": "Nova Husk",
    "radius": 18,
    "speed": 1.65
  },
  "orbiter": {
    "color": "#00d2d3",
    "hp": 14,
    "name": "Orbit Wisp",
    "radius": 14,
    "speed": 2
  },
  "pearlSentry": {
    "color": "#d4c8f8",
    "expansion": "1.7.2",
    "hp": 30,
    "name": "Pearl Sentry",
    "radius": 19,
    "speed": 0.75
  },
  "prism": {
    "color": "#9ce7ff",
    "hp": 27,
    "name": "Mirror Prism",
    "radius": 17,
    "speed": 1.25
  },
  "rootweaver": {
    "color": "#6fe38b",
    "hp": 25,
    "name": "Root Weaver",
    "radius": 18,
    "speed": 0.92
  },
  "scribe": {
    "color": "#e0b84f",
    "hp": 21,
    "name": "Living Scribe",
    "radius": 15,
    "speed": 1.15
  },
  "shardling": {
    "color": "#bcefff",
    "hp": 7,
    "name": "Glass Shardling",
    "radius": 9,
    "speed": 3.1
  },
  "shield": {
    "color": "#7f8c8d",
    "hp": 28,
    "name": "Bulwark",
    "radius": 19,
    "speed": 0.85
  },
  "shooter": {
    "color": "#9b59b6",
    "hp": 8,
    "name": "Hex Slinger",
    "radius": 13,
    "speed": 1.35
  },
  "slagKnight": {
    "color": "#ff6a32",
    "hp": 30,
    "name": "Slag Knight",
    "radius": 19,
    "speed": 1.25
  },
  "spiral": {
    "color": "#8e44ad",
    "hp": 18,
    "name": "Spiral Mage",
    "radius": 16,
    "speed": 0.8
  },
  "splitter": {
    "color": "#7ccce6",
    "desc": "Fires twin crystal shards, sheds a shardling at half health, and splits into two shardlings on death.",
    "hp": 34,
    "name": "Glass Colony",
    "radius": 21,
    "speed": 1.05
  },
  "sporeHost": {
    "color": "#b6e86b",
    "hp": 26,
    "name": "Spore Host",
    "radius": 18,
    "speed": 1.1
  },
  "summoner": {
    "color": "#34495e",
    "hp": 24,
    "name": "Grave Caller",
    "radius": 18,
    "speed": 1
  },
  "tank": {
    "color": "#d35400",
    "hp": 32,
    "name": "Iron Belly",
    "radius": 22,
    "speed": 0.9
  },
  "tideSkater": {
    "color": "#78e2de",
    "expansion": "1.7.2",
    "hp": 21,
    "name": "Tide Skater",
    "radius": 16,
    "speed": 1.28
  },
  "tidecaller": {
    "color": "#35b9c7",
    "hp": 26,
    "name": "Undertow Cantor",
    "radius": 18,
    "speed": 1
  },
  "voidMaw": {
    "color": "#a257a4",
    "hp": 27,
    "name": "Void Maw",
    "radius": 19,
    "speed": 1.12
  },
  "voidlude": {
    "color": "#8b5cf6",
    "customBody": true,
    "hp": 19,
    "name": "Voidlude",
    "radius": 16,
    "speed": 1.9
  },
  "riftWeaver": {
    "color": "#c77dff",
    "customBody": true,
    "hp": 22,
    "name": "Rift Weaver",
    "radius": 17,
    "speed": 1.1
  },
  "fireward": {
    "color": "#ff7832",
    "customBody": true,
    "desc": "Hooded hearth-pyromancer that walks into range, halts to plant its lantern-staff, and charges a massive blazing Fireball that blasts and knocks back the knight.",
    "hp": 23,
    "name": "Fireward",
    "previewExtent": 68,
    "radius": 17,
    "speed": 1.18
  },
  "snowball": {
    "color": "#d8eeff",
    "customBody": true,
    "desc": "Rolled snow-golem armed with a wooden branch stick that waddles in to whack the knight and bursts into 3 fast small Snowlings on defeat.",
    "hp": 22,
    "name": "Snowball",
    "previewExtent": 68,
    "radius": 18,
    "speed": 1.52
  },
  "snowling": {
    "color": "#e6f5ff",
    "customBody": true,
    "desc": "Small, bouncy mini-snowball spawned when a Snowball bursts apart.",
    "hp": 7,
    "name": "Snowling",
    "radius": 10,
    "speed": 2.15
  }
});

function Enemy(x, y, kind, options) {
    var base = ENEMY_BASE[kind] || { color: '#e74c3c', radius: 14, hp: 12, speed: 1.5 };
    Entity.call(this, x, y, base.radius, base.color);
    this.kind = kind;
    var runMod = player && player.runModifiers185;
    var runHpMult = runMod && Number.isFinite(runMod.enemyHpPct) ? clamp(runMod.enemyHpPct / 100, 0.25, 5) : 1;
    var runSpeedMult = runMod && Number.isFinite(runMod.enemySpeedPct) ? clamp(runMod.enemySpeedPct / 100, 0.5, 2) : 1;
    this.name = base.name || 'Enemy';
    this.speed = (base.speed || 1) * runSpeedMult;
    var hpScale = enemyHPMultiplier18(wave) * runHpMult;
    this.waveHPScale18 = hpScale;
    if (player && player.pacts.bloodLedger) hpScale *= 1.18;
    this.maxHp = base.hp * hpScale;
    this.hp = this.maxHp;
    this.timer = kind === 'spiral' ? rand(0, 22) : rand(0, 90);
    this.state = 'idle';
    this.stateTimer = 0;
    this.aim = 0;
    this.orbit = rand(0, TAU);
    this.burn = 0;
    this.burnTick = 0;
    this.poison = 0;
    this.poisonTick = 0;
    this.freeze = 0;
    this.stun = 0;
    this.fieldSlow = 1;
    this.mark = 0;
    this.rift = 0;
    this.touchCooldown = 0;
    this.curse = 0;
    this.curseTick = 0;
    this.shards = 0;
    this.needlePower18 = 0;
    this.shardTime = 0;
    this.stars = 0;
    this.starTime = 0;
    this.hidden = false;
    this.reflectCooldown = 0;
    this.splitDone = false;
    this.summonsMade = 0;
    this.absorbed = 0;
    this.absorbTimer = 0;
    this.thermalCooldown = 0;
    this.kvx = 0;
    this.kvy = 0;
    this.knockRecovery = 0;
    this.shieldMax = kind === 'shield' ? 12 : kind === 'tank' ? 16 : 0;
    this.shieldHp = this.shieldMax;
    this.armorOrbitAngle = this.orbit;
    this.armorRegenCooldown = 0;
    this.bubbleTimer = 0;
    this.bubbleWard = false;
    this.bubbleRegenTimer = 0;
    this.bubbleRegenTick = 0;
    var baseWeight = base.weight || clamp(0.85 + ((base.radius || 15) - 12) * 0.045 + (base.hp || 18) * 0.014, 1.0, 2.1);
    this.weight = baseWeight;
    var runEliteMult = runMod && Number.isFinite(runMod.eliteRatePct) ? clamp(runMod.eliteRatePct / 100, 0, 4) : 1;
    var eliteChance = (0.065 + (player && player.pacts.eliteHunt ? 0.075 : 0)) * runEliteMult;
    this.elite = !(options && options.elite === false) && chance(eliteChance);
    if (this.elite) {
        this.maxHp *= 1.75;
        this.hp = this.maxHp;
        this.speed *= 1.25;
        this.radius *= 1.12;
        this.weight *= 1.25;
        if (this.shieldMax > 0) {
            this.shieldMax = Math.round(this.shieldMax * 1.5);
            this.shieldHp = this.shieldMax;
        }
    }
}

function enemyShot(enemy, angle, speed, damage, color, homing) {
    var runSpeed = player && player.runModifiers185 && Number.isFinite(player.runModifiers185.enemySpeedPct)
        ? clamp(player.runModifiers185.enemySpeedPct / 100, 0.5, 2)
        : 1;
    var speedBoost = (player && player.pacts.hasteCovenant ? 1.15 : 1) * (0.5 + 0.5 * runSpeed);
    bullets.push(
        new Bullet({
            x: enemy.x,
            y: enemy.y,
            angle: angle,
            speed: speed * speedBoost,
            damage: damage,
            friendly: false,
            color: color,
            radius: 4,
            life: 175,
            homing: homing || 0,
        }),
    );
}

function enemyNova(enemy, count, speed, color) {
    for (var i = 0; i < count; i++) enemyShot(enemy, (i * TAU) / count + enemy.orbit, speed, 1, color);
    addRing(enemy.x, enemy.y, color, 90, 4);
}

function drawDyingEnemy() {
    var e = this.enemy,
        t = clamp(this.life / this.maxLife, 0, 1);
    ctx.save();
    ctx.globalAlpha *= t * t;
    ctx.translate(e.x, e.y);
    ctx.rotate((1 - t) * (e.kind === 'shardling' ? 0.6 : -0.22));
    ctx.scale(0.76 + 0.24 * t, 0.76 + 0.24 * t);
    ctx.translate(-e.x, -e.y);
    e.draw();
    ctx.restore();
}

function stepTowardAngle(e, angle, amount) {
    e.x += Math.cos(angle) * amount;
    e.y += Math.sin(angle) * amount;
}

function maintainRange(e, c, near, far, strafe) {
    if (c.distance < near) stepTowardAngle(e, c.angle + Math.PI, c.move);
    else if (c.distance > far) stepTowardAngle(e, c.angle, c.move);
    else if (strafe) stepTowardAngle(e, c.angle + Math.PI / 2, c.move * strafe);
}

function rushSpeedFactor(e) {
    var envSlow = (e.freeze > 0 ? 0.65 : 1) * (e.fieldSlow < 1 ? Math.max(0.55, e.fieldSlow) : 1) * (worldSlowTimer > 0 ? 0.48 : 1);
    return envSlow * cameraSlowFactor18(e) * chalkSlowFactor18(e);
}

function registerClassicEnemyBehaviors() {
    runtime.defineEnemyBehavior('chaser', {
        update: function (e, step, c) {
            stepTowardAngle(e, c.angle, c.move);
        },
        draw: function () {},
    });

    runtime.defineEnemyBehavior('shooter', {
        update: function (e, step, c) {
            maintainRange(e, c, 210, 280, 0);
            if (e.timer > 118) {
                e.timer = 0;
                enemyShot(e, c.angle, 5.1, 1, '#9b59b6');
            }
        },
        draw: function (e, g) {
            g.save();
            g.translate(e.x, e.y);
            g.strokeStyle = '#111';
            g.lineWidth = 3;
            g.beginPath();
            g.moveTo(-7, -7);
            g.lineTo(0, -15);
            g.lineTo(7, -7);
            g.stroke();
            g.restore();
        },
    });

    runtime.defineEnemyBehavior('tank', {
        update: function (e, step, c) {
            stepTowardAngle(e, c.angle, c.move);
            var spinRate = (e.freeze > 0 ? 0.55 : 1) * (worldSlowTimer > 0 ? 0.48 : 1) * cameraSlowFactor18(e);
            e.armorOrbitAngle = ((e.armorOrbitAngle == null ? e.orbit : e.armorOrbitAngle) + 0.088 * step * spinRate) % TAU;
            e.aim = e.armorOrbitAngle;
            if (e.shieldMax > 0 && e.shieldHp <= 0 && e.speed > 0 && !e.trialDummy) {
                e.armorRegenCooldown = (e.armorRegenCooldown || 0) + step;
                if (e.armorRegenCooldown >= 240) {
                    e.armorRegenCooldown = 0;
                    e.shieldHp = Math.ceil(e.shieldMax * 0.65);
                    addRing(e.x, e.y, '#ffffff', e.radius + 18, 3);
                    addFloat('ARMOR FORGED', e.x, e.y - e.radius - 16, '#f5f9ff');
                }
            }
        },
        draw: function (e, g) {
            g.save();
            g.translate(e.x, e.y);
            g.strokeStyle = '#111';
            g.lineWidth = 3;
            g.strokeRect(-14, -14, 28, 28);
            var armorHp = e.shieldHp == null ? 16 : e.shieldHp,
                armorMax = e.shieldMax || 16,
                orbitA = e.armorOrbitAngle != null ? e.armorOrbitAngle : (e.orbit || 0) * 4.5;
            if (armorHp > 0 && !(e.speed === 0 && e.maxHp >= 1000)) {
                var orbitR = e.radius + 9;
                g.save();
                g.rotate(orbitA);
                g.strokeStyle = 'rgba(236, 245, 255, 0.28)';
                g.lineWidth = 1.5;
                g.setLineDash([5, 5]);
                g.beginPath();
                g.arc(0, 0, orbitR, 0, TAU);
                g.stroke();
                g.setLineDash([]);
                g.strokeStyle = '#1b2631';
                g.lineWidth = 7;
                g.lineCap = 'round';
                g.beginPath();
                g.arc(0, 0, orbitR, -0.78, 0.78);
                g.stroke();
                g.strokeStyle = '#ffffff';
                g.lineWidth = 4.2;
                g.beginPath();
                g.arc(0, 0, orbitR, -0.74, 0.74);
                g.stroke();
                var px = orbitR,
                    py = 0;
                g.fillStyle = '#ffffff';
                g.strokeStyle = '#1b2631';
                g.lineWidth = 2;
                g.beginPath();
                g.moveTo(px + 6, py);
                g.lineTo(px - 2, py - 8);
                g.lineTo(px - 5, py);
                g.lineTo(px - 2, py + 8);
                g.closePath();
                g.fill();
                g.stroke();
                g.restore();
                g.strokeStyle = '#1b2631';
                g.lineWidth = 3;
                g.beginPath();
                g.moveTo(-13, -e.radius - 15);
                g.lineTo(13, -e.radius - 15);
                g.stroke();
                g.strokeStyle = '#ffffff';
                g.lineWidth = 2;
                g.beginPath();
                g.moveTo(-13, -e.radius - 15);
                g.lineTo(-13 + 26 * clamp(armorHp / armorMax, 0, 1), -e.radius - 15);
                g.stroke();
            }
            g.restore();
        },
    });

    runtime.defineEnemyBehavior('spiral', {
        update: function (e, step, c) {
            stepTowardAngle(e, c.angle + Math.PI / 2, c.move * 0.55);
            if (e.timer > 44) {
                e.timer = 0;
                enemyShot(e, e.orbit * 2.4, 4.2, 1, '#a55eea');
            }
        },
        draw: function (e, g) {
            g.save();
            g.translate(e.x, e.y);
            g.strokeStyle = '#111';
            g.lineWidth = 3;
            g.beginPath();
            g.arc(0, 0, 9, 0, Math.PI * 1.6);
            g.stroke();
            g.restore();
        },
    });

    runtime.defineEnemyBehavior('nova', {
        update: function (e, step, c) {
            if (e.state === 'charge') {
                e.stateTimer -= step;
                if (e.stateTimer <= 0) {
                    enemyNova(e, 12, 6, '#2ecc71');
                    e.state = 'idle';
                    e.timer = 0;
                }
            } else if (c.distance > 180) {
                stepTowardAngle(e, c.angle, c.move);
            } else if (e.timer > 75) {
                e.state = 'charge';
                e.stateTimer = 48;
            }
        },
        draw: function (e, g) {
            g.save();
            g.translate(e.x, e.y);
            g.strokeStyle = '#111';
            g.lineWidth = 3;
            for (var i = 0; i < 6; i++) {
                g.rotate(TAU / 6);
                g.beginPath();
                g.moveTo(e.radius, 0);
                g.lineTo(e.radius + 8, 0);
                g.stroke();
            }
            g.restore();
        },
    });

    runtime.defineEnemyBehavior('summoner', {
        update: function (e, step, c) {
            maintainRange(e, c, 360, 480, 0);
            if (e.timer > 330 && e.summonsMade < 3 && enemies.length < 55) {
                e.timer = 0;
                e.summonsMade++;
                var minion = spawnEnemy(e.x + rand(-55, 55), e.y + rand(-55, 55), 'chaser', true);
                minion.summonerParentId = e.id;
                addRing(e.x, e.y, '#34495e', 65, 4);
            } else if (e.summonsMade >= 3 && e.timer > 135) {
                e.timer = 0;
                enemyShot(e, c.angle, 4.9, 1, '#576574');
            }
        },
        draw: function (e, g) {
            g.save();
            g.translate(e.x, e.y);
            g.strokeStyle = '#111';
            g.lineWidth = 3;
            g.beginPath();
            g.moveTo(-9, 8);
            g.lineTo(0, -12);
            g.lineTo(9, 8);
            g.closePath();
            g.stroke();
            g.restore();
        },
    });

    runtime.defineEnemyBehavior('orbiter', {
        update: function (e, step, c) {
            var tx = player.x + Math.cos(e.orbit) * 245,
                ty = player.y + Math.sin(e.orbit) * 245,
                ta = Math.atan2(ty - e.y, tx - e.x);
            stepTowardAngle(e, ta, c.move);
            if (e.timer > 78) {
                e.timer = 0;
                enemyShot(e, c.angle, 7, 1, '#00d2d3');
            }
        },
        draw: function (e, g) {
            g.save();
            g.translate(e.x, e.y);
            g.strokeStyle = '#111';
            g.lineWidth = 3;
            g.beginPath();
            g.arc(0, 0, e.radius + 6, 0, Math.PI * 1.4);
            g.stroke();
            g.restore();
        },
    });

    runtime.defineEnemyBehavior('charger', {
        update: function (e, step, c) {
            if (e.state === 'telegraph') {
                e.stateTimer -= step;
                if (e.stateTimer > 8) e.aim = c.angle;
                if (e.stateTimer <= 0) {
                    e.state = 'charge';
                    e.stateTimer = 35;
                }
            } else if (e.state === 'charge') {
                stepTowardAngle(e, e.aim, 8.5 * step * rushSpeedFactor(e));
                e.stateTimer -= step;
                if (e.stateTimer <= 0) {
                    e.state = 'idle';
                    e.timer = 0;
                }
            } else {
                stepTowardAngle(e, c.angle, c.move);
                if (e.timer > 110) {
                    e.state = 'telegraph';
                    e.stateTimer = 42;
                    e.aim = c.angle;
                }
            }
        },
        draw: function (e, g) {
            if (e.state !== 'telegraph') return;
            var pct = clamp(1 - e.stateTimer / 42, 0, 1),
                locked = e.stateTimer <= 8,
                len = 260,
                halfW = Math.max(10, e.radius * 0.9);
            g.save();
            g.translate(e.x, e.y);
            g.rotate(e.aim);
            g.fillStyle = locked ? 'rgba(255,95,86,.22)' : 'rgba(255,255,255,.09)';
            g.fillRect(0, -halfW, len, halfW * 2);
            g.fillStyle = locked ? 'rgba(255,115,96,.38)' : 'rgba(255,220,160,.18)';
            g.fillRect(0, -halfW * 0.55, len * pct, halfW * 1.1);
            g.strokeStyle = locked ? '#ff9b8a' : 'rgba(255,255,255,.78)';
            g.lineWidth = locked ? 2.5 : 1.5;
            g.setLineDash(locked ? [] : [9, 6]);
            g.strokeRect(0, -halfW, len, halfW * 2);
            g.setLineDash([]);
            g.restore();
        },
    });

    runtime.defineEnemyBehavior('shield', {
        update: function (e, step, c) {
            e.aim = c.angle;
            if (c.distance > 170) stepTowardAngle(e, c.angle, c.move);
            if (e.timer > 105) {
                e.timer = 0;
                enemyShot(e, c.angle, 4.5, 1.2, '#95a5a6');
            }
        },
        draw: function (e, g) {
            if (!(e.shieldHp > 0)) return;
            g.save();
            g.translate(e.x, e.y);
            g.rotate(e.aim);
            g.strokeStyle = '#ecf0f1';
            g.lineWidth = 4;
            g.beginPath();
            g.arc(0, 0, e.radius + 7, -1.05, 1.05);
            g.stroke();
            g.strokeStyle = '#222';
            g.lineWidth = 3;
            g.beginPath();
            g.moveTo(-12, -e.radius - 13);
            g.lineTo(12, -e.radius - 13);
            g.stroke();
            g.strokeStyle = '#9ce7ff';
            g.lineWidth = 2;
            g.beginPath();
            g.moveTo(-12, -e.radius - 13);
            g.lineTo(-12 + 24 * (e.shieldHp / e.shieldMax), -e.radius - 13);
            g.stroke();
            g.restore();
        },
    });

    runtime.defineEnemyBehavior('bomber', {
        update: function (e, step, c) {
            maintainRange(e, c, 300, 470, 0);
            if (e.timer > 125) {
                e.timer = 0;
                bullets.push(
                    new Bullet({
                        x: e.x,
                        y: e.y,
                        angle: c.angle,
                        speed: 4.4,
                        damage: 1.4,
                        friendly: false,
                        color: '#f39c12',
                        radius: 7,
                        type: 'shell',
                        blast: 62,
                        life: Math.min(100, c.distance / 4.4),
                    }),
                );
            }
        },
        draw: function (e, g) {
            g.save();
            g.translate(e.x, e.y);
            g.fillStyle = '#111';
            g.beginPath();
            g.arc(0, -4, 6, 0, TAU);
            g.fill();
            g.restore();
        },
    });

    runtime.defineEnemyBehavior('leech', {
        update: function (e, step, c) {
            stepTowardAngle(e, c.angle, c.move);
        },
        draw: function (e, g) {
            g.save();
            g.translate(e.x, e.y);
            g.strokeStyle = '#fff';
            g.lineWidth = 3;
            g.beginPath();
            g.moveTo(-5, 0);
            g.lineTo(5, 0);
            g.stroke();
            g.restore();
        },
    });

    runtime.defineEnemyBehavior('briar', {
        update: function (e, step, c) {
            if (e.state === 'burrow') {
                e.hidden = true;
                stepTowardAngle(e, c.angle, c.move * 2.25);
                e.stateTimer -= step;
                if (e.stateTimer <= 0) {
                    e.hidden = false;
                    e.state = 'idle';
                    e.timer = 0;
                    enemyNova(e, 8, 4.6, '#62c370');
                    addRing(e.x, e.y, '#b7efc5', 92, 5);
                }
            } else {
                e.hidden = false;
                stepTowardAngle(e, c.angle, c.move);
                if (e.timer > 145) {
                    e.state = 'burrow';
                    e.stateTimer = 38;
                    addRing(e.x, e.y, '#315f39', 45, 3);
                }
            }
        },
        draw: function (e, g) {
            g.save();
            g.translate(e.x, e.y);
            g.strokeStyle = '#183d20';
            g.lineWidth = 3;
            for (var bv = 0; bv < 7; bv++) {
                g.rotate(TAU / 7);
                g.beginPath();
                g.moveTo(e.radius - 3, 0);
                g.lineTo(e.radius + 9, -4);
                g.lineTo(e.radius + 5, 4);
                g.stroke();
            }
            g.restore();
        },
    });

    runtime.defineEnemyBehavior('tidecaller', {
        update: function (e, step, c) {
            if (e.state === 'channel') {
                e.stateTimer -= step;
                if (c.distance < 430 && player && !player.isDashing) {
                    var pullA = Math.atan2(e.y - player.y, e.x - player.x);
                    player.x = clamp(player.x + Math.cos(pullA) * 0.65 * step, -ARENA_LIMIT + player.radius, ARENA_LIMIT - player.radius);
                    player.y = clamp(player.y + Math.sin(pullA) * 0.65 * step, -ARENA_LIMIT + player.radius, ARENA_LIMIT - player.radius);
                    if (typeof player.resolveObstacles === 'function') player.resolveObstacles();
                }
                if (e.stateTimer <= 0) {
                    enemyNova(e, 10, 5.2, '#35b9c7');
                    e.state = 'idle';
                    e.timer = 0;
                }
            } else {
                maintainRange(e, c, 270, 390, 0);
                if (e.timer > 135) {
                    e.state = 'channel';
                    e.stateTimer = 48;
                    addRing(e.x, e.y, '#35b9c7', 420, 4);
                }
            }
        },
        draw: function (e, g) {
            g.save();
            g.translate(e.x, e.y);
            g.strokeStyle = '#d9fbff';
            g.lineWidth = 2;
            for (var tc = 0; tc < 3; tc++) {
                g.beginPath();
                g.arc(0, 0, 7 + tc * 5, e.orbit + tc, e.orbit + tc + Math.PI);
                g.stroke();
            }
            g.restore();
        },
    });

    runtime.defineEnemyBehavior('scribe', {
        update: function (e, step, c) {
            maintainRange(e, c, 270, 430, 0);
            if (e.timer > 112) {
                e.timer = 0;
                for (var pg = -2; pg <= 2; pg++)
                    bullets.push(
                        new Bullet({
                            x: e.x,
                            y: e.y,
                            angle: c.angle + pg * 0.19,
                            speed: 5.4,
                            damage: 1,
                            friendly: false,
                            color: '#e0b84f',
                            radius: 6,
                            bounce: 1,
                            life: 175,
                            type: 'page',
                            sourceId: 'scribePage',
                        }),
                    );
            }
        },
        draw: function (e, g) {
            g.save();
            g.translate(e.x, e.y);
            g.fillStyle = '#f5e4a8';
            g.fillRect(-11, -9, 9, 18);
            g.fillRect(2, -9, 9, 18);
            g.strokeStyle = '#6f5720';
            g.lineWidth = 3;
            g.beginPath();
            g.moveTo(0, -9);
            g.lineTo(0, 9);
            g.stroke();
            g.restore();
        },
    });

    runtime.defineEnemyBehavior('prism', {
        update: function (e, step, c) {
            stepTowardAngle(e, c.angle + Math.PI / 2, c.move * 0.65);
            if (c.distance > 330) stepTowardAngle(e, c.angle, c.move * 0.45);
            if (e.timer > 96) {
                e.timer = 0;
                for (var pr = -1; pr <= 1; pr++) enemyShot(e, c.angle + pr * 0.24, 6.4, 1, '#9ce7ff');
            }
        },
        draw: function (e, g) {
            g.save();
            g.translate(e.x, e.y);
            g.rotate(e.orbit);
            g.strokeStyle = '#fff';
            g.lineWidth = 2;
            g.beginPath();
            g.moveTo(0, -14);
            g.lineTo(12, 9);
            g.lineTo(-12, 9);
            g.closePath();
            g.stroke();
            if (e.reflectCooldown <= 0) {
                g.globalAlpha = 0.55;
                g.beginPath();
                g.arc(0, 0, e.radius + 8, 0, TAU);
                g.stroke();
            }
            g.restore();
        },
    });

    runtime.defineEnemyBehavior('splitter', {
        update: function (e, step, c) {
            stepTowardAngle(e, c.angle, c.move);
            if (e.timer > 125) {
                e.timer = 0;
                enemyShot(e, c.angle - 0.18, 5.2, 1, '#bcefff');
                enemyShot(e, c.angle + 0.18, 5.2, 1, '#bcefff');
            }
        },
        draw: function (e, g) {
            g.save();
            g.translate(e.x, e.y);
            g.strokeStyle = '#e8fbff';
            g.lineWidth = 3;
            g.beginPath();
            g.moveTo(-13, -9);
            g.lineTo(0, -15);
            g.lineTo(14, -5);
            g.lineTo(10, 13);
            g.lineTo(-10, 12);
            g.closePath();
            g.stroke();
            g.beginPath();
            g.moveTo(-7, -8);
            g.lineTo(8, 10);
            g.moveTo(8, -5);
            g.lineTo(-5, 11);
            g.stroke();
            g.restore();
        },
    });

    runtime.defineEnemyBehavior('shardling', {
        update: function (e, step, c) {
            stepTowardAngle(e, c.angle + Math.sin(e.orbit * 5) * 0.35, c.move);
        },
        draw: function (e, g) {
            g.save();
            g.translate(e.x, e.y);
            g.fillStyle = '#fff';
            g.beginPath();
            g.moveTo(0, -9);
            g.lineTo(7, 7);
            g.lineTo(-7, 5);
            g.closePath();
            g.fill();
            g.restore();
        },
    });

    runtime.defineEnemyBehavior('cinderling', {
        update: function (e, step, c) {
            var targetProp = null,
                propD = Infinity;
            for (var ci = 0; ci < biomeProps.length; ci++) {
                var cp = biomeProps[ci],
                    cd = Math.hypot(cp.x - e.x, cp.y - e.y);
                if (!cp.dead && !(cp.cooldown > 0) && cd < propD) {
                    targetProp = cp;
                    propD = cd;
                }
            }
            if (targetProp) {
                var ca = Math.atan2(targetProp.y - e.y, targetProp.x - e.x);
                stepTowardAngle(e, ca, c.move * 1.22);
                if (propD < targetProp.radius + e.radius + 4) {
                    triggerBiomeProp(targetProp, false);
                    e.stun = 24;
                }
            } else {
                stepTowardAngle(e, c.angle + Math.sin(e.orbit * 4) * 0.2, c.move);
            }
        },
        draw: function (e, g) {
            g.save();
            g.translate(e.x, e.y);
            g.fillStyle = '#31130c';
            g.beginPath();
            g.moveTo(-10, -8);
            g.lineTo(-4, -20);
            g.lineTo(0, -10);
            g.lineTo(5, -20);
            g.lineTo(11, -7);
            g.closePath();
            g.fill();
            g.fillStyle = '#ffd08a';
            g.beginPath();
            g.arc(-4, -2, 2, 0, TAU);
            g.arc(4, -2, 2, 0, TAU);
            g.fill();
            g.strokeStyle = '#ffb05c';
            g.lineWidth = 3;
            g.beginPath();
            g.moveTo(-7, 8);
            g.quadraticCurveTo(0, 16, 7, 8);
            g.stroke();
            g.restore();
        },
    });

    runtime.defineEnemyBehavior('frostshaper', {
        update: function (e, step, c) {
            maintainRange(e, c, 300, 470, 0);
            if (e.timer > 245) {
                e.timer = 0;
                var ia = rand(0, TAU),
                    idist = rand(125, 220),
                    ix = clamp(player.x + Math.cos(ia) * idist, -ARENA_LIMIT + 35, ARENA_LIMIT - 35),
                    iy = clamp(player.y + Math.sin(ia) * idist, -ARENA_LIMIT + 35, ARENA_LIMIT - 35);
                if (
                    biomeProps.filter(function (p) {
                        return !p.dead;
                    }).length < 8
                ) {
                    biomeProps.push(new BiomeProp(ix, iy, 'iceCrate'));
                    spawnField(ix, iy, 82, 'enemyFrost', 165);
                    addRing(ix, iy, '#8edbff', 82, 4);
                    addFloat('ICE RAISED', ix, iy - 34, '#dff7ff');
                }
                for (var fs = -1; fs <= 1; fs++) enemyShot(e, c.angle + fs * 0.24, 4.7, 1, '#8edbff');
            }
        },
        draw: function (e, g) {
            g.save();
            g.translate(e.x, e.y);
            g.strokeStyle = '#e9fbff';
            g.lineWidth = 3;
            g.beginPath();
            g.moveTo(-13, -9);
            g.lineTo(-8, -20);
            g.lineTo(0, -13);
            g.lineTo(8, -20);
            g.lineTo(13, -9);
            g.stroke();
            for (var fm = 0; fm < 6; fm++) {
                g.rotate(TAU / 6);
                g.beginPath();
                g.moveTo(4, 0);
                g.lineTo(13, 0);
                g.moveTo(9, 0);
                g.lineTo(12, -4);
                g.stroke();
            }
            g.restore();
        },
    });

    runtime.defineEnemyBehavior('iceBomber', {
        update: function (e, step, c) {
            if (e.state === 'lob') {
                e.stateTimer -= step;
                if (e.stateTimer > 6) e.aim = c.angle;
                if (e.stateTimer <= 0) {
                    e.state = 'idle';
                    e.timer = 0;
                    var flight = clamp(c.distance / 6, 36, 85);
                    bullets.push(
                        new Bullet({
                            x: e.x,
                            y: e.y,
                            angle: e.aim,
                            speed: 6,
                            damage: 1.3,
                            friendly: false,
                            color: '#b5eaff',
                            radius: 8,
                            type: 'iceBomb',
                            sourceId: 'iceBomber',
                            blast: 65,
                            life: flight,
                        }),
                    );
                    addRing(e.x, e.y, '#b8edff', 31, 2);
                }
            } else {
                maintainRange(e, c, 260, 455, 0);
                if (e.timer > 132) {
                    e.state = 'lob';
                    e.stateTimer = 31;
                    e.aim = c.angle;
                    addRing(e.x, e.y, '#a9e8ff', 42, 3);
                }
            }
        },
        draw: function (e, g) {
            g.save();
            g.translate(e.x, e.y);
            g.strokeStyle = '#e2f8ff';
            g.lineWidth = 2;
            g.beginPath();
            g.arc(0, -6, 8, 0, TAU);
            g.moveTo(-11, -16);
            g.lineTo(-7, -24);
            g.lineTo(5, -24);
            g.lineTo(11, -16);
            g.stroke();
            g.fillStyle = '#164663';
            g.fillRect(-8, -7, 16, 7);
            g.fillStyle = '#b5ebff';
            g.fillRect(-4, -15, 8, 4);
            if (e.state === 'lob') {
                g.strokeStyle = '#b8edff';
                g.beginPath();
                g.arc(0, 0, 27 + (31 - e.stateTimer) * 0.25, 0, TAU);
                g.stroke();
            }
            g.restore();
        },
    });

    runtime.defineEnemyBehavior('drownedDrummer', {
        update: function (e, step, c) {
            if (e.state === 'beat') {
                e.stateTimer -= step;
                if (e.stateTimer <= 0) {
                    e.state = 'idle';
                    e.timer = 0;
                    enemyNova(e, 9, 5.5, '#74dee9');
                    if (c.distance < 205 && player && !player.isDashing) {
                        var da = Math.atan2(player.y - e.y, player.x - e.x);
                        player.x = clamp(player.x + Math.cos(da) * 24, -ARENA_LIMIT + player.radius, ARENA_LIMIT - player.radius);
                        player.y = clamp(player.y + Math.sin(da) * 24, -ARENA_LIMIT + player.radius, ARENA_LIMIT - player.radius);
                        if (typeof player.resolveObstacles === 'function') player.resolveObstacles();
                    }
                    addRing(e.x, e.y, '#b0f2eb', 220, 5);
                }
            } else {
                maintainRange(e, c, 175, 275, 0);
                if (e.timer > 162) {
                    e.state = 'beat';
                    e.stateTimer = 48;
                    e.aim = c.angle;
                }
            }
        },
        draw: function (e, g) {
            g.save();
            g.translate(e.x, e.y);
            g.fillStyle = '#294752';
            g.fillRect(-14, -4, 28, 18);
            g.strokeStyle = '#c6f3e8';
            g.lineWidth = 3;
            g.strokeRect(-14, -4, 28, 18);
            g.beginPath();
            g.moveTo(-11, -12);
            g.lineTo(-1, 3);
            g.moveTo(10, -12);
            g.lineTo(0, 3);
            g.stroke();
            if (e.state === 'beat') {
                g.globalAlpha = 0.55;
                g.beginPath();
                g.arc(0, 0, 36 + Math.sin(visualTick * 0.15) * 5, 0, TAU);
                g.stroke();
            }
            g.restore();
        },
    });

    runtime.defineEnemyBehavior('voidMaw', {
        update: function (e, step, c) {
            e.mawSpin20 = (e.mawSpin20 || 0) + 0.065 * step;
            if (e.mawWindup20 > 0) {
                e.mawWindup20 -= step;
                if (e.mawWindup20 <= 0) {
                    e.absorbed = 0;
                    e.timer = 0;
                    sfxAt('voidCoreRupture20', e.x, e.y, 460, 110);
                    for (var vb = 0; vb < 6; vb++) {
                        enemyShot(e, (vb * TAU) / 6 + e.mawSpin20, 4.6, 1, '#d896ff');
                    }
                    addRing(e.x, e.y, '#e5b3ff', 135, 4);
                }
                return;
            }
            stepTowardAngle(e, c.angle, c.move * 0.85);
            e.absorbTimer = Math.max(0, (e.absorbTimer || 0) - step);
            if (e.absorbed < 3) {
                for (var vm = 0; vm < bullets.length; vm++) {
                    var meal = bullets[vm];
                    if (!meal || meal.dead || !meal.friendly || meal.voidBigWave20) continue;
                    var md = Math.hypot(meal.x - e.x, meal.y - e.y);
                    if (md < e.radius + 45 && md > e.radius + 26) {
                        /* Gravitational funnel bends nearby shots inward before devouring! */
                        var pullA = Math.atan2(e.y - meal.y, e.x - meal.x);
                        var spdM = Math.hypot(meal.vx || 0, meal.vy || 0) || meal.speed || 8;
                        var curA = Math.atan2(meal.vy || 0, meal.vx || 0);
                        var nextA = curA + clamp(angleDiff(pullA, curA), -0.065 * step, 0.065 * step);
                        meal.angle = nextA;
                        meal.vx = Math.cos(nextA) * spdM;
                        meal.vy = Math.sin(nextA) * spdM;
                    } else if (md <= e.radius + 26 && e.absorbTimer <= 0) {
                        meal.dead = true;
                        e.absorbed = (e.absorbed || 0) + 1;
                        e.absorbTimer = 34;
                        sfxAt('voidDevour20', e.x, e.y, 440, 100);
                        addRing(e.x, e.y, '#d896ff', 34 + e.absorbed * 9, 2.5);
                        if (e.absorbed >= 3) {
                            e.mawWindup20 = 42;
                        }
                        break;
                    }
                }
            }
            if (e.timer > 195) {
                e.timer = 0;
                for (var ms = -1; ms <= 1; ms += 2) {
                    enemyShot(e, c.angle + ms * 0.16, 4.9, 1, '#c77dff');
                }
            }
        },
        draw: function (e, g) {
            var spin = e.mawSpin20 || 0;
            var abs = e.absorbed || 0;
            var winding = (e.mawWindup20 || 0) > 0;
            g.save();
            g.translate(e.x, e.y);

            /* Gravitational Intake Vortex Swirl Arms */
            g.save();
            g.rotate(spin);
            g.strokeStyle = winding ? '#ffffff' : '#c77dff';
            g.globalAlpha = winding ? 0.65 : 0.28;
            g.lineWidth = 1.8;
            for (var sa = 0; sa < 3; sa++) {
                g.rotate(TAU / 3);
                g.beginPath();
                g.arc(6, 0, e.radius + 11, -0.55, 0.85);
                g.stroke();
            }
            g.restore();

            /* Abyssal Horizon Mouth & Serrated Obsidian Fangs */
            g.fillStyle = '#11081d';
            g.strokeStyle = winding ? '#ffe6ff' : '#e0aaff';
            g.lineWidth = 2.2;
            g.beginPath();
            g.ellipse(0, 2, 13.5, 9.5, 0, 0, TAU);
            g.fill();
            g.stroke();

            g.fillStyle = '#f3e8ff';
            for (var vt = -1; vt <= 1; vt++) {
                var fx = vt * 6.5;
                g.beginPath();
                g.moveTo(fx - 2.2, -5);
                g.lineTo(fx, 1.5);
                g.lineTo(fx + 2.2, -5);
                g.closePath();
                g.fill();
            }

            /* Orbiting Devoured Charge Orbs (1..3) */
            for (var oi = 0; oi < abs; oi++) {
                var oa = -spin * 1.6 + (oi * TAU) / Math.max(1, abs);
                var ox = Math.cos(oa) * (e.radius + 6), oy = Math.sin(oa) * (e.radius + 6);
                g.fillStyle = winding ? '#ffffff' : '#e0aaff';
                g.beginPath();
                g.arc(ox, oy, 3.2, 0, TAU);
                g.fill();
            }
            g.restore();
        },
    });

    runtime.defineEnemyBehavior('gearCourier', {
        update: function (e, step, c) {
            if (e.state === 'wind') {
                e.stateTimer -= step;
                if (e.stateTimer <= 0) {
                    e.state = 'idle';
                    e.timer = 0;
                    e.aim = c.angle;
                    e.kvx -= Math.cos(c.angle) * 8;
                    e.kvy -= Math.sin(c.angle) * 8;
                    if (
                        hazards.filter(function (h) {
                            return !h.dead && h.kind === 'gearMine';
                        }).length < 6
                    ) {
                        spawnField(e.x, e.y, 69, 'gearMine', 195);
                        addRing(e.x, e.y, '#ffd36a', 69, 2);
                    }
                }
            } else {
                stepTowardAngle(e, c.angle + Math.sin(e.orbit * 3) * 0.35, c.move);
                if (c.distance < 200 || e.timer > 116) {
                    e.state = 'wind';
                    e.stateTimer = 25;
                }
            }
        },
        draw: function (e, g) {
            g.save();
            g.translate(e.x, e.y);
            g.fillStyle = '#553b28';
            g.fillRect(-13, -9, 26, 20);
            g.strokeStyle = '#ffe6ae';
            g.lineWidth = 2;
            g.strokeRect(-13, -9, 26, 20);
            g.beginPath();
            g.arc(1, 0, 7, 0, TAU);
            g.stroke();
            g.beginPath();
            g.moveTo(1, 0);
            g.lineTo(Math.cos(e.orbit * 4) * 6, Math.sin(e.orbit * 4) * 6);
            g.stroke();
            if (e.state === 'wind') {
                g.strokeStyle = '#fff2cb';
                g.beginPath();
                g.arc(0, 0, 30, 0, TAU * (1 - e.stateTimer / 25));
                g.stroke();
            }
            g.restore();
        },
    });

    runtime.defineEnemyBehavior('rootweaver', {
        update: function (e, step, c) {
            maintainRange(e, c, 290, 440, 0);
            if (e.timer > 178) {
                e.timer = 0;
                var rx = clamp(player.x + Math.cos(c.angle) * 55, -ARENA_LIMIT + 44, ARENA_LIMIT - 44),
                    ry = clamp(player.y + Math.sin(c.angle) * 55, -ARENA_LIMIT + 44, ARENA_LIMIT - 44);
                spawnField(rx, ry, 88, 'rootTrap', 170);
                addRing(rx, ry, '#6fe38b', 88, 3);
            }
        },
        draw: function (e, g) {
            g.save();
            g.translate(e.x, e.y);
            g.strokeStyle = '#d7ffd9';
            g.lineWidth = 2;
            for (var rw = 0; rw < 6; rw++) {
                g.rotate(TAU / 6);
                g.beginPath();
                g.moveTo(5, 0);
                g.bezierCurveTo(15, -9, 18, 8, 27, Math.sin(visualTick * 0.05 + rw) * 4);
                g.stroke();
            }
            g.fillStyle = '#173b22';
            g.beginPath();
            g.arc(0, 0, 8, 0, TAU);
            g.fill();
            g.stroke();
            g.restore();
        },
    });

    runtime.defineEnemyBehavior('glassDuelist', {
        customBody: true,
        update: function (e, step, c) {
            if (e.state === 'telegraph') {
                e.stateTimer -= step;
                if (e.stateTimer > 7) e.aim = c.angle;
                if (e.stateTimer <= 0) {
                    e.state = 'dash';
                    e.stateTimer = 22;
                    addRing(e.x, e.y, '#fff', 48, 3);
                }
            } else if (e.state === 'dash') {
                stepTowardAngle(e, e.aim, 12.5 * step * rushSpeedFactor(e));
                e.stateTimer -= step;
                if (e.stateTimer <= 0) {
                    e.state = 'recover';
                    e.stateTimer = 35;
                    for (var gd = -1; gd <= 1; gd++)
                        enemyShot(e, e.aim + Math.PI + gd * 0.34, 6, 1, '#a8efff');
                }
            } else if (e.state === 'recover') {
                e.stateTimer -= step;
                if (e.stateTimer <= 0) {
                    e.state = 'idle';
                    e.timer = 0;
                }
            } else {
                stepTowardAngle(e, c.angle + Math.PI / 2, c.move * 0.65);
                if (c.distance > 310) stepTowardAngle(e, c.angle, c.move * 0.55);
                if (e.timer > 128) {
                    e.state = 'telegraph';
                    e.stateTimer = 34;
                    e.aim = c.angle;
                }
            }
        },
        draw: function (e, g) {
            g.save();
            g.translate(e.x, e.y);
            g.rotate(e.aim);
            g.strokeStyle = e.flash > 0 ? '#ffffff' : (e.elite ? '#f1c40f' : '#e6fbff');
            g.lineWidth = 2.2;
            g.beginPath();
            g.moveTo(-15, -13);
            g.lineTo(18, 13);
            g.moveTo(-15, 13);
            g.lineTo(18, -13);
            g.stroke();
            g.fillStyle = e.flash > 0 ? '#ffffff' : '#2a6f8a';
            g.beginPath();
            g.moveTo(0, -18);
            g.lineTo(14, 0);
            g.lineTo(0, 18);
            g.lineTo(-14, 0);
            g.closePath();
            g.fill();
            g.stroke();
            g.fillStyle = 'rgba(215, 250, 255, 0.45)';
            g.beginPath();
            g.moveTo(0, -15);
            g.lineTo(11, 0);
            g.lineTo(0, 4);
            g.closePath();
            g.fill();
            if (e.state === 'telegraph') {
                g.strokeStyle = e.stateTimer <= 7 ? '#ffffff' : '#a8efff';
                g.lineWidth = e.stateTimer <= 7 ? 2.5 : 2;
                g.setLineDash(e.stateTimer <= 7 ? [] : [9, 6]);
                g.beginPath();
                g.moveTo(0, 0);
                g.lineTo(310, 0);
                g.stroke();
                g.setLineDash([]);
            }
            g.restore();
        },
    });

    runtime.defineEnemyBehavior('slagKnight', {
        customBody: true,
        update: function (e, step, c) {
            if (e.state === 'charge') {
                stepTowardAngle(e, e.aim, 8.6 * step * rushSpeedFactor(e));
                e.stateTimer -= step;
                if (intervalElapsed(e, 'slagTrail', step, 9))
                    spawnField(e.x, e.y, 38, 'enemyFire', 75);
                if (e.stateTimer <= 0) {
                    e.state = 'idle';
                    e.timer = 0;
                }
            } else {
                e.aim = c.angle;
                stepTowardAngle(e, c.angle, c.move * (e.timer > 113 ? 0.35 : 1));
                if (e.timer > 145) {
                    e.state = 'charge';
                    e.stateTimer = 35;
                    e.aim = c.angle;
                    addBeam(
                        e.x,
                        e.y,
                        e.x + Math.cos(c.angle) * 300,
                        e.y + Math.sin(c.angle) * 300,
                        '#ff6a32',
                        4,
                    );
                }
            }
        },
        draw: function (e, g) {
            g.save();
            g.translate(e.x, e.y);
            g.rotate(e.aim);
            if (e.state !== 'charge' && e.timer > 113) {
                var warnAlpha = clamp((e.timer - 113) / 32, 0.2, 0.9);
                g.save();
                g.globalAlpha = warnAlpha;
                g.strokeStyle = '#ff9a52';
                g.lineWidth = 2.5;
                g.setLineDash([8, 6]);
                g.beginPath();
                g.moveTo(0, 0);
                g.lineTo(290, 0);
                g.stroke();
                g.setLineDash([]);
                g.restore();
            }
            g.fillStyle = e.flash > 0 ? '#ffffff' : '#37120c';
            g.fillRect(-13, -15, 26, 30);
            g.strokeStyle = e.elite ? '#f1c40f' : '#ffb36f';
            g.lineWidth = 3;
            g.strokeRect(-13, -15, 26, 30);
            g.beginPath();
            g.moveTo(7, -15);
            g.lineTo(20, -5);
            g.lineTo(11, 0);
            g.lineTo(22, 8);
            g.lineTo(8, 15);
            g.stroke();
            g.fillStyle = '#fff0c2';
            g.beginPath();
            g.arc(4, -5, 3, 0, TAU);
            g.fill();
            g.restore();
        },
    });

    runtime.defineEnemyBehavior('chronomancer', {
        update: function (e, step, c) {
            maintainRange(e, c, 260, 430, 0);
            if (e.timer > 155 && c.distance < 650) {
                e.timer = 0;
                var oldX = e.x,
                    oldY = e.y,
                    ta = c.angle + Math.PI + rand(-0.7, 0.7);
                e.x = clamp(player.x + Math.cos(ta) * rand(260, 360), -ARENA_LIMIT + e.radius, ARENA_LIMIT - e.radius);
                e.y = clamp(player.y + Math.sin(ta) * rand(260, 360), -ARENA_LIMIT + e.radius, ARENA_LIMIT - e.radius);
                addBeam(oldX, oldY, e.x, e.y, '#ffd36a', 5);
                for (var ct = 0; ct < 6; ct++)
                    enemyShot(e, (ct * TAU) / 6 + e.orbit, 4.8, 1, '#ffd36a');
                if (player && !player.isDashing) {
                    player.chronoHexTimer185 = Math.max(player.chronoHexTimer185 || 0, 90);
                    addRing(player.x, player.y, '#ffd36a', 58, 3);
                }
            }
        },
        draw: function (e, g) {
            g.save();
            g.translate(e.x, e.y);
            g.strokeStyle = '#fff1b2';
            g.lineWidth = 2;
            g.beginPath();
            g.arc(0, 0, 12, 0, TAU);
            g.stroke();
            g.beginPath();
            g.moveTo(0, 0);
            g.lineTo(Math.cos(e.orbit) * 10, Math.sin(e.orbit) * 10);
            g.moveTo(0, 0);
            g.lineTo(Math.cos(-e.orbit * 0.6) * 6, Math.sin(-e.orbit * 0.6) * 6);
            g.stroke();
            for (var ctm = 0; ctm < 6; ctm++) {
                g.rotate(TAU / 6);
                g.strokeRect(15, -2, 5, 4);
            }
            g.restore();
        },
    });

    runtime.defineEnemyBehavior('boneArcher', {
        update: function (e, step, c) {
            if (e.state === 'aim') {
                e.stateTimer -= step;
                if (e.stateTimer > 7) e.aim = c.angle;
                if (e.stateTimer <= 0) {
                    bullets.push(
                        new Bullet({
                            x: e.x,
                            y: e.y,
                            angle: e.aim,
                            speed: 10.5,
                            damage: 1.4,
                            friendly: false,
                            color: '#c9d1ff',
                            radius: 5,
                            life: 125,
                            type: 'moonBlade',
                            sourceId: 'boneArrow',
                        }),
                    );
                    e.state = 'idle';
                    e.timer = 0;
                }
            } else {
                maintainRange(e, c, 300, 500, 0.7);
                if (e.timer > 125) {
                    e.state = 'aim';
                    e.stateTimer = 42;
                    e.aim = c.angle;
                    addBeam(
                        e.x,
                        e.y,
                        e.x + Math.cos(c.angle) * 620,
                        e.y + Math.sin(c.angle) * 620,
                        '#c9d1ff',
                        2,
                    );
                }
            }
        },
        draw: function (e, g) {
            g.save();
            g.translate(e.x, e.y);
            g.rotate(e.aim);
            g.strokeStyle = '#f2f3ff';
            g.lineWidth = 3;
            g.beginPath();
            g.arc(1, 0, 17, -1.15, 1.15);
            g.stroke();
            g.strokeStyle = '#7f86b3';
            g.lineWidth = 1;
            g.beginPath();
            g.moveTo(8, -15);
            g.lineTo(3, 0);
            g.lineTo(8, 15);
            g.stroke();
            g.fillStyle = '#c9d1ff';
            g.beginPath();
            g.moveTo(22, 0);
            g.lineTo(10, -4);
            g.lineTo(10, 4);
            g.closePath();
            g.fill();
            if (e.state === 'aim') {
                g.strokeStyle = '#fff';
                g.setLineDash([8, 6]);
                g.beginPath();
                g.moveTo(0, 0);
                g.lineTo(420, 0);
                g.stroke();
                g.setLineDash([]);
            }
            g.restore();
        },
    });

    runtime.defineEnemyBehavior('sporeHost', {
        update: function (e, step, c) {
            maintainRange(e, c, 250, 400, 0);
            if (e.timer > 138) {
                e.timer = 0;
                var sx = clamp(player.x + rand(-55, 55), -ARENA_LIMIT, ARENA_LIMIT),
                    sy = clamp(player.y + rand(-55, 55), -ARENA_LIMIT, ARENA_LIMIT);
                spawnField(sx, sy, 72, 'enemySpore', 190);
                addRing(sx, sy, '#b6e86b', 72, 3);
            }
        },
        draw: function (e, g) {
            g.save();
            g.translate(e.x, e.y);
            g.fillStyle = '#243516';
            g.lineWidth = 3;
            for (var sph = 0; sph < 6; sph++) {
                g.rotate(TAU / 6);
                g.beginPath();
                g.ellipse(0, -14, 8, 14, 0, 0, TAU);
                g.fill();
                g.strokeStyle = '#dfff9e';
                g.stroke();
            }
            g.fillStyle = '#eaffb6';
            for (var spd = 0; spd < 5; spd++) {
                var spda = (spd * TAU) / 5 + e.orbit;
                g.beginPath();
                g.arc(Math.cos(spda) * 10, Math.sin(spda) * 10, 2.5, 0, TAU);
                g.fill();
            }
            g.restore();
        },
    });
}

DKBoot.add(45, "catalog-seed", function () {
    ENEMY_SEED = {};
    Object.keys(GAME_DATA.enemies).forEach(function (id) {
        ENEMY_SEED[id] = Object.assign({}, GAME_DATA.enemies[id]);
    });
    runtime.bindContent('enemies', ENEMY_SEED);
    ENEMY_BASE = runtime.content.enemies;
    registerClassicEnemyBehaviors();

    Enemy.prototype = Object.create(Entity.prototype);
    Enemy.prototype.constructor = Enemy;

    Enemy.prototype.updateStatus = function (step) {
        this.ballisticFlinch = Math.max(0, (this.ballisticFlinch || 0) - step);
        this.fieldSlow = 1;
        if (this.flash > 0) this.flash -= step;
        runtime.status.update(this, step);
        if (this.shardTime > 0) {
            this.shardTime -= step;
            if (this.shardTime <= 0) { this.shards = 0; this.needlePower18 = 0; }
        }
        if (this.starTime > 0) {
            this.starTime -= step;
            if (this.starTime <= 0) this.stars = 0;
        }
        if (this.nailTime > 0) {
            this.nailTime -= step;
            if (this.nailTime <= 0) this.nails = 0;
        }
        if (this.reflectCooldown > 0) this.reflectCooldown -= step;
        if (this.touchCooldown > 0) this.touchCooldown -= step;
        if (this.thermalCooldown > 0) this.thermalCooldown -= step;
        if (this.skillSlowUntil19 > gameTimeMs)
            this.fieldSlow = Math.min(this.fieldSlow == null ? 1 : this.fieldSlow, this.skillSlowFactor19 || 0.58);
        if (this.bubbleTimer > 0) {
            this.bubbleTimer = Math.max(0, this.bubbleTimer - step);
            if (this.bubbleTimer <= 0) this.bubbleWard = false;
        }
        if (this.bubbleRegenTimer > 0 && !this.dead) {
            var regenStep = Math.min(step, this.bubbleRegenTimer);
            this.bubbleRegenTimer = Math.max(0, this.bubbleRegenTimer - step);
            this.hp = Math.min(this.maxHp, this.hp + (2 / 120) * regenStep);
            this.bubbleRegenTick = (this.bubbleRegenTick || 0) + step;
            if (this.bubbleRegenTick >= 35) {
                this.bubbleRegenTick = 0;
                addParticles(this.x, this.y, '#7dffb3', 2, 1.6);
            }
        }
    };

    Enemy.prototype.update = function (step) {
        var prevEnemyX185 = this.x,
            prevEnemyY185 = this.y;
        enemyMovement: {
            if (this.kvx || this.kvy) {
                this.x = clamp(
                    this.x + this.kvx * step,
                    -ARENA_LIMIT + this.radius,
                    ARENA_LIMIT - this.radius,
                );
                this.y = clamp(
                    this.y + this.kvy * step,
                    -ARENA_LIMIT + this.radius,
                    ARENA_LIMIT - this.radius,
                );
                var friction = Math.pow(0.78, step);
                this.kvx *= friction;
                this.kvy *= friction;
                if (Math.abs(this.kvx) + Math.abs(this.kvy) < 0.12) {
                    this.kvx = 0;
                    this.kvy = 0;
                }
            }
            this.knockRecovery = Math.max(0, (this.knockRecovery || 0) - step);
            this.updateStatus(step);
            if (this.dead || this.stun > 0) break enemyMovement;
            if (inSnowbank(this.x, this.y)) this.fieldSlow = Math.min(this.fieldSlow, 0.76);
            var pursuit18 = rewindPursuit18(this) || player,
                dx = pursuit18.x - this.x,
                dy = pursuit18.y - this.y,
                d = Math.hypot(dx, dy) || 1,
                a = Math.atan2(dy, dx);
            if (hazards.length) {
                for (var fh = 0; fh < hazards.length; fh++) {
                    var field = hazards[fh];
                    if (field.dead) continue;
                    var fm = runtime.content.fieldModels[field.kind],
                        affectsEnemy = field.kind === 'glyph' || (fm && typeof fm.onEnemyInside === 'function');
                    if (!affectsEnemy) continue;
                    var fr = field.radius || 0;
                    if (withinRadius(this.x, this.y, field.x, field.y, fr)) {
                        runtime.fields.enemyPresence(field, this);
                        if (field.kind === 'glyph') this.fieldSlow = 1.32;
                    }
                }
            }
            var momentum = Math.hypot(this.kvx || 0, this.kvy || 0),
                knockSlow =
                    this.knockRecovery > 0 || momentum > 0.8
                        ? Math.max(0.14, 1 - Math.min(0.86, this.knockRecovery * 0.11 + momentum * 0.045))
                        : 1;
            var slow =
                (this.freeze > 0 ? 0.48 : 1) * this.fieldSlow * (worldSlowTimer > 0 ? 0.48 : 1) * knockSlow * cameraSlowFactor18(this) * chalkSlowFactor18(this);
            var shadowSpeed20 = (currentBiome && currentBiome.hazard === 'catacomb' && !this.catacombLit20 && !this.trialDummy) ? 1.18 : 1;
            var move = this.speed * slow * shadowSpeed20 * step;
            this.timer += step;
            this.orbit += 0.018 * step;

            var ctxObj = Enemy._updateCtx || (Enemy._updateCtx = { dx: 0, dy: 0, distance: 0, angle: 0, move: 0, slow: 1 });
            ctxObj.dx = dx;
            ctxObj.dy = dy;
            ctxObj.distance = d;
            ctxObj.angle = a;
            ctxObj.move = move;
            ctxObj.slow = slow;
            runtime.enemies.update(this, step, ctxObj);

            if (this.dead) break enemyMovement;
            this.resolveObstacles();
            this.x = clamp(this.x, -ARENA_LIMIT, ARENA_LIMIT);
            this.y = clamp(this.y, -ARENA_LIMIT, ARENA_LIMIT);
            if (pursuit18 !== player && Math.hypot(this.x - pursuit18.x, this.y - pursuit18.y) < this.radius + pursuit18.radius && this.touchCooldown <= 0) {
                rewindDecoyHit18(pursuit18, 1);
                this.touchCooldown = 24;
            }
            if (Math.hypot(this.x - player.x, this.y - player.y) < this.radius + player.radius && this.touchCooldown <= 0) {
                player.hit(1, this.kind);
                this.touchCooldown = 48;
                if (this.kind === 'leech' && !player.isDashing) this.hp = Math.min(this.maxHp, this.hp + 6);
            }
        }
        if (this.bellWallTime > 0 && !this.dead) {
            this.bellWallTime -= step;
            var nearWall =
                Math.abs(this.x) > ARENA_LIMIT - this.radius - 7 ||
                Math.abs(this.y) > ARENA_LIMIT - this.radius - 7;
            for (var i = 0; !nearWall && i < obstacles.length; i++) {
                var o = obstacles[i];
                if (withinRadius(this.x, this.y, o.x, o.y, this.radius + o.radius + 5)) nearWall = true;
            }
            if (nearWall && !(this.bellWallCooldown > 0)) {
                this.bellWallTime = 0;
                this.bellWallCooldown = 80;
                this.stun = Math.max(this.stun, 42);
                arsenalImpact(this.x, this.y, 'bell', '#ffe7b1', 43);
                addFloat('WALL STAGGER', this.x, this.y - 31, '#ffe3ab');
            }
        }
        this.bellWallCooldown = Math.max(0, (this.bellWallCooldown || 0) - step);
        if (step > 0) {
            var tvx185 = clamp((this.x - prevEnemyX185) / step, -4, 4),
                tvy185 = clamp((this.y - prevEnemyY185) / step, -4, 4),
                tmix185 = 1 - Math.exp(-0.4 * step);
            this.throwVelocityX185 = (this.throwVelocityX185 || 0) + (tvx185 - (this.throwVelocityX185 || 0)) * tmix185;
            this.throwVelocityY185 = (this.throwVelocityY185 || 0) + (tvy185 - (this.throwVelocityY185 || 0)) * tmix185;
        }
    };

    Enemy.prototype.blocks = function (b) {
        if (this.kind === 'prism' && b.friendly && this.reflectCooldown <= 0 && b.sourceId !== 'riftRail') {
            this.reflectCooldown = 105;
            addRing(this.x, this.y, '#e9fbff', 55, 4);
            return true;
        }
        if (this.kind === 'tank') {
            if (this.shieldHp <= 0 || !b.friendly || b.sourceId === 'riftRail') return false;
            if ((this.speed === 0 && this.maxHp >= 1000) || this.trialDummy) return false;
            var incomingTank = Math.atan2(b.y - this.y, b.x - this.x),
                armorAngle = this.armorOrbitAngle != null ? this.armorOrbitAngle : this.aim;
            return Math.abs(angleDiff(incomingTank, armorAngle)) < 0.92;
        }
        if (this.kind !== 'shield' || this.shieldHp <= 0 || b.sourceId === 'riftRail') return false;
        var incoming = Math.atan2(b.y - this.y, b.x - this.x);
        return Math.abs(angleDiff(incoming, this.aim)) < 1.15;
    };

    Enemy.prototype.hasCustomBody20 = function () {
        var beh = runtime.content && runtime.content.enemyBehaviors && runtime.content.enemyBehaviors[this.kind];
        var base = ENEMY_BASE && ENEMY_BASE[this.kind];
        return !!((beh && beh.customBody) || (base && base.customBody));
    };

    Enemy.prototype.drawShadowAndElite20 = function () {
        var beh = runtime.content && runtime.content.enemyBehaviors && runtime.content.enemyBehaviors[this.kind];
        var sScale = (beh && beh.shadowScale != null) ? beh.shadowScale : 1;
        var sOffY = (beh && beh.shadowOffsetY != null) ? beh.shadowOffsetY : this.radius * 0.94;
        ctx.save();
        ctx.translate(this.x, this.y);
        if (sScale > 0) {
            ctx.fillStyle = 'rgba(0,0,0,.32)';
            ctx.beginPath();
            ctx.ellipse(0, sOffY, this.radius * sScale, this.radius * 0.38 * sScale, 0, 0, TAU);
            ctx.fill();
        }
        if (this.elite) {
            if (runtimeSettings.graphicsGlow) {
                if (runtime.legendaryArt184 && typeof runtime.legendaryArt184.drawGlowStamp === 'function') {
                    runtime.legendaryArt184.drawGlowStamp(ctx, 0, 0, this.radius * 1.9, '#f1c40f', 0.32);
                } else {
                    ctx.fillStyle = 'rgba(241,196,15,.16)';
                    ctx.beginPath();
                    ctx.arc(0, 0, this.radius + 6, 0, TAU);
                    ctx.fill();
                }
            }
            ctx.strokeStyle = 'rgba(241, 196, 15, 0.72)';
            ctx.lineWidth = 2.0;
            ctx.setLineDash([6, 5]);
            ctx.beginPath();
            ctx.ellipse(0, sOffY * 0.65, this.radius * 1.12, this.radius * 0.56, 0, 0, TAU);
            ctx.stroke();
            ctx.setLineDash([]);
        }
        ctx.restore();
    };

    Enemy.prototype.draw = function () {
        if (currentBiome && currentBiome.hazard === 'catacomb' && this.catacombLit20 && !this.hidden) {
            ctx.save();
            ctx.strokeStyle = 'rgba(255, 206, 118, 0.56)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius + 5, 0, TAU);
            ctx.stroke();
            ctx.restore();
        }
        var hasBallisticFlinch185 = this.ballisticFlinch > 0 && !this.hidden;
        if (hasBallisticFlinch185) {
            var flinchEnvelope185 = Math.sin((1 - this.ballisticFlinch / 8) * Math.PI),
                flinchAngle185 = this.ballisticFlinchAngle || 0,
                flinchDistance185 = flinchEnvelope185 * this.ballisticFlinchStrength;
            ctx.save();
            ctx.translate(
                this.x + Math.cos(flinchAngle185) * flinchDistance185,
                this.y + Math.sin(flinchAngle185) * flinchDistance185,
            );
            ctx.rotate(Math.sin(flinchAngle185) * flinchEnvelope185 * 0.045);
            ctx.translate(-this.x, -this.y);
        }
        try {
            enemyBody: {
                if (this.hidden) {
                    ctx.save();
                    ctx.translate(this.x, this.y);
                    ctx.strokeStyle = '#62c370';
                    ctx.lineWidth = 3;
                    ctx.globalAlpha = 0.65;
                    ctx.beginPath();
                    ctx.ellipse(0, 7, this.radius + 7, 7, 0, 0, TAU);
                    ctx.stroke();
                    for (var br = 0; br < 4; br++) {
                        ctx.rotate(TAU / 4);
                        ctx.beginPath();
                        ctx.moveTo(7, 0);
                        ctx.lineTo(this.radius + 12, 0);
                        ctx.stroke();
                    }
                    ctx.restore();
                    break enemyBody;
                }
                var kbSpeed19 = Math.hypot(this.kvx || 0, this.kvy || 0);
                if (kbSpeed19 > 2.4 && !this.dead) {
                    var kbAngle19 = Math.atan2(this.kvy || 0, this.kvx || 0),
                        smearLen19 = Math.min(28, kbSpeed19 * 2.6);
                    ctx.save();
                    ctx.translate(this.x, this.y);
                    ctx.rotate(kbAngle19);
                    ctx.globalAlpha = Math.min(0.42, (kbSpeed19 - 2.0) * 0.055);
                    ctx.fillStyle = this.flash > 0 ? '#ffffff' : (this.color || '#dfe6e9');
                    ctx.beginPath();
                    ctx.ellipse(-smearLen19 * 0.55, 0, Math.max(this.radius * 0.75, smearLen19 * 0.7), this.radius * 0.68, 0, 0, TAU);
                    ctx.fill();
                    ctx.restore();
                }
                var isCustomBody20 = this.hasCustomBody20();
                if (isCustomBody20) this.drawShadowAndElite20();
                else this.drawBody();
                runtime.enemies.draw(this, ctx);
                if (this.flash > 0 && !this.dead) {
                    ctx.save();
                    ctx.translate(this.x, this.y);
                    ctx.globalCompositeOperation = 'lighter';
                    var flashAlpha20 = clamp(this.flash / 5, 0.25, 0.72);
                    if (isCustomBody20) {
                        if (runtime.legendaryArt184 && typeof runtime.legendaryArt184.drawGlowStamp === 'function') {
                            runtime.legendaryArt184.drawGlowStamp(ctx, 0, 0, this.radius * 1.45, '#ffffff', flashAlpha20 * 0.85);
                        } else {
                            var fg20 = ctx.createRadialGradient(0, 0, 1, 0, 0, this.radius * 1.15);
                            fg20.addColorStop(0, 'rgba(255,255,255,' + (flashAlpha20 * 0.75).toFixed(3) + ')');
                            fg20.addColorStop(1, 'rgba(255,255,255,0)');
                            ctx.fillStyle = fg20;
                            ctx.beginPath();
                            ctx.arc(0, 0, this.radius * 1.15, 0, TAU);
                            ctx.fill();
                        }
                    } else {
                        ctx.globalAlpha = flashAlpha20;
                        ctx.fillStyle = '#ffffff';
                        ctx.beginPath();
                        ctx.arc(0, 0, this.radius * 0.96, 0, TAU);
                        ctx.fill();
                    }
                    ctx.restore();
                }
                ctx.save();
                ctx.translate(this.x, this.y);
                if (this.curse > 0) {
                    ctx.strokeStyle = '#9b4dff';
                    ctx.lineWidth = 2;
                    ctx.rotate(visualTick * 0.025);
                    for (var cr = 0; cr < 5; cr++) {
                        ctx.rotate(TAU / 5);
                        ctx.beginPath();
                        ctx.moveTo(this.radius + 3, 0);
                        ctx.quadraticCurveTo(this.radius + 9, -5, this.radius + 13, 0);
                        ctx.stroke();
                    }
                }
                if (this.poison > 0) {
                    ctx.strokeStyle = '#b6e86b';
                    ctx.lineWidth = 2;
                    for (var poi = 0; poi < 4; poi++) {
                        var poia = visualTick * 0.02 + (poi * TAU) / 4;
                        ctx.beginPath();
                        ctx.arc(
                            Math.cos(poia) * (this.radius + 8),
                            Math.sin(poia) * (this.radius + 8),
                            2.5,
                            0,
                            TAU,
                        );
                        ctx.stroke();
                    }
                }
                if (this.shards > 0) {
                    ctx.fillStyle = '#7ed6df';
                    for (var sh = 0; sh < this.shards; sh++) {
                        var sha = -0.7 + sh * 0.7;
                        ctx.save();
                        ctx.rotate(sha);
                        ctx.beginPath();
                        ctx.moveTo(this.radius - 2, -2);
                        ctx.lineTo(this.radius + 10, 0);
                        ctx.lineTo(this.radius - 2, 2);
                        ctx.fill();
                        ctx.restore();
                    }
                }
                if (this.stars > 0) {
                    ctx.fillStyle = '#dbe4ff';
                    for (var es = 0; es < 3 && es < this.stars; es++) {
                        var esa = visualTick * 0.02 + (es * TAU) / 3;
                        ctx.beginPath();
                        ctx.arc(
                            Math.cos(esa) * (this.radius + 8),
                            Math.sin(esa) * (this.radius + 8),
                            2.5,
                            0,
                            TAU,
                        );
                        ctx.fill();
                    }
                }
                ctx.restore();
            }
            if (this.bubbleWard && this.bubbleTimer > 0 && !this.dead && !this.hidden) {
                ctx.save();
                ctx.translate(this.x, this.y);
                var bubR = this.radius + 7 + Math.sin(visualTick * 0.12 + this.id) * 1.5;
                ctx.fillStyle = 'rgba(116, 232, 255, 0.18)';
                ctx.strokeStyle = '#9df5ff';
                ctx.lineWidth = 2.2;
                ctx.beginPath();
                ctx.arc(0, 0, bubR, 0, TAU);
                ctx.fill();
                ctx.stroke();
                ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
                ctx.beginPath();
                ctx.ellipse(-bubR * 0.36, -bubR * 0.36, bubR * 0.24, bubR * 0.12, -0.6, 0, TAU);
                ctx.fill();
                ctx.restore();
            }
            if (this.oathTime > 0 && !this.dead) {
                ctx.save();
                ctx.translate(this.x, this.y - this.radius - 13);
                ctx.globalAlpha = 0.68 + 0.2 * Math.sin(visualTick * 0.08);
                ctx.shadowBlur = 0;
                ctx.strokeStyle = '#ffe2a0';
                ctx.lineWidth = 1.5;
                ctx.strokeRect(-7, -7, 14, 14);
                ctx.beginPath();
                ctx.moveTo(-4, 0);
                ctx.lineTo(4, 0);
                ctx.moveTo(0, -4);
                ctx.lineTo(0, 4);
                ctx.stroke();
                ctx.restore();
            }
            runtime.enemies.drawOverlays(this, ctx);
        } finally {
            if (hasBallisticFlinch185) ctx.restore();
        }
    };
});

DKBoot.add(55, "ice-bomber", function () {
    runtime.defineProjectileRenderer('iceBomber', {
        draw: function (b, g) {
            var lift = Math.sin(Math.PI * Math.min(1, b.age / Math.max(1, b.age + b.life))) * 17;
            g.save();
            g.rotate(-Math.atan2(b.vy, b.vx));
            g.fillStyle = 'rgba(2,10,20,.27)';
            g.beginPath();
            g.ellipse(0, 5, 11, 4, 0, 0, TAU);
            g.fill();
            g.translate(0, -lift);
            g.rotate(b.age * 0.12);
            g.fillStyle = '#205677';
            g.beginPath();
            g.arc(0, 0, 9, 0, TAU);
            g.fill();
            g.strokeStyle = '#d5f7ff';
            g.lineWidth = 2;
            g.stroke();
            g.beginPath();
            g.moveTo(-7, 0);
            g.lineTo(7, 0);
            g.moveTo(0, -7);
            g.lineTo(0, 7);
            g.stroke();
            g.fillStyle = '#fff';
            g.beginPath();
            g.arc(0, 0, 2.5, 0, TAU);
            g.fill();
            g.restore();
        },
    });
});

/* === src/content/enemies/wayfarers.js === */
/* content/enemies/wayfarers.js — data, mechanics, and static art belong to this content family. */
'use strict';



function wayfarerStepToward(e, angle, amount) {
    e.x += Math.cos(angle) * amount;
    e.y += Math.sin(angle) * amount;
}

function wayfarerSpace(e, c, near, far, strafe) {
    if (c.distance < near) wayfarerStepToward(e, c.angle + Math.PI, c.move);
    else if (c.distance > far) wayfarerStepToward(e, c.angle, c.move);
    else if (strafe) wayfarerStepToward(e, c.angle + Math.PI / 2, c.move * strafe);
}

function wayfarerWind(e, duration, opts) {
    e.state = 'wind172';
    e.stateTimer = duration;
    e.windDuration172 = duration;
    e.aim = opts.angle;
    e.intent172 = pushEffect({
        type: 'wayfarerIntent',
        owner: e,
        life: 1,
        x: e.x,
        y: e.y,
        angle: opts.angle,
        length: opts.length || 360,
        width: opts.width || 12,
        color: opts.color || e.color,
        lanes: opts.lanes || [0],
        targetX: opts.targetX,
        targetY: opts.targetY,
        targetRadius: opts.targetRadius || 0,
        blinkX: opts.blinkX,
        blinkY: opts.blinkY,
    });
}

function wayfarerWindReady(e, step) {
    e.stateTimer -= step;
    if (e.stateTimer > 0) return false;
    // Heavy effect activity can evict an old effect. Never fire a ranged
    // attack whose persistent warning was evicted from the visible list.
    if (!e.intent172 || effects.indexOf(e.intent172) < 0) {
        e.state = 'idle';
        e.timer = 0;
        return false;
    }
    e.intent172.life = 0;
    return true;
}

function wayfarerRecover(e, frames) {
    e.state = 'recover172';
    e.stateTimer = frames;
    e.timer = 0;
}

function wayfarerRecovering(e, step) {
    if (e.state !== 'recover172') return false;
    e.stateTimer -= step;
    if (e.stateTimer <= 0) {
        e.state = 'idle';
        e.timer = 0;
    }
    return true;
}

function wayfarerShot(e, angle, speed, damage, color, source, opts) {
    var runSpeed = player && player.runModifiers185 && Number.isFinite(player.runModifiers185.enemySpeedPct)
        ? clamp(player.runModifiers185.enemySpeedPct / 100, 0.5, 2)
        : 1;
    var haste = (player && player.pacts.hasteCovenant ? 1.15 : 1) * (0.5 + 0.5 * runSpeed);
    var shot = new Bullet(
        Object.assign(
            {
                x: e.x,
                y: e.y,
                angle: angle,
                speed: speed * haste,
                damage: damage,
                friendly: false,
                color: color,
                radius: 4.5,
                life: 150,
                sourceId: source,
            },
            opts || {},
        ),
    );
    bullets.push(shot);
    return shot;
}

function wayfarerFieldCount(kind) {
    var count = 0;
    for (var i = 0; i < hazards.length; i++)
        if (!hazards[i].dead && hazards[i].kind === kind) count++;
    return count;
}

function drawWayfarerEnemy(e, g) {
    var wind = e.state === 'wind172',
        phase = wind ? 1 - e.stateTimer / e.windDuration172 : 0;
    var t = visualTick,
        r = e.radius;
    g.save();
    g.translate(e.x, e.y);
    g.lineJoin = 'round';
    g.lineCap = 'round';
    g.strokeStyle = e.flash > 0 ? '#fff' : '#effcff';
    g.lineWidth = 2;
    if (e.kind === 'arcSkimmer') {
        g.rotate(e.aim || e.orbit * 0.2);
        var wing = 25 + Math.sin(t * 0.1 + e.id) * 4 + phase * 5;
        g.fillStyle = '#164955';
        g.beginPath();
        g.moveTo(18, 0);
        g.lineTo(-3, -wing);
        g.quadraticCurveTo(-8, -8, -17, -4);
        g.lineTo(-17, 4);
        g.quadraticCurveTo(-8, 8, -3, wing);
        g.closePath();
        g.fill();
        g.stroke();
        g.strokeStyle = '#72e7ff';
        g.beginPath();
        g.moveTo(-26, 0);
        g.lineTo(-15, -4);
        g.lineTo(-7, 3);
        g.lineTo(8, 0);
        g.stroke();
        g.fillStyle = '#faffff';
        g.beginPath();
        g.arc(7, 0, 3, 0, TAU);
        g.fill();
    } else if (e.kind === 'coilSentinel') {
        g.fillStyle = '#172640';
        g.beginPath();
        g.roundRect(-13, -22, 26, 37, 5);
        g.fill();
        g.stroke();
        g.strokeStyle = '#c4e7ff';
        for (var coil = 0; coil < 4; coil++) {
            g.beginPath();
            g.ellipse(0, -10 + coil * 6, 18, 4, 0, 0, TAU);
            g.stroke();
        }
        g.fillStyle = wind ? '#fff' : '#a3e3ff';
        g.beginPath();
        g.arc(0, -10, 4 + phase * 3, 0, TAU);
        g.fill();
        g.beginPath();
        g.moveTo(-11, 15);
        g.lineTo(-17, 24);
        g.moveTo(11, 15);
        g.lineTo(17, 24);
        g.stroke();
        g.beginPath();
        g.moveTo(-7, -22);
        g.lineTo(-11, -30);
        g.moveTo(7, -22);
        g.lineTo(11, -30);
        g.stroke();
    } else if (e.kind === 'duneStalker') {
        g.rotate(e.aim || 0);
        g.fillStyle = '#6c492c';
        g.beginPath();
        g.moveTo(22, 0);
        g.lineTo(4, -14);
        g.lineTo(-15, -10);
        g.lineTo(-24, 0);
        g.lineTo(-15, 10);
        g.lineTo(4, 14);
        g.closePath();
        g.fill();
        g.stroke();
        g.strokeStyle = '#efc98b';
        for (var fin = 0; fin < 3; fin++) {
            g.beginPath();
            g.moveTo(-13 + fin * 9, -11);
            g.lineTo(-8 + fin * 9, -22 + (fin % 2) * 5);
            g.lineTo(-3 + fin * 9, -11);
            g.stroke();
        }
        g.fillStyle = '#fff0c7';
        g.beginPath();
        g.arc(10, -5, 2.5, 0, TAU);
        g.arc(10, 5, 2.5, 0, TAU);
        g.fill();
        if (wind) {
            g.globalAlpha = 0.35;
            g.strokeStyle = '#f0d5a6';
            g.beginPath();
            g.ellipse(0, 3, 25 + Math.sin(t * 0.12) * 3, 17, 0, 0, TAU);
            g.stroke();
        }
    } else if (e.kind === 'mirageArcher') {
        for (var echo = -1; echo <= 1; echo += 2) {
            g.save();
            g.translate(echo * (25 + Math.sin(t * 0.06) * 3), 2);
            g.globalAlpha = 0.18;
            g.fillStyle = '#ffdfa8';
            g.beginPath();
            g.moveTo(0, -21);
            g.lineTo(12, 13);
            g.lineTo(-12, 13);
            g.closePath();
            g.fill();
            g.restore();
        }
        g.fillStyle = '#60483c';
        g.beginPath();
        g.moveTo(0, -22);
        g.lineTo(16, 15);
        g.lineTo(-16, 15);
        g.closePath();
        g.fill();
        g.stroke();
        g.fillStyle = '#ffe7bb';
        g.beginPath();
        g.ellipse(0, -5, 8, 5, 0, 0, TAU);
        g.fill();
        g.rotate(e.aim || 0);
        g.strokeStyle = '#f5d59f';
        g.beginPath();
        g.arc(4, 0, 19, -1.1, 1.1);
        g.stroke();
        g.lineWidth = 1;
        g.beginPath();
        g.moveTo(12, -17);
        g.lineTo(2 - phase * 4, 0);
        g.lineTo(12, 17);
        g.stroke();
    } else if (e.kind === 'tideSkater') {
        g.rotate(e.aim || 0);
        var spread = 24 + Math.sin(t * 0.11 + e.id) * 4 - phase * 8;
        g.fillStyle = 'rgba(35,112,118,.94)';
        g.beginPath();
        g.moveTo(18, 0);
        g.quadraticCurveTo(2, -spread * 1.6, -18, -spread);
        g.quadraticCurveTo(-7, 0, -18, spread);
        g.quadraticCurveTo(2, spread * 1.6, 18, 0);
        g.fill();
        g.stroke();
        for (var tentacle = -1; tentacle <= 1; tentacle++) {
            g.beginPath();
            g.moveTo(-10, tentacle * 7);
            g.bezierCurveTo(
                -22,
                tentacle * 11,
                -24,
                tentacle * 4 + Math.sin(t * 0.13) * 6,
                -35,
                tentacle * 6,
            );
            g.stroke();
        }
        g.fillStyle = '#c7ffec';
        g.beginPath();
        g.arc(5, 0, 4, 0, TAU);
        g.fill();
    } else if (e.kind === 'pearlSentry') {
        g.fillStyle = '#40395e';
        g.beginPath();
        g.moveTo(-22, 12);
        g.quadraticCurveTo(-22, -15 - phase * 10, 0, -20 - phase * 12);
        g.quadraticCurveTo(22, -15 - phase * 10, 22, 12);
        g.closePath();
        g.fill();
        g.stroke();
        g.strokeStyle = '#ceb8f4';
        for (var rib = -2; rib <= 2; rib++) {
            g.beginPath();
            g.moveTo(0, 12);
            g.quadraticCurveTo(rib * 5, -5, rib * 8, -13 - (2 - Math.abs(rib)) * 4 - phase * 8);
            g.stroke();
        }
        g.fillStyle = '#ede5ff';
        g.beginPath();
        g.ellipse(0, 11, 21, 7, 0, 0, TAU);
        g.fill();
        g.stroke();
        g.fillStyle = '#fffaff';
        g.beginPath();
        g.arc(0, 4 - phase * 2, 5 + phase * 2, 0, TAU);
        g.fill();
        g.strokeStyle = '#fff';
        g.globalAlpha = 0.7;
        g.beginPath();
        g.arc(0, 4, 10 + Math.sin(t * 0.08) * 2, -0.5, 2.3);
        g.stroke();
    } else if (e.kind === 'glassMoth') {
        var flap = 0.6 + Math.sin(t * 0.14 + e.id) * 0.22;
        for (var side = -1; side <= 1; side += 2) {
            g.save();
            g.scale(side, 1);
            g.fillStyle = '#694555';
            g.beginPath();
            g.moveTo(2, -7);
            g.lineTo(29 * flap, -22);
            g.lineTo(30 * flap, 0);
            g.lineTo(20 * flap, 18);
            g.lineTo(3, 7);
            g.closePath();
            g.fill();
            g.stroke();
            g.strokeStyle = '#efbfd6';
            g.beginPath();
            g.moveTo(3, -6);
            g.lineTo(26 * flap, 1);
            g.lineTo(7, 10);
            g.lineTo(20 * flap, -13);
            g.stroke();
            g.restore();
        }
        g.fillStyle = '#ffddd2';
        g.beginPath();
        g.ellipse(0, 0, 4, 15, 0, 0, TAU);
        g.fill();
        g.beginPath();
        g.moveTo(-2, -11);
        g.lineTo(-9, -21);
        g.moveTo(2, -11);
        g.lineTo(9, -21);
        g.stroke();
    } else if (e.kind === 'theBubble') {
        var wobbleX = 1 + Math.sin(t * 0.1 + e.id) * 0.08 + phase * 0.12,
            wobbleY = 1 - Math.sin(t * 0.1 + e.id) * 0.08 + phase * 0.12;
        g.scale(wobbleX, wobbleY);
        g.fillStyle = 'rgba(42, 168, 214, 0.34)';
        g.strokeStyle = '#b8f7ff';
        g.lineWidth = 2.4;
        g.beginPath();
        g.arc(0, 0, r + 2, 0, TAU);
        g.fill();
        g.stroke();
        g.strokeStyle = '#74e8ff';
        g.lineWidth = 1.6;
        for (var bo = 0; bo < 3; bo++) {
            var boa = (bo * TAU) / 3 + t * 0.045;
            g.beginPath();
            g.arc(Math.cos(boa) * (r * 0.55), Math.sin(boa) * (r * 0.55), 4.5, 0, TAU);
            g.stroke();
        }
        g.fillStyle = '#ffffff';
        g.beginPath();
        g.ellipse(-r * 0.34, -r * 0.34, r * 0.28, r * 0.14, -0.65, 0, TAU);
        g.fill();
        g.fillStyle = '#dffbff';
        g.beginPath();
        g.arc(0, 0, 5 + Math.sin(t * 0.14) * 1.2, 0, TAU);
        g.fill();
    }
    if (wind) {
        g.strokeStyle = '#fff0d0';
        g.globalAlpha = 0.85;
        g.lineWidth = 2;
        g.beginPath();
        g.arc(0, 0, r + 9, -Math.PI / 2, -Math.PI / 2 + phase * TAU);
        g.stroke();
    }
    g.restore();
}

DKBoot.add(100, "wayfarer", function () {
(WAYFARER_ENEMIES = {
    arcSkimmer: {
        name: 'Arc Skimmer',
        color: '#70dfe9',
        radius: 15,
        hp: 20,
        speed: 1.85,
        desc: 'A storm kite that sidesteps, opens its wings, then sends two electric darts along marked lanes.',
    },
    coilSentinel: {
        name: 'Coil Sentinel',
        color: '#89b8ff',
        radius: 19,
        hp: 31,
        speed: 0.82,
        desc: 'A walking capacitor that locks a straight shot before firing a bright electric lance. Move across its marked lane.',
    },
    duneStalker: {
        name: 'Dune Stalker',
        color: '#dfad63',
        radius: 17,
        hp: 25,
        speed: 1.25,
        desc: 'A sand swimmer that crouches, marks a fixed route, and bursts past you. Its recovery leaves it exposed.',
    },
    mirageArcher: {
        name: 'Mirage Archer',
        color: '#f7cf93',
        radius: 15,
        hp: 23,
        speed: 1.05,
        desc: 'A desert illusionist that marks three arrow lanes and its sideways escape before shooting and blinking.',
    },
    tideSkater: {
        name: 'Tide Skater',
        color: '#78e2de',
        radius: 16,
        hp: 21,
        speed: 1.28,
        desc: 'A luminous jellyray that gathers its fins, propels itself along a fixed route, and sheds two sideways pearls.',
    },
    pearlSentry: {
        name: 'Pearl Sentry',
        color: '#d4c8f8',
        radius: 19,
        hp: 30,
        speed: 0.75,
        desc: 'A traveling clam that opens slowly and releases a four-pearl fan. The center lane stays clear.',
    },
    glassMoth: {
        name: 'Glass Moth',
        color: '#efadcc',
        radius: 15,
        hp: 22,
        speed: 1.12,
        desc: 'A stained-glass moth that drops a seed at a marked place. Leave its circle before it cracks into four slow shards.',
    },
    theBubble: {
        name: 'The Bubble',
        color: '#74e8ff',
        radius: 17,
        hp: 24,
        speed: 1.18,
        desc: 'Grants an ally a protective bubble every second that reduces damage by 90%, lasts 6 seconds, pops in an explosion after one hit, and heals nearby allies for 2 HP over 2 seconds.',
    },
});

Object.keys(WAYFARER_ENEMIES).forEach(function (id) {
    WAYFARER_ENEMIES[id].expansion = '1.7.2';
    WAYFARER_ENEMIES[id].customBody = true;
    runtime.register('enemies', id, WAYFARER_ENEMIES[id]);
});
});

DKBoot.add(102, "arc-skimmer-dart", function () {
runtime.defineProjectileRenderer('arcSkimmerDart', {
    draw: function () {
        if (runtimeSettings.graphicsGlow && runtime.legendaryArt184 && typeof runtime.legendaryArt184.drawGlowStamp === 'function') {
            runtime.legendaryArt184.drawGlowStamp(ctx, 0, 0, 12, '#77eafa', 0.45);
        }
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#e6ffff';
        ctx.beginPath();
        ctx.moveTo(11, 0);
        ctx.lineTo(0, -3);
        ctx.lineTo(-5, -1);
        ctx.lineTo(-10, -4);
        ctx.lineTo(-2, 4);
        ctx.lineTo(3, 1);
        ctx.closePath();
        ctx.fill();
    },
});

/* coil-sentinel-lance */
runtime.defineProjectileRenderer('coilSentinelLance', {
    draw: function (b) {
        ctx.strokeStyle = b.color;
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-18, 0);
        ctx.lineTo(14, 0);
        ctx.stroke();
        ctx.strokeStyle = '#f2feff';
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        ctx.moveTo(-19, 0);
        ctx.lineTo(-9, -3);
        ctx.lineTo(-1, 3);
        ctx.lineTo(7, -3);
        ctx.lineTo(17, 0);
        ctx.stroke();
    },
});

/* mirage-archer-arrow */
runtime.defineProjectileRenderer('mirageArcherArrow', {
    draw: function () {
        ctx.strokeStyle = '#fff2c9';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-12, 0);
        ctx.lineTo(10, 0);
        ctx.stroke();
        ctx.fillStyle = '#ffce85';
        ctx.beginPath();
        ctx.moveTo(15, 0);
        ctx.lineTo(5, -5);
        ctx.lineTo(7, 0);
        ctx.lineTo(5, 5);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#9a7549';
        ctx.beginPath();
        ctx.moveTo(-6, 0);
        ctx.lineTo(-12, -4);
        ctx.moveTo(-6, 0);
        ctx.lineTo(-12, 4);
        ctx.stroke();
    },
});

/* tide-skater-pearl */
runtime.defineProjectileRenderer('tideSkaterPearl', {
    draw: drawWayfarerPearl,
});

/* pearl-sentry-pearl */
runtime.defineProjectileRenderer('pearlSentryPearl', {
    draw: drawWayfarerPearl,
});

/* glass-moth-shard */
runtime.defineProjectileRenderer('glassMothShard', {
    draw: function (b) {
        ctx.rotate(b.age * 0.03);
        ctx.fillStyle = '#ffdde9';
        ctx.beginPath();
        ctx.moveTo(11, 0);
        ctx.lineTo(-6, -5);
        ctx.lineTo(-2, 0);
        ctx.lineTo(-6, 5);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 1;
        ctx.stroke();
    },
});

/* wayfarer-fields */
runtime.defineFieldModel('wayfarerGlassSeed', {
    color: '#f6b4c8',
    update: function (f, step) {
        if (f.timer >= 48 && f.timer - step < 48) {
            f.cracked172 = true;
            addRing(f.x, f.y, '#ffd9df', f.radius + 15, 3);
            addParticles(f.x, f.y, '#ffe4d9', 10, 3.4);
            forEachLivingPlayer(function (p) {
                if (withinRadius(p.x, p.y, f.x, f.y, f.radius + p.radius))
                    p.hit(1.15, 'glass seed');
            });
            for (var i = 0; i < 4; i++)
                wayfarerShot(f, f.angle + (i * TAU) / 4, 4.15, 0.85, '#efb2d0', 'glassMothShard', {
                    radius: 4,
                    life: 90,
                });
        }
        if (f.timer > 62) f.dead = true;
    },
    draw: function (f) {
        var p = clamp(f.timer / 48, 0, 1);
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.globalAlpha = f.cracked172 ? 0.26 : 0.12;
        ctx.fillStyle = '#ef9aba';
        ctx.beginPath();
        ctx.arc(0, 0, f.radius, 0, TAU);
        ctx.fill();
        ctx.globalAlpha = 0.83;
        ctx.strokeStyle = '#ffc0d8';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([5, 6]);
        ctx.beginPath();
        ctx.arc(0, 0, f.radius, 0, TAU);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.strokeStyle = '#fff2e6';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(0, 0, f.radius - 5, -Math.PI / 2, -Math.PI / 2 + p * TAU);
        ctx.stroke();
        var flight = clamp(f.timer / 35, 0, 1);
        var sx = (f.originX - f.x) * (1 - flight),
            sy = (f.originY - f.y) * (1 - flight) - Math.sin(flight * Math.PI) * 65;
        ctx.translate(sx, sy);
        ctx.rotate(f.timer * 0.06);
        ctx.fillStyle = '#6c3945';
        ctx.strokeStyle = '#fff0d7';
        ctx.beginPath();
        ctx.moveTo(0, -12);
        ctx.lineTo(9, 1);
        ctx.lineTo(0, 10);
        ctx.lineTo(-9, 1);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffd7b5';
        ctx.beginPath();
        ctx.arc(0, 0, 3 + Math.sin(f.timer * 0.14), 0, TAU);
        ctx.fill();
        ctx.restore();
    },
});



/* wayfarer-arc-coil-dune */
runtime.defineEnemyBehavior('arcSkimmer', {
    draw: drawWayfarerEnemy,
    update: function (e, step, c) {
        if (wayfarerRecovering(e, step)) return;
        if (e.state === 'wind172') {
            if (!wayfarerWindReady(e, step)) return;
            wayfarerShot(e, e.aim - 0.24, 6.25, 1, '#77eafa', 'arcSkimmerDart');
            wayfarerShot(e, e.aim + 0.24, 6.25, 1, '#77eafa', 'arcSkimmerDart');
            e.skimmerSide172 = -(e.skimmerSide172 || 1);
            e.kvx -= Math.cos(e.aim) * 3.7;
            e.kvy -= Math.sin(e.aim) * 3.7;
            addRing(e.x, e.y, '#d9ffff', 30, 2);
            wayfarerRecover(e, 22);
            return;
        }
        e.aim = c.angle;
        wayfarerSpace(e, c, 255, 420, (e.skimmerSide172 || 1) * 0.9);
        if (e.timer >= 112 && c.distance < 620)
            wayfarerWind(e, 36, {
                angle: c.angle,
                length: 530,
                width: 9,
                lanes: [-0.24, 0.24],
                color: '#79e8ed',
            });
    },
});

runtime.defineEnemyBehavior('coilSentinel', {
    draw: drawWayfarerEnemy,
    update: function (e, step, c) {
        if (wayfarerRecovering(e, step)) return;
        if (e.state === 'wind172') {
            if (!wayfarerWindReady(e, step)) return;
            wayfarerShot(e, e.aim, 10.2, 1.35, '#96cfff', 'coilSentinelLance', {
                radius: 5,
                life: 100,
            });
            addRing(e.x, e.y, '#e0f4ff', 47, 3);
            wayfarerRecover(e, 38);
            return;
        }
        wayfarerSpace(e, c, 240, 405, 0);
        if (e.timer >= 154 && c.distance < 740)
            wayfarerWind(e, 48, {
                angle: c.angle,
                length: 750,
                width: 11,
                color: '#a9d7ff',
            });
    },
});

runtime.defineEnemyBehavior('duneStalker', {
    draw: drawWayfarerEnemy,
    update: function (e, step, c) {
        if (wayfarerRecovering(e, step)) return;
        if (e.state === 'wind172') {
            if (!wayfarerWindReady(e, step)) return;
            e.state = 'rush172';
            e.stateTimer = 27;
            addRing(e.x, e.y, '#ead19b', 35, 2);
            return;
        }
        if (e.state === 'rush172') {
            wayfarerStepToward(e, e.aim, 8.8 * c.slow * Math.min(step, e.stateTimer));
            e.stateTimer -= step;
            if (intervalElapsed(e, 'sandTrail172', step, 8))
                addParticles(e.x, e.y, '#d6b783', 3, 1.8);
            if (e.stateTimer <= 0) wayfarerRecover(e, 44);
            return;
        }
        e.aim = c.angle;
        wayfarerStepToward(e, c.angle + Math.sin(e.orbit * 3) * 0.3, c.move);
        if (e.timer >= 116 && c.distance < 560)
            wayfarerWind(e, 40, {
                angle: c.angle,
                length: 260,
                width: e.radius + 7,
                color: '#f5d69b',
            });
    },
});

/* wayfarer-tide-glass-cinder */
runtime.defineEnemyBehavior('mirageArcher', {
    draw: drawWayfarerEnemy,
    update: function (e, step, c) {
        if (wayfarerRecovering(e, step)) return;
        if (e.state === 'wind172') {
            if (!wayfarerWindReady(e, step)) return;
            for (var a = -1; a <= 1; a++)
                wayfarerShot(e, e.aim + a * 0.19, 7.65, 1, '#e9c994', 'mirageArcherArrow', {
                    type: 'arrow',
                    radius: 4,
                    life: 115,
                });
            var oldX = e.x,
                oldY = e.y;
            e.x = e.blinkX172;
            e.y = e.blinkY172;
            pushEffect({
                type: 'wayfarerAfterimage',
                x: oldX,
                y: oldY,
                color: '#ffe1b2',
                angle: e.aim,
                life: 0.58,
            });
            addBeam(oldX, oldY, e.x, e.y, '#ffdfaa', 2);
            addParticles(e.x, e.y, '#ffdeb2', 5, 2);
            e.archerSide172 = -(e.archerSide172 || 1);
            wayfarerRecover(e, 38);
            return;
        }
        e.aim = c.angle;
        wayfarerSpace(e, c, 280, 480, 0.38 * (e.archerSide172 || 1));
        if (e.timer >= 145 && c.distance < 700) {
            var ba = c.angle + (Math.PI / 2) * (e.archerSide172 || 1);
            e.blinkX172 = clamp(
                e.x + Math.cos(ba) * 95,
                -ARENA_LIMIT + e.radius,
                ARENA_LIMIT - e.radius,
            );
            e.blinkY172 = clamp(
                e.y + Math.sin(ba) * 95,
                -ARENA_LIMIT + e.radius,
                ARENA_LIMIT - e.radius,
            );
            wayfarerWind(e, 42, {
                angle: c.angle,
                length: 580,
                width: 7,
                lanes: [-0.19, 0, 0.19],
                color: '#f6d397',
                blinkX: e.blinkX172,
                blinkY: e.blinkY172,
            });
        }
    },
});

runtime.defineEnemyBehavior('tideSkater', {
    draw: drawWayfarerEnemy,
    update: function (e, step, c) {
        if (wayfarerRecovering(e, step)) return;
        if (e.state === 'wind172') {
            if (!wayfarerWindReady(e, step)) return;
            e.state = 'glide172';
            e.stateTimer = 28;
            wayfarerShot(e, e.aim - Math.PI / 2, 4.9, 0.9, '#90f2e9', 'tideSkaterPearl', {
                radius: 4,
                life: 115,
            });
            wayfarerShot(e, e.aim + Math.PI / 2, 4.9, 0.9, '#90f2e9', 'tideSkaterPearl', {
                radius: 4,
                life: 115,
            });
            addRing(e.x, e.y, '#a7ffef', 41, 2);
            return;
        }
        if (e.state === 'glide172') {
            wayfarerStepToward(e, e.aim, 7.3 * c.slow * Math.min(step, e.stateTimer));
            e.stateTimer -= step;
            if (intervalElapsed(e, 'tideTrail172', step, 9)) addRing(e.x, e.y, '#71d3dd', 21, 1.5);
            if (e.stateTimer <= 0) wayfarerRecover(e, 36);
            return;
        }
        e.aim = c.angle;
        wayfarerSpace(e, c, 200, 345, Math.sin(e.orbit * 1.8) * 0.6);
        if (e.timer >= 118 && c.distance < 520)
            wayfarerWind(e, 36, {
                angle: c.angle,
                length: 230,
                width: e.radius + 5,
                color: '#9df8e9',
                lanes: [0, -Math.PI / 2, Math.PI / 2],
            });
    },
});

runtime.defineEnemyBehavior('pearlSentry', {
    draw: drawWayfarerEnemy,
    update: function (e, step, c) {
        if (wayfarerRecovering(e, step)) return;
        if (e.state === 'wind172') {
            if (!wayfarerWindReady(e, step)) return;
            var angles = [-0.6, -0.28, 0.28, 0.6];
            for (var i = 0; i < angles.length; i++)
                wayfarerShot(e, e.aim + angles[i], 4.7, 1, '#d9cafa', 'pearlSentryPearl', {
                    radius: 5.5,
                    bounce: 1,
                    life: 140,
                });
            addRing(e.x, e.y, '#f5edff', 43, 2);
            wayfarerRecover(e, 40);
            return;
        }
        wayfarerSpace(e, c, 225, 385, 0);
        if (e.timer >= 160 && c.distance < 600)
            wayfarerWind(e, 48, {
                angle: c.angle,
                length: 470,
                width: 8,
                lanes: [-0.6, -0.28, 0.28, 0.6],
                color: '#e4d9fb',
            });
    },
});

runtime.defineEnemyBehavior('glassMoth', {
    draw: drawWayfarerEnemy,
    update: function (e, step, c) {
        if (wayfarerRecovering(e, step)) return;
        if (e.state === 'wind172') {
            if (!wayfarerWindReady(e, step)) return;
            if (wayfarerFieldCount('wayfarerGlassSeed') < 6)
                spawnField(e.seedX172, e.seedY172, 51, 'wayfarerGlassSeed', 72, {
                    originX: e.x,
                    originY: e.y,
                    angle: e.aim + Math.PI / 4,
                });
            wayfarerRecover(e, 30);
            return;
        }
        e.aim = c.angle;
        wayfarerSpace(e, c, 235, 410, Math.sin(e.orbit * 2) * 0.55);
        if (e.timer >= 170 && c.distance < 660 && wayfarerFieldCount('wayfarerGlassSeed') < 6) {
            e.seedX172 = clamp(
                player.x + Math.cos(c.angle) * 25,
                -ARENA_LIMIT + 60,
                ARENA_LIMIT - 60,
            );
            e.seedY172 = clamp(
                player.y + Math.sin(c.angle) * 25,
                -ARENA_LIMIT + 60,
                ARENA_LIMIT - 60,
            );
            wayfarerWind(e, 40, {
                angle: c.angle,
                color: '#ffc6db',
                targetX: e.seedX172,
                targetY: e.seedY172,
                targetRadius: 51,
            });
        }
    },
});

runtime.defineEnemyBehavior('theBubble', {
    draw: drawWayfarerEnemy,
    update: function (e, step, c) {
        if (wayfarerRecovering(e, step)) return;
        if (e.state === 'wind172') {
            if (!wayfarerWindReady(e, step)) return;
            var ally = null,
                bestD = Infinity;
            for (var i = 0; i < enemies.length; i++) {
                var other = enemies[i];
                if (other.dead || other.hidden) continue;
                var d = other === e ? 9999 : Math.hypot(other.x - e.x, other.y - e.y);
                var score = d + (other.bubbleWard && other.bubbleTimer > 0 ? 600 : 0);
                if (score < bestD) {
                    bestD = score;
                    ally = other;
                }
            }
            if (!ally) ally = e;
            ally.bubbleWard = true;
            ally.bubbleTimer = 360;
            addBeam(e.x, e.y, ally.x, ally.y, '#74e8ff', 3);
            addRing(ally.x, ally.y, '#9df5ff', ally.radius + 28, 3);
            addFloat('BUBBLE WARD', ally.x, ally.y - ally.radius - 16, '#9df5ff');
            for (var j = 0; j < enemies.length; j++) {
                var nearAlly = enemies[j];
                if (nearAlly.dead || nearAlly.hidden) continue;
                if (Math.hypot(nearAlly.x - ally.x, nearAlly.y - ally.y) <= 175) {
                    nearAlly.bubbleRegenTimer = 120;
                    addRing(nearAlly.x, nearAlly.y, '#7dffb3', nearAlly.radius + 14, 2);
                }
            }
            wayfarerRecover(e, 42);
            return;
        }
        e.aim = c.angle;
        wayfarerSpace(e, c, 210, 380, Math.sin(e.orbit * 2) * 0.55);
        if (e.timer >= 60) {
            var targetAlly = null,
                minDist = Infinity;
            for (var k = 0; k < enemies.length; k++) {
                var cand = enemies[k];
                if (cand.dead || cand.hidden || cand === e) continue;
                var cd = Math.hypot(cand.x - e.x, cand.y - e.y);
                var cScore = cd + (cand.bubbleWard && cand.bubbleTimer > 0 ? 500 : 0);
                if (cScore < minDist) {
                    minDist = cScore;
                    targetAlly = cand;
                }
            }
            if (!targetAlly) targetAlly = e;
            var ta = targetAlly === e ? c.angle : Math.atan2(targetAlly.y - e.y, targetAlly.x - e.x);
            wayfarerWind(e, 18, {
                angle: ta,
                color: '#74e8ff',
                targetX: targetAlly.x,
                targetY: targetAlly.y,
                targetRadius: targetAlly.radius + 18,
            });
        }
    },
});
});;

DKBoot.add(155, "void-enemies-20", function () {
(function () {
    'use strict';

    /* Curved Pincer Void Bolt fired by Voidlude (bows outward then curves inward like Mindustry's Elude!) */
    runtime.defineProjectileModel('voidludeCurveBolt20', {
        afterUpdate: function (b, step) {
            b.curveAge20 = (b.curveAge20 || 0) + step;
            var turn = (b.curveRate20 || 0) * step;
            if (b.curveAge20 < 48 && turn) {
                var spd = Math.hypot(b.vx || 0, b.vy || 0) || b.speed || 6.4;
                b.angle = (b.angle || 0) + turn;
                b.vx = Math.cos(b.angle) * spd;
                b.vy = Math.sin(b.angle) * spd;
            }
        }
    });

    runtime.defineProjectileRenderer('voidludeCurveBolt20', {
        draw: function (b, g) {
            g.save();
            g.shadowBlur = 0;
            g.strokeStyle = '#9d4edd';
            g.lineWidth = 3;
            g.beginPath();
            g.moveTo(-11, 0);
            g.lineTo(3, 0);
            g.stroke();
            g.fillStyle = '#150b26';
            g.strokeStyle = '#e0aaff';
            g.lineWidth = 1.8;
            g.beginPath();
            g.moveTo(9, 0);
            g.lineTo(-2, -4.5);
            g.lineTo(-5, 0);
            g.lineTo(-2, 4.5);
            g.closePath();
            g.fill();
            g.stroke();
            g.fillStyle = '#ffffff';
            g.beginPath();
            g.arc(3, 0, 1.8, 0, TAU);
            g.fill();
            g.restore();
        }
    });

    /* Splitting Tri-Shard Dimensional Star fired by Rift Weaver */
    runtime.defineProjectileModel('riftStar20', {
        afterUpdate: function (b, step) {
            b.starAge20 = (b.starAge20 || 0) + step;
            if (!b.splitDone20 && b.starAge20 >= 46) {
                b.splitDone20 = true;
                b.dead = true;
                var targetP = typeof nearestLivingPlayer === 'function' ? nearestLivingPlayer(b.x, b.y) : player;
                var baseA = targetP ? Math.atan2(targetP.y - b.y, targetP.x - b.x) : (b.angle || 0);
                addRing(b.x, b.y, '#e0aaff', 34, 2.5);
                for (var s = -1; s <= 1; s++) {
                    var sa = baseA + s * 0.34;
                    bullets.push(new Bullet({
                        x: b.x,
                        y: b.y,
                        angle: sa,
                        speed: 5.1,
                        damage: 1,
                        friendly: false,
                        color: '#d8b4fe',
                        radius: 4.5,
                        life: 105
                    }));
                }
            }
        }
    });

    runtime.defineProjectileRenderer('riftStar20', {
        draw: function (b, g) {
            var spin = (b.starAge20 || 0) * 0.22;
            g.save();
            g.rotate(spin);
            g.fillStyle = '#1d1033';
            g.strokeStyle = '#e0aaff';
            g.lineWidth = 2;
            g.beginPath();
            for (var i = 0; i < 6; i++) {
                var a = (i * TAU) / 6;
                var r = i % 2 === 0 ? 9.5 : 4.2;
                if (i === 0) g.moveTo(Math.cos(a) * r, Math.sin(a) * r);
                else g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
            }
            g.closePath();
            g.fill();
            g.stroke();
            g.fillStyle = '#ffffff';
            g.beginPath();
            g.arc(0, 0, 2.5, 0, TAU);
            g.fill();
            g.restore();
        }
    });

    /* =========================================================================
     * VOIDLUDE — Void-Corrupted Mindustry Elude Hover-Skiff
     * Fast circle-strafing hover dart, phase-slips when rushed, and fires twin
     * wing-mounted curved Void Bolts that pincer-converge at medium range!
     * ========================================================================= */
    runtime.defineEnemyBehavior('voidlude', {
        customBody: true,
        shadowScale: 0.85,
        update: function (e, step, c) {
            if (!e.strafeSign20) e.strafeSign20 = ((e.id || 1) % 2 === 0) ? 1 : -1;
            e.hoverTick20 = (e.hoverTick20 || 0) + step;
            e.slipCooldown20 = Math.max(0, (e.slipCooldown20 || 0) - step);
            e.aim = c.angle;

            /* Hovercraft partially resists terrain slow */
            e.fieldSlow = Math.max(e.fieldSlow || 1, 0.85);

            if ((e.slipTimer20 || 0) > 0) {
                e.slipTimer20 -= step;
                stepTowardAngle(e, e.slipAngle20 || 0, c.move * 2.0);
                if (runtimeSettings.graphicsParticles !== 'off' && Math.floor(e.hoverTick20) % 3 === 0 && isWorldVisible(e.x, e.y, 60)) {
                    addParticles(e.x, e.y, '#c77dff', 1, 1.4);
                }
                return;
            }

            /* Reactive Elude Hover-Slip if Knight rushes into close quarters! */
            if (c.distance < 125 && e.slipCooldown20 <= 0) {
                e.strafeSign20 *= -1;
                e.slipAngle20 = c.angle + Math.PI * 0.68 * e.strafeSign20;
                e.slipTimer20 = 12;
                e.slipCooldown20 = 190;
                sfxAt('voidludeSlip20', e.x, e.y, 440, 100);
                addRing(e.x, e.y, '#b86cff', 28, 2.5);
                return;
            }

            /* Smooth Hover-Skiff Standoff Orbit (~255px) */
            var radial = c.distance > 290 ? 0.65 : c.distance < 215 ? -0.62 : 0;
            var tangent = 0.86 * e.strafeSign20;
            var moveAng = Math.atan2(
                Math.sin(c.angle) * radial + Math.cos(c.angle) * tangent,
                Math.cos(c.angle) * radial - Math.sin(c.angle) * tangent
            );
            stepTowardAngle(e, moveAng, c.move);

            /* Twin Wing-Mounted Curved Void Bolts (telegraphed & softer pincer curve) */
            if (e.timer >= 128) {
                e.timer = 0;
                var runSpd = player && player.runModifiers185 && Number.isFinite(player.runModifiers185.enemySpeedPct)
                    ? clamp(player.runModifiers185.enemySpeedPct / 100, 0.5, 2)
                    : 1;
                var bSpd = 5.3 * (0.5 + 0.5 * runSpd);
                sfxAt('voidludeShot20', e.x, e.y, 440, 100);
                for (var side = -1; side <= 1; side += 2) {
                    var wingA = c.angle + side * (Math.PI * 0.5);
                    var wx = e.x + Math.cos(wingA) * 13;
                    var wy = e.y + Math.sin(wingA) * 13;
                    var launchA = c.angle + side * 0.44;
                    var cb = new Bullet({
                        x: wx,
                        y: wy,
                        angle: launchA,
                        speed: bSpd,
                        damage: 1,
                        friendly: false,
                        color: '#c77dff',
                        radius: 4.6,
                        life: 96,
                        type: 'voidludeCurveBolt20',
                        rendererId: 'voidludeCurveBolt20'
                    });
                    cb.curveRate20 = -side * 0.017;
                    bullets.push(cb);
                }
            }
        },
        draw: function (e, g) {
            var a = e.aim != null ? e.aim : (player ? Math.atan2(player.y - e.y, player.x - e.x) : 0);
            var pulse = (Math.sin((e.hoverTick20 || 0) * 0.22) + 1) * 0.5;
            var charging = (e.timer || 0) >= 112;
            g.save();
            g.translate(e.x, e.y);
            g.rotate(a);

            /* Twin Glowing Void-Hover Thruster Rings (Mindustry Elude hover pads!) */
            for (var hs = -1; hs <= 1; hs += 2) {
                g.strokeStyle = '#c77dff';
                g.globalAlpha = 0.48 + pulse * 0.34;
                g.lineWidth = 2;
                g.beginPath();
                g.arc(-9, hs * 10, 5.2 + pulse * 1.4, 0, TAU);
                g.stroke();
                g.fillStyle = '#f3e8ff';
                g.beginPath();
                g.arc(-9, hs * 10, 2.0, 0, TAU);
                g.fill();
            }
            g.globalAlpha = 1;

            /* Swept Forward-Wing Erekir Hover-Dart Chassis */
            g.fillStyle = '#181028';
            g.strokeStyle = e.elite ? '#f1c40f' : '#b86cff';
            g.lineWidth = 2.2;
            g.beginPath();
            g.moveTo(18, 0);        /* sharp nose cone */
            g.lineTo(5, -16);       /* swept forward left wingtip */
            g.lineTo(-13, -12);     /* left rear nacelle */
            g.lineTo(-8, 0);        /* notched rear thruster bay */
            g.lineTo(-13, 12);      /* right rear nacelle */
            g.lineTo(5, 16);        /* swept forward right wingtip */
            g.closePath();
            g.fill();
            g.stroke();

            /* Inner Faceted Amethyst Wing Armor Plates */
            g.fillStyle = '#4c2a78';
            g.beginPath();
            g.moveTo(12, 0);
            g.lineTo(3, -10.5);
            g.lineTo(-7, -7.5);
            g.lineTo(-3, 0);
            g.lineTo(-7, 7.5);
            g.lineTo(3, 10.5);
            g.closePath();
            g.fill();

            /* Twin Wingtip Void Emitter Nodes + Central Optic Core */
            g.fillStyle = charging ? '#ffffff' : '#e0aaff';
            var nodeR = charging ? 3.2 : 2.2;
            g.beginPath();
            g.arc(4.5, -13, nodeR, 0, TAU);
            g.arc(4.5, 13, nodeR, 0, TAU);
            g.fill();

            g.fillStyle = '#ffffff';
            g.beginPath();
            g.moveTo(7, 0); g.lineTo(1, -3.5); g.lineTo(-3, 0); g.lineTo(1, 3.5);
            g.closePath();
            g.fill();
            g.restore();
        }
    });

    /* =========================================================================
     * RIFT WEAVER — Dimensional Blink-Gate Obelisk Mage
     * Blinks through void tears to flank the Knight, telegraphs, & launches Stars!
     * ========================================================================= */
    runtime.defineEnemyBehavior('riftWeaver', {
        customBody: true,
        shadowScale: 0.82,
        update: function (e, step, c) {
            e.weaverSpin20 = (e.weaverSpin20 || 0) + 0.05 * step;
            e.aim = c.angle;

            if ((e.postBlinkCast20 || 0) > 0) {
                e.postBlinkCast20 -= step;
                if (e.postBlinkCast20 <= 0) {
                    var castTarget = player || { x: 0, y: 0 };
                    var fireA = Math.atan2(castTarget.y - e.y, castTarget.x - e.x);
                    bullets.push(new Bullet({
                        x: e.x,
                        y: e.y,
                        angle: fireA,
                        speed: 4.3,
                        damage: 1,
                        friendly: false,
                        color: '#e0aaff',
                        radius: 7,
                        life: 100,
                        type: 'riftStar20',
                        rendererId: 'riftStar20'
                    }));
                    addRing(e.x, e.y, '#e0aaff', 28, 2);
                }
                return;
            }

            var radial = c.distance > 330 ? 0.65 : c.distance < 215 ? -0.55 : 0;
            stepTowardAngle(e, c.angle + (radial === 0 ? Math.PI * 0.5 : (radial < 0 ? Math.PI : 0)), c.move * 0.85);

            if (e.timer >= 185) {
                e.timer = 0;
                /* Dimensional Blink to a flanking angle, then telegraph for 22 ticks before firing! */
                var targetP = player || { x: 0, y: 0 };
                var flankA = Math.atan2(e.y - targetP.y, e.x - targetP.x) + (chance(0.5) ? 0.95 : -0.95);
                var flankDist = clamp(c.distance, 245, 330);
                var nx = clamp(targetP.x + Math.cos(flankA) * flankDist, -ARENA_LIMIT + 48, ARENA_LIMIT - 48);
                var ny = clamp(targetP.y + Math.sin(flankA) * flankDist, -ARENA_LIMIT + 48, ARENA_LIMIT - 48);
                addRing(e.x, e.y, '#c77dff', 34, 2.5);
                addBeam(e.x, e.y, nx, ny, 'rgba(199, 125, 255, 0.45)', 2);
                e.x = nx;
                e.y = ny;
                e.resolveObstacles();
                e.postBlinkCast20 = 22;
                addRing(e.x, e.y, '#f3e8ff', 42, 3);
                sfxAt('voidPhaseDash20', e.x, e.y, 450, 100);
            }
        },
        draw: function (e, g) {
            var spin = e.weaverSpin20 || 0;
            g.save();
            g.translate(e.x, e.y);

            /* 3 Orbiting Bismuth Rune Shards */
            for (var i = 0; i < 3; i++) {
                var sa = spin + (i * TAU) / 3;
                var sx = Math.cos(sa) * (e.radius + 7), sy = Math.sin(sa) * (e.radius + 7);
                g.save();
                g.translate(sx, sy);
                g.rotate(sa + Math.PI * 0.25);
                g.fillStyle = '#3b1d66';
                g.strokeStyle = '#e0aaff';
                g.lineWidth = 1.5;
                g.fillRect(-3.5, -3.5, 7, 7);
                g.strokeRect(-3.5, -3.5, 7, 7);
                g.restore();
            }

            /* Diamond Astral Obelisk Core + Dimensional Eye */
            g.fillStyle = e.flash > 0 ? '#ffffff' : '#1b0f30';
            g.strokeStyle = e.elite ? '#f1c40f' : '#d8b4fe';
            g.lineWidth = 2.2;
            g.beginPath();
            g.moveTo(0, -16);
            g.lineTo(13, 0);
            g.lineTo(0, 16);
            g.lineTo(-13, 0);
            g.closePath();
            g.fill();
            g.stroke();

            g.fillStyle = '#f3e8ff';
            g.beginPath();
            g.ellipse(0, 0, 5.5, 3.4, 0, 0, TAU);
            g.fill();
            g.fillStyle = '#240b42';
            g.beginPath();
            g.arc(0, 0, 2.0, 0, TAU);
            g.fill();
            g.restore();
        }
    });

    /* =========================================================================
     * PINEHEARTH HOMESTEAD ENEMIES (v2.0)
     * 1. FIREWARD — Hooded Hearth-Pyromancer (walk -> stop -> charge -> big knockback Fireball)
     * 2. SNOWBALL — Stick-wielding Snow-Golem (walks & swings wooden stick -> splits into 3 Snowlings!)
     * 3. SNOWLING — Fast bouncy mini-snowball offspring
     * ========================================================================= */
    runtime.defineProjectileModel('firewardBall20', {
        afterUpdate: function (b, step) {
            b.fbAge20 = (b.fbAge20 || 0) + step;
            if (runtimeSettings.graphicsParticles !== 'off' && Math.floor(b.fbAge20) % 3 === 0 && isWorldVisible(b.x, b.y, 70)) {
                addParticles(b.x - Math.cos(b.angle || 0) * 8, b.y - Math.sin(b.angle || 0) * 8, '#ff9a3c', 1, 1.5);
            }
        },
        onPlayerHit: function (b, targetP, landed) {
            sfxAt('firewardImpact20', b.x, b.y, 500, 115);
            addRing(b.x, b.y, '#ff8c38', 58, 3.8);
            addParticles(b.x, b.y, '#ffb35c', 12, 3.4);
            if (landed && targetP) {
                addFloat('FIREBALL KNOCKBACK!', targetP.x, targetP.y - 44, '#ffb35c');
            }
        },
        onExpire: function (b) {
            if (isWorldVisible(b.x, b.y, 120)) {
                addRing(b.x, b.y, '#ff7a24', 36, 2.5);
                addParticles(b.x, b.y, '#ffa94d', 6, 2.2);
            }
        }
    });

    runtime.defineProjectileRenderer('firewardBall20', {
        draw: function (b, g) {
            var age = b.fbAge20 || 0;
            var flick = 1 + Math.sin(age * 0.55) * 0.08;
            var r = (b.radius || 11.5) * flick;
            g.save();
            if (runtimeSettings.graphicsGlow && runtime.legendaryArt184 && typeof runtime.legendaryArt184.drawGlowStamp === 'function') {
                runtime.legendaryArt184.drawGlowStamp(g, 0, 0, r * 2.4, '#ff6b1a', 0.38);
            }
            /* Trailing Roaring Flame Wake */
            g.fillStyle = 'rgba(255, 82, 22, 0.72)';
            g.beginPath();
            g.moveTo(4, -r * 0.86);
            g.quadraticCurveTo(-r * 1.4, -r * 0.45, -r * 2.15, 0);
            g.quadraticCurveTo(-r * 1.4, r * 0.45, 4, r * 0.86);
            g.closePath();
            g.fill();

            /* Outer Molten Corona */
            g.fillStyle = '#ff5e1a';
            g.strokeStyle = '#ffd180';
            g.lineWidth = 2.0;
            g.beginPath();
            g.arc(0, 0, r, 0, TAU);
            g.fill();
            g.stroke();

            /* Mid Golden-Amber Swirl */
            g.fillStyle = '#ffab3d';
            g.beginPath();
            g.arc(r * 0.14, 0, r * 0.68, 0, TAU);
            g.fill();

            /* White-Hot Magma Core */
            g.fillStyle = '#fff8d6';
            g.beginPath();
            g.arc(r * 0.24, 0, r * 0.36, 0, TAU);
            g.fill();
            g.restore();
        }
    });

    runtime.defineEnemyBehavior('fireward', {
        customBody: true,
        shadowOffsetY: 16,
        update: function (e, step, c) {
            e.wardTick20 = (e.wardTick20 || 0) + step;

            if (e.state === 'stop') {
                /* Stops walking briefly & plants its hearth-staff before charging! */
                e.aim = c.angle;
                e.stateTimer -= step;
                if (e.stateTimer <= 0) {
                    e.state = 'charge';
                    e.stateTimer = 38;
                    e.chargeMax20 = 38;
                    sfxAt('firewardCharge20', e.x, e.y, 460, 105);
                    addRing(e.x, e.y, '#ff9f43', 34, 2.2);
                }
                return;
            }

            if (e.state === 'charge') {
                /* Charges a big fireball in front of its staff; locks aim for final 12 ticks */
                e.stateTimer -= step;
                if (e.stateTimer > 12) e.aim = c.angle;
                if (runtimeSettings.graphicsParticles !== 'off' && Math.floor(e.wardTick20) % 4 === 0 && isWorldVisible(e.x, e.y, 90)) {
                    var pa = rand(0, TAU);
                    var fx = e.x + Math.cos(e.aim) * 20, fy = e.y + Math.sin(e.aim) * 20;
                    addParticles(fx + Math.cos(pa) * 14, fy + Math.sin(pa) * 14, '#ffb35c', 1, 1.2);
                }
                if (e.stateTimer <= 0) {
                    var runSpd = player && player.runModifiers185 && Number.isFinite(player.runModifiers185.enemySpeedPct)
                        ? clamp(player.runModifiers185.enemySpeedPct / 100, 0.5, 2)
                        : 1;
                    var fbSpd = 6.4 * (0.5 + 0.5 * runSpd);
                    var spawnX = e.x + Math.cos(e.aim) * 22;
                    var spawnY = e.y + Math.sin(e.aim) * 22;
                    var fb = new Bullet({
                        x: spawnX,
                        y: spawnY,
                        angle: e.aim,
                        speed: fbSpd,
                        damage: 1.45,
                        friendly: false,
                        color: '#ff7a24',
                        radius: 11.5,
                        life: 135,
                        knockback: 11.8,
                        sourceId: 'fireward',
                        type: 'firewardBall20',
                        rendererId: 'firewardBall20'
                    });
                    bullets.push(fb);
                    e.kvx = (e.kvx || 0) - Math.cos(e.aim) * 2.4;
                    e.kvy = (e.kvy || 0) - Math.sin(e.aim) * 2.4;
                    sfxAt('firewardCast20', e.x, e.y, 490, 110);
                    addRing(spawnX, spawnY, '#ffb35c', 42, 3);
                    e.state = 'recover';
                    e.stateTimer = 20;
                }
                return;
            }

            if (e.state === 'recover') {
                e.stateTimer -= step;
                if (e.stateTimer <= 0) {
                    e.state = 'idle';
                    e.timer = 0;
                }
                return;
            }

            /* Default 'idle' = Walking phase! Walks steadily, then stops to charge */
            e.aim = c.angle;
            e.walkBob20 = (e.walkBob20 || 0) + 0.16 * step;
            var strafeDir = ((e.id || 1) % 2 === 0) ? 0.42 : -0.42;
            maintainRange(e, c, 200, 340, strafeDir);
            if (e.timer >= 112 && c.distance < 560) {
                e.state = 'stop';
                e.stateTimer = 18;
                e.timer = 0;
            }
        },
        draw: function (e, g) {
            var aim = e.aim != null ? e.aim : (player ? Math.atan2(player.y - e.y, player.x - e.x) : 0);
            var faceX = Math.cos(aim), faceY = Math.sin(aim);
            var isCharging = e.state === 'charge';
            var isStopped = e.state === 'stop' || isCharging;
            var chargeProg = isCharging ? clamp(1 - e.stateTimer / (e.chargeMax20 || 38), 0, 1) : 0;
            var bob = isStopped ? 0 : Math.sin(e.walkBob20 || 0) * 1.6;

            g.save();
            g.translate(e.x, e.y + bob);

            /* Aim telegraph & growing molten fireball orb during charge! */
            if (isCharging) {
                var orbX = faceX * 22, orbY = faceY * 22;
                var orbR = 3.5 + chargeProg * 8.5;
                g.save();
                g.strokeStyle = chargeProg > 0.7 ? 'rgba(255, 224, 150, 0.55)' : 'rgba(255, 138, 62, 0.34)';
                g.lineWidth = chargeProg > 0.7 ? 2.2 : 1.5;
                g.setLineDash([8, 7]);
                g.beginPath();
                g.moveTo(orbX, orbY);
                g.lineTo(faceX * 290, faceY * 290);
                g.stroke();
                g.setLineDash([]);

                /* Arcane pyromancer casting ring around feet */
                g.strokeStyle = 'rgba(255, 152, 68, ' + (0.28 + chargeProg * 0.42).toFixed(3) + ')';
                g.lineWidth = 2.0;
                g.beginPath();
                g.arc(0, 4, 21 + Math.sin((e.wardTick20 || 0) * 0.3) * 1.5, 0, TAU);
                g.stroke();

                /* Growing charged Fireball at staff tip */
                g.fillStyle = '#ff5e1a';
                g.beginPath();
                g.arc(orbX, orbY, orbR, 0, TAU);
                g.fill();
                g.fillStyle = '#fff3c4';
                g.beginPath();
                g.arc(orbX, orbY, orbR * 0.52, 0, TAU);
                g.fill();
                g.restore();
            }

            /* Non-Circular Silhouette: Scalloped Winter Pyromancer Cloak & Pointed Hood */
            g.fillStyle = e.flash > 0 ? '#ffffff' : '#261b22';
            g.strokeStyle = e.elite ? '#f1c40f' : (isCharging ? '#ffb85c' : '#d96b2b');
            g.lineWidth = 2.2;
            g.beginPath();
            g.moveTo(0, -19);            /* pointed mage hood peak */
            g.lineTo(12, -7);            /* right shoulder mantle */
            g.lineTo(16, 13);            /* flared right cloak hem */
            g.lineTo(6, 16);             /* right scallop notch */
            g.lineTo(0, 12);             /* center robe split */
            g.lineTo(-6, 16);            /* left scallop notch */
            g.lineTo(-16, 13);           /* flared left cloak hem */
            g.lineTo(-12, -7);           /* left shoulder mantle */
            g.closePath();
            g.fill();
            g.stroke();

            /* Warm Ember-Trimmed Inner Tabard / Stole */
            g.fillStyle = '#5c2418';
            g.beginPath();
            g.moveTo(0, -6);
            g.lineTo(6, 12);
            g.lineTo(-6, 12);
            g.closePath();
            g.fill();

            /* Hood Shadow + Twin Glowing Pyromancer Eyes */
            g.fillStyle = '#120b10';
            g.beginPath();
            g.ellipse(faceX * 2.2, -7 + faceY * 1.2, 6.5, 5.0, 0, 0, TAU);
            g.fill();
            g.fillStyle = isCharging ? '#ffffff' : '#ffd166';
            g.beginPath();
            g.arc(faceX * 2.8 - 2.4, -7.2 + faceY * 1.2, 1.5, 0, TAU);
            g.arc(faceX * 2.8 + 2.4, -7.2 + faceY * 1.2, 1.5, 0, TAU);
            g.fill();

            /* Wrought-Iron Hearth Lantern-Staff angled toward aim */
            var staffSideX = -faceY * 11 + faceX * 4;
            var staffSideY = faceX * 11 + faceY * 4;
            var tipX = staffSideX + faceX * 13;
            var tipY = staffSideY - 12 + faceY * 8;
            g.strokeStyle = '#7a5640';
            g.lineWidth = 2.8;
            g.beginPath();
            g.moveTo(staffSideX - faceX * 5, staffSideY + 11);
            g.lineTo(tipX, tipY);
            g.stroke();

            /* Staff Flame Lantern Head */
            g.fillStyle = '#ff7a24';
            g.strokeStyle = '#ffd089';
            g.lineWidth = 1.5;
            g.beginPath();
            g.arc(tipX, tipY, isCharging ? 5.2 : 4.0, 0, TAU);
            g.fill();
            g.stroke();
            g.fillStyle = '#fff6cc';
            g.beginPath();
            g.arc(tipX, tipY, 2.0, 0, TAU);
            g.fill();

            g.restore();
        }
    });

    /* Helper to draw an organic, bumpy wintry snowball body (no generic black circle!) */
    function drawSculptedSnowBody20(g, r, wobbleSeed, isFlashing, isElite) {
        g.fillStyle = isFlashing ? '#ffffff' : '#d2e9fa';
        g.strokeStyle = isElite ? '#f1c40f' : '#567b9c';
        g.lineWidth = isElite ? 2.8 : 2.2;
        g.beginPath();
        var lobes = 10;
        for (var i = 0; i <= lobes; i++) {
            var a = (i * TAU) / lobes;
            var bump = 1 + Math.sin(a * 3 + wobbleSeed) * 0.055 + Math.cos(a * 2 - wobbleSeed) * 0.04;
            var px = Math.cos(a) * r * bump;
            var py = Math.sin(a) * r * bump;
            if (i === 0) g.moveTo(px, py);
            else g.lineTo(px, py);
        }
        g.closePath();
        g.fill();
        g.stroke();

        if (!isFlashing) {
            /* Cool blue snow-shadow crescent at lower-right */
            g.fillStyle = 'rgba(122, 166, 206, 0.38)';
            g.beginPath();
            g.arc(r * 0.12, r * 0.16, r * 0.76, 0.15, Math.PI * 0.92);
            g.fill();
            /* Crisp powdery snow highlight at top-left */
            g.fillStyle = 'rgba(248, 253, 255, 0.85)';
            g.beginPath();
            g.ellipse(-r * 0.26, -r * 0.30, r * 0.38, r * 0.22, -0.5, 0, TAU);
            g.fill();
        }
    }

    runtime.defineEnemyBehavior('snowball', {
        customBody: true,
        update: function (e, step, c) {
            e.snowTick20 = (e.snowTick20 || 0) + step;
            e.stickCooldown20 = Math.max(0, (e.stickCooldown20 || 0) - step);

            if (e.state === 'windup') {
                /* Pulls wooden branch stick back before whacking! */
                e.stateTimer -= step;
                if (e.stateTimer > 5) e.aim = c.angle;
                stepTowardAngle(e, c.angle, c.move * 0.28);
                if (e.stateTimer <= 0) {
                    e.state = 'swing';
                    e.stateTimer = 12;
                    e.stickHitDone20 = false;
                    sfxAt('snowballStick20', e.x, e.y, 430, 95);
                }
                return;
            }

            if (e.state === 'swing') {
                /* Fast forward melee stick swing + lunge step */
                e.stateTimer -= step;
                stepTowardAngle(e, e.aim, c.move * 0.75);
                if (!e.stickHitDone20 && e.stateTimer <= 8 && player && !player.downed && !player.isDashing) {
                    var pd = Math.hypot(player.x - e.x, player.y - e.y);
                    var pAng = Math.atan2(player.y - e.y, player.x - e.x);
                    if (pd <= e.radius + player.radius + 32 && Math.abs(angleDiff(pAng, e.aim)) <= 1.05) {
                        e.stickHitDone20 = true;
                        var hitOk = player.hit(1.15, 'snowball stick');
                        if (hitOk && typeof player.applyKnockback20 === 'function') {
                            player.applyKnockback20(e.aim, 5.5);
                        }
                        addParticles(player.x, player.y, '#e6f5ff', 6, 2.4);
                    }
                }
                if (e.stateTimer <= 0) {
                    e.state = 'idle';
                    e.stickCooldown20 = 42;
                }
                return;
            }

            /* Walks toward the Knight waddling its wooden stick; swings when in stick reach! */
            e.aim = c.angle;
            e.waddle20 = (e.waddle20 || 0) + 0.21 * step;
            stepTowardAngle(e, c.angle + Math.sin(e.waddle20 * 0.5) * 0.14, c.move);
            if (c.distance <= e.radius + 44 && e.stickCooldown20 <= 0) {
                e.state = 'windup';
                e.stateTimer = 16;
                e.aim = c.angle;
            }
        },
        draw: function (e, g) {
            var aim = e.aim != null ? e.aim : (player ? Math.atan2(player.y - e.y, player.x - e.x) : 0);
            var waddleTilt = (e.state === 'idle') ? Math.sin(e.waddle20 || 0) * 0.11 : 0;
            var waddleBob = (e.state === 'idle') ? -Math.abs(Math.cos(e.waddle20 || 0)) * 2.2 : 0;

            /* Compute wooden stick swing angle relative to aim */
            var stickLocalAng = 0.55; /* carried at right side while walking */
            if (e.state === 'windup') {
                var wp = 1 - clamp(e.stateTimer / 16, 0, 1);
                stickLocalAng = 0.55 + wp * 0.85; /* cocked back to +1.40 rad */
            } else if (e.state === 'swing') {
                var sp = 1 - clamp(e.stateTimer / 12, 0, 1);
                stickLocalAng = 1.40 - sp * 2.55; /* whacks across front to -1.15 rad! */
            }

            g.save();
            g.translate(e.x, e.y + waddleBob);

            /* Subtle melee stick-whack arc telegraph / swoosh */
            if (e.state === 'windup' || e.state === 'swing') {
                g.save();
                g.rotate(aim);
                g.strokeStyle = e.state === 'swing' ? 'rgba(230, 246, 255, 0.72)' : 'rgba(186, 222, 248, 0.34)';
                g.lineWidth = e.state === 'swing' ? 3.2 : 1.6;
                g.beginPath();
                g.arc(0, 0, e.radius + 18, -0.95, 0.95);
                g.stroke();
                g.restore();
            }

            /* Sculpted Lumpy Snowball Body */
            g.save();
            g.rotate(waddleTilt);
            drawSculptedSnowBody20(g, e.radius, (e.id || 1) * 1.7, e.flash > 0, e.elite);

            /* Coal-Pebble Eyes & Tiny Frosty Brow facing aim */
            var ex = Math.cos(aim - waddleTilt) * 5.5, ey = Math.sin(aim - waddleTilt) * 4.5;
            var perpX = -Math.sin(aim - waddleTilt) * 4.4, perpY = Math.cos(aim - waddleTilt) * 4.4;
            g.fillStyle = '#1b2636';
            g.beginPath();
            g.arc(ex + perpX, ey + perpY - 1, 2.3, 0, TAU);
            g.arc(ex - perpX, ey - perpY - 1, 2.3, 0, TAU);
            g.fill();
            /* Tiny third coal mouth pebble */
            g.beginPath();
            g.arc(ex * 1.15, ey * 1.15 + 3.2, 1.4, 0, TAU);
            g.fill();
            g.restore();

            /* Gnarled Wooden Branch / Stick Weapon! */
            g.save();
            g.rotate(aim + stickLocalAng);
            g.lineCap = 'round';
            g.strokeStyle = '#3d2414';
            g.lineWidth = 5.0;
            g.beginPath();
            g.moveTo(e.radius * 0.55, 4);
            g.lineTo(e.radius + 20, -2);
            g.stroke();

            g.strokeStyle = '#7c5032';
            g.lineWidth = 3.0;
            g.beginPath();
            g.moveTo(e.radius * 0.55, 4);
            g.lineTo(e.radius + 20, -2);
            /* Little forked twig offshoot near tip */
            g.moveTo(e.radius + 12, -0.5);
            g.lineTo(e.radius + 17, -8);
            g.stroke();

            /* Tiny clump of snow stuck on the end of the stick */
            g.fillStyle = '#eef8ff';
            g.beginPath();
            g.arc(e.radius + 19, -2.5, 2.6, 0, TAU);
            g.fill();
            g.restore();

            g.restore();
        }
    });

    runtime.defineEnemyBehavior('snowling', {
        customBody: true,
        shadowScale: 0.85,
        update: function (e, step, c) {
            e.hopPhase20 = (e.hopPhase20 || ((e.id || 1) * 1.3)) + 0.28 * step;
            e.aim = c.angle;
            var weave = Math.sin(e.hopPhase20 * 0.65) * 0.24;
            stepTowardAngle(e, c.angle + weave, c.move);
        },
        draw: function (e, g) {
            var aim = e.aim != null ? e.aim : 0;
            var hop = -Math.abs(Math.sin(e.hopPhase20 || 0)) * 4.2;
            var squashX = 1 + Math.cos((e.hopPhase20 || 0) * 2) * 0.06;
            var squashY = 1 - Math.cos((e.hopPhase20 || 0) * 2) * 0.06;

            g.save();
            g.translate(e.x, e.y + hop);
            g.scale(squashX, squashY);
            drawSculptedSnowBody20(g, e.radius, (e.id || 1) * 2.3, e.flash > 0, e.elite);

            /* Little twig tuft on top & two eager coal-dot eyes */
            g.strokeStyle = '#6e472b';
            g.lineWidth = 2;
            g.beginPath();
            g.moveTo(0, -e.radius * 0.85);
            g.lineTo(3, -e.radius - 4);
            g.stroke();

            var lx = Math.cos(aim) * 3.2, ly = Math.sin(aim) * 2.6;
            var px = -Math.sin(aim) * 2.7, py = Math.cos(aim) * 2.7;
            g.fillStyle = '#1b2636';
            g.beginPath();
            g.arc(lx + px, ly + py, 1.6, 0, TAU);
            g.arc(lx - px, ly - py, 1.6, 0, TAU);
            g.fill();
            g.restore();
        }
    });
})();
});

