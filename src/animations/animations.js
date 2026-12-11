/* Weapon animations and combat/mastery feedback */

/* === src/animations/weapon-animation.js === */
/* animations/weapon-animation.js — data, mechanics, and static art belong to this content family. */
'use strict';



function attackEase(t) {
        t = clamp(t, 0, 1);
        return t * t * (3 - 2 * t);
    }

function attackEaseOut(t) {
        t = clamp(t, 0, 1);
        return 1 - Math.pow(1 - t, 3);
    }

function meleeSwingAngle(progress, side) {
        var p = clamp(progress, 0, 1),
            a;
        if (p < 0.12) a = -0.35 - 0.55 * attackEase(p / 0.12);
        else if (p < 0.48) a = -0.9 + 2.32 * attackEaseOut((p - 0.12) / 0.36);
        else if (p < 0.66) a = 1.42 + 0.1 * Math.sin(((p - 0.48) / 0.18) * Math.PI);
        else a = 1.42 * (1 - attackEase((p - 0.66) / 0.34));
        return side * a;
    }

function meleeThrustOffset(progress) {
        var p = clamp(progress, 0, 1);
        if (p < 0.12) return -4 * attackEase(p / 0.12);
        if (p < 0.43) return -4 + 35 * attackEaseOut((p - 0.12) / 0.31);
        if (p < 0.62) return 31 - 7 * attackEase((p - 0.43) / 0.19);
        return 24 * (1 - attackEase((p - 0.62) / 0.38));
    }

function meleeVisualImpact(progress) {
        var p = clamp(progress, 0, 1);
        if (p < 0.12) return 0.15 * attackEase(p / 0.12);
        if (p < 0.5) return 0.15 + 0.85 * attackEaseOut((p - 0.12) / 0.38);
        return 1 - attackEase((p - 0.5) / 0.5);
    }

function weaponDrawState(w, p, displayOnly, floating) {
        var sub = (!displayOnly && p && typeof gameActive !== "undefined" && gameActive && !gamePaused && !inventoryOpen && !shopMode && typeof timeRemainder18 === "number" && typeof TIME_STEP18 === "number" && TIME_STEP18 > 0)
            ? clamp(timeRemainder18 / TIME_STEP18, 0, 0.999)
            : 0;
        var active = !!(p && p.attackAnim > 0),
            remAnim = active ? Math.max(0, p.attackAnim - sub) : 0,
            progress = active ? clamp(1 - remAnim / Math.max(1, p.attackAnimMax), 0, 1) : 0;
        return {
            player: p || null,
            firearm: firearmDrawState(w, p, displayOnly, floating),
            active: active,
            progress: progress,
            impact: Math.sin(progress * Math.PI),
            chargePull: p && w.charge ? clamp(p.charge / w.charge, 0, 1) : 0,
            side: p ? p.attackSide || 1 : 1,
            tick: visualTick,
            displayOnly: !!displayOnly,
            floating: !!floating,
            isThrust: w.handler === 'pike' || w.handler === 'lance' || w.handler === 'pick',
            meleeImpact: active ? meleeVisualImpact(progress) : 0,
            released: active && progress >= (Number(w.releasePoint) || 0.34),
        };
    }

function applyWeaponPose(g, w, state) {
        var pose = runtime.weapons.pose(w);
        if (pose && typeof pose.apply === 'function') pose.apply(g, w, state);
    }

function drawWeaponHands(w, state, layer) {
        if (state.displayOnly || state.floating) return;
        var grip = runtime.weapons.grip(w),
            positions = runtime.weapons.handPositions(w, state);
        for (var hi = 0; hi < positions.length; hi++) {
            var hand = positions[hi];
            if (hand.hidden || (hand.layer || 'front') !== layer) continue;
            var radius = Number(hand.radius) || Number(grip.radius) || 3.8;
            ctx.save();
            ctx.shadowBlur = 0;
            ctx.translate(hand.x, hand.y);
            ctx.rotate(Number(hand.angle) || 0);
            ctx.fillStyle = hand.color || grip.color || (state.player && state.player.color) || '#e74c3c';
            ctx.strokeStyle = hand.outline || grip.outline || '#241016';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.ellipse(0, 0, radius, radius * 0.87, 0, 0, TAU);
            ctx.fill();
            ctx.stroke();
            var fingers = Math.max(0, Math.min(4, hand.fingers === undefined ? 2 : hand.fingers));
            for (var fi = 0; fi < fingers; fi++) {
                var fy = (fi - (fingers - 1) / 2) * 1.9;
                if (hand.open) {
                    ctx.lineCap = 'round';
                    ctx.strokeStyle = ctx.fillStyle;
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.moveTo(radius * 0.35, fy);
                    ctx.lineTo(radius + 3.5, fy * 1.5);
                    ctx.stroke();
                } else {
                    ctx.strokeStyle = 'rgba(65,12,23,.55)';
                    ctx.lineWidth = 0.75;
                    ctx.beginPath();
                    ctx.moveTo(radius * 0.08, fy);
                    ctx.lineTo(radius * 0.65, fy);
                    ctx.stroke();
                }
            }
            ctx.strokeStyle = 'rgba(255,205,170,.6)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(-0.5, -0.3, radius * 0.65, 3.4, 4.9);
            ctx.stroke();
            ctx.restore();
        }
    }

function sisuReloadStage(w, progress) {
        if (w.firearm.kind === 'bolt') return progress < 0.23 ? 'open' : progress < 0.77 ? 'clip' : 'close';
        if (w.firearm.kind === 'belt') return progress < 0.27 ? 'open' : progress < 0.73 ? 'feed' : 'close';
        return progress < 0.30 ? 'remove' : progress < 0.72 ? 'insert' : 'chamber';
    }

function sisuBoltStage(progress) {
        return progress < 0.18 ? 'lift' : progress < 0.47 ? 'pull' : progress < 0.78 ? 'push' : 'lock';
    }

