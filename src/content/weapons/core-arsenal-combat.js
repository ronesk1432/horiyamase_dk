/* content/weapons/core-arsenal-combat.js — Base handlers, reworked controllers, and illuminated weapon mechanics. */
'use strict';

DKBoot.add(54, "base-handlers", function () {
['melee', 'flail', 'katana', 'crown', 'pick', 'hook', 'lance', 'pike', 'echoMaul', 'soup'].forEach(
        function (id) {
            runtime.defineWeaponHandler(id, {
                attack: function (p, w) {
                    return p.performMelee(w);
                },
            });
        },
    );

['chain', 'storm', 'router'].forEach(function (id) {
        runtime.defineWeaponHandler(id, {
            attack: function (p, w) {
                return p.castLightning(w);
            },
        });
    });

/* bell */
runtime.defineWeaponHandler('bell', {
        attack: function (p, w) {
            return p.castGraveBell(w);
        },
    });

/* organ */
runtime.defineWeaponHandler('organ', {
        attack: function (p, w) {
            return p.castCathedralOrgan(w);
        },
    });

/* rail */
runtime.defineWeaponHandler('rail', {
        attack: function (p, w, c) {
            if (c && c.echo) return p.fireRailLine(w, c.angle == null ? p.angle : c.angle, 0, 1, false);
            return p.fireRail(w);
        },
    });

/* default */
projectileHandler('default');

/* scatter */
projectileHandler('scatter', function (p, w, o) {
        o.life = 58;
        o.knockback = 2.6;
        o.type = 'orb';
    });

/* bellows */
runtime.defineWeaponHandler('bellows', {
        attack: function (p, w, c) {
            return toolCone(p, w, c, 145, 1.3, 8, 'bellows');
        },
    });

/* chalk */
projectileHandler('chalk', function (p, w, o) {
        o.bounce = 1;
        o.radius = 5;
        o.life = 105;
        o.type = 'chalk';
    });

/* bullet */
projectileHandler(
        'bullet',
        function (p, w, o) {
            o.bounce = w.bounce || 0;
            o.pierce = w.id === 'rustPistol' && !w.evolutions && w.level >= 3 && w.shots % 5 === 0 ? 2 : 0;
        },
        {
            afterVolley: function (p, w, state) {
                if (w.id === 'rustPistol' && !w.evolutions && w.level >= 3 && w.shots % 5 === 0) {
                    var mastery = {
                        x: p.x,
                        y: p.y,
                        angle: state.angle + 0.08,
                        speed: w.speed,
                        damage: w.damage * state.scale * p.damageMultiplier(),
                        friendly: true,
                        color: '#fff',
                        pierce: 1,
                        sourceId: w.id,
                    };
                    p.applyResonanceProjectile(mastery);
                    bullets.push(new Bullet(mastery));
                }
            },
        },
    );

/* mortar */
projectileHandler(
        'mortar',
        function (p, w, o) {
            o.type = 'shell';
            o.radius = 6;
            o.blast = w.blast;
            o.life = 68;
        },
        { shake: 4 },
    );

/* ember */
projectileHandler('ember', function (p, w, o) {
        o.status = 'burn';
        o.blast = 25;
    });

/* candlefork */
projectileHandler('candlefork', function (p, w, o) {
        o.status = 'burn';
        o.blast = 22;
        o.life = 70;
    });

/* dew */
projectileHandler('dew', function (p, w, o) {
        o.status = 'freeze';
        o.blast = w.blast;
        o.radius = 7;
        o.life = 75;
    });

/* bolt */
projectileHandler('bolt', function (p, w, o) {
        o.type = 'arrow';
        o.radius = 4;
        o.pierce = w.pierce || 1;
    });

/* boomerang */
projectileHandler('boomerang', function (p, w, o) {
        o.type = 'cog';
        o.radius = 9;
        o.pierce = 4;
        o.returning = true;
        o.returnAge = 32;
        o.life = 125;
        o.bounce = 1;
    });

/* pollen */
projectileHandler('pollen', function (p, w, o) {
        o.type = 'seed';
        o.radius = 5;
        o.homing = 0.055;
        o.life = 105;
        o.pollen = true;
    });

/* rain */
runtime.defineWeaponHandler('rain', {
        attack: function (p, w, c) {
            var a = c.angle == null ? p.angle : c.angle,
                near = closestEnemy(p.x + Math.cos(a) * 290, p.y + Math.sin(a) * 290, 320),
                cx = near ? near.x : p.x + Math.cos(a) * 300,
                cy = near ? near.y : p.y + Math.sin(a) * 300,
                side = a + Math.PI / 2;
            for (var i = 0; i < 6; i++) {
                var row = Math.floor(i / 3),
                    column = (i % 3) - 1,
                    x = clamp(
                        cx + Math.cos(side) * column * 48 + Math.cos(a) * (row * 48 - 24),
                        -ARENA_LIMIT + 35,
                        ARENA_LIMIT - 35,
                    ),
                    y = clamp(
                        cy + Math.sin(side) * column * 48 + Math.sin(a) * (row * 48 - 24),
                        -ARENA_LIMIT + 35,
                        ARENA_LIMIT - 35,
                    );
                pendingShots.push({
                    kind: 'rainDrop',
                    frames: 10 + i * 3,
                    x: x,
                    y: y,
                    damage: w.damage * weaponLevelScale(w) * (c.power || 1) * p.damageMultiplier(),
                    color: w.color,
                });
                pushEffect({ type: 'rainMark', x: x, y: y, color: w.color });
            }
            return 6;
        },
    });

/* needler */
projectileHandler('needler', function (p, w, o) {
        o.radius = 3;
        o.life = 100;
        o.shatterMark = true;
    });

/* prism */
projectileHandler('prism', function (p, w, o) {
        o.pierce = w.pierce;
        o.prism = true;
        o.radius = 5;
    });

/* vortex */
projectileHandler('vortex', function (p, w, o) {
        o.vortex = 135;
        o.blast = w.blast;
        o.radius = 9;
        o.life = 100;
    });

/* chrono */
projectileHandler('chrono', function (p, w, o) {
        o.chrono = true;
        o.blast = w.blast;
        o.radius = 8;
        o.life = 82;
    });

/* minigun */
projectileHandler('minigun', function (p, w, o) {
        o.life = 90;
        o.radius = 5;
    });

/* nailer */
projectileHandler('nailer', function (p, w, o) {
        o.nailMark = true;
        o.type = 'nail';
        o.radius = 3;
        o.life = 105;
    });

/* flare */
projectileHandler('flare', function (p, w, o) {
        o.status = 'burn';
        o.blast = w.blast;
        o.comet = true;
        o.radius = 7;
        o.life = 78;
        o.type = 'flare';
    });

/* coil */
projectileHandler('coil', function (p, w, o) {
        o.pierce = w.pierce || 2;
        o.distanceScale = true;
        o.radius = 5;
        o.life = 125;
        o.type = 'coilSlug';
    });

/* dice */
projectileHandler(
        'dice',
        function (p, w, o, state) {
            o.type = 'die';
            o.radius = 5;
            o.crit = state.crit;
            o.life = 105;
        },
        {
            prepareVolley: function (p, w, state) {
                state.count = ((w.shots - 1) % 6) + 1;
                state.forceCrit = state.count === 6;
            },
        },
    );

/* tesla */
projectileHandler('tesla', function (p, w, o) {
        o.tesla = true;
        o.status = 'shock';
        o.type = 'tesla';
        o.radius = 6;
        o.life = 110;
    });

/* phase */
projectileHandler('phase', function (p, w, o) {
        o.ghost = true;
        o.type = 'phase';
        o.life = 115;
        if (w.shots % 10 === 0) {
            o.pierce = 5;
            o.radius = 8;
            o.damage *= 1.5;
            o.color = '#ddd7ff';
        }
    });

/* dragon-maw */
projectileHandler('dragonMaw', function (p, w, o) {
        o.status = 'burn';
        o.blast = 18;
        o.life = 42;
        o.knockback = 5;
        o.radius = 6;
        o.type = 'emberTooth';
    });

/* portal-gun */
projectileHandler('portalGun', function (p, w, o, state) {
        var side = state.index ? 1 : -1,
            sideA = state.angle + Math.PI / 2;
        o.x = p.x + Math.cos(state.angle) * 8 + Math.cos(sideA) * side * 46;
        o.y = p.y + Math.sin(state.angle) * 8 + Math.sin(sideA) * side * 46;
        o.angle = state.angle - side * 0.13;
        o.homing = 0.06;
        o.pierce = 1;
        o.ghost = true;
        o.life = 118;
        o.radius = 6;
        o.type = 'portalRound';
    });

/* bow */
projectileHandler('bow', bowProjectile);

/* split-bow */
projectileHandler('splitBow', bowProjectile);

/* mark-arrow */
projectileHandler('markArrow', bowProjectile);

/* star-bow */
projectileHandler('starBow', bowProjectile);

/* moth-bow */
projectileHandler('mothBow', function (p, w, o, state) {
        bowProjectile(p, w, o, state);
        o.color = '#dfffb8';
        o.homing = 0.025;
    });

/* phoenix-fan */
projectileHandler('phoenixFan', function (p, w, o, state) {
        bowProjectile(p, w, o, state);
        o.status = 'burn';
        o.comet = state.power > 1.45;
        o.blast = state.power > 1.45 ? 44 : 0;
    });

/* comet-bow */
projectileHandler('cometBow', function (p, w, o, state) {
        bowProjectile(p, w, o, state);
        if (state.power > 1.35) {
            o.blast = w.blast;
            o.status = 'burn';
            o.comet = true;
        }
    });

/* eclipse */
projectileHandler(
        'eclipse',
        function (p, w, o, state) {
            bowProjectile(p, w, o, state);
            o.pierce = Math.max(o.pierce || 0, 2);
            o.life = 110;
            if (state.burstIndex === 1) {
                o.blast = w.blast;
                o.vortex = 260;
                o.life = 125;
                o.homing = 0.1;
                o.clearsBullets = true;
                o.ghost = true;
                o.radius = 11;
                o.moonSplit = true;
            }
        },
        {
            prepareVolley: function (p, w, state) {
                if (state.burstIndex === 1) {
                    state.count = 3;
                    state.spread = 0.38;
                }
            },
        },
    );

/* choir */
projectileHandler(
        'choir',
        function (p, w, o) {
            o.type = 'note';
            o.homing = 0.11;
            o.life = 190;
            o.radius = 5;
            o.pierce = 3;
        },
        {
            prepareVolley: function (p, w, state) {
                state.count = w.count;
                state.angleMode = 'radial';
                if (w.shots % 3 === 0) {
                    var converted = 0;
                    for (var cb = 0; cb < bullets.length; cb++) {
                        var hostile = bullets[cb];
                        if (
                            !hostile.dead &&
                            !hostile.friendly &&
                            Math.hypot(hostile.x - p.x, hostile.y - p.y) < 950
                        ) {
                            hostile.friendly = true;
                            hostile.damage = Math.max(9, hostile.damage * 2.2);
                            hostile.color = '#ff416c';
                            hostile.sourceId = 'astralChoir';
                            hostile.type = 'note';
                            hostile.homing = 0.11;
                            hostile.pierce = 2;
                            converted++;
                        }
                    }
                    for (var ce = 0; ce < enemies.length; ce++) {
                        var choirEnemy = enemies[ce];
                        if (!choirEnemy.dead && Math.hypot(choirEnemy.x - p.x, choirEnemy.y - p.y) < 850)
                            damageEnemy(choirEnemy, w.damage * 0.9 * state.scale * p.damageMultiplier(), {
                                status: 'shock',
                                direct: true,
                                silent: true,
                            });
                    }
                    addRing(p.x, p.y, '#fff', 850, 4);
                    addRing(p.x, p.y, w.color, 620, 12);
                    pushEffect({ type: 'organWave', x: p.x, y: p.y, angle: p.angle, color: w.color });
                    showToast('THE TWELFTH HYMN · ' + converted + ' SHOTS CONVERTED', w.color);
                }
            },
        },
    );

/* hive */
projectileHandler('hive', function (p, w, o) {
        o.type = 'shell';
        o.radius = 8;
        o.life = 72;
        o.blast = w.blast;
        o.hive = 5;
    });

/* yoyo */
projectileHandler('yoyo', function (p, w, o) {
        o.type = 'disc';
        o.radius = 11;
        o.pierce = 6;
        o.returning = true;
        o.returnAge = 38;
        o.life = 145;
        o.bounce = 1;
        o.clearsBullets = true;
    });

/* gravity-saw */
projectileHandler('gravitySaw', function (p, w, o) {
        o.type = 'disc';
        o.radius = 12;
        o.pierce = 7;
        o.returning = true;
        o.returnAge = 42;
        o.life = 150;
        o.bounce = 1;
        o.clearsBullets = true;
        o.vortex = 125;
    });

/* harpoon */
projectileHandler('harpoon', function (p, w, o) {
        o.type = 'harpoon';
        o.radius = 5;
        o.pierce = 0;
        o.harpoon = true;
        o.life = 100;
    });

/* oracle */
projectileHandler('oracle', function (p, w, o) {
        var fate = (w.shots - 1) % 4;
        o.type = 'card';
        o.radius = 7;
        o.life = 100;
        if (fate === 0) {
            o.color = '#ff6b35';
            o.status = 'burn';
            o.blast = 35;
        } else if (fate === 1) {
            o.color = '#74b9ff';
            o.status = 'freeze';
            o.pierce = 2;
        } else if (fate === 2) {
            o.color = '#ffe66d';
            o.homing = 0.08;
            o.oracleStorm = true;
        } else {
            o.color = '#9b59b6';
            o.vortex = 120;
            o.blast = 82;
            o.speed *= 0.72;
            o.life = 115;
        }
    });

/* toy */
projectileHandler('toy', function (p, w, o) {
        o.type = 'toyStar';
        o.bounce = 1;
        o.radius = 5;
        o.knockback = 3;
        o.life = 105;
    });

/* stapler */
projectileHandler('stapler', function (p, w, o) {
        o.type = 'staple';
        o.nailMark = true;
        o.radius = 4;
        o.knockback = 2.4;
        o.life = 100;
    });

/* dryer */
runtime.defineWeaponHandler('dryer', {
        attack: function (p, w, c) {
            return toolCone(p, w, c, 145, 0.85, 5.2, 'dryer');
        },
    });

/* foam */
projectileHandler('foam', function (p, w, o) {
        o.type = 'foam';
        o.status = 'freeze';
        o.blast = w.blast;
        o.knockback = 3;
        o.radius = 8;
        o.life = 75;
    });

/* blower */
runtime.defineWeaponHandler('blower', {
        attack: function (p, w, c) {
            return toolCone(p, w, c, 260, 1.3, 10, 'blower');
        },
    });

/* pizza */
projectileHandler('pizza', function (p, w, o) {
        o.type = 'pizza';
        o.returning = true;
        o.returnAge = 32;
        o.pierce = 5;
        o.knockback = 3;
        o.radius = 10;
        o.life = 115;
    });

/* sauce */
projectileHandler(
        'sauce',
        function (p, w, o) {
            o.type = 'sauce';
            o.radius = 9;
            o.life = 45;
            o.blast = 58;
            o.status = 'burn';
            o.knockback = 2;
            o.thrown = true;
        },
        { shake: 2.4 },
    );

/* keys */
projectileHandler('keys', function (p, w, o) {
        o.type = 'glyph';
        o.glyph = pick(['!', '?', '#', '@', '%']);
        o.status = o.crit ? 'shock' : '';
        o.radius = 5;
        o.knockback = 2.7;
    });

/* vacuum */
runtime.defineWeaponHandler('vacuum', {
        attack: function (p, w, c) {
            return toolCone(p, w, c, 205, 0.95, -6.5, 'vacuum');
        },
    });

/* heckle */
projectileHandler('heckle', function (p, w, o) {
        o.type = 'glyph';
        o.glyph = pick(['?!', '#@', '!!', '%?', '@!', '!?']);
        o.radius = 7;
        o.knockback = 4;
        o.life = 90;
        o.status = chance(0.28) ? 'curse' : '';
        o.homing = 0.035;
    });

/* blender */
projectileHandler('blender', function (p, w, o) {
        o.type = 'disc';
        o.vortex = 110;
        o.pierce = 3;
        o.knockback = 5;
        o.radius = 9;
        o.life = 85;
    });

/* microwave */
runtime.defineWeaponHandler('microwave', {
        attack: function (p, w, c) {
            return toolCone(p, w, c, 260, 0.48, 3, 'microwave');
        },
    });

/* disco */
projectileHandler(
        'disco',
        function (p, w, o) {
            o.type = 'disco';
            o.bounce = 3;
            o.pierce = 1;
            o.homing = 0.035;
            o.radius = 6;
            o.knockback = 3;
            o.life = 110;
        },
        {
            prepareVolley: function (p, w, state) {
                state.count = 8;
                state.angleMode = 'radial';
            },
            afterVolley: function (p, w, state) {
                if (!synergyActive(p, 'partyLoop') || w.shots % 3 !== 0) return;
                for (var i = 0; i < 4; i++)
                    bullets.push(
                        new Bullet({
                            x: p.x,
                            y: p.y,
                            angle: state.angle + (i * TAU) / 4 + visualTick * 0.02,
                            speed: 8.5,
                            damage: w.damage * state.scale * p.damageMultiplier() * 0.42,
                            friendly: true,
                            color: i % 2 ? '#b9ecff' : '#ffd1f1',
                            sourceId: 'discoBall',
                            type: 'disco',
                            radius: 5,
                            bounce: 2,
                            homing: 0.04,
                            life: 90,
                        }),
                    );
                p.mana = Math.min(p.maxMana, p.mana + 6);
                addRing(p.x, p.y, '#ffb9ee', 80, 3);
            },
        },
    );

/* coffee */
projectileHandler(
        'coffee',
        function (p, w, o) {
            o.type = 'coffee';
            o.status = 'burn';
            o.knockback = 3;
            o.radius = 4;
            o.life = 36;
            o.speed *= 0.8;
            o.thrown = true;
        },
        {
            prepareVolley: function (p, w, state) {
                if (w.shots % 5 === 0) {
                    state.count = 8;
                    state.spread = 0.85;
                    p.mana = Math.min(p.maxMana, p.mana + 9);
                    addFloat('DOUBLE ESPRESSO!', p.x, p.y - 38, '#ffdfa5');
                }
            },
        },
    );

/* heckling-mouth */
runtime.defineProjectileRenderer('hecklingMouth', {
        draw: function (b, g) {
            g.font = 'bold 17px monospace';
            g.textAlign = 'center';
            g.textBaseline = 'middle';
            g.lineWidth = 3;
            g.strokeStyle = '#421134';
            g.strokeText(b.glyph || '?!', 0, 0);
            g.fillStyle = '#fff0fa';
            g.fillText(b.glyph || '?!', 0, 0);
        },
    });

/* keyboard-gun */
runtime.defineProjectileRenderer('keyboardGun', {
        draw: function (b, g) {
            g.fillStyle = '#332944';
            g.fillRect(-7, -8, 14, 16);
            g.strokeStyle = '#dfd0ff';
            g.lineWidth = 2;
            g.strokeRect(-7, -8, 14, 16);
            g.fillStyle = '#fff';
            g.font = 'bold 12px monospace';
            g.textAlign = 'center';
            g.textBaseline = 'middle';
            g.fillText(b.glyph || '!', 0, 1);
        },
    });

/* pizza-cutter */
runtime.defineProjectileRenderer('pizzaCutter', {
        draw: function (b, g) {
            g.rotate(b.age * 0.35);
            g.fillStyle = '#677078';
            g.beginPath();
            g.arc(0, 0, 10, 0, TAU);
            g.fill();
            g.strokeStyle = '#eff5f5';
            g.lineWidth = 3;
            g.stroke();
            g.fillStyle = '#373e42';
            g.beginPath();
            g.arc(0, 0, 3, 0, TAU);
            g.fill();
            for (var i = 0; i < 4; i++) {
                var a = (i * TAU) / 4;
                g.strokeStyle = '#c6d1d6';
                g.beginPath();
                g.moveTo(Math.cos(a) * 4, Math.sin(a) * 4);
                g.lineTo(Math.cos(a) * 8, Math.sin(a) * 8);
                g.stroke();
            }
        },
    });

/* hot-sauce-bottle */
runtime.defineProjectileRenderer('hotSauceBottle', {
        draw: function (b, g) {
            var height = Math.sin(Math.PI * Math.min(1, b.age / 45)) * 22;
            g.save();
            g.rotate(-Math.atan2(b.vy, b.vx));
            g.fillStyle = 'rgba(10,4,7,.24)';
            g.beginPath();
            g.ellipse(0, 3, 10, 4, 0, 0, TAU);
            g.fill();
            g.translate(0, -height);
            g.rotate(b.age * 0.17);
            g.fillStyle = '#6b2927';
            g.fillRect(-4, -13, 8, 5);
            g.fillStyle = '#fff1d8';
            g.fillRect(-5, -8, 10, 3);
            g.fillStyle = '#ff6645';
            g.beginPath();
            g.moveTo(-7, -5);
            g.lineTo(7, -5);
            g.lineTo(8, 10);
            g.lineTo(-8, 10);
            g.closePath();
            g.fill();
            g.strokeStyle = '#ffd6a8';
            g.lineWidth = 2;
            g.stroke();
            g.fillStyle = '#ffe5aa';
            g.fillRect(-4, 0, 8, 5);
            g.restore();
        },
    });

/* toy-blaster */
runtime.defineProjectileRenderer('toyBlaster', {
        draw: function (b, g) {
            g.rotate(b.age * 0.13);
            g.fillStyle = '#ff92ca';
            g.strokeStyle = '#fff';
            g.lineWidth = 2;
            g.beginPath();
            for (var i = 0; i < 10; i++) {
                var a = (i * TAU) / 10,
                    r = i % 2 ? 4 : 9;
                if (i) g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
                else g.moveTo(Math.cos(a) * r, Math.sin(a) * r);
            }
            g.closePath();
            g.fill();
            g.stroke();
        },
    });

/* stapler-gun */
runtime.defineProjectileRenderer('staplerGun', {
        draw: function (b, g) {
            g.strokeStyle = '#e9e4df';
            g.lineWidth = 3;
            g.beginPath();
            g.moveTo(-7, -5);
            g.lineTo(7, -5);
            g.lineTo(7, 5);
            g.moveTo(-7, -5);
            g.lineTo(-7, 5);
            g.stroke();
        },
    });

/* hair-dryer */
runtime.defineProjectileRenderer('hairDryer', {
        draw: function (b, g) {
            g.strokeStyle = '#ffb1d1';
            g.lineWidth = 3;
            for (var i = -1; i <= 1; i++) {
                g.beginPath();
                g.moveTo(-9, i * 5);
                g.quadraticCurveTo(0, i * 5 + Math.sin(b.age * 0.3 + i) * 3, 11, i * 5);
                g.stroke();
            }
        },
    });

/* foam-launcher */
runtime.defineProjectileRenderer('foamLauncher', {
        draw: function (b, g) {
            g.fillStyle = 'rgba(184,239,255,.45)';
            g.strokeStyle = '#fff';
            g.lineWidth = 2;
            g.beginPath();
            g.arc(0, 0, 8 + Math.sin(b.age * 0.18), 0, TAU);
            g.fill();
            g.stroke();
            g.fillStyle = '#fff';
            g.beginPath();
            g.arc(-3, -3, 2, 0, TAU);
            g.fill();
        },
    });

/* leaf-blower */
runtime.defineProjectileRenderer('leafBlower', {
        draw: function (b, g) {
            g.rotate(Math.sin(b.age * 0.14) * 0.3);
            g.fillStyle = '#c3ec88';
            g.strokeStyle = '#e8ffb9';
            g.beginPath();
            g.moveTo(11, 0);
            g.quadraticCurveTo(-2, -11, -9, 0);
            g.quadraticCurveTo(-2, 9, 11, 0);
            g.fill();
            g.stroke();
        },
    });

/* disco-ball */
runtime.defineProjectileRenderer('discoBall', {
        draw: function (b, g) {
            g.rotate(b.age * 0.18);
            g.fillStyle = b.age % 12 < 6 ? '#ffcaff' : '#b8efff';
            g.fillRect(-6, -6, 12, 12);
            g.strokeStyle = '#fff';
            g.lineWidth = 2;
            g.strokeRect(-6, -6, 12, 12);
        },
    });

/* coffee-machine */
runtime.defineProjectileRenderer('coffeeMachine', {
        draw: function (b, g) {
            g.fillStyle = '#573027';
            g.beginPath();
            g.moveTo(9, 0);
            g.quadraticCurveTo(-3, -6, -8, 0);
            g.quadraticCurveTo(-3, 6, 9, 0);
            g.fill();
            g.fillStyle = '#fff2cc';
            g.beginPath();
            g.arc(2, -2, 1.7, 0, TAU);
            g.fill();
        },
    });

/* blender */
runtime.defineProjectileRenderer('blender', {
        draw: function (b, g) {
            g.rotate(b.age * 0.35);
            g.strokeStyle = '#a8ffe4';
            g.lineWidth = 3;
            for (var i = 0; i < 4; i++) {
                g.rotate(TAU / 4);
                g.beginPath();
                g.moveTo(0, 0);
                g.lineTo(11, 2);
                g.stroke();
            }
            g.fillStyle = '#fff';
            g.beginPath();
            g.arc(0, 0, 3, 0, TAU);
            g.fill();
        },
    });
});

