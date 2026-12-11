/* All procedural Canvas 2D weapon art and weapon audio packs (ignored by AI tools) */

/* === src/content/weapons/core-arsenal-render.js === */
/* content/weapons/core-arsenal-render.js — Slash, blade crescent, and held weapon rendering. */
'use strict';

function Slash(opts) {
        Object.assign(
            this,
            {
                x: 0,
                y: 0,
                angle: 0,
                radius: 80,
                arc: 1.5,
                damage: 5,
                color: '#fff',
                life: 13,
                maxLife: 13,
                deflect: false,
                knockback: 2,
                status: '',
                friendly: true,
                hitIds: {},
                dead: false,
                stun: 0,
                sourceId: '',
            },
            opts || {},
        );
        var source = WEAPON_DEFS[this.sourceId];
        if (this.friendly && source && source.category === 'MELEE' && this.crit === undefined) {
            this.crit = !!player && chance((player.stats.crit || 0) + (player.voidPhaseTimer20 > 0 ? 0.22 : 0));
            if (this.crit) this.damage *= 3;
        }
        if (source && typeof source.onSlashCreated === 'function') source.onSlashCreated(this);
    }

function drawBladeCrescent(s) {
        var age = 1 - clamp(s.life / s.maxLife, 0, 1),
            fade = Math.sin(Math.PI * (0.08 + age * 0.86)),
            width = Math.min(29, s.radius * 0.28),
            radius = Math.min(190, s.radius * 0.89),
            span = s.arc * (0.43 + age * 0.57),
            start = s.angle - span * 0.5,
            end = s.angle + span * 0.5;
        ctx.save();
        ctx.globalAlpha *= fade * 0.87;
        ctx.lineJoin = 'round';
        function ribbon(inner, outer, color) {
            ctx.beginPath();
            for (var j = 0; j <= 18; j++) {
                var u = j / 18,
                    a = start + (end - start) * u,
                    r = outer * (0.78 + 0.22 * Math.sin(Math.PI * u));
                if (!j) ctx.moveTo(s.x + Math.cos(a) * r, s.y + Math.sin(a) * r);
                else ctx.lineTo(s.x + Math.cos(a) * r, s.y + Math.sin(a) * r);
            }
            for (j = 18; j >= 0; j--) {
                var v = j / 18,
                    b = start + (end - start) * v,
                    ir = inner + width * (1 - Math.sin(Math.PI * v)) * 0.6;
                ctx.lineTo(s.x + Math.cos(b) * ir, s.y + Math.sin(b) * ir);
            }
            ctx.closePath();
            ctx.fillStyle = color;
            ctx.fill();
        }
        ribbon(radius - width - 6, radius + 5, s.color);
        ribbon(radius - width, radius, '#ecd9d2');
        ribbon(radius - width * 0.53, radius - 1, '#fffaf2');
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(s.x, s.y, radius, start + 0.12, end - 0.12);
        ctx.stroke();
        ctx.restore();
    }