DKBoot.add(28, "slash", function () {
Slash.prototype.draw = function () {
        var slashMechanic = runtime.content.slashMechanics[this.sourceId];
        if (slashMechanic && typeof slashMechanic.draw === 'function' && slashMechanic.draw(this, ctx) !== false)
            return;
        var subSlash = (typeof gameActive !== "undefined" && gameActive && !gamePaused && !inventoryOpen && !shopMode && typeof timeRemainder18 === "number" && typeof TIME_STEP18 === "number" && TIME_STEP18 > 0)
            ? clamp(timeRemainder18 / TIME_STEP18, 0, 0.999)
            : 0;
        var t = clamp((this.life - subSlash) / Math.max(1, this.maxLife), 0, 1);
        ctx.save();
        ctx.globalAlpha = Math.sin(t * Math.PI);
        ctx.strokeStyle = this.color;
        ctx.lineCap = 'round';
        if (this.sourceId === 'chainFlail') {
            ctx.lineWidth = 3;
            for (var f = 0; f < 11; f++) {
                var fa = this.angle - this.arc / 2 + (this.arc * f) / 10;
                var fr = this.radius * (0.72 + (0.22 * f) / 10);
                ctx.beginPath();
                ctx.arc(this.x + Math.cos(fa) * fr, this.y + Math.sin(fa) * fr, f === 10 ? 8 : 3, 0, TAU);
                ctx.stroke();
            }
        } else if (this.sourceId === 'frostbrand') {
            ctx.lineWidth = 9;
            ctx.beginPath();
            ctx.arc(
                this.x,
                this.y,
                this.radius * (1 - t * 0.1),
                this.angle - this.arc / 2,
                this.angle + this.arc / 2,
            );
            ctx.stroke();
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 2;
            ctx.stroke();
            for (var ice = 0; ice < 5; ice++) {
                var ia = this.angle - this.arc / 2 + (this.arc * ice) / 4;
                ctx.beginPath();
                ctx.moveTo(
                    this.x + Math.cos(ia) * this.radius * 0.72,
                    this.y + Math.sin(ia) * this.radius * 0.72,
                );
                ctx.lineTo(this.x + Math.cos(ia) * this.radius, this.y + Math.sin(ia) * this.radius);
                ctx.stroke();
            }
        } else if (this.sourceId === 'bloodMoonKatana') {
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.arc(
                this.x,
                this.y,
                this.radius * (1 - t * 0.08),
                this.angle - this.arc / 2,
                this.angle + this.arc / 2,
            );
            ctx.stroke();
            ctx.globalAlpha *= 0.45;
            ctx.lineWidth = 11;
            ctx.beginPath();
            ctx.arc(
                this.x,
                this.y,
                this.radius * 0.83,
                this.angle - this.arc / 2 - 0.1,
                this.angle + this.arc / 2 - 0.1,
            );
            ctx.stroke();
        } else if (this.sourceId === 'crowncrusher') {
            ctx.lineWidth = 8;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius * (1 - t * 0.15), 0, TAU);
            ctx.stroke();
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 2;
            for (var c = 0; c < 12; c++) {
                var ca = (c * TAU) / 12;
                ctx.beginPath();
                ctx.moveTo(
                    this.x + Math.cos(ca) * this.radius * 0.72,
                    this.y + Math.sin(ca) * this.radius * 0.72,
                );
                ctx.lineTo(this.x + Math.cos(ca) * this.radius, this.y + Math.sin(ca) * this.radius);
                ctx.stroke();
            }
        } else if (this.sourceId === 'minersPick') {
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, this.angle - 0.38, this.angle + 0.38);
            ctx.stroke();
            ctx.strokeStyle = '#f1c40f';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(
                this.x + Math.cos(this.angle) * this.radius * 0.45,
                this.y + Math.sin(this.angle) * this.radius * 0.45,
            );
            ctx.lineTo(
                this.x + Math.cos(this.angle) * this.radius * 1.08,
                this.y + Math.sin(this.angle) * this.radius * 1.08,
            );
            ctx.stroke();
        } else if (this.sourceId === 'moonhook') {
            ctx.lineWidth = 3;
            ctx.setLineDash([5, 5]);
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, this.angle - this.arc / 2, this.angle + this.arc / 2);
            ctx.stroke();
            ctx.setLineDash([]);
            var mhx = this.x + Math.cos(this.angle) * this.radius,
                mhy = this.y + Math.sin(this.angle) * this.radius;
            ctx.lineWidth = 7;
            ctx.beginPath();
            ctx.arc(mhx, mhy, 14, this.angle + 0.4, this.angle + Math.PI * 1.6);
            ctx.stroke();
        } else if (this.sourceId === 'mirrorLance') {
            ctx.lineWidth = 10;
            ctx.globalAlpha *= 0.35;
            ctx.beginPath();
            ctx.moveTo(this.x + Math.cos(this.angle) * 18, this.y + Math.sin(this.angle) * 18);
            ctx.lineTo(
                this.x + Math.cos(this.angle) * this.radius,
                this.y + Math.sin(this.angle) * this.radius,
            );
            ctx.stroke();
            ctx.globalAlpha = Math.sin(t * Math.PI);
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 2;
            ctx.stroke();
        } else if (this.sourceId === 'cathedralOrgan') {
            ctx.lineWidth = 7;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, this.angle - this.arc / 2, this.angle + this.arc / 2);
            ctx.stroke();
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 1;
            for (var co = 0; co < 5; co++) {
                var coa = this.angle - this.arc / 2 + (this.arc * co) / 4;
                ctx.beginPath();
                ctx.moveTo(
                    this.x + Math.cos(coa) * (this.radius - 11),
                    this.y + Math.sin(coa) * (this.radius - 11),
                );
                ctx.lineTo(
                    this.x + Math.cos(coa) * (this.radius + 5),
                    this.y + Math.sin(coa) * (this.radius + 5),
                );
                ctx.stroke();
            }
        } else {
            ctx.lineWidth = 7;
            ctx.beginPath();
            ctx.arc(
                this.x,
                this.y,
                this.radius * (1 - t * 0.12),
                this.angle - this.arc / 2,
                this.angle + this.arc / 2,
            );
            ctx.stroke();
            ctx.strokeStyle = 'rgba(255,255,255,.7)';
            ctx.lineWidth = 2;
            ctx.stroke();
        }
        ctx.restore();
        if (
            this.arc < 3.8 &&
            WEAPON_DEFS[this.sourceId] &&
            WEAPON_DEFS[this.sourceId].category === 'MELEE' &&
            ['chainFlail', 'lance', 'pike', 'pick'].indexOf(WEAPON_DEFS[this.sourceId].handler) < 0
        )
            drawBladeCrescent(this);
    };
});

DKBoot.add(34, "attack-animation", function () {
Player.prototype.beginAttackAnimation = function (w, power) {
        var pose = runtime.weapons.pose(w),
            duration = Number(w.attackDuration) || (pose && Number(pose.duration)) || 10;
        if (!Number(w.attackDuration) && !(w.pose && pose && Number(pose.duration))) {
            if (w.handler === 'crown') duration = 30;
            else if (w.handler === 'pike' || w.handler === 'lance' || w.handler === 'pick') duration = 20;
            else if (w.handler === 'rail') duration = 24;
            if (w.handler === 'minigun') duration = 7;
        }
        duration = clamp(duration, 4, 120);
        this.attackAnim = duration;
        this.attackAnimMax = duration;
        this.attackAnimKind = w.category.toLowerCase();
        this.attackPower = power || 1;
        this.attackSide *= -1;

        if (w.category === 'WHIP') {
            this.attackAnim = 23;
            this.attackAnimMax = 23;
        } else if (w.category === 'SUMMON') {
            this.attackAnim = 20;
            this.attackAnimMax = 20;
        }
        var hooks = runtime.content.playerAttackAnimations;
        if (hooks) for (var i = 0; i < hooks.length; i++) hooks[i].call(this, this, w, power);
    };
});