DKBoot.add(116, "classic", function () {
(CLASSIC_REWORK_IDS = ['rustPistol','scattergun','pocketMortar','starforgeMinigun','boomerangCog']);

(classicBaseFire = function (w, angle, power, burstIndex) {
    return fireWeaponVolleyBase(this, w, angle, power, burstIndex);
});

['rustPistol','scattergun','starforgeMinigun'].forEach(function(id){
    var base=runtime.content.weaponHandlers[id==='rustPistol'?'bullet':id==='scattergun'?'scatter':'minigun'];
    runtime.defineWeaponHandler('classic_'+id,Object.assign({},base,{attack:classicFireVolley}));
    runtime.defineWeapon(id,{handler:'classic_'+id,grip:'classic_'+id,pose:'classicGun',reworkedIn:'1.8.3'});
});

runtime.defineWeapon('rustPistol',{desc:'Eight-round magazine; R reloads. Hand recoil leaves your feet planted. At mastery every fifth trigger sends a bright piercing double round.'});

runtime.defineWeapon('scattergun',{damage:2.25,desc:'Five-shell pump shotgun. Six pellets hit 1.75× at close range and lose power farther away. R feeds shells into the tube; firing interrupts a partial reload.'});

runtime.defineWeapon('starforgeMinigun',{desc:'A mana-fed star cannon that reaches full speed after a short barrel spin-up. Costs 0.5 mana per shot and never overheats. Move at 30% speed while firing.'});

runtime.defineWeapon('pocketMortar',{handler:'classicMortar',grip:'classic_pocketMortar',pose:'classicGun',reworkedIn:'1.8.3',
    desc:'Lobs a visible shell over cover into a marked landing zone. The growing floor shadow shows when the blast will land.'});

/* classic-mortar */
runtime.defineWeaponHandler('classicMortar',{attack:function(p,w,c){
    var a=c.angle==null?p.angle:c.angle,range=320,nearest=null;
    enemies.forEach(function(e){
        var d=Math.hypot(e.x-p.x,e.y-p.y);
        if (!e.dead&&d>55&&d<600&&Math.abs(angleDiff(Math.atan2(e.y-p.y,e.x-p.x),a))<.24&&(!nearest||d<nearest.d))nearest={e:e,d:d};
    });
    if(nearest)range=nearest.d;
    var tx=clamp(p.x+Math.cos(a)*range,-ARENA_LIMIT+24,ARENA_LIMIT-24),
        ty=clamp(p.y+Math.sin(a)*range,-ARENA_LIMIT+24,ARENA_LIMIT-24),duration=clamp(range/8.8,24,55),
        b=arsenalShot(p,w,c,{type:'classicMortarShell',noContact:true,ghost:true,radius:6,blast:w.blast,
            flightTotal:duration,flightX:p.x+Math.cos(a)*35,flightY:p.y+Math.sin(a)*35,
            landingX:tx,landingY:ty,life:duration+1,height:0});
    b.status=b.status||'';
    var s=classicContextState(p,w,c);s.recoil=1;s.shots++;s.muzzleMs=80;
    addWeaponFlash(w,p.x+Math.cos(a)*39,p.y+Math.sin(a)*39,a);classicActionSound(p,w,'shot');
    screenShake=Math.max(screenShake,2);return true;
}});

/* classic-2 */
runtime.defineProjectileModel('classicMortarShell',{type:'classicMortarShell'});

runtime.defineWeapon('boomerangCog',{category:'THROWN',handler:'classicCog',grip:'classic_boomerangCog',pose:'THROWN',releasePoint:.38,reworkedIn:'1.8.3',
    desc:'Throw a clockwork cog, then catch its return. It cuts on both passes; a clean catch brings the next throw ready sooner.'});

/* classic-cog */
runtime.defineWeaponHandler('classicCog',{attack:function(p,w,c){
    var s=classicContextState(p,w,c),b=arsenalShot(p,w,c,{type:'classicCog',radius:9,pierce:4,returning:true,returnAge:26,life:150,bounce:1,
        classicOwner:p===player&&!c.echo&&!c.floating?p:null,classicWeapon:w});
    if (p===player&&!c.echo&&!c.floating)s.cog=b;
    s.shots++;classicActionSound(p,w,'shot');return true;
}});

/* classic-3 */
runtime.defineProjectileModel('classicCog',{type:'classicCog'});
});