function drawHeldWeapon(w, displayOnly, floating, state) {
        state = state || weaponDrawState(w, !displayOnly && player ? player : null, displayOnly, floating);
        var growModeHeld = runtimeSettings.graphicsWeaponGrow || 'on';
        var wfxHeld = w && runtime.weapons && typeof runtime.weapons.effectLevel === 'function' ? runtime.weapons.effectLevel(w) : 'max';
        var growScaleHeld = (growModeHeld === 'off' || wfxHeld === 'minimal') ? 0 : (growModeHeld === 'reduced' || wfxHeld === 'reduced') ? 0.4 : 1;
        var pulse = ((Math.sin(visualTick * 0.12) + 1) / 2) * growScaleHeld;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#111';
        ctx.lineWidth = 2;
        var forcedHeldMax = !!(w && w.id && runtimeSettings.weaponGraphics && runtimeSettings.weaponGraphics[w.id] === 'max');
        var wGlowMode = forcedHeldMax ? 'full' : (runtimeSettings.graphicsWeaponGlow || 'full');
        var glowAllowed = ((runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off') || forcedHeldMax) && wGlowMode !== 'off' && wfxHeld !== 'minimal' && !displayOnly;
        ctx.shadowColor = w.color;
        ctx.shadowBlur = 0;
        var isHighTierGlow19 = w.rarity === 'legendary' || w.rarity === 'mythical';
        var breath19 = 0.86 + 0.14 * Math.sin(visualTick * 0.09);
        if (glowAllowed && runtime.legendaryArt184 && typeof runtime.legendaryArt184.drawGlowStamp === 'function') {
            var glowR = w.rarity === 'mythical' ? 38 : w.rarity === 'legendary' ? 32 : w.rarity === 'epic' ? 19 : 13;
            var glowA = (w.rarity === 'mythical' ? 0.42 : w.rarity === 'legendary' ? 0.36 : w.rarity === 'epic' ? 0.19 : 0.11) * (floating ? 0.65 : 1) * breath19;
            runtime.legendaryArt184.drawGlowStamp(ctx, 24, 0, glowR, w.color, glowA, w.id);
            if (isHighTierGlow19 && wGlowMode === 'full') {
                runtime.legendaryArt184.drawGlowStamp(ctx, 34, 0, glowR * 0.68, '#ffffff', glowA * 0.52, w.id);
            }
        }
        function bow(limb, stringColor) {
            ctx.strokeStyle = limb;
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(20, 0, 18, -1.12, 1.12);
            ctx.stroke();
            ctx.strokeStyle = stringColor || '#ddd';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(27, -16);
            ctx.lineTo(23, 0);
            ctx.lineTo(27, 16);
            ctx.stroke();
        }
        drawWeaponHands(w, state, 'back');
        var heldRenderer = runtime.weapons.heldRenderer(w);
        if (heldRenderer && typeof heldRenderer.draw === 'function') {
            ctx.save();
            heldRenderer.draw(w, ctx, state);
            ctx.restore();
        } else
            switch (w.id) {
                case 'copperBellows':
                    ctx.fillStyle = '#6b3f27';
                    ctx.beginPath();
                    ctx.moveTo(3, -8);
                    ctx.lineTo(18, -11);
                    ctx.lineTo(26, -7);
                    ctx.lineTo(26, 7);
                    ctx.lineTo(18, 11);
                    ctx.lineTo(3, 8);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();
                    ctx.strokeStyle = '#c98b50';
                    ctx.lineWidth = 3;
                    for (var bl = 0; bl < 3; bl++) {
                        ctx.beginPath();
                        ctx.moveTo(8 + bl * 5, -8);
                        ctx.lineTo(8 + bl * 5, 8);
                        ctx.stroke();
                    }
                    ctx.fillStyle = '#8d6e63';
                    ctx.fillRect(25, -5, 11, 10);
                    ctx.fillStyle = '#d8a36c';
                    ctx.beginPath();
                    ctx.moveTo(35, -6);
                    ctx.lineTo(46, -10);
                    ctx.lineTo(46, 10);
                    ctx.lineTo(35, 6);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();
                    ctx.fillStyle = '#ffcc80';
                    ctx.beginPath();
                    ctx.arc(45, 0, 2 + pulse, 0, TAU);
                    ctx.fill();
                    break;
                case 'minersPick':
                    ctx.save();
                    ctx.rotate(-0.22);
                    ctx.fillStyle = '#704522';
                    ctx.fillRect(5, -3, 39, 6);
                    ctx.fillStyle = '#aeb6bf';
                    ctx.beginPath();
                    ctx.moveTo(34, -5);
                    ctx.quadraticCurveTo(42, -17, 57, -17);
                    ctx.lineTo(50, -10);
                    ctx.lineTo(42, -2);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();
                    ctx.beginPath();
                    ctx.moveTo(40, 1);
                    ctx.lineTo(53, 11);
                    ctx.lineTo(44, 8);
                    ctx.lineTo(35, 4);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();
                    ctx.restore();
                    break;
                case 'dewScepter':
                    ctx.fillStyle = '#46636b';
                    ctx.fillRect(5, -2, 29, 4);
                    ctx.fillStyle = '#b9f5ff';
                    ctx.beginPath();
                    ctx.arc(37, 0, 9, 0, TAU);
                    ctx.fill();
                    ctx.strokeStyle = w.color;
                    ctx.lineWidth = 3;
                    ctx.stroke();
                    ctx.fillStyle = 'rgba(255,255,255,.7)';
                    ctx.beginPath();
                    ctx.arc(34, -3, 3, 0, TAU);
                    ctx.fill();
                    ctx.strokeStyle = '#dffaff';
                    ctx.lineWidth = 2;
                    for (var dw = 0; dw < 4; dw++) {
                        var dwa = visualTick * 0.04 + (dw * TAU) / 4;
                        ctx.beginPath();
                        ctx.arc(37 + Math.cos(dwa) * 13, Math.sin(dwa) * 13, 2, 0, TAU);
                        ctx.stroke();
                    }
                    break;
                case 'sparkStaff':
                    ctx.fillStyle = '#4c3f58';
                    ctx.fillRect(5, -2, 27, 4);
                    ctx.strokeStyle = w.color;
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.moveTo(30, 0);
                    ctx.lineTo(35, -8);
                    ctx.lineTo(39, 1);
                    ctx.lineTo(45, -7);
                    ctx.stroke();
                    ctx.fillStyle = '#dff9fb';
                    ctx.beginPath();
                    ctx.arc(38, 1, 4 + pulse, 0, TAU);
                    ctx.fill();
                    break;
                case 'splitvineBow':
                    bow('#26de81', '#c8ffd7');
                    ctx.strokeStyle = '#166b42';
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.moveTo(16, -12);
                    ctx.quadraticCurveTo(8, -4, 16, 0);
                    ctx.quadraticCurveTo(8, 5, 17, 12);
                    ctx.stroke();
                    ctx.fillStyle = '#26de81';
                    for (var sv = 0; sv < 4; sv++) {
                        ctx.beginPath();
                        ctx.ellipse(
                            14,
                            sv < 2 ? -11 + sv * 7 : 4 + (sv - 2) * 7,
                            4,
                            2,
                            sv % 2 ? 0.6 : -0.6,
                            0,
                            TAU,
                        );
                        ctx.fill();
                    }
                    break;
                case 'moonhook':
                    ctx.fillStyle = '#35534d';
                    ctx.fillRect(4, -3, 25, 6);
                    ctx.strokeStyle = '#8adfd2';
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.moveTo(27, 0);
                    for (var mh = 0; mh < 4; mh++)
                        ctx.lineTo(31 + mh * 5, Math.sin(visualTick * 0.09 + mh) * 3);
                    ctx.stroke();
                    ctx.strokeStyle = w.color;
                    ctx.lineWidth = 7;
                    ctx.beginPath();
                    ctx.arc(50, 0, 11, -1.15, 1.55);
                    ctx.stroke();
                    ctx.strokeStyle = '#eafffb';
                    ctx.lineWidth = 2;
                    ctx.stroke();
                    break;
                case 'pollenCodex':
                    ctx.save();
                    ctx.translate(24, 0);
                    ctx.rotate(Math.sin(visualTick * 0.045) * 0.07);
                    ctx.fillStyle = '#354424';
                    ctx.fillRect(-14, -12, 28, 24);
                    ctx.fillStyle = '#d7e35b';
                    ctx.fillRect(-12, -10, 11, 20);
                    ctx.fillRect(1, -10, 11, 20);
                    ctx.strokeStyle = '#fff8b8';
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(0, -10);
                    ctx.lineTo(0, 10);
                    for (var pc = 0; pc < 3; pc++) {
                        ctx.moveTo(-9, -5 + pc * 5);
                        ctx.quadraticCurveTo(-5, -8 + pc * 5, -2, -5 + pc * 5);
                        ctx.moveTo(2, -5 + pc * 5);
                        ctx.quadraticCurveTo(6, -2 + pc * 5, 10, -5 + pc * 5);
                    }
                    ctx.stroke();
                    ctx.restore();
                    ctx.fillStyle = '#fff8b8';
                    for (var ps = 0; ps < 3; ps++) {
                        var psa = visualTick * 0.05 + (ps * TAU) / 3;
                        ctx.beginPath();
                        ctx.arc(41 + Math.cos(psa) * 7, Math.sin(psa) * 7, 2, 0, TAU);
                        ctx.fill();
                    }
                    break;
                case 'falconRepeater':
                    ctx.fillStyle = '#4a3b2b';
                    ctx.fillRect(5, -3, 31, 6);
                    ctx.fillStyle = w.color;
                    ctx.fillRect(17, -5, 22, 10);
                    ctx.strokeStyle = '#ecf0f1';
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.moveTo(22, -16);
                    ctx.quadraticCurveTo(33, -7, 22, 0);
                    ctx.quadraticCurveTo(33, 7, 22, 16);
                    ctx.stroke();
                    ctx.strokeStyle = '#fff';
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(23, -14);
                    ctx.lineTo(34, 0);
                    ctx.lineTo(23, 14);
                    ctx.stroke();
                    break;
                case 'prismRifle':
                    ctx.fillStyle = '#263b40';
                    ctx.beginPath();
                    ctx.moveTo(4, -6);
                    ctx.lineTo(28, -7);
                    ctx.lineTo(35, -3);
                    ctx.lineTo(28, 6);
                    ctx.lineTo(4, 6);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();
                    ctx.fillStyle = w.color;
                    ctx.beginPath();
                    ctx.moveTo(22, -5);
                    ctx.lineTo(46, 0);
                    ctx.lineTo(22, 5);
                    ctx.lineTo(28, 0);
                    ctx.closePath();
                    ctx.fill();
                    ctx.strokeStyle = '#fff';
                    ctx.beginPath();
                    ctx.moveTo(26, 0);
                    ctx.lineTo(43, 0);
                    ctx.stroke();
                    break;
                case 'voidLantern':
                    ctx.fillStyle = '#4a3b32';
                    ctx.fillRect(5, -2, 20, 4);
                    ctx.strokeStyle = w.color;
                    ctx.lineWidth = 3;
                    ctx.strokeRect(24, -10, 17, 20);
                    ctx.beginPath();
                    ctx.arc(32.5, -10, 6, Math.PI, TAU);
                    ctx.stroke();
                    ctx.fillStyle = '#08040c';
                    ctx.beginPath();
                    ctx.arc(32, 0, 7, 0, TAU);
                    ctx.fill();
                    ctx.strokeStyle = '#d7a9ff';
                    ctx.beginPath();
                    ctx.arc(32, 0, 4 + pulse * 2, 0, TAU);
                    ctx.stroke();
                    break;
                case 'bloodMoonKatana':
                    ctx.fillStyle = '#2c1c20';
                    ctx.fillRect(4, -3, 20, 6);
                    ctx.fillStyle = w.color;
                    ctx.beginPath();
                    ctx.moveTo(22, -3);
                    ctx.quadraticCurveTo(40, -13, 55, -5);
                    ctx.quadraticCurveTo(42, 1, 24, 4);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();
                    ctx.strokeStyle = '#ffd7de';
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(27, -1);
                    ctx.quadraticCurveTo(42, -8, 51, -4);
                    ctx.stroke();
                    ctx.fillStyle = '#f1c40f';
                    ctx.fillRect(20, -7, 3, 14);
                    break;
                case 'cometLongbow':
                    bow('#ff9f43', '#fff0c2');
                    ctx.strokeStyle = '#feca57';
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.arc(20, 0, 23, -1.08, 1.08);
                    ctx.stroke();
                    ctx.fillStyle = '#fff';
                    ctx.save();
                    ctx.translate(39, 0);
                    ctx.rotate(visualTick * 0.05);
                    for (var cb = 0; cb < 8; cb++) {
                        ctx.rotate(TAU / 8);
                        ctx.fillRect(3, -1, 5, 2);
                    }
                    ctx.restore();
                    break;
                case 'chronoCannon':
                    ctx.fillStyle = '#261a36';
                    ctx.beginPath();
                    ctx.moveTo(4, -9);
                    ctx.lineTo(29, -11);
                    ctx.lineTo(42, -7);
                    ctx.lineTo(42, 7);
                    ctx.lineTo(29, 11);
                    ctx.lineTo(4, 8);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();
                    ctx.fillStyle = w.color;
                    ctx.beginPath();
                    ctx.arc(27, 0, 9, 0, TAU);
                    ctx.fill();
                    ctx.strokeStyle = '#fff';
                    ctx.lineWidth = 1.5;
                    ctx.beginPath();
                    ctx.moveTo(27, 0);
                    ctx.lineTo(27, -6);
                    ctx.moveTo(27, 0);
                    ctx.lineTo(32, 2);
                    ctx.stroke();
                    for (var cc = 0; cc < 6; cc++) {
                        var cca = (cc * TAU) / 6;
                        ctx.beginPath();
                        ctx.moveTo(27 + Math.cos(cca) * 9, Math.sin(cca) * 9);
                        ctx.lineTo(27 + Math.cos(cca) * 12, Math.sin(cca) * 12);
                        ctx.stroke();
                    }
                    break;
                case 'cathedralOrgan':
                    ctx.fillStyle = '#382443';
                    ctx.fillRect(4, -8, 18, 16);
                    ctx.strokeStyle = '#c56cf0';
                    ctx.lineWidth = 3;
                    for (var op = 0; op < 4; op++) {
                        ctx.beginPath();
                        ctx.moveTo(18 + op * 6, 7);
                        ctx.lineTo(18 + op * 6, -8 - op * 3);
                        ctx.stroke();
                        ctx.fillStyle = op % 2 ? '#ffe6ff' : '#c56cf0';
                        ctx.beginPath();
                        ctx.arc(18 + op * 6, -8 - op * 3, 2.5, 0, TAU);
                        ctx.fill();
                    }
                    ctx.fillStyle = '#f3d7ff';
                    for (var ok = 0; ok < 4; ok++) {
                        ctx.fillRect(8 + ok * 3, -4, 2, 8);
                    }
                    break;
                case 'guillotineYoyo':
                    ctx.fillStyle = '#49242d';
                    ctx.fillRect(4, -3, 19, 6);
                    ctx.strokeStyle = '#d9a0ad';
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.moveTo(22, 0);
                    ctx.quadraticCurveTo(31, -12, 39, 0);
                    ctx.stroke();
                    ctx.save();
                    ctx.translate(44, 0);
                    ctx.rotate(visualTick * 0.12);
                    ctx.fillStyle = '#351018';
                    ctx.beginPath();
                    for (var gy = 0; gy < 16; gy++) {
                        var gyr = gy % 2 ? 8 : 13,
                            gya = (gy * TAU) / 16;
                        if (gy === 0) ctx.moveTo(Math.cos(gya) * gyr, Math.sin(gya) * gyr);
                        else ctx.lineTo(Math.cos(gya) * gyr, Math.sin(gya) * gyr);
                    }
                    ctx.closePath();
                    ctx.fill();
                    ctx.strokeStyle = w.color;
                    ctx.lineWidth = 2;
                    ctx.stroke();
                    ctx.fillStyle = '#fff';
                    ctx.beginPath();
                    ctx.arc(0, 0, 3, 0, TAU);
                    ctx.fill();
                    ctx.restore();
                    break;
                case 'auroraHarpoon':
                    ctx.fillStyle = '#183c43';
                    ctx.beginPath();
                    ctx.moveTo(4, -7);
                    ctx.lineTo(31, -8);
                    ctx.lineTo(39, -4);
                    ctx.lineTo(39, 4);
                    ctx.lineTo(31, 8);
                    ctx.lineTo(4, 7);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();
                    ctx.fillStyle = '#7efff5';
                    ctx.beginPath();
                    ctx.moveTo(27, -5);
                    ctx.lineTo(48, 0);
                    ctx.lineTo(27, 5);
                    ctx.lineTo(33, 0);
                    ctx.closePath();
                    ctx.fill();
                    ctx.strokeStyle = '#eaffff';
                    ctx.beginPath();
                    ctx.moveTo(37, 0);
                    ctx.lineTo(55, 0);
                    ctx.moveTo(47, 0);
                    ctx.lineTo(42, -7);
                    ctx.moveTo(47, 0);
                    ctx.lineTo(42, 7);
                    ctx.stroke();
                    ctx.globalAlpha = 0.45;
                    ctx.fillStyle = w.color;
                    ctx.beginPath();
                    ctx.ellipse(24, 0, 14 + pulse * 3, 5, 0, 0, TAU);
                    ctx.fill();
                    ctx.globalAlpha = 1;
                    break;
                case 'candlefork':
                    ctx.fillStyle = '#57402d';
                    ctx.fillRect(5, -3, 27, 6);
                    ctx.strokeStyle = '#b08353';
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.moveTo(27, 0);
                    ctx.lineTo(35, -10);
                    ctx.moveTo(28, 0);
                    ctx.lineTo(39, 0);
                    ctx.moveTo(27, 0);
                    ctx.lineTo(35, 10);
                    ctx.stroke();
                    for (var cfk = -1; cfk <= 1; cfk++) {
                        ctx.fillStyle = '#ffb45c';
                        ctx.beginPath();
                        ctx.moveTo(38, cfk * 10);
                        ctx.quadraticCurveTo(34, cfk * 10 - 9, 41, cfk * 10 - 7);
                        ctx.quadraticCurveTo(46, cfk * 10, 38, cfk * 10);
                        ctx.fill();
                        ctx.fillStyle = '#fff4c2';
                        ctx.beginPath();
                        ctx.arc(39, cfk * 10 - 2, 2 + pulse, 0, TAU);
                        ctx.fill();
                    }
                    break;
                case 'gearspikePike':
                    ctx.fillStyle = '#5c4226';
                    ctx.fillRect(4, -3, 38, 6);
                    ctx.fillStyle = '#d6a84b';
                    ctx.beginPath();
                    ctx.moveTo(39, -8);
                    ctx.lineTo(58, 0);
                    ctx.lineTo(39, 8);
                    ctx.lineTo(45, 0);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();
                    ctx.save();
                    ctx.translate(31, 0);
                    ctx.rotate(visualTick * 0.08);
                    ctx.strokeStyle = '#f5d98c';
                    for (var gp = 0; gp < 8; gp++) {
                        ctx.rotate(TAU / 8);
                        ctx.beginPath();
                        ctx.moveTo(6, 0);
                        ctx.lineTo(10, 0);
                        ctx.stroke();
                    }
                    ctx.restore();
                    break;
                case 'mothwingBow':
                    ctx.strokeStyle = '#6d9b50';
                    ctx.lineWidth = 5;
                    ctx.beginPath();
                    ctx.moveTo(25, -17);
                    ctx.quadraticCurveTo(42, 0, 25, 17);
                    ctx.stroke();
                    ctx.strokeStyle = '#e9ffd4';
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(27, -15);
                    ctx.lineTo(40, 0);
                    ctx.lineTo(27, 15);
                    ctx.stroke();
                    ctx.fillStyle = '#b8e986';
                    ctx.beginPath();
                    ctx.ellipse(18, -8, 10, 5, -0.45, 0, TAU);
                    ctx.ellipse(18, 8, 10, 5, 0.45, 0, TAU);
                    ctx.fill();
                    ctx.fillStyle = '#fff';
                    ctx.beginPath();
                    ctx.arc(19, 0, 2 + pulse, 0, TAU);
                    ctx.fill();
                    break;
                case 'echoMaul':
                    ctx.fillStyle = '#4b3728';
                    ctx.fillRect(4, -4, 31, 8);
                    ctx.fillStyle = (w.level || 1) >= 5 ? '#26446e' : '#334c78';
                    ctx.beginPath();
                    ctx.moveTo(31, -14);
                    ctx.lineTo(49, -14);
                    ctx.lineTo(55, -8);
                    ctx.lineTo(52, 12);
                    ctx.lineTo(34, 14);
                    ctx.lineTo(29, 7);
                    ctx.closePath();
                    ctx.fill();
                    ctx.strokeStyle = (w.level || 1) >= 5 ? '#96eeff' : '#78a7ff';
                    ctx.lineWidth = 3;
                    ctx.stroke();
                    if ((w.level || 1) >= 3) {
                        ctx.strokeStyle = '#dff8ff';
                        ctx.lineWidth = 1.8;
                        ctx.beginPath();
                        ctx.moveTo(36, -9);
                        ctx.lineTo(43, -1);
                        ctx.lineTo(39, 1);
                        ctx.lineTo(47, 9);
                        ctx.stroke();
                    }
                    ctx.globalAlpha = 0.38;
                    ctx.strokeRect(37 + pulse * 5, -18, 19, 30);
                    ctx.globalAlpha = 1;
                    break;
                case 'phoenixFan':
                    ctx.fillStyle = '#5a251d';
                    ctx.fillRect(5, -3, 19, 6);
                    ctx.save();
                    ctx.translate(23, 0);
                    for (var pf = -3; pf <= 3; pf++) {
                        ctx.rotate(pf === -3 ? -0.75 : 0.25);
                        ctx.fillStyle = pf % 2 ? '#ff7043' : '#ffc05c';
                        ctx.beginPath();
                        ctx.moveTo(0, 0);
                        ctx.quadraticCurveTo(19, -7, 38, 0);
                        ctx.quadraticCurveTo(18, 7, 0, 0);
                        ctx.fill();
                        ctx.stroke();
                    }
                    ctx.restore();
                    ctx.fillStyle = '#fff4c2';
                    ctx.beginPath();
                    ctx.arc(23, 0, 3 + pulse, 0, TAU);
                    ctx.fill();
                    break;
                case 'gravitySaw':
                    ctx.fillStyle = '#332747';
                    ctx.fillRect(4, -4, 23, 8);
                    ctx.strokeStyle = '#9c6cff';
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.moveTo(25, 0);
                    ctx.quadraticCurveTo(34, -13, 43, 0);
                    ctx.stroke();
                    ctx.save();
                    ctx.translate(47, 0);
                    ctx.rotate(visualTick * 0.15);
                    ctx.fillStyle = '#1c122b';
                    ctx.beginPath();
                    for (var gs = 0; gs < 20; gs++) {
                        var gsr = gs % 2 ? 9 : 14,
                            gsa = (gs * TAU) / 20;
                        if (gs === 0) ctx.moveTo(Math.cos(gsa) * gsr, Math.sin(gsa) * gsr);
                        else ctx.lineTo(Math.cos(gsa) * gsr, Math.sin(gsa) * gsr);
                    }
                    ctx.closePath();
                    ctx.fill();
                    ctx.strokeStyle = '#c7a9ff';
                    ctx.stroke();
                    ctx.fillStyle = '#9c6cff';
                    ctx.beginPath();
                    ctx.arc(0, 0, 4 + pulse, 0, TAU);
                    ctx.fill();
                    ctx.restore();
                    break;
                case 'flarePistol':
                    ctx.fillStyle = '#51413a';
                    ctx.beginPath();
                    ctx.moveTo(5, -7);
                    ctx.lineTo(34, -8);
                    ctx.lineTo(42, -4);
                    ctx.lineTo(42, 4);
                    ctx.lineTo(33, 8);
                    ctx.lineTo(5, 7);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();
                    ctx.fillStyle = '#805747';
                    ctx.fillRect(10, 7, 9, 12);
                    ctx.fillStyle = w.color;
                    ctx.beginPath();
                    ctx.arc(35, 0, 7 + pulse, 0, TAU);
                    ctx.fill();
                    ctx.fillStyle = '#fff4df';
                    ctx.beginPath();
                    ctx.arc(36, 0, 3, 0, TAU);
                    ctx.fill();
                    break;
                case 'coilCarbine':
                    ctx.fillStyle = '#172f3a';
                    ctx.beginPath();
                    ctx.moveTo(4, -7);
                    ctx.lineTo(41, -9);
                    ctx.lineTo(55, -4);
                    ctx.lineTo(55, 4);
                    ctx.lineTo(41, 9);
                    ctx.lineTo(4, 7);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();
                    ctx.strokeStyle = w.color;
                    ctx.lineWidth = 2;
                    for (var cl = 0; cl < 5; cl++) {
                        ctx.beginPath();
                        ctx.ellipse(18 + cl * 7, 0, 4, 9, 0, 0, TAU);
                        ctx.stroke();
                    }
                    ctx.fillStyle = '#fff';
                    ctx.beginPath();
                    ctx.arc(48, 0, 3 + pulse, 0, TAU);
                    ctx.fill();
                    break;
                case 'diceCannon':
                    ctx.fillStyle = '#35332e';
                    ctx.fillRect(4, -8, 34, 16);
                    ctx.strokeStyle = '#f4f1df';
                    ctx.strokeRect(4, -8, 34, 16);
                    ctx.fillStyle = '#827b68';
                    ctx.fillRect(9, 8, 10, 10);
                    ctx.save();
                    ctx.translate(42, 0);
                    ctx.rotate(visualTick * 0.045);
                    ctx.fillStyle = '#f4f1df';
                    ctx.fillRect(-9, -9, 18, 18);
                    ctx.strokeStyle = '#222';
                    ctx.strokeRect(-9, -9, 18, 18);
                    ctx.fillStyle = '#222';
                    for (var dc = 0; dc < 4; dc++) {
                        var da = (dc * TAU) / 4 + Math.PI / 4;
                        ctx.beginPath();
                        ctx.arc(Math.cos(da) * 5, Math.sin(da) * 5, 1.5, 0, TAU);
                        ctx.fill();
                    }
                    ctx.beginPath();
                    ctx.arc(0, 0, 1.5, 0, TAU);
                    ctx.fill();
                    ctx.restore();
                    break;
                case 'teslaRifle':
                    ctx.fillStyle = '#09212b';
                    ctx.beginPath();
                    ctx.moveTo(4, -8);
                    ctx.lineTo(42, -10);
                    ctx.lineTo(58, -4);
                    ctx.lineTo(58, 4);
                    ctx.lineTo(42, 10);
                    ctx.lineTo(4, 8);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();
                    ctx.strokeStyle = w.color;
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.moveTo(12, 3);
                    ctx.lineTo(22, -5);
                    ctx.lineTo(31, 5);
                    ctx.lineTo(42, -6);
                    ctx.lineTo(52, 0);
                    ctx.stroke();
                    ctx.fillStyle = '#fff';
                    ctx.beginPath();
                    ctx.arc(29, 0, 3 + pulse * 2, 0, TAU);
                    ctx.fill();
                    break;
                case 'phaseSmg':
                    ctx.globalAlpha = 0.88;
                    ctx.fillStyle = '#272640';
                    ctx.beginPath();
                    ctx.moveTo(4, -7);
                    ctx.lineTo(36, -10);
                    ctx.lineTo(51, -4);
                    ctx.lineTo(51, 4);
                    ctx.lineTo(36, 10);
                    ctx.lineTo(4, 7);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();
                    ctx.strokeStyle = w.color;
                    ctx.lineWidth = 2;
                    for (var ps = 0; ps < 3; ps++) {
                        ctx.globalAlpha = 0.28 + ps * 0.22;
                        ctx.strokeRect(11 + ps * 11, -5 - ps, 18, 10 + ps * 2);
                    }
                    ctx.globalAlpha = 1;
                    ctx.fillStyle = '#fff';
                    ctx.beginPath();
                    ctx.arc(43, 0, 3, 0, TAU);
                    ctx.fill();
                    break;
                case 'dragonMaw':
                    ctx.fillStyle = '#35130d';
                    ctx.beginPath();
                    ctx.moveTo(3, -11);
                    ctx.lineTo(34, -15);
                    ctx.lineTo(58, -9);
                    ctx.lineTo(50, -3);
                    ctx.lineTo(62, 0);
                    ctx.lineTo(50, 3);
                    ctx.lineTo(58, 9);
                    ctx.lineTo(34, 15);
                    ctx.lineTo(3, 11);
                    ctx.closePath();
                    ctx.fill();
                    ctx.strokeStyle = w.color;
                    ctx.lineWidth = 3;
                    ctx.stroke();
                    ctx.fillStyle = '#fff0c2';
                    for (var dm = -2; dm <= 2; dm++) {
                        ctx.beginPath();
                        ctx.moveTo(43 + Math.abs(dm) * 3, dm * 4);
                        ctx.lineTo(54, dm * 3);
                        ctx.lineTo(47, dm * 2);
                        ctx.closePath();
                        ctx.fill();
                    }
                    ctx.fillStyle = '#ffdf7a';
                    ctx.beginPath();
                    ctx.arc(32, -7, 3 + pulse, 0, TAU);
                    ctx.fill();
                    break;
                case 'portalRepeater':
                    ctx.fillStyle = '#261638';
                    ctx.beginPath();
                    ctx.moveTo(4, -8);
                    ctx.lineTo(39, -11);
                    ctx.lineTo(55, -5);
                    ctx.lineTo(55, 5);
                    ctx.lineTo(39, 11);
                    ctx.lineTo(4, 8);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();
                    ctx.strokeStyle = w.color;
                    ctx.lineWidth = 3;
                    for (var prt = -1; prt <= 1; prt += 2) {
                        ctx.beginPath();
                        ctx.ellipse(42, prt * 10, 13 + pulse * 2, 5, 0, 0, TAU);
                        ctx.stroke();
                        ctx.fillStyle = '#fff';
                        ctx.beginPath();
                        ctx.arc(42, prt * 10, 2.5, 0, TAU);
                        ctx.fill();
                    }
                    ctx.strokeStyle = '#fff';
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(13, -4);
                    ctx.bezierCurveTo(25, -15, 31, 15, 48, 4);
                    ctx.stroke();
                    break;
                case 'riftRail':
                    ctx.fillStyle = '#09070d';
                    ctx.beginPath();
                    ctx.moveTo(3, -8);
                    ctx.lineTo(31, -12);
                    ctx.lineTo(49, -8);
                    ctx.lineTo(64, -3);
                    ctx.lineTo(64, 3);
                    ctx.lineTo(49, 8);
                    ctx.lineTo(31, 12);
                    ctx.lineTo(3, 8);
                    ctx.closePath();
                    ctx.fill();
                    ctx.strokeStyle = '#5b2030';
                    ctx.stroke();
                    ctx.strokeStyle = w.color;
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.moveTo(12, -5);
                    ctx.lineTo(58, -2);
                    ctx.moveTo(12, 5);
                    ctx.lineTo(58, 2);
                    ctx.stroke();
                    ctx.fillStyle = '#fff';
                    ctx.beginPath();
                    ctx.arc(34, 0, 4 + pulse * 2, 0, TAU);
                    ctx.fill();
                    ctx.save();
                    ctx.translate(37, 0);
                    ctx.rotate(visualTick * 0.06);
                    for (var rrn = 0; rrn < 3; rrn++) {
                        ctx.rotate(TAU / 3);
                        ctx.strokeStyle = rrn === 1 ? '#fff' : w.color;
                        ctx.lineWidth = 1.5;
                        ctx.beginPath();
                        ctx.ellipse(0, 0, 13 + rrn * 5, 4 + rrn * 2, 0, 0, TAU);
                        ctx.stroke();
                    }
                    ctx.restore();
                    ctx.fillStyle = '#f8e9ff';
                    ctx.beginPath();
                    ctx.moveTo(58, -3);
                    ctx.lineTo(72, -8);
                    ctx.lineTo(67, 0);
                    ctx.lineTo(72, 8);
                    ctx.lineTo(58, 3);
                    ctx.closePath();
                    ctx.fill();
                    ctx.strokeStyle = w.color;
                    ctx.stroke();
                    break;
                case 'crowncrusher':
                    ctx.fillStyle = '#4c351d';
                    ctx.fillRect(3, -4, 36, 8);
                    ctx.fillStyle = '#fff3b0';
                    for (var ch = 0; ch < 4; ch++) ctx.fillRect(10 + ch * 8, -6, 3, 12);
                    ctx.save();
                    ctx.translate(45, 0);
                    ctx.rotate(Math.sin(visualTick * 0.045) * 0.06);
                    ctx.fillStyle = '#6b4710';
                    ctx.beginPath();
                    ctx.arc(0, 0, 17, 0, TAU);
                    ctx.fill();
                    ctx.strokeStyle = w.color;
                    ctx.lineWidth = 5;
                    ctx.stroke();
                    ctx.fillStyle = '#171006';
                    ctx.beginPath();
                    ctx.arc(0, 0, 9, 0, TAU);
                    ctx.fill();
                    ctx.strokeStyle = '#fff3b0';
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.arc(0, 0, 12, 0, TAU);
                    ctx.stroke();
                    for (var ccg = 0; ccg < 7; ccg++) {
                        ctx.rotate(TAU / 7);
                        ctx.fillStyle = ccg % 2 ? '#ff7a18' : '#fff3b0';
                        ctx.beginPath();
                        ctx.moveTo(10, -5);
                        ctx.lineTo(19, -13);
                        ctx.lineTo(18, 0);
                        ctx.lineTo(10, 5);
                        ctx.closePath();
                        ctx.fill();
                        ctx.stroke();
                        ctx.beginPath();
                        ctx.arc(23 + pulse * 2, 0, 2.5, 0, TAU);
                        ctx.fill();
                    }
                    ctx.restore();
                    break;
                case 'astralChoir':
                    ctx.fillStyle = '#24172e';
                    ctx.fillRect(4, -3, 22, 6);
                    ctx.fillStyle = '#f4dfff';
                    for (var ah = 0; ah < 4; ah++) ctx.fillRect(8 + ah * 5, -5, 2, 10);
                    ctx.save();
                    ctx.translate(37, 0);
                    ctx.rotate(visualTick * 0.025);
                    ctx.strokeStyle = w.color;
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.ellipse(0, 0, 20, 12, 0, 0, TAU);
                    ctx.stroke();
                    ctx.rotate(-visualTick * 0.055);
                    ctx.strokeStyle = '#fff';
                    ctx.lineWidth = 1.5;
                    ctx.beginPath();
                    ctx.ellipse(0, 0, 13, 22, 0, 0, TAU);
                    ctx.stroke();
                    for (var ac = 0; ac < 7; ac++) {
                        var aca = visualTick * 0.045 + (ac * TAU) / 7,
                            ar = ac % 2 ? 18 : 24,
                            ax = Math.cos(aca) * ar,
                            ay = Math.sin(aca) * ar * 0.66;
                        ctx.fillStyle = ac % 2 ? '#fff' : w.color;
                        ctx.beginPath();
                        ctx.arc(ax, ay, 2.6, 0, TAU);
                        ctx.fill();
                        ctx.fillRect(ax + 1.5, ay - 7, 2, 8);
                        if (ac > 0) {
                            var apa = visualTick * 0.045 + ((ac - 1) * TAU) / 7,
                                apr = (ac - 1) % 2 ? 18 : 24;
                            ctx.strokeStyle = 'rgba(255,220,255,.45)';
                            ctx.beginPath();
                            ctx.moveTo(Math.cos(apa) * apr, Math.sin(apa) * apr * 0.66);
                            ctx.lineTo(ax, ay);
                            ctx.stroke();
                        }
                    }
                    ctx.fillStyle = '#09050d';
                    ctx.beginPath();
                    ctx.arc(0, 0, 7, 0, TAU);
                    ctx.fill();
                    ctx.fillStyle = '#fff';
                    ctx.beginPath();
                    ctx.arc(0, 0, 2 + pulse * 2, 0, TAU);
                    ctx.fill();
                    ctx.restore();
                    break;
                case 'eclipseBow':
                    ctx.strokeStyle = '#160912';
                    ctx.lineWidth = 9;
                    ctx.beginPath();
                    ctx.arc(21, 0, 24, -1.2, 1.2);
                    ctx.stroke();
                    ctx.strokeStyle = w.color;
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.arc(21, 0, 24, -1.2, 1.2);
                    ctx.stroke();
                    ctx.strokeStyle = '#ffd2e6';
                    ctx.lineWidth = 1.5;
                    ctx.beginPath();
                    ctx.moveTo(30, -22);
                    ctx.lineTo(20, 0);
                    ctx.lineTo(30, 22);
                    ctx.stroke();
                    ctx.fillStyle = '#050207';
                    ctx.beginPath();
                    ctx.arc(38, 0, 10, 0, TAU);
                    ctx.fill();
                    ctx.strokeStyle = w.color;
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.arc(38, 0, 13 + pulse * 2, 0, TAU);
                    ctx.stroke();
                    ctx.save();
                    ctx.translate(38, 0);
                    ctx.rotate(visualTick * 0.04);
                    for (var eb = 0; eb < 6; eb++) {
                        ctx.rotate(TAU / 6);
                        ctx.fillStyle = eb % 2 ? '#fff' : '#ff4d8d';
                        ctx.beginPath();
                        ctx.moveTo(15, 0);
                        ctx.lineTo(22, -3);
                        ctx.lineTo(20, 3);
                        ctx.closePath();
                        ctx.fill();
                        ctx.beginPath();
                        ctx.arc(27 + pulse * 2, 0, 2, 0, TAU);
                        ctx.fill();
                    }
                    ctx.restore();
                    ctx.fillStyle = '#fff';
                    for (var esb = 0; esb < 4; esb++) {
                        var esa = visualTick * 0.025 + (esb * TAU) / 4;
                        ctx.beginPath();
                        ctx.arc(38 + Math.cos(esa) * (18 + esb), Math.sin(esa) * (18 + esb), 1.5, 0, TAU);
                        ctx.fill();
                    }
                    break;
                case 'rubberMallet':
                case 'trafficCone':
                case 'officeChair':
                case 'fryingPan':
                case 'soupLadle':
                    ctx.fillStyle = '#654c37';
                    ctx.fillRect(5, -3, 34, 6);
                    ctx.strokeRect(5, -3, 34, 6);
                    ctx.fillStyle = w.color;
                    if (w.id === 'rubberMallet') {
                        ctx.fillRect(29, -13, 22, 26);
                        ctx.fillStyle = '#fff2c7';
                        ctx.fillRect(33, -10, 14, 3);
                    } else if (w.id === 'trafficCone') {
                        ctx.beginPath();
                        ctx.moveTo(32, -6);
                        ctx.lineTo(43, -24);
                        ctx.lineTo(55, -6);
                        ctx.closePath();
                        ctx.fill();
                        ctx.fillRect(29, -6, 29, 6);
                        ctx.fillStyle = '#fff';
                        ctx.fillRect(39, -13, 9, 3);
                    } else if (w.id === 'officeChair') {
                        ctx.fillRect(35, -14, 22, 19);
                        ctx.fillStyle = '#333';
                        ctx.fillRect(32, 6, 28, 4);
                        ctx.beginPath();
                        ctx.arc(37, 11, 4, 0, TAU);
                        ctx.arc(55, 11, 4, 0, TAU);
                        ctx.fill();
                    } else if (w.id === 'fryingPan') {
                        ctx.beginPath();
                        ctx.ellipse(48, 0, 16, 14, 0, 0, TAU);
                        ctx.fill();
                        ctx.stroke();
                        ctx.fillStyle = '#505c63';
                        ctx.beginPath();
                        ctx.ellipse(48, 0, 10, 8, 0, 0, TAU);
                        ctx.fill();
                    } else {
                        ctx.beginPath();
                        ctx.ellipse(45, 0, 12, 15, 0, 0, TAU);
                        ctx.fill();
                        ctx.fillStyle = '#c8b9aa';
                        ctx.beginPath();
                        ctx.ellipse(45, 0, 8, 10, 0, 0, TAU);
                        ctx.fill();
                    }
                    break;
                case 'toyBlaster':
                case 'staplerGun':
                case 'hairDryer':
                case 'foamLauncher':
                case 'leafBlower':
                case 'keyboardGun':
                case 'vacuumCleaner':
                case 'blender':
                case 'microwaveWand':
                case 'coffeeMachine':
                    ctx.fillStyle = '#282830';
                    ctx.beginPath();
                    ctx.moveTo(5, -9);
                    ctx.lineTo(34, -10);
                    ctx.lineTo(44, -6);
                    ctx.lineTo(44, 6);
                    ctx.lineTo(34, 10);
                    ctx.lineTo(5, 9);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();
                    ctx.fillStyle = w.color;
                    ctx.fillRect(13, -6, 23, 12);
                    ctx.fillStyle = '#fff';
                    ctx.fillRect(38, -3, 9, 6);
                    if (w.id === 'keyboardGun' || w.id === 'staplerGun') {
                        ctx.fillStyle = '#2c2337';
                        for (var key = 0; key < 3; key++) ctx.fillRect(17 + key * 7, -3, 5, 5);
                    }
                    if (w.id === 'hairDryer' || w.id === 'leafBlower' || w.id === 'vacuumCleaner') {
                        ctx.strokeStyle = w.color;
                        ctx.lineWidth = 3;
                        ctx.beginPath();
                        ctx.ellipse(44, 0, 8, 12, 0, 0, TAU);
                        ctx.stroke();
                        for (var wind = 0; wind < 3; wind++) {
                            ctx.beginPath();
                            ctx.moveTo(53, -8 + wind * 8);
                            ctx.lineTo(63 + pulse * 3, -8 + wind * 8);
                            ctx.stroke();
                        }
                    }
                    if (w.id === 'toyBlaster' || w.id === 'foamLauncher') {
                        ctx.fillStyle = '#fef1ff';
                        ctx.beginPath();
                        ctx.arc(26, 0, 5, 0, TAU);
                        ctx.fill();
                        ctx.strokeStyle = w.color;
                        ctx.lineWidth = 3;
                        ctx.beginPath();
                        ctx.arc(49, 0, 7 + pulse * 2, 0, TAU);
                        ctx.stroke();
                    }
                    if (w.id === 'blender') {
                        ctx.save();
                        ctx.translate(46, 0);
                        ctx.rotate(visualTick * 0.17);
                        ctx.strokeStyle = '#fff';
                        for (var blades = 0; blades < 4; blades++) {
                            ctx.rotate(TAU / 4);
                            ctx.fillRect(0, -2, 13, 4);
                        }
                        ctx.restore();
                    }
                    if (w.id === 'coffeeMachine') {
                        ctx.fillStyle = '#482e24';
                        ctx.fillRect(19, 7, 9, 10);
                        ctx.fillStyle = '#f5d7a8';
                        ctx.fillRect(20, -15, 13, 5);
                        ctx.fillRect(34, -12, 5, 16);
                        ctx.strokeStyle = '#f5d7a8';
                        ctx.beginPath();
                        ctx.arc(44, 0, 8, -1.2, 1.2);
                        ctx.stroke();
                    }
                    if (w.id === 'microwaveWand') {
                        ctx.fillStyle = '#333';
                        ctx.fillRect(18, -5, 16, 10);
                        ctx.fillStyle = '#ffdea4';
                        ctx.beginPath();
                        ctx.arc(34, 0, 4 + pulse * 2, 0, TAU);
                        ctx.fill();
                    }
                    break;
                case 'pizzaCutter':
                    ctx.fillStyle = '#81523d';
                    ctx.fillRect(5, -3, 31, 6);
                    ctx.fillStyle = '#4f565d';
                    ctx.fillRect(32, -5, 11, 10);
                    ctx.save();
                    ctx.translate(49, 0);
                    ctx.rotate(visualTick * 0.13);
                    ctx.fillStyle = '#667078';
                    ctx.beginPath();
                    ctx.arc(0, 0, 14, 0, TAU);
                    ctx.fill();
                    ctx.strokeStyle = '#e7eff0';
                    ctx.lineWidth = 3;
                    ctx.stroke();
                    ctx.fillStyle = '#292f35';
                    ctx.beginPath();
                    ctx.arc(0, 0, 3, 0, TAU);
                    ctx.fill();
                    ctx.restore();
                    break;
                case 'hotSauceBottle':
                    ctx.save();
                    ctx.rotate(-0.14);
                    ctx.fillStyle = '#fff2de';
                    ctx.fillRect(10, -6, 7, 12);
                    ctx.fillStyle = '#ff6645';
                    ctx.beginPath();
                    ctx.moveTo(17, -9);
                    ctx.lineTo(40, -9);
                    ctx.lineTo(43, 0);
                    ctx.lineTo(40, 9);
                    ctx.lineTo(17, 9);
                    ctx.closePath();
                    ctx.fill();
                    ctx.strokeStyle = '#f9c49b';
                    ctx.lineWidth = 2;
                    ctx.stroke();
                    ctx.fillStyle = '#ffe6a9';
                    ctx.fillRect(24, -7, 11, 14);
                    ctx.fillStyle = '#6e292b';
                    ctx.fillRect(42, -5, 8, 10);
                    ctx.restore();
                    break;
                case 'wifiRouter':
                    ctx.fillStyle = '#293c46';
                    ctx.fillRect(7, -9, 31, 18);
                    ctx.strokeStyle = w.color;
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.moveTo(14, -9);
                    ctx.lineTo(11, -21);
                    ctx.moveTo(30, -9);
                    ctx.lineTo(34, -24);
                    ctx.stroke();
                    ctx.fillStyle = '#a8f0ff';
                    for (var led = 0; led < 3; led++) {
                        ctx.beginPath();
                        ctx.arc(18 + led * 7, 4, 2, 0, TAU);
                        ctx.fill();
                    }
                    break;
                case 'hecklingMouth':
                    ctx.fillStyle = '#33112c';
                    ctx.beginPath();
                    ctx.ellipse(37, 0, 21, 17, 0, 0, TAU);
                    ctx.fill();
                    ctx.strokeStyle = w.color;
                    ctx.lineWidth = 3;
                    ctx.stroke();
                    ctx.fillStyle = '#ffbfdc';
                    ctx.beginPath();
                    ctx.ellipse(37, 2, 16, 8 + pulse * 3, 0, 0, TAU);
                    ctx.fill();
                    ctx.fillStyle = '#2d0c28';
                    ctx.beginPath();
                    ctx.ellipse(37, 4, 13, 5 + pulse * 2, 0, 0, TAU);
                    ctx.fill();
                    ctx.fillStyle = '#fff';
                    for (var tooth = 0; tooth < 4; tooth++) {
                        ctx.fillRect(26 + tooth * 7, -4, 4, 4);
                        ctx.fillRect(26 + tooth * 7, 8, 4, 3);
                    }
                    break;
                case 'discoBall':
                    ctx.fillStyle = '#54436b';
                    ctx.fillRect(4, -3, 23, 6);
                    ctx.save();
                    ctx.translate(42, 0);
                    ctx.rotate(visualTick * 0.05);
                    ctx.fillStyle = '#b675d9';
                    ctx.beginPath();
                    ctx.arc(0, 0, 17, 0, TAU);
                    ctx.fill();
                    ctx.strokeStyle = '#fff';
                    ctx.stroke();
                    ctx.strokeStyle = '#f4c8ff';
                    for (var panel = -1; panel <= 1; panel++) {
                        ctx.beginPath();
                        ctx.moveTo(panel * 7, -14);
                        ctx.lineTo(panel * 7, 14);
                        ctx.moveTo(-14, panel * 7);
                        ctx.lineTo(14, panel * 7);
                        ctx.stroke();
                    }
                    ctx.restore();
                    break;
                case 'rrharil':
                    ctx.save();
                    ctx.translate(27, 0);
                    ctx.rotate(Math.sin(visualTick * 0.035) * 0.075);
                    ctx.fillStyle = '#0a0310';
                    ctx.strokeStyle = '#6b1fc2';
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.moveTo(-20, -16);
                    ctx.lineTo(-2, -11);
                    ctx.lineTo(0, 14);
                    ctx.lineTo(-20, 11);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();
                    ctx.beginPath();
                    ctx.moveTo(20, -16);
                    ctx.lineTo(2, -11);
                    ctx.lineTo(0, 14);
                    ctx.lineTo(20, 11);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();
                    ctx.fillStyle = '#32104e';
                    ctx.beginPath();
                    ctx.moveTo(-17, -13);
                    ctx.lineTo(-3, -9);
                    ctx.lineTo(-2, 10);
                    ctx.lineTo(-17, 8);
                    ctx.closePath();
                    ctx.fill();
                    ctx.beginPath();
                    ctx.moveTo(17, -13);
                    ctx.lineTo(3, -9);
                    ctx.lineTo(2, 10);
                    ctx.lineTo(17, 8);
                    ctx.closePath();
                    ctx.fill();
                    ctx.strokeStyle = '#cfa6ff';
                    ctx.lineWidth = 1;
                    for (var rrl = -1; rrl <= 1; rrl++) {
                        ctx.beginPath();
                        ctx.moveTo(-14, -5 + rrl * 5);
                        ctx.bezierCurveTo(-10, -9 + rrl * 5, -7, -1 + rrl * 5, -3, -5 + rrl * 5);
                        ctx.moveTo(3, -5 + rrl * 5);
                        ctx.bezierCurveTo(7, -1 + rrl * 5, 11, -9 + rrl * 5, 15, -5 + rrl * 5);
                        ctx.stroke();
                    }
                    ctx.fillStyle = '#e7c6ff';
                    ctx.beginPath();
                    ctx.ellipse(0, 0, 7 + pulse * 2, 4 + pulse, 0, 0, TAU);
                    ctx.fill();
                    ctx.fillStyle = '#07030b';
                    ctx.beginPath();
                    ctx.arc(Math.sin(visualTick * 0.04) * 2, 0, 2.5, 0, TAU);
                    ctx.fill();
                    ctx.strokeStyle = w.color;
                    ctx.lineWidth = 2;
                    for (var rt = 0; rt < 5; rt++) {
                        var rty = -10 + rt * 5;
                        ctx.beginPath();
                        ctx.moveTo(rt < 2 ? -17 : 17, rty * 0.45);
                        ctx.bezierCurveTo(
                            rt < 2 ? -30 : 30,
                            rty - 10,
                            rt % 2 ? -38 : 38,
                            rty + Math.sin(visualTick * 0.1 + rt) * 8,
                            rt < 2 ? -43 : 43,
                            rty,
                        );
                        ctx.stroke();
                    }
                    ctx.restore();
                    ctx.save();
                    ctx.translate(27, 0);
                    ctx.rotate(-visualTick * 0.03);
                    ctx.strokeStyle = '#e7c6ff';
                    ctx.globalAlpha = 0.65;
                    for (var rg = 0; rg < 5; rg++) {
                        ctx.rotate(TAU / 5);
                        ctx.strokeRect(24, -2, 5, 5);
                    }
                    ctx.restore();
                    break;
                default:
                    ctx.fillStyle = '#444';
                    ctx.fillRect(4, -4, 23, 8);
                    ctx.fillStyle = w.color;
                    ctx.fillRect(15, -3, 15, 6);
            }
        if (glowAllowed && isHighTierGlow19 && runtime.legendaryArt184 && typeof runtime.legendaryArt184.drawGlowStamp === 'function') {
            var tipBoost19 = state && state.active ? (0.28 + 0.35 * (state.impact || 0)) : 0;
            var frontR19 = (w.rarity === 'mythical' ? 24 : 20) * (1 + tipBoost19 * 0.35);
            var frontA19 = (w.rarity === 'mythical' ? 0.34 : 0.28) * breath19 + tipBoost19 * 0.22;
            runtime.legendaryArt184.drawGlowStamp(ctx, 33, 0, frontR19, w.color, frontA19, w.id);
            if (wGlowMode === 'full' && !floating) {
                runtime.legendaryArt184.drawGlowStamp(ctx, 38, 0, frontR19 * 0.52, '#fff9e6', frontA19 * 0.62, w.id);
                ctx.save();
                ctx.globalCompositeOperation = 'lighter';
                var moteCount19 = w.rarity === 'mythical' ? 3 : 2;
                for (var mi19 = 0; mi19 < moteCount19; mi19++) {
                    var ma19 = visualTick * 0.065 + (mi19 * TAU) / moteCount19;
                    var mx19 = 28 + Math.cos(ma19) * (13 + pulse * 4);
                    var my19 = Math.sin(ma19 * 1.3) * (7.5 + pulse * 2.5);
                    ctx.globalAlpha = (0.48 + 0.32 * Math.sin(visualTick * 0.11 + mi19 * 2.1)) * (w.rarity === 'mythical' ? 0.95 : 0.82);
                    ctx.fillStyle = mi19 % 2 === 0 ? '#ffffff' : w.color;
                    ctx.beginPath();
                    ctx.arc(mx19, my19, 1.7 + 0.55 * pulse, 0, TAU);
                    ctx.fill();
                }
                ctx.restore();
            }
        }
        drawWeaponHands(w, state, 'front');
        ctx.shadowBlur = 0;
    }

/* === src/content/weapons/arcane-arsenal-art.js === */
/* content/weapons/arcane-arsenal-art.js — Procedural Canvas 2D art helpers for arcane arsenal weapons. */
'use strict';

function arsenalPolygon(g, points, fill, stroke) {
        g.fillStyle = fill;
        g.strokeStyle = stroke || '#192434';
        g.lineWidth = 1.6;
        g.beginPath();
        points.forEach(function (p, i) {
            if (i) g.lineTo(p[0], p[1]);
            else g.moveTo(p[0], p[1]);
        });
        g.closePath();
        g.fill();
        g.stroke();
    }


function arsenalStar(g, r, fill) {
        var pts = [];
        for (var i = 0; i < 10; i++) {
            var a = (i * TAU) / 10 - Math.PI / 2,
                rr = i % 2 ? r * 0.42 : r;
            pts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
        }
        arsenalPolygon(g, pts, fill, '#fff1d4');
    }


function arsenalLift(b, g) {
        var angle = Math.atan2(b.vy, b.vx),
            t = Math.min(1, b.age / (b.flightTime || 42)),
            height = b.lodged ? 0 : b.cardReturn ? 7 : (b.lift || 0) * Math.sin(t * Math.PI);
        if (b.type === 'arsenalGrenade' && b.age > 37)
            height = Math.abs(Math.sin((b.age - 37) * 0.22)) * Math.max(0, 15 - (b.age - 37) * 0.3);
        g.rotate(-angle);
        g.save();
        g.shadowBlur = 0;
        g.fillStyle = 'rgba(4,9,18,.28)';
        g.beginPath();
        g.ellipse(0, 5, Math.max(4, b.radius * 1.3) * (1 - height / 100), 3.5, 0, 0, TAU);
        g.fill();
        g.restore();
        g.translate(0, -height);
        g.rotate(b.lodged ? b.angle : angle + (b.spin || 0) * b.age);
    }


function arsenalKnifeArt(g, c) {
        arsenalPolygon(
            g,
            [
                [-11, -2],
                [-5, -3],
                [11, 0],
                [-5, 3],
                [-11, 2],
            ],
            c,
            '#293c4f',
        );
        g.strokeStyle = '#fff';
        g.lineWidth = 1;
        g.beginPath();
        g.moveTo(-5, -1);
        g.lineTo(9, 0);
        g.stroke();
        g.fillStyle = '#846557';
        g.fillRect(-13, -2, 6, 4);
    }


function arsenalCardArt(g, suit) {
        g.fillStyle = '#fff1e7';
        g.strokeStyle = '#f080c4';
        g.lineWidth = 2;
        g.fillRect(-6, -9, 12, 18);
        g.strokeRect(-6, -9, 12, 18);
        g.fillStyle = suit % 2 ? '#b91c53' : '#242440';
        g.font = 'bold 13px Georgia,serif';
        g.textAlign = 'center';
        g.fillText(['♠', '♥', '♣', '♦'][suit || 0], 0, 4);
        g.fillStyle = '#f2a6cd';
        g.fillRect(-4, -7, 2, 2);
        g.fillRect(2, 5, 2, 2);
    }


function arsenalCrystalArt(b, g) {
        if (b.thrown) arsenalLift(b, g);
        arsenalPolygon(
            g,
            [
                [12, 0],
                [0, -6],
                [-9, 0],
                [0, 6],
            ],
            b.color,
            '#fff2ff',
        );
        g.strokeStyle = '#fff';
        g.lineWidth = 1;
        g.beginPath();
        g.moveTo(-6, 0);
        g.lineTo(10, 0);
        g.stroke();
    }


function arsenalHeldBook(w, g, state) {
        g.save();
        g.translate(27, 0);
        g.rotate(-0.06);
        arsenalPolygon(
            g,
            [
                [-13, -10],
                [0, -7],
                [12, -10],
                [12, 10],
                [0, 7],
                [-13, 10],
            ],
            '#f8eccf',
            '#63495a',
        );
        g.fillStyle = w.color;
        g.fillRect(-13, -11, 3, 22);
        g.fillRect(11, -11, 3, 22);
        g.strokeStyle = '#cab4a0';
        g.lineWidth = 1;
        for (var k = -1; k <= 1; k++) {
            g.beginPath();
            g.moveTo(-9, k * 4);
            g.lineTo(-2, k * 4 + 1);
            g.moveTo(3, k * 4 + 1);
            g.lineTo(9, k * 4);
            g.stroke();
        }
        g.strokeStyle = w.color;
        g.lineWidth = 2;
        if (w.id === 'demonScythe') {
            g.beginPath();
            g.arc(0, -12, 8, 0.6, 5.2);
            g.lineTo(7, -19);
            g.stroke();
        } else if (w.id === 'magnetSphere') {
            g.save();
            g.translate(0, -15);
            g.rotate(state.tick * 0.04);
            g.fillStyle = '#103c4c';
            g.beginPath();
            g.arc(0, 0, 6, 0, TAU);
            g.fill();
            g.stroke();
            g.beginPath();
            g.ellipse(0, 0, 11, 4, 0, 0, TAU);
            g.stroke();
            g.restore();
        } else if (w.id === 'razorbladeTyphoon') {
            g.save();
            g.translate(0, -13);
            g.rotate(state.tick * 0.04);
            for (var ty = 0; ty < 3; ty++) {
                g.rotate(TAU / 3);
                g.beginPath();
                g.moveTo(0, 0);
                g.bezierCurveTo(9, -4, 13, 7, 4, 10);
                g.stroke();
            }
            g.restore();
        } else {
            g.beginPath();
            g.arc(0, -11, 7, -2.9, 1.5);
            g.stroke();
            g.beginPath();
            g.arc(0, -11, 3, -0.5, 3.8);
            g.stroke();
        }
        g.restore();
    }


function arsenalHeldStaff(w, g, state) {
        g.strokeStyle = '#534060';
        g.lineWidth = 7;
        g.beginPath();
        g.moveTo(8, 4);
        g.lineTo(41, -8);
        g.stroke();
        g.strokeStyle = '#d3b6da';
        g.lineWidth = 3;
        g.beginPath();
        g.moveTo(10, 3);
        g.lineTo(40, -7);
        g.stroke();
        g.save();
        g.translate(44, -9);
        g.shadowColor = w.color;
        g.shadowBlur = (runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off') ? (9) : 0;
        if (w.id === 'rainbowRod') {
            g.rotate(state.tick * 0.024);
            for (var rr = 0; rr < 6; rr++) {
                g.strokeStyle = 'hsl(' + (rr * 60 + state.tick * 2) + ',95%,72%)';
                g.lineWidth = 3;
                g.beginPath();
                g.arc(0, 0, 10, (rr * TAU) / 6, (rr * TAU) / 6 + 0.85);
                g.stroke();
            }
            g.fillStyle = '#fff';
            g.beginPath();
            g.arc(0, 0, 4, 0, TAU);
            g.fill();
        } else if (w.id === 'crystalSerpent') {
            g.strokeStyle = '#efa0e8';
            g.lineWidth = 4;
            g.beginPath();
            g.moveTo(-16, 6);
            g.bezierCurveTo(-7, 14, 8, 9, 7, 0);
            g.bezierCurveTo(5, -10, -5, -9, -4, -1);
            g.stroke();
            arsenalPolygon(
                g,
                [
                    [0, -11],
                    [8, -4],
                    [4, 2],
                    [-3, -3],
                ],
                '#ffbde9',
                '#fff1ff',
            );
            g.fillStyle = '#fff';
            g.fillRect(2, -5, 2, 2);
        } else if (w.id === 'skyFracture') {
            arsenalPolygon(
                g,
                [
                    [0, -10],
                    [8, 0],
                    [0, 10],
                    [-8, 0],
                ],
                '#d9f7ff',
                '#fff',
            );
            g.strokeStyle = '#80dfff';
            g.lineWidth = 2;
            for (var sf = 0; sf < 3; sf++) {
                var sy = (sf - 1) * 10;
                g.beginPath();
                g.moveTo(12, sy);
                g.lineTo(23, sy);
                g.moveTo(16, sy - 3);
                g.lineTo(16, sy + 3);
                g.stroke();
            }
        } else {
            g.rotate(-0.28);
            arsenalPolygon(
                g,
                [
                    [-9, 3],
                    [-5, -9],
                    [0, -2],
                    [5, -14],
                    [10, 0],
                    [3, 9],
                ],
                '#f4b6ff',
                '#fff0ff',
            );
            g.strokeStyle = '#a56cd0';
            g.lineWidth = 2;
            g.beginPath();
            g.moveTo(-12, 8);
            g.lineTo(1, 0);
            g.stroke();
        }
        g.restore();
    }


function arsenalGlassPanel(g, size, tint) {
        g.lineJoin = 'round';
        g.fillStyle = '#212c43';
        g.strokeStyle = '#eac98d';
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(-size * 0.45, size * 0.3);
        g.lineTo(-size * 0.45, -size * 0.42);
        g.quadraticCurveTo(-size * 0.35, -size * 0.8, 0, -size);
        g.quadraticCurveTo(size * 0.35, -size * 0.8, size * 0.45, -size * 0.42);
        g.lineTo(size * 0.45, size * 0.3);
        g.closePath();
        g.fill();
        g.stroke();
        arsenalPolygon(
            g,
            [
                [0, -size * 0.87],
                [-size * 0.3, -size * 0.38],
                [0, -size * 0.12],
            ],
            '#89d8e7',
            '#658693',
        );
        arsenalPolygon(
            g,
            [
                [0, -size * 0.87],
                [size * 0.3, -size * 0.38],
                [0, -size * 0.12],
            ],
            '#d786d7',
            '#98619e',
        );
        arsenalPolygon(
            g,
            [
                [-size * 0.3, -size * 0.32],
                [-size * 0.3, size * 0.15],
                [0, -size * 0.05],
            ],
            tint || '#e6c273',
            '#b58e59',
        );
        arsenalPolygon(
            g,
            [
                [size * 0.3, -size * 0.32],
                [size * 0.3, size * 0.15],
                [0, -size * 0.05],
            ],
            '#a18fd6',
            '#7565a5',
        );
        g.strokeStyle = '#eee0aa';
        g.lineWidth = 1.3;
        g.beginPath();
        g.moveTo(0, -size * 0.84);
        g.lineTo(0, size * 0.23);
        g.moveTo(-size * 0.32, -size * 0.1);
        g.lineTo(size * 0.32, -size * 0.1);
        g.stroke();
    }


function arsenalHaloArt(g, r) {
        g.strokeStyle = '#807966';
        g.lineWidth = 6;
        g.beginPath();
        g.arc(0, 0, r, 0, TAU);
        g.stroke();
        g.strokeStyle = '#eee6ce';
        g.lineWidth = 3;
        g.beginPath();
        g.arc(0, 0, r, 0, TAU);
        g.stroke();
        for (var k = 0; k < 6; k++) {
            g.save();
            g.rotate((k * TAU) / 6);
            arsenalPolygon(
                g,
                [
                    [r - 1, -2],
                    [r + 6, -4],
                    [r + 7, 0],
                    [r + 2, 3],
                ],
                '#ebe2c5',
                '#756954',
            );
            g.fillStyle = '#5c554c';
            g.fillRect(r - 2, -1, 3, 2);
            g.restore();
        }
    }


function arsenalFangArt(g) {
        arsenalPolygon(
            g,
            [
                [-10, -3],
                [-2, -6],
                [11, -3],
                [4, 1],
                [0, 8],
                [-4, 3],
            ],
            '#c0a2f1',
            '#504164',
        );
        g.strokeStyle = '#eee2ff';
        g.lineWidth = 1.2;
        g.beginPath();
        g.moveTo(-2, -4);
        g.quadraticCurveTo(8, -4, 1, 6);
        g.stroke();
        g.fillStyle = '#443147';
        g.fillRect(-15, -2, 7, 4);
        g.strokeStyle = '#b88ee6';
        g.beginPath();
        g.arc(-13, 0, 4, 0, TAU);
        g.stroke();
    }


function arsenalBellArt(g, size) {
        g.fillStyle = '#b78848';
        g.strokeStyle = '#f4db93';
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(-size * 0.7, size * 0.45);
        g.quadraticCurveTo(-size * 0.38, 0, -size * 0.37, -size * 0.45);
        g.quadraticCurveTo(0, -size, size * 0.37, -size * 0.45);
        g.quadraticCurveTo(size * 0.38, 0, size * 0.7, size * 0.45);
        g.closePath();
        g.fill();
        g.stroke();
        g.fillStyle = '#624b30';
        g.beginPath();
        g.ellipse(0, size * 0.45, size * 0.7, size * 0.18, 0, 0, TAU);
        g.fill();
        g.stroke();
        g.fillStyle = '#f1d18c';
        g.beginPath();
        g.arc(0, size * 0.49, size * 0.13, 0, TAU);
        g.fill();
        g.strokeStyle = '#ffebb8';
        g.lineWidth = 1.5;
        g.beginPath();
        g.moveTo(-size * 0.2, -size * 0.4);
        g.lineTo(-size * 0.3, size * 0.18);
        g.stroke();
    }

/* === src/content/weapons/summons-and-whips-art.js === */
/* content/weapons/summons-and-whips-art.js — Procedural Canvas 2D art for expansion summons and whips. */
'use strict';

function drawMinion(m, g, scale) {
        g.save();
        g.scale(scale || 1, scale || 1);
        var age = m.age || 0,
            kind = m.kind;
        g.lineCap = 'round';
        g.lineJoin = 'round';
        g.lineWidth = 2;
        if (kind === 'slime') {
            var squash = (m.hop || 0) < 0.12 ? 1.22 : 1 - 0.13 * Math.sin((m.hop || 0) * Math.PI);
            g.scale(squash, 1 / squash);
            g.fillStyle = '#2e7147';
            g.strokeStyle = '#cbffb0';
            g.beginPath();
            g.moveTo(-15, 9);
            g.bezierCurveTo(-19, -6, -11, -17, 0, -16);
            g.bezierCurveTo(12, -17, 20, -4, 15, 9);
            g.quadraticCurveTo(0, 15, -15, 9);
            g.fill();
            g.stroke();
            g.fillStyle = 'rgba(124,242,135,.72)';
            g.beginPath();
            g.ellipse(-2, -5, 10, 7, -0.25, 0, TAU);
            g.fill();
            g.fillStyle = '#ecffd8';
            g.fillRect(-7, -5, 3, 4);
            g.fillRect(5, -5, 3, 4);
            g.strokeStyle = '#173e28';
            g.beginPath();
            g.arc(0, 0, 4, 0.1, Math.PI - 0.1);
            g.stroke();
            g.fillStyle = '#fff';
            g.beginPath();
            g.ellipse(-7, -10, 4, 2, -0.4, 0, TAU);
            g.fill();
        } else if (kind === 'finch') {
            g.rotate((m.perched ? 0 : m.angle || 0) + Math.sin(age * 0.2) * 0.08);
            g.fillStyle = '#674235';
            g.strokeStyle = '#ffe3b1';
            g.beginPath();
            g.ellipse(0, 0, 12, 8, 0, 0, TAU);
            g.fill();
            g.stroke();
            g.fillStyle = '#e8a671';
            g.beginPath();
            g.ellipse(5, -5, 7, 6, 0, 0, TAU);
            g.fill();
            g.stroke();
            g.fillStyle = '#fde2a6';
            g.beginPath();
            g.moveTo(12, -5);
            g.lineTo(19, -2);
            g.lineTo(12, 1);
            g.fill();
            g.fillStyle = '#322524';
            g.beginPath();
            g.arc(8, -6, 1.6, 0, TAU);
            g.fill();
            g.strokeStyle = '#ffc08d';
            g.lineWidth = 4;
            var wing = m.perched || m.attackState === 'tuck' ? 2 : 11 + Math.sin(age * 0.65) * 8;
            g.beginPath();
            g.moveTo(-2, -2);
            g.quadraticCurveTo(-15, -wing, -20, -wing * 0.45);
            g.moveTo(-6, 2);
            g.lineTo(-18, 8);
            g.stroke();
        } else if (kind === 'hornet') {
            var wingHeight = 12 + Math.sin(age * 0.8) * 6;
            g.fillStyle = 'rgba(218,252,220,.54)';
            g.strokeStyle = '#edffe1';
            g.beginPath();
            g.ellipse(-4, -wingHeight, 12, 5, -0.65, 0, TAU);
            g.ellipse(7, -wingHeight + 2, 12, 5, 0.65, 0, TAU);
            g.fill();
            g.stroke();
            g.fillStyle = '#9b9c38';
            g.strokeStyle = '#f5ff9b';
            g.beginPath();
            g.ellipse(0, 0, 13, 8, 0, 0, TAU);
            g.fill();
            g.stroke();
            g.fillStyle = '#343723';
            g.fillRect(-5, -7, 4, 14);
            g.fillRect(3, -7, 4, 14);
            g.fillStyle = '#eaffb8';
            g.beginPath();
            g.arc(11, -1, 4, 0, TAU);
            g.fill();
            g.fillStyle = '#171e18';
            g.fillRect(12, -3, 2, 2);
            g.strokeStyle = '#d8ec77';
            g.beginPath();
            g.moveTo(-11, 2);
            g.lineTo(-19, 7);
            g.moveTo(-6, 8);
            g.lineTo(-10, 14);
            g.moveTo(5, 8);
            g.lineTo(9, 14);
            g.stroke();
        } else if (kind === 'imp') {
            var flap = Math.sin(age * 0.5) * 7;
            g.fillStyle = '#77283f';
            g.strokeStyle = '#ffb16d';
            for (var wingSide = -1; wingSide <= 1; wingSide += 2) {
                g.beginPath();
                g.moveTo(wingSide * 6, 0);
                g.lineTo(wingSide * 25, -16 + flap);
                g.lineTo(wingSide * 21, 3 + flap);
                g.lineTo(wingSide * 13, -2);
                g.closePath();
                g.fill();
                g.stroke();
            }
            g.fillStyle = '#c25249';
            g.beginPath();
            g.ellipse(0, 1, 9, 12, 0, 0, TAU);
            g.fill();
            g.stroke();
            g.fillStyle = '#ebcf9a';
            g.beginPath();
            g.moveTo(-7, -8);
            g.lineTo(-9, -20);
            g.lineTo(-2, -11);
            g.moveTo(7, -8);
            g.lineTo(9, -20);
            g.lineTo(2, -11);
            g.fill();
            g.fillStyle = '#fff49b';
            g.fillRect(-5, -5, 3, 3);
            g.fillRect(3, -5, 3, 3);
            g.strokeStyle = '#ffad68';
            g.beginPath();
            g.moveTo(5, 9);
            g.bezierCurveTo(17, 17, 24, 10, 19, 6);
            g.stroke();
            if (m.fireAnim > 0) {
                g.fillStyle = '#ffe895';
                g.beginPath();
                g.arc(0, 5, 3 + Math.sin(age) * 1.5, 0, TAU);
                g.fill();
            }
            if (m.impWindup > 0) {
                var kindle = 1 - m.impWindup / 8;
                g.save();
                g.rotate(m.attackAim || 0);
                g.strokeStyle = '#ffe3a0';
                g.lineWidth = 1.2;
                g.beginPath();
                g.arc(18, 0, 5 + kindle * 6, -1.5, 1.5);
                g.stroke();
                g.fillStyle = '#fff3b7';
                g.beginPath();
                g.arc(18, 0, 2 + kindle * 3, 0, TAU);
                g.fill();
                for (var ember = 0; ember < 3; ember++) {
                    var ea = age * 0.15 + (ember * TAU) / 3;
                    g.fillStyle = '#ffae73';
                    g.beginPath();
                    g.arc(18 + Math.cos(ea) * 9, Math.sin(ea) * 9, 1.4, 0, TAU);
                    g.fill();
                }
                g.restore();
            }
        } else if (kind === 'blade') {
            g.rotate(m.angle || 0);
            g.fillStyle = '#1e5874';
            g.strokeStyle = '#defaff';
            g.beginPath();
            g.moveTo(22, 0);
            g.lineTo(3, -6);
            g.lineTo(-9, -3);
            g.lineTo(-9, 3);
            g.lineTo(3, 6);
            g.closePath();
            g.fill();
            g.stroke();
            g.fillStyle = '#bbecff';
            g.beginPath();
            g.moveTo(21, 0);
            g.lineTo(1, -4);
            g.lineTo(-6, 0);
            g.closePath();
            g.fill();
            g.strokeStyle = '#daafff';
            g.lineWidth = 4;
            g.beginPath();
            g.moveTo(-10, -8);
            g.lineTo(-10, 8);
            g.moveTo(-10, 0);
            g.lineTo(-20, 0);
            g.stroke();
            g.fillStyle = '#fff';
            g.beginPath();
            g.arc(-19, 0, 2, 0, TAU);
            g.fill();
        } else if (kind === 'dragon') {
            g.rotate(m.angle || 0);
            g.fillStyle = '#54416c';
            g.strokeStyle = '#bda0e0';
            g.lineWidth = 2;
            g.beginPath();
            g.moveTo(-13, 0);
            g.bezierCurveTo(-11, -15, 6, -16, 18, -5);
            g.lineTo(25, 0);
            g.lineTo(17, 8);
            g.lineTo(4, 12);
            g.lineTo(-10, 8);
            g.closePath();
            g.fill();
            g.stroke();
            g.fillStyle = '#f2e4c9';
            g.strokeStyle = '#6b577b';
            g.lineWidth = 1.5;
            g.beginPath();
            g.moveTo(-11, -2);
            g.lineTo(-7, -11);
            g.lineTo(4, -13);
            g.lineTo(15, -7);
            g.lineTo(23, 0);
            g.lineTo(16, 3);
            g.lineTo(13, 9);
            g.lineTo(5, 8);
            g.lineTo(0, 11);
            g.lineTo(-9, 6);
            g.closePath();
            g.fill();
            g.stroke();
            g.fillStyle = '#29202e';
            g.beginPath();
            g.ellipse(5, -3, 5, 4, -0.2, 0, TAU);
            g.fill();
            g.fillStyle = '#cca7ff';
            g.beginPath();
            g.arc(7, -3, 2.3 + Math.sin(age * 0.2) * 0.3, 0, TAU);
            g.fill();
            g.fillStyle = '#fff3e0';
            g.beginPath();
            g.arc(8, -3, 1, 0, TAU);
            g.fill();
            g.strokeStyle = '#f7e7cd';
            g.lineWidth = 3;
            g.beginPath();
            g.moveTo(-6, -8);
            g.lineTo(-15, -16);
            g.lineTo(-5, -13);
            g.moveTo(-4, 7);
            g.lineTo(-12, 14);
            g.stroke();
            g.strokeStyle = '#382b43';
            g.lineWidth = 1.4;
            g.beginPath();
            g.moveTo(10, 3);
            g.lineTo(20, 2);
            g.moveTo(13, 3);
            g.lineTo(13, 6);
            g.moveTo(17, 2);
            g.lineTo(17, 5);
            g.stroke();
            g.fillStyle = '#ebdcc2';
            g.beginPath();
            g.moveTo(19, 1);
            g.lineTo(22, 9);
            g.lineTo(23, 0);
            g.fill();
        }
        g.restore();
    }


function drawExpansionMinions(p, g) {
        if (!p.minions) return;
        for (var i = 0; i < p.minions.length; i++) {
            var m = p.minions[i];
            if (!isWorldVisible(m.x, m.y, 180)) continue;
            g.save();
            g.globalAlpha = Math.min(1, m.life / 90);
            if (m.kind === 'dragon') {
                var bones = m.bones || [];
                g.strokeStyle = '#4c355e';
                g.lineWidth = 6;
                g.beginPath();
                g.moveTo(m.x, m.y);
                for (var bp = 0; bp < bones.length; bp++) g.lineTo(bones[bp].x, bones[bp].y);
                g.stroke();
                g.strokeStyle = '#b18acd';
                g.lineWidth = 2;
                g.stroke();
                for (var s = bones.length - 1; s >= 0; s--) {
                    var segment = bones[s],
                        prev = s ? bones[s - 1] : m,
                        sz = 8.5 * (1 - (s / (bones.length + 3)) * 0.6);
                    g.save();
                    g.translate(segment.x, segment.y);
                    g.rotate(Math.atan2(prev.y - segment.y, prev.x - segment.x));
                    g.strokeStyle = s % 2 ? '#efdfc4' : '#d6c7b9';
                    g.lineWidth = 1.9;
                    g.beginPath();
                    g.moveTo(2, -2);
                    g.bezierCurveTo(8, -sz - 3, -5, -sz - 3, -8, -sz * 0.45);
                    g.moveTo(2, 2);
                    g.bezierCurveTo(8, sz + 3, -5, sz + 3, -8, sz * 0.45);
                    g.stroke();
                    g.fillStyle = '#efdfc9';
                    g.fillRect(-2, -2.5, 4, 5);
                    if (s % 3 === 0) {
                        g.fillStyle = '#ba91e0';
                        g.fillRect(-1, -1, 2, 2);
                    }
                    if (s === bones.length - 1) {
                        g.strokeStyle = '#eddec9';
                        g.lineWidth = 2.5;
                        g.beginPath();
                        g.moveTo(-2, 0);
                        g.bezierCurveTo(-12, 0, -19, -3, -16, -12);
                        g.stroke();
                        g.fillStyle = '#c1a1e4';
                        g.beginPath();
                        g.moveTo(-16, -12);
                        g.lineTo(-20, -8);
                        g.lineTo(-13, -9);
                        g.fill();
                    }
                    g.restore();
                }
            } else if (m.trail && m.trail.length > 1) {
                g.strokeStyle = WEAPON_DEFS[m.weaponId].color;
                g.lineWidth = m.kind === 'blade' ? 4 : 2;
                g.globalAlpha *= 0.27;
                g.beginPath();
                for (var t = m.trail.length - 1; t >= 0; t--) {
                    var point = m.trail[t];
                    if (t === m.trail.length - 1) g.moveTo(point.x, point.y);
                    else g.lineTo(point.x, point.y);
                }
                g.stroke();
                g.globalAlpha = Math.min(1, m.life / 90);
            }
            if (m.kind === 'slime') {
                g.fillStyle = 'rgba(9,17,20,.26)';
                g.beginPath();
                g.ellipse(m.x, m.y + 10, 15, 5, 0, 0, TAU);
                g.fill();
            }
            g.translate(m.x, m.y - (m.lift || 0));
            drawMinion(m, g, 1);
            g.restore();
        }
        if (
            p.minions.some(function (m) {
                return m.kind === 'finch' && m.perched;
            })
        ) {
            g.save();
            g.translate(p.x, p.y - 24);
            g.strokeStyle = '#b89258';
            g.lineWidth = 2;
            g.beginPath();
            g.ellipse(0, 0, 22, 6, 0, 0, TAU);
            g.stroke();
            for (var n = 0; n < 5; n++) {
                g.beginPath();
                g.moveTo(-18 + n * 8, -5 + (n % 2) * 2);
                g.lineTo(-10 + n * 8, 4);
                g.stroke();
            }
            g.restore();
        }
        // Small capacity pips stay close to the knight, with life as a clean arc.
        if (p.minions.length) {
            g.save();
            g.translate(p.x, p.y + (hasAccessory(p, 'cloudBottle') ? 39 : 27));
            for (var pip = 0; pip < summonCapacity(p); pip++) {
                g.fillStyle =
                    pip < summonSlots(p)
                        ? p.minions.some(function (m) {
                              return m.kind === 'dragon';
                          })
                            ? '#d7c2ff'
                            : '#94eaff'
                        : '#30474f';
                g.beginPath();
                g.arc((pip - (summonCapacity(p) - 1) / 2) * 8, 0, 2.2, 0, TAU);
                g.fill();
            }
            g.restore();
        }
    }


function drawExpansionWhips(p, g) {
        if (!p.whips) return;
        g.save();
        g.lineCap = 'round';
        g.lineJoin = 'round';
        for (var i = 0; i < p.whips.length; i++) {
            var whip = p.whips[i],
                points = whip.points || whipPoints(p, whip, whip.age),
                fire = whip.weaponId === 'firecracker',
                color = WEAPON_DEFS[whip.weaponId].color;
            g.strokeStyle = fire ? 'rgba(255,83,38,.2)' : 'rgba(142,226,83,.16)';
            g.lineWidth = fire ? 14 : 10;
            g.beginPath();
            for (var j = 0; j < points.length; j++) {
                var pt = points[j];
                if (j) g.lineTo(pt.x, pt.y);
                else g.moveTo(pt.x, pt.y);
            }
            g.stroke();
            g.strokeStyle = fire ? '#7a3429' : '#315d35';
            g.lineWidth = 5;
            g.stroke();
            g.strokeStyle = color;
            g.lineWidth = 2.5;
            g.stroke();
            g.strokeStyle = fire ? '#fff5c0' : '#deffb5';
            g.lineWidth = 1;
            g.stroke();
            for (var k = 2; k < points.length; k += 2) {
                var tip = points[k],
                    prev = points[k - 1],
                    a = Math.atan2(tip.y - prev.y, tip.x - prev.x);
                g.save();
                g.translate(tip.x, tip.y);
                g.rotate(a);
                if (fire) {
                    g.fillStyle = k % 4 ? '#ffae5b' : '#fff0b1';
                    g.beginPath();
                    g.moveTo(-6, 0);
                    g.quadraticCurveTo(-8, -9, 2, -5);
                    g.lineTo(7, 0);
                    g.quadraticCurveTo(-3, 5, -6, 0);
                    g.fill();
                } else {
                    g.fillStyle = '#b8dd87';
                    g.beginPath();
                    g.moveTo(0, 0);
                    g.lineTo(-3, -10);
                    g.lineTo(4, -5);
                    g.closePath();
                    g.fill();
                    g.strokeStyle = '#e2f3c1';
                    g.lineWidth = 1;
                    g.beginPath();
                    g.moveTo(0, 0);
                    g.lineTo(0, -7);
                    g.stroke();
                    if (k % 4 === 2) {
                        g.fillStyle = '#f2cfda';
                        for (var petal = 0; petal < 4; petal++) {
                            g.rotate(Math.PI / 2);
                            g.beginPath();
                            g.ellipse(0, -3, 2, 3, 0, 0, TAU);
                            g.fill();
                        }
                        g.fillStyle = '#fff3cf';
                        g.beginPath();
                        g.arc(0, 0, 1.5, 0, TAU);
                        g.fill();
                    }
                }
                g.restore();
            }
            var end = points[15];
            g.fillStyle = fire ? '#fff0a8' : '#e2ffc6';
            g.beginPath();
            g.arc(end.x, end.y, fire ? 4.5 : 3.5, 0, TAU);
            g.fill();
        }
        g.restore();
        for (var ei = 0; ei < enemies.length; ei++) {
            var e = enemies[ei];
            if (e.dead || !(e.summonTagTime > 0) || !isWorldVisible(e.x, e.y, 50)) continue;
            g.save();
            if (e.summonTagKind === 'snapthorn') {
                g.translate(e.x, e.y);
                g.rotate(visualTick * 0.008);
                g.globalAlpha = 0.28 + Math.min(1, (e.briarBloomPulse || 0) / 24) * 0.22;
                g.strokeStyle = '#bad889';
                g.lineWidth = 1.3;
                var bloomR = e.radius + 7;
                for (var bs = 0; bs < 5; bs++) {
                    g.rotate(TAU / 5);
                    g.beginPath();
                    g.moveTo(bloomR, 0);
                    g.quadraticCurveTo(bloomR + 12, -7, bloomR + 14, 0);
                    g.quadraticCurveTo(bloomR + 12, 7, bloomR, 0);
                    g.stroke();
                }
                g.globalAlpha = 0.82;
                g.fillStyle = '#f0c8d8';
                g.beginPath();
                g.arc(0, -e.radius - 13, 3, 0, TAU);
                g.fill();
            } else {
                g.translate(e.x, e.y - e.radius - 12);
                g.rotate(Math.PI / 4);
                g.strokeStyle = e.firecrackerBrand ? '#ffb16a' : '#b3f5a4';
                g.lineWidth = 2;
                g.strokeRect(-4, -4, 8, 8);
                if (e.firecrackerBrand) {
                    g.fillStyle = '#fff5bb';
                    g.fillRect(-1, -1, 2, 2);
                }
            }
            g.restore();
        }
    }

/* === src/content/weapons/heritage-forged-art.js === */
/* Heritage forged art and audio */

/* --- src/content/weapons/heritage-forged-art.js --- */
/* Original silhouettes and material upgrades for the Forged Four. Presentation only: no combat rules or UI changes. */
'use strict';
function installHeritageForgedArt() {
    if (runtime.heritageForgedArt) return;
    var C = {ink:'#211a35', copper:'#dc8962', gold:'#ffcf72', cream:'#fff1cf', teal:'#52e5d2',
        purple:'#65558f', dark:'#38304f', ruby:'#f35d70', orange:'#ff8b48', ice:'#9cecff'};
    var reduced = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : {matches:false};
    function detail() { return runtimeSettings.graphicsParticles !== 'off'; }
    function path(g, p) {
        g.beginPath(); p.forEach(function(v,i){if(i)g.lineTo(v[0],v[1]);else g.moveTo(v[0],v[1]);});
    }
    function poly(g,p,fill,edge,width) {
        path(g,p); g.closePath(); g.fillStyle=fill; g.fill();
        if(edge!==false){g.strokeStyle=edge||C.ink;g.lineWidth=width||1.8;g.stroke();}
    }
    function line(g,p,color,width) {path(g,p);g.strokeStyle=color;g.lineWidth=width||1.5;g.stroke();}
    function gem(g,x,y,rx,ry,fill,edge) {
        poly(g,[[x-rx,y],[x,y-ry],[x+rx,y],[x,y+ry]],fill,edge);
    }
    function disc(g,x,y,r,fill,edge,width) {
        g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=fill;g.fill();
        if(edge){g.strokeStyle=edge;g.lineWidth=width||1.5;g.stroke();}
    }
    function arc(g,x,y,r,a,b,c,w) {g.beginPath();g.arc(x,y,r,a,b);g.strokeStyle=c;g.lineWidth=w;g.stroke();}
    function star(g,x,y,r,c) {
        poly(g,[[x-r,y],[x-r*.22,y-r*.22],[x,y-r],[x+r*.22,y-r*.22],
            [x+r,y],[x+r*.22,y+r*.22],[x,y+r],[x-r*.22,y+r*.22]],c,false);
    }
    function bolt(g,x,y,xx,yy,c,w,bend) {
        var dx=xx-x,dy=yy-y,d=Math.hypot(dx,dy)||1,k=bend||4;
        line(g,[[x,y],[x+dx*.3-dy/d*k,y+dy*.3+dx/d*k],
            [x+dx*.52+dy/d*k*.5,y+dy*.52-dx/d*k*.5],[xx,yy]],c,w);
    }
    function setup(g) {g.shadowBlur=0;g.lineJoin='round';g.lineCap='round';}
    function glow(g,c,n) {g.shadowColor=c;g.shadowBlur=(runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off')?n:0;}
    function pop(u) {return Math.min(1,u*6)*(1-u);}
    function magazineTravel(u) {return u<.28?u/.28:u<.5?1:u<.8?1-(u-.5)/.3:0;}
    // Capture the uploaded version's renderers so Level 1 remains exactly as supplied.
    var originals={};
    ['rustPistol','scattergun','ironCleaver','emberWand'].forEach(function(id){originals[id]=runtime.weapons.heldRenderer(WEAPON_DEFS[id]);});
    var M={black:'#30353c',steel:'#606a73',edge:'#bdc8ce',ink:'#202329',brass:'#bda36c',hot:'#ffbc69'};
    function rect(g,x,y,w,h,fill,edge){g.fillStyle=fill;g.fillRect(x,y,w,h);g.strokeStyle=edge||M.ink;g.lineWidth=1.5;g.strokeRect(x,y,w,h);}
    function original(w,g,s){if((w.level||1)>1)return false;originals[w.id].draw(w,g,s);return true;}
    function pistol(w,g,s){
        if(original(w,g,s))return;
        var lv=w.level||1,metal=lv>=3,final=lv>=5,f=s.classic||{},u=f.reloadProgress||0;
        var extension=final?4:metal?2:0,end=33+extension;
        g.save();setup(g);
        // The same compact block, brass muzzle and straight grip as the original pistol.
        rect(g,6,-5,24+extension,9,metal?M.steel:'#64615c');
        rect(g,11,4,7,11,metal?M.black:'#7c593a');
        rect(g,27+extension,-3,6,5,final?'#d7b775':M.brass);
        line(g,[[8,-4],[final?24:18,-4]],metal?M.edge:'#eee0a5',1.5);
        if(metal){
            line(g,[[12,6],[12,12]],'#727d84',1);
            var focus=f.duelist&&gameTimeMs<=f.duelist.until?f.duelist.hits:0;
            for(var i=0;i<3;i++){g.fillStyle=focus>i?'#fff0bd':'#a08c60';g.fillRect(11+i*5,-1,2,2);}
            if(final)line(g,[[7,3],[29,3]],'#d7b775',1.2);
        }else rect(g,11,11,7,3,M.black);
        if(f.reloadRemaining>0){
            if(metal){
                var travel=magazineTravel(u);
                if(u<.8){g.save();g.translate(15-5*travel,19+18*travel);g.rotate(-.35*travel);
                    rect(g,-2.5,-5,5,10,M.black);g.fillStyle=M.brass;g.fillRect(-1.5,-6,3,2);g.restore();}
            }else{
                var mag=classicReloadMotion(f,w);
                if(mag.visible){g.save();g.translate(13.5+mag.x,14+mag.y);g.rotate(mag.angle);
                    rect(g,-2.5,-1,5,8,M.black);g.fillStyle=M.brass;g.fillRect(-1.5,-2,3,2);g.restore();}
            }
            var rack=Math.sin(clamp((u-.8)/.2,0,1)*Math.PI)*3;
            if(rack>0){rect(g,7-rack,-5,19,3,'#87939a');}
        }
        if(f.muzzleMs>0){
            poly(g,[[end+1,-2],[end+8,-4],[end+5,0],[end+9,3],[end+1,2]],'#ffe0a0',false);
            line(g,[[end+2,0],[end+8,0]],'#fff7df',1.4);
        }g.restore();
    }
    function scatter(w,g,s){
        if(original(w,g,s))return;
        var lv=w.level||1,metal=lv>=3,final=lv>=5,f=s.classic||{},u=f.reloadRemaining>0?f.reloadProgress:0;
        var extra=final?3:metal?1:0;
        g.save();setup(g);
        // Keep the original stock, two short barrel masses and sliding fore-end.
        poly(g,[[3,-4],[18,-5],[20,4],[11,7],[3,6]],metal?M.black:'#795235',M.ink,1.5);
        rect(g,16,-6,22+extra,5,metal?'#626e78':'#656a6d');
        rect(g,19,1,17+extra,4,'#3d444b');
        rect(g,36+extra,-7,6,8,M.black);
        line(g,[[18,-5],[metal?34:27,-5]],'#b1bec6',1);
        var pull=f.pumpRemaining>0?(metal?4:8)*Math.sin((f.pumpProgress||0)*Math.PI):0;
        rect(g,25-pull,2,10,6,metal?'#4d565e':'#a66d3b');
        if(metal){
            var travel=u?(u<.3?u/.3:u<.55?1:Math.max(0,(.88-u)/.33)):0;
            g.save();g.translate(27-7*travel,5+18*travel);g.rotate(-.4*travel);
            rect(g,-3.5,0,7,12,M.black);line(g,[[-1,3],[-1,9]],'#7f8b93',1);
            if(final){g.fillStyle=M.brass;g.fillRect(-3,9,6,2);}g.restore();
            line(g,[[6,-2],[15,-3]],'#69757d',1.3);
            rect(g,37+extra,-6,2,6,final?M.brass:'#89979e');
            if(final){
                g.fillStyle=M.hot;g.fillRect(27,-3,3,1.6);g.fillRect(32,-3,3,1.6);
                line(g,[[20,3],[34,3]],'#c29052',1);
            }
        }else{
            rect(g,7,3,6,3,M.black);
            if(f.reloadRemaining>0){var shell=classicReloadMotion(f,w);if(shell.visible){g.save();g.translate(20+shell.x,9+shell.y);g.rotate(shell.angle);rect(g,-3.5,-1.5,7,3,'#c88146');g.fillStyle='#ffe1a3';g.fillRect(2,-1.5,1.5,3);g.restore();}}
        }
        if(f.muzzleMs>0){var end=42+extra;poly(g,[[end,-3],[end+10,-6],[end+7,0],[end+12,4],[end,2]],'#ffbc69',false);line(g,[[end,0],[end+8,0]],'#fff0c2',2);}
        g.restore();
    }
    function cleaver(w,g,s){
        if(original(w,g,s))return;
        var lv=w.level||1,metal=lv>=3,final=lv>=5,st=runtime.thunderEvolution.state(w);
        g.save();setup(g);
        rect(g,5,-3,23,6,metal?M.black:'#765132');
        if(metal){line(g,[[7,-2],[22,-2]],'#7a8991',1);rect(g,23,-4,4,8,'#717d85');}
        else rect(g,21,-3,5,6,M.black);
        // Preserve the asymmetrical butcher blade and its recognizable round hole.
        poly(g,final?[[25,-6],[38,-16],[50,-10],[47,13],[31,15]]:
            [[25,-5],[38,-14],[48,-9],[45,11],[31,13]],metal?'#b5c1c8':'#bdc3c7',M.ink,1.8);
        if(metal){
            line(g,final?[[26,-5],[38,-15],[48,-10]]:[[26,-4],[38,-13],[46,-9]],'#4d5b65',2.6);
            line(g,final?[[48,-6],[45,12],[32,14]]:[[46,-5],[43,10],[32,12]],'#ecf3f4',1.6);
            line(g,[[36,-8],[32,-1],[37,-2],[34,5]],st.ready?'#e0fbff':'#69c5ed',1.6);
            if(final)for(var i=0;i<3;i++){g.fillStyle=st.ready||st.thunderCharges>i?'#bdefff':'#4e626e';g.fillRect(23.5,-3+i*2.5,2.5,1.5);}
        }
        disc(g,final?41:39,final?5:4,3,'#4c555c');
        g.restore();
    }
    function wand(w,g,s){
        if(original(w,g,s))return;
        var lv=w.level||1,metal=lv>=3,final=lv>=5,t=s.tick||0;
        g.save();setup(g);
        rect(g,5,-2,26,4,metal?M.black:'#65412d');
        line(g,[[7,-1],[27,-1]],metal?'#929fa6':'#99734c',.8);
        rect(g,25,-3,3,6,metal?'#8a969e':'#bc8d52');
        if(metal){rect(g,9,-2,3,4,'#65737c');if(final){rect(g,19,-3,3,6,'#89969d');line(g,[[29,-5],[31,-7]],M.brass,2);line(g,[[29,5],[31,7]],M.brass,2);}}
        else rect(g,9,-2,3,4,M.black);
        // Keep the original living orange flame, with modest growth rather than a new head.
        g.save();g.translate(35,0);g.scale(final?1.16:metal?1.07:1,final?1.16:metal?1.07:1);g.translate(-35,0);
        var pulse=.5+.5*Math.sin(t*.12),flicker=reduced.matches?0:Math.sin(t*.19)*1.1;
        glow(g,'#ff8b3d',3);
        g.fillStyle='#ff6b35';g.beginPath();g.moveTo(29,0);g.quadraticCurveTo(33,-12-flicker,39,-3);g.quadraticCurveTo(44+flicker,5,34,11);g.quadraticCurveTo(28,6,29,0);g.fill();
        g.shadowBlur=0;g.fillStyle='#ffb142';g.beginPath();g.moveTo(31,3);g.quadraticCurveTo(34,-5,37,0);g.quadraticCurveTo(40,5,34,8);g.closePath();g.fill();
        disc(g,35,2,2+1.2*pulse,'#fff3b0');g.restore();g.restore();
    }
    runtime.defineHeldWeaponRenderer('duelistPistol',{bounds:{minX:3,minY:-7,maxX:39,maxY:18},draw:pistol});
    runtime.defineHeldWeaponRenderer('furnaceBreaker',{bounds:{minX:1,minY:-9,maxX:47,maxY:19},draw:scatter});
    runtime.defineHeldWeaponRenderer('thunderForgeCleaver',{bounds:{minX:3,minY:-18,maxX:52,maxY:17},draw:cleaver});
    runtime.defineHeldWeaponRenderer('phoenixForgeBranch',{bounds:{minX:3,minY:-15,maxX:47,maxY:15},draw:wand});

    runtime.heritageForgedArt={ids:['rustPistol','scattergun','ironCleaver','emberWand'],presentationOnly:true,originalEffects:true};
}

/* --- src/content/weapons/heritage-forged-audio.js --- */
/* Connect distinct evolution sounds to existing attack events, without changing their rules. */
'use strict';
function installHeritageForgedAudio(){
    if(runtime.heritageForgedAudio)return;
    var originalSfx=sfx,oldMastery=runtime.masteryAudio;
    var thunder={thunderForgeReady:'stormReady',thunderForgeBurst:'stormBurst',thunderForgeFork:'stormFork'};
    sfx=function(kind){
        if(thunder[kind])return runtime.weaponAudio.action('ironCleaver',thunder[kind],.8);
        return originalSfx.apply(this,arguments);
    };
    runtime.masteryAudio=function(kind){
        if(kind==='kindling')return runtime.weaponAudio.action('emberWand','phoenixRelease',.75);
        if(kind==='sun')return runtime.weaponAudio.action('emberWand','phoenixIgnite',.7);
        if(oldMastery)return oldMastery.apply(this,arguments);
    };
    function hook(type,id,sounds){
        var native=runtime.content.effectModels[type];
        runtime.defineEffectModel(type,Object.assign({},native,{update:function(e,step){
            if(!e.heritageSoundPlayed&&sounds[e.kind]){
                e.heritageSoundPlayed=true;
                if(isWorldVisible(e.x,e.y,120))runtime.weaponAudio.action(id,sounds[e.kind],e.kind==='rupture'?.42:.65);
            }
            return native.update.apply(this,arguments);
        }}));
    }
    hook('duelistFlourish','rustPistol',{focus:'oathFocus',last:'lastWord',ready:'focusReady'});
    hook('furnaceBloom','scattergun',{impact:'furnaceBurst',rupture:'faultline'});
    runtime.heritageForgedAudio={ids:['rustPistol','scattergun','ironCleaver','emberWand'],variations:3};
}

/* === src/content/weapons/legendary-art-184.js === */
/* Legendary 1.8.4 weapon art and audio */

/* --- src/content/weapons/legendary-art-184.js --- */
/* 1.8.5 native legendary presentation & zero-loss offscreen sprite/glow cache.
 * Defines each heldWeaponRenderer, projectileRenderer, effectModel, and fieldModel once
 * without monkey-patching.
 *
 * Smoothness guarantee:
 * - Zero frame quantization (no 8-step `Math.floor(age * 8)` or `Math.floor(frameCount / 6)` 10fps stepping).
 * - Rigid reusable sub-sprites (projectiles, sun wheels, seraph halos, crescents, chrono gears, dial rings)
 *   and radial glow stamps (`drawGlowStamp185`) are pre-baked once into cropped offscreen canvases.
 * - Dynamic expansion, rotation, orbit angles, bowstring draw, pendulum swing, and alpha fade are evaluated
 *   continuously on every display frame (60Hz / 90Hz / 120Hz / Unlimited) with sub-frame interpolation.
 */
'use strict';
DKBoot.add(170, 'legendary-art-184', function () {
    var INK = '#100a19', SUN = '#f1c40f', WHITE = '#ffffff', VIOLET = '#a45cff', BLUE = '#8fc7ff', LILAC = '#d9b3ff', CYAN = '#70e6ff', CRIMSON = '#ff3b4e', COBALT = '#2e9aff';

    function weaponFxLevel(id) {
        return id && runtime.weapons && typeof runtime.weapons.effectLevel === 'function'
            ? runtime.weapons.effectLevel(id)
            : (runtimeSettings.weaponGraphicsDefault || 'max');
    }
    function weaponGlowScale(sourceId) {
        var wfx = weaponFxLevel(sourceId);
        if (wfx === 'minimal' || !runtimeSettings.graphicsGlow || runtimeSettings.graphicsWeaponGlow === 'off') return 0;
        var forcedMax = !!(sourceId && runtimeSettings.weaponGraphics && runtimeSettings.weaponGraphics[sourceId] === 'max');
        if (forcedMax) return 1;
        if (wfx === 'reduced' || runtimeSettings.graphicsWeaponGlow === 'reduced') return 0.45;
        return 1;
    }
    function weaponGrowFactor(sourceId) {
        var wfx = weaponFxLevel(sourceId);
        var mode = runtimeSettings.graphicsWeaponGrow || 'on';
        if (mode === 'off' || wfx === 'minimal') return 0;
        if (mode === 'reduced' || wfx === 'reduced') return 0.4;
        return 1;
    }
    function detail(sourceId) {
        var wfx = weaponFxLevel(sourceId);
        if (wfx === 'minimal' || runtimeSettings.graphicsWeaponAuras === 'minimal') return false;
        if (wfx === 'max' && runtimeSettings.weaponGraphics && runtimeSettings.weaponGraphics[sourceId] === 'max') return true;
        return runtimeSettings.graphicsParticles !== 'off';
    }
    function amount(full, small, sourceId) {
        var wfx = weaponFxLevel(sourceId);
        if (wfx === 'reduced' || runtimeSettings.graphicsWeaponAuras === 'reduced') return small;
        if (wfx === 'max' && runtimeSettings.weaponGraphics && runtimeSettings.weaponGraphics[sourceId] === 'max') return full;
        return runtimeSettings.graphicsParticles === 'full' ? full : small;
    }
    function useTileCache() {
        return runtimeSettings.graphicsSpriteCache !== false;
    }
    /* Sub-frame interpolation fraction (0..1) so 60Hz simulation objects render smoothly at 60/90/120/Unlimited Hz */
    function renderSubStep() {
        if (typeof gameActive !== 'undefined' && gameActive && !gamePaused && !inventoryOpen && !shopMode && typeof timeRemainder18 === 'number' && typeof TIME_STEP18 === 'number' && TIME_STEP18 > 0) {
            return clamp(timeRemainder18 / TIME_STEP18, 0, 0.999);
        }
        return 0;
    }
    function time() {
        return typeof visualTick === 'number' && Number.isFinite(visualTick) ? visualTick : (performance.now() / 16.6667);
    }
    function smoothStepEase(t) {
        t = clamp(t, 0, 1);
        return t * t * (3 - 2 * t);
    }
    function easeOutCubic(t) {
        t = clamp(t, 0, 1);
        return 1 - Math.pow(1 - t, 3);
    }
    function line(g, p, c, w) {
        g.beginPath();
        for (var i = 0; i < p.length; i++) {
            if (i) g.lineTo(p[i][0], p[i][1]);
            else g.moveTo(p[i][0], p[i][1]);
        }
        g.strokeStyle = c;
        g.lineWidth = w || 2;
        g.stroke();
    }
    function poly(g, p, c, edge) {
        g.beginPath();
        for (var i = 0; i < p.length; i++) {
            if (i) g.lineTo(p[i][0], p[i][1]);
            else g.moveTo(p[i][0], p[i][1]);
        }
        g.closePath();
        g.fillStyle = c;
        g.fill();
        if (edge) {
            g.strokeStyle = edge;
            g.lineWidth = 1.5;
            g.stroke();
        }
    }
    function disc(g, x, y, r, c) {
        g.fillStyle = c;
        g.beginPath();
        g.arc(x, y, Math.max(0.01, r), 0, TAU);
        g.fill();
    }
    function arc(g, x, y, r, a, b, c, w) {
        g.strokeStyle = c;
        g.lineWidth = w || 2;
        g.beginPath();
        g.arc(x, y, Math.max(0.01, r), a, b);
        g.stroke();
    }
    function ellipse(g, x, y, rx, ry, c, w, fill) {
        g.beginPath();
        g.ellipse(x, y, Math.max(0.01, rx), Math.max(0.01, ry), 0, 0, TAU);
        if (fill) {
            g.fillStyle = fill;
            g.fill();
        }
        g.strokeStyle = c;
        g.lineWidth = w || 2;
        g.stroke();
    }

    var buildingOffscreenTile = false;
    function glow(g, c, n, sourceId) {
        var scale = weaponGlowScale(sourceId);
        if (scale <= 0) {
            g.shadowBlur = 0;
            return;
        }
        if (!buildingOffscreenTile && useTileCache()) {
            g.shadowBlur = 0;
            return;
        }
        g.shadowColor = c;
        g.shadowBlur = n * scale;
    }
    function setup(g) {
        g.lineCap = 'round';
        g.lineJoin = 'round';
        g.shadowBlur = 0;
    }
    function crescent(g, x, y, r, c) {
        disc(g, x, y, r, c);
        disc(g, x + r * 0.45, y - r * 0.22, r * 0.82, '#17233e');
    }
    function sun(g, r, core, spin) {
        g.save();
        g.rotate(spin || 0);
        for (var i = 0; i < 12; i++) {
            g.rotate(TAU / 12);
            poly(g, [[r * 0.34, -r * 0.065], [r, 0], [r * 0.34, r * 0.065]], i % 3 ? SUN : WHITE);
        }
        disc(g, 0, 0, core || r * 0.25, '#fff8c7');
        arc(g, 0, 0, (core || r * 0.25) + 2, 0, TAU, WHITE, 1.5);
        g.restore();
    }
    function gearWheel(g, r, teeth, color, spin) {
        g.save();
        g.rotate(spin || 0);
        for (var i = 0; i < teeth; i++) {
            g.rotate(TAU / teeth);
            poly(g, [[r * 0.68, -r * 0.12], [r * 1.06, -r * 0.07], [r * 1.06, r * 0.07], [r * 0.68, r * 0.12]], i % 2 ? color : WHITE);
        }
        arc(g, 0, 0, r * 0.72, 0, TAU, color, 2.5);
        arc(g, 0, 0, r * 0.36, 0, TAU, WHITE, 1.5);
        disc(g, 0, 0, r * 0.16, SUN);
        g.restore();
    }

    /* Pre-baked Radial Glow Sprite Cache — replaces expensive per-frame shadowBlur across weapons, effects & fields */
    var glowSprites185 = new Map();
    function getGlowSprite185(color) {
        var key = String(color || '#ffffff').toLowerCase();
        var cached = glowSprites185.get(key);
        if (cached) return cached;
        var s = document.createElement('canvas');
        s.width = s.height = 64;
        var g = s.getContext('2d');
        var grad = g.createRadialGradient(32, 32, 1.5, 32, 32, 30);
        grad.addColorStop(0, key);
        grad.addColorStop(0.28, key);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = grad;
        g.fillRect(0, 0, 64, 64);
        if (glowSprites185.size > 48) {
            glowSprites185.delete(glowSprites185.keys().next().value);
        }
        glowSprites185.set(key, s);
        return s;
    }
    function drawGlowStamp185(g, x, y, radius, color, alpha, sourceId) {
        var scale = weaponGlowScale(sourceId);
        if (scale <= 0 || radius <= 0.5) return;
        var sprite = getGlowSprite185(color);
        var r = radius * (0.52 + 0.28 * scale);
        g.save();
        g.shadowBlur = 0;
        g.globalAlpha *= clamp((alpha == null ? 0.28 : alpha * 0.82) * scale, 0, 1);
        g.drawImage(sprite, x - r, y - r, r * 2, r * 2);
        g.restore();
    }

    /* Held Weapon Renderers — continuous 60-120Hz motion with attack-state reactivity */
    function render_dawnstarCannon(r) {
        var ctx = r.ctx, pulse = r.pulse, v = r.visualTick, TAU = r.TAU, st = r.state || {};
        var kick = st.active ? Math.sin(clamp(st.progress || 0, 0, 1) * Math.PI) : 0;
        ctx.fillStyle = '#3f3522';
        ctx.beginPath();
        ctx.moveTo(3, -9); ctx.lineTo(34, -12); ctx.lineTo(54, -7); ctx.lineTo(61, -3);
        ctx.lineTo(61, 3); ctx.lineTo(54, 7); ctx.lineTo(34, 12); ctx.lineTo(3, 9);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#d59b12'; ctx.fillRect(9, 8, 12, 12);
        ctx.save(); ctx.translate(34, 0); ctx.rotate(v * 0.055 + kick * 0.65);
        ctx.fillStyle = '#f1c40f';
        for (var dsc = 0; dsc < 12; dsc++) {
            ctx.rotate(TAU / 12);
            ctx.fillRect(10, -2, 9 + pulse * 3 + kick * 4, 4);
        }
        ctx.fillStyle = '#fff8c7';
        ctx.beginPath(); ctx.arc(0, 0, 10 + kick * 1.5, 0, TAU); ctx.fill();
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
        ctx.restore();
        ctx.strokeStyle = '#fff1a8'; ctx.lineWidth = 2 + kick;
        ctx.beginPath();
        ctx.moveTo(43, -5 - kick * 1.5); ctx.lineTo(60 + kick * 3, -2);
        ctx.moveTo(43, 5 + kick * 1.5); ctx.lineTo(60 + kick * 3, 2);
        ctx.stroke();
    }
    function render_seraphOrrery(r) {
        var ctx = r.ctx, pulse = r.pulse, v = r.visualTick, TAU = r.TAU, st = r.state || {};
        var flare = st.active ? Math.sin(clamp(st.progress || 0, 0, 1) * Math.PI) : 0;
        ctx.fillStyle = '#795e25'; ctx.fillRect(4, -3, 32, 6);
        ctx.fillStyle = '#f1c40f';
        ctx.beginPath(); ctx.moveTo(31, -8); ctx.lineTo(44, -3); ctx.lineTo(44, 3); ctx.lineTo(31, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.save(); ctx.translate(46, 0); ctx.rotate(v * 0.048 + flare * 0.8);
        for (var seo = 0; seo < 6; seo++) {
            ctx.rotate(TAU / 6);
            ctx.save(); ctx.translate(18 + pulse * 3 + flare * 5, 0); ctx.rotate(-v * 0.095 - flare * 1.1);
            ctx.strokeStyle = seo % 2 ? '#fff' : '#fff0a8'; ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.ellipse(0, 0, 8, 3.5, 0, 0, TAU); ctx.stroke();
            ctx.restore();
        }
        ctx.strokeStyle = '#f1c40f'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(0, 0, 12 + flare * 2, 0, TAU); ctx.stroke();
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(0, 0, 4 + pulse * 2 + flare * 2, 0, TAU); ctx.fill();
        ctx.restore();
    }
    function render_inkboundPrimer_whisperTome_voidScripture_openEyeCodex_rrharall(r) {
        var ctx = r.ctx, w = r.weapon, pulse = r.pulse, v = r.visualTick, TAU = r.TAU, st = r.state || {};
        var ch = (st.player && w.id === 'rrharall' && runtime.legendary184) ? runtime.legendary184.state(st.player, w) : null;
        var chanProg = ch && ch.channeling ? clamp(ch.progress || 0, 0, 1) : (st.active ? Math.sin(clamp(st.progress || 0, 0, 1) * Math.PI) * 0.5 : 0);
        ctx.save(); ctx.translate(28, 0); ctx.rotate(Math.sin(v * 0.045) * (0.07 + chanProg * 0.05));
        ctx.fillStyle = w.id === 'rrharall' ? '#17100a' : '#160c20';
        ctx.strokeStyle = w.color; ctx.lineWidth = 3;
        var pageOpen = chanProg * 3;
        ctx.beginPath(); ctx.moveTo(-21, -15 - pageOpen); ctx.lineTo(-3, -10); ctx.lineTo(0, 14); ctx.lineTo(-21, 10 + pageOpen); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(21, -15 - pageOpen); ctx.lineTo(3, -10); ctx.lineTo(0, 14); ctx.lineTo(21, 10 + pageOpen); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#f8eaff';
        ctx.beginPath(); ctx.ellipse(0, 0, 7 + pulse * 3 + chanProg * 3, 4 + pulse + chanProg * 2, 0, 0, TAU); ctx.fill();
        ctx.fillStyle = w.id === 'rrharall' ? '#f1c40f' : '#09040c';
        ctx.beginPath(); ctx.arc(Math.sin(v * 0.065) * 2.5, Math.cos(v * 0.05) * 0.8, 2.5 + chanProg, 0, TAU); ctx.fill();
        var eyeCount = w.rarity === 'epic' || w.rarity === 'legendary' ? 6 : 3;
        for (var ey = 0; ey < eyeCount; ey++) {
            var eya = ey * TAU / eyeCount + v * (0.035 + chanProg * 0.04);
            var orbitR = 22 + (ey % 2) * 6 + chanProg * 5;
            ctx.fillStyle = ey % 2 ? '#fff' : w.color;
            ctx.beginPath(); ctx.arc(Math.cos(eya) * orbitR, Math.sin(eya) * (15 + (ey % 2) * 4 + chanProg * 3), 2 + chanProg * 0.8, 0, TAU); ctx.fill();
        }
        ctx.restore();
    }
    function render_twineBallista_forkBallista_glassBallista_stormBallista_heavenfallBallista(r) {
        var ctx = r.ctx, w = r.weapon, pulse = r.pulse, v = r.visualTick, TAU = r.TAU, st = r.state || {};
        var pull = clamp(st.chargePull || 0, 0, 1);
        var releaseSnap = st.active ? Math.sin(clamp(st.progress || 0, 0, 1) * Math.PI) : 0;
        var stringX = 46 - pull * 13 + releaseSnap * 4;
        var limbBend = pull * 4 - releaseSnap * 2;
        ctx.fillStyle = '#4d493b'; ctx.fillRect(4, -4, 43, 8);
        ctx.strokeStyle = w.color; ctx.lineWidth = w.rarity === 'legendary' ? 7 : 5;
        ctx.beginPath(); ctx.moveTo(29 - limbBend * 0.5, -22 + limbBend * 0.35); ctx.quadraticCurveTo(57 - limbBend * 0.3, 0, 29 - limbBend * 0.5, 22 - limbBend * 0.35); ctx.stroke();
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(31 - limbBend * 0.5, -20 + limbBend * 0.35); ctx.lineTo(stringX, 0); ctx.lineTo(31 - limbBend * 0.5, 20 - limbBend * 0.35); ctx.stroke();
        if (!st.active || (st.progress || 0) < 0.25) {
            var boltOffset = -pull * 12;
            ctx.fillStyle = w.rarity === 'legendary' ? '#f1c40f' : '#d8eef3';
            ctx.beginPath();
            ctx.moveTo(64 + boltOffset, 0);
            ctx.lineTo(44 + boltOffset, -5);
            ctx.lineTo(48 + boltOffset, 0);
            ctx.lineTo(44 + boltOffset, 5);
            ctx.closePath(); ctx.fill();
        }
        if (w.rarity === 'legendary') {
            ctx.save(); ctx.translate(46, 0); ctx.rotate(v * (0.055 + pull * 0.06));
            for (var hb = 0; hb < 8; hb++) {
                ctx.rotate(TAU / 8);
                ctx.strokeStyle = hb % 2 ? '#fff' : w.color;
                ctx.lineWidth = 1.6 + pull * 0.8;
                ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(20 + pulse * 4 + pull * 7, 0); ctx.stroke();
            }
            ctx.restore();
        }
    }
    function renderGarden(r) {
        var g = r.ctx, v = r.visualTick, p = r.pulse, st = r.state || {};
        var bloomKick = st.active ? Math.sin(clamp(st.progress || 0, 0, 1) * Math.PI) : 0;
        g.fillStyle = '#372e49'; g.fillRect(3, -4, 26, 8);
        g.save(); g.translate(43, 0);
        for (var i = 0; i < 4; i++) {
            var a = v * 0.05 + bloomKick * 0.7 + i * TAU / 4;
            var rx = 15 + p * 3 + bloomKick * 4, ry = 10 + p * 2 + bloomKick * 3;
            g.save();
            g.translate(Math.cos(a) * rx, Math.sin(a) * ry);
            g.rotate(a + Math.PI / 2);
            crescent(g, 0, 0, 5 + bloomKick, i % 2 ? LILAC : BLUE);
            g.restore();
        }
        ellipse(g, 0, 0, 18 + p * 2 + bloomKick * 3, 14 + p + bloomKick * 2, BLUE, 2);
        disc(g, 0, 0, 4 + bloomKick * 1.5, WHITE);
        g.restore();
    }
    function renderChronoPendulum(r) {
        var g = r.ctx, v = r.visualTick, p = r.pulse, st = r.state || {};
        var swingImpact = st.active ? Math.sin(clamp(st.progress || 0, 0, 1) * Math.PI) : 0;
        var swing = Math.sin(v * 0.09) * 0.28 + swingImpact * 0.35 * (st.side || 1);
        g.fillStyle = '#2c3545'; g.fillRect(4, -3.5, 28, 7);
        g.fillStyle = SUN; g.fillRect(28, -6, 6, 12);
        g.save(); g.translate(32, 0); g.rotate(swing);
        line(g, [[0, 0], [16, 0]], '#fff8c7', 2.2);
        g.translate(22, 0);
        gearWheel(g, 12 + p * 1.5 + swingImpact * 2, 8, CYAN, v * 0.065 + swingImpact * 1.2);
        line(g, [[0, 0], [Math.cos(v * 0.11) * 7.5, Math.sin(v * 0.11) * 7.5]], WHITE, 1.8);
        line(g, [[0, 0], [Math.cos(-v * 0.04) * 5.2, Math.sin(-v * 0.04) * 5.2]], SUN, 1.5);
        g.restore();
    }
    function renderCrimsonLaser(r) {
        var g = r.ctx, p = r.pulse, st = r.state || {};
        var ch = (st.player && runtime.legendary184) ? runtime.legendary184.state(st.player, r.weapon) : null;
        var active = ch && ch.channeling ? 1 : (st.active ? Math.sin(clamp(st.progress || 0, 0, 1) * Math.PI) : 0);
        poly(g, [[4, -6], [36, -7], [46, -4], [46, 4], [36, 7], [4, 6]], '#252129', '#120e14');
        g.fillStyle = '#473d4f';
        g.fillRect(10, 5, 10, 8);
        line(g, [[10, -4], [42, -4]], CRIMSON, 2);
        line(g, [[10, 4], [42, 4]], CRIMSON, 2);
        poly(g, [[46, -5], [56, -2.5], [56, 2.5], [46, 5]], CRIMSON, '#120e14');
        disc(g, 55, 0, 3.2 + p * 1.2 + active * 1.8, WHITE);
        arc(g, 55, 0, 5.2 + active * 2.2, 0, TAU, CRIMSON, 1.8);
    }
    function renderCobaltLaser(r) {
        var g = r.ctx, p = r.pulse, st = r.state || {};
        var ch = (st.player && runtime.legendary184) ? runtime.legendary184.state(st.player, r.weapon) : null;
        var ramp = ch && ch.channeling ? clamp(ch.progress || 0, 0, 1) : (st.active ? Math.sin(clamp(st.progress || 0, 0, 1) * Math.PI) * 0.5 : 0);
        poly(g, [[4, -7], [38, -8], [48, -5], [48, 5], [38, 8], [4, 7]], '#1e2736', '#0e141d');
        g.fillStyle = '#384963';
        g.fillRect(10, 6, 11, 8);
        for (var i = 0; i < 3; i++) {
            var cx = 14 + i * 9;
            var lit = ramp >= (i + 1) / 3 ? WHITE : COBALT;
            line(g, [[cx, -5], [cx, 5]], lit, 2.2);
        }
        poly(g, [[46, -6 - ramp * 1.5], [57, -3.5 - ramp], [57, 3.5 + ramp], [46, 6 + ramp * 1.5]], COBALT, '#0e141d');
        disc(g, 56, 0, 3.4 + p * 1.2 + ramp * 2.6, WHITE);
        arc(g, 56, 0, 5.6 + ramp * 3.4, 0, TAU, '#8fd3ff', 2);
    }

    var ports = {
        dawnstarCannon: render_dawnstarCannon,
        seraphOrrery: render_seraphOrrery,
        rrharall: render_inkboundPrimer_whisperTome_voidScripture_openEyeCodex_rrharall,
        heavenfallBallista: render_twineBallista_forkBallista_glassBallista_stormBallista_heavenfallBallista,
        moonGardenReliquary: renderGarden,
        chronoPendulum: renderChronoPendulum,
        crimsonLaser: renderCrimsonLaser,
        cobaltLaser: renderCobaltLaser
    };
    var bounds = {
        dawnstarCannon: { minX: 1, minY: -24, maxX: 65, maxY: 24 },
        seraphOrrery: { minX: 2, minY: -30, maxX: 76, maxY: 30 },
        rrharall: { minX: 0, minY: -23, maxX: 60, maxY: 23 },
        heavenfallBallista: { minX: 2, minY: -29, maxX: 75, maxY: 29 },
        moonGardenReliquary: { minX: 2, minY: -23, maxX: 68, maxY: 23 },
        chronoPendulum: { minX: 2, minY: -24, maxX: 72, maxY: 24 },
        crimsonLaser: { minX: 2, minY: -18, maxX: 64, maxY: 18 },
        cobaltLaser: { minX: 2, minY: -20, maxX: 66, maxY: 20 }
    };

    Object.keys(ports).forEach(function (id) {
        runtime.defineHeldWeaponRenderer(id, {
            bounds: bounds[id],
            draw: function (w, g, s) {
                s = s || {};
                var v = (typeof s.tick === 'number' && s.tick > 0) ? s.tick : time();
                g.save();
                setup(g);
                if (!s.displayOnly && !s.floating) {
                    drawGlowStamp185(g, 34, 0, 28, w.color, 0.28, id);
                }
                var grow = weaponGrowFactor(id);
                var p = ((Math.sin(v * 0.12) + 1) / 2) * grow;
                ports[id]({ ctx: g, weapon: w, pulse: p, visualTick: v, state: s, TAU: TAU });
                g.restore();
            }
        });
        runtime.defineWeapon(id, { heldRenderer: id, grip: id, pose: id });
        runtime.defineWeaponGrip(id, {
            radius: 3.8,
            hands: id === 'dawnstarCannon'
                ? [{ x: 15, y: 15 }, { x: 44, y: 11, layer: 'back' }]
                : id === 'heavenfallBallista'
                  ? [{ x: 25, y: 8 }, { x: 40, y: 0, layer: 'back', position: function (s) { return { x: 40 - (s.chargePull || 0) * 12, y: 0 }; } }]
                  : id === 'rrharall'
                    ? [{ x: 11, y: 12 }, { x: 45, y: 12, layer: 'back' }]
                    : (id === 'crimsonLaser' || id === 'cobaltLaser')
                      ? [{ x: 14, y: 10 }, { x: 34, y: 7, layer: 'back' }]
                      : [{ x: 14, y: 7 }, { x: 25, y: 7, layer: 'back' }]
        });
        runtime.defineHandPose(id, {
            duration: id === 'chronoPendulum' ? 22 : id === 'dawnstarCannon' ? 20 : 22,
            apply: function (g, w, s) {
                var prog = clamp((s && s.progress) || 0, 0, 1);
                var u = s && s.active ? Math.sin(prog * Math.PI) : 0;
                var v = time();
                if (id === 'dawnstarCannon') {
                    var recoil = s && s.active ? Math.sin(Math.min(1, prog * 1.4) * Math.PI) : 0;
                    g.translate(-recoil * 9.5, 0);
                    g.rotate(-recoil * 0.095);
                } else if (id === 'heavenfallBallista') {
                    var pull = clamp((s && s.chargePull) || 0, 0, 1);
                    g.translate(-pull * 5 - u * 7, 0);
                    g.rotate(-u * 0.065);
                } else if (id === 'rrharall') {
                    var ch = (s && s.player && runtime.legendary184) ? runtime.legendary184.state(s.player, w) : null;
                    var lift = ch && ch.channeling ? 1 : u;
                    g.translate(lift * 4, Math.sin(v * 0.09) * (1.8 + lift * 1.8));
                    g.rotate(Math.sin(v * 0.06) * 0.06 * (0.4 + lift * 0.6));
                } else if (id === 'crimsonLaser' || id === 'cobaltLaser') {
                    var lch = (s && s.player && runtime.legendary184) ? runtime.legendary184.state(s.player, w) : null;
                    var hold = lch && lch.channeling ? 1 : 0;
                    g.translate(-hold * 1.5, 0);
                } else if (id === 'chronoPendulum') {
                    if (s && s.active) {
                        var side = s.side || 1;
                        var arc = Math.sin(prog * Math.PI * 2 - Math.PI * 0.35) * 0.48 * side * smoothStepEase(1 - Math.abs(prog - 0.45));
                        g.rotate(arc);
                        g.translate(u * 8, -u * 3 * side);
                    } else {
                        g.translate(0, Math.sin(v * 0.055) * 1.2);
                    }
                } else {
                    g.rotate((id === 'seraphOrrery' ? 0.19 : -0.14) * u);
                    g.translate(u * 4, -u * 3.5);
                }
            }
        });
    });

    /* Continuous Hold Laser Renderer (called directly by Player.prototype.draw) */
    function drawActiveLaser185(p, g) {
        if (!p || !p.weapon || !runtime.legendary184) return;
        var w = p.weapon;
        if (w.id !== 'crimsonLaser' && w.id !== 'cobaltLaser') return;
        var s = runtime.legendary184.state(p, w);
        if (!s || !s.channeling) return;

        var isCobalt = w.id === 'cobaltLaser';
        var sub = renderSubStep();
        var ramp = isCobalt ? clamp(((s.channelFrames || 0) + sub) / 120, 0, 1) : 1;
        var beamRadius = isCobalt ? (8 + 12 * ramp) : 10;
        var muzzle = isCobalt ? 56 : 55;
        var sx = p.x + Math.cos(p.angle) * muzzle, sy = p.y + Math.sin(p.angle) * muzzle;
        var trace = runtime.legendary184.traceLaser(sx, sy, p.angle, 860, beamRadius);
        var ex = trace.endX, ey = trace.endY;
        var v = time();
        var pulse = 0.88 + 0.12 * Math.sin(v * 0.35);
        var outerW = (isCobalt ? (7 + 13 * ramp) : 10) * pulse;
        var midW = (isCobalt ? (4 + 7.5 * ramp) : 5.5) * pulse;
        var coreW = isCobalt ? (2 + 3.8 * ramp) : 2.8;
        var mainCol = isCobalt ? COBALT : CRIMSON;
        var midCol = isCobalt ? '#7cc4ff' : '#ff8593';

        g = g || ctx;
        g.save();
        setup(g);
        drawGlowStamp185(g, sx, sy, 22 + (isCobalt ? ramp * 12 : 4), mainCol, 0.34, w.id);
        drawGlowStamp185(g, ex, ey, 26 + (isCobalt ? ramp * 16 : 6), mainCol, 0.42, w.id);
        if (weaponGlowScale(w.id) > 0) g.globalCompositeOperation = 'lighter';

        g.globalAlpha = 0.38;
        line(g, [[sx, sy], [ex, ey]], mainCol, outerW * 1.45);
        g.globalAlpha = 0.78;
        line(g, [[sx, sy], [ex, ey]], midCol, midW);
        g.globalAlpha = 0.96;
        line(g, [[sx, sy], [ex, ey]], WHITE, coreW);

        disc(g, sx, sy, coreW * 1.35, WHITE);
        arc(g, sx, sy, outerW * 0.65, 0, TAU, mainCol, 1.8);

        var endR = (isCobalt ? (7 + 8 * ramp) : 8.5) * pulse;
        disc(g, ex, ey, coreW * 1.4, WHITE);
        arc(g, ex, ey, endR, 0, TAU, mainCol, 2);
        g.restore();
    }

    var tileOriginalPixels = 0, tileStoredPixels = 0;
    function trimLightingTile(surface, cx, cy, scale) {
        var w = surface.width, h = surface.height, data = surface.getContext('2d').getImageData(0, 0, w, h).data;
        var minX = w, minY = h, maxX = -1, maxY = -1;
        for (var y = 0; y < h; y++)
            for (var x = 0; x < w; x++)
                if (data[(y * w + x) * 4 + 3]) {
                    if (x < minX) minX = x;
                    if (x > maxX) maxX = x;
                    if (y < minY) minY = y;
                    if (y > maxY) maxY = y;
                }
        if (maxX < 0) { minX = minY = 0; maxX = maxY = 1; }
        minX = Math.max(0, minX - 2); minY = Math.max(0, minY - 2);
        maxX = Math.min(w - 1, maxX + 2); maxY = Math.min(h - 1, maxY + 2);
        var width = maxX - minX + 1, height = maxY - minY + 1, cropped = surface;
        if (width * height < w * h * 0.95) {
            cropped = document.createElement('canvas');
            cropped.width = width; cropped.height = height;
            var c = cropped.getContext('2d');
            c.imageSmoothingEnabled = true;
            c.drawImage(surface, minX, minY, width, height, 0, 0, width, height);
        } else {
            minX = minY = 0; width = w; height = h;
        }
        tileOriginalPixels += w * h;
        tileStoredPixels += width * height;
        return { surface: cropped, x: (minX - cx) / scale, y: (minY - cy) / scale, width: width / scale, height: height / scale, pixels: width * height };
    }

    var spriteTiles = new Map(), spritePixels = 0, spriteHits = 0, spriteMisses = 0;
    var spriteBudget = 1024 * 1024;
    function projectileTile(key, paint) {
        var tile = spriteTiles.get(key);
        if (tile) { spriteHits++; return tile; }
        spriteMisses++;
        tile = document.createElement('canvas');
        tile.width = 128; tile.height = 128;
        var g = tile.getContext('2d');
        g.translate(64, 64); g.scale(1.5, 1.5);
        buildingOffscreenTile = true;
        try { paint(g); } finally { buildingOffscreenTile = false; }
        tile = trimLightingTile(tile, 64, 64, 1.5);
        while (spritePixels + tile.pixels > spriteBudget && spriteTiles.size) {
            var first = spriteTiles.keys().next().value;
            spritePixels -= spriteTiles.get(first).pixels;
            spriteTiles.delete(first);
        }
        spriteTiles.set(key, tile);
        spritePixels += tile.pixels;
        return tile;
    }
    function stamp(g, tile, angle, scale) {
        g.save();
        g.shadowBlur = 0;
        if (angle) g.rotate(angle);
        if (scale && scale !== 1) g.scale(scale, scale);
        g.drawImage(tile.surface, tile.x, tile.y, tile.width, tile.height);
        g.restore();
    }

    /* All 7 Legendary Projectiles use pre-baked cropped offscreen tiles with continuous sub-frame rotation! */
    runtime.defineProjectileRenderer('dawnstarShell184', {
        draw: function (b, g) {
            var spin = ((b.age || 0) + renderSubStep()) * 0.085;
            var glowKey = weaponGlowScale('dawnstarCannon');
            if (useTileCache()) {
                var tile = projectileTile('dawnstarShell184|' + glowKey, function (c) {
                    setup(c); glow(c, SUN, 10, 'dawnstarCannon'); sun(c, 14, 5, 0);
                });
                stamp(g, tile, spin);
                return;
            }
            g.save(); setup(g); sun(g, 14, 5, spin); g.restore();
        }
    });
    runtime.defineProjectileRenderer('dawnstarRay184', {
        draw: function (b, g) {
            var glowKey = weaponGlowScale('dawnstarCannon');
            if (useTileCache()) {
                var tile = projectileTile('dawnstarRay184|' + glowKey, function (c) {
                    setup(c); glow(c, SUN, 6, 'dawnstarCannon'); poly(c, [[15, 0], [-9, -4], [-3, 0], [-9, 4]], '#fffce3', SUN);
                });
                stamp(g, tile, 0);
                return;
            }
            g.save(); setup(g); poly(g, [[15, 0], [-9, -4], [-3, 0], [-9, 4]], '#fffce3', SUN); g.restore();
        }
    });
    runtime.defineProjectileRenderer('seraphHalo184', {
        draw: function (b, g) {
            var spin = ((b.age || 0) + renderSubStep()) * 0.135;
            var glowKey = weaponGlowScale('seraphOrrery');
            if (useTileCache()) {
                var tile = projectileTile('seraphHalo184|' + glowKey, function (c) {
                    setup(c); glow(c, '#fff0a8', 8, 'seraphOrrery');
                    ellipse(c, 0, 0, 12, 6, '#fff0a8', 4);
                    ellipse(c, 0, 0, 7, 13, WHITE, 1.5);
                    disc(c, 0, 0, 3, SUN);
                });
                stamp(g, tile, spin);
                return;
            }
            g.save(); setup(g); g.rotate(spin);
            ellipse(g, 0, 0, 12, 6, '#fff0a8', 4); ellipse(g, 0, 0, 7, 13, WHITE, 1.5); disc(g, 0, 0, 3, SUN);
            g.restore();
        }
    });
    runtime.defineProjectileRenderer('heavenfallArrow184', {
        draw: function (b, g) {
            var glowKey = weaponGlowScale('heavenfallBallista');
            var perf = b.perfect184 ? 1 : 0;
            if (useTileCache()) {
                var tile = projectileTile('heavenfallArrow184|' + perf + '|' + glowKey, function (c) {
                    setup(c); glow(c, SUN, 8, 'heavenfallBallista');
                    line(c, [[-22, 0], [11, 0]], SUN, 4);
                    line(c, [[-17, 0], [12, 0]], WHITE, 1.5);
                    poly(c, [[17, 0], [-1, -6], [3, 0], [-1, 6]], '#fff8c7', SUN);
                    if (perf) { c.globalAlpha = 0.65; poly(c, [[-15, -6], [-3, 0], [-15, 6], [-10, 0]], WHITE); }
                });
                stamp(g, tile, 0);
                return;
            }
            g.save(); setup(g);
            line(g, [[-22, 0], [11, 0]], SUN, 4); line(g, [[-17, 0], [12, 0]], WHITE, 1.5);
            poly(g, [[17, 0], [-1, -6], [3, 0], [-1, 6]], '#fff8c7', SUN);
            if (perf) { g.globalAlpha = 0.65; poly(g, [[-15, -6], [-3, 0], [-15, 6], [-10, 0]], WHITE); }
            g.restore();
        }
    });
    runtime.defineProjectileRenderer('heavenfallLance184', {
        draw: function (b, g) {
            var glowKey = weaponGlowScale('heavenfallBallista');
            if (useTileCache()) {
                var tile = projectileTile('heavenfallLance184|' + glowKey, function (c) {
                    setup(c); glow(c, SUN, 8, 'heavenfallBallista');
                    poly(c, [[23, 0], [-18, -5], [-8, 0], [-18, 5]], '#fffce3', SUN);
                    line(c, [[-29, 0], [14, 0]], WHITE, 2);
                });
                stamp(g, tile, 0);
                return;
            }
            g.save(); setup(g);
            poly(g, [[23, 0], [-18, -5], [-8, 0], [-18, 5]], '#fffce3', SUN);
            line(g, [[-29, 0], [14, 0]], WHITE, 2);
            g.restore();
        }
    });
    runtime.defineProjectileRenderer('gardenMoon184', {
        draw: function (b, g) {
            var col = b.color || BLUE;
            var smoothAge = (b.age || 0) + renderSubStep();
            var spin = smoothAge * 0.04;
            var glowKey = weaponGlowScale('moonGardenReliquary');
            if (useTileCache()) {
                var tile = projectileTile('gardenMoon184|' + col + '|' + glowKey, function (c) {
                    setup(c); glow(c, col, 8, 'moonGardenReliquary');
                    crescent(c, 0, 0, 8, col);
                    arc(c, 0, 0, 12, 0, TAU, LILAC, 1.5);
                });
                var pulseScale = 1 + Math.sin(smoothAge * 0.18) * 0.08 * weaponGrowFactor('moonGardenReliquary');
                stamp(g, tile, spin, pulseScale);
                return;
            }
            g.save(); setup(g); g.rotate(spin);
            crescent(g, 0, 0, 8, col);
            arc(g, 0, 0, 12 + Math.sin(smoothAge * 0.18) * 2 * weaponGrowFactor('moonGardenReliquary'), 0, TAU, LILAC, 1.5);
            g.restore();
        }
    });
    runtime.defineProjectileRenderer('chronoGear185', {
        draw: function (b, g) {
            var col = b.color || CYAN;
            var sub = renderSubStep();
            var spin = (b.gearSpin185 != null ? b.gearSpin185 + 0.16 * sub * (b.spinDir185 || 1) : ((b.age || 0) + sub) * 0.15);
            var glowKey = weaponGlowScale('chronoPendulum');
            if (useTileCache()) {
                var tile = projectileTile('chronoGear185|' + col + '|' + glowKey, function (c) {
                    setup(c); glow(c, col, 8, 'chronoPendulum');
                    gearWheel(c, 8, 8, col, 0);
                });
                stamp(g, tile, spin);
                return;
            }
            g.save(); setup(g);
            gearWheel(g, 8, 8, col, spin);
            g.restore();
        }
    });

    var effectTiles = new Map(), effectPixels = 0, effectHits = 0, effectMisses = 0;
    var effectBudget = 4 * 1024 * 1024;
    function effectTile(key, paint) {
        var tile = effectTiles.get(key);
        if (tile) { effectHits++; effectTiles.delete(key); effectTiles.set(key, tile); return tile; }
        effectMisses++;
        tile = document.createElement('canvas');
        tile.width = tile.height = 256;
        var g = tile.getContext('2d');
        g.translate(128, 128); g.scale(0.8, 0.8);
        buildingOffscreenTile = true;
        try { paint(g); } finally { buildingOffscreenTile = false; }
        tile = trimLightingTile(tile, 128, 128, 0.8);
        while (effectPixels + tile.pixels > effectBudget && effectTiles.size) {
            var first = effectTiles.keys().next().value;
            effectPixels -= effectTiles.get(first).pixels;
            effectTiles.delete(first);
        }
        effectTiles.set(key, tile);
        effectPixels += tile.pixels;
        return tile;
    }
    function effectStamp(g, tile, x, y, scale, angle, alpha) {
        g.save();
        g.shadowBlur = 0;
        g.translate(x, y);
        if (angle) g.rotate(angle);
        g.scale(scale, scale);
        g.globalAlpha *= alpha;
        g.drawImage(tile.surface, tile.x, tile.y, tile.width, tile.height);
        g.restore();
    }

    /* Continuous 60-120Hz Cast & Bloom Rendering
     * Instead of quantizing into 8 choppy bitmap snapshots (`phase = Math.floor(age * 8)` -> 15 FPS),
     * we stamp a pre-baked radial glow (`drawGlowStamp185`, zero shadowBlur overhead) and draw/transform
     * the geometric primitives and cached rigid sub-sprites continuously at every single frame! */
    function continuousEffectProgress(e, defaultDur) {
        var dur = Math.max(1, e.duration || defaultDur || 26);
        var sub = renderSubStep();
        if (typeof e.age === 'number') {
            return clamp((e.age + sub) / dur, 0, 1);
        }
        return clamp(1 - (e.life == null ? 0 : e.life), 0, 1);
    }

    function drawSmoothCast185(e, g) {
        var id = e.sourceId || '';
        var grow = weaponGrowFactor(id);
        var glowS = weaponGlowScale(id);
        var rawProg = continuousEffectProgress(e, 26);
        var remLife = clamp(1 - rawProg, 0, 1);
        if (remLife <= 0.001) return;
        var q = easeOutCubic(rawProg) * (0.25 + 0.75 * grow);
        var i = Math.sin(rawProg * Math.PI) * grow;
        var alpha = Math.min(1, remLife * 3.6) * (0.38 + i * 0.52);
        var v = time();

        g.save();
        setup(g);
        g.translate(e.x, e.y);
        g.rotate(e.angle || 0);
        if (glowS > 0) g.globalCompositeOperation = 'lighter';
        g.globalAlpha *= alpha;

        if (id === 'dawnstarCannon') {
            var dx = 46 + q * 22;
            drawGlowStamp185(g, dx, 0, 44 + i * 24, SUN, 0.42, id);
            g.translate(dx, 0);
            sun(g, 26 + i * 24, 9 + i * 7, rawProg * 1.15);
            arc(g, 0, 0, 18 + q * 28, 0, TAU, WHITE, 2.2 * remLife);
        } else if (id === 'seraphOrrery') {
            drawGlowStamp185(g, 0, 0, 68 + i * 28, '#fff0a8', 0.36, id);
            g.rotate(rawProg * 2.1);
            for (var h = 0; h < 6; h++) {
                g.save();
                g.rotate(h * TAU / 6);
                g.translate(38 + q * 36, 0);
                g.rotate(-rawProg * 3.4);
                ellipse(g, 0, 0, 14 + i * 6, 5.5 + i * 2.2, h % 2 ? WHITE : '#fff0a8', 2.8);
                g.restore();
            }
        } else if (id === 'rrharall') {
            g.translate(54, 0);
            drawGlowStamp185(g, 0, 0, 64 + i * 22, VIOLET, 0.38, id);
            ellipse(g, 0, 0, 46 + i * 20, 19 + i * 9, SUN, 3.6, 'rgba(20,11,28,.42)');
            ellipse(g, 0, 0, 32 + i * 13, 12 + i * 5.5, '#fff7bd', 2.4);
            disc(g, 0, 0, 10 + i * 7, '#140b1c');
            disc(g, Math.sin(v * 0.065) * 5, 0, 4 + i * 2, SUN);
            for (var vn = 0; vn < 7; vn++) {
                var a = vn * TAU / 7 + rawProg * 2.2;
                disc(g, Math.cos(a) * (54 + i * 20), Math.sin(a) * (54 + i * 20) * 0.42, 2.6, vn % 2 ? '#fff7bd' : VIOLET);
            }
        } else if (id === 'heavenfallBallista') {
            drawGlowStamp185(g, 58, 0, 66 + i * 26, SUN, 0.38, id);
            for (var l = 0; l < 8; l++) {
                g.save();
                g.rotate(-0.72 + l * 0.205);
                poly(g, [[40 + q * 32, -3], [76 + i * 38, 0], [40 + q * 32, 3]], l % 2 ? WHITE : SUN);
                g.restore();
            }
            for (var side = -1; side <= 1; side += 2) {
                g.beginPath();
                g.moveTo(24, side * 14);
                g.quadraticCurveTo(60 + i * 22, side * (24 + i * 6), 98 + q * 40, side * 7);
                g.strokeStyle = WHITE;
                g.lineWidth = 2;
                g.stroke();
            }
        } else if (id === 'moonGardenReliquary') {
            drawGlowStamp185(g, 0, 0, 74 + i * 32, BLUE, 0.36, id);
            g.rotate(v * 0.025 + rawProg * 1.1);
            for (var p = 0; p < 8; p++) {
                g.rotate(TAU / 8);
                var pr = 38 + q * 34;
                g.fillStyle = p % 2 ? BLUE : LILAC;
                g.beginPath();
                g.ellipse(pr, 0, 11 + i * 6, 4 + i * 3, p * 0.2, 0, TAU);
                g.fill();
                disc(g, pr, 0, 3.8, '#17233e');
            }
            arc(g, 0, 0, 52 + q * 42, -rawProg * Math.PI, rawProg * Math.PI, '#e8f2ff', 2.4);
        } else if (id === 'chronoPendulum') {
            var cx = 40 + q * 20;
            drawGlowStamp185(g, cx, 0, 56 + i * 24, CYAN, 0.4, id);
            g.translate(cx, 0);
            gearWheel(g, 24 + i * 20, 12, CYAN, rawProg * 2.2);
            arc(g, 0, 0, 34 + q * 26, -Math.PI * 0.68, Math.PI * 0.68, SUN, 2.5);
        } else if (id === 'crimsonLaser' || id === 'cobaltLaser') {
            var lCol = id === 'cobaltLaser' ? COBALT : CRIMSON;
            var lx = (id === 'cobaltLaser' ? 56 : 55) + q * 10;
            drawGlowStamp185(g, lx, 0, 32 + i * 16, lCol, 0.38, id);
            g.translate(lx, 0);
            arc(g, 0, 0, 12 + q * 18, 0, TAU, lCol, 2.2 * remLife);
            disc(g, 0, 0, 5 + i * 4, WHITE);
        }
        g.restore();
    }

    function drawSmoothBloom185(e, g) {
        var src = e.sourceId || '';
        var grow = weaponGrowFactor(src);
        var glowS = weaponGlowScale(src);
        var rawProg = continuousEffectProgress(e, 30);
        var remLife = clamp(1 - rawProg, 0, 1);
        if (remLife <= 0.001) return;
        var q = easeOutCubic(rawProg) * (0.2 + 0.8 * grow);
        var burst = Math.sin(rawProg * Math.PI) * grow;
        var r = (e.radius || 60) * (0.65 + 0.35 * grow);
        var k = e.kind || 'dawn';
        var glowCol = k === 'moon' ? BLUE : k === 'eye' ? VIOLET : k === 'chrono' ? CYAN : SUN;

        g.save();
        setup(g);
        g.translate(e.x, e.y);
        g.rotate(e.angle || 0);
        g.globalAlpha *= remLife;

        drawGlowStamp185(g, 0, 0, r * (0.55 + q * 0.65), glowCol, 0.42, src);
        if (glowS > 0 && k !== 'eye') g.globalCompositeOperation = 'lighter';

        if (k === 'dawn') {
            sun(g, r * (0.28 + q * 0.78), r * 0.14 * remLife, rawProg * 0.85);
            arc(g, 0, 0, r * (0.14 + q * 0.88), 0, TAU, WHITE, Math.max(1, 4 * remLife));
        } else if (k === 'halo') {
            for (var h = 0; h < 6; h++) {
                g.save();
                g.rotate(h * TAU / 6 + rawProg * 1.45);
                g.translate(r * (0.26 + q * 0.74), 0);
                g.rotate(-rawProg * 2.6);
                ellipse(g, 0, 0, 9 + burst * 5.5, 4 + burst * 3, h % 2 ? WHITE : '#fff0a8', 2.5);
                g.restore();
            }
        } else if (k === 'eye') {
            g.globalCompositeOperation = 'source-over';
            ellipse(g, 0, 0, r * (0.28 + q * 0.68), r * (0.12 + burst * 0.22), SUN, 3, 'rgba(17,3,29,.74)');
            if (glowS > 0) g.globalCompositeOperation = 'lighter';
            ellipse(g, 0, 0, r * (0.23 + q * 0.62), r * (0.1 + burst * 0.17), '#e9c8ff', 1.6);
            disc(g, Math.sin(time() * 0.065) * 5, 0, 6.5 + burst * 7, VIOLET);
            var vc = amount(9, 5, src);
            for (var v = 0; v < vc; v++) {
                var a = v * TAU / vc + rawProg * 1.4;
                disc(g, Math.cos(a) * r * (0.42 + q * 0.54), Math.sin(a) * r * (0.18 + q * 0.27), 2 + remLife * 2.2, v % 2 ? WHITE : SUN);
            }
        } else if (k === 'sky') {
            for (var s = 0; s < 8; s++) {
                g.save();
                g.rotate(s * TAU / 8 + Math.PI / 8 + rawProg * 0.35);
                poly(g, [[r * (0.18 + q * 0.42), -3], [r * (0.42 + q * 0.78), 0], [r * (0.18 + q * 0.42), 3]], s % 2 ? WHITE : SUN);
                g.restore();
            }
            arc(g, 0, 0, r * (0.22 + q * 0.78), 0, TAU, '#fff7bd', Math.max(1, 3.2 * remLife));
        } else if (k === 'moon') {
            for (var m = 0; m < 8; m++) {
                g.save();
                g.rotate(m * TAU / 8 + rawProg * 0.85);
                g.fillStyle = m % 2 ? BLUE : LILAC;
                g.beginPath();
                g.ellipse(r * (0.22 + q * 0.68), 0, 8 + burst * 10, 3 + burst * 5, 0.2 * m, 0, TAU);
                g.fill();
                g.restore();
            }
            arc(g, 0, 0, r * (0.32 + q * 0.68), 0, TAU, WHITE, 1.6);
        } else if (k === 'chrono') {
            gearWheel(g, r * (0.26 + q * 0.72), 12, CYAN, rawProg * 1.65);
            arc(g, 0, 0, r * (0.18 + q * 0.82), 0, TAU, SUN, Math.max(1, 2.6 * remLife));
        }

        if (detail(src)) {
            var nc = amount(12, 5, src);
            for (var n = 0; n < nc; n++) {
                var na = n * TAU / nc + rawProg * 0.75, d = r * (0.36 + q * 0.84);
                g.fillStyle = n % 3 ? WHITE : k === 'moon' ? LILAC : k === 'eye' ? VIOLET : k === 'chrono' ? CYAN : SUN;
                var sz = 1.8 + remLife * 1.6;
                g.fillRect(Math.cos(na) * d - sz * 0.5, Math.sin(na) * d - sz * 0.5, sz, sz);
            }
        }
        g.restore();
    }

    runtime.defineEffectModel('legendary184Cast', {
        update: function (e, step) {
            e.age = (e.age || 0) + step;
            e.life = Math.max(0, 1 - e.age / (e.duration || 26));
        },
        draw: function (e, g) {
            drawSmoothCast185(e, g);
        }
    });

    runtime.defineEffectModel('legendary184Bloom', {
        create: function (e) {
            if (runtime.legendaryAudio184 && typeof runtime.legendaryAudio184.cue === 'function') {
                if (e.kind === 'dawn' && e.radius >= 90) runtime.legendaryAudio184.cue('dawnstarCannon', 'sunBloom', 150, 1, e.x, e.y);
                else if (e.kind === 'sky' && e.radius >= 90) runtime.legendaryAudio184.cue('heavenfallBallista', 'skyStrike', 320, 0.9, e.x, e.y);
                else if (e.kind === 'moon' && e.radius >= 100) runtime.legendaryAudio184.cue('moonGardenReliquary', 'moonBloom', 450, 0.85, e.x, e.y);
                else if (e.kind === 'chrono' && e.radius >= 100) runtime.legendaryAudio184.cue('chronoPendulum', 'chronoChime', 360, 0.88, e.x, e.y);
            }
            return e;
        },
        update: function (e, step) {
            e.age = (e.age || 0) + step;
            e.life = Math.max(0, 1 - e.age / (e.duration || 30));
        },
        draw: function (e, g) {
            drawSmoothBloom185(e, g);
        }
    });

    function smoothFieldTimer(f) {
        return (f.timer || 0) + renderSubStep();
    }
    function fieldAlpha(f) {
        var t = smoothFieldTimer(f);
        var rem = f.life == null ? f.totalLife - t : Math.max(0, f.life - renderSubStep());
        return Math.min(1, t / 6, Math.max(0, rem) / 14);
    }
    var fm = (runtime.legendary184 && runtime.legendary184.fieldMechanics) || {};

    function drawRawLightField(f, g) {
        var t = smoothFieldTimer(f), alpha = fieldAlpha(f);
        g.save(); setup(g); g.translate(f.x, f.y); g.globalAlpha *= alpha;
        drawGlowStamp185(g, 0, 0, f.radius * 1.05, SUN, 0.34, 'dawnstarCannon');
        if (weaponGlowScale('dawnstarCannon') > 0) g.globalCompositeOperation = 'lighter';
        g.save(); g.rotate(time() * 0.014);
        for (var i = 0; i < 12; i++) {
            g.rotate(TAU / 12); g.globalAlpha = alpha * 0.28;
            poly(g, [[f.radius * 0.25, -4], [f.radius * 0.86, 0], [f.radius * 0.25, 4]], '#fff8c7');
        }
        g.restore();
        g.globalAlpha = alpha * 0.78;
        arc(g, 0, 0, f.radius * 0.42, 0, TAU, WHITE, 2);
        arc(g, 0, 0, f.radius * 0.95, -t * 0.035, TAU * 0.82 - t * 0.035, SUN, 1.8);
        g.restore();
    }
    runtime.defineFieldModel('legendaryLight184', {
        update: fm.legendaryLight184,
        draw: function (f, g) {
            if (!useTileCache()) { drawRawLightField(f, g); return; }
            var glowS = weaponGlowScale('dawnstarCannon');
            var t = smoothFieldTimer(f), alpha = fieldAlpha(f);
            var raysTile = effectTile('lightFieldRays|' + glowS, function (c) {
                setup(c);
                if (glowS > 0) c.globalCompositeOperation = 'lighter';
                glow(c, SUN, 6, 'dawnstarCannon');
                for (var i = 0; i < 12; i++) {
                    c.rotate(TAU / 12); c.globalAlpha = 0.28;
                    poly(c, [[25, -4], [86, 0], [25, 4]], '#fff8c7');
                }
                c.globalAlpha = 0.78;
                arc(c, 0, 0, 42, 0, TAU, WHITE, 2);
            });
            g.save();
            if (glowS > 0) g.globalCompositeOperation = 'lighter';
            effectStamp(g, raysTile, f.x, f.y, f.radius / 100, time() * 0.014, alpha);
            g.translate(f.x, f.y);
            g.globalAlpha *= alpha * 0.82;
            arc(g, 0, 0, f.radius * 0.95, -t * 0.035, TAU * 0.82 - t * 0.035, SUN, 1.8);
            g.restore();
        }
    });

    runtime.defineFieldModel('legendaryGarden184', {
        update: fm.legendaryGarden184,
        draw: function (f, g) {
            var age = smoothFieldTimer(f), r = f.radius, alpha = fieldAlpha(f);
            var grow = weaponGrowFactor('moonGardenReliquary');
            var glowS = weaponGlowScale('moonGardenReliquary');
            var breathe = (0.5 + 0.5 * Math.sin(age * 0.14)) * grow;
            var petalScale = (r / 100) * (0.94 + breathe * 0.12);

            if (useTileCache()) {
                var petals = effectTile('gardenPetalsSmooth|' + glowS, function (c) {
                    setup(c); glow(c, BLUE, 5, 'moonGardenReliquary');
                    if (glowS > 0) c.globalCompositeOperation = 'lighter';
                    for (var p = 0; p < 8; p++) {
                        c.save(); c.rotate(p * TAU / 8); c.globalAlpha = 0.28;
                        c.fillStyle = p % 2 ? BLUE : LILAC;
                        c.beginPath(); c.ellipse(56, 0, 30, 9.5, p * 0.12, 0, TAU); c.fill();
                        c.restore();
                    }
                });
                var outline = effectTile('gardenOutline|' + glowS, function (c) {
                    setup(c); glow(c, BLUE, 5, 'moonGardenReliquary'); ellipse(c, 0, 0, 92, 65, BLUE, 1.5);
                });
                g.save();
                if (glowS > 0) g.globalCompositeOperation = 'lighter';
                effectStamp(g, petals, f.x, f.y, petalScale, age * 0.015, alpha * (0.85 + breathe * 0.15));
                effectStamp(g, outline, f.x, f.y, r / 100, 0, alpha * 0.72);
                g.restore();
            } else {
                drawGlowStamp185(g, f.x, f.y, r * 0.95, BLUE, 0.28 * alpha, 'moonGardenReliquary');
                g.save(); setup(g); g.translate(f.x, f.y); g.globalAlpha *= alpha;
                if (glowS > 0) g.globalCompositeOperation = 'lighter';
                g.save(); g.rotate(age * 0.015);
                for (var p = 0; p < 8; p++) {
                    g.save(); g.rotate(p * TAU / 8); g.globalAlpha *= 0.23 + breathe * 0.12;
                    g.fillStyle = p % 2 ? BLUE : LILAC;
                    g.beginPath(); g.ellipse(r * 0.56, 0, r * 0.3, 7 + breathe * 5, p * 0.12, 0, TAU); g.fill();
                    g.restore();
                }
                g.restore();
                g.globalAlpha *= 0.72; ellipse(g, 0, 0, r * 0.92, r * 0.65, BLUE, 1.5);
                g.restore();
            }

            g.save(); setup(g); g.globalAlpha *= alpha * 0.82;
            for (var m = 0; m < 6; m++) {
                var a = m * TAU / 6 + age * 0.026, color = m % 2 ? BLUE : LILAC;
                var mx = f.x + Math.cos(a) * r * 0.71, my = f.y + Math.sin(a) * r * 0.48;
                if (useTileCache()) {
                    var tile = projectileTile('gardenFieldMoon|' + color + '|' + glowS, function (c) {
                        setup(c); glow(c, BLUE, 5, 'moonGardenReliquary'); crescent(c, 0, 0, 6, color);
                    });
                    g.save(); g.translate(mx, my); stamp(g, tile, a + Math.PI * 0.5); g.restore();
                } else {
                    g.save(); g.translate(mx, my); g.rotate(a + Math.PI * 0.5); crescent(g, 0, 0, 6, color); g.restore();
                }
            }
            disc(g, f.x, f.y, 3.2 + 2.2 * breathe, WHITE);
            g.restore();
        }
    });

    /* Heavenfall Sky Seal — continuous 60-120Hz spear convergence & spinning seal (no 4-step quantization!) */
    runtime.defineFieldModel('legendarySky184', {
        update: fm.legendarySky184,
        draw: function (f, g) {
            var t = smoothFieldTimer(f), r = f.radius;
            var grow = weaponGrowFactor('heavenfallBallista');
            var glowS = weaponGlowScale('heavenfallBallista');
            var u = easeOutCubic(Math.min(1, t / 12)) * grow;
            var rem = f.life == null ? 20 : Math.max(0, f.life - renderSubStep());
            var alpha = Math.min(1, t / 3, rem / 10);
            if (alpha <= 0.001) return;

            g.save(); setup(g); g.translate(f.x, f.y); g.globalAlpha *= alpha;
            drawGlowStamp185(g, 0, 0, r * 0.95, SUN, 0.34, 'heavenfallBallista');
            if (glowS > 0) g.globalCompositeOperation = 'lighter';

            var sealSpin = t >= 12 ? (t - 12) * 0.012 : 0;
            for (var s = 0; s < 8; s++) {
                g.save();
                g.rotate(s * TAU / 8 + Math.PI / 8 + sealSpin);
                var d = r * (1.3 - u * 0.4 + Math.sin(t * 0.14 + s) * 0.025 * grow);
                g.globalAlpha = alpha * 0.76;
                poly(g, [[d, -4], [d - 12, 0], [d, 4], [d + 7, 0]], s % 2 ? WHITE : SUN);
                if (t < 14) {
                    g.globalAlpha = alpha * Math.max(0, 1 - t / 14) * 0.75;
                    line(g, [[d - 14, 0], [r * 0.32, 0]], '#fff7bd', 1.2);
                }
                g.restore();
            }
            arc(g, 0, 0, 14 + Math.sin(u * Math.PI) * 9 + Math.sin(t * 0.18) * 2 * grow, 0, TAU, WHITE, 2);

            if (t >= 10) {
                var sunReveal = clamp((t - 10) / 4, 0, 1);
                if (useTileCache()) {
                    var core = projectileTile('skyFieldSun|' + glowS, function (c) {
                        setup(c); glow(c, SUN, 6, 'heavenfallBallista'); sun(c, 25, 5, 0);
                    });
                    g.globalAlpha = alpha * sunReveal;
                    stamp(g, core, time() * 0.032, 0.7 + 0.3 * sunReveal);
                } else {
                    g.save(); g.globalAlpha = alpha * sunReveal; g.scale(0.7 + 0.3 * sunReveal, 0.7 + 0.3 * sunReveal);
                    sun(g, 25, 5, time() * 0.032);
                    g.restore();
                }
            }
            g.restore();
        }
    });

    /* Smooth Bezier Tethers & Continuous Tendrils for Rrhar'all (eliminates integer root count snapping!) */
    runtime.defineFieldModel('legendaryEye184', {
        update: fm.legendaryEye184,
        draw: function (f, g) {
            var grow = weaponGrowFactor('rrharall');
            var u = clamp(f.progress || 0, 0, 1), v = time();
            var owner = f.owner;
            var ox = owner ? owner.x : f.x, oy = owner ? owner.y : f.y, oa = (owner && owner.angle) || 0;
            var sx = ox + Math.cos(oa) * 27, sy = oy + Math.sin(oa) * 27;
            g.save(); setup(g);
            (f.targetPositions || []).forEach(function (p, index) {
                var tx = p.ref && !p.ref.dead ? p.ref.x : p.x;
                var ty = p.ref && !p.ref.dead ? p.ref.y : p.y;
                var dx = tx - sx, dy = ty - sy, d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d;
                for (var layer = 0; layer < 3; layer++) {
                    var bend = Math.sin(v * 0.11 + layer * 1.7 + index) * (6 + layer * 2) * (1 + u * grow);
                    g.globalAlpha = 0.28 + layer * 0.2;
                    g.strokeStyle = layer === 0 ? '#160621' : layer === 1 ? VIOLET : '#fff7bd';
                    g.lineWidth = 9 - layer * 3;
                    g.beginPath();
                    g.moveTo(sx, sy);
                    g.bezierCurveTo(sx + dx * 0.28 + nx * bend, sy + dy * 0.28 + ny * bend, sx + dx * 0.7 - nx * bend, sy + dy * 0.7 - ny * bend, tx, ty);
                    g.stroke();
                }
                drawGlowStamp185(g, tx, ty, 34 + u * 16, VIOLET, 0.28 + u * 0.2, 'rrharall');
                g.save(); g.translate(tx, ty); g.rotate(v * 0.036 * (index % 2 ? -1 : 1));
                var totalRoots = 6;
                for (var root = 0; root < totalRoots; root++) {
                    g.rotate(TAU / totalRoots);
                    var rootReveal = root < 3 ? 1 : clamp((u - (root - 3) * 0.25) / 0.25, 0.15, 1);
                    g.globalAlpha = 0.85 * rootReveal;
                    var reach = (28 + u * 24 * grow) * (0.65 + 0.35 * rootReveal);
                    g.beginPath(); g.moveTo(16, 0);
                    g.quadraticCurveTo(22 + u * 12 * grow, -6 - u * 5 * grow, reach, Math.sin(v * 0.1 + root) * 6);
                    g.strokeStyle = root % 2 ? SUN : '#d7a9ff'; g.lineWidth = 2; g.stroke();
                }
                g.restore();
                g.globalAlpha = 0.95;
                arc(g, tx, ty, 25, -Math.PI / 2, -Math.PI / 2 + Math.max(0.02, u) * TAU, SUN, 2.2);
                for (var pip = 0; pip < 3; pip++) {
                    var a = pip * TAU / 3 - Math.PI / 2;
                    var pipFill = clamp((u * 3) - pip, 0, 1);
                    disc(g, tx + Math.cos(a) * 34, ty + Math.sin(a) * 34, 2.6 + pipFill * 1.1, pipFill >= 0.95 ? WHITE : pipFill > 0.2 ? SUN : '#4b255b');
                }
            });
            g.restore();
        }
    });

    /* Cached Dial Tile for Chronos Pendulum Sanctuary with continuous sub-frame clock hands */
    function drawRawChronoDial(r, g) {
        setup(g);
        if (weaponGlowScale('chronoPendulum') > 0) g.globalCompositeOperation = 'lighter';
        glow(g, CYAN, 5, 'chronoPendulum');
        arc(g, 0, 0, r * 0.94, 0, TAU, CYAN, 2);
        arc(g, 0, 0, r * 0.72, 0, TAU, SUN, 1.5);
        for (var h = 0; h < 12; h++) {
            var ha = h * TAU / 12;
            line(g, [[Math.cos(ha) * r * 0.78, Math.sin(ha) * r * 0.78], [Math.cos(ha) * r * 0.91, Math.sin(ha) * r * 0.91]], h % 3 === 0 ? SUN : WHITE, h % 3 === 0 ? 2.4 : 1.4);
        }
    }
    runtime.defineFieldModel('legendaryChrono185', {
        update: fm.legendaryChrono185,
        draw: function (f, g) {
            var age = smoothFieldTimer(f), r = f.radius, alpha = fieldAlpha(f);
            var glowS = weaponGlowScale('chronoPendulum');
            if (useTileCache()) {
                var dialTile = effectTile('chronoFieldDial|' + glowS, function (c) {
                    drawRawChronoDial(100, c);
                });
                g.save();
                if (glowS > 0) g.globalCompositeOperation = 'lighter';
                effectStamp(g, dialTile, f.x, f.y, r / 100, -age * 0.012, alpha);
                g.restore();
            } else {
                g.save(); g.translate(f.x, f.y); g.globalAlpha *= alpha;
                drawRawChronoDial(r, g);
                g.restore();
            }
            g.save(); setup(g); g.translate(f.x, f.y); g.globalAlpha *= alpha;
            var handA = age * 0.095 * (f.swingDir || 1), handB = -age * 0.032;
            line(g, [[0, 0], [Math.cos(handA) * r * 0.64, Math.sin(handA) * r * 0.64]], WHITE, 2.5);
            line(g, [[0, 0], [Math.cos(handB) * r * 0.42, Math.sin(handB) * r * 0.42]], SUN, 2);
            disc(g, 0, 0, 5, WHITE);
            g.restore();
        }
    });

    runtime.legendaryArt184 = {
        installed: true,
        revision: '1.8.5-smooth-60-120hz',
        ids: Object.keys(ports),
        projectiles: ['dawnstarShell184', 'dawnstarRay184', 'seraphHalo184', 'heavenfallArrow184', 'heavenfallLance184', 'gardenMoon184', 'chronoGear185'],
        drawGlowStamp: drawGlowStamp185,
        drawActiveLaser: drawActiveLaser185,
        weaponGlowScale: weaponGlowScale,
        weaponGrowFactor: weaponGrowFactor,
        renderSubStep: renderSubStep,
        invalidateCache: function () { spriteTiles.clear(); effectTiles.clear(); spritePixels = 0; effectPixels = 0; },
        cacheStats: function () {
            return {
                tiles: spriteTiles.size + effectTiles.size,
                pixels: spritePixels + effectPixels,
                bytes: (spritePixels + effectPixels) * 4,
                hits: spriteHits + effectHits,
                misses: spriteMisses + effectMisses,
                budgetBytes: (spriteBudget + effectBudget) * 4,
                generatedUncroppedBytes: tileOriginalPixels * 4,
                generatedStoredBytes: tileStoredPixels * 4
            };
        },
        test: function () {
            var checks = {};
            checks.allSixHeldRenderersRegistered = Object.keys(ports).every(function (id) { return !!runtime.content.heldWeaponRenderers[id]; });
            checks.allSevenProjectileRenderersRegistered = ['dawnstarShell184', 'dawnstarRay184', 'seraphHalo184', 'heavenfallArrow184', 'heavenfallLance184', 'gardenMoon184', 'chronoGear185'].every(function (id) {
                return !!runtime.content.projectileRenderers[id];
            });
            /* Verify continuous progress produces 20+ distinct values over 26 frames (never quantized to 8 steps) */
            var distinct = new Set();
            for (var f = 0; f < 26; f++) {
                distinct.add(continuousEffectProgress({ age: f, duration: 26 }, 26).toFixed(4));
            }
            checks.continuousUnquantizedAnimation = distinct.size === 26;
            return { pass: Object.keys(checks).every(function (k) { return checks[k] === true; }), checks: checks };
        },
        references: ['1.9.6 weapon renderers and weaponAura', '1.8.3 mythicSigil/organWave/rrharil'],
        palette: { sun: SUN, white: WHITE, violet: VIOLET, blue: BLUE, lilac: LILAC, cyan: CYAN, crimson: CRIMSON, cobalt: COBALT }
    };
});

/* --- src/content/weapons/legendary-audio-184.js --- */
/* Native 1.8.5 audio presentation for the returned legends & borrowed hour.
 * Zero monkey-patching: Player.prototype.update invokes observePlayer directly. */
'use strict';
DKBoot.add(175, 'legendary-audio-184', function () {
    if (runtime.legendaryAudio184 || !runtime.weaponAudio) return;
    var last=Object.create(null),states=new WeakMap(),events=Object.create(null),played=0,throttled=0;
    function cue(id,kind,gap,weight,x,y) {
        if(audio.muted||audio.volume<=0)return;
        if(x!=null&&!isWorldVisible(x,y,160))return;
        var key=id+':'+kind,now=gameTimeMs;
        if(last[key]!=null&&now>=last[key]&&now-last[key]<gap){throttled++;return;}
        last[key]=now;
        var before=runtime.weaponAudio.stats().played;
        runtime.weaponAudio.action(id,kind,weight==null?1:weight);
        if(runtime.weaponAudio.stats().played>before){played++;events[key]=(events[key]||0)+1;}
    }
    function isChannelWeapon185(id) {
        return id === 'rrharall' || id === 'crimsonLaser' || id === 'cobaltLaser';
    }
    function observePlayer(p) {
        if(!p)return;
        var previous=states.get(p)||{id:'',active:false,frames:0,shots:0,charge:0};
        var current=p.weapon;
        if(isChannelWeapon185(previous.id)&&previous.active&&(!current||current.id!==previous.id))cue(previous.id,'channelStop',90,.6,p.x,p.y);
        var next={id:current&&current.id||'',active:false,frames:0,shots:current&&current.shots||0,charge:p.charge||0};
        if(current&&isChannelWeapon185(current.id)&&runtime.legendary184){
            var s=runtime.legendary184.state(p,current);next.active=!!(s&&s.channeling);next.frames=s&&s.channelFrames||0;
            if(next.active){
                if(!previous.active||previous.id!==next.id)cue(next.id,'channelStart',120,1,p.x,p.y);
                else if(current.id==='rrharall'&&next.shots>previous.shots)cue(next.id,'channelFinish',500,1,p.x,p.y);
                else if(Math.floor(next.frames/(current.id==='rrharall'?30:18))>Math.floor(previous.frames/(current.id==='rrharall'?30:18)))cue(next.id,'channelPulse',260,.85,p.x,p.y);
            }else if(previous.active&&previous.id===next.id)cue(next.id,'channelStop',90,.6,p.x,p.y);
        }
        if(current&&current.id==='heavenfallBallista'){
            if(next.charge>0&&(!(previous.charge>0)||previous.id!==next.id))cue(next.id,'skyDraw',240,.9,p.x,p.y);
            if(next.charge>=current.charge*.8&&previous.charge<current.charge*.8)cue(next.id,'skyReady',300,.85,p.x,p.y);
        }
        states.set(p,next);
    }
    runtime.legendaryAudio184={
        installed:true,
        ids:['dawnstarCannon','seraphOrrery','rrharall','heavenfallBallista','moonGardenReliquary','chronoPendulum','crimsonLaser','cobaltLaser'],
        cue:cue,
        observePlayer:observePlayer,
        stats:function(){return {played:played,throttled:throttled,events:Object.assign({},events)};}
    };
});

DKBoot.add(154, "void-sword-art", function () {
(function () {
    'use strict';

    runtime.defineWeaponGrip('voidSword20', {
        radius: 3.8,
        hands: [
            {
                x: 8,
                y: 3,
                layer: 'back',
                position: function (s) {
                    var pull = s && s.chargePull ? s.chargePull : 0;
                    return { x: 8 - pull * 4, y: 3 + pull * 2 };
                }
            },
            {
                x: 16,
                y: -2,
                layer: 'front',
                position: function (s) {
                    var pull = s && s.chargePull ? s.chargePull : 0;
                    return { x: 16 - pull * 4, y: -2 + pull * 1.5 };
                }
            }
        ]
    });

    runtime.defineHandPose('voidSword20', {
        duration: 20,
        trails: true,
        sweep: false,
        apply: function (g, w, s) {
            var side = (s && s.side) || 1;
            var pull = s && s.chargePull ? s.chargePull : 0;
            if (s && s.active) {
                var swing = meleeSwingAngle(s.progress, side);
                g.rotate(swing * 1.18);
                g.translate(4 + s.impact * 7, 0);
            } else if (pull > 0.01) {
                /* Coil the Void Greatsword back into a poised abyssal stance while charging */
                var tremor = pull >= 0.85 ? Math.sin((s.tick || 0) * 0.65) * 0.7 : 0;
                g.rotate(-side * (0.35 + pull * 0.62));
                g.translate(-pull * 5 + tremor, side * pull * 3);
            } else {
                g.rotate(-side * 0.28);
            }
        }
    });

    /* Night's Edge Inspired Obsidian & Abyssal-Violet Greatsword */
    runtime.defineHeldWeaponRenderer('voidSword20', {
        bounds: { minX: -6, minY: -22, maxX: 68, maxY: 22 },
        draw: function (w, g, s) {
            var pull = (s && s.chargePull) || 0;
            var charged = pull >= 0.85;
            var active = !!(s && s.active);
            var t = (s && s.tick) || 0;
            g.save();
            g.shadowBlur = 0;
            g.lineJoin = 'round';
            g.lineCap = 'round';

            /* Subtle abyssal blade aura when charging or mid-cleave */
            if ((pull > 0.08 || active) && runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off') {
                g.save();
                g.globalAlpha = charged ? 0.34 : (0.14 + pull * 0.18 + (active ? 0.16 : 0));
                g.fillStyle = charged ? '#e0aaff' : '#9d4edd';
                g.beginPath();
                g.moveTo(18, -7);
                g.quadraticCurveTo(44, -14, 66, 0);
                g.quadraticCurveTo(44, 13, 18, 7);
                g.closePath();
                g.fill();
                g.restore();
            }

            /* Spiked Demonite Pommel & Wrapped Hilt */
            g.fillStyle = '#180f29';
            g.strokeStyle = '#7b2cbf';
            g.lineWidth = 1.6;
            g.beginPath();
            g.moveTo(-4, 0);
            g.lineTo(1, -4.5);
            g.lineTo(5, 0);
            g.lineTo(1, 4.5);
            g.closePath();
            g.fill();
            g.stroke();

            g.fillStyle = '#2d1b46';
            g.strokeStyle = '#120a1f';
            g.lineWidth = 1.6;
            g.fillRect(4, -2.6, 13, 5.2);
            g.strokeRect(4, -2.6, 13, 5.2);
            g.strokeStyle = '#9d4edd';
            g.lineWidth = 1;
            g.beginPath();
            g.moveTo(7, -2.4); g.lineTo(9, 2.4);
            g.moveTo(11, -2.4); g.lineTo(13, 2.4);
            g.stroke();

            /* Wicked Bat-Winged Obsidian Broadsword Blade (Terraria Night's Edge silhouette) */
            g.fillStyle = '#0d0717';
            g.strokeStyle = charged ? '#f3e8ff' : '#b86cff';
            g.lineWidth = 2.1;
            g.beginPath();
            g.moveTo(18, -4.5);
            g.lineTo(27, -8.5);
            g.lineTo(25, -5.2); /* wicked demonite spine notch 1 */
            g.lineTo(43, -9.2);
            g.lineTo(41, -5.8); /* wicked demonite spine notch 2 */
            g.quadraticCurveTo(55, -6.5, 64, -0.5); /* swept needle point */
            g.quadraticCurveTo(53, 7.8, 36, 7.2);
            g.lineTo(24, 5.2);
            g.lineTo(18, 4.5);
            g.closePath();
            g.fill();
            g.stroke();

            /* Inner Dark-Amethyst Facet Bevel */
            g.fillStyle = '#26143d';
            g.beginPath();
            g.moveTo(20, 0);
            g.lineTo(58, -0.4);
            g.quadraticCurveTo(48, 5.2, 34, 5.0);
            g.lineTo(20, 3.2);
            g.closePath();
            g.fill();

            /* Glowing Abyssal Fuller Channel & 3 Charge Runes along the spine */
            g.strokeStyle = charged ? '#ffffff' : '#d8b4fe';
            g.lineWidth = charged ? 2.2 : 1.5;
            g.beginPath();
            g.moveTo(22, -0.3);
            g.lineTo(54, -0.5);
            g.stroke();

            for (var ri = 0; ri < 3; ri++) {
                var lit = pull >= (ri + 1) * 0.28 || active;
                var rx = 27 + ri * 10;
                g.fillStyle = lit ? (charged ? '#ffffff' : '#e0aaff') : '#5a3286';
                g.beginPath();
                g.moveTo(rx - 2.2, -0.4);
                g.lineTo(rx, -2.3);
                g.lineTo(rx + 2.2, -0.4);
                g.lineTo(rx, 1.5);
                g.closePath();
                g.fill();
            }

            /* Swept Demon-Horn Crossguard + Slit Abyssal Eye */
            g.fillStyle = '#190e2c';
            g.strokeStyle = '#c77dff';
            g.lineWidth = 1.8;
            g.beginPath();
            g.moveTo(15, -3);
            g.quadraticCurveTo(17, -13, 24, -15.5);
            g.quadraticCurveTo(21, -8, 21, -3);
            g.lineTo(21, 3);
            g.quadraticCurveTo(21, 8, 24, 15.5);
            g.quadraticCurveTo(17, 13, 15, 3);
            g.closePath();
            g.fill();
            g.stroke();

            g.fillStyle = charged ? '#ffffff' : '#e0aaff';
            g.beginPath();
            g.ellipse(18.5, 0, 3.2, 2.1, 0, 0, TAU);
            g.fill();
            g.fillStyle = '#120721';
            g.fillRect(17.9, -1.8, 1.2, 3.6);

            /* Full-Charge Star Flare on Crossguard */
            if (charged && !s.displayOnly) {
                var pulseS = 5.5 + Math.sin(t * 0.35) * 1.8;
                g.strokeStyle = '#f3e8ff';
                g.lineWidth = 1.5;
                g.beginPath();
                g.moveTo(18.5 - pulseS, 0); g.lineTo(18.5 + pulseS, 0);
                g.moveTo(18.5, -pulseS); g.lineTo(18.5, pulseS);
                g.stroke();
            }
            g.restore();
        }
    });

    /* Night's Edge Multi-Arc Obsidian-Violet Void Cleave */
    runtime.defineSlashMechanic('voidSword', {
        draw: function (slash) {
            var u = clamp(1 - slash.life / Math.max(1, slash.maxLife), 0, 1);
            var q = Math.sin(u * Math.PI);
            var isTrinity = !!slash.voidTrinity20;
            var side = slash.voidSide20 || 1;
            var r = slash.radius * (0.86 + 0.14 * Math.pow(u, 0.5));
            var halfA = slash.arc * 0.5;

            ctx.save();
            ctx.translate(slash.x, slash.y);
            ctx.rotate(slash.angle);
            ctx.lineCap = 'round';

            /* 1. Sweeping Dark-Nebula Crescent Fill */
            ctx.globalAlpha = q * (isTrinity ? 0.44 : 0.34);
            ctx.fillStyle = '#3c1668';
            ctx.beginPath();
            ctx.arc(0, 0, r, -halfA, halfA, false);
            ctx.arc(-18, side * 4, r * 0.68, halfA, -halfA, true);
            ctx.closePath();
            ctx.fill();

            /* 2. Thick Pitch-Obsidian Void Core Rift (looks like sliced space!) */
            ctx.globalAlpha = q * 0.92;
            ctx.strokeStyle = '#0c0617';
            ctx.lineWidth = isTrinity ? 18 : 13;
            ctx.beginPath();
            ctx.arc(0, 0, r * 0.91, -halfA * 0.94, halfA * 0.94);
            ctx.stroke();

            /* 3. Blazing Amethyst-Magenta Outer Crescent Rim */
            ctx.strokeStyle = isTrinity ? '#d499ff' : '#b86cff';
            ctx.lineWidth = isTrinity ? 7.5 : 5.5;
            ctx.beginPath();
            ctx.arc(0, 0, r, -halfA, halfA);
            ctx.stroke();

            /* 4. Razor Starlight Inner Edge */
            ctx.strokeStyle = '#f5e8ff';
            ctx.lineWidth = isTrinity ? 3.2 : 2.2;
            ctx.beginPath();
            ctx.arc(0, 0, r * 0.99, -halfA * 0.82, halfA * 0.82);
            ctx.stroke();

            /* 5. Secondary Inner Echo Crescent */
            ctx.globalAlpha = q * 0.55;
            ctx.strokeStyle = '#7b2cbf';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(-10, 0, r * 0.72, -halfA * 0.78, halfA * 0.78);
            ctx.stroke();

            /* 6. Radial Dimensional Rift Spikes */
            var spikeCount = isTrinity ? 7 : 5;
            ctx.globalAlpha = q * 0.78;
            ctx.strokeStyle = '#e0aaff';
            ctx.lineWidth = 2;
            for (var i = 0; i < spikeCount; i++) {
                var sa = -halfA * 0.8 + (halfA * 1.6 * i) / (spikeCount - 1);
                ctx.beginPath();
                ctx.moveTo(Math.cos(sa) * r * 0.78, Math.sin(sa) * r * 0.78);
                ctx.lineTo(Math.cos(sa) * (r + (isTrinity ? 14 : 9)), Math.sin(sa) * (r + (isTrinity ? 14 : 9)));
                ctx.stroke();
            }
            ctx.restore();
            return true;
        }
    });

    /* Piercing Crescent Void Wave Projectile (Normal & 3x Big Charged Trinity Waves) */
    runtime.defineProjectileRenderer('voidWave20', {
        draw: function (b, g) {
            var big = !!b.voidBigWave20;
            var scale = big ? 1.48 : 1.0;
            var age = b.voidAge20 || 0;
            var pulse = 1 + Math.sin(age * 0.45) * 0.05;
            g.save();
            g.scale(scale * pulse, scale * pulse);
            g.shadowBlur = 0;
            g.lineJoin = 'round';
            g.lineCap = 'round';

            /* Trailing Ghost Wake Crescent */
            g.save();
            g.globalAlpha = big ? 0.34 : 0.24;
            g.strokeStyle = '#7b2cbf';
            g.lineWidth = 6;
            g.beginPath();
            g.moveTo(-14, -22);
            g.quadraticCurveTo(6, 0, -14, 22);
            g.stroke();
            g.restore();

            /* Outer Soft Violet Rift Halo */
            g.save();
            g.globalAlpha = big ? 0.38 : 0.28;
            g.fillStyle = '#9d4edd';
            g.beginPath();
            g.moveTo(-8, -28);
            g.quadraticCurveTo(24, 0, -8, 28);
            g.quadraticCurveTo(6, 0, -8, -28);
            g.closePath();
            g.fill();
            g.restore();

            /* Main Crescent Blade Body — Pitch Obsidian Interior + Bright Amethyst Rim */
            g.fillStyle = '#0c0618';
            g.strokeStyle = big ? '#d8b4fe' : '#b86cff';
            g.lineWidth = big ? 3.0 : 2.4;
            g.beginPath();
            g.moveTo(-6, -25);
            g.quadraticCurveTo(20, 0, -6, 25);
            g.quadraticCurveTo(5, 0, -6, -25);
            g.closePath();
            g.fill();
            g.stroke();

            /* Razor Starlight Leading Edge */
            g.strokeStyle = '#ffffff';
            g.lineWidth = big ? 2.2 : 1.6;
            g.beginPath();
            g.moveTo(-1, -18);
            g.quadraticCurveTo(19, 0, -1, 18);
            g.stroke();

            /* Central Abyssal Eye Spark on Big Trinity Waves */
            if (big) {
                g.fillStyle = '#f3e8ff';
                g.beginPath();
                g.moveTo(13, 0); g.lineTo(7, -3.5); g.lineTo(3, 0); g.lineTo(7, 3.5);
                g.closePath();
                g.fill();
            }
            g.restore();
        }
    });

    /* Dimensional Rift Slit & Eclipse Halo Effect */
    runtime.defineEffectModel('voidRiftBloom20', {
        update: function (e, step) {
            e.age = (e.age || 0) + step;
            var dur = e.kind === 'trinityCast' ? 22 : e.kind === 'bigHit' ? 18 : 14;
            e.life = Math.max(0, 1 - e.age / dur);
        },
        draw: function (e, g) {
            var t = 1 - e.life;
            var r = (e.radius || 36) * (0.45 + 0.65 * Math.pow(t, 0.55));
            g.save();
            g.translate(e.x, e.y);
            g.rotate(e.angle || 0);
            g.globalAlpha *= e.life;

            g.strokeStyle = '#9d4edd';
            g.lineWidth = e.kind === 'trinityCast' ? 3.2 : 2.2;
            g.beginPath();
            g.arc(0, 0, r, 0, TAU);
            g.stroke();

            /* Dimensional 4-point Void Slit */
            g.fillStyle = '#0d0618';
            g.strokeStyle = '#f3e8ff';
            g.lineWidth = 1.6;
            g.beginPath();
            g.moveTo(r * 0.95, 0);
            g.lineTo(0, -r * 0.24);
            g.lineTo(-r * 0.95, 0);
            g.lineTo(0, r * 0.24);
            g.closePath();
            g.fill();
            g.stroke();
            /* Luminous lavender-white inner rift seam */
            g.strokeStyle = '#ffffff';
            g.lineWidth = 1.4;
            g.globalAlpha *= 0.85;
            g.beginPath();
            g.moveTo(-r * 0.7, 0);
            g.lineTo(r * 0.7, 0);
            g.stroke();
            g.restore();
        }
    });
})();
});