DKBoot.add(43, "weapon-pose", function () {
runtime.defineWeaponGrip('none', { hands: [] });

runtime.defineWeaponGrip('oneHand', { hands: [{ x: 11, y: 0, radius: 3.8, fingers: 2 }] });

runtime.defineWeaponGrip('twoHand', {
        hands: [
            { x: 10, y: 1, radius: 3.8, fingers: 2 },
            { x: 22, y: -1, radius: 3.6, fingers: 2, layer: 'back' },
        ],
    });

runtime.defineWeaponGrip('gun', {
        hands: [
            { x: 12, y: 8, angle: 1.1, radius: 3.8, fingers: 2 },
            { x: 25, y: 4, angle: -0.25, radius: 3.5, fingers: 2, layer: 'back' },
        ],
    });

runtime.defineWeaponGrip('pistol', { hands: [{ x: 13, y: 10, angle: 1.35, radius: 3.8, fingers: 2 }] });

runtime.defineWeaponGrip('bow', {
        hands: [
            { x: 35, y: 1, radius: 3.8, fingers: 2 },
            {
                x: 21,
                y: 2,
                radius: 3.6,
                fingers: 2,
                position: function (s) {
                    return {
                        x: 21 - (s.active ? s.impact * 9 : s.chargePull * 7),
                        open: s.active && s.progress > 0.38,
                    };
                },
            },
        ],
    });

runtime.defineWeaponGrip('book', {
        hands: [
            { x: 12, y: 10, radius: 3.6, angle: 0.5, fingers: 2 },
            { x: 31, y: 12, radius: 3.6, angle: -0.4, fingers: 2 },
        ],
    });

runtime.defineWeaponGrip('thrown', {
        hands: [
            {
                x: 14,
                y: 1,
                radius: 3.8,
                fingers: 3,
                position: function (s) {
                    return { open: !!s.released, angle: s.released ? -0.22 : 0 };
                },
            },
        ],
    });

['default', 'MELEE'].forEach(function (id) {
        runtime.defineWeaponGrip(id, runtime.content.weaponGrips.twoHand);
    });

['MAGIC', 'SUMMON', 'WHIP'].forEach(function (id) {
        runtime.defineWeaponGrip(id, runtime.content.weaponGrips.oneHand);
    });

runtime.defineWeaponGrip('GUN', runtime.content.weaponGrips.gun);

runtime.defineWeaponGrip('ARCHER', runtime.content.weaponGrips.bow);

runtime.defineWeaponGrip('THROWN', runtime.content.weaponGrips.thrown);

['rustPistol', 'ricochetRevolver'].forEach(function (id) {
        runtime.defineWeaponGrip(id, runtime.content.weaponGrips.pistol);
    });

['pollenCodex', 'stormGrimoire', 'rrharil'].forEach(function (id) {
        runtime.defineWeaponGrip(id, runtime.content.weaponGrips.book);
    });

['reedCrossbow', 'falconRepeater', 'mothwingBow'].forEach(function (id) {
        runtime.defineWeaponGrip(id, runtime.content.weaponGrips.gun);
    });

[
        'emberWand',
        'dewScepter',
        'sparkStaff',
        'voidLantern',
        'phoenixFan',
        'candlefork',
        'rainmaker',
        'hotSauceBottle',
        'oracleDeck',
        'chainFlail',
        'bloodMoonKatana',
        'guillotineYoyo',
    ].forEach(function (id) {
        runtime.defineWeaponGrip(id, runtime.content.weaponGrips.oneHand);
    });

runtime.defineHandPose('default', { duration: 10, apply: function () {} });

runtime.defineHandPose('MELEE', {
        duration: 22,
        trails: true,
        sweep: true,
        apply: function (g, w, s) {
            if (!s.active) return;
            if (s.isThrust) {
                g.translate(meleeThrustOffset(s.progress), 0);
                g.rotate(s.side * 0.08 * s.meleeImpact);
            } else g.rotate(meleeSwingAngle(s.progress, s.side));
            var growM = runtimeSettings.graphicsWeaponGrow === 'off' ? 0 : runtimeSettings.graphicsWeaponGrow === 'reduced' ? 0.4 : 1;
            if (growM > 0) g.scale(1 + s.meleeImpact * 0.08 * growM, 1 - s.meleeImpact * 0.045 * growM);
        },
    });

runtime.defineHandPose('GUN', {
        duration: 10,
        apply: function (g, w, s) {
            if (s.active) {
                g.translate(-s.impact * (w.handler === 'rail' ? 17 : 8), 0);
                g.rotate(s.side * s.impact * 0.055);
            }
            var a = s.ammo185;
            if (a && a.reloadRemaining > 0) {
                var u = clamp(a.reloadProgress || 0, 0, 1);
                var snap = function (v) { v = clamp(v, 0, 1); return 1 - Math.pow(1 - v, 3.2) + Math.sin(v * Math.PI) * 0.13 * (1 - v); };
                if (/flarePistol|pocketMortar|cathedralBreacher|rookCarbine/.test(w.id)) {
                    /* Break-action breech snap: sharp barrel drop -> shell seat impulse -> brisk upward wrist lock */
                    var openBreak = u < 0.24 ? snap(u / 0.24) : u < 0.74 ? 1 : 1 - snap((u - 0.74) / 0.26);
                    var seatBump = (u > 0.36 && u < 0.68) ? Math.sin(((u - 0.36) / 0.32) * Math.PI * 2) * 2.4 : 0;
                    var lockSnap = u > 0.74 ? -Math.sin(snap((u - 0.74) / 0.24) * Math.PI) * 3.2 : 0;
                    g.translate(-seatBump, lockSnap);
                    g.rotate(openBreak * 0.34 - (u > 0.76 ? Math.sin(((u - 0.76) / 0.24) * Math.PI) * 0.12 : 0));
                } else if (/coilCarbine|glassNeedler|prismRifle|phaseSmg/.test(w.id)) {
                    /* Energy / crystal cell reload: upward inspection cant -> lateral cell snap -> forward capacitor surge */
                    var cant = u < 0.26 ? -0.24 * snap(u / 0.26) : u < 0.72 ? -0.24 + 0.42 * snap((u - 0.26) / 0.46) : 0.18 * (1 - snap((u - 0.72) / 0.28));
                    var cellLock = (u > 0.48 && u < 0.72) ? -3.4 * Math.sin(((u - 0.48) / 0.24) * Math.PI) : 0;
                    var surgeX = u > 0.75 ? 3.2 * Math.sin(snap((u - 0.75) / 0.25) * Math.PI) : 0;
                    g.translate(surgeX, cellLock);
                    g.rotate(cant);
                } else {
                    /* Strip / Hopper / Mag rack: brisk eject tilt -> snappy slap-in -> top latch rack */
                    var rot = u < 0.25 ? 0.22 * snap(u / 0.25) : u < 0.68 ? 0.22 - 0.38 * snap((u - 0.25) / 0.43) : -0.16 * (1 - snap((u - 0.68) / 0.32));
                    var slapY = (u > 0.44 && u < 0.68) ? -3.0 * Math.sin(((u - 0.44) / 0.24) * Math.PI) : 0;
                    var rackX = u > 0.72 ? -3.5 * Math.sin(snap((u - 0.72) / 0.28) * Math.PI) : 0;
                    g.translate(rackX, slapY);
                    g.rotate(rot);
                }
            }
        },
    });

runtime.defineHandPose('MAGIC', {
        duration: 20,
        apply: function (g, w, s) {
            var lift = s.active ? s.impact : Math.sin(s.tick * 0.055) * 0.15;
            g.translate(0, -lift * 8);
            g.rotate(s.side * lift * 0.16);
            var growMag = runtimeSettings.graphicsWeaponGrow === 'off' ? 0 : runtimeSettings.graphicsWeaponGrow === 'reduced' ? 0.4 : 1;
            if (s.active && growMag > 0) g.scale(1 + s.impact * 0.13 * growMag, 1 + s.impact * 0.13 * growMag);
        },
    });

runtime.defineHandPose('ARCHER', {
        duration: 16,
        apply: function (g, w, s) {
            g.translate(s.active ? -s.impact * 11 : -s.chargePull * 7, 0);
            g.rotate(s.side * s.impact * 0.08);
        },
    });

runtime.defineHandPose('sauce', {
        duration: 10,
        apply: function (g, w, s) {
            if (s.active) {
                g.translate(s.impact * 13, -s.impact * 10);
                g.rotate(-0.55 * (1 - attackEase(Math.min(1, s.progress / 0.4))) + s.side * s.impact * 0.27);
            }
        },
    });

runtime.defineHandPose('THROWN', {
        duration: 24,
        apply: function (g, w, s) {
            if (!s.active) return;
            var release = clamp(Number(w.releasePoint) || 0.34, 0.12, 0.8),
                prep = clamp(s.progress / release, 0, 1),
                follow = clamp((s.progress - release) / (1 - release), 0, 1);
            s.released = s.progress >= release;
            if (!s.released) {
                var wind =
                    prep < 0.65
                        ? -0.95 * attackEase(prep / 0.65)
                        : -0.95 + 1.17 * attackEaseOut((prep - 0.65) / 0.35);
                g.rotate(wind);
                g.translate(
                    -7 * Math.sin(prep * Math.PI) + 14 * Math.pow(prep, 4),
                    -8 * Math.sin(prep * Math.PI),
                );
            } else {
                g.rotate(0.22 * (1 - follow) + 0.5 * Math.sin(follow * Math.PI));
                g.translate(
                    14 * (1 - follow) + 8 * Math.sin(follow * Math.PI),
                    -4 * Math.sin(follow * Math.PI),
                );
            }
        },
    });

runtime.defineHandPose('SUMMON', {
        duration: 28,
        apply: function (g, w, s) {
            var lift = s.active ? s.impact : Math.sin(s.tick * 0.055) * 0.13;
            g.translate(0, -lift * 8);
            g.rotate(lift * 0.1);
        },
    });

runtime.defineHandPose('WHIP', {
        duration: 27,
        trails: false,
        apply: function (g, w, s) {
            if (!s.active) return;
            var activeWhips = (s.player && s.player.whips) || [],
                current = null;
            for (var wi = activeWhips.length - 1; wi >= 0; wi--)
                if (activeWhips[wi].weaponId === w.id) {
                    current = activeWhips[wi];
                    break;
                }
            var progress = current ? clamp(current.age / current.duration, 0, 1) : s.progress,
                impact = Math.sin(progress * Math.PI),
                side = current ? current.side : s.side || 1,
                lock = current && s.player ? current.angle - s.player.angle : 0;
            g.rotate(lock + (progress - 0.5) * 1.34 * side);
            g.translate(impact * 6, -impact * 3);
        },
    });

Player.prototype.drawMythicAttackAura = function (w, progress, impact) {
        var legState19 = w && runtime.legendary184 && typeof runtime.legendary184.state === 'function' ? runtime.legendary184.state(this, w) : null;
        var legChanneling19 = !!(legState19 && legState19.channeling);
        if (!w || (w.rarity !== 'mythical' && w.rarity !== 'legendary') || (!this.attackAnim && !this.rrActive && !legChanneling19)) return;
        if (legChanneling19 && !this.attackAnim) {
            progress = legState19.progress || ((visualTick * 0.03) % 1);
            impact = 0.55 + 0.35 * Math.sin(visualTick * 0.14);
        }
        var wfxAura = runtime.weapons && typeof runtime.weapons.effectLevel === 'function' ? runtime.weapons.effectLevel(w) : 'max';
        if (wfxAura === 'minimal' || runtimeSettings.graphicsWeaponAuras === 'minimal') return;
        var growAura = runtimeSettings.graphicsWeaponGrow === 'off' ? 0.15 : runtimeSettings.graphicsWeaponGrow === 'reduced' ? 0.5 : 1;
        impact *= growAura;
        progress *= growAura;
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.35 + 0.45 * impact;
        ctx.strokeStyle = w.color;
        ctx.fillStyle = w.color;
        ctx.lineCap = 'round';
        if (w.handler === 'rail') {
            ctx.rotate(this.angle);
            for (var rs = -1; rs <= 1; rs++) {
                ctx.strokeStyle = rs === 0 ? '#fff' : w.color;
                ctx.lineWidth = rs === 0 ? 3 : 7;
                ctx.beginPath();
                ctx.moveTo(28, rs * 12);
                ctx.lineTo(90 + progress * 130, rs * 12 * (1 + progress));
                ctx.stroke();
            }
            for (var rn = 0; rn < 5; rn++) {
                ctx.strokeStyle = rn % 2 ? '#fff' : w.color;
                ctx.strokeRect(45 + rn * 24 + progress * 30, -18 - (rn % 2) * 5, 7, 36 + (rn % 2) * 10);
            }
        } else if (w.handler === 'crown') {
            ctx.rotate(progress * TAU * this.attackSide);
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.arc(0, 0, 56 + impact * 48, 0, TAU);
            ctx.stroke();
            for (var c = 0; c < 12; c++) {
                ctx.rotate(TAU / 12);
                ctx.beginPath();
                ctx.moveTo(58 + impact * 45, 0);
                ctx.lineTo(78 + impact * 62, -7);
                ctx.lineTo(75 + impact * 62, 7);
                ctx.closePath();
                ctx.stroke();
            }
        } else if (w.handler === 'choir') {
            ctx.rotate(progress * 1.8);
            for (var n = 0; n < 12; n++) {
                ctx.rotate(TAU / 12);
                var nr = 42 + impact * 50;
                ctx.fillStyle = n % 3 === 0 ? '#fff' : w.color;
                ctx.beginPath();
                ctx.arc(nr, 0, 3 + impact * 2, 0, TAU);
                ctx.fill();
                ctx.fillRect(nr + 2, -10 - impact * 5, 3, 12 + impact * 4);
                if (n % 2 === 0) {
                    ctx.strokeStyle = w.color;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(30, 0);
                    ctx.lineTo(nr - 5, 0);
                    ctx.stroke();
                }
            }
        } else if (w.handler === 'rrharil') {
            ctx.rotate(this.angle);
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.ellipse(54, 0, 34 + impact * 12, 13 + impact * 6, 0, 0, TAU);
            ctx.stroke();
            ctx.fillStyle = '#090207';
            ctx.beginPath();
            ctx.arc(54, 0, 10 + impact * 5, 0, TAU);
            ctx.fill();
            ctx.fillStyle = w.color;
            ctx.beginPath();
            ctx.arc(54 + Math.sin(visualTick * 0.05) * 4, 0, 4 + impact * 2, 0, TAU);
            ctx.fill();
        } else if (w.handler === 'eclipse') {
            ctx.rotate(this.angle);
            for (var eb = -1; eb <= 1; eb++) {
                ctx.save();
                ctx.translate(55 + impact * 35, eb * 24);
                ctx.rotate(eb * 0.18);
                ctx.fillStyle = '#080207';
                ctx.beginPath();
                ctx.arc(0, 0, 13 + impact * 13, 0, TAU);
                ctx.fill();
                ctx.strokeStyle = eb === 0 ? '#fff' : w.color;
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.arc(0, 0, 18 + impact * 18, -2.4, 2.4);
                ctx.stroke();
                ctx.restore();
            }
        } else if (w.rarity === 'legendary') {
            ctx.rotate(this.angle);
            if (runtime.legendaryArt184 && typeof runtime.legendaryArt184.drawGlowStamp === 'function' && runtimeSettings.graphicsGlow) {
                runtime.legendaryArt184.drawGlowStamp(ctx, 34, 0, 34 + impact * 16, w.color, 0.26 + impact * 0.18, w.id);
            }
            ctx.lineWidth = 2.4;
            ctx.strokeStyle = w.color;
            ctx.beginPath();
            ctx.arc(18, 0, 26 + impact * 18, -0.95, 0.95);
            ctx.stroke();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.arc(22, 0, 20 + impact * 12, -0.68, 0.68);
            ctx.stroke();
            for (var lgp = -1; lgp <= 1; lgp++) {
                var la = lgp * (0.42 + progress * 0.18);
                var r0 = 24 + Math.abs(lgp) * 4;
                var r1 = 44 + impact * 22 - Math.abs(lgp) * 6;
                ctx.strokeStyle = lgp === 0 ? '#ffffff' : w.color;
                ctx.lineWidth = lgp === 0 ? 2.2 : 1.6;
                ctx.beginPath();
                ctx.moveTo(Math.cos(la) * r0, Math.sin(la) * r0);
                ctx.lineTo(Math.cos(la) * r1, Math.sin(la) * r1);
                ctx.stroke();
            }
        }
        ctx.restore();
    };
});