DKBoot.add(118, "starforge-minigun", function () {
runtime.defineProjectileRenderer('starforgeMinigun', {draw:function(b,g){
    g.save();g.shadowBlur=(runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off')?5:0;g.fillStyle='#d4a3ff';g.strokeStyle='#fff4ff';g.lineWidth=1;
    g.beginPath();for(var i=0;i<8;i++){var a=i*TAU/8,r=i%2?2.3:6;if(!i)g.moveTo(Math.cos(a)*r,Math.sin(a)*r);else g.lineTo(Math.cos(a)*r,Math.sin(a)*r);}g.closePath();g.fill();g.stroke();g.restore();
}});

/* classic-weapons */
(classicBaseDrawState = weaponDrawState);

weaponDrawState=function(w,p,displayOnly,floating){
    var s=classicBaseDrawState(w,p,displayOnly,floating);
    s.classic=isClassicRework(w)&&p&&(!displayOnly||floating)?classicState(p,w):null;
    return s;
};

runtime.defineHandPose('classicGun',{duration:10,apply:function(g,w,s){
    var f=s.classic,recoil=f?f.recoil:s.active?s.impact:0;
    g.translate(-recoil*(w.id==='scattergun'?8:w.id==='pocketMortar'?7:4),0);g.rotate(-recoil*(w.id==='scattergun'?.055:.025));
    if(f&&f.reloadRemaining>0){
        var u=clamp(f.reloadProgress||0,0,1),snap=function(v){v=clamp(v,0,1);return 1-Math.pow(1-v,3.3)+Math.sin(v*Math.PI)*.14*(1-v);};
        if(w.id==='scattergun'&&(w.level||1)<3){
            var feedSnap=Math.sin(snap(u)*Math.PI);
            g.translate(-feedSnap*2.5,-feedSnap*2.2);
            g.rotate(0.21*feedSnap);
        } else {
            var rot=u<.25?-0.22*snap(u/.25):u<.72?-0.22+0.44*snap((u-.25)/.47):0.22*(1-snap((u-.72)/.28));
            var slapY=(u>.52&&u<.74)?-3.2*Math.sin(((u-.52)/.22)*Math.PI):0;
            var rackX=u>.78?-3.8*Math.sin(snap((u-.78)/.22)*Math.PI):0;
            g.translate(rackX,slapY);
            g.rotate(rot);
        }
    }
}});

CLASSIC_REWORK_IDS.forEach(function(id){runtime.defineWeaponGrip('classic_'+id,{radius:3.8,hands:[
    {x:13,y:8,layer:'front',position:function(s){return classicHand(s,WEAPON_DEFS[id],true);}},
    {x:29,y:5,layer:'front',position:function(s){return classicHand(s,WEAPON_DEFS[id],false);}}
]});});

CLASSIC_REWORK_IDS.forEach(function(id){runtime.defineHeldWeaponRenderer('classic_'+id,{draw:function(w,g,s){
    var f=s.classic||{},u=f.reloadProgress||0;
    g.shadowBlur=0;g.lineJoin='round';
    if(id==='rustPistol'){
        classicRect(g,6,-5,24,9,'#55514d');classicRect(g,11,4,7,11,'#8c613c');
        classicRect(g,27,-3,6,5,'#b8a16b');g.fillStyle='#eee0a5';g.fillRect(8,-4,9,1.5);
        if(f.reloadRemaining>0){
            var mag=classicReloadMotion(f,w);
            if(mag.visible){g.save();g.translate(13.5+mag.x,14+mag.y);g.rotate(mag.angle);classicRect(g,-2.5,-1,5,8,'#383632');g.fillStyle='#e8d39b';g.fillRect(-1.5,-2,3,2);g.restore();}
            var rack=Math.sin(clamp((u-.82)/.18,0,1)*Math.PI)*4;
            if(rack>0){classicRect(g,7-rack,-5,20,4,'#777c7d');g.fillStyle='#272d30';g.fillRect(22,-3,3,2);}
        }
        if(w.level>=3){g.fillStyle=f.lastShotMastery&&f.muzzleMs>0?'#fff4c8':'#cca35c';for(var k=0;k<5;k++)g.fillRect(9+k*3,-2,1.4,2);}
    }else if(id==='scattergun'){
        g.fillStyle='#855737';g.strokeStyle='#281d19';g.beginPath();g.moveTo(3,-4);g.lineTo(18,-5);g.lineTo(20,4);g.lineTo(11,7);g.lineTo(3,6);g.closePath();g.fill();g.stroke();
        classicRect(g,16,-6,22,5,'#5e6265');classicRect(g,19,1,17,4,'#3d4143');classicRect(g,36,-7,6,8,'#252a2c');
        var pull=f.pumpRemaining>0?8*Math.sin((f.pumpProgress||0)*Math.PI):0;classicRect(g,25-pull,2,10,6,'#b3753e');
        if(f.reloadRemaining>0){var shell=classicReloadMotion(f,w);if(shell.visible){g.save();g.translate(20+shell.x,9+shell.y);g.rotate(shell.angle);classicRect(g,-3.5,-1.5,7,3,'#c88146');g.fillStyle='#ffe1a3';g.fillRect(2,-1.5,1.5,3);g.restore();}}
    }else if(id==='pocketMortar'){
        classicRect(g,6,-7,24,15,'#484746');classicRect(g,21,-8,16,16,'#aa7737');
        g.fillStyle='#252321';g.beginPath();g.ellipse(38,0,4,8,0,0,TAU);g.fill();g.strokeStyle='#e6ba6a';g.stroke();g.fillStyle='#efd5a3';g.fillRect(13,-5,4,3);
    }else if(id==='starforgeMinigun'){
        classicRect(g,5,-7,23,14,'#3b2947');classicRect(g,27,-6,17,12,'#736584');
        var angle=f.spinAngle==null?(s.floating?s.tick*.15:0):f.spinAngle;
        for(var b=0;b<3;b++){var y=Math.sin(angle+b*TAU/3)*4;classicRect(g,26,y-1.5,19,3,b===0?'#c9b0dc':'#967fab');}
        classicRect(g,42,-7,5,14,'#2c2436');g.fillStyle='#dbb2ff';g.beginPath();g.arc(18,0,5,0,TAU);g.fill();g.fillStyle='#fff4ff';g.beginPath();g.arc(18,0,2,0,TAU);g.fill();
    }else if(!f.cog&&!s.released||s.displayOnly){classicCogArt(g,20,0,11,w.color,f.catchMs>0?-.2:0);}
}});runtime.defineWeapon(id,{heldRenderer:'classic_'+id});});
});

DKBoot.add(120, "classic-api", function () {
runtime.classicArsenal={ids:CLASSIC_REWORK_IDS.slice(),actionSound:classicActionSound,falloff:classicScatterFalloff,
    state:function(id){return player&&classicState(player,player.getWeapon(id||player.weapon.id));},
    reload:function(){return player&&player.reloadFirearm();},
    refill:function(){if(!player)return false;(player.classicStateList||[]).forEach(function(s){s.ammo=s.capacity;s.reloadRemaining=0;s.reloadProgress=0;s.reloadStage='none';s.pumpRemaining=0;s.recoil=0;});player.floatingSlots.forEach(function(slot){if(slot&&slot.classic){slot.classic.ammo=slot.classic.capacity;slot.classic.reloadRemaining=0;slot.classic.pumpRemaining=0;slot.classic.reloadStage='none';}});syncSisuAmmoHUD();return true;},
    snapshot:function(){return player?(player.classicStateList||[]).map(function(s){return{id:s.weapon.id,ammo:s.ammo,capacity:s.capacity,reloadRemaining:s.reloadRemaining,pumpRemaining:s.pumpRemaining,spin:s.spin,shots:s.shots,catches:s.catches};}):[];}
};
});

DKBoot.add(127, "reworked-controllers", function () {
runtime.rework184 = {
        version:'1.8.4',
        ids:['ricochetRevolver','burstCarbine','chainFlail','reedCrossbow','hiveLauncher','oracleDeck'],
        controllers:Object.create(null),
        register:function(id,controller) {
            if(!WEAPON_DEFS[id] || !controller || typeof controller.state!=='function')
                throw new Error('Invalid reworked weapon controller: '+id);
            this.controllers[id]=controller;
            return controller;
        },
        state:function(id,p,w,context) {
            var controller=this.controllers[id];
            if(!controller)return null;
            p=p||player;
            if(!p)return null;
            w=w||(p.getWeapon&&p.getWeapon(id))||WEAPON_DEFS[id];
            return controller.state(p,w,context||{});
        },
        snapshot:function() {
            var out={},p=player;
            if(!p)return out;
            var self=this;
            this.ids.forEach(function(id){
                var w=p.getWeapon(id),controller=self.controllers[id];
                if(w && controller && typeof controller.snapshot==='function')out[id]=controller.snapshot(p,w);
            });
            return out;
        },
        cancelActions:function(p) {
            p=p||player;
            if(!p)return false;
            var self=this;
            p.inventory.forEach(function(w){
                var c=self.controllers[w.id];
                if(c && typeof c.cancel==='function')c.cancel(p,w);
            });
            p.charge=0;
            return true;
        },
        refill:function(p) {
            p=p||player;
            if(!p)return false;
            var self=this;
            p.inventory.forEach(function(w){
                var c=self.controllers[w.id];
                if(c && typeof c.refill==='function')c.refill(p,w);
            });
            syncSisuAmmoHUD();
            return true;
        },
    };
});

DKBoot.add(130, "grounded-guns", function () {
(GUN184_IDS = ['ricochetRevolver','burstCarbine']);

(gun184ShotContext = null, gun184OriginalFlash = addWeaponFlash);

addWeaponFlash=function(w,x,y,angle){
    var c=gun184ShotContext;
    if(gun184Is(w)&&c&&c.w===w){var m=gun184Muzzle(c.p,w,c.s,c.angle);x=m.x;y=m.y;}
    return gun184OriginalFlash(w,x,y,angle);
};

(gun184BaseFire = function (w, angle, power, burstIndex) {
    return fireWeaponVolleyBase(this, w, angle, power, burstIndex);
});

GUN184_IDS.forEach(function(id){
    var base=runtime.content.weaponHandlers.bullet;
    runtime.defineWeaponHandler('gun184_'+id,Object.assign({},base,{attack:gun184Attack,configureProjectile:function(p,w,o,c){
        if(base.configureProjectile)base.configureProjectile(p,w,o,c);
        var shot=gun184ShotContext,s=shot&&shot.p===p?shot.s:gun184State(p,w),m=gun184Muzzle(p,w,s,c.angle);
        o.x=m.x;o.y=m.y;
    }}));
    runtime.defineWeapon(id,{handler:'gun184_'+id,burst:0,reworkedIn:'1.8.4'});
    runtime.rework184.register(id,{cancel:gun184CancelActions,state:function(p,w,c){return gun184State(p,w,c);},refill:function(p,w){
        var s=gun184State(p,w);gun184Refill(s);
        (p.floatingSlots||[]).forEach(function(slot){if(slot&&slot.id===w.id&&slot.gun184)gun184Refill(slot.gun184);});
    },snapshot:function(p,w){return gun184Snapshot(gun184State(p,w));}});
});

runtime.defineWeapon('ricochetRevolver',{desc:'Six-round cylinder with animated reload (R). Hand recoil keeps your feet planted. Each of three stone bounces sharpens the round by 12%; bright bank sparks reveal its new path.'});

runtime.defineWeapon('burstCarbine',{desc:'18-round magazine; R reloads. Three shots fire 66 ms apart at base speed, with climbing hand recoil. The last round has +22% critical chance. Reloading cancels the remaining burst.'});

window.gun184TryAttack = function (p, w, now) {
    var s=gun184State(p,w),rate=w.rate/p.attackRateMultiplier();
    if(now-p.lastShot<rate||s.cooldownMs>0||s.burstRemaining>0||s.reloadRemaining>0)return false;
    if(s.ammo<=0){gun184Reload(p,w,s);return false;}
    if(!p.spendMana(w.mana||0))return false;
    p.lastShot=attackDeadline18(p,now,w.rate/p.attackRateMultiplier());w.shots++;p.beginMemoryAttack();p.beginAttackAnimation(w,1);
    var fired=runtime.weapons.execute(p,w,{angle:p.angle,power:1,burstIndex:0});
    p.releasePrimedMemory();p.queueAttackEchoes(w,p.angle,1);
    if(p.passives.gunslinger){p.gunTriggers++;if(p.gunTriggers%5===0)pendingShots.push({frames:4,kind:'gunSide',weaponId:w.id,level:w.level,angle:p.angle,
        damage:w.damage*weaponLevelScale(w)*p.damageMultiplier()*.65,color:w.color,speed:w.speed||15});}
    updateWeaponHUD();return fired!==false;
};
});

DKBoot.add(133, "grounded-guns-api", function () {
runtime.guns184={ids:GUN184_IDS.slice(),state:function(id){return player&&gun184State(player,player.getWeapon(id||player.weapon.id));},
    snapshot:function(){return player?(player.gun184StateList||[]).map(gun184Snapshot):[];},reload:function(){return player&&player.reloadFirearm();}};
});

DKBoot.add(135, "linked-flail-crossbow", function () {
(function () {
    var api=runtime.rework184;
    function action(id,kind,weight){if(runtime.weaponAudio)runtime.weaponAudio.action(id,kind,weight||1);}
    function fresh(w){return w.id==='chainFlail'?{weapon:w,head:null,phase:'idle',swingSide:1,swings:0,hits:0,deflections:0}:
        {weapon:w,loaded:true,tension:0,reloadProgress:1,reloadRemaining:0,reloadTotal:0,reloadStage:'ready',recoil:0,shots:0,lastPower:0};}
    function state(p,w,c){
        c=c||{}; if(!p||!w)return null;
        // Echoes and floating weapons never borrow the manually held weapon's cycle.
        var owner=p;
        if(c.floating&&player){
            var slot=player.floatingSlots.find(function(s){return s&&s.id===w.id;});
            if(slot)owner=slot;
        } else if(c.echo){
            if(!Object.prototype.hasOwnProperty.call(p,'chainReedEcho184'))p.chainReedEcho184={};
            owner=p.chainReedEcho184;
        }
        if(!Object.prototype.hasOwnProperty.call(owner,'chainReedStates184'))owner.chainReedStates184={};
        var s=owner.chainReedStates184[w.id];
        if(!s||(!c.echo&&s.weapon!==w))s=owner.chainReedStates184[w.id]=fresh(w);
        // Trial Clear replaces slashes without updating the old head. Recover the cycle.
        if(w.id==='chainFlail'&&s.head&&(s.head.dead||slashes.indexOf(s.head)<0)){
            s.head.dead=true;s.head=null;s.phase='idle';
        }
        return s;
    }
    function resetCycle(s){if(!s)return;if(s.head)s.head.dead=true;s.head=null;s.phase='idle';s.loaded=true;s.tension=0;s.reloadRemaining=0;s.reloadProgress=1;s.reloadStage='ready';}
    function cancelCycle(s){if(!s)return;if(s.head)s.head.dead=true;s.head=null;s.phase='idle';s.tension=0;}
    function cancelActions(p,w){
        if(p.chainReedStates184)cancelCycle(p.chainReedStates184[w.id]);
        (p.floatingSlots||[]).forEach(function(slot){if(slot&&slot.id===w.id&&slot.chainReedStates184)cancelCycle(slot.chainReedStates184[w.id]);});
        if(p.chainReedEcho184&&p.chainReedEcho184.chainReedStates184)cancelCycle(p.chainReedEcho184.chainReedStates184[w.id]);
        if(p.weapon===w&&w.id==='reedCrossbow')p.charge=0;
    }
    function refill(p,w){resetCycle(state(p,w));
        (p.floatingSlots||[]).forEach(function(slot){if(slot&&slot.id===w.id&&slot.chainReedStates184)resetCycle(slot.chainReedStates184[w.id]);});
        if(p.chainReedEcho184&&p.chainReedEcho184.chainReedStates184)resetCycle(p.chainReedEcho184.chainReedStates184[w.id]);
    }
    ['chainFlail','reedCrossbow'].forEach(function(id){api.register(id,{state:state,refill:refill,cancel:cancelActions,snapshot:function(p,w,c){
        var s=state(p,w,c);return {phase:s.phase,loaded:s.loaded,tension:s.tension,reloadRemaining:s.reloadRemaining,reloadProgress:s.reloadProgress,
            reloadStage:s.reloadStage,shots:s.shots,swings:s.swings,hits:s.hits,deflections:s.deflections,head:s.head&&!s.head.dead?{x:s.head.x,y:s.head.y,angle:s.head.angle,phase:s.head.phase}:null};
    }});});
    function segmentDistance(x,y,ax,ay,bx,by){var dx=bx-ax,dy=by-ay,q=dx*dx+dy*dy,
        t=q?clamp(((x-ax)*dx+(y-ay)*dy)/q,0,1):0;return Math.hypot(x-ax-t*dx,y-ay-t*dy);}
    function ChainHead184(p,w,c,s){
        this.owner=player||p;this.startX=p.x;this.startY=p.y;this.offsetX=p.x-this.owner.x;this.offsetY=p.y-this.owner.y;
        this.state=s;this.angle=c.angle==null?p.angle:c.angle;this.aim=this.angle;this.side=s.swingSide;
        this.duration=Math.max(140,w.rate/(p.attackRateMultiplier()*((c.floating?p.floatRateMultiplier:1)||1))*.86);
        this.ageMs=0;this.life=this.maxLife=this.duration/16.67;this.radius=13;this.reach=w.reach||128;
        this.sourceId=w.id;this.color=w.color;this.friendly=true;this.dead=false;this.hitIds={};this.deflected={};
        this.crit=chance(p.stats.crit||0);this.damage=w.damage*weaponLevelScale(w)*p.damageMultiplier()*(c.power||1)*(this.crit?GAME_DATA.game.combat.criticalMultiplier:1);
        this.knockback=6;this.status=w.status||'';this.phase='windup';this.sweepSound=false;
        if(p.resonanceTimer>0){if(p.resonanceKind==='ASHFIRE')this.status='burn';else if(p.resonanceKind==='WHITEOUT')this.status='freeze';
            else if(p.resonanceKind==='OVERCHARGE')this.status='shock';else if(p.resonanceKind==='UNDERTOW')this.knockback+=7;else if(p.resonanceKind==='NULL TIDE')this.knockback=-5;
            else if(p.resonanceKind==='GOLD SCRIPT'){this.damage*=1.2*(this.crit?1:3);this.crit=true;}
            else if(p.resonanceKind==='OVERFORGE'){this.damage*=1.2;this.status='burn';}
            else if(p.resonanceKind==='SECOND HAND')this.damage*=1.1;
            else if(p.resonanceKind==='MYCELIUM')this.status='poison';}
        this.place(0);this.prevX=this.x;this.prevY=this.y;s.head=this;s.phase='windup';
    }
    ChainHead184.prototype.place=function(t){
        var bend,reach;
        this.ax=this.owner.x+this.offsetX+Math.cos(this.aim)*21;this.ay=this.owner.y+this.offsetY+Math.sin(this.aim)*21;
        if(t<.19){var u=t/.19;this.phase='windup';bend=-2.45+.35*u;reach=35+(this.reach-35)*u*u;}
        else if(t<.73){var u=(t-.19)/.54;this.phase='sweep';bend=-2.1+4.5*u;reach=this.reach*(.94+.06*Math.sin(u*Math.PI));}
        else{var u=clamp((t-.73)/.27,0,1);this.phase='return';bend=2.4-2.05*u;reach=this.reach+(38-this.reach)*u;}
        this.angle=this.aim+bend*this.side;this.x=this.ax+Math.cos(this.angle)*reach;this.y=this.ay+Math.sin(this.angle)*reach;
    };
    ChainHead184.prototype.contact=function(){
        for(var i=0;i<enemies.length;i++){var e=enemies[i];if(e.dead||e.hidden||this.hitIds[e.id])continue;
            if(segmentDistance(e.x,e.y,this.prevX,this.prevY,this.x,this.y)>e.radius+this.radius && segmentDistance(e.x,e.y,this.ax,this.ay,this.x,this.y)>e.radius+6)continue;
            this.hitIds[e.id]=true;this.state.hits++;
            damageEnemy(e,this.damage,{sourceId:this.sourceId,direct:true,crit:this.crit,status:this.status,knockback:this.knockback,angle:Math.atan2(e.y-this.ay,e.x-this.ax)});
            addParticles(e.x,e.y,'#dbe6df',5,2.5);addRing(e.x,e.y,this.color,17,2);
            action('chainFlail','impact',.75);screenShake=Math.max(screenShake,this.crit?4:2.5);
            if(player&&player.passives.closeQuarters&&!this.closeQuartersProc){this.closeQuartersProc=true;player.armor=Math.min(player.maxArmor,player.armor+.35);player.armorRegenDelay=Math.max(0,player.armorRegenDelay-180);}
        }
        for(var j=0;j<biomeProps.length;j++){var prop=biomeProps[j],key='p'+prop.id;
            if(!prop.dead&&!this.hitIds[key]&&(segmentDistance(prop.x,prop.y,this.prevX,this.prevY,this.x,this.y)<prop.radius+this.radius || segmentDistance(prop.x,prop.y,this.ax,this.ay,this.x,this.y)<prop.radius+6)){this.hitIds[key]=true;hitBiomeProp(prop,this);}}
        for(var bidx=0;bidx<bullets.length;bidx++){var b=bullets[bidx];if(b.dead||b.friendly||this.deflected[b.id])continue;
            if(segmentDistance(b.x,b.y,this.prevX,this.prevY,this.x,this.y)>this.radius+(b.radius||4)&&segmentDistance(b.x,b.y,this.ax,this.ay,this.x,this.y)>5+(b.radius||4))continue;
            this.deflected[b.id]=true;b.friendly=true;b.damage=Math.max(2,b.damage*2);b.color=this.color;
            var ba=Math.atan2(b.y-this.ay,b.x-this.ax),speed=Math.max(6,Math.hypot(b.vx,b.vy)*1.35);
            b.vx=Math.cos(ba)*speed;b.vy=Math.sin(ba)*speed;this.state.deflections++;action('chainFlail','impact',.5);
        }
    };
    ChainHead184.prototype.update=function(step){
        if(this.dead)return;
        var ms=Math.max(0,step)*1000/60,n=Math.max(1,Math.ceil(ms/6));
        for(var i=0;i<n;i++){
            this.prevX=this.x;this.prevY=this.y;this.ageMs=Math.min(this.duration,this.ageMs+ms/n);this.place(this.ageMs/this.duration);
            if(this.phase==='sweep'){if(!this.sweepSound){this.sweepSound=true;action('chainFlail','sweep',.9);}this.contact();}
            if(this.ageMs>=this.duration){this.dead=true;this.state.phase='idle';if(this.state.head===this)this.state.head=null;action('chainFlail','catch',.5);break;}
        }
        this.life=Math.max(0,(this.duration-this.ageMs)/16.67);if(!this.dead)this.state.phase=this.phase;
    };
    ChainHead184.prototype.draw=function(){
        if(!isWorldVisible(this.x,this.y,this.reach+20))return;
        ctx.save();ctx.strokeStyle='#263137';ctx.lineWidth=2;ctx.lineCap='round';
        var dx=this.x-this.ax,dy=this.y-this.ay,length=Math.hypot(dx,dy),links=Math.max(3,Math.ceil(length/10));
        var sag=this.phase==='sweep'?2:Math.sin(Math.PI*this.ageMs/this.duration)*10;
        for(var i=0;i<links;i++){var t=(i+.5)/links,x=this.ax+dx*t,y=this.ay+dy*t+Math.sin(t*Math.PI)*sag;
            ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(dy,dx));ctx.fillStyle=i%2?'#91a4aa':'#c4d0d1';ctx.beginPath();ctx.ellipse(0,0,5,i%2?1.5:2.4,0,0,TAU);ctx.fill();ctx.stroke();ctx.restore();}
        if(this.phase==='sweep'){
            ctx.save();ctx.globalAlpha=.56;ctx.strokeStyle='#ffecac';ctx.lineWidth=.9;
            ctx.shadowColor='#9bfff0';ctx.shadowBlur=(runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off')?4:0;
            ctx.beginPath();ctx.moveTo(this.ax,this.ay);ctx.quadraticCurveTo((this.ax+this.x)/2,(this.ay+this.y)/2+3,this.x,this.y);ctx.stroke();ctx.restore();
        }
        ctx.translate(this.x,this.y);ctx.rotate(this.angle+.25*this.side);ctx.fillStyle='#95a5a6';ctx.strokeStyle='#111';ctx.lineWidth=2;
        ctx.beginPath();ctx.arc(0,0,8,0,TAU);ctx.fill();ctx.stroke();
        ctx.strokeStyle='#bdc3c7';for(var sp=0;sp<8;sp++){var a=sp*TAU/8;ctx.beginPath();ctx.moveTo(Math.cos(a)*7,Math.sin(a)*7);ctx.lineTo(Math.cos(a)*11,Math.sin(a)*11);ctx.stroke();}ctx.restore();
    };
    runtime.defineWeapon('chainFlail',{handler:'linkedFlail184',desc:'Whip a linked iron head through a broad arc. The head and energized chain strike close or distant foes once per swing, then reel home. The taut chain reflects hostile shots.'});
    runtime.defineWeaponHandler('linkedFlail184',{attack:function(p,w,c){var s=state(p,w,c);if(s.head&&!s.head.dead)return false;
        s.swingSide*=-1;s.swings++;var head=new ChainHead184(p,w,c,s);slashes.push(head);action(w.id,'wind',c.echo?.45:c.floating?.6:1);return true;}});
    function flailTryAttack(p,w,now){
        var s=state(p,w);if(s.head&&!s.head.dead||now-p.lastShot<w.rate/p.attackRateMultiplier())return false;
        if(!p.spendMana(w.mana||0))return false;p.lastShot=attackDeadline18(p,now,w.rate/p.attackRateMultiplier());w.shots++;p.beginMemoryAttack();p.beginAttackAnimation(w,1);
        p.meleeGuard=Math.max(p.meleeGuard,18);runtime.weapons.execute(p,w,{angle:p.angle,power:1});p.releasePrimedMemory();p.queueAttackEchoes(w,p.angle,1);updateWeaponHUD();return true;}
    runtime.defineWeapon('reedCrossbow',{handler:'reedCycle184',charge:420,desc:'Hold to draw its reed limbs; release a loaded bolt. A full draw hits harder and pierces two extra foes. The string rewinds and a fresh bolt seats during recovery.'});
    var boltBase=runtime.content.weaponHandlers.bolt;
    runtime.defineWeaponHandler('reedCycle184',Object.assign({},boltBase,{configureProjectile:function(p,w,o,c){boltBase.configureProjectile(p,w,o,c);if(c.burstIndex===1)o.pierce=(w.pierce||1)+1;},
        attack:function(p,w,c){var s=state(p,w,c);if(!c.echo&&!s.loaded)return false;
            var power=c.power||1;s.lastPower=power;s.shots++;s.recoil=power;s.tension=0;
            if(!c.echo){s.loaded=false;s.reloadTotal=Math.max(120,w.rate/p.attackRateMultiplier()/((c.floating?p.floatRateMultiplier:1)||1));s.reloadRemaining=s.reloadTotal;s.reloadProgress=0;s.reloadStage='fired';}
            p.fireWeapon(w,c.angle==null?p.angle:c.angle,power,c.burstIndex||(c.echo&&power>=1.56?1:0));action(w.id,'shot',c.echo?.5:c.floating?.65:1);return true;
        }}));
    function advance(s,ms){if(!s||s.weapon.id!=='reedCrossbow')return;s.recoil*=Math.exp(-ms/90);
        if(s.reloadRemaining>0){s.reloadRemaining=Math.max(0,s.reloadRemaining-ms);s.reloadProgress=1-s.reloadRemaining/s.reloadTotal;
            var stage=s.reloadProgress<.16?'fired':s.reloadProgress<.68?'rewind':s.reloadProgress<1?'seat':'ready';
            if(stage!==s.reloadStage){s.reloadStage=stage;if(stage==='rewind')action('reedCrossbow','wind',.6);if(stage==='seat')action('reedCrossbow','seat',.7);}
            if(!s.reloadRemaining){s.loaded=true;s.reloadStage='ready';s.reloadProgress=1;}}
    }
    function advancePlayer(p,ms){
        var states=p.chainReedStates184;if(states)Object.keys(states).forEach(function(k){advance(states[k],ms);});
        (p.floatingSlots||[]).forEach(function(slot){if(slot&&slot.chainReedStates184)Object.keys(slot.chainReedStates184).forEach(function(k){advance(slot.chainReedStates184[k],ms);});});
        if(p.weapon&&p.weapon.id==='reedCrossbow'&&!Object.prototype.hasOwnProperty.call(p,'chainReedStates184'))state(p,p.weapon);
    }
    Player.prototype.updateReedInput184=function(firing,step,now){var w=this.weapon,s=state(this,w);
        if(!s.loaded){this.charge=0;s.tension=0;return;}
        if(firing){if(this.charge===0)action(w.id,'wind',.45);this.charge=Math.min(w.charge,this.charge+16.67*step);s.tension=this.charge/w.charge;
            if(this.charge>=w.charge&&now-this.lastShot>=w.rate/this.attackRateMultiplier()){this.releaseBow(now,1);this.charge=0;}}
        else if(this.wasFiring&&this.charge>80){this.releaseBow(now,this.charge/w.charge);this.charge=0;s.tension=0;}
        else if(!firing){this.charge=0;s.tension=0;}
    };
    runtime.flail184={state:state,advance:advance,advancePlayer:advancePlayer,tryAttack:flailTryAttack,segmentDistance:segmentDistance};
})();

/* organic */
(function () {
    var fates184 = ['Ember', 'Frost', 'Storm', 'Void'];
    var colors184 = {Ember:'#ff7548', Frost:'#9de5ff', Storm:'#ffe780', Void:'#be8cff'};
    var hiveSerial184 = 0;
    function fantasyOwner184(p) {
        // Floating emitters inherit the actual player; never store state on an ephemeral proxy.
        if (player && p && p.inventory === player.inventory) return player;
        while (p && !Object.prototype.hasOwnProperty.call(p, 'inventory') && Object.getPrototypeOf(p))
            p = Object.getPrototypeOf(p);
        return p;
    }
    function shuffleFates184(previous,s) {
        var deck = fates184.slice();
        for (var i=deck.length-1;i>0;i--) {s.seed18=(Math.imul(s.seed18,1664525)+1013904223)>>>0;var j=Math.floor(s.seed18/4294967296*(i+1));var t=deck[i];deck[i]=deck[j];deck[j]=t;}
        // Keep the boundary between packs readable too: no identical consecutive cards.
        if (deck[0] === previous) {var swap=deck[0];deck[0]=deck[1];deck[1]=swap;}
        return deck;
    }
    function fantasyState184(p,w,c) {
        if (!p || !w || (w.id!=='hiveLauncher' && w.id!=='oracleDeck')) return null;
        var owner=fantasyOwner184(p), mode=c&&c.echo?'echo':c&&c.floating?'floating':'manual';
        if (!Object.prototype.hasOwnProperty.call(owner,'fantasyStates184')) owner.fantasyStates184=Object.create(null);
        var key=w.id+':'+mode, s=owner.fantasyStates184[key];
        if (!s) {
            s={id:w.id,context:mode,recoil:0,chamberPulse:0,hatch:0,draw:0,release:0,shots:0,lastFate:null,
                deck:[],cursor:0,nextFate:null,owner:owner,seed18:((owner.fateSeed18||0x712df)- (mode==='echo'?17:mode==='floating'?29:0))>>>0};
            if(w.id==='oracleDeck')s.deck=shuffleFates184(null,s);
            s.nextFate=s.deck[0] || null;owner.fantasyStates184[key]=s;
        }
        return s;
    }
    function fantasySound184(w,kind,c) {
        if(runtime.weaponAudio && runtime.weaponAudio.action)
            runtime.weaponAudio.action(w.id,kind,c&&c.echo?.48:c&&c.floating?.6:1);
    }
    function fateDraw184(s) {
        var fate=s.deck[s.cursor++];s.lastFate=fate;
        if(s.cursor>=4){s.deck=shuffleFates184(fate,s);s.cursor=0;}
        s.nextFate=s.deck[s.cursor];s.release=1;s.draw=0;s.shots++;return fate;
    }
    Object.assign(WEAPON_DEFS.hiveLauncher,{handler:'reworkHive184',damage:12,rate:950,blast:0,
        desc:'A breathing wax chamber launches a hive pod. Its shell splits once into five hunter-wasps that spread across nearby prey.'});
    Object.assign(WEAPON_DEFS.oracleDeck,{category:'THROWN',handler:'reworkOracle184',damage:14,rate:540,speed:12,mana:0,
        attackDuration:18,releasePoint:.46,
        desc:'Flick enchanted Ember, Frost, Storm and Void cards by hand. Every shuffled four-card pack contains each fate once; the held face reveals the next throw. No mana cost.'});
    runtime.defineWeaponHandler('reworkHive184',{attack:function(p,w,c){
        c=c||{};var s=fantasyState184(p,w,c);s.recoil=1;s.chamberPulse=1;s.shots++;
        arsenalShot(p,w,c,{type:'hivePod184',radius:8,life:72,blast:0,hive:0,hiveState184:s,hiveParent184:++hiveSerial184,
            owner184:fantasyOwner184(p),hatchSoundWeight184:c.echo?.48:c.floating?.6:1});
        fantasySound184(w,'shot',c);return true;
    }});
    runtime.defineWeaponHandler('reworkOracle184',{attack:function(p,w,c){
        c=c||{};var s=fantasyState184(p,w,c),fate=fateDraw184(s);
        var extra={type:'oracleCard184',radius:6,life:80,color:colors184[fate],fate184:fate,cardTilt184:rand(-.15,.15)};
        if(fate==='Ember'){extra.status='burn';extra.fateBlast184=38;}
        else if(fate==='Frost'){extra.status='freeze';extra.pierce=1;}
        else if(fate==='Storm'){extra.status='shock';extra.homing=.055;extra.oracleStorm=true;}
        else {extra.vortex=78;extra.fateBlast184=56;extra.speed=9;extra.life=74;}
        arsenalShot(p,w,c,extra);fantasySound184(w,fate,c);return true;
    }});
    function hiveTargetSet184(x,y) {
        return enemies.filter(function(e){return !e.dead && withinRadius(x,y,e.x,e.y,520);})
            .sort(function(a,b){return (a.x-x)*(a.x-x)+(a.y-y)*(a.y-y)-((b.x-x)*(b.x-x)+(b.y-y)*(b.y-y));});
    }
    function hiveHatch184(b) {
        if(b.hatched184 || b.dead)return false;b.hatched184=true;b.dead=true;
        var live=bullets.filter(function(x){return !x.dead && x.type==='hiveHunter184';});
        // Thirty live hunters total, including floating weapons and echoes. Each pod still releases all five.
        while(live.length>25)live.shift().dead=true;
        var targets=hiveTargetSet184(b.x,b.y), usages=Object.create(null);
        live.forEach(function(x){if(!x.dead && x.hiveTarget184)usages[x.hiveTarget184]=(usages[x.hiveTarget184]||0)+1;});
        for(var i=0;i<5;i++){
            var target=null,min=Infinity;
            for(var j=0;j<targets.length;j++){var t=targets[j],score=(usages[t.id]||0)*1000000+(t.x-b.x)*(t.x-b.x)+(t.y-b.y)*(t.y-b.y);
                if(score<min){min=score;target=t;}}
            if(target)usages[target.id]=(usages[target.id]||0)+1;
            var a=i*TAU/5+Math.PI/10;
            bullets.push(new Bullet({x:b.x+Math.cos(a)*9,y:b.y+Math.sin(a)*9,angle:a,speed:9.6,damage:b.damage*.28,
                friendly:true,color:'#ffe780',sourceId:'hiveLauncher',type:'hiveHunter184',radius:3.5,life:88,
                crit:b.crit,status:b.status||'',resonance:b.resonance||'',knockback:.8,hiveParent184:b.hiveParent184,
                hiveTarget184:target?target.id:null,owner184:b.owner184,homing:0,hitIds:{}}));
        }
        if(b.hiveState184)b.hiveState184.hatch=1;
        pushEffect({type:'hiveCrack184',x:b.x,y:b.y,color:'#ffdd75',life:1});
        addParticles(b.x,b.y,'#e6ba58',6,2.2);capArray(bullets,1200);
        if(runtime.weaponAudio)runtime.weaponAudio.action('hiveLauncher','hatch',b.hatchSoundWeight184 || 1);
        return false;
    }
    runtime.defineProjectileModel('hivePod184',{onExpire:hiveHatch184});
    runtime.defineProjectileModel('hiveHunter184',{beforeUpdate:function(b,step){
        // Hunters fan out for a moment, then pursue their own assigned enemy instead of one shared nearest target.
        if(b.age<5)return;
        var target=b.hiveTarget184&&arsenalEnemy(b.hiveTarget184);
        if(!target && enemies.length){
            if(b.hiveSeekClock184>0){b.hiveSeekClock184-=step;return;}
            b.hiveSeekClock184=12;
            var nearby=hiveTargetSet184(b.x,b.y),usage=Object.create(null);
            bullets.forEach(function(x){if(x!==b && !x.dead && x.type==='hiveHunter184' && x.hiveTarget184)usage[x.hiveTarget184]=(usage[x.hiveTarget184]||0)+1;});
            var score=Infinity;nearby.forEach(function(t){var v=(usage[t.id]||0)*1000000+(t.x-b.x)*(t.x-b.x)+(t.y-b.y)*(t.y-b.y);if(v<score){score=v;target=t;}});
            b.hiveTarget184=target?target.id:null;
        }
        if(target){var desired=Math.atan2(target.y-b.y,target.x-b.x),a=Math.atan2(b.vy,b.vx);
            a+=angleDiff(desired,a)*Math.min(.6,.11*step);b.vx=Math.cos(a)*b.speed;b.vy=Math.sin(a)*b.speed;}
    }});
    runtime.defineProjectileModel('oracleCard184',{onExpire:function(b){
        if(b.expired184)return false;b.expired184=true;b.dead=true;
        var blast=Math.max(b.fateBlast184||0,b.blast||0);
        if(blast)explode(b.x,b.y,blast,b.damage*.32,true,b.color,b.status,false);
        pushEffect({type:'oracleSeal184',x:b.x,y:b.y,color:b.color,fate184:b.fate184,life:1});
        addParticles(b.x,b.y,b.color,4,1.8);return false;
    }});
    function fateSymbol184(g,fate,size) {
        g.strokeStyle=colors184[fate]||'#fff';g.fillStyle=g.strokeStyle;g.lineWidth=1.4;
        if(fate==='Ember'){g.beginPath();g.moveTo(0,-size);g.quadraticCurveTo(size*1.4,size,0,size);g.quadraticCurveTo(-size*1.4,size,0,-size);g.fill();}
        else if(fate==='Frost'){g.beginPath();for(var i=0;i<3;i++){var a=i*Math.PI/3;g.moveTo(Math.cos(a)*-size,Math.sin(a)*-size);g.lineTo(Math.cos(a)*size,Math.sin(a)*size);}g.stroke();}
        else if(fate==='Storm'){g.beginPath();g.moveTo(size*.4,-size);g.lineTo(-size*.55,0);g.lineTo(size*.2,0);g.lineTo(-size*.35,size);g.stroke();}
        else {g.beginPath();g.arc(0,0,size*.8,0,TAU);g.stroke();g.beginPath();g.arc(0,0,size*.25,0,TAU);g.fill();}
    }
    runtime.defineProjectileRenderer('hiveLauncher',{draw:function(b,g){
        g.shadowBlur=0;g.strokeStyle='#392d1a';g.lineWidth=1.5;
        if(b.type==='hiveHunter184'){
            var wing=Math.sin(b.age*2.1)*2;g.fillStyle='rgba(239,250,221,.8)';g.beginPath();
            g.ellipse(-1,-4-wing,4,1.8,-.4,0,TAU);g.ellipse(-1,4+wing,4,1.8,.4,0,TAU);g.fill();
            g.fillStyle='#ffdb65';g.beginPath();g.ellipse(0,0,5,2.8,0,0,TAU);g.fill();g.stroke();g.fillStyle='#493916';g.fillRect(-2,-2.5,1.6,5);
            g.beginPath();g.moveTo(5,0);g.lineTo(8,0);g.stroke();
        }else{
            g.rotate(Math.sin(b.age*.18)*.08);g.fillStyle='#bc842f';g.beginPath();
            for(var i=0;i<6;i++){var a=i*TAU/6,r=i%2?8:9;i?g.lineTo(Math.cos(a)*r,Math.sin(a)*r):g.moveTo(Math.cos(a)*r,Math.sin(a)*r);}g.closePath();g.fill();g.stroke();
            g.strokeStyle='#f8d278';g.beginPath();g.moveTo(-4,-5);g.lineTo(-1,-1);g.lineTo(-3,2);g.lineTo(1,5);g.stroke();
            g.fillStyle='#ffe79a';g.beginPath();g.arc(3,-1,2+Math.sin(b.age*.35)*.35,0,TAU);g.fill();
        }
    }});
    runtime.defineProjectileRenderer('oracleDeck',{draw:function(b,g){
        g.shadowBlur=0;g.rotate(Math.sin(b.age*.36)*.2+(b.cardTilt184||0));g.fillStyle='#292138';g.strokeStyle=b.color;g.lineWidth=1.5;
        g.fillRect(-6.5,-9,13,18);g.strokeRect(-6.5,-9,13,18);g.strokeStyle='#f5e8cf';g.lineWidth=.7;g.strokeRect(-4.6,-7,9.2,14);
        fateSymbol184(g,b.fate184,3.4);g.fillStyle=b.color;g.fillRect(-4,-6,1.5,1.5);g.fillRect(2.5,4.5,1.5,1.5);
    }});
    runtime.defineEffectModel('hiveCrack184',{update:effectFade,draw:function(e,g){
        var progress=1-e.life;g.save();g.translate(e.x,e.y);g.strokeStyle='#c79b48';g.lineWidth=2;
        for(var i=0;i<5;i++){var a=i*TAU/5,r=6+progress*22;g.beginPath();g.moveTo(Math.cos(a)*r,Math.sin(a)*r);g.lineTo(Math.cos(a+.35)*(r+5),Math.sin(a+.35)*(r+5));g.lineTo(Math.cos(a+.6)*r,Math.sin(a+.6)*r);g.stroke();}
        g.restore();
    }});
    runtime.defineEffectModel('oracleSeal184',{update:effectFade,draw:function(e,g){
        g.save();g.translate(e.x,e.y);g.rotate((1-e.life)*.4);g.strokeStyle=e.color;g.lineWidth=1.2;
        var r=8+(1-e.life)*18;g.beginPath();g.moveTo(0,-r);g.lineTo(r,0);g.lineTo(0,r);g.lineTo(-r,0);g.closePath();g.stroke();
        fateSymbol184(g,e.fate184,4+(1-e.life)*3);g.restore();
    }});
    runtime.onPlayerAttackAnimation(function(p,w){
        if(w&&w.id==='oracleDeck'){var s=fantasyState184(p,w);s.draw=1;s.release=0;fantasySound184(w,'draw');}
    });
    ['hiveLauncher','oracleDeck'].forEach(function(id){runtime.rework184.register(id,{
        state:fantasyState184,refill:function(p,w){var s=fantasyState184(p,w);s.recoil=s.draw=s.release=0;},
        cancel:function(p,w){
            var owner=fantasyOwner184(p),states=owner&&owner.fantasyStates184;
            if(states)Object.keys(states).forEach(function(key){
                if(key.indexOf(w.id+':')===0){var s=states[key];s.recoil=s.draw=s.release=s.chamberPulse=s.hatch=0;}
            });
        },
        snapshot:function(p,w){var s=fantasyState184(p,w);return {id:id,shots:s.shots,nextFate:s.nextFate,lastFate:s.lastFate,deck:s.deck.slice(),cursor:s.cursor};}
    });});
    runtime.fantasy184={state:fantasyState184,fateColor:function(name){return colors184[name]||'#ff9ff3';},fateSymbol:fateSymbol184
    };
})();

/* organic */
(PRESENTATION184_IDS = ['ricochetRevolver','burstCarbine','chainFlail','reedCrossbow','hiveLauncher','oracleDeck']);

(presentation184BaseState = weaponDrawState);

weaponDrawState=function(w,p,displayOnly,floating){
    var s=presentation184BaseState(w,p,displayOnly,floating);
    s.rework184=PRESENTATION184_IDS.indexOf(w.id)>=0&&p&&(!displayOnly||floating)?runtime.rework184.state(w.id,p,w,{floating:!!floating,displayOnly:!!displayOnly,echo:false}):null;
    return s;
};

PRESENTATION184_IDS.forEach(function(id){runtime.defineWeaponGrip('rework184_'+id,{radius:3.8,hands:[
    {x:13,y:7,layer:'front',position:function(s){return art184Hand(s,WEAPON_DEFS[id],true);}},
    {x:28,y:5,layer:'front',position:function(s){return art184Hand(s,WEAPON_DEFS[id],false);}}
]});});

runtime.defineHandPose('rework184_gun',{duration:10,apply:function(g,w,s){
    var f=s.rework184||{},r=f.recoil||0;g.translate(-r*(w.id==='ricochetRevolver'?5:3.6),0);g.rotate(-r*(w.id==='ricochetRevolver'?.065:.025));
    if(f.reloadRemaining>0){
        var u=clamp(f.reloadProgress||0,0,1),snap=function(v){v=clamp(v,0,1);return 1-Math.pow(1-v,3.3)+Math.sin(v*Math.PI)*.14*(1-v);};
        if(w.id==='ricochetRevolver'){
            var revRot=u<.18?0.24*snap(u/.18):u<.38?0.24-0.52*snap((u-.18)/.20):u<.80?-0.28+0.46*snap((u-.38)/.42):0.18*(1-snap((u-.80)/.20));
            var ejectJolt=(u>.18&&u<.36)?-3.5*Math.sin(((u-.18)/.18)*Math.PI):0;
            var flickClose=u>.80?-2.8*Math.sin(snap((u-.80)/.20)*Math.PI):0;
            g.translate(ejectJolt*0.6,ejectJolt+flickClose);
            g.rotate(revRot);
        } else {
            var carbRot=u<.26?0.24*snap(u/.26):u<.70?0.24-0.42*snap((u-.26)/.44):-0.18*(1-snap((u-.70)/.30));
            var magSlap=(u>.48&&u<.70)?-3.4*Math.sin(((u-.48)/.22)*Math.PI):0;
            var boltPull=u>.76?-4.0*Math.sin(snap((u-.76)/.24)*Math.PI):0;
            g.translate(boltPull,magSlap);
            g.rotate(carbRot);
        }
    }
}});

runtime.defineHandPose('rework184_crossbow',{duration:12,apply:function(g,w,s){
    var f=s.rework184||{};g.translate(-(f.recoil||0)*5-(f.tension||0)*2,0);
    if(f.reloadRemaining>0)g.rotate(.08*Math.sin((f.reloadProgress||0)*Math.PI));
}});

runtime.defineHandPose('rework184_hive',{duration:12,apply:function(g,w,s){var f=s.rework184||{};g.translate(-(f.recoil||0)*4,0);g.rotate(-(f.recoil||0)*.035);}});

runtime.defineHandPose('rework184_chain',{duration:26,trails:false,sweep:false,apply:function(){}});

PRESENTATION184_IDS.forEach(function(id){
    runtime.defineHeldWeaponRenderer('rework184_'+id,{
        bounds:{minX:2,minY:-16,maxX:id==='chainFlail'?47:45,maxY:20},
        draw:function(w,g,s){
            var f=s.rework184||{},u=f.reloadProgress||0,reload=f.reloadRemaining>0;
            g.shadowBlur=0;g.lineJoin='round';g.lineCap='round';g.lineWidth=1.5;
            if(id==='ricochetRevolver'){
                art184Rect(g,6,-4,22,8,'#50635d');art184Rect(g,9,4,8,12,'#986b43');art184Rect(g,27,-3,15,5,'#a5b5a2');
                art184Line(g,29,-4,38,-4,'#d8dbba',1);art184Line(g,9,-5,7,-8-(f.hammer||0)*3,'#b5bdaa',2.5);
                var cy=reload?Math.sin(u*Math.PI)*9:0,cx=19-(reload?Math.sin(u*Math.PI)*2:0),spin=f.cylinderAngle||f.cylinderRotation||0;
                g.fillStyle='#73ad8b';g.strokeStyle='#23332b';g.beginPath();g.arc(cx,cy,6.5,0,TAU);g.fill();g.stroke();
                var rounds=s.displayOnly||f.ammo===undefined?6:f.ammo;
                for(var i=0;i<6;i++){var a=i*TAU/6+spin;g.fillStyle=i<rounds?'#f4d38a':'#30443b';g.beginPath();g.arc(cx+Math.cos(a)*3.6,cy+Math.sin(a)*3.6,1.25,0,TAU);g.fill();}
                g.fillStyle='#d3e2ba';g.beginPath();g.arc(cx,cy,1.5,0,TAU);g.fill();
            }else if(id==='burstCarbine'){
                g.fillStyle='#8c6744';g.strokeStyle='#231c20';g.beginPath();g.moveTo(3,-4);g.lineTo(17,-5);g.lineTo(18,3);g.lineTo(9,7);g.lineTo(3,6);g.closePath();g.fill();g.stroke();
                art184Rect(g,16,-6,23,10,'#546868');art184Rect(g,36,-3,8,5,'#293d3c');art184Rect(g,14,4,6,9,'#997148');
                var drop=reload?Math.sin(u*Math.PI)*12:0;g.save();g.translate(24,7+drop);g.rotate(-drop*.015);art184Rect(g,-3,-2,6,11,'#b6bd83');g.restore();
                art184Line(g,20,-3,27-(f.recoil||0)*4,-3,'#dbe9cb',2);for(var b=0;b<3;b++)art184Rect(g,30+b*3,-5,1.4,2,'#9cccaa');
            }else if(id==='reedCrossbow'){
                art184Rect(g,6,-3,30,6,'#9b7549');art184Rect(g,9,3,8,8,'#705437');art184Rect(g,27,-4,12,8,'#b8a66d');
                var tension=f.tension||0,loaded=f.loaded===undefined?true:f.loaded,stringX=loaded?20-3*tension:34;
                g.strokeStyle='#303a26';g.lineWidth=5;g.beginPath();g.moveTo(30,-14);g.quadraticCurveTo(41,0,30,14);g.stroke();
                g.strokeStyle='#bec68b';g.lineWidth=3;g.stroke();art184Line(g,30,-14,stringX,0,'#ece6c9',1.2);art184Line(g,stringX,0,30,14,'#ece6c9',1.2);
                if(loaded||f.reloadStage==='seat'){art184Line(g,15,0,40,0,'#e3d9b3',1.7);g.fillStyle='#657d50';g.beginPath();g.moveTo(40,0);g.lineTo(35,-3);g.lineTo(35,3);g.closePath();g.fill();art184Line(g,16,0,12,-3,'#b2d190',1.5);art184Line(g,16,0,12,3,'#b2d190',1.5);}
                art184Line(g,25,-4,25,4,'#57724d',2);
            }else if(id==='chainFlail'){
                art184Rect(g,5,-3,20,6,'#956c45');art184Rect(g,21,-4,5,8,'#a5ada8');
                if(s.displayOnly||!f.head||f.head.dead){
                    var slack=s.displayOnly?0:Math.sin(s.tick*.07)*1.7;g.strokeStyle='#353d42';g.lineWidth=2;
                    for(var n=0;n<4;n++){var lx=27+n*3,ly=Math.sin(n*.7)*3+slack;g.beginPath();g.ellipse(lx,ly,2.6,1.6,n%2?.8:-.4,0,TAU);g.stroke();}
                    g.fillStyle='#adb6b4';g.strokeStyle='#343a3c';g.beginPath();g.arc(41,3+slack,6,0,TAU);g.fill();g.stroke();
                    for(var k=0;k<6;k++){var a=k*TAU/6;art184Line(g,41+Math.cos(a)*5,3+slack+Math.sin(a)*5,41+Math.cos(a)*8,3+slack+Math.sin(a)*8,'#626e70',2);}
                    g.fillStyle='#e4d8a2';g.fillRect(39,1+slack,3,2);
                }
            }else if(id==='hiveLauncher'){
                var breath=(f.chamberPulse||0)*1.1,opening=f.hatch||0;g.fillStyle='#78623c';g.strokeStyle='#302821';g.lineWidth=1.7;
                g.beginPath();g.moveTo(4,-5);g.lineTo(19,-6);g.lineTo(21,5);g.lineTo(11,8);g.lineTo(4,7);g.closePath();g.fill();g.stroke();
                g.fillStyle='#c3a257';g.beginPath();g.ellipse(26,0,14,9+breath,0,0,TAU);g.fill();g.stroke();
                g.strokeStyle='#7e753c';for(var v=0;v<3;v++){g.beginPath();g.ellipse(20+v*6,0,3,8+breath,0,-1.4,1.4);g.stroke();}
                g.fillStyle='#424b2b';g.beginPath();g.ellipse(40,0,3,5+opening*2,0,0,TAU);g.fill();g.stroke();
                g.fillStyle='#f5d486';g.beginPath();g.ellipse(27,-3,3.5,2.2,0,0,TAU);g.fill();art184Line(g,15,7,21,10,'#8ba453',2);
                if((f.chamberPulse||0)>.12){g.fillStyle='#f2d883';g.beginPath();g.arc(36,0,1+f.chamberPulse,0,TAU);g.fill();}
            }else{
                // The same four sigils appear on the thrown cards; the front card reveals the next fate.
                art184Rect(g,6,-6,14,12,'#4e405e');art184Line(g,7,6,18,6,'#b6a8bb',1);art184Line(g,7,4,18,4,'#b6a8bb',1);
                var fates=['Ember','Frost','Storm','Void'],next=f.nextFate||'Ember';
                for(var c=0;c<3;c++)art184Card(g,20+c*4,-1,-.3+c*.19,fates[(c+1)%4]);
                if(!s.released||s.displayOnly)art184Card(g,29+(f.draw||0)*6,-2-(f.draw||0)*3,.15-(f.draw||0)*.3,next);
            }
        }
    });
    var pose=id==='oracleDeck'?'THROWN':id==='chainFlail'?'rework184_chain':id==='reedCrossbow'?'rework184_crossbow':id==='hiveLauncher'?'rework184_hive':'rework184_gun';
    runtime.defineWeapon(id,{heldRenderer:'rework184_'+id,grip:'rework184_'+id,pose:pose});
});

runtime.presentation184={ids:PRESENTATION184_IDS.slice(),fateColor:art184FateColor};
});

DKBoot.add(138, "enchanted", function () {
;

(function () {
    var palette185=['#ff69cb','#65edff','#b78bff','#ffdc65'];
    var fatePalette185={Ember:'#ff7f66',Frost:'#60e7ff',Storm:'#ffdb54',Void:'#b786ff'};
    var changed=['glassNeedler','graveBell','rainmaker'];
    function owner(p){return player&&p&&p.inventory===player.inventory?player:p;}
    function state(p,w,c){
        var o=owner(p);if(!o)return {};
        if(!Object.prototype.hasOwnProperty.call(o,'fantasyStates185'))o.fantasyStates185=Object.create(null);
        var mode=c&&c.echo?'echo':c&&c.floating?'floating':'manual',key=w.id+':'+mode;
        return o.fantasyStates185[key]||(o.fantasyStates185[key]={recoil:0,toll:0,rain:0,shots:0});
    }
    function line(g,x,y,ex,ey,c,width){g.strokeStyle=c;g.lineWidth=width||1.5;g.beginPath();g.moveTo(x,y);g.lineTo(ex,ey);g.stroke();}
    function diamond(g,x,y,r,c){g.fillStyle=c;g.beginPath();g.moveTo(x-r,y);g.lineTo(x,y-r);g.lineTo(x+r,y);g.lineTo(x,y+r);g.closePath();g.fill();}
    function rect(g,x,y,w,h,c){g.fillStyle=c;g.strokeStyle='#38295d';g.lineWidth=1.4;g.fillRect(x,y,w,h);g.strokeRect(x,y,w,h);}
    function card(g,suit,fate){
        var i=fate?['Ember','Frost','Storm','Void'].indexOf(fate):((suit||0)%4+4)%4,c=fate?fatePalette185[fate]:palette185[i];
        // The old Oracle fan used solid colored faces and a simple white edge.
        // Keep that readable silhouette for both decks, in hand and in flight.
        g.shadowBlur=(runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off')?2:0;g.shadowColor=c;
        g.fillStyle=c;g.fillRect(-5,-9,10,18);
        g.strokeStyle='#fff';g.lineWidth=1;g.strokeRect(-5,-9,10,18);
        g.fillStyle='#fff';g.strokeStyle='#fff';g.lineWidth=1.5;
        if(fate){
            g.beginPath();
            if(fate==='Ember'){g.moveTo(0,-4);g.quadraticCurveTo(5,2,0,4);g.quadraticCurveTo(-4,2,0,-4);g.fill();}
            else if(fate==='Frost'){g.moveTo(0,-4);g.lineTo(0,4);g.moveTo(-3.5,-2);g.lineTo(3.5,2);g.moveTo(-3.5,2);g.lineTo(3.5,-2);g.stroke();}
            else if(fate==='Storm'){g.moveTo(1.5,-4);g.lineTo(-2,0);g.lineTo(1,0);g.lineTo(-1,4);g.stroke();}
            else {g.arc(0,0,3,0,TAU);g.stroke();g.beginPath();g.arc(0,0,1,0,TAU);g.fill();}
        }
        else {g.fillStyle='#fff';g.font='bold 11px Georgia,serif';g.textAlign='center';g.fillText(['♠','♥','♣','♦'][i],0,3.7);}
    }
    arsenalCardArt=function(g,suit){card(g,suit,null);};
    art184Card=function(g,x,y,a,fate){g.save();g.translate(x,y);g.rotate(a||0);card(g,0,fate);g.restore();};
    // The fate itself keeps its warm/cool identity, while the deck back has the full cheerful palette.
    Object.assign(WEAPON_DEFS.oracleDeck,{color:'#ff73d4'});
    Object.assign(WEAPON_DEFS.killerDeck,{color:'#ff73d4'});
    runtime.fantasy184.fateColor=function(name){return fatePalette185[name]||'#ff73d4';};
    var oracleAttack=runtime.content.weaponHandlers.reworkOracle184.attack;
    runtime.defineWeaponHandler('reworkOracle184',{attack:function(p,w,c){
        var before=bullets.length,result=oracleAttack(p,w,c);
        for(var i=before;i<bullets.length;i++)if(bullets[i].sourceId==='oracleDeck')bullets[i].color=fatePalette185[bullets[i].fate184]||'#ff73d4';
        return result;
    }});
    runtime.defineHeldWeaponRenderer('rework184_oracleDeck',{bounds:{minX:4,minY:-16,maxX:44,maxY:16},draw:function(w,g,s){
        var f=s.rework184||{};
        rect(g,6,-6,14,12,'#b174fa');
        for(var i=0;i<4;i++){g.fillStyle=palette185[i];g.fillRect(7+i*3,-5,2.7,10);}
        line(g,7,4,18,4,'#ffec96',1);line(g,7,6,18,6,'#fff4ff',1);
        ['Frost','Storm','Void'].forEach(function(fate,i){art184Card(g,22+i*4,-1,-.32+i*.2,fate);});
        if(!s.released||s.displayOnly)art184Card(g,29+(f.draw||0)*6,-2-(f.draw||0)*3,.15-(f.draw||0)*.3,f.nextFate||'Ember');
    }});
    runtime.defineProjectileRenderer('oracleDeck',{draw:function(b,g){
        g.rotate(Math.sin(b.age*.36)*.2+(b.cardTilt184||0));
        if(runtimeSettings.graphicsParticles!=='off'){
            g.save();g.globalAlpha=.48;g.strokeStyle=b.color;g.lineWidth=2;g.beginPath();g.moveTo(-8,-4);g.quadraticCurveTo(-18,Math.sin(b.age*.3)*3,-27,0);g.moveTo(-8,4);g.quadraticCurveTo(-15,6,-22,3);g.stroke();g.restore();
        }
        card(g,0,b.fate184||'Ember');
    }});
    runtime.defineProjectileRenderer('arsenalCard',{draw:function(b,g){
        if(b.cardReturn){g.save();g.globalAlpha=.62;g.lineWidth=1.6;for(var i=0;i<2;i++){g.strokeStyle=palette185[((b.cardSuit||0)+i)%4];g.beginPath();g.moveTo(-7,(i?1:-1)*3);g.bezierCurveTo(-15,(i?1:-1)*8+Math.sin(b.age*.22)*3,-26,(i?1:-1)*2,-37,(i?1:-1)*5);g.stroke();}g.restore();}
        arsenalLift(b,g);card(g,b.cardSuit,null);
    }});
    runtime.defineEffectModel('oracleSeal184',{update:effectFade,draw:function(e,g){
        g.save();g.translate(e.x,e.y);g.rotate((1-e.life)*.4);g.shadowBlur=0;g.lineWidth=1.8;
        var r=8+(1-e.life)*18;g.strokeStyle=e.color;g.beginPath();g.moveTo(0,-r);g.lineTo(r,0);g.lineTo(0,r);g.lineTo(-r,0);g.closePath();g.stroke();
        if(runtimeSettings.graphicsParticles!=='off')for(var i=0;i<4;i++){var a=i*TAU/4,r2=r+7;diamond(g,Math.cos(a)*r2,Math.sin(a)*r2,2.4*e.life,palette185[i]);}
        runtime.fantasy184.fateSymbol(g,e.fate184,4+(1-e.life)*3);g.restore();
    }});

    // Needler keeps the existing third-hit damage; the crystals are now visible on the victim.
    fantasyNeedleHit185=function(b,e){
        e.shards++;e.shardTime=240;
        e.needlePower18=(e.needlePower18||0)+(b.shatterPower18||1);
        if(e.shards>=3){e.shards=0;e.shardTime=0;e.crystalAngles185=[];
            var shatterPower=e.needlePower18/3;e.needlePower18=0;
            explode(e.x,e.y,52,8*shatterPower*player.damageMultiplier(),true,'#69ecff','',false);
            pushEffect({type:'crystalBurst185',x:e.x,y:e.y,color:'#69ecff',life:1});
            addFloat('SHATTER!',e.x,e.y-e.radius-15,'#e8fdff');
            if(runtime.weaponAudio)runtime.weaponAudio.action('glassNeedler','crystalShatter',.65);
        }else{if(!e.crystalAngles185)e.crystalAngles185=[];e.crystalAngles185.push(Math.atan2(b.vy,b.vx)+Math.PI);e.crystalAngles185=e.crystalAngles185.slice(-2);}
    };
    var needlerBase=runtime.content.weaponHandlers.needler;
    var needleConfigure=needlerBase.configureProjectile;
    runtime.defineWeaponHandler('needler',{configureProjectile:function(p,w,o,c){needleConfigure(p,w,o,c);o.type='crystalNeedle185';o.color='#77efff';}});
    runtime.defineProjectileRenderer('glassNeedler',{draw:function(b,g){
        g.shadowBlur=(runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off')?3:0;g.shadowColor='#67eaff';g.fillStyle='#91f6ff';g.strokeStyle='#ab73f3';g.lineWidth=1.2;
        g.beginPath();g.moveTo(-8,0);g.lineTo(1,-2.3);g.lineTo(9,0);g.lineTo(1,2.3);g.closePath();g.fill();g.stroke();line(g,-5,0,5,0,'#f2ffff',1);
    }});
    runtime.onEnemyDraw('crystalNeedlerShards',function(enemy){
        if(enemy.dead||enemy.hidden||!enemy.shards||enemy.shardTime<=0||!isWorldVisible(enemy.x,enemy.y,65))return;
        ctx.save();ctx.translate(enemy.x,enemy.y);ctx.shadowBlur=(runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off')?3:0;ctx.shadowColor='#65eaff';
        for(var i=0;i<Math.min(2,enemy.shards);i++){var a=(enemy.crystalAngles185&&enemy.crystalAngles185[i])||(-.6+i*1.2),r=enemy.radius*.8;
            ctx.save();ctx.translate(Math.cos(a)*r,Math.sin(a)*r);ctx.rotate(a);ctx.fillStyle=i?'#df92ff':'#83f5ff';ctx.strokeStyle='#536698';ctx.lineWidth=1;
            ctx.beginPath();ctx.moveTo(-4,-2);ctx.lineTo(8,0);ctx.lineTo(-4,2);ctx.closePath();ctx.fill();ctx.stroke();line(ctx,-1,0,6,0,'#fffaff',1);ctx.restore();}
        ctx.restore();
    });
    runtime.defineEffectModel('crystalBurst185',{update:function(e,step){e.life-=step*.065;},draw:function(e,g){
        g.save();g.translate(e.x,e.y);g.shadowBlur=(runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off')?4:0;g.shadowColor='#66dfff';var u=1-e.life;
        g.strokeStyle='#bdfbff';g.lineWidth=1.7;g.beginPath();g.arc(0,0,9+u*43,0,TAU);g.stroke();
        if(runtimeSettings.graphicsParticles!=='off'){var count=runtimeSettings.graphicsParticles==='reduced'?4:8;for(var i=0;i<count;i++){var a=i*TAU/count,r=6+u*43;g.save();g.translate(Math.cos(a)*r,Math.sin(a)*r);g.rotate(a);g.fillStyle=i%2?'#dc8fff':'#72eaff';g.beginPath();g.moveTo(-4*e.life,-2*e.life);g.lineTo(7*e.life,0);g.lineTo(-4*e.life,2*e.life);g.closePath();g.fill();g.restore();}}
        g.restore();
    }});
    // A traveling two-part toll has the original total damage and mana cost.
    runtime.defineWeaponHandler('bell',{attack:function(p,w,c){
        c=c||{};var s=state(p,w,c);s.toll=1;s.shots++;
        var live=hazards.filter(function(f){return !f.dead&&f.kind==='graveToll185';});
        // End the oldest pulse naturally before replacing it, retaining its remaining damage.
        if(live.length>=6){live[0].timer=39;runtime.content.fieldModels.graveToll185.update(live[0],1);live[0].dead=true;}
        spawnField(p.x,p.y,185,'graveToll185',40,{damage185:w.damage*weaponLevelScale(w)*p.damageMultiplier()*(c.power||1),hit185:[{},{}],echoSound185:false});
        screenShake=Math.max(screenShake,3.3);return true;
    }});
    runtime.defineFieldModel('graveToll185',{update:function(f){
        for(var wave=0;wave<2;wave++){var age=f.timer-wave*14;if(age<=0)continue;var r=Math.min(185,age*11);
            for(var i=0;i<enemies.length;i++){var e=enemies[i];if(e.dead||e.hidden||f.hit185[wave][e.id])continue;
                if(withinRadius(e.x,e.y,f.x,f.y,r+e.radius)){f.hit185[wave][e.id]=true;damageEnemy(e,f.damage185*(wave?.28:.72),{direct:true,status:'shock',sourceId:'graveBell',silent:wave===1,knockback:wave?0:1.8,angle:Math.atan2(e.y-f.y,e.x-f.x)});}}
            if(wave===0)for(var j=0;j<biomeProps.length;j++){var prop=biomeProps[j],key='p'+prop.id;if(!prop.dead&&!f.hit185[wave][key]&&withinRadius(prop.x,prop.y,f.x,f.y,r+prop.radius)){f.hit185[wave][key]=true;hitBiomeProp(prop,'graveBell');}}
        }
        if(f.timer>=14&&!f.echoSound185){f.echoSound185=true;if(runtime.weaponAudio)runtime.weaponAudio.action('graveBell','bellEcho',.55);}
    },draw:function(f,g){
        g.save();g.translate(f.x,f.y);g.shadowBlur=(runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off')?4:0;g.shadowColor='#cb97ff';
        for(var wave=0;wave<2;wave++){var age=f.timer-wave*14;if(age<0||age>24)continue;var r=Math.min(185,age*11),fade=Math.min(1,(24-age)/8);g.globalAlpha=fade*(wave?.6:.85);g.strokeStyle=wave?'#84f1ff':'#d3a3ff';g.lineWidth=wave?2:3;g.beginPath();g.arc(0,0,r,0,TAU);g.stroke();
            g.lineWidth=1;g.strokeStyle='#fff4ff';g.beginPath();g.arc(0,0,Math.max(0,r-5),0,TAU);g.stroke();
            if(runtimeSettings.graphicsParticles!=='off')for(var n=0;n<6;n++){var a=n*TAU/6+wave*.3;diamond(g,Math.cos(a)*r,Math.sin(a)*r,2.8*fade,n%2?'#ffe792':'#b9faff');}}
        g.restore();
    }});
    Object.assign(WEAPON_DEFS.graveBell,{desc:'Swing a spectral bell for twelve mana. Two expanding tolls pass through walls, sharing the original damage and carrying a soft delayed echo.'});

    var rainAttack=runtime.content.weaponHandlers.rain.attack;
    runtime.defineWeaponHandler('rain',{attack:function(p,w,c){
        var before=pendingShots.length,result=rainAttack(p,w,c),drops=pendingShots.slice(before).filter(function(s){return s.kind==='rainDrop';});
        var s=state(p,w,c);s.rain=1;s.shots++;
        for(var row=0;row<2;row++){var three=drops.slice(row*3,row*3+3);if(!three.length)continue;
            var live=hazards.filter(function(f){return !f.dead&&f.kind==='rainCloud185';});if(live.length>=6)live[0].dead=true;
            var x=three.reduce(function(sum,d){return sum+d.x;},0)/three.length,y=three.reduce(function(sum,d){return sum+d.y;},0)/three.length;
            spawnField(x,y,78,'rainCloud185',36,{angle185:(c&&c.angle==null?p.angle:c&&c.angle)||p.angle});}
        return result;
    }});
    Object.assign(WEAPON_DEFS.rainmaker,{color:'#68ddff',desc:'Thirteen mana gathers two bright little stormclouds. Six marked drops fall in sequence, bursting into freezing splashes beneath them.'});
    runtime.defineFieldModel('rainCloud185',{update:function(){},draw:function(f,g){
        g.save();g.translate(f.x,f.y);var fade=Math.min(1,f.timer/5,f.life/8);g.globalAlpha=fade*.24;g.fillStyle='#65c9ff';g.beginPath();g.ellipse(0,0,82,35,f.angle185,0,TAU);g.fill();g.globalAlpha=fade*.6;g.strokeStyle='#adf4ff';g.lineWidth=1.4;g.stroke();
        g.translate(0,-82);g.globalAlpha=fade;g.shadowBlur=(runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off')?4:0;g.shadowColor='#7deaff';g.fillStyle='#93ddff';g.strokeStyle='#5977af';g.lineWidth=1.5;
        g.beginPath();g.moveTo(-25,8);g.bezierCurveTo(-40,8,-40,-13,-23,-14);g.bezierCurveTo(-20,-32,6,-31,10,-17);g.bezierCurveTo(27,-25,42,-11,34,4);g.bezierCurveTo(40,16,-7,17,-25,8);g.fill();g.stroke();
        g.fillStyle='#e8fbff';g.beginPath();g.ellipse(-13,-13,10,5,-.3,0,TAU);g.fill();g.strokeStyle='#cdf4ff';g.lineWidth=2;g.beginPath();g.moveTo(10,4);g.quadraticCurveTo(17,-2,25,3);g.stroke();
        if(runtimeSettings.graphicsParticles!=='off'){g.strokeStyle='#bdf4ff';g.lineWidth=1.4;g.beginPath();var count=runtimeSettings.graphicsParticles==='reduced'?3:6;for(var i=0;i<count;i++){var phase=(f.timer*3+i*11)%66;g.moveTo(-24+i*48/(count-1),16+phase);g.lineTo(-25+i*48/(count-1),23+phase);}g.stroke();}
        g.restore();
    }});
    runtime.defineEffectModel('rainMark',{update:function(e,step){e.life-=.032*step;},draw:function(e,g){
        g.save();g.translate(e.x,e.y);g.strokeStyle='#a5f4ff';g.lineWidth=1.4;g.globalAlpha=.55+e.life*.35;g.beginPath();g.ellipse(0,0,18,7,0,0,TAU);g.stroke();
        var h=Math.max(0,e.life-.22)*105;g.fillStyle='#a2edff';g.beginPath();g.moveTo(0,-h-10);g.quadraticCurveTo(-6,-h+2,0,-h+7);g.quadraticCurveTo(6,-h+2,0,-h-10);g.fill();line(g,-1,-h-3,-1,-h+3,'#fffaff',1.4);g.restore();
    }});
    runtime.defineEffectModel('rainSplash185',{update:function(e,step){e.life-=step*.075;},draw:function(e,g){
        g.save();g.translate(e.x,e.y);var u=1-e.life;g.shadowBlur=0;g.strokeStyle='#a0edff';g.lineWidth=2;g.beginPath();g.ellipse(0,0,8+u*28,3+u*12,0,0,TAU);g.stroke();g.strokeStyle='#fffaff';g.lineWidth=1;g.beginPath();g.ellipse(0,0,4+u*21,2+u*9,0,0,TAU);g.stroke();
        if(runtimeSettings.graphicsParticles!=='off'){for(var i=0;i<5;i++){var a=Math.PI+i*Math.PI/4,x=Math.cos(a)*(7+u*21),y=Math.sin(a)*(8+u*22)+u*u*12;g.fillStyle=i%2?'#a47aff':'#68e8ff';g.beginPath();g.ellipse(x,y,1.6*e.life,3*e.life,-a,0,TAU);g.fill();}}
        g.restore();
    }});
    // Animation state is stored per emitter, so carried and floating weapons remain independent.
    var previousDrawState=weaponDrawState;
    weaponDrawState=function(w,p,displayOnly,floating){var s=previousDrawState(w,p,displayOnly,floating);s.fantasy185=p&&changed.indexOf(w.id)>=0&&(!displayOnly||floating)?state(p,w,{floating:!!floating}):null;return s;};
    runtime.onPlayerAttackAnimation(function(p,w){if(w&&changed.indexOf(w.id)>=0){var s=state(p,w);s.recoil=1;if(w.id==='graveBell')s.toll=1;if(w.id==='rainmaker')s.rain=1;}});
    changed.forEach(function(id){runtime.defineWeaponGrip('fantasy185_'+id,{radius:3.7,hands:[
        {x:12,y:5,layer:'front',position:function(s){return {x:id==='graveBell'?12:14,y:id==='glassNeedler'?8:4};}},
        {x:27,y:5,layer:'back',position:function(s){var f=s.fantasy185||{};return id==='graveBell'?{hidden:true}:id==='rainmaker'?{x:24,y:4-(f.rain||0)*6}:{x:29,y:5};}}
    ]});runtime.defineHandPose('fantasy185_'+id,{duration:14,apply:function(g,w,s){var f=s.fantasy185||{};if(id==='glassNeedler')g.translate(-(f.recoil||0)*3,0);else if(id==='graveBell')g.rotate(Math.sin((1-(f.toll||0))*Math.PI*3)*(f.toll||0)*.18);else g.rotate(-(f.rain||0)*.08);}});});
    runtime.defineHeldWeaponRenderer('fantasy185_glassNeedler',{bounds:{minX:4,minY:-11,maxX:44,maxY:16},draw:function(w,g,s){
        rect(g,6,-6,27,12,'#8d70dc');rect(g,12,6,7,9,'#607cc5');rect(g,29,-4,11,8,'#60dff2');
        g.fillStyle='#cc92ff';g.strokeStyle='#564787';g.beginPath();g.moveTo(23,-9);g.lineTo(41,0);g.lineTo(23,9);g.lineTo(29,0);g.closePath();g.fill();g.stroke();
        for(var i=0;i<3;i++){diamond(g,13+i*5,0,3,i%2?'#eea1ff':'#9cf7ff');line(g,12+i*5,-1,14+i*5,-1,'#fffaff',1);}
        line(g,35,0,45,0,'#eaffff',2);line(g,8,-4,18,-4,'#b8edff',1.5);
    }});
    runtime.defineHeldWeaponRenderer('fantasy185_graveBell',{bounds:{minX:4,minY:-17,maxX:44,maxY:19},draw:function(w,g,s){
        var f=s.fantasy185||{},swing=Math.sin((1-(f.toll||0))*Math.PI*4)*(f.toll||0)*.25;
        rect(g,6,-2,22,4,'#9369cf');g.save();g.translate(29,-4);g.rotate(swing);g.strokeStyle='#4b3c85';g.lineWidth=1.5;g.fillStyle='#c5a0ff';
        g.beginPath();g.moveTo(-5,-7);g.quadraticCurveTo(9,-9,11,8);g.lineTo(14,11);g.lineTo(-11,11);g.lineTo(-8,8);g.closePath();g.fill();g.stroke();
        line(g,-6,7,10,7,'#fff0ad',2);line(g,-2,-4,4,-4,'#f6e9ff',2);g.fillStyle='#83edff';g.beginPath();g.arc(1,-7,3,0,TAU);g.fill();
        var clap=Math.sin((1-(f.toll||0))*Math.PI*5)*(f.toll||0)*5;line(g,1,7,clap+1,14,'#6c55b5',1.6);g.fillStyle='#ffe885';g.beginPath();g.arc(clap+1,14,3,0,TAU);g.fill();g.stroke();
        if(f.toll>.1){g.strokeStyle='#bbf6ff';g.lineWidth=1;g.beginPath();g.arc(0,4,17+Math.sin(s.tick*.4)*2,-.8,.8);g.stroke();}g.restore();
    }});
    runtime.defineHeldWeaponRenderer('fantasy185_rainmaker',{bounds:{minX:4,minY:-15,maxX:43,maxY:15},draw:function(w,g,s){
        var f=s.fantasy185||{};rect(g,5,-2,24,4,'#9672d3');g.strokeStyle='#4e71a9';g.lineWidth=1.5;g.fillStyle='#75dcff';
        g.beginPath();g.moveTo(23,1);g.bezierCurveTo(22,-8,27,-11,33,-10);g.bezierCurveTo(35,-19,44,-13,42,-6);g.bezierCurveTo(48,-3,44,5,39,5);g.lineTo(25,5);g.closePath();g.fill();g.stroke();
        g.fillStyle='#e9fbff';g.beginPath();g.ellipse(30,-8,4.5,2.4,-.2,0,TAU);g.fill();
        for(var i=0;i<3;i++){var x=27+i*6,y=8+(f.rain||0)*Math.sin(s.tick*.35+i)*2;g.fillStyle=i===1?'#bd99ff':'#a3f1ff';g.beginPath();g.moveTo(x,y-2);g.quadraticCurveTo(x-3,y+3,x,y+5);g.quadraticCurveTo(x+3,y+3,x,y-2);g.fill();}
        diamond(g,15,0,2.3,'#ffec85');
    }});
    changed.forEach(function(id){runtime.defineWeapon(id,{heldRenderer:'fantasy185_'+id,grip:'fantasy185_'+id,pose:'fantasy185_'+id});});
    runtime.fantasy185={ids:changed.slice(),deckPalette:palette185.slice(),fatePalette:Object.assign({},fatePalette185),state:state,
        fields:function(){return {clouds:hazards.filter(function(f){return !f.dead&&f.kind==='rainCloud185';}).length,tolls:hazards.filter(function(f){return !f.dead&&f.kind==='graveToll185';}).length};}
    };window.DK_DEBUG.fantasy185=runtime.fantasy185;
})();

/* ammunition */
(AMMO185_DEFS = GAME_DATA.ammunition);

(ammo185Execution = null);

Object.keys(AMMO185_DEFS).forEach(function(id){
    var original=runtime.weapons.handler(WEAPON_DEFS[id]),handler='ammo185_'+id;
    runtime.defineWeaponHandler(handler,Object.assign({},original,{attack:function(p,w,c){
        return ammo185Fire(p,w,c,function(){return original.attack(p,w,c||{});});
    }}));
    var d=AMMO185_DEFS[id],old=WEAPON_DEFS[id].desc;
    runtime.defineWeapon(id,{handler:handler,magazine:d.capacity,reloadMs:d.reload,
        desc:old+' '+d.capacity+' rounds per '+d.label.toLowerCase()+'; R reloads. Empty clips refill automatically.'});
});

(ammo185BaseFire = function (w, angle, power, burstIndex) {
    return fireWeaponVolleyBase(this, w, angle, power, burstIndex);
});

runtime.trial.refill = trialRefill;
runtime.trial.clear = clearTrialArena;

document.addEventListener('click',function(event){var button=event.target&&event.target.closest&&event.target.closest('button');
    if(button&&(button.id==='trial-refill-btn'||button.id==='sandbox-refill-btn'))ammo185Refill(player);
},true);

(AMMO185_LEAD_IDS = ['burstCarbine','ricochetRevolver','rustPistol','scattergun']);

AMMO185_LEAD_IDS.forEach(function(id){
    var h=runtime.weapons.handler(WEAPON_DEFS[id]),configure=h.configureProjectile;
    runtime.defineWeaponHandler(WEAPON_DEFS[id].handler,{configureProjectile:function(p,w,o,c){
        if(configure)configure(p,w,o,c);o.color='#ffda50';o.type='ammo185Lead';o.radius=1.7;
        if(id!=='scattergun'&&id!=='ricochetRevolver'){o.ballistic=true;o.speed=Math.max(o.speed||0,id==='burstCarbine'?27:24);o.life=65;}
        if(id==='ricochetRevolver')o.ballistic=false;
    }});
});

runtime.defineProjectileModel('ammo185Lead',{defaults:{radius:1.7,color:'#ffda50'}});

/* ammo185lead */
runtime.defineProjectileRenderer('ammo185Lead',{draw:function(b,g){
    g.shadowBlur=0;g.lineWidth=1.6;g.strokeStyle='#ffda50';g.beginPath();g.moveTo(-6,0);g.lineTo(2,0);g.stroke();
    g.fillStyle='#fff2a4';g.fillRect(.5,-.6,2,1.2);
}});

/* ammunition-2 */
(ammo185BaseNormalize = runtime.projectiles.normalize);

runtime.projectiles.normalize=function(o){
    // Mastery/side volleys are created outside configureProjectile; give them the same lead silhouette.
    if(o&&AMMO185_LEAD_IDS.indexOf(o.sourceId)>=0&&(!o.type||o.type==='orb'||o.type==='tracer')){
        o.type='ammo185Lead';o.color='#ffda50';o.radius=1.7;
        if(o.sourceId!=='scattergun'&&o.sourceId!=='ricochetRevolver'){o.ballistic=true;o.speed=Math.max(o.speed||0,o.sourceId==='burstCarbine'?27:24);}
    }
    if(o&&o.type==='nf172IronPellet'){o.color='#ffda50';o.radius=2;}
    return ammo185BaseNormalize.call(this,o);
};
});

DKBoot.add(140, "ammo-tools", function () {
(ammo185BaseDrawState = weaponDrawState);

weaponDrawState=function(w,p,displayOnly,floating){var s=ammo185BaseDrawState(w,p,displayOnly,floating);
    if(ammo185Is(w)&&p)s.ammo185=ammo185State(p,w,{floating:!!floating,displayOnly:!!displayOnly});return s;};

['scrapNailer','chalkBlaster'].forEach(function(id){
    runtime.defineHandPose('ammo185Tool_'+id,{apply:function(g,w,s){var f=ammo185ToolState(s,w);
        g.translate(-(f.recoil||0)*3.2,0);g.rotate(-(f.recoil||0)*.032);
        if(f.reloadRemaining>0){
            var u=clamp(f.reloadProgress||0,0,1),snap=function(v){v=clamp(v,0,1);return 1-Math.pow(1-v,3.3)+Math.sin(v*Math.PI)*.14*(1-v);};
            var rot=u<.26?(id==='scrapNailer'?-0.24:0.22)*snap(u/.26):u<.72?(id==='scrapNailer'?-0.24+0.44*snap((u-.26)/.46):0.22-0.38*snap((u-.26)/.46)):(id==='scrapNailer'?0.20:-0.16)*(1-snap((u-.72)/.28));
            var slapY=(u>.46&&u<.72)?-3.2*Math.sin(((u-.46)/.26)*Math.PI):0;
            var latchX=u>.75?-3.0*Math.sin(snap((u-.75)/.25)*Math.PI):0;
            g.translate(latchX,slapY);g.rotate(rot);
        }
    }});
    runtime.defineWeaponGrip('ammo185Tool_'+id,{hands:function(s,w){var f=ammo185ToolState(s,w),u=f.reloadProgress||0,
        lift=f.reloadRemaining>0?Math.sin(u*Math.PI)*14:0;
        return [{x:13,y:8,radius:3.8,angle:1.1},{x:26-(lift*.22),y:6+lift,radius:3.5,angle:-.2}];}});
    runtime.defineHeldWeaponRenderer('ammo185Tool_'+id,{draw:function(w,g,s){
        var f=ammo185ToolState(s,w),u=f.reloadProgress||0,move=f.reloadRemaining>0?Math.sin(u*Math.PI)*16:0;
        if(id==='scrapNailer'){
            ammo185Rect(g,4,-5,27,12,'#f3b52f');ammo185Rect(g,11,6,7,9,'#397fa5');
            ammo185Rect(g,27,-3,13,6,'#e4f2fb');ammo185Rect(g,35,-4,5,8,'#4e7590');
            ammo185Rect(g,20-move*.16,6+move,9,12,'#54cbd5');
            g.strokeStyle='#f5fcff';g.lineWidth=1.5;g.beginPath();
            for(var n=0;n<3;n++){g.moveTo(22+n*2,9+move);g.lineTo(22+n*2,15+move);}g.stroke();
            g.fillStyle='#fff4b0';g.fillRect(7,-3,13,2);g.fillStyle='#e66668';g.fillRect(5,-9,9,4);
            g.fillStyle='#fff4bd';g.beginPath();g.arc(27,-.3,2.5,0,TAU);g.fill();
        }else{
            ammo185Rect(g,4,-6,28,13,'#677adc');ammo185Rect(g,11,7,7,8,'#e75c96');
            ammo185Rect(g,27,-5,13,10,'#fff4e2');ammo185Rect(g,34,-4,7,8,'#5ad4df');
            ammo185Rect(g,20-move*.16,7+move,10,10,'#f2a84c');
            g.fillStyle='#fff9e4';for(var ch=0;ch<3;ch++)g.fillRect(22+ch*2.5,9+move,1.8,6);
            g.strokeStyle='#ffe0f0';g.lineWidth=2;g.beginPath();g.moveTo(9,-1);g.lineTo(14,-3);g.lineTo(19,0);g.lineTo(24,-2);g.stroke();
        }
    }});
    runtime.defineWeapon(id,{heldRenderer:'ammo185Tool_'+id,grip:'ammo185Tool_'+id,pose:'ammo185Tool_'+id,reworkedIn:'1.8.5'});
});

/* ammo-tool-tuning */
runtime.defineWeapon('scrapNailer',{color:'#ffc44d',desc:'A compact strip-fed nail tool with 16 nails. Four lodged nails rip outward in a small shatter; visible nails show the count. R replaces its moving nail strip.'});

runtime.defineWeapon('chalkBlaster',{rate:350,color:'#eae8ff',desc:'Eight fast chalk slugs ricochet once. Direct hits slow movement by 15% for 2 seconds; hits refresh the effect. A bright powder sketch briefly staggers nearby foes. R seats a fresh chalk pack.'});

/* nail-hit */
(ammo185NailModel = runtime.content.projectileModels.nail||{}, ammo185NailHit = ammo185NailModel.onHit);

runtime.defineProjectileModel('nail',Object.assign({},ammo185NailModel,{onHit:function(b,e){
    if(b.sourceId==='scrapNailer'&&runtimeSettings.graphicsParticles!=='off'){
        pushEffect({type:'ammo185NailPop',x:e.x,y:e.y,age:0,life:1,rip:(e.nails||0)>=3});
        if((e.nails||0)>=3)classicActionSound(player,WEAPON_DEFS.scrapNailer,'impact');
    }
    if(ammo185NailHit)return ammo185NailHit(b,e);
}}));

/* nail-chalk-status */
runtime.onEnemyDraw('ammo185NailChalk',function(enemy){
    if(enemy.dead||enemy.hidden)return;
    if(chalkSlowFactor18(enemy)<1){
        ctx.save();ctx.globalAlpha=.38;ctx.strokeStyle='#eee8e0';ctx.lineWidth=1.5;
        ctx.setLineDash([3,4]);ctx.beginPath();ctx.ellipse(enemy.x,enemy.y+enemy.radius*.65,enemy.radius+6,5,0,0,TAU);ctx.stroke();ctx.restore();
    }
    if(!enemy.nails)return;
    ctx.save();ctx.translate(enemy.x,enemy.y);ctx.strokeStyle='#fff6c5';ctx.lineWidth=2;
    for(var n=0;n<Math.min(3,enemy.nails);n++){var a=-Math.PI/2+(n-1)*.75,r=enemy.radius+2;
        ctx.beginPath();ctx.moveTo(Math.cos(a)*r,Math.sin(a)*r);ctx.lineTo(Math.cos(a)*(r+7),Math.sin(a)*(r+7));ctx.stroke();
        ctx.strokeStyle='#62e1e7';ctx.beginPath();ctx.moveTo(Math.cos(a)*(r+7)-Math.sin(a)*3,Math.sin(a)*(r+7)+Math.cos(a)*3);
        ctx.lineTo(Math.cos(a)*(r+7)+Math.sin(a)*3,Math.sin(a)*(r+7)-Math.cos(a)*3);ctx.stroke();ctx.strokeStyle='#fff6c5';
    }ctx.restore();
});
});

DKBoot.add(142, "ammunition-4", function () {
(ammo185ChalkModel = runtime.content.projectileModels.chalk||{}, ammo185ChalkExpire = ammo185ChalkModel.onExpire, ammo185ChalkHit = ammo185ChalkModel.onHit);

runtime.defineProjectileModel('chalk',Object.assign({},ammo185ChalkModel,{onHit:function(b,e){
    if(b.sourceId==='chalkBlaster'&&b.friendly&&!e.dead&&!e.hidden) e.chalkSlowUntil18=gameTimeMs+2000;
    if(ammo185ChalkHit)return ammo185ChalkHit(b,e);
},onExpire:function(b){
    if(b.sourceId==='chalkBlaster'&&b.friendly){
        for(var i=0;i<enemies.length;i++)if(!enemies[i].dead&&withinRadius(b.x,b.y,enemies[i].x,enemies[i].y,52+enemies[i].radius))
            enemies[i].stun=Math.max(enemies[i].stun||0,14);
        pushEffect({type:'ammo185ChalkSketch',x:b.x,y:b.y,age:0,life:1});
    }
    if(ammo185ChalkExpire)return ammo185ChalkExpire(b);
}}));
});

DKBoot.add(145, "ammunition-api", function () {
runtime.ammo185={ids:Object.keys(AMMO185_DEFS),definitions:AMMO185_DEFS,
    state:function(id){return player&&ammo185State(player,player.getWeapon(id||player.weapon.id));},
    refill:function(){return ammo185Refill(player);},reload:function(){return player&&player.reloadFirearm();},
    snapshot:function(){return player?(player.ammo185StateList||[]).map(function(s){return{id:s.weapon.id,ammo:s.ammo,capacity:s.capacity,
        reloadRemaining:s.reloadRemaining,reloadStage:s.reloadStage,shots:s.shots,reloads:s.reloads};}):[];}
};

if(window.DK_DEBUG)window.DK_DEBUG.ammo185=runtime.ammo185;
});

DKBoot.add(147, "heritage", function () {
(HERITAGE185_COLORS = {"ricochetRevolver": "#16a085", "burstCarbine": "#2ecc71", "chainFlail": "#95a5a6", "reedCrossbow": "#b98b54", "hiveLauncher": "#f6b93b", "oracleDeck": "#ff9ff3", "glassNeedler": "#7ed6df", "graveBell": "#a29bfe", "rainmaker": "#55c7e8", "scrapNailer": "#b8b0a2", "chalkBlaster": "#e8e2d5"});
});

DKBoot.add(150, "refinement", function () {
(function(){
    var speeds={rustPistol:30,scattergun:22,burstCarbine:34};
    Object.keys(speeds).forEach(function(id){
        var def=WEAPON_DEFS[id],base=runtime.weapons.handler(def),configure=base.configureProjectile;
        runtime.defineWeaponHandler(def.handler,{configureProjectile:function(p,w,o,c){
            if(configure)configure(p,w,o,c);
            o.speed=w.speed;o.color='#ffda50';o.type='ammo185Lead';o.radius=1.7;
            if(id==='scattergun'){
                o.ballistic=false;o.leadImpact18=true;
                // Same maximum travel distance as before; speed changes feel, not range.
                o.life=580/w.speed;o.throwFirstX185=p.x;o.throwFirstY185=p.y;
            }else{o.sisuFirstX=p.x;o.sisuFirstY=p.y;}
        }});
        runtime.defineWeapon(id,{speed:speeds[id]});
    });
    var normalize=runtime.projectiles.normalize;
    runtime.projectiles.normalize=function(o){
        if(o&&speeds[o.sourceId]&&(!o.type||o.type==='orb'||o.type==='tracer'||o.type==='ammo185Lead')){
            o.speed=WEAPON_DEFS[o.sourceId].speed;o.color='#ffda50';o.radius=1.7;
            if(o.sourceId==='scattergun'){o.ballistic=false;o.leadImpact18=true;o.life=580/WEAPON_DEFS.scattergun.speed;}
        }
        return normalize.call(this,o);
    };
    runtime.defineWeapon('rustPistol',{damage:4,reloadMs:800,desc:'An eight-round pistol with fast yellow rounds, hand recoil and a quick 0.8-second magazine reload. R reloads; at mastery every fifth trigger sends a piercing double round.'});
    runtime.defineWeapon('burstCarbine',{color:'#aeb7bc',desc:'A compact steel-and-wood carbine with 18 rounds and fast yellow ammunition. Three rounds fire 66 ms apart; the last has +22% critical chance. R swaps the magazine.'});
    // Retain the old short carbine proportions; replace the green energy stripe
    // with a steel barrel and warm wooden stock that suit its physical rounds.
    runtime.defineHeldWeaponRenderer('rework184_burstCarbine',{bounds:{minX:3,minY:-8,maxX:42,maxY:22},draw:function(w,g,s){
        var f=s.rework184||{},u=f.reloadProgress||0,drop=f.reloadRemaining>0?Math.sin(u*Math.PI)*12:0;
        g.shadowBlur=0;g.strokeStyle='#111';g.lineWidth=1.8;g.lineJoin='round';
        g.fillStyle='#8d633d';g.beginPath();g.moveTo(4,-6);g.lineTo(16,-6);g.lineTo(19,3);g.lineTo(11,7);g.lineTo(7,10);g.lineTo(4,8);g.closePath();g.fill();g.stroke();
        g.fillStyle='#505b62';g.fillRect(15,-6,19,11);g.strokeRect(15,-6,19,11);
        g.fillStyle='#bdc6cb';g.fillRect(25,-4,16,4);g.fillStyle='#283238';g.fillRect(37,-3,5,3);
        g.fillStyle='#704d33';g.fillRect(12,5,6,8);g.strokeRect(12,5,6,8);
        g.fillStyle='#455259';g.fillRect(21,5+drop,7,10);g.strokeRect(21,5+drop,7,10);
        g.fillStyle='#d6e0e5';g.fillRect(18-(f.recoil||0)*2,-3,5,1.5);
        for(var n=0;n<3;n++){g.fillStyle='#263237';g.fillRect(27+n*3,1,1.5,2);}
        if(f.muzzleMs>0&&runtimeSettings.graphicsParticles!=='off'){
            g.fillStyle='#ffe7a4';g.beginPath();g.moveTo(42,0);g.lineTo(47,-3);g.lineTo(45,0);g.lineTo(49,1);g.lineTo(43,3);g.closePath();g.fill();
        }
    }});
    function oraclePose(s){
        var f=s.rework184||{},released=!!s.released,prep=0,follow=0;
        if(s.active){prep=clamp(s.progress/.46,0,1);follow=clamp((s.progress-.46)/.54,0,1);released=s.progress>=.46;}
        else if(s.floating&&f.release>0){released=true;follow=1-f.release;}
        if(released){return {x:31-9*follow,y:-2+4*Math.sin(follow*Math.PI),angle:.2*(1-follow),released:true};}
        var wind=s.active?Math.sin(prep*Math.PI):0;
        return {x:24-15*wind+7*Math.pow(prep,5),y:-2-12*wind,angle:-.75*wind+.15*prep,released:false};
    }
    runtime.defineHandPose('oracleDeck18',{duration:18,trails:false,apply:function(){}});
    runtime.defineWeaponGrip('oracleDeck18',{radius:3.7,hands:[
        {x:14,y:9,layer:'front'},
        {layer:'front',position:function(s){var p=oraclePose(s);return {x:p.x,y:p.y+4,angle:p.angle,open:p.released};}}
    ]});
    runtime.defineHeldWeaponRenderer('rework184_oracleDeck',{bounds:{minX:7,minY:-13,maxX:37,maxY:19},draw:function(w,g,s){
        var f=s.rework184||{},p=oraclePose(s),next=f.nextFate||'Ember',fates=['Ember','Frost','Storm','Void'];
        // Supporting hand carries a small card stack. No handle, wand or stick.
        for(var i=0;i<3;i++)art184Card(g,12+i*2,7-i*.8,-.2+i*.12,fates[(fates.indexOf(next)+i+1)%4]);
        if(!p.released)art184Card(g,p.x,p.y,p.angle,next);
    }});
    runtime.defineWeapon('oracleDeck',{pose:'oracleDeck18',grip:'oracleDeck18',desc:'Throw enchanted cards by hand. Draw from the supporting hand, flick the selected fate outward, then show an empty throwing hand. Every shuffled pack includes Ember, Frost, Storm and Void. No mana cost.'});
    var oracleAttack=runtime.content.weaponHandlers.reworkOracle184.attack;
    runtime.defineWeaponHandler('reworkOracle184',{attack:function(p,w,c){
        var count=bullets.length,result=oracleAttack(p,w,c),a=c&&c.angle!=null?c.angle:p.angle;
        for(var i=count;i<bullets.length;i++){
            var b=bullets[i];if(b.sourceId!=='oracleDeck')continue;
            b.thrown=true;
            b.x=p.x+Math.cos(a)*31+Math.sin(a)*2;b.y=p.y+Math.sin(a)*31-Math.cos(a)*2;
            b.startX=b.x;b.startY=b.y;b.throwFirstX185=p.x;b.throwFirstY185=p.y;
        }
        return result;
    }});
    runtime.refinement18={speeds:Object.assign({},speeds),rustReloadMs:800,oraclePose:oraclePose,
        enemyHP:enemyHPMultiplier18,hpMilestones:[[1,1],[5,1.15],[10,1.4],[13,1.75],[15,2.2],[20,3]],
        qaEnemy:function(kind,waveValue,opts){
            var saved=wave;wave=waveValue;
            try{var e=new Enemy(200,0,kind,opts||{elite:false});return {kind:e.kind,hp:e.hp,maxHp:e.maxHp,baseHp:ENEMY_BASE[kind].hp,scale:e.waveHPScale18,elite:e.elite,speed:e.speed,radius:e.radius};}
            finally{wave=saved;}
        }};
})();

/* ember-frost */
(function () {
    function line(g,x,y,ex,ey,c,width){g.strokeStyle=c;g.lineWidth=width||1;g.beginPath();g.moveTo(x,y);g.lineTo(ex,ey);g.stroke();}
    // Preserve the small wooden rod and the orange flame from the original art.
    runtime.defineHeldWeaponRenderer('heritageEmber18',{bounds:{minX:5,minY:-12,maxX:42,maxY:12},draw:function(w,g,s){
        g.fillStyle='#4b2a1d';g.fillRect(5,-2,26,4);
        line(g,7,-1,27,-1,'#805039',.8);
        g.fillStyle='#bc8d52';g.fillRect(25,-3,3,6);
        var pulse=.5+.5*Math.sin(s.tick*.12),flicker=Math.sin(s.tick*.19)*1.1;
        g.shadowBlur=(runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off')?3:0;g.shadowColor='#ff8b3d';
        g.fillStyle='#ff6b35';g.beginPath();g.moveTo(29,0);
        g.quadraticCurveTo(33,-12-flicker,39,-3);g.quadraticCurveTo(44+flicker,5,34,11);
        g.quadraticCurveTo(28,6,29,0);g.fill();
        g.shadowBlur=0;g.fillStyle='#ffb142';g.beginPath();g.moveTo(31,3);g.quadraticCurveTo(34,-5,37,0);g.quadraticCurveTo(40,5,34,8);g.closePath();g.fill();
        g.fillStyle='#fff3b0';g.beginPath();g.arc(35,2,2+1.2*pulse,0,TAU);g.fill();
    }});
    runtime.defineWeapon('emberWand',{heldRenderer:'heritageEmber18',grip:'oneHand',speed:10.5,reworkedIn:'1.8',
        desc:'Two mana fires a bright burning spark. Every third cast carries a hotter ember through one extra enemy; base damage stays the same.'});
    var emberBase=runtime.content.weaponHandlers.ember,emberConfigure=emberBase.configureProjectile;
    runtime.defineWeaponHandler('ember',{configureProjectile:function(p,w,o,c){
        emberConfigure(p,w,o,c);
        if(w.id==='emberWand'){
            o.emberCharged18=w.shots>0&&w.shots%3===0;
            if(o.emberCharged18)o.pierce=Math.max(o.pierce||0,1);
        }
    }});
    runtime.defineProjectileRenderer('emberWand',{draw:function(b,g){
        var hot=b.emberCharged18,tail=Math.sin(b.age*.42)*1.6;
        g.shadowBlur=(runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off')?(hot?5:3):0;g.shadowColor='#ff9b43';
        if(runtimeSettings.graphicsParticles!=='off'){
            g.save();g.globalAlpha*=.45;g.strokeStyle='#ff773b';g.lineWidth=hot?3:2;
            g.beginPath();g.moveTo(-3,0);g.quadraticCurveTo(-12,tail,-20,-tail*.4);g.stroke();g.restore();
        }
        g.fillStyle=hot?'#ff9539':'#ffb142';g.beginPath();g.moveTo(7,0);g.quadraticCurveTo(-1,-7,-8,tail);g.quadraticCurveTo(-1,7,7,0);g.fill();
        g.fillStyle='#fff3b0';g.beginPath();g.arc(2,0,hot?3:2.5,0,TAU);g.fill();
        g.shadowBlur=0;
    }});
    // Keep the broad asymmetrical ice blade; facets explain the material without rebuilding its shape.
    runtime.defineHeldWeaponRenderer('heritageFrost18',{bounds:{minX:4,minY:-11,maxX:52,maxY:12},draw:function(w,g,s){
        g.fillStyle='#5b4631';g.fillRect(4,-3,19,6);
        line(g,7,-1,19,-1,'#987a50',1);g.fillStyle='#98bccd';g.fillRect(19,-5,3,10);
        g.fillStyle='#74b9ff';g.strokeStyle='#325b80';g.lineWidth=1;
        g.beginPath();g.moveTo(21,-6);g.lineTo(34,-11);g.lineTo(43,-5);g.lineTo(52,0);g.lineTo(42,6);g.lineTo(34,12);g.lineTo(21,5);g.closePath();g.fill();g.stroke();
        g.fillStyle='#a5daff';g.beginPath();g.moveTo(23,0);g.lineTo(34,-9);g.lineTo(49,0);g.lineTo(34,3);g.closePath();g.fill();
        line(g,25,0,47,0,'#eaf9ff',1.2);line(g,34,0,34,9,'#b8e6ff',.9);
        if(s.active&&runtimeSettings.graphicsParticles!=='off'){
            g.save();g.globalAlpha*=s.impact*.55;line(g,27,-8,46,-3,'#effcff',1);g.restore();
        }
    }});
    runtime.defineWeapon('frostbrand',{heldRenderer:'heritageFrost18',grip:'twoHand',reworkedIn:'1.8',
        desc:'A broad freeze sweep reflects hostile shots with frost on them. Every third swing sends a piercing ice crescent; Rime makes its path easy to read.'});
    runtime.defineProjectileRenderer('frostbrand',{draw:function(b,g){
        g.shadowBlur=(runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off')?3:0;g.shadowColor='#8bd4ff';
        g.fillStyle='#74b9ff';g.strokeStyle='#eaf9ff';g.lineWidth=1.3;
        g.beginPath();g.moveTo(-5,-10);g.quadraticCurveTo(12,0,-5,10);g.quadraticCurveTo(3,0,-5,-10);g.fill();g.stroke();
        if(runtimeSettings.graphicsParticles!=='off'){
            g.save();g.globalAlpha*=.4;line(g,-11,-5,-19,-6,'#bfeaff',1);line(g,-12,4,-23,5,'#91d6ff',1);g.restore();
        }
        g.shadowBlur=0;
    }});
    runtime.defineSlashMechanic('frostbrand',{
        update:function(slash,step,baseUpdate){
            if(!slash.friendly||!slash.deflect)return baseUpdate.call(slash,step);
            var reflected=[];
            for(var i=0;i<bullets.length;i++){
                var b=bullets[i];if(b.dead||b.friendly)continue;
                if(Math.hypot(b.x-slash.x,b.y-slash.y)<slash.radius&&Math.abs(angleDiff(Math.atan2(b.y-slash.y,b.x-slash.x),slash.angle))<slash.arc/2)reflected.push(b);
            }
            var result=baseUpdate.call(slash,step);
            for(var j=0;j<reflected.length;j++)if(reflected[j].friendly&&!reflected[j].dead){reflected[j].status='freeze';reflected[j].frostReflected18=true;}
            return result;
        },
        draw:function(slash){
            var t=clamp(slash.life/slash.maxLife,0,1),r=slash.radius*(1-t*.1);
            ctx.save();ctx.globalAlpha=Math.sin(t*Math.PI);ctx.strokeStyle='#74b9ff';ctx.lineCap='round';
            ctx.shadowBlur=(runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off')?3:0;ctx.shadowColor='#a2dbff';ctx.lineWidth=7;
            ctx.beginPath();ctx.arc(slash.x,slash.y,r,slash.angle-slash.arc/2,slash.angle+slash.arc/2);ctx.stroke();
            ctx.strokeStyle='#eaf9ff';ctx.lineWidth=1.5;ctx.stroke();ctx.shadowBlur=0;
            if(runtimeSettings.graphicsParticles!=='off')for(var i=0;i<5;i++){
                var a=slash.angle-slash.arc/2+slash.arc*i/4,cos=Math.cos(a),sin=Math.sin(a);
                line(ctx,slash.x+cos*r*.89,slash.y+sin*r*.89,slash.x+cos*r*1.03,slash.y+sin*r*1.03,'#c4ecff',1.3);
            }
            ctx.restore();
            return true;
        }
    });
    runtime.magic18={ids:['emberWand','frostbrand'],snapshot:function(){return{
        bullets:bullets.filter(function(b){return b.sourceId==='emberWand'||b.sourceId==='frostbrand'||b.frostReflected18;}).map(function(b){return{sourceId:b.sourceId,damage:b.damage,speed:Math.hypot(b.vx,b.vy),status:b.status,pierce:b.pierce,charged:!!b.emberCharged18,crescent:!!b.frostCrescent18,reflected:!!b.frostReflected18,crit:!!b.crit};}),
        slashes:slashes.filter(function(s){return s.sourceId==='frostbrand';}).map(function(s){return{damage:s.damage,crit:!!s.crit,deflect:s.deflect,status:s.status};}),
        enemies:enemies.map(function(e){return{id:e.id,hp:e.hp,burn:e.burn||0,freeze:e.freeze||0};})
    };},reflectionProbe:function(){
        var a=player.angle,b=new Bullet({x:player.x+Math.cos(a)*50,y:player.y+Math.sin(a)*50,angle:a+Math.PI,speed:5,damage:2,friendly:false,sourceId:'qaEnemy18'});
        bullets.push(b);var s=new Slash({x:player.x,y:player.y,angle:a,radius:122,arc:4.15,damage:0,color:'#74b9ff',deflect:true,sourceId:'frostbrand',friendly:true,crit:false});s.update(1);
        return{friendly:b.friendly,status:b.status,damage:b.damage,speed:Math.hypot(b.vx,b.vy),reflected:!!b.frostReflected18};
    }};
})();

/* oak-bow */
(function(){
    var nativeBow=runtime.content.weaponHandlers.bow;
    function line(g,x,y,ex,ey,color,width){g.strokeStyle=color;g.lineWidth=width||1.3;g.beginPath();g.moveTo(x,y);g.lineTo(ex,ey);g.stroke();}
    function pull(s){return clamp(Number(s.chargePull)||0,0,1);}
    function snap(s){return s.oakFloat18?clamp(s.oakFloat18.recoil/3,0,1):s.active?Math.max(0,1-s.progress*3):0;}
    function nockX(s){return 24-13*pull(s)+(pull(s)?0:Math.sin((s.progress||0)*46)*snap(s)*2);}
    Object.assign(WEAPON_DEFS.oakBow,{handler:'oakBow18',heldRenderer:'oakBow18',grip:'oakBow18',pose:'oakBow18',
        desc:'Hold to draw the oak limbs and release an arrow. Full draws hit harder and pierce two more enemies.'});
    runtime.defineWeaponHandler('oakBow18',Object.assign({},nativeBow,{
        configureProjectile:function(p,w,o,c){nativeBow.configureProjectile(p,w,o,c);o.oakPower18=c.power||1;},
    }));
    runtime.defineWeaponGrip('oakBow18',{radius:3.6,hands:[
        {x:35,y:1,layer:'back',radius:3.8,fingers:2},
        {x:24,y:2,layer:'front',position:function(s){return {x:nockX(s)-(!pull(s)?snap(s)*3:0),y:2,open:!pull(s)&&snap(s)>.08,fingers:2};}},
    ]});
    runtime.defineHandPose('oakBow18',{duration:12,trails:false,sweep:false,apply:function(g,w,s){
        if(s.displayOnly)return;
        g.translate(-snap(s)*1.3,0);g.rotate(-snap(s)*.025);
    }});
    runtime.defineHeldWeaponRenderer('oakBow18',{bounds:{minX:5,minY:-20,maxX:43,maxY:20},draw:function(w,g,s){
        var q=pull(s),n=nockX(s),bend=q*2,shot=snap(s);
        g.shadowBlur=0;g.lineCap='round';g.lineJoin='round';
        // Keep the old small brown bow and green leaves; the flex now follows the draw.
        g.beginPath();g.moveTo(25-bend,-18);g.bezierCurveTo(36-bend,-16,39,-6,35,0);g.bezierCurveTo(39,6,36-bend,16,25-bend,18);
        g.strokeStyle='#2c241c';g.lineWidth=5;g.stroke();g.strokeStyle='#a9743e';g.lineWidth=3;g.stroke();
        g.beginPath();g.moveTo(27-bend,-15);g.quadraticCurveTo(35,-10,35,-3);g.moveTo(35,3);g.quadraticCurveTo(35,10,27-bend,15);
        g.strokeStyle='#d4a15a';g.lineWidth=1;g.stroke();
        line(g,34,-3,34,3,'#614730',4);line(g,33,-2,35,-1,'#d6c29b',1);line(g,33,1,35,2,'#d6c29b',1);
        g.fillStyle='#6ea94c';g.strokeStyle='#354c2a';g.lineWidth=1;
        for(var i=-1;i<=1;i+=2){g.beginPath();g.ellipse(25-bend,i*15,4,1.8,i*.58,0,TAU);g.fill();g.stroke();}
        g.strokeStyle=q>.9?'#fff1b7':'#e8d6b4';g.lineWidth=1.2;
        g.beginPath();g.moveTo(25-bend,-18);g.lineTo(n,0);g.lineTo(25-bend,18);g.stroke();
        // The arrow leaves immediately on native release; a new nock follows the next draw.
        if(q>0||!s.active&&!s.oakFloat18||s.displayOnly&&!s.floating||s.oakFloat18&&s.oakFloat18.phase==='windup'){
            line(g,n,0,41,0,'#483727',2.4);line(g,n,0,40,0,'#dfbc7e',1.1);
            g.fillStyle='#c6d8dc';g.strokeStyle='#4b5960';g.lineWidth=1;g.beginPath();g.moveTo(43,0);g.lineTo(37,-2.5);g.lineTo(37,2.5);g.closePath();g.fill();g.stroke();
            line(g,n+2,0,n-2,-2.7,'#94c469',1.8);line(g,n+2,0,n-2,2.7,'#94c469',1.8);
        }
        if(q>.9&&(runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off')){g.shadowColor='#d7ed8a';g.shadowBlur = (runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off') ? (4) : 0;line(g,25-bend,-18,n,0,'#f3f6c1',.6);line(g,n,0,25-bend,18,'#f3f6c1',.6);g.shadowBlur=0;}
    }});
    runtime.defineProjectileRenderer('oakBow',{draw:function(b,g){
        g.shadowBlur=0;
        line(g,-10,0,9,0,'#3a3027',2.7);line(g,-10,0,9,0,'#d5ad72',1.2);
        g.fillStyle=b.crit?'#fff1a2':'#d3e1e5';g.strokeStyle='#536066';g.lineWidth=1;
        g.beginPath();g.moveTo(12,0);g.lineTo(6,-2.8);g.lineTo(6,2.8);g.closePath();g.fill();g.stroke();
        line(g,-7,0,-11,-3,'#8cb85b',1.6);line(g,-7,0,-11,3,'#8cb85b',1.6);
        if(b.pierce>0&&runtimeSettings.graphicsParticles!=='off'){g.save();g.globalAlpha=.6;line(g,-13,0,-25,0,'#dcefa5',1);g.restore();}
    }});
    // Preserve the common arrow model and all native contact/status processing.
    var arrowModel=runtime.content.projectileModels.arrow||{},oldHit=arrowModel.onHit;
    runtime.defineProjectileModel('arrow',Object.assign({},arrowModel,{onHit:function(b,e){
        var result=oldHit?oldHit.apply(this,arguments):undefined;
        if(result!==false&&b.sourceId==='oakBow'&&runtimeSettings.graphicsParticles!=='off'){
            var a=Math.atan2(b.vy,b.vx);
            pushEffect({type:'oakHit18',x:e.x,y:e.y,target18:e,angle:a,offsetX18:-Math.cos(a)*e.radius*.7,offsetY18:-Math.sin(a)*e.radius*.7,
                life:1,charged18:(b.oakPower18||1)>1.45,piercing18:b.pierce>0,color:'#b9dc76'});
        }
        return result;
    }}));
    runtime.defineEffectModel('oakHit18',{update:function(e,step){e.life-=step*(e.piercing18?.07:.03);if(e.target18&&!e.target18.dead){e.x=e.target18.x;e.y=e.target18.y;}},draw:function(e,g){
        g.save();g.translate(e.x+e.offsetX18,e.y+e.offsetY18);g.rotate(e.angle);g.globalAlpha*=e.life;g.shadowBlur=0;
        if(!e.piercing18){line(g,-13,0,-2,0,'#c8a169',1.4);line(g,-11,0,-14,-2.5,'#83b35b',1.5);line(g,-11,0,-14,2.5,'#83b35b',1.5);}
        if(e.life>.65){var u=(1-e.life)/.35;g.strokeStyle=e.charged18?'#ecf5b8':'#ecd4a0';g.lineWidth=1.2;g.beginPath();g.moveTo(0,-2-u*4);g.lineTo(3+u*5,-4-u*5);g.moveTo(1,0);g.lineTo(6+u*7,0);g.moveTo(0,2+u*4);g.lineTo(3+u*5,4+u*5);g.stroke();}
        g.restore();
    }});
    runtime.oakBow18={pull:pull,nockX:nockX,snap:snap};
})();
});

DKBoot.add(155, "illuminated", function () {
(function () {
    'use strict';
    var IDS = ['stormGrimoire', 'mirrorLance', 'constellationBow'];
    var MS = 1000 / 60, FX_LIMIT = 56;
    var palette = { ivory: '#fff2d2', gold: '#e9b766', ink: '#6eabff', violet: '#bfa3ff', cyan: '#93f6f4', star: '#a6baff' };
    function line(g, x, y, xx, yy, color, width) {
        g.strokeStyle = color; g.lineWidth = width || 1;
        g.beginPath(); g.moveTo(x, y); g.lineTo(xx, yy); g.stroke();
    }
    function diamond(g, x, y, size, color, filled) {
        g.beginPath(); g.moveTo(x, y - size); g.lineTo(x + size * .55, y);
        g.lineTo(x, y + size); g.lineTo(x - size * .55, y); g.closePath();
        if (filled) { g.fillStyle = color; g.fill(); } else { g.strokeStyle = color; g.lineWidth = 1; g.stroke(); }
    }
    function star(g, x, y, r, color) {
        g.fillStyle = color; g.beginPath();
        g.moveTo(x + r, y); g.quadraticCurveTo(x + r * .13, y + r * .13, x, y + r);
        g.quadraticCurveTo(x - r * .13, y + r * .13, x - r, y);
        g.quadraticCurveTo(x - r * .13, y - r * .13, x, y - r);
        g.quadraticCurveTo(x + r * .13, y - r * .13, x + r, y); g.fill();
    }
    function flourishes(g, r, angle, alpha) {
        g.save(); g.rotate(angle || 0); g.globalAlpha *= alpha == null ? 1 : alpha;
        g.strokeStyle = palette.gold; g.lineWidth = .8;
        g.beginPath(); g.arc(0, 0, r, -.82, .82); g.arc(0, 0, r, Math.PI - .82, Math.PI + .82); g.stroke();
        for (var i = 0; i < 4; i++) {
            var a = Math.PI / 4 + i * Math.PI / 2;
            diamond(g, Math.cos(a) * r, Math.sin(a) * r, 2.1, palette.ivory, false);
        }
        g.restore();
    }
    function quality() { return runtimeSettings.graphicsParticles === 'reduced' ? 1 : 2; }
    function effect(o, essential) {
        if (runtimeSettings.graphicsParticles === 'off' && !essential) return null;
        var total = 0, oldest = -1;
        for (var i = 0; i < effects.length; i++) if (effects[i].vintageRework18 && effects[i].life > 0) { total++; if (oldest < 0) oldest = i; }
        if (total >= FX_LIMIT && oldest >= 0) effects.splice(oldest, 1);
        o.vintageRework18 = true; o.ageMs = 0; o.life = 1;
        return pushEffect(o);
    }
    function age(e, step) {
        e.ageMs += step * MS; e.life = Math.max(0, 1 - e.ageMs / e.durationMs);
        if (e.follow18 && !e.follow18.dead) { e.x = e.follow18.x; e.y = e.follow18.y; }
    }
    function finish(g) { g.shadowBlur = 0; g.restore(); }
    function glow(g, color, radius) { g.shadowColor = color; g.shadowBlur = (runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off') ? radius : 0; }

    // Storm: decorate the path emitted by the actual native chain, including its selected order.
    // This avoids predicting targets, consuming RNG, duplicating damage or altering native shock/stun.
    var nativeLightning = addLightning;
    addLightning = function (points, color) {
        if (!stormCasting || !points || points.length < 2) return nativeLightning.apply(this, arguments);
        var path = points.slice(0, 6).map(function (p) { return { x: p.x, y: p.y }; });
        effect({ type: 'vintageStorm18', x: path[0].x, y: path[0].y, points18: path,
            durationMs: 430, angle: stormCasting.angle, maxRadius: 720, color: color }, true);
    };
    runtime.defineEffectModel('vintageStorm18', {
        update: age,
        visible: function (e) {
            for (var i = 1; i < e.points18.length; i++) if (isWorldVisible(e.points18[i].x, e.points18[i].y, 50) ||
                lineIntersectsView(e.points18[i - 1].x, e.points18[i - 1].y, e.points18[i].x, e.points18[i].y)) return true;
            return false;
        },
        draw: function (e, g) {
            var simple = runtimeSettings.graphicsParticles === 'off', u = e.ageMs / e.durationMs;
            g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
            glow(g, palette.ink, simple ? 0 : 4);
            for (var i = 1; i < e.points18.length; i++) {
                var a = e.points18[i - 1], b = e.points18[i], dx = b.x - a.x, dy = b.y - a.y;
                var len = Math.max(1, Math.hypot(dx, dy)), px = -dy / len, py = dx / len;
                g.strokeStyle = i % 2 ? '#74b7ff' : '#b5a0ff'; g.lineWidth = simple ? 1.4 : 2.7 * (1 - u * .45);
                g.beginPath(); g.moveTo(a.x, a.y);
                for (var k = 1; k < 7; k++) {
                    var t = k / 7, bend = Math.sin(k * 7.1 + i * 3.7) * Math.sin(t * Math.PI) * Math.min(12, len * .09);
                    g.lineTo(a.x + dx * t + px * bend, a.y + dy * t + py * bend);
                }
                g.lineTo(b.x, b.y); g.stroke();
                if (!simple) {
                    g.strokeStyle = palette.ivory; g.lineWidth = .8; g.stroke();
                    g.save(); g.translate(b.x, b.y); g.rotate(Math.atan2(dy, dx));
                    var r = 12 + Math.min(1, u * 4) * 9;
                    flourishes(g, r, .15 + u * .25, .85);
                    line(g, -6, 0, 6, 0, palette.ivory, 1.5); line(g, 0, -6, 0, 6, palette.ivory, 1.1);
                    diamond(g, 0, 0, 9, palette.ink, false);
                    if (quality() > 1) for (var j = 0; j < 3; j++) {
                        var yy = (j - 1) * 7, xx = -15 - u * 13;
                        g.strokeStyle = j === 1 ? palette.ivory : palette.gold; g.lineWidth = .8;
                        g.beginPath(); g.moveTo(xx - 7, yy); g.quadraticCurveTo(xx, yy - 4, xx + 4, yy);
                        g.quadraticCurveTo(xx + 8, yy + 3, xx + 13, yy - 1); g.stroke();
                    }
                    g.restore();
                }
            }
            g.shadowBlur = 0;
            if (!simple) {
                g.translate(e.points18[0].x, e.points18[0].y); g.rotate(e.angle);
                g.strokeStyle = palette.gold; g.lineWidth = 1;
                g.beginPath(); g.ellipse(25, 0, 15 + u * 12, 26 + u * 8, 0, -.9, .9); g.stroke();
                for (var n = 0; n < 3; n++) diamond(g, 23 + n * 10, (n - 1) * 10, 3 * (1 - u), n % 2 ? palette.ivory : palette.ink, true);
            }
            finish(g);
        },
    });
    runtime.defineHeldWeaponRenderer('vintageStormBook18', {
        bounds: { minX: 7, minY: -14, maxX: 42, maxY: 14 },
        draw: function (w, g, s) {
            var q = s.active ? s.impact : .08 + Math.sin((s.tick || 0) * .05) * .04;
            g.save(); g.translate(22, 0); g.rotate(-q * .06); g.shadowBlur = 0;
            g.fillStyle = '#402c57'; g.strokeStyle = '#27263f'; g.lineWidth = 1.2;
            g.beginPath(); g.moveTo(-12, -11); g.lineTo(-1, -10); g.lineTo(1, -10); g.lineTo(12, -11);
            g.lineTo(12, 11); g.lineTo(1, 12); g.lineTo(-1, 12); g.lineTo(-12, 11); g.closePath(); g.fill(); g.stroke();
            for (var side = -1; side <= 1; side += 2) {
                g.fillStyle = side < 0 ? '#739fe8' : '#88b6fa'; g.fillRect(side < 0 ? -10 : 1, -9, 9, 18);
                line(g, side * 3, -7, side * 8, -7, '#d7cda9', .8);
                for (var row = 0; row < 3; row++) {
                    var yy = -3 + row * 4;
                    line(g, side * 3, yy, side * (row === 1 ? 7 : 8), yy, '#ecf5ff', .6);
                }
            }
            line(g, 0, -10, 0, 11, '#fff2d2', 1.2);
            g.fillStyle = '#ded9c6'; g.beginPath(); g.moveTo(1, -9); g.quadraticCurveTo(5 + q * 11, -10, 9, -7);
            g.lineTo(9, 8); g.quadraticCurveTo(4 + q * 4, 6, 1, 9); g.closePath(); g.globalAlpha *= .18 + q * .45; g.fill();
            g.restore();
            g.strokeStyle = '#83bdff'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(35, -7); g.lineTo(40, 0); g.lineTo(35, 7); g.stroke();
            if (s.active && runtimeSettings.graphicsParticles !== 'off') {
                g.save(); g.globalAlpha *= s.impact; diamond(g, 40, 0, 4, palette.gold, false);
                line(g, 36, -10, 39, -13, palette.ivory, .9); line(g, 37, 10, 40, 13, palette.ivory, .9); g.restore();
            }
        },
    });
    runtime.defineWeapon('stormGrimoire', { heldRenderer: 'vintageStormBook18', grip: 'book',
        desc: 'Seven mana writes a five-target chain in conductive blue ink. Lightning weakens by 18% each jump; illuminated seals reveal the exact path. Shock and brief stuns remain native.' });

    // Mirror Lance: the native slash owns reach, hit ids, damage and reflection. Only its presentation changes.
    runtime.defineSlashMechanic('mirrorLance', {
        update: function (slash, step, baseUpdate) {
            if (!slash.friendly || !slash.deflect || runtimeSettings.graphicsParticles === 'off')
                return baseUpdate.call(slash, step);
            var possible = [];
            for (var i = 0; i < bullets.length; i++) {
                var b = bullets[i]; if (b.dead || b.friendly) continue;
                if (Math.hypot(b.x - slash.x, b.y - slash.y) < slash.radius &&
                    Math.abs(angleDiff(Math.atan2(b.y - slash.y, b.x - slash.x), slash.angle)) < slash.arc / 2) possible.push(b);
            }
            var result = baseUpdate.call(slash, step);
            for (var j = 0; j < possible.length; j++) if (possible[j].friendly && !possible[j].dead) {
                effect({ type: 'vintageMirrorHit18', x: possible[j].x, y: possible[j].y, angle: Math.atan2(possible[j].vy, possible[j].vx),
                    reflected18: true, durationMs: 360, maxRadius: 48 });
                if (runtime.weaponAudio) runtime.weaponAudio.action('mirrorLance', 'crystalShatter', .28);
            }
            return result;
        },
        draw: function (slash) {
            var u = clamp(1 - slash.life / slash.maxLife, 0, 1), q = Math.sin(Math.PI * u), r = slash.radius;
            ctx.save(); ctx.translate(slash.x, slash.y); ctx.rotate(slash.angle); ctx.globalAlpha *= Math.max(.16, q);
            ctx.lineCap = 'round'; glow(ctx, palette.cyan, 3);
            ctx.fillStyle = 'rgba(112,237,237,.16)'; ctx.beginPath(); ctx.moveTo(18, 0);
            ctx.lineTo(r * .78, -8 * q); ctx.lineTo(r + 3, 0); ctx.lineTo(r * .78, 8 * q); ctx.closePath(); ctx.fill();
            line(ctx, 18, 0, r, 0, '#89f2f0', 5 - 2 * u); line(ctx, 22, 0, r, 0, '#f5ffff', 1.1);
            if (runtimeSettings.graphicsParticles !== 'off') {
                for (var side = -1; side <= 1; side += 2) {
                    ctx.strokeStyle = side < 0 ? '#99ecff' : '#c8b5ff'; ctx.lineWidth = 1.2;
                    ctx.beginPath(); ctx.moveTo(29, side * 6);
                    ctx.bezierCurveTo(r * .32, side * (13 + q * 7), r * .73, side * (10 + q * 5), r - 8, 0); ctx.stroke();
                    ctx.globalAlpha *= .72; line(ctx, r * .55, side * (8 + q * 3), r * .84, side * (3 + q * 2), palette.gold, .7); ctx.globalAlpha /= .72;
                }
                for (var i = 0; i < 3; i++) {
                    var x = 52 + i * (r - 64) / 3; diamond(ctx, x, 0, 3 + q * 2, i === 1 ? palette.ivory : palette.cyan, false);
                }
            }
            finish(ctx);
            return true;
        }
    });
    runtime.onEnemyDamaged('mirrorLanceHit19', function (e, appliedAmount, beforeHp, opts) {
        if (opts && opts.sourceId === 'mirrorLance' && opts.direct && e && e.hp < beforeHp)
            effect({ type: 'vintageMirrorHit18', x: e.x, y: e.y, angle: opts.angle || 0,
                critical18: !!opts.crit, durationMs: 280, maxRadius: 45 });
    });
    runtime.defineEffectModel('vintageMirrorHit18', {
        update: age,
        draw: function (e, g) {
            if (runtimeSettings.graphicsParticles === 'off') return;
            var u = e.ageMs / e.durationMs, n = e.reflected18 ? 5 : e.critical18 ? 5 : 3;
            g.save(); g.translate(e.x, e.y); g.rotate(e.angle); g.lineCap = 'round'; glow(g, palette.cyan, 3);
            for (var i = 0; i < n; i++) {
                var a = (i - (n - 1) * .5) * .72, r = 7 + u * (e.reflected18 ? 24 : 16);
                g.save(); g.translate(Math.cos(a) * r, Math.sin(a) * r); g.rotate(a);
                g.fillStyle = i % 2 ? '#b9ccff' : '#9ff3f2'; g.beginPath(); g.moveTo(-5, -1); g.lineTo(5 * (1 - u), 0); g.lineTo(-3, 3); g.closePath(); g.fill();
                line(g, -4, 0, 1, 0, palette.ivory, .7); g.restore();
            }
            g.shadowBlur = 0; flourishes(g, 13 + u * 10, .3 + u * .7, .75);
            if (e.reflected18) { line(g, -14, -6, -4, 0, palette.gold, 1); line(g, -14, 6, -4, 0, palette.gold, 1); }
            finish(g);
        },
    });
    runtime.defineHeldWeaponRenderer('vintageMirrorLance18', {
        bounds: { minX: 4, minY: -8, maxX: 58, maxY: 8 },
        draw: function (w, g, s) {
            g.shadowBlur = 0;
            g.fillStyle = '#3c5660'; g.fillRect(4, -3, 25, 6);
            line(g, 7, -1.5, 20, -1.5, '#718a93', 1); line(g, 10, -3, 10, 3, '#aabfc3', .7); line(g, 15, -3, 15, 3, '#aabfc3', .7);
            g.fillStyle = '#81ecec'; g.strokeStyle = '#376674'; g.lineWidth = 1;
            g.beginPath(); g.moveTo(24, -7); g.lineTo(49, -3); g.lineTo(58, 0); g.lineTo(49, 3); g.lineTo(24, 7); g.lineTo(30, 0); g.closePath(); g.fill(); g.stroke();
            g.fillStyle = '#edffff'; g.beginPath(); g.moveTo(33, -2); g.lineTo(54, 0); g.lineTo(33, 2); g.closePath(); g.fill();
            line(g, 29, -4, 45, -2.5, '#c9d5ff', .8); line(g, 29, 4, 45, 2.5, '#56c8d9', .8);
            g.fillStyle = '#596f78'; g.fillRect(21, -8, 4, 16); line(g, 22, -6, 22, 6, '#d6caa5', 1);
            if (s.active && runtimeSettings.graphicsParticles !== 'off') {
                g.save(); g.globalAlpha *= s.meleeImpact; line(g, 30, -8, 49, -4, '#d8faff', 1); line(g, 30, 8, 49, 4, '#a9baff', 1); g.restore();
            }
        },
    });
    runtime.defineWeapon('mirrorLance', { heldRenderer: 'vintageMirrorLance18', grip: 'twoHand',
        desc: 'A long cyan thrust pierces a narrow line and returns incoming shots. Mirrored ribbons trace its real reach; ivory facets mark actual hits and reflections.' });

    // Constellation: readable drawing hands, connected mark progression and a single native third-star collapse.
    function pull(s) { return clamp(Number(s.chargePull) || 0, 0, 1); }
    function nock(s) { return 23 - pull(s) * 11; }
    function snap(s) { return s.active ? Math.max(0, 1 - s.progress * 3) : 0; }
    var nativeState = weaponDrawState;
    weaponDrawState = function (w, p, displayOnly, floating) {
        var owner = p || player;
        var s = nativeState.apply(this, arguments);
        if (w && w.id === 'constellationBow' && floating && owner && owner.floatingSlots) {
            for (var i = 0; i < owner.floatingSlots.length; i++) {
                var slot = owner.floatingSlots[i]; if (!slot || slot.id !== w.id) continue;
                s.chargePull = slot.phase === 'windup' ? 1 - clamp(slot.timer / Math.max(1, slot.windup), 0, 1) : 0;
                s.active = false; s.vintageFloat18 = { phase: slot.phase, recoil: slot.recoil || 0 }; break;
            }
        }
        return s;
    };
    runtime.defineWeaponGrip('vintageConstellation18', { radius: 3.6, hands: [
        { x: 37, y: 1, radius: 3.8, fingers: 2, layer: 'back' },
        { x: 23, y: 2, fingers: 2, position: function (s) { return { x: nock(s) - snap(s) * 2, y: 2, open: !pull(s) && snap(s) > .08 }; } },
    ] });
    runtime.defineHandPose('vintageConstellation18', { duration: 16, trails: false, sweep: false,
        apply: function (g, w, s) { if (s.displayOnly) return; g.translate(-snap(s) * 2.5, 0); g.rotate(-snap(s) * .025); } });
    runtime.defineHeldWeaponRenderer('vintageConstellation18', {
        bounds: { minX: 8, minY: -21, maxX: 45, maxY: 21 },
        draw: function (w, g, s) {
            var q = pull(s), nx = nock(s), shift = q * 1.4;
            g.shadowBlur = 0; g.lineCap = 'round';
            g.strokeStyle = '#23345c'; g.lineWidth = 5; g.beginPath(); g.arc(20 - shift, 0, 18, -1.12, 1.12); g.stroke();
            g.strokeStyle = '#4564a1'; g.lineWidth = 3; g.stroke();
            g.strokeStyle = '#6c8cff'; g.lineWidth = 1.6; g.beginPath(); g.arc(20 - shift, 0, 23, -1.08, 1.08); g.stroke();
            line(g, 37, -3, 37, 3, '#223355', 4); line(g, 37, -2, 37, 2, '#d6c9a4', 1);
            g.strokeStyle = q > .9 ? '#fff2d2' : '#dbe4ff'; g.lineWidth = 1.1;
            g.beginPath(); g.moveTo(27 - shift, -16); g.lineTo(nx, 0); g.lineTo(27 - shift, 16); g.stroke();
            var pts = [];
            for (var i = 0; i < 4; i++) {
                var a = -1 + i * .66, x = 20 - shift + Math.cos(a) * 21, y = Math.sin(a) * 21; pts.push({ x: x, y: y });
                if (i) line(g, pts[i - 1].x, pts[i - 1].y, x, y, '#a6bbff', .75);
                star(g, x, y, 2.1 + q * .7, i === 1 ? '#fff2d2' : '#f3f6ff');
            }
            if (q > 0 || !s.active && !s.vintageFloat18 || s.displayOnly && !s.floating || s.vintageFloat18 && s.vintageFloat18.phase === 'windup') {
                line(g, nx, 0, nx + 23, 0, '#7898de', 1.8); line(g, nx, 0, nx + 23, 0, '#eff5ff', .7);
                diamond(g, nx + 25, 0, 4, q > .9 ? '#fff0b5' : '#dbe4ff', true);
                line(g, nx + 4, 0, nx - 1, -3, '#91acff', 1); line(g, nx + 4, 0, nx - 1, 3, '#91acff', 1);
            }
            if (q > .15 && runtimeSettings.graphicsParticles !== 'off') {
                g.save(); g.globalAlpha *= q * .75;
                g.strokeStyle = '#e1bf7d'; g.lineWidth = .65; g.beginPath(); g.arc(32, 0, 24, -1.1, -1.1 + q * 2.2); g.stroke();
                star(g, 36 + q * 5, 0, 2 + q * 2, '#fff2d2'); g.restore();
            }
        },
    });
    runtime.defineWeapon('constellationBow', { heldRenderer: 'vintageConstellation18', grip: 'vintageConstellation18', pose: 'vintageConstellation18',
        desc: 'Draw a star-strung bow. Arrows plant a visible three-point constellation in prey; the third star collapses with the original shock burst. Full draws still pierce two extra enemies.' });
    var nativeStar = runtime.content.weaponHandlers.starBow, nativeStarConfigure = nativeStar.configureProjectile;
    runtime.defineWeaponHandler('starBow', { configureProjectile: function (p, w, o, c) {
        nativeStarConfigure.apply(this, arguments); if (w.id === 'constellationBow') o.vintageStarPower18 = c.power || 1;
    } });
    runtime.defineProjectileRenderer('constellationBow', { draw: function (b, g) {
        g.shadowBlur = 0; g.lineCap = 'round';
        if (runtimeSettings.graphicsParticles !== 'off') {
            g.save(); g.globalAlpha *= .5; line(g, -5, 0, -25, 0, '#7d9cff', 1.5);
            line(g, -12, -3, -20, -3, '#d5b776', .65); line(g, -16, 3, -29, 3, '#bbabed', .65); g.restore();
        }
        line(g, -10, 0, 7, 0, '#6c8cff', 2); line(g, -9, 0, 8, 0, '#e7f2ff', .7);
        diamond(g, 9, 0, 5, b.crit ? '#fff1b5' : '#f2f7ff', true);
        line(g, -6, 0, -11, -3, '#a7bcff', 1); line(g, -6, 0, -11, 3, '#a7bcff', 1);
        if ((runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off')) { glow(g, '#8faaff', 3); star(g, 2, 0, 3, '#fff6de'); g.shadowBlur = 0; }
    } });
    var nativeArrow = runtime.content.projectileModels.arrow, nativeArrowHit = nativeArrow.onHit;
    runtime.defineProjectileModel('arrow', Object.assign({}, nativeArrow, { onHit: function (b, e) {
        var result = nativeArrowHit ? nativeArrowHit.apply(this, arguments) : undefined;
        if (result !== false && b.sourceId === 'constellationBow' && b.starMark && !e.dead) {
            var count = Math.min(3, (e.stars || 0) + 1);
            effect({ type: 'vintageConstellationHit18', x: e.x, y: e.y, follow18: e, count18: count,
                angle: Math.atan2(b.vy, b.vx), durationMs: count === 3 ? 560 : 230, maxRadius: count === 3 ? 100 : 35 });
            if (count === 3 && runtime.weaponAudio) runtime.weaponAudio.action('constellationBow', 'bellEcho', .26);
        }
        return result;
    } }));
    runtime.onEnemyDraw('constellationStars', function (enemy) {
        if (enemy.dead || enemy.hidden || !(enemy.stars > 0) || runtimeSettings.graphicsParticles === 'off') return;
        var count = Math.min(2, enemy.stars), r = enemy.radius + 8, tick = gameTimeMs / 1000;
        ctx.save(); ctx.translate(enemy.x, enemy.y); ctx.rotate(-.35 + Math.sin(tick * 1.5 + enemy.id) * .04);
        ctx.globalAlpha *= clamp((enemy.starTime || 0) / 35, 0, .9); ctx.shadowBlur = 0;
        var pts = [];
        for (var i = 0; i < 3; i++) { var a = -Math.PI / 2 + i * TAU / 3; pts.push({ x: Math.cos(a) * r, y: Math.sin(a) * r }); }
        ctx.strokeStyle = '#6689d6'; ctx.lineWidth = .65; ctx.setLineDash([2, 4]);
        ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y); ctx.lineTo(pts[1].x, pts[1].y); ctx.lineTo(pts[2].x, pts[2].y); ctx.closePath(); ctx.stroke(); ctx.setLineDash([]);
        for (var j = 0; j < count; j++) {
            if (j) line(ctx, pts[j - 1].x, pts[j - 1].y, pts[j].x, pts[j].y, '#d9c797', 1.1);
            star(ctx, pts[j].x, pts[j].y, 4 + Math.sin(tick * 3 + j) * .35, j ? '#dbe4ff' : '#fff2d2');
        }
        ctx.restore();
    });
    runtime.defineEffectModel('vintageConstellationHit18', {
        update: age,
        draw: function (e, g) {
            if (runtimeSettings.graphicsParticles === 'off') return;
            var u = e.ageMs / e.durationMs, collapse = e.count18 === 3, r = collapse ? 15 + Math.min(1, u * 3) * 50 : 6 + u * 13;
            g.save(); g.translate(e.x, e.y); g.rotate(-Math.PI / 2 + u * (collapse ? .16 : .4));
            glow(g, '#98b3ff', collapse ? 4 : 2);
            var pts = [];
            for (var i = 0; i < 3; i++) { var a = i * TAU / 3; pts.push({ x: Math.cos(a) * r, y: Math.sin(a) * r }); }
            if (collapse) {
                g.strokeStyle = '#b7caff'; g.lineWidth = 1.1; g.beginPath(); g.moveTo(pts[0].x, pts[0].y); g.lineTo(pts[1].x, pts[1].y); g.lineTo(pts[2].x, pts[2].y); g.closePath(); g.stroke();
                g.strokeStyle = palette.gold; g.lineWidth = .6; g.beginPath(); g.arc(0, 0, r * .65, .2, TAU - .2); g.stroke();
                for (var j = 0; j < 3; j++) star(g, pts[j].x, pts[j].y, 6 * (1 - u) + 1, j === 1 ? palette.ivory : '#dfe9ff');
                if (quality() > 1) for (var k = 0; k < 6; k++) {
                    var a2 = k * TAU / 6 + .3, rr = 16 + u * 64;
                    diamond(g, Math.cos(a2) * rr, Math.sin(a2) * rr, 3.5 * (1 - u), k % 2 ? '#c5b2ff' : palette.ivory, true);
                }
                star(g, 0, 0, Math.max(0, 19 * (1 - u * 2)), '#fff3d6');
            } else {
                star(g, 0, 0, 8 * (1 - u) + 2, '#eef5ff');
                g.strokeStyle = '#b4c7ff'; g.lineWidth = .9; g.beginPath(); g.arc(0, 0, r, -.5, 1.5); g.stroke();
                diamond(g, -r, -4, 2.5 * (1 - u), palette.gold, true);
            }
            finish(g);
        },
    });
    var nativeFlash = addWeaponFlash;
    addWeaponFlash = function (w, x, y, a) {
        if (!w || IDS.indexOf(w.id) < 0) return nativeFlash.apply(this, arguments);
        if (w.id === 'stormGrimoire' && runtime.weaponAudio) runtime.weaponAudio.action(w.id, 'draw', .24);
        return effect({ type: 'vintageRelease18', x: x, y: y, angle: a, sourceId: w.id, durationMs: 200, maxRadius: 45 });
    };
    runtime.defineEffectModel('vintageRelease18', { update: age, draw: function (e, g) {
        if (runtimeSettings.graphicsParticles === 'off') return;
        var u = e.ageMs / e.durationMs;
        g.save(); g.translate(e.x, e.y); g.rotate(e.angle); g.shadowBlur = 0;
        if (e.sourceId === 'constellationBow') {
            g.strokeStyle = '#d5c18a'; g.lineWidth = .8; g.beginPath(); g.ellipse(0, 0, 4 + u * 7, 10 + u * 9, 0, -.9, .9); g.stroke();
            line(g, -7, -5, -11 - u * 13, -7, '#a9bcff', 1); line(g, -7, 5, -11 - u * 13, 7, '#c3b2ed', 1); star(g, 0, 0, 5 * (1 - u), palette.ivory);
        } else if (e.sourceId === 'stormGrimoire') {
            flourishes(g, 10 + u * 10, .2 + u * .3, .75); diamond(g, 0, 0, 7 * (1 - u), palette.ink, false);
        } else {
            diamond(g, 0, 0, 6 * (1 - u), palette.ivory, true); line(g, -11, -4, 7 + u * 15, -2, palette.cyan, .8);
        }
        finish(g);
    } });

    runtime.vintageReworks18 = {
        ids: IDS.slice(), effectsCap: FX_LIMIT, palette: Object.assign({}, palette),
        snapshot: function () { return { weapons: IDS.map(function (id) { var w = WEAPON_DEFS[id]; return { id: id, damage: w.damage, mana: w.mana || 0, rate: w.rate, handler: w.handler, reach: w.reach, charge: w.charge, rarity: w.rarity }; }),
            effects: effects.filter(function (e) { return e.vintageRework18 && e.life > 0; }).map(function (e) { return { type: e.type, ageMs: e.ageMs, durationMs: e.durationMs, count: e.count18 || 0, points: e.points18 && e.points18.length }; }),
            sounds: IDS.map(function (id) { return runtime.weaponAudio && runtime.weaponAudio.profile(id); }) }; }
    };
})();
});