DKBoot.add(148, "heritage-motion", function () {
(function(){
    var ids=Object.keys(HERITAGE185_COLORS),fates=['Ember','Frost','Storm','Void'];
    function line(g,x,y,xx,yy,color,width){g.strokeStyle=color;g.lineWidth=width||1.5;g.beginPath();g.moveTo(x,y);g.lineTo(xx,yy);g.stroke();}
    function original(w,g,s){
        g.strokeStyle='#111';g.lineWidth=2;g.lineJoin='round';g.lineCap='round';
        g.shadowBlur=0;heritageOriginal185(w,g,s);
    }
    function draw(w,g,s){
        var f=s.rework184||{},a=s.ammo185||{},u=f.reloadProgress||0,
            reload=f.reloadRemaining>0,pulse=(Math.sin((s.tick||visualTick)*.12)+1)/2;
        g.lineJoin='round';g.lineCap='round';g.strokeStyle='#111';g.lineWidth=2;g.shadowBlur=0;
        if(w.id==='ricochetRevolver'){
            // Original round teal cylinder and short, square barrel.
            g.fillStyle='#3c4b4b';g.fillRect(4,-4,23,8);
            var cy=reload?Math.sin(u*Math.PI)*10:0,spin=f.cylinderAngle||f.cylinderRotation||0;
            g.fillStyle=w.color;g.beginPath();g.arc(19,cy,8,0,TAU);g.fill();g.stroke();
            var rounds=s.displayOnly||f.ammo===undefined?6:f.ammo;
            for(var i=0;i<6;i++){var angle=i*TAU/6+spin;g.fillStyle=i<rounds?'#ffe6a0':'#163b37';g.beginPath();g.arc(19+Math.cos(angle)*4,cy+Math.sin(angle)*4,1.3,0,TAU);g.fill();}
            g.fillStyle='#163b37';g.fillRect(26,-2,14,4);g.fillStyle='#55402e';g.fillRect(10,5,7,10);
        }else if(w.id==='reedCrossbow'){
            // Keep the original wide green reed limb and slim wooden stock.
            g.fillStyle='#7d5a33';g.fillRect(5,-3,36,6);g.strokeStyle='#b6d77b';g.lineWidth=5;
            g.beginPath();g.moveTo(25,-16);g.quadraticCurveTo(43,0,25,16);g.stroke();
            var loaded=f.loaded===undefined?true:f.loaded,stringX=loaded?40-(f.tension||0)*14:40;
            line(g,27,-14,stringX,0,'#ecf0c1',1.5);line(g,stringX,0,27,14,'#ecf0c1',1.5);
            if(loaded||f.reloadStage==='seat'){
                g.fillStyle='#b98b54';g.beginPath();g.moveTo(44,0);g.lineTo(34,-3);g.lineTo(34,3);g.closePath();g.fill();
            }
        }else if(w.id==='chainFlail'){
            g.fillStyle='#6b4930';g.fillRect(5,-3,20,6);
            // The active head is drawn once in world space by its existing controller.
            if(s.displayOnly||!f.head||f.head.dead){
                var wave=Math.sin((s.tick||visualTick)*.08+3)*3;
                g.strokeStyle='#bdc3c7';g.lineWidth=2;g.beginPath();g.moveTo(24,0);
                for(var n=0;n<4;n++)g.lineTo(29+n*6,Math.sin((s.tick||visualTick)*.08+n)*3);g.stroke();
                g.fillStyle=w.color;g.strokeStyle='#111';g.beginPath();g.arc(53,wave,8,0,TAU);g.fill();g.stroke();
                for(var k=0;k<8;k++){var angle=k*TAU/8;line(g,53+Math.cos(angle)*7,wave+Math.sin(angle)*7,53+Math.cos(angle)*11,wave+Math.sin(angle)*11,'#bdc3c7',2);}
            }
        }else if(w.id==='oracleDeck'){
            // The original four solid-colored cards, without a bulky deck box.
            g.fillStyle='#38273d';g.fillRect(5,-4,20,8);
            var next=f.nextFate||'Ember';
            for(var c=0;c<4;c++){
                var front=c===3;if(front&&s.released&&!s.displayOnly)continue;
                var fate=front?next:fates[(fates.indexOf(next)+c+1)%4];
                art184Card(g,29+c*4+(front?(f.draw||0)*4:0),front?-(f.draw||0)*2:0,-.42+c*.28,fate);
            }
        }else if(w.id==='chalkBlaster'){
            // The chalk inset itself is the removable pack, rather than a new toy body.
            var drop=a.reloadRemaining>0?Math.sin((a.reloadProgress||0)*Math.PI)*13:0;
            g.fillStyle='#595753';g.beginPath();g.moveTo(4,-6);g.lineTo(31,-7);g.lineTo(40,-3);g.lineTo(40,3);g.lineTo(31,7);g.lineTo(4,6);g.closePath();g.fill();g.stroke();
            g.fillStyle='#e8e2d5';g.fillRect(14,-4+drop,20,8);
            g.strokeStyle='#bbb5a9';for(var ch=0;ch<3;ch++)line(g,17+ch*6,-4+drop,21+ch*6,4+drop,'#bbb5a9',2);
            g.fillStyle='#fff';g.beginPath();g.arc(35,0,3,0,TAU);g.fill();
        }else{
            original(w,g,s);
            if(w.id==='burstCarbine'){
                var drop=reload?Math.sin(u*Math.PI)*12:0;
                // Compact magazine follows the support hand; the old stock remains intact.
                g.fillStyle='#33413b';g.strokeStyle='#111';g.lineWidth=1.3;g.fillRect(21,5+drop,6,9);g.strokeRect(21,5+drop,6,9);
                if(reload)line(g,23,7+drop,25,7+drop,'#82c39a',1);
            }else if(w.id==='scrapNailer'){
                var drop=a.reloadRemaining>0?Math.sin((a.reloadProgress||0)*Math.PI)*13:0;
                g.fillStyle='#777168';g.fillRect(21,7+drop,10,5);g.strokeStyle='#d9d5cc';g.lineWidth=1;
                for(var n=0;n<4;n++)line(g,22+n*2.3,8+drop,22+n*2.3,12+drop,'#d9d5cc',1);
            }else if(w.id==='hiveLauncher'&&(f.hatch||0)>.08){
                // A small opening lip follows the organic firing pulse.
                line(g,40,-7,44,-7-(f.hatch||0)*3,'#f6b93b',2);
            }
        }
    }
    var bounds={chainFlail:[5,-14,64,14],reedCrossbow:[5,-18,44,18],rainmaker:[5,-15,51,16],graveBell:[4,-14,48,16],oracleDeck:[5,-15,49,15],glassNeedler:[4,-9,48,9],scrapNailer:[4,-8,48,19]};
    ids.forEach(function(id){
        var name=['glassNeedler','graveBell','rainmaker'].indexOf(id)>=0?'fantasy185_'+id:
            ['scrapNailer','chalkBlaster'].indexOf(id)>=0?'ammo185Tool_'+id:'rework184_'+id;
        var b=bounds[id]||[4,-11,44,19];
        runtime.defineHeldWeaponRenderer(name,{bounds:{minX:b[0],minY:b[1],maxX:b[2],maxY:b[3]},draw:draw});
        runtime.defineWeapon(id,{color:id==='oracleDeck'?'#ff73d4':HERITAGE185_COLORS[id]});
    });
    // Align the original single-handed fantasy props with their old handles.
    ['graveBell','rainmaker'].forEach(function(id){runtime.defineWeaponGrip('fantasy185_'+id,{radius:3.7,hands:[{x:13,y:3,layer:'front'}]});});
    runtime.heritage185={ids:ids.slice(),sourceVersion:'1.8.2',originalDraw:original};
})();
});

/* Reload and hand motion shared by grouped weapon renderers. */
function classicReloadMotion(s,w){
    if(!s||s.reloadRemaining<=0)return {x:0,y:0,angle:0,visible:false};
    var u=clamp(s.reloadProgress||0,0,1);
    var snap=function(v){v=clamp(v,0,1);return 1-Math.pow(1-v,3.3)+Math.sin(v*Math.PI)*0.14*(1-v);};
    var out=u<.24?snap(u/.24):u<.48?1:Math.max(0,1-snap((u-.48)/.32));
    var lockJolt=(u>.74&&u<.86)?-1.8*Math.sin(((u-.74)/.12)*Math.PI):0;
    if(w.id==='rustPistol')return{x:-3.5*out,y:15.5*out+lockJolt,angle:-.28*out,visible:u<.88};
    var approach=snap(clamp(u/.78,0,1));
    return {x:4.5*(1-approach),y:14.5*(1-approach)+lockJolt,angle:-.38*(1-approach),visible:u<.86};
}

function classicHand(s,w,main){
    var f=s.classic||{},u=f.reloadProgress||0,reload=f.reloadRemaining>0,motion=classicReloadMotion(f,w);
    if(w.id==='rustPistol'){
        if(main)return{x:13,y:8};
        return reload?{x:13+motion.x,y:14+motion.y,angle:motion.angle}:{hidden:true};
    }
    if(w.id==='scattergun'){
        if(main)return{x:13,y:7};
        if(reload)return{x:20+motion.x,y:9+motion.y,angle:motion.angle};
        return{x:30-8*Math.sin((f.pumpProgress||0)*Math.PI)*(f.pumpRemaining>0?1:0),y:6};
    }
    if(w.id==='boomerangCog')return main?{x:18,y:2,open:!!(f.cog||s.released),hidden:!!s.floating}:{hidden:true};
    return main?{x:13,y:8}:{x:29,y:5};
}

function art184Hand(s,w,main){
    var f=s.rework184||{},u=f.reloadProgress||0,reloading=f.reloadRemaining>0;
    if(w.id==='ricochetRevolver')return main?{x:12,y:8}:reloading?{x:19+Math.sin(u*Math.PI)*3,y:9+Math.sin(u*Math.PI)*12,angle:.3}:{hidden:true};
    if(w.id==='burstCarbine')return main?{x:15,y:7}:reloading?{x:23-7*Math.sin(u*Math.PI),y:8+11*Math.sin(u*Math.PI),angle:-.3}:{x:32,y:5};
    if(w.id==='reedCrossbow')return main?{x:12,y:7}:reloading?{x:29-13*Math.sin(u*Math.PI),y:5+8*Math.sin(u*Math.PI),angle:-.2}:{x:27,y:5};
    if(w.id==='hiveLauncher')return main?{x:12,y:8}:{x:28,y:7+(f.chamberPulse||0)*1.5};
    if(w.id==='oracleDeck')return main?{x:22+7*(f.draw||0),y:4-3*(f.draw||0),open:!!s.released}:{x:12,y:7,layer:'back'};
    return main?{x:13,y:0}:{hidden:true};
}

/* === src/animations/feedback.js === */
/* Combat and weapon mastery animation feedback */

/* --- src/animations/combat-feedback.js --- */
/* animations/combat-feedback.js — data, mechanics, and static art belong to this content family. */
'use strict';



function arsenalFxFamily183(id) {
        var p=weaponAudio183.profile(id),f=p&&p.family;
        if(/water|bubble/.test(f))return 'water';
        if(/glass|geometry|chime|ribbon/.test(f))return 'glass';
        if(/void|organ|bell|lightning|coil/.test(f))return 'rune';
        if(/bow|crossbow/.test(f))return 'bow';
        if(/paper/.test(f))return 'paper';
        if(/air|throw|blade|cog|chain|whip/.test(f))return 'air';
        if(/fire|rocket/.test(f))return 'fire';
        if(/insect|organic|chirp/.test(f))return 'organic';
        return 'metal';
    }

DKBoot.add(125, "arsenal-feedback", function () {
(arsenalOldWeaponFlash183 = addWeaponFlash);

addWeaponFlash=function(w,x,y,angle) {
        if(!w || w.handler==='sisuFirearm')return arsenalOldWeaponFlash183(w,x,y,angle);
        if(runtimeSettings.graphicsParticles==='off' || !isPartyVisible(x,y,100))return;
        var theme=arsenalFxFamily183(w.id);
        pushEffect({type:'arsenalSignatureFlash',x:x,y:y,angle:angle,color:w.color,theme:theme,sourceId:w.id,life:1,age:0});
        // The density control still owns the number of decorative particles.
        if(w.rate>=180)addParticles(x,y,w.color,w.category==='MELEE'?1:2,1.6);
        if(w.rarity==='mythical')pushEffect({type:'mythicSigil',x:x,y:y,angle:angle,color:w.color,spin:0,sourceId:w.id});
    };
});

/* --- src/animations/mastery-feedback.js --- */
/* Animation only: classic evolution timing, rings, sparks and sunseed tell. */
'use strict';
DKBoot.add(150,'mastery-feedback',function(){
    function ring(g,r,color,width){g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.arc(0,0,r,0,TAU);g.stroke();}
    runtime.defineEffectModel('masteryBloom',{
        update:function(e,step){e.age+=step;e.life=Math.max(0,1-e.age/(e.kind==='sun'?36:25));},
        draw:function(e,g){
            var t=1-e.life,r=e.radius;
            g.save();g.translate(e.x,e.y);g.rotate(e.angle||0);g.globalAlpha*=Math.sin(Math.PI*Math.min(1,t*1.6))*(1-t);
            if(e.kind==='crosscut'){
                g.strokeStyle=e.color;g.lineWidth=8*(1-t)+1;
                [-.6,.6].forEach(function(a){g.save();g.rotate(a);g.beginPath();g.moveTo(-r*t,-r*.18);g.lineTo(r*t,r*.18);g.stroke();g.strokeStyle='#f3ffff';g.lineWidth=2;g.stroke();g.restore();});
                ring(g,r*(.3+.7*t),e.color,2);
            }else if(e.kind==='breach'||e.kind==='temper'){
                g.strokeStyle=e.color;g.lineWidth=5*(1-t)+1;g.beginPath();g.arc(0,0,r*(.2+t),-.8,.8);g.stroke();
                g.strokeStyle='#fff5d5';g.lineWidth=1;g.stroke();
            }else if(e.kind==='rupture'){
                ring(g,r*(.3+.7*t),e.color,4*(1-t));
                for(var sh=0;sh<7;sh++){var sx=(sh-3)*r*.2,sy=Math.sin(sh*1.7)*r*.16,h=r*(.3+.2*Math.sin(sh*2))*Math.sin(Math.PI*t);g.fillStyle=sh%2?'#e8be78':'#98734c';g.beginPath();g.moveTo(sx-6,sy);g.lineTo(sx+3,sy-h);g.lineTo(sx+8,sy+4);g.closePath();g.fill();}
                g.strokeStyle='#ffe9b5';g.lineWidth=2;
                for(var i=0;i<5;i++){var a=i*TAU/5;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*r*.5*t,Math.sin(a)*r*.5*t);g.lineTo(Math.cos(a+.15)*r*t,Math.sin(a+.15)*r*t);g.stroke();}
            }else if(e.kind==='sun'){
                var core=g.createRadialGradient(0,0,1,0,0,r*.65);core.addColorStop(0,'#fff8dc');core.addColorStop(.3,'#ffd46b');core.addColorStop(.65,'#ff963e88');core.addColorStop(1,'#ff6b2600');g.fillStyle=core;g.fillRect(-r,-r,r*2,r*2);
                ring(g,r*(.18+.82*t),'#ffc36f',7*(1-t)+1);ring(g,r*(.14+.55*t),'#fff5cf',3*(1-t));
                g.fillStyle='#ffb95d';g.globalAlpha*=.5;g.beginPath();g.arc(0,0,r*(.2+.7*t),0,TAU);g.fill();g.globalAlpha*=1.8;
                if(runtimeSettings.graphicsParticles!=='off')for(var j=0;j<10;j++){g.save();g.rotate(j*TAU/10+t*.3);g.fillStyle=j%2?'#ff8d5c':'#fff2bf';g.fillRect(r*(.2+t),-2,10*(1-t)+2,4);g.restore();}
            }else{
                ring(g,r*(.3+.7*t),e.color,3*(1-t)+1);
                if(runtimeSettings.graphicsParticles!=='off')for(var k=0;k<6;k++){var b=k*TAU/6+t;g.fillStyle=e.color;g.fillRect(Math.cos(b)*r*t-2,Math.sin(b)*r*t-2,4,4);}
            }
            g.restore();
        }
    });
    runtime.masteryFeedback={sunseed:function(f,g){
        var progress=clamp(f.timer/f.delay,0,1),r=5+progress*8;
        g.save();g.translate(f.x,f.y);g.strokeStyle='#ffbb70';g.lineWidth=2;g.globalAlpha=.45+progress*.5;
        // The tell remains visible with decorative particles and glow disabled.
        ring(g,r+5,'#ffb25c',1);g.rotate(progress*TAU*.4);g.fillStyle='#fff1b4';
        g.beginPath();g.moveTo(0,-r);g.lineTo(r*.7,0);g.lineTo(0,r);g.lineTo(-r*.7,0);g.closePath();g.fill();
        if((runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off')){g.shadowBlur=10;g.shadowColor='#ff9f43';ring(g,r+2,'#ffac52',2);}
        g.restore();
    }};
});

DKBoot.add(152,'evolved-weapon-visuals',function(){
    function line(g,x,y,ex,ey,c,w){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(ex,ey);g.stroke();}
    function diamond(g,x,y,r,c){g.fillStyle=c;g.beginPath();g.moveTo(x+r,y);g.lineTo(x,y-r*.5);g.lineTo(x-r,y);g.lineTo(x,y+r*.5);g.closePath();g.fill();}
    runtime.masteryFeedback.held=function(w,g,s){
        var t=s.tick||0,final=w.level>=5,a=t*.055;
        if((runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off')){g.shadowBlur=final?9:4;g.shadowColor=w.id==='ironCleaver'?'#5eeaff':'#ffb452';}
        if(w.id==='emberWand'){
            var x=final?45:42,r=final?21:13;
            g.strokeStyle='#ffe0a0';g.lineWidth=1;g.beginPath();g.ellipse(x,0,r,r*.4,a,0,TAU);g.stroke();
            for(var i=0;i<(final?3:2);i++){var b=a+i*TAU/(final?3:2);diamond(g,x+Math.cos(b)*r,Math.sin(b)*r*.65,2.5,'#fff4bd');}
        }else if(w.id==='scattergun'){
            var pulse=.35+.65*(.5+.5*Math.sin(t*.11));g.save();g.globalAlpha*=pulse;
            line(g,40,-3,final?61:49,-3,final?'#ff8445':'#fff0b3',2);line(g,40,3,final?61:49,3,'#ffe3a3',1.5);g.restore();
        }else{g.save();g.globalAlpha*=.5+.4*Math.sin(t*.08);line(g,35,-15,49,-13,'#91faff',2);line(g,30,12,41,16,'#b8ffff',1.5);g.restore();}
        g.shadowBlur=0;
    };
    runtime.masteryFeedback.projectile=function(id,b,g){
        var level=b.evolutionLevel||(b.weaponRef&&b.weaponRef.level)||3,final=level>=5,t=b.age||0;
        var dense=runtimeSettings.graphicsParticles!=='off';g.save();
        if((runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off')){g.shadowColor=id==='masteryCrescent'?'#5eeaff':'#ffb649';g.shadowBlur=final?9:4;}
        if(id==='evolvedScatterPellet'){
            line(g,-(final?16:10),0,5,0,final?'#f78b3b':'#eecf8c',final?3:2);diamond(g,3,0,final?5:3,'#fff4c1');
            if(final&&dense){line(g,-13,-3,-4,-1,'#ffb348',1);line(g,-20,3,-9,1,'#d87c3d',1);}
        }else if(id==='evolvedEmberSpark'||id==='masteryKindling'){
            var r=id==='masteryKindling'?5:final?10:7;
            if(dense){g.strokeStyle=final?'#ff9c40':'#f47b3e';g.lineWidth=r*.6;g.beginPath();g.moveTo(-2,0);g.quadraticCurveTo(-15,Math.sin(t*.4)*7,-30,Math.sin(t*.3)*4);g.stroke();}
            g.fillStyle='#ff9b42';g.beginPath();g.moveTo(r,0);g.quadraticCurveTo(0,-r*1.2,-r*1.7,-r*.3);g.lineTo(-r,0);g.lineTo(-r*1.7,r*.7);g.quadraticCurveTo(0,r,r,0);g.fill();
            diamond(g,2,0,r*.7,'#fff4bc');
            if(final&&id!=='masteryKindling'){g.rotate(t*.1);g.strokeStyle='#ffe6a1';g.lineWidth=1.3;g.beginPath();g.ellipse(0,0,15,6,.4,0,TAU);g.stroke();diamond(g,14,0,2,'#fff4bc');}
        }else if(id==='masteryBreach'){
            var r=final?22:16;g.strokeStyle=final?'#ff9849':'#f5d69a';g.lineWidth=4;g.beginPath();g.moveTo(-14,-r);g.quadraticCurveTo(20,0,-14,r);g.stroke();
            line(g,-25,-r*.65,5,-r*.25,'#ffdf9b',2);line(g,-32,0,11,0,'#fff2c9',3);line(g,-25,r*.65,5,r*.25,'#ffdf9b',2);
            if(final&&dense)for(var j=0;j<5;j++)diamond(g,-16-j*7,Math.sin(t*.2+j)*12,3,'#ffb04c');
        }else{
            var reach=final?29:21;g.fillStyle=final?'#71e8fa':'#a5e8ed';g.beginPath();g.moveTo(13,0);g.lineTo(-8,-reach);g.lineTo(-3,-5);g.lineTo(-18,0);g.lineTo(-3,5);g.lineTo(-8,reach);g.closePath();g.fill();
            line(g,10,0,-9,0,'#f4ffff',3);
            if(dense)for(var k=0;k<4;k++){g.globalAlpha=.6-k*.12;diamond(g,-22-k*9,Math.sin(t*.2+k)*6,6-k,'#85eaff');}
        }
        g.restore();
    };
    runtime.defineSlashMechanic('ironCleaver',{
        draw:function(slash){
            var w=slash.weapon;
            if(!w||w.id!=='ironCleaver'||w.level<3)return false;
            var t=clamp(slash.life/slash.maxLife,0,1),final=w.level>=5,r=slash.radius*.88;
            ctx.save();ctx.globalAlpha=Math.sin(t*Math.PI);ctx.strokeStyle=final?'#69e5ff':'#b6edf0';ctx.lineWidth=final?15:9;
            ctx.beginPath();ctx.arc(slash.x,slash.y,r,slash.angle-slash.arc*.45,slash.angle+slash.arc*.45);ctx.stroke();
            ctx.strokeStyle='#f0ffff';ctx.lineWidth=2;ctx.stroke();
            if(runtimeSettings.graphicsParticles!=='off')for(var i=0;i<(final?7:4);i++){var a=slash.angle-slash.arc*.4+i*slash.arc*.8/(final?6:3);diamond(ctx,slash.x+Math.cos(a)*(r+8),slash.y+Math.sin(a)*(r+8),final?5:3,'#a4f6ff');}
            ctx.restore();
            return true;
        }
    });
});
