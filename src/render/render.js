/* Unified renderer: player, world, and graphics settings/lighting */

/* === src/render/player.js === */
/* render/player.js — data, mechanics, and static art belong to this content family. */
'use strict';

DKBoot.add(44, "player", function () {
Player.prototype.drawDashBar = function (g) {
        g = g || ctx;
        var s = accessoryDashState(this),
            max = Math.max(1, s.max || 1),
            flash = clamp(s.readyFlash || 0, 0, 1),
            recharging = s.chainUsed > 0 && s.recharge > 0;
        if (!recharging && flash <= 0 && max < 2) return;
        var shown = Math.min(max, 8),
            totalW = shown === 1 ? 22 : Math.min(44, 20 + (shown - 1) * 6),
            barH = 4,
            gap = shown > 1 ? 1.5 : 0,
            segW = (totalW - (shown - 1) * gap) / shown,
            x0 = -totalW / 2,
            y0 = 20,
            progress = s.rechargeMax > 0 ? clamp(1 - s.recharge / s.rechargeMax, 0, 1) : 1;
        g.save();
        g.translate(this.x, this.y);
        g.shadowBlur = 0;

        if (flash > 0) {
            var expand = (1 - flash) * 4;
            g.save();
            g.globalAlpha = flash * 0.78;
            g.strokeStyle = max > 1 ? '#b8f2ff' : '#9effc8';
            g.lineWidth = 1.5;
            g.strokeRect(x0 - 2 - expand, y0 - 2 - expand * 0.6, totalW + 4 + expand * 2, barH + 4 + expand * 1.2);
            g.restore();
        }

        g.fillStyle = 'rgba(14, 20, 26, 0.88)';
        g.fillRect(x0 - 1, y0 - 1, totalW + 2, barH + 2);
        g.strokeStyle = flash > 0 ? '#d8ffec' : 'rgba(255, 255, 255, 0.28)';
        g.lineWidth = 1;
        g.strokeRect(x0 - 1, y0 - 1, totalW + 2, barH + 2);

        for (var i = 0; i < shown; i++) {
            var sx = x0 + i * (segW + gap),
                isGround = i === 0,
                pipColor = isGround ? '#2ecc71' : '#74b9ff',
                pipHighlight = isGround ? '#9effc8' : '#dff6ff',
                isAvailable = i >= s.chainUsed;

            g.fillStyle = '#2d3740';
            g.fillRect(sx, y0, segW, barH);

            var fillRatio = isAvailable
                ? 1
                : clamp(progress * s.chainUsed - i, 0, 1);

            if (fillRatio > 0) {
                var fw = segW * fillRatio;
                g.globalAlpha = isAvailable ? 0.96 : 0.86;
                g.fillStyle = flash > 0.35 ? pipHighlight : pipColor;
                g.fillRect(sx, y0, fw, barH);
                g.globalAlpha = isAvailable ? 0.55 : 0.32;
                g.fillStyle = pipHighlight;
                g.fillRect(sx, y0, fw, 1.2);
                g.globalAlpha = 1;
            }
        }

        if (max > shown) {
            g.globalAlpha = 0.85;
            g.fillStyle = '#dff6ff';
            g.font = '7px monospace';
            g.textAlign = 'left';
            g.textBaseline = 'middle';
            g.fillText('+' + (max - shown), x0 + totalW + 4, y0 + barH * 0.5);
        }
        g.restore();
    };

Player.prototype.draw = function () {
        if (runtime.skills && typeof runtime.skills.drawUnderPlayer === 'function')
            runtime.skills.drawUnderPlayer(this, ctx);
        if (runtime.combatControls19 && typeof runtime.combatControls19.drawMosinGuide === 'function')
            runtime.combatControls19.drawMosinGuide(this, ctx);

        this.drawRrharilChannel();
        this.drawBody();
        this.drawDashBar(ctx);
        var w = this.weapon,
            state = weaponDrawState(w, this, false, false),
            pose = runtime.weapons.pose(w),
            active = state.active,
            progress = state.progress,
            impact = state.impact,
            chargePull = state.chargePull,
            isThrust = state.isThrust;
        ctx.save();
        ctx.translate(this.x, this.y);
        if (this.invuln > 0) {
            ctx.strokeStyle = 'rgba(255,255,255,.65)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(0, 0, 17, 0, TAU);
            ctx.stroke();
        }
        ctx.restore();
        var wfxPlayer = w && runtime.weapons && typeof runtime.weapons.effectLevel === 'function' ? runtime.weapons.effectLevel(w) : 'max';
        var auraModePlayer = runtimeSettings.graphicsWeaponAuras || 'full';
        var ghostCount = (wfxPlayer === 'minimal' || auraModePlayer === 'minimal') ? 0 : ((wfxPlayer === 'reduced' || auraModePlayer === 'reduced') ? 1 : 3);
        if (active && pose && pose.trails && ghostCount > 0) {
            for (var ai = 0; ai < ghostCount; ai++) {
                var ghostProgress = clamp(progress - ai * 0.065, 0, 1),
                    ghostState = Object.assign({}, state, {
                        progress: ghostProgress,
                        impact: Math.sin(ghostProgress * Math.PI),
                        meleeImpact: meleeVisualImpact(ghostProgress),
                        displayOnly: true,
                    });
                ctx.save();
                ctx.globalAlpha = 0.055 + ai * 0.035;
                ctx.translate(this.x, this.y);
                ctx.rotate(this.angle);
                applyWeaponPose(ctx, w, ghostState);
                drawHeldWeapon(w, true, false, ghostState);
                ctx.restore();
            }
            if (pose.sweep && !isThrust && progress > 0.14 && progress < 0.64) {
                var sweep = meleeSwingAngle(progress, this.attackSide);
                drawBladeCrescent({
                    x: this.x,
                    y: this.y,
                    angle: this.angle + sweep * 0.45,
                    radius: 62,
                    arc: 1.45,
                    color: w.color,
                    life: (0.64 - progress) / 0.5,
                    maxLife: 1,
                });
            }
        }
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        applyWeaponPose(ctx, w, state);
        drawHeldWeapon(w, false, false, state);
        ctx.restore();
        if (runtime.legendaryArt184 && typeof runtime.legendaryArt184.drawActiveLaser === 'function')
            runtime.legendaryArt184.drawActiveLaser(this, ctx);
        if ((active && (w.category === 'MAGIC' || w.category === 'SUMMON')) || this.rrActive) {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(visualTick * 0.035 * this.attackSide);
            ctx.globalAlpha = 0.25 + 0.25 * impact;
            ctx.strokeStyle = w.color;
            ctx.lineWidth = 2;
            for (var cr = 0; cr < 3; cr++) {
                ctx.rotate(TAU / 3);
                ctx.beginPath();
                ctx.arc(0, 0, 28 + cr * 5, -0.45, 0.45);
                ctx.stroke();
            }
            ctx.restore();
        }
        if (w.category === 'ARCHER' && w.id !== 'oakBow' && w.id !== 'constellationBow' && chargePull > 0.08 && !active) {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.angle);
            ctx.globalAlpha = 0.4 + 0.5 * chargePull;
            ctx.strokeStyle = w.color;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(9, 0);
            ctx.lineTo(37 + chargePull * 13, 0);
            ctx.stroke();
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.moveTo(43 + chargePull * 13, 0);
            ctx.lineTo(35 + chargePull * 13, -4);
            ctx.lineTo(35 + chargePull * 13, 4);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }
        if (w && w.id === 'voidSword' && chargePull > 0.04 && !active) {
            var vsReady = chargePull >= 0.85;
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.strokeStyle = vsReady ? '#f5d0fe' : '#c084fc';
            ctx.lineWidth = vsReady ? 3.0 : 2.2;
            ctx.globalAlpha = 0.42 + chargePull * 0.48;
            ctx.beginPath();
            ctx.arc(0, 0, 29, -Math.PI * 0.5, -Math.PI * 0.5 + TAU * clamp(chargePull, 0, 1));
            ctx.stroke();
            ctx.rotate(this.angle);
            for (var vwi = -1; vwi <= 1; vwi++) {
                var vwa = vwi * 0.34;
                ctx.strokeStyle = vsReady ? '#fae8ff' : 'rgba(192, 132, 252, 0.55)';
                ctx.lineWidth = vsReady ? 2.2 : 1.4;
                ctx.beginPath();
                ctx.moveTo(Math.cos(vwa) * 32, Math.sin(vwa) * 32);
                ctx.lineTo(Math.cos(vwa) * (40 + chargePull * 18), Math.sin(vwa) * (40 + chargePull * 18));
                ctx.stroke();
                if (vsReady) {
                    ctx.fillStyle = '#ffffff';
                    ctx.beginPath();
                    ctx.arc(Math.cos(vwa) * 60, Math.sin(vwa) * 60, 2.5, 0, TAU);
                    ctx.fill();
                }
            }
            ctx.restore();
        }
        if (this.voidPhaseTimer20 > 0) {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(-visualTick * 0.075);
            ctx.strokeStyle = '#e0aaff';
            ctx.lineWidth = 2.0;
            ctx.globalAlpha = Math.min(0.75, 0.28 + (this.voidPhaseTimer20 / 210) * 0.45);
            for (var vp = 0; vp < 3; vp++) {
                ctx.rotate(TAU / 3);
                ctx.beginPath();
                ctx.arc(0, 0, 25, -0.52, 0.52);
                ctx.stroke();
            }
            ctx.restore();
        }
        if (this.hearthWarmthTimer20 > 0) {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(visualTick * 0.05);
            ctx.strokeStyle = '#ffb85c';
            ctx.lineWidth = 2.0;
            ctx.globalAlpha = Math.min(0.68, 0.24 + (this.hearthWarmthTimer20 / 270) * 0.42);
            for (var hw = 0; hw < 4; hw++) {
                ctx.rotate(TAU / 4);
                ctx.beginPath();
                ctx.arc(0, 0, 24, -0.38, 0.38);
                ctx.stroke();
            }
            ctx.restore();
        }
        if (this.glacierGlideTimer20 > 0) {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(-visualTick * 0.08);
            ctx.strokeStyle = '#8ef5dc';
            ctx.lineWidth = 2.0;
            ctx.globalAlpha = Math.min(0.72, 0.26 + (this.glacierGlideTimer20 / 150) * 0.44);
            for (var gg = 0; gg < 3; gg++) {
                ctx.rotate(TAU / 3);
                ctx.beginPath();
                ctx.arc(0, 0, 26, -0.45, 0.45);
                ctx.stroke();
            }
            ctx.restore();
        }
        this.drawMythicAttackAura(w, progress, impact);
        if (this.bladeHaloTimer > 0) {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.globalCompositeOperation = 'lighter';
            for (var bh = 0; bh < 7; bh++) {
                var bha = this.bladeHaloAngle + (bh * TAU) / 7,
                    bhr = 76 + Math.sin(visualTick * 0.08 + bh) * 7;
                ctx.save();
                ctx.rotate(bha);
                ctx.translate(bhr, 0);
                ctx.rotate(Math.PI / 2 + 0.35 * Math.sin(visualTick * 0.1 + bh));
                ctx.fillStyle = bh % 2 ? '#ff354d' : '#fff';
                ctx.beginPath();
                ctx.moveTo(0, -13);
                ctx.lineTo(5, 3);
                ctx.lineTo(0, 11);
                ctx.lineTo(-5, 3);
                ctx.closePath();
                ctx.fill();
                ctx.strokeStyle = '#5b0712';
                ctx.stroke();
                ctx.restore();
            }
            ctx.restore();
        }
        if (this.overclock > 0) {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(visualTick * 0.08);
            ctx.strokeStyle = '#70e6ff';
            ctx.lineWidth = 2;
            ctx.globalAlpha = 0.65;
            for (var oc = 0; oc < 4; oc++) {
                ctx.rotate(TAU / 4);
                ctx.beginPath();
                ctx.moveTo(18, 0);
                ctx.lineTo(27, -5);
                ctx.lineTo(34, 4);
                ctx.stroke();
            }
            ctx.restore();
        }
        if (this.lightningWake185 && this.lightningWake185.length > 0 && runtimeSettings.graphicsTrails !== 'off') {
            var lwNodes = this.lightningWake185;
            ctx.save();
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            if (runtimeSettings.graphicsGlow) ctx.globalCompositeOperation = 'lighter';
            var jitterTick = Math.floor(visualTick * 0.85);
            function wakeJitter(idx, axis, scale) {
                var h = Math.sin((idx * 17.3 + jitterTick * 3.7 + (axis ? 9.1 : 0))) * 43758.5453;
                return ((h - Math.floor(h)) * 2 - 1) * scale;
            }
            if (runtime.legendaryArt184 && typeof runtime.legendaryArt184.drawGlowStamp === 'function' && runtimeSettings.graphicsGlow) {
                for (var gwi = 0; gwi < lwNodes.length; gwi += 3) {
                    var gn = lwNodes[gwi];
                    runtime.legendaryArt184.drawGlowStamp(ctx, gn.x, gn.y, 26, '#2e9aff', 0.22 * clamp(gn.life, 0, 1));
                }
                if ((this.lightningDashFollow185 || 0) > 0) {
                    runtime.legendaryArt184.drawGlowStamp(ctx, this.x, this.y, 34, '#74b9ff', 0.32);
                }
            }
            for (var pass = 0; pass < 3; pass++) {
                ctx.beginPath();
                ctx.strokeStyle = pass === 0 ? '#1e6fff' : pass === 1 ? '#74e8ff' : '#ffffff';
                ctx.lineWidth = pass === 0 ? 7.5 : pass === 1 ? 3.2 : 1.5;
                ctx.globalAlpha = pass === 0 ? 0.34 : pass === 1 ? 0.82 : 0.95;
                for (var lwi = 0; lwi < lwNodes.length; lwi++) {
                    var n0 = lwNodes[lwi];
                    var n1 = (lwi + 1 < lwNodes.length) ? lwNodes[lwi + 1] : { x: this.x, y: this.y, life: 1 };
                    var jScale = (pass === 2 ? 4.5 : 7.5) * clamp(n0.life, 0.25, 1);
                    if (lwi === 0) ctx.moveTo(n0.x, n0.y);
                    var mx1 = n0.x + (n1.x - n0.x) * 0.35 + wakeJitter(lwi * 2, 0, jScale);
                    var my1 = n0.y + (n1.y - n0.y) * 0.35 + wakeJitter(lwi * 2, 1, jScale);
                    var mx2 = n0.x + (n1.x - n0.x) * 0.70 + wakeJitter(lwi * 2 + 1, 0, jScale);
                    var my2 = n0.y + (n1.y - n0.y) * 0.70 + wakeJitter(lwi * 2 + 1, 1, jScale);
                    ctx.lineTo(mx1, my1);
                    ctx.lineTo(mx2, my2);
                    ctx.lineTo(n1.x, n1.y);
                    if (pass === 1 && (lwi % 2 === 1) && runtimeSettings.graphicsParticles !== 'off') {
                        var forkAng = Math.atan2(n1.y - n0.y, n1.x - n0.x) + (lwi % 4 === 1 ? 0.75 : -0.75);
                        var forkLen = (12 + (lwi % 3) * 6) * clamp(n0.life, 0.2, 1);
                        ctx.moveTo(mx1, my1);
                        ctx.lineTo(mx1 + Math.cos(forkAng) * forkLen * 0.55 + wakeJitter(lwi + 30, 0, 4), my1 + Math.sin(forkAng) * forkLen * 0.55 + wakeJitter(lwi + 30, 1, 4));
                        ctx.lineTo(mx1 + Math.cos(forkAng) * forkLen, my1 + Math.sin(forkAng) * forkLen);
                        ctx.moveTo(n1.x, n1.y);
                    }
                }
                ctx.stroke();
            }
            if ((this.lightningDashFollow185 || 0) > 0) {
                var cAlpha = clamp((this.lightningDashFollow185 || 0) / 24, 0.2, 1);
                for (var ca = 0; ca < 3; ca++) {
                    var baseA = visualTick * 0.22 + (ca * TAU) / 3;
                    ctx.strokeStyle = ca % 2 ? '#ffffff' : '#74e8ff';
                    ctx.lineWidth = ca % 2 ? 1.5 : 2.4;
                    ctx.globalAlpha = 0.85 * cAlpha;
                    ctx.beginPath();
                    for (var cs = 0; cs <= 4; cs++) {
                        var aStep = baseA + cs * 0.34;
                        var rad = 16 + wakeJitter(ca * 7 + cs, 0, 4.5);
                        var cxp = this.x + Math.cos(aStep) * rad;
                        var cyp = this.y + Math.sin(aStep) * rad;
                        if (cs === 0) ctx.moveTo(cxp, cyp);
                        else ctx.lineTo(cxp, cyp);
                    }
                    ctx.stroke();
                }
            }
            ctx.restore();
        }
        if (this.passives.orbitingWard) {
            var wx = this.x + Math.cos(this.wardAngle) * 46,
                wy = this.y + Math.sin(this.wardAngle) * 46;
            ctx.save();
            if (runtime.legendaryArt184 && typeof runtime.legendaryArt184.drawGlowStamp === 'function' && runtimeSettings.graphicsGlow) {
                runtime.legendaryArt184.drawGlowStamp(ctx, wx, wy, 18, '#00d2d3', 0.32);
            }
            ctx.strokeStyle = 'rgba(112, 230, 255, 0.42)';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.arc(this.x, this.y, 46, this.wardAngle - 0.55, this.wardAngle);
            ctx.stroke();
            ctx.translate(wx, wy);
            ctx.rotate(this.wardAngle * 2);
            ctx.fillStyle = '#00d2d3';
            ctx.strokeStyle = '#e8ffff';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(8, 0);
            ctx.lineTo(0, -6);
            ctx.lineTo(-8, 0);
            ctx.lineTo(0, 6);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        }
        this.drawFloating();

        drawExpansionWhips(this, ctx);
        drawExpansionMinions(this, ctx);
    };

Player.prototype.drawRrharilChannel = function () {
        if (!this.rrActive || this.weapon.handler !== 'rrharil') return;
        var targets = this.getRrharilTargets();
        if (!targets.length) return;
        var sx = this.x + Math.cos(this.angle) * 27,
            sy = this.y + Math.sin(this.angle) * 27,
            grow = clamp(this.rrTime / 90, 0, 1);
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.lineCap = 'round';
        for (var ti = 0; ti < targets.length; ti++) {
            var target = targets[ti],
                dx = target.x - sx,
                dy = target.y - sy,
                len = Math.hypot(dx, dy) || 1,
                nx = -dy / len,
                ny = dx / len;
            for (var t = 0; t < 3; t++) {
                var wobble = Math.sin(visualTick * 0.11 + t * 1.7 + ti) * ((6 + t * 2) * (1 + grow));
                ctx.strokeStyle = t === 0 ? 'rgba(18,2,16,.96)' : t === 1 ? '#e61b5f' : '#ffe1ea';
                ctx.lineWidth = 9 - t * 3;
                ctx.globalAlpha = 0.26 + t * 0.18;
                ctx.beginPath();
                ctx.moveTo(sx, sy);
                ctx.bezierCurveTo(
                    sx + dx * 0.28 + nx * wobble,
                    sy + dy * 0.28 + ny * wobble,
                    sx + dx * 0.7 - nx * wobble,
                    sy + dy * 0.7 - ny * wobble,
                    target.x,
                    target.y,
                );
                ctx.stroke();
            }
            ctx.save();
            ctx.translate(target.x, target.y);
            ctx.rotate(visualTick * 0.028 * (ti % 2 ? -1 : 1));
            ctx.globalAlpha = 0.78;
            ctx.strokeStyle = ti === 0 ? '#fff' : '#ff354d';
            ctx.lineWidth = 2;
            var roots = 3 + Math.floor(grow * 5);
            for (var r = 0; r < roots; r++) {
                ctx.rotate(TAU / roots);
                ctx.beginPath();
                ctx.moveTo(target.radius + 2, 0);
                ctx.quadraticCurveTo(
                    24 + grow * 18,
                    -7 - grow * 6,
                    35 + grow * 27,
                    Math.sin(visualTick * 0.09 + r) * 6,
                );
                ctx.stroke();
            }
            for (var pip = 0; pip < 3; pip++) {
                var pa = (pip * TAU) / 3 - Math.PI / 2;
                ctx.fillStyle = pip < Math.floor(this.rrTime / 30) ? '#fff' : '#4a1022';
                ctx.beginPath();
                ctx.arc(Math.cos(pa) * (target.radius + 20), Math.sin(pa) * (target.radius + 20), 3, 0, TAU);
                ctx.fill();
            }
            ctx.restore();
        }
        ctx.restore();
    };
});

/* === src/render/world.js === */
/* render/world.js — data, mechanics, and static art belong to this content family. */
'use strict';



function floorHash(x, y) {
        var n = (x * 374761393 + y * 668265263 + (BIOMES.indexOf(currentBiome) + 1) * 982451653) | 0;
        n = (n ^ (n >>> 13)) * 1274126177;
        return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
    }

function inSnowbank(x, y) {
        if (currentBiome.hazard !== 'frost') return false;
        var band = Math.floor(y / 450) * 450,
            start = band + 78 + Math.sin(x * 0.0036 + band * 0.0018) * 28,
            end = band + 224 + Math.sin(x * 0.0042 + band * 0.0015) * 42;
        return y > start && y < end;
    }

function drawFloorMotif(cx, cy, art, seed) {
        if (seed > 0.17) return;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.globalAlpha = 0.15;
        ctx.strokeStyle = art.trim;
        ctx.fillStyle = art.trim;
        ctx.lineWidth = 2;
        var m = art.motif;
        if (m === 'ice') {
            ctx.beginPath();
            ctx.moveTo(-22, 12);
            ctx.lineTo(-7, -8);
            ctx.lineTo(5, 4);
            ctx.lineTo(19, -17);
            ctx.moveTo(-7, -8);
            ctx.lineTo(-13, -20);
            ctx.moveTo(5, 4);
            ctx.lineTo(16, 10);
            ctx.stroke();
        } else if (m === 'crack' || m === 'lava') {
            ctx.beginPath();
            ctx.moveTo(-25, -12);
            ctx.lineTo(-7, -3);
            ctx.lineTo(2, 17);
            ctx.lineTo(19, 23);
            ctx.moveTo(-7, -3);
            ctx.lineTo(8, -18);
            ctx.stroke();
        } else if (m === 'circuit') {
            ctx.beginPath();
            ctx.moveTo(-24, -14);
            ctx.lineTo(-6, -14);
            ctx.lineTo(-6, 6);
            ctx.lineTo(18, 6);
            ctx.lineTo(18, 20);
            ctx.stroke();
            ctx.fillRect(-27, -17, 6, 6);
            ctx.fillRect(15, 17, 6, 6);
        } else if (m === 'rift') {
            ctx.beginPath();
            ctx.ellipse(0, 0, 27, 8, -0.2, 0, TAU);
            ctx.stroke();
            ctx.beginPath();
            ctx.ellipse(0, 0, 13, 3, -0.2, 0, TAU);
            ctx.fill();
        } else if (m === 'leaf') {
            ctx.beginPath();
            ctx.moveTo(-24, 18);
            ctx.quadraticCurveTo(-5, -10, 22, -18);
            ctx.stroke();
            ctx.beginPath();
            ctx.ellipse(-8, 3, 10, 5, -0.7, 0, TAU);
            ctx.ellipse(8, -9, 9, 4, 0.55, 0, TAU);
            ctx.stroke();
        } else if (m === 'wave') {
            ctx.beginPath();
            ctx.moveTo(-30, 5);
            ctx.bezierCurveTo(-14, -10, -2, 20, 12, 5);
            ctx.bezierCurveTo(19, -3, 24, -2, 30, 5);
            ctx.stroke();
        } else if (m === 'rune') {
            ctx.strokeRect(-16, -16, 32, 32);
            ctx.beginPath();
            ctx.moveTo(-16, -16);
            ctx.lineTo(16, 16);
            ctx.moveTo(16, -16);
            ctx.lineTo(-16, 16);
            ctx.stroke();
        } else if (m === 'facet') {
            ctx.beginPath();
            ctx.moveTo(0, -25);
            ctx.lineTo(22, 12);
            ctx.lineTo(0, 25);
            ctx.lineTo(-22, 12);
            ctx.closePath();
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(0, -25);
            ctx.lineTo(0, 25);
            ctx.moveTo(-22, 12);
            ctx.lineTo(22, 12);
            ctx.stroke();
        } else if (m === 'gear') {
            ctx.beginPath();
            ctx.arc(0, 0, 20, 0, TAU);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(0, 0, 6, 0, TAU);
            ctx.stroke();
            for (var g = 0; g < 6; g++) {
                ctx.rotate(TAU / 6);
                ctx.fillRect(19, -3, 10, 6);
            }
        } else if (m === 'bone') {
            ctx.fillRect(-21, -2, 42, 4);
            ctx.beginPath();
            ctx.arc(-21, 0, 5, 0, TAU);
            ctx.arc(21, 0, 5, 0, TAU);
            ctx.fill();
        } else if (m === 'spore') {
            for (var s = 0; s < 5; s++) {
                var a = (s * TAU) / 5;
                ctx.beginPath();
                ctx.arc(Math.cos(a) * 18, Math.sin(a) * 14, 3 + (s % 2), 0, TAU);
                ctx.stroke();
            }
        }
        ctx.restore();
    }

function drawTimberFence() {
        var limit = ARENA_LIMIT;
        ctx.save();
        ctx.fillStyle = '#0d1724';
        var width = WORLD_LIMIT - limit;
        ctx.fillRect(-WORLD_LIMIT, -WORLD_LIMIT, WORLD_LIMIT * 2, width);
        ctx.fillRect(-WORLD_LIMIT, limit, WORLD_LIMIT * 2, width);
        ctx.fillRect(-WORLD_LIMIT, -limit, width, limit * 2);
        ctx.fillRect(limit, -limit, width, limit * 2);
        function pine(x, y, sc) {
            if (!isWorldVisible(x, y, 130)) return;
            ctx.save();
            ctx.translate(x, y);
            ctx.scale(sc || 1, sc || 1);
            ctx.fillStyle = '#1a1310';
            ctx.fillRect(-5, 12, 10, 28);
            for (var k = 0; k < 3; k++) {
                var spread = 36 - k * 7,
                    top = -50 + k * 20;
                ctx.fillStyle = k === 0 ? '#16303d' : k === 1 ? '#1b3a49' : '#214556';
                ctx.beginPath();
                ctx.moveTo(0, top);
                ctx.lineTo(-spread, top + 48);
                ctx.lineTo(spread, top + 48);
                ctx.closePath();
                ctx.fill();
                ctx.fillStyle = 'rgba(186, 222, 248, 0.48)';
                ctx.beginPath();
                ctx.moveTo(0, top);
                ctx.lineTo(-spread * 0.58, top + 27);
                ctx.quadraticCurveTo(0, top + 22, spread * 0.58, top + 27);
                ctx.closePath();
                ctx.fill();
            }
            ctx.restore();
        }
        for (var tree = -limit + 60; tree < limit; tree += 155) {
            var scA = 0.94 + (Math.abs(tree) % 3) * 0.07;
            var scB = 0.92 + (Math.abs(tree) % 2) * 0.09;
            pine(tree, -limit - 78, scA);
            pine(tree + 52, limit + 82, scB);
            pine(-limit - 76, tree + 25, scB);
            pine(limit + 80, tree + 75, scA);
        }
        /* Snow-dusted cedar timber rails */
        ctx.strokeStyle = '#4a3325';
        ctx.lineWidth = 9;
        ctx.strokeRect(-limit, -limit, limit * 2, limit * 2);
        ctx.strokeStyle = 'rgba(186, 222, 248, 0.52)';
        ctx.lineWidth = 3;
        ctx.strokeRect(-limit - 2, -limit - 2, limit * 2 + 4, limit * 2 + 4);
        /* Snow-capped fence posts + warm glowing iron lanterns */
        var idxPost = 0;
        for (var fp = -limit; fp <= limit; fp += 110) {
            var posts = [[fp, -limit], [fp, limit], [-limit, fp], [limit, fp]];
            for (var pi = 0; pi < posts.length; pi++) {
                var pxp = posts[pi][0], pyp = posts[pi][1];
                if (!isWorldVisible(pxp, pyp, 40)) continue;
                ctx.fillStyle = '#3b281d';
                ctx.fillRect(pxp - 8, pyp - 8, 16, 16);
                ctx.fillStyle = '#bcdbf2';
                ctx.beginPath();
                ctx.arc(pxp, pyp - 3, 7, Math.PI, TAU);
                ctx.fill();
                if ((idxPost + pi) % 2 === 0) {
                    ctx.fillStyle = '#ffb85c';
                    ctx.beginPath();
                    ctx.arc(pxp, pyp, 4.2, 0, TAU);
                    ctx.fill();
                    ctx.fillStyle = '#fff3d1';
                    ctx.beginPath();
                    ctx.arc(pxp, pyp, 2.0, 0, TAU);
                    ctx.fill();
                }
            }
            idxPost++;
        }
        ctx.restore();
    }

function drawDungeonWalls(art) {
        if (currentBiome.hazard === 'frost') {
            drawTimberFence();
            return;
        }
        var vb = refreshViewBounds();
        if (
            vb.left > -ARENA_LIMIT &&
            vb.right < ARENA_LIMIT &&
            vb.top > -ARENA_LIMIT &&
            vb.bottom < ARENA_LIMIT
        )
            return;
        var width = WORLD_LIMIT - ARENA_LIMIT;
        ctx.fillStyle = art.wall;
        ctx.fillRect(-WORLD_LIMIT, -WORLD_LIMIT, WORLD_LIMIT * 2, width);
        ctx.fillRect(-WORLD_LIMIT, ARENA_LIMIT, WORLD_LIMIT * 2, width);
        ctx.fillRect(-WORLD_LIMIT, -ARENA_LIMIT, width, ARENA_LIMIT * 2);
        ctx.fillRect(ARENA_LIMIT, -ARENA_LIMIT, width, ARENA_LIMIT * 2);
        ctx.fillStyle = art.wallTop;
        ctx.fillRect(-WORLD_LIMIT, -ARENA_LIMIT - 22, WORLD_LIMIT * 2, 22);
        ctx.fillRect(-WORLD_LIMIT, ARENA_LIMIT, WORLD_LIMIT * 2, 22);
        ctx.fillRect(-ARENA_LIMIT - 22, -ARENA_LIMIT, 22, ARENA_LIMIT * 2);
        ctx.fillRect(ARENA_LIMIT, -ARENA_LIMIT, 22, ARENA_LIMIT * 2);
        ctx.strokeStyle = art.seam;
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (var b = -WORLD_LIMIT; b < WORLD_LIMIT; b += 110) {
            ctx.rect(b, -WORLD_LIMIT, 110, width);
            ctx.rect(b, ARENA_LIMIT, 110, width);
            ctx.rect(-WORLD_LIMIT, b, width, 110);
            ctx.rect(ARENA_LIMIT, b, width, 110);
        }
        ctx.stroke();
        ctx.strokeStyle = art.trim;
        ctx.lineWidth = 5;
        ctx.strokeRect(-ARENA_LIMIT, -ARENA_LIMIT, ARENA_LIMIT * 2, ARENA_LIMIT * 2);
        ctx.fillStyle = art.trim;
        var corners = [
            [-ARENA_LIMIT, -ARENA_LIMIT],
            [ARENA_LIMIT, -ARENA_LIMIT],
            [-ARENA_LIMIT, ARENA_LIMIT],
            [ARENA_LIMIT, ARENA_LIMIT],
        ];
        for (var c = 0; c < corners.length; c++) {
            ctx.fillRect(corners[c][0] - 18, corners[c][1] - 18, 36, 36);
            ctx.fillStyle = art.wallTop;
            ctx.fillRect(corners[c][0] - 12, corners[c][1] - 12, 24, 24);
            ctx.fillStyle = art.trim;
        }
        var kind = currentBiome.hazard;
        ctx.save();
        for (var edge = -ARENA_LIMIT; edge < ARENA_LIMIT; edge += 120) {
            for (var side = 0; side < 4; side++) {
                var ex = side < 2 ? edge + 60 : side === 2 ? -ARENA_LIMIT : ARENA_LIMIT,
                    ey = side < 2 ? (side === 0 ? -ARENA_LIMIT : ARENA_LIMIT) : edge + 60;
                if (!isWorldVisible(ex, ey, 130)) continue;
                ctx.save();
                ctx.translate(ex, ey);
                ctx.rotate(side < 2 ? 0 : Math.PI / 2);
                ctx.strokeStyle = art.trim;
                ctx.lineWidth = 2.5;
                ctx.globalAlpha = 0.65;
                ctx.beginPath();
                if (kind === 'thorn') {
                    ctx.moveTo(-46, -12);
                    ctx.bezierCurveTo(-18, 18, 12, -24, 49, 12);
                    ctx.moveTo(-24, 10);
                    ctx.lineTo(-33, -5);
                    ctx.moveTo(21, -8);
                    ctx.lineTo(33, 10);
                } else if (kind === 'tide') {
                    for (var t = -1; t <= 1; t++) {
                        ctx.moveTo(-48, t * 9);
                        ctx.quadraticCurveTo(-17, t * 9 - 11, 0, t * 9);
                        ctx.quadraticCurveTo(18, t * 9 + 10, 48, t * 9);
                    }
                } else if (kind === 'void') {
                    ctx.moveTo(-48, 8);
                    ctx.lineTo(-14, -12);
                    ctx.lineTo(8, 4);
                    ctx.lineTo(45, -9);
                    ctx.moveTo(-14, -12);
                    ctx.lineTo(-24, -25);
                } else if (kind === 'gear') {
                    ctx.arc(0, 0, 19, 0, TAU);
                    ctx.moveTo(-48, 0);
                    ctx.lineTo(-20, 0);
                    ctx.moveTo(20, 0);
                    ctx.lineTo(48, 0);
                } else {
                    ctx.moveTo(-48, -8);
                    ctx.lineTo(-20, 6);
                    ctx.lineTo(4, -14);
                    ctx.lineTo(27, 9);
                    ctx.lineTo(47, -6);
                }
                ctx.stroke();
                ctx.restore();
            }
        }
        ctx.restore();
    }

function drawNightWinterFloor() {
        var w = viewportWidth / currentZoom + 400,
            h = viewportHeight / currentZoom + 400,
            left = camera.x - 180,
            top = camera.y - 180,
            limit = ARENA_LIMIT;
        ctx.fillStyle = '#0d1724';
        ctx.fillRect(left, top, w, h);

        ctx.save();
        ctx.beginPath();
        ctx.rect(-limit, -limit, limit * 2, limit * 2);
        ctx.clip();

        /* PINEHEARTH HOMESTEAD: Moonlit Slate Village Cobblestones */
        var night = ctx.createLinearGradient(left, top, left + w, top + h);
        night.addColorStop(0, '#213349');
        night.addColorStop(0.55, '#1b2b3e');
        night.addColorStop(1, '#152233');
        ctx.fillStyle = night;
        ctx.fillRect(left, top, w, h);

        var cw = 112, ch = 84;
        for (var gy1 = Math.floor(top / ch) * ch; gy1 < top + h + ch; gy1 += ch) {
            var rIdx = Math.round(gy1 / ch);
            var off1 = (rIdx % 2) * (cw * 0.5);
            for (var gx1 = Math.floor((left - off1) / cw) * cw + off1; gx1 < left + w + cw; gx1 += cw) {
                var h1 = floorHash(gx1, gy1);
                if (h1 > 0.58) {
                    ctx.fillStyle = 'rgba(165, 206, 240, 0.045)';
                    ctx.fillRect(gx1 + 3, gy1 + 3, cw - 6, ch - 6);
                } else if (h1 < 0.24) {
                    ctx.fillStyle = 'rgba(8, 15, 26, 0.11)';
                    ctx.fillRect(gx1 + 3, gy1 + 3, cw - 6, ch - 6);
                }
                ctx.strokeStyle = 'rgba(118, 158, 196, 0.16)';
                ctx.lineWidth = 1.6;
                ctx.strokeRect(gx1 + 3, gy1 + 3, cw - 6, ch - 6);
            }
        }

        /* Sculpted mid-tone powdery snowbank bands (aligned with inSnowbank physics!) */
        for (var by = Math.floor((top - 230) / 450) * 450; by < top + h + 320; by += 450) {
            ctx.beginPath();
            ctx.moveTo(left - 50, by + 78);
            for (var bx = left - 50; bx <= left + w + 100; bx += 65)
                ctx.lineTo(bx, by + 78 + Math.sin(bx * 0.0036 + by * 0.0018) * 28);
            for (bx = left + w + 100; bx >= left - 50; bx -= 65)
                ctx.lineTo(bx, by + 224 + Math.sin(bx * 0.0042 + by * 0.0015) * 42);
            ctx.closePath();
            ctx.fillStyle = 'rgba(54, 84, 116, 0.52)';
            ctx.fill();
            ctx.strokeStyle = 'rgba(168, 212, 245, 0.30)';
            ctx.lineWidth = 2.2;
            ctx.stroke();
        }
        ctx.restore();
        drawTimberFence();
    }

function drawGlacierBiomeFloor20() {
        /* AURORA GLACIER VAULT (Option 2): Deep Sapphire Lake Ice, Sunken Colonnade & Branching Fractures */
        var w = viewportWidth / currentZoom + 400,
            h = viewportHeight / currentZoom + 400,
            left = camera.x - 180,
            top = camera.y - 180,
            limit = ARENA_LIMIT;
        ctx.fillStyle = '#0b1926';
        ctx.fillRect(left, top, w, h);

        ctx.save();
        ctx.beginPath();
        ctx.rect(-limit, -limit, limit * 2, limit * 2);
        ctx.clip();

        var g2 = ctx.createLinearGradient(left, top, left + w, top + h);
        g2.addColorStop(0, '#183a50');
        g2.addColorStop(0.5, '#143044');
        g2.addColorStop(1, '#0f2536');
        ctx.fillStyle = g2;
        ctx.fillRect(left, top, w, h);

        /* Soft sub-surface emerald-and-cyan aurora reflection beneath the lake ice */
        var subAurora = ctx.createRadialGradient(-240, -320, 60, -240, -320, 960);
        subAurora.addColorStop(0, 'rgba(78, 224, 192, 0.11)');
        subAurora.addColorStop(0.55, 'rgba(74, 168, 224, 0.07)');
        subAurora.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = subAurora;
        ctx.fillRect(left, top, w, h);

        /* Faint sunken ancient temple colonnade visible deep beneath the clear lake ice */
        ctx.strokeStyle = 'rgba(92, 174, 212, 0.085)';
        ctx.lineWidth = 5;
        var colStartX = Math.floor((left - 240) / 360) * 360;
        var colStartY = Math.floor((top - 220) / 340) * 340;
        for (var rx = colStartX; rx < left + w + 240; rx += 360) {
            for (var ry = colStartY; ry < top + h + 220; ry += 340) {
                ctx.strokeRect(rx, ry, 210, 170);
                ctx.beginPath();
                ctx.arc(rx + 105, ry + 85, 54, 0, TAU);
                ctx.stroke();
            }
        }

        /* Seamless jittered ice-sheet fracture network + trapped frozen bubbles */
        var cell2 = 150;
        function icePt(ix, iy) {
            var hA = floorHash(ix * 13, iy * 29),
                hB = floorHash(iy * 19, ix * 37);
            return [ix * cell2 + (hA - 0.5) * 68, iy * cell2 + (hB - 0.5) * 68];
        }
        var ix0 = Math.floor(left / cell2) - 1,
            ix1 = Math.ceil((left + w) / cell2) + 1;
        var iy0 = Math.floor(top / cell2) - 1,
            iy1 = Math.ceil((top + h) / cell2) + 1;
        for (var ix = ix0; ix < ix1; ix++) {
            for (var iy = iy0; iy < iy1; iy++) {
                var p00 = icePt(ix, iy),
                    p10 = icePt(ix + 1, iy),
                    p11 = icePt(ix + 1, iy + 1),
                    p01 = icePt(ix, iy + 1);
                var hCell = floorHash(ix, iy);
                ctx.beginPath();
                ctx.moveTo(p00[0], p00[1]);
                ctx.lineTo(p10[0], p10[1]);
                ctx.lineTo(p11[0], p11[1]);
                ctx.lineTo(p01[0], p01[1]);
                ctx.closePath();
                if (hCell > 0.66) {
                    ctx.fillStyle = 'rgba(142, 236, 255, 0.042)';
                    ctx.fill();
                } else if (hCell < 0.25) {
                    ctx.fillStyle = 'rgba(6, 18, 28, 0.08)';
                    ctx.fill();
                }
                ctx.strokeStyle = hCell > 0.5 ? 'rgba(138, 226, 248, 0.20)' : 'rgba(76, 156, 196, 0.15)';
                ctx.lineWidth = hCell > 0.72 ? 2.0 : 1.2;
                ctx.stroke();
                if (hCell < 0.34) {
                    var bx2 = (p00[0] + p11[0]) * 0.5,
                        by2 = (p00[1] + p11[1]) * 0.5;
                    ctx.fillStyle = 'rgba(196, 246, 255, 0.22)';
                    ctx.beginPath();
                    ctx.arc(bx2, by2, 3.0, 0, TAU);
                    ctx.fill();
                    ctx.beginPath();
                    ctx.arc(bx2 + 8, by2 + 5, 1.7, 0, TAU);
                    ctx.fill();
                }
            }
        }
        ctx.restore();

        /* Faceted Glacier Ice-Cliff Perimeter & Prism Crystal Spires */
        ctx.fillStyle = '#18384e';
        ctx.fillRect(-limit - 30, -limit - 30, (limit + 30) * 2, 30);
        ctx.fillRect(-limit - 30, limit, (limit + 30) * 2, 30);
        ctx.fillRect(-limit - 30, -limit, 30, limit * 2);
        ctx.fillRect(limit, -limit, 30, limit * 2);
        ctx.strokeStyle = '#7ad9f5';
        ctx.lineWidth = 3;
        ctx.strokeRect(-limit, -limit, limit * 2, limit * 2);
        for (var sp = -limit + 55; sp < limit; sp += 95) {
            var sv = Math.abs(sp) % 3;
            var spires = [
                [sp, -limit - 6, 0],
                [sp, limit + 6, Math.PI],
                [-limit - 6, sp, -Math.PI * 0.5],
                [limit + 6, sp, Math.PI * 0.5],
            ];
            for (var si2 = 0; si2 < spires.length; si2++) {
                if (!isWorldVisible(spires[si2][0], spires[si2][1], 50)) continue;
                ctx.save();
                ctx.translate(spires[si2][0], spires[si2][1]);
                ctx.rotate(spires[si2][2]);
                ctx.fillStyle = sv === 0 ? '#2b6785' : '#21516b';
                ctx.strokeStyle = '#b5f2ff';
                ctx.lineWidth = 1.7;
                var wSp = 18 + sv * 5,
                    hSp = 15 + sv * 6;
                ctx.beginPath();
                ctx.moveTo(-wSp, 6);
                ctx.lineTo(-wSp * 0.35, -hSp);
                ctx.lineTo(wSp * 0.45, -hSp * 0.72);
                ctx.lineTo(wSp, 6);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
                ctx.restore();
            }
        }
    }

function drawEmberBiomeFloor19() {
        var kind = currentBiome.hazard,
            left = camera.x - 180,
            top = camera.y - 180,
            vw = viewportWidth / currentZoom + 360,
            vh = viewportHeight / currentZoom + 360,
            limit = ARENA_LIMIT;

        if (kind === 'crucible') {
            /* === SOLAR CRUCIBLE (Balanced Sunlit Sandstone & Burnished Bronze Foundry) === */
            ctx.fillStyle = '#1e1615';
            ctx.fillRect(left, top, vw, vh);

            ctx.save();
            ctx.beginPath();
            ctx.rect(-limit, -limit, limit * 2, limit * 2);
            ctx.clip();

            var cGround = ctx.createLinearGradient(left, top, left + vw, top + vh);
            cGround.addColorStop(0, '#3e2c27');
            cGround.addColorStop(0.5, '#342521');
            cGround.addColorStop(1, '#2b1f1c');
            ctx.fillStyle = cGround;
            ctx.fillRect(left, top, vw, vh);

            if (runtimeSettings.graphicsLighting) {
                var sun = ctx.createRadialGradient(-640, -680, 80, -640, -680, 1560);
                sun.addColorStop(0, 'rgba(232, 174, 102, 0.10)');
                sun.addColorStop(0.55, 'rgba(186, 102, 56, 0.045)');
                sun.addColorStop(1, 'rgba(0, 0, 0, 0)');
                ctx.fillStyle = sun;
                ctx.fillRect(left, top, vw, vh);
            }

            /* Clean matte sandstone ashlar tiles with subtle carved antique-brass inlays */
            var cell2 = 150;
            for (var gx2 = Math.floor(left / cell2) * cell2; gx2 < left + vw + cell2; gx2 += cell2) {
                for (var gy2 = Math.floor(top / cell2) * cell2; gy2 < top + vh + cell2; gy2 += cell2) {
                    var hsh2 = floorHash(gx2, gy2);
                    if (hsh2 > 0.62) {
                        ctx.fillStyle = 'rgba(255, 222, 184, 0.032)';
                        ctx.fillRect(gx2 + 3, gy2 + 3, cell2 - 6, cell2 - 6);
                    } else if (hsh2 < 0.28) {
                        ctx.fillStyle = 'rgba(18, 10, 9, 0.06)';
                        ctx.fillRect(gx2 + 3, gy2 + 3, cell2 - 6, cell2 - 6);
                    }
                    ctx.strokeStyle = 'rgba(168, 126, 86, 0.14)';
                    ctx.lineWidth = 1.6;
                    ctx.strokeRect(gx2 + 4, gy2 + 4, cell2 - 8, cell2 - 8);
                    if (hsh2 > 0.64) {
                        ctx.save();
                        ctx.translate(gx2 + cell2 * 0.5, gy2 + cell2 * 0.5);
                        ctx.rotate(Math.PI / 4);
                        ctx.strokeStyle = 'rgba(205, 158, 96, 0.15)';
                        ctx.lineWidth = 1.5;
                        ctx.strokeRect(-18, -18, 36, 36);
                        ctx.restore();
                    }
                }
            }

            /* Balanced Recessed Basalt-Bronze Aqueduct Channels (calm warm ember shimmer at rest) */
            var chSpan = 450;
            for (var cy = Math.floor((top - chSpan) / chSpan) * chSpan + 120; cy < top + vh + chSpan; cy += chSpan) {
                ctx.fillStyle = '#241816';
                ctx.fillRect(left - 40, cy - 11, vw + 80, 22);
                ctx.fillStyle = '#7d5b3c';
                ctx.fillRect(left - 40, cy - 13.5, vw + 80, 2.5);
                ctx.fillRect(left - 40, cy + 11, vw + 80, 2.5);
                ctx.fillStyle = '#a85729';
                ctx.fillRect(left - 40, cy - 5, vw + 80, 10);
                ctx.fillStyle = '#cf8c46';
                ctx.fillRect(left - 40, cy - 1.5, vw + 80, 3);
            }
            for (var cx3 = Math.floor((left - chSpan) / chSpan) * chSpan + 120; cx3 < left + vw + chSpan; cx3 += chSpan) {
                ctx.fillStyle = '#241816';
                ctx.fillRect(cx3 - 10, top - 40, 20, vh + 80);
                ctx.fillStyle = '#7d5b3c';
                ctx.fillRect(cx3 - 12.5, top - 40, 2.5, vh + 80);
                ctx.fillRect(cx3 + 10, top - 40, 2.5, vh + 80);
                ctx.fillStyle = '#a85729';
                ctx.fillRect(cx3 - 4.5, top - 40, 9, vh + 80);
                ctx.fillStyle = '#cf8c46';
                ctx.fillRect(cx3 - 1.4, top - 40, 2.8, vh + 80);
            }
            ctx.restore();

            /* Warm Architectural Sandstone-Bronze Perimeter Walls + Sluice Spouts */
            ctx.fillStyle = '#573a2b';
            ctx.fillRect(-limit - 24, -limit - 24, (limit + 24) * 2, 24);
            ctx.fillRect(-limit, limit, (limit + 24) * 2, 24);
            ctx.fillRect(-limit - 24, -limit, 24, (limit + 24) * 2);
            ctx.fillRect(limit, -limit - 24, 24, (limit + 24) * 2);
            ctx.strokeStyle = '#ba8d54';
            ctx.lineWidth = 3.8;
            ctx.strokeRect(-limit, -limit, limit * 2, limit * 2);
            var spCoords = [-780, -330, 120, 570];
            for (var si = 0; si < spCoords.length; si++) {
                var sp = spCoords[si];
                ctx.fillStyle = '#38221b';
                ctx.strokeStyle = '#c99855';
                ctx.lineWidth = 2.4;
                ctx.fillRect(sp - 18, -limit - 22, 36, 24);
                ctx.strokeRect(sp - 18, -limit - 22, 36, 24);
                ctx.fillRect(sp - 18, limit - 2, 36, 24);
                ctx.strokeRect(sp - 18, limit - 2, 36, 24);
                ctx.fillRect(-limit - 22, sp - 18, 24, 36);
                ctx.strokeRect(-limit - 22, sp - 18, 24, 36);
                ctx.fillRect(limit - 2, sp - 18, 24, 36);
                ctx.strokeRect(limit - 2, sp - 18, 24, 36);
            }
            return;
        }

        if (kind === 'catacomb') {
            /* === TORCHLIT CATACOMB (Shadow & Lantern Crypt) === */
            ctx.fillStyle = '#0c0810';
            ctx.fillRect(left, top, vw, vh);

            ctx.save();
            ctx.beginPath();
            ctx.rect(-limit, -limit, limit * 2, limit * 2);
            ctx.clip();

            ctx.fillStyle = '#231a1e';
            ctx.fillRect(left, top, vw, vh);

            /* Dungeon Cobblestone Masonry Bricks */
            var bw = 96, bh = 64;
            for (var gyC = Math.floor(top / bh) * bh; gyC < top + vh + bh; gyC += bh) {
                var rowC = Math.round(gyC / bh);
                var offC = (rowC % 2) * (bw * 0.5);
                for (var gxC = Math.floor((left - bw) / bw) * bw; gxC < left + vw + bw; gxC += bw) {
                    var txC = gxC + offC;
                    var hshC = floorHash(gxC, gyC);
                    ctx.fillStyle = hshC > 0.66 ? '#312529' : hshC > 0.33 ? '#281e22' : '#20171b';
                    ctx.fillRect(txC + 2, gyC + 2, bw - 4, bh - 4);
                    ctx.fillStyle = 'rgba(255, 215, 180, 0.05)';
                    ctx.fillRect(txC + 3, gyC + 3, bw - 6, 3);
                }
            }

            /* Sunken Iron Furnace Grates glowing warm amber beneath the floor */
            var spanC = 380;
            for (var xC = Math.floor((left - spanC) / spanC) * spanC; xC < left + vw + spanC; xC += spanC) {
                for (var yC = Math.floor((top - spanC) / spanC) * spanC; yC < top + vh + spanC; yC += spanC) {
                    var seedC = floorHash(xC / spanC, yC / spanC);
                    var gcx = xC + 130 + seedC * 110,
                        gcy = yC + 125 + floorHash(yC / spanC, xC / spanC) * 115;
                    if (gcx < -limit + 70 || gcy < -limit + 60 || gcx > limit - 70 || gcy > limit - 60) continue;
                    ctx.save();
                    ctx.translate(gcx, gcy);
                    ctx.fillStyle = 'rgba(255, 102, 32, 0.25)';
                    ctx.fillRect(-44, -28, 88, 56);
                    ctx.strokeStyle = '#120d10';
                    ctx.lineWidth = 5;
                    ctx.strokeRect(-44, -28, 88, 56);
                    for (var bar = -32; bar <= 32; bar += 16) {
                        ctx.beginPath();
                        ctx.moveTo(bar, -28);
                        ctx.lineTo(bar, 28);
                        ctx.stroke();
                    }
                    ctx.strokeStyle = '#5e4849';
                    ctx.lineWidth = 2;
                    ctx.strokeRect(-46, -30, 92, 60);
                    ctx.restore();
                }
            }
            ctx.restore();

            /* Thick Catacomb Masonry Walls + Glowing Iron Wall Sconces on all 4 sides */
            ctx.fillStyle = '#3d2c2e';
            ctx.fillRect(-limit - 28, -limit - 28, (limit + 28) * 2, 28);
            ctx.fillRect(-limit, limit, (limit + 28) * 2, 28);
            ctx.fillRect(-limit - 28, -limit, 28, (limit + 28) * 2);
            ctx.fillRect(limit, -limit - 28, 28, (limit + 28) * 2);
            ctx.strokeStyle = '#7d594e';
            ctx.lineWidth = 4;
            ctx.strokeRect(-limit, -limit, limit * 2, limit * 2);
            for (var sb = -limit + 120; sb < limit; sb += 210) {
                var sPts = [
                    [sb, -limit - 12],
                    [sb, limit + 12],
                    [-limit - 12, sb],
                    [limit + 12, sb],
                ];
                for (var spi = 0; spi < sPts.length; spi++) {
                    var sx2 = sPts[spi][0], sy2 = sPts[spi][1];
                    ctx.fillStyle = '#1c1518';
                    ctx.beginPath();
                    ctx.arc(sx2, sy2, 13, 0, TAU);
                    ctx.fill();
                    ctx.strokeStyle = '#b07b52';
                    ctx.lineWidth = 2.5;
                    ctx.stroke();
                    ctx.fillStyle = '#ff9838';
                    ctx.beginPath();
                    ctx.arc(sx2, sy2, 7.5, 0, TAU);
                    ctx.fill();
                    ctx.fillStyle = '#fff2be';
                    ctx.beginPath();
                    ctx.arc(sx2, sy2, 3.5, 0, TAU);
                    ctx.fill();
                }
            }
            return;
        }

        /* === ASH HALLS (Smoldering Ashfall Cathedral) === */
        ctx.fillStyle = '#151013';
        ctx.fillRect(left, top, vw, vh);

        ctx.save();
        ctx.beginPath();
        ctx.rect(-limit, -limit, limit * 2, limit * 2);
        ctx.clip();

        var aGround = ctx.createLinearGradient(left, top, left + vw, top + vh);
        aGround.addColorStop(0, '#362d2c');
        aGround.addColorStop(0.5, '#282223');
        aGround.addColorStop(1, '#1e191b');
        ctx.fillStyle = aGround;
        ctx.fillRect(left, top, vw, vh);

        var cell1 = 155;
        ctx.strokeStyle = 'rgba(18, 13, 15, 0.52)';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (var gx1 = Math.floor(left / cell1) * cell1; gx1 < left + vw + cell1; gx1 += cell1) {
            for (var gy1 = Math.floor(top / cell1) * cell1; gy1 < top + vh + cell1; gy1 += cell1) {
                ctx.rect(gx1, gy1, cell1, cell1);
            }
        }
        ctx.stroke();

        for (var band = Math.floor((top - 260) / 350) * 350; band < top + vh + 320; band += 350) {
            ctx.beginPath();
            ctx.moveTo(left - 60, band + 70);
            for (var xx = left - 60; xx <= left + vw + 100; xx += 55)
                ctx.lineTo(xx, band + 70 + Math.sin(xx * 0.0042 + band * 0.002) * 30);
            for (xx = left + vw + 100; xx >= left - 60; xx -= 55)
                ctx.lineTo(xx, band + 188 + Math.sin(xx * 0.0038 + band * 0.0017 + 1.2) * 36);
            ctx.closePath();
            ctx.fillStyle = 'rgba(106, 94, 92, 0.34)';
            ctx.fill();

            ctx.strokeStyle = 'rgba(196, 182, 176, 0.38)';
            ctx.lineWidth = 3;
            ctx.beginPath();
            for (xx = left - 60; xx <= left + vw + 100; xx += 55) {
                var ay = band + 70 + Math.sin(xx * 0.0042 + band * 0.002) * 30;
                if (xx === left - 60) ctx.moveTo(xx, ay);
                else ctx.lineTo(xx, ay);
            }
            ctx.stroke();

            ctx.strokeStyle = 'rgba(235, 102, 44, 0.36)';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            for (xx = left - 60; xx <= left + vw + 100; xx += 55) {
                var cy2 = band + 188 + Math.sin(xx * 0.0038 + band * 0.0017 + 1.2) * 36;
                if (xx === left - 60) ctx.moveTo(xx, cy2);
                else ctx.lineTo(xx, cy2);
            }
            ctx.stroke();
        }

        var span1 = 340;
        for (var x = Math.floor((left - span1) / span1) * span1; x < left + vw + span1; x += span1) {
            for (var y = Math.floor((top - span1) / span1) * span1; y < top + vh + span1; y += span1) {
                var seed = floorHash(x / span1, y / span1);
                var cx = x + 110 + seed * 120,
                    cy3 = y + 105 + floorHash(y / span1, x / span1) * 125;
                ctx.save();
                ctx.translate(cx, cy3);
                ctx.fillStyle = 'rgba(155, 142, 138, 0.16)';
                ctx.beginPath();
                ctx.ellipse(0, 0, 56, 21, -0.25, 0, TAU);
                ctx.fill();
                ctx.strokeStyle = 'rgba(255, 132, 62, 0.34)';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(-30, 6);
                ctx.lineTo(-4, -3);
                ctx.lineTo(24, 8);
                ctx.stroke();
                ctx.restore();
            }
        }
        ctx.restore();

        /* Ruined Cathedral Border Masonry + Glowing Clerestory Furnace Slits */
        ctx.fillStyle = '#3b3132';
        ctx.fillRect(-limit - 26, -limit - 26, (limit + 26) * 2, 26);
        ctx.fillRect(-limit, limit, (limit + 26) * 2, 26);
        ctx.fillRect(-limit - 26, -limit, 26, (limit + 26) * 2);
        ctx.fillRect(limit, -limit - 26, 26, (limit + 26) * 2);
        ctx.strokeStyle = '#9c8680';
        ctx.lineWidth = 4;
        ctx.strokeRect(-limit, -limit, limit * 2, limit * 2);
        for (var g = -limit + 90; g < limit; g += 240) {
            ctx.fillStyle = 'rgba(255, 204, 142, 0.56)';
            ctx.fillRect(g, -limit - 22, 54, 8);
            ctx.fillRect(-limit - 22, g, 8, 54);
        }
    }

function drawVoidBiomeFloor20() {
        var left = camera.x - 180,
            top = camera.y - 180,
            vw = viewportWidth / currentZoom + 360,
            vh = viewportHeight / currentZoom + 360,
            limit = ARENA_LIMIT;

        /* === VOID FOUNDRY: NEBULA RUINS (Option 3 — Shattered Astral Cathedral & Lavender Ash) === */
        ctx.fillStyle = '#15101e';
        ctx.fillRect(left, top, vw, vh);

        ctx.save();
        ctx.beginPath();
        ctx.rect(-limit, -limit, limit * 2, limit * 2);
        ctx.clip();

        /* Balanced mid-tone weathered ash-violet cathedral ground */
        var g = ctx.createLinearGradient(left, top, left + vw, top + vh);
        g.addColorStop(0, '#31283f');
        g.addColorStop(0.5, '#282034');
        g.addColorStop(1, '#20192b');
        ctx.fillStyle = g;
        ctx.fillRect(left, top, vw, vh);

        /* Soft nebula horizon wash from upper-left */
        if (runtimeSettings.graphicsLighting) {
            var neb = ctx.createRadialGradient(-560, -600, 80, -560, -600, 1580);
            neb.addColorStop(0, 'rgba(186, 138, 232, 0.14)');
            neb.addColorStop(0.55, 'rgba(116, 78, 168, 0.06)');
            neb.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = neb;
            ctx.fillRect(left, top, vw, vh);
        }

        /* Cathedral Flagstones */
        var cell = 156;
        ctx.strokeStyle = 'rgba(20, 14, 30, 0.46)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (var gx = Math.floor(left / cell) * cell; gx < left + vw + cell; gx += cell) {
            for (var gy = Math.floor(top / cell) * cell; gy < top + vh + cell; gy += cell) {
                ctx.rect(gx, gy, cell, cell);
            }
        }
        ctx.stroke();

        /* Wind-drifted lavender ash dunes + faint rift seams */
        for (var band = Math.floor((top - 260) / 350) * 350; band < top + vh + 320; band += 350) {
            ctx.beginPath();
            ctx.moveTo(left - 60, band + 70);
            for (var xx = left - 60; xx <= left + vw + 100; xx += 55)
                ctx.lineTo(xx, band + 70 + Math.sin(xx * 0.0042 + band * 0.002) * 30);
            for (xx = left + vw + 100; xx >= left - 60; xx -= 55)
                ctx.lineTo(xx, band + 186 + Math.sin(xx * 0.0038 + band * 0.0017 + 1.2) * 36);
            ctx.closePath();
            ctx.fillStyle = 'rgba(128, 108, 158, 0.22)';
            ctx.fill();

            ctx.strokeStyle = 'rgba(205, 182, 235, 0.30)';
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            for (xx = left - 60; xx <= left + vw + 100; xx += 55) {
                var ay = band + 70 + Math.sin(xx * 0.0042 + band * 0.002) * 30;
                if (xx === left - 60) ctx.moveTo(xx, ay);
                else ctx.lineTo(xx, ay);
            }
            ctx.stroke();

            ctx.strokeStyle = 'rgba(178, 118, 232, 0.28)';
            ctx.lineWidth = 2.0;
            ctx.beginPath();
            for (xx = left - 60; xx <= left + vw + 100; xx += 55) {
                var cy2 = band + 186 + Math.sin(xx * 0.0038 + band * 0.0017 + 1.2) * 36;
                if (xx === left - 60) ctx.moveTo(xx, cy2);
                else ctx.lineTo(xx, cy2);
            }
            ctx.stroke();
        }

        /* Scattered fallen monolith rubble & rune slabs */
        var span = 340;
        for (var x = Math.floor((left - span) / span) * span; x < left + vw + span; x += span) {
            for (var y = Math.floor((top - span) / span) * span; y < top + vh + span; y += span) {
                var seed = floorHash(x / span, y / span);
                var rcx = x + 110 + seed * 120,
                    rcy = y + 105 + floorHash(y / span, x / span) * 120;
                ctx.save();
                ctx.translate(rcx, rcy);
                ctx.rotate((seed - 0.5) * 0.8);
                ctx.fillStyle = 'rgba(72, 56, 94, 0.55)';
                ctx.strokeStyle = 'rgba(164, 136, 198, 0.36)';
                ctx.lineWidth = 1.8;
                ctx.fillRect(-26, -12, 52, 24);
                ctx.strokeRect(-26, -12, 52, 24);
                ctx.strokeStyle = 'rgba(208, 166, 255, 0.35)';
                ctx.beginPath();
                ctx.moveTo(-14, 0);
                ctx.lineTo(14, 0);
                ctx.stroke();
                ctx.restore();
            }
        }
        ctx.restore();

        /* Ruined Astral Cathedral Border Masonry + Violet Clerestory Slits */
        ctx.fillStyle = '#3b2f4c';
        ctx.fillRect(-limit - 26, -limit - 26, (limit + 26) * 2, 26);
        ctx.fillRect(-limit, limit, (limit + 26) * 2, 26);
        ctx.fillRect(-limit - 26, -limit, 26, (limit + 26) * 2);
        ctx.fillRect(limit, -limit - 26, 26, (limit + 26) * 2);
        ctx.strokeStyle = '#9a80ba';
        ctx.lineWidth = 4;
        ctx.strokeRect(-limit, -limit, limit * 2, limit * 2);
        for (var gs = -limit + 90; gs < limit; gs += 240) {
            ctx.fillStyle = 'rgba(216, 180, 255, 0.50)';
            ctx.fillRect(gs, -limit - 22, 54, 8);
            ctx.fillRect(gs, limit + 14, 54, 8);
            ctx.fillRect(-limit - 22, gs, 8, 54);
            ctx.fillRect(limit + 14, gs, 8, 54);
        }
    }

function drawStaticBiomeFloor() {
        if (currentBiome.hazard === 'frost') {
            drawNightWinterFloor();
            return;
        }
        if (currentBiome.hazard === 'glacier') {
            drawGlacierBiomeFloor20();
            return;
        }
        if (currentBiome.hazard === 'ember' || currentBiome.hazard === 'crucible' || currentBiome.hazard === 'catacomb') {
            drawEmberBiomeFloor19();
            return;
        }
        if (currentBiome.hazard === 'void') {
            drawVoidBiomeFloor20();
            return;
        }
        var kind = currentBiome.hazard,
            art = BIOME_ART[kind],
            span = kind === 'gear' ? 370 : 420,
            left = camera.x - 180,
            top = camera.y - 180,
            vw = viewportWidth / currentZoom + 360,
            vh = viewportHeight / currentZoom + 360;
        var ground = ctx.createLinearGradient(left, top, left + vw, top + vh);
        ground.addColorStop(0, art.tileB);
        ground.addColorStop(0.52, art.tileA);
        ground.addColorStop(1, currentBiome.floor);
        ctx.fillStyle = ground;
        ctx.fillRect(left, top, vw, vh);
        // Large, world-anchored contours connect through the view, then sparse set pieces add identity.
        for (var band = Math.floor((top - 300) / 310) * 310; band < top + vh + 300; band += 310) {
            ctx.beginPath();
            ctx.moveTo(left - 70, band + 82);
            for (var xx = left - 70; xx < left + vw + 100; xx += 55)
                ctx.lineTo(xx, band + 82 + Math.sin(xx * 0.004 + band * 0.002) * 24);
            for (xx = left + vw + 100; xx >= left - 70; xx -= 55)
                ctx.lineTo(xx, band + 173 + Math.sin(xx * 0.0043 + band * 0.002) * 26);
            ctx.closePath();
            ctx.fillStyle =
                kind === 'ember'
                    ? 'rgba(12,10,10,.29)'
                    : kind === 'thorn'
                      ? 'rgba(28,62,34,.37)'
                      : kind === 'tide'
                        ? 'rgba(7,76,91,.40)'
                        : kind === 'void'
                          ? 'rgba(30,9,38,.52)'
                          : 'rgba(106,83,37,.22)';
            ctx.fill();
            ctx.strokeStyle =
                kind === 'ember'
                    ? 'rgba(220,94,42,.38)'
                    : kind === 'thorn'
                      ? 'rgba(103,160,94,.29)'
                      : kind === 'tide'
                        ? 'rgba(101,205,220,.38)'
                        : kind === 'void'
                          ? 'rgba(224,76,189,.30)'
                          : 'rgba(204,164,81,.28)';
            ctx.lineWidth = kind === 'tide' ? 6 : 3;
            ctx.beginPath();
            ctx.moveTo(left - 70, band + 82);
            for (xx = left - 70; xx < left + vw + 100; xx += 55)
                ctx.lineTo(xx, band + 82 + Math.sin(xx * 0.004 + band * 0.002) * 24);
            ctx.stroke();
            if (kind === 'tide') {
                ctx.strokeStyle = 'rgba(170,232,228,.19)';
                ctx.lineWidth = 2;
                for (var water = 1; water < 4; water++) {
                    ctx.beginPath();
                    ctx.moveTo(left - 70, band + 82 + water * 16);
                    for (xx = left - 70; xx < left + vw + 100; xx += 55)
                        ctx.lineTo(
                            xx,
                            band + 82 + water * 16 + Math.sin(xx * 0.004 + band * 0.002 + water * 0.6) * 24,
                        );
                    ctx.stroke();
                }
            }
            if (kind === 'thorn') {
                ctx.strokeStyle = 'rgba(119,188,103,.20)';
                ctx.lineWidth = 9;
                ctx.beginPath();
                ctx.moveTo(left - 70, band + 183);
                for (xx = left - 70; xx < left + vw + 100; xx += 75)
                    ctx.lineTo(xx, band + 183 + Math.sin(xx * 0.003 + band * 0.004) * 28);
                ctx.stroke();
            }
        }
        var sx = Math.floor((left - span) / span) * span,
            sy = Math.floor((top - span) / span) * span;
        for (var x = sx; x < left + vw + span; x += span)
            for (var y = sy; y < top + vh + span; y += span) {
                if (
                    x > ARENA_LIMIT + 100 ||
                    y > ARENA_LIMIT + 100 ||
                    x + span < -ARENA_LIMIT - 100 ||
                    y + span < -ARENA_LIMIT - 100
                )
                    continue;
                var seed = floorHash(x / span, y / span),
                    cx = x + 80 + seed * 240,
                    cy = y + 65 + floorHash(y / span, x / span) * 255;
                // All authored tile shapes, rotations and strokes fit inside this margin.
                // No animation or random-number consumption happens in these decorations.
                if (!isWorldVisible(cx, cy, 180)) continue;
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate((seed - 0.5) * 0.5);
                if (kind === 'ember') {
                    ctx.fillStyle = '#291c17';
                    ctx.strokeStyle = '#563022';
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.moveTo(-95, -30);
                    ctx.lineTo(-46, -70);
                    ctx.lineTo(49, -51);
                    ctx.lineTo(106, 18);
                    ctx.lineTo(68, 57);
                    ctx.lineTo(-63, 49);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();
                    ctx.strokeStyle = seed > 0.45 ? '#b5502d' : '#6f3625';
                    ctx.lineWidth = seed > 0.45 ? 5 : 3;
                    ctx.beginPath();
                    ctx.moveTo(-62, -18);
                    ctx.lineTo(-12, -4);
                    ctx.lineTo(32, 31);
                    ctx.lineTo(84, 36);
                    ctx.moveTo(-12, -4);
                    ctx.lineTo(29, -31);
                    ctx.stroke();
                    ctx.strokeStyle = 'rgba(255,178,78,.35)';
                    ctx.lineWidth = 1.5;
                    ctx.stroke();
                    if (seed > 0.65) {
                        ctx.fillStyle = '#f7a655';
                        ctx.beginPath();
                        ctx.arc(-12, -4, 3, 0, TAU);
                        ctx.fill();
                    }
                } else if (kind === 'thorn') {
                    ctx.strokeStyle = '#496d45';
                    ctx.lineWidth = 14;
                    ctx.beginPath();
                    ctx.moveTo(-135, 55);
                    ctx.bezierCurveTo(-49, -59, 34, 66, 131, -47);
                    ctx.stroke();
                    ctx.strokeStyle = '#9cc480';
                    ctx.lineWidth = 2;
                    ctx.stroke();
                    ctx.fillStyle = '#40734c';
                    for (var leaf = 0; leaf < 5; leaf++) {
                        var lx = -85 + leaf * 36,
                            ly = Math.sin(leaf * 1.8 + seed) * 28;
                        ctx.beginPath();
                        ctx.ellipse(lx, ly, 17, 6, -0.5 + leaf * 0.2, 0, TAU);
                        ctx.fill();
                    }
                    if (seed > 0.55) {
                        ctx.fillStyle = '#d6c996';
                        ctx.beginPath();
                        ctx.arc(38, -48, 5, 0, TAU);
                        ctx.fill();
                    }
                } else if (kind === 'tide') {
                    ctx.fillStyle = 'rgba(51,104,111,.45)';
                    ctx.beginPath();
                    ctx.moveTo(-104, -39);
                    ctx.lineTo(35, -65);
                    ctx.lineTo(103, -21);
                    ctx.lineTo(78, 46);
                    ctx.lineTo(-57, 58);
                    ctx.closePath();
                    ctx.fill();
                    ctx.strokeStyle = 'rgba(132,213,216,.33)';
                    ctx.lineWidth = 3;
                    ctx.stroke();
                    ctx.strokeStyle = '#70bbc4';
                    ctx.lineWidth = 2;
                    for (var rip = 0; rip < 3; rip++) {
                        ctx.beginPath();
                        ctx.arc(-22 + rip * 39, 7 + rip * 8, 8 + rip * 4, 0.05, Math.PI * 0.85);
                        ctx.stroke();
                    }
                    ctx.fillStyle = 'rgba(180,236,235,.38)';
                    ctx.fillRect(-53, -41, 36, 3);
                } else if (kind === 'void') {
                    ctx.fillStyle = '#0a0812';
                    ctx.beginPath();
                    ctx.moveTo(-119, -27);
                    ctx.lineTo(-68, -75);
                    ctx.lineTo(22, -55);
                    ctx.lineTo(100, -9);
                    ctx.lineTo(75, 66);
                    ctx.lineTo(-23, 49);
                    ctx.closePath();
                    ctx.fill();
                    ctx.strokeStyle = '#79396d';
                    ctx.lineWidth = 4;
                    ctx.stroke();
                    ctx.strokeStyle = 'rgba(236,99,198,.55)';
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.moveTo(-86, -25);
                    ctx.lineTo(-33, 3);
                    ctx.lineTo(10, -18);
                    ctx.lineTo(59, 29);
                    ctx.moveTo(-33, 3);
                    ctx.lineTo(-26, 39);
                    ctx.stroke();
                    if (seed > 0.55) {
                        ctx.fillStyle = '#d77aca';
                        ctx.beginPath();
                        ctx.arc(10, -18, 4, 0, TAU);
                        ctx.fill();
                    }
                } else {
                    ctx.strokeStyle = '#947849';
                    ctx.lineWidth = 8;
                    ctx.beginPath();
                    ctx.arc(0, 0, 68, 0, TAU);
                    ctx.stroke();
                    ctx.strokeStyle = '#e0be72';
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.arc(0, 0, 52, 0, TAU);
                    ctx.arc(0, 0, 24, 0, TAU);
                    ctx.stroke();
                    ctx.fillStyle = '#59472c';
                    ctx.beginPath();
                    ctx.arc(0, 0, 18, 0, TAU);
                    ctx.fill();
                    ctx.strokeStyle = '#ceae69';
                    ctx.lineWidth = 3;
                    for (var tooth = 0; tooth < 10; tooth++) {
                        var angle = (tooth * TAU) / 10;
                        ctx.beginPath();
                        ctx.moveTo(Math.cos(angle) * 71, Math.sin(angle) * 71);
                        ctx.lineTo(Math.cos(angle) * 88, Math.sin(angle) * 88);
                        ctx.stroke();
                    }
                    ctx.fillStyle = '#efdc9e';
                    ctx.beginPath();
                    ctx.arc(0, 0, 4, 0, TAU);
                    ctx.fill();
                }
                ctx.restore();
            }
        drawDungeonWalls(art);
    }

function drawBiomeWeather(front) {
        if (drawNewBiomeWeather(front)) return;
        var kind = currentBiome.hazard;
        if (kind !== 'spore' && kind !== 'mirror') {
            var kind = currentBiome.hazard,
                w = viewportWidth / currentZoom,
                h = viewportHeight / currentZoom,
                t = visualTick;
            if (kind === 'frost') {
                var count = front ? (w > 850 ? 28 : 18) : w > 850 ? 22 : 14;
                ctx.save();
                ctx.lineCap = 'round';
                for (var i = 0; i < count; i++) {
                    var layer = front ? 1.32 : 0.65,
                        seed = i * 73.31 + (front ? 277 : 0),
                        x =
                            ((((seed * 1.97 + t * (0.52 + (i % 4) * 0.09) * layer) % (w + 110)) + w + 110) %
                                (w + 110)) -
                            55,
                        y =
                            ((((seed * 2.63 + t * (1.15 + (i % 5) * 0.15) * layer) % (h + 110)) + h + 110) %
                                (h + 110)) -
                            55,
                        wx = camera.x + x + Math.sin(t * 0.025 + i) * 7,
                        wy = camera.y + y;
                    ctx.globalAlpha = front ? 0.38 + (i % 4) * 0.07 : 0.15 + (i % 5) * 0.04;
                    ctx.strokeStyle = front ? '#d8f2ff' : '#7ea8c8';
                    ctx.lineWidth = front ? (i % 9 === 0 ? 2.6 : 1.4) : 1;
                    ctx.beginPath();
                    ctx.moveTo(wx, wy);
                    ctx.lineTo(wx - (front ? 6 : 2.5) - (i % 3) * 1.5, wy + (front ? 9 : 4.5));
                    ctx.stroke();
                    if (front && i % 11 === 0) {
                        ctx.fillStyle = '#e6f7ff';
                        ctx.beginPath();
                        ctx.arc(wx, wy, 1.8, 0, TAU);
                        ctx.fill();
                    }
                }
                if (front) {
                    ctx.globalAlpha = 0.08;
                    ctx.strokeStyle = '#b8e2ff';
                    ctx.lineWidth = 7;
                    var gy = camera.y + ((t * 0.65) % (h + 260)) - 80;
                    ctx.beginPath();
                    ctx.moveTo(camera.x - 90, gy);
                    ctx.bezierCurveTo(
                        camera.x + w * 0.3,
                        gy - 26,
                        camera.x + w * 0.65,
                        gy + 20,
                        camera.x + w + 90,
                        gy - 18,
                    );
                    ctx.stroke();
                }
                ctx.restore();
                return;
            }
            if (kind === 'glacier') {
                if (front) {
                    ctx.save();
                    for (var gi = 0; gi < 26; gi++) {
                        var gSeed = gi * 113.7;
                        var gx = camera.x + ((((gSeed * 1.9 + t * (0.28 + (gi % 3) * 0.08)) % (w + 90)) + w + 90) % (w + 90)) - 45;
                        var gy = camera.y + ((((gSeed * 2.4 + Math.sin(t * 0.018 + gi) * 18 + t * 0.22) % (h + 90)) + h + 90) % (h + 90)) - 45;
                        ctx.globalAlpha = 0.36 + (gi % 3) * 0.11;
                        ctx.fillStyle = gi % 2 === 0 ? '#9ef7e4' : '#bfefff';
                        ctx.beginPath();
                        ctx.moveTo(gx, gy - 3.0);
                        ctx.lineTo(gx + 2.2, gy);
                        ctx.lineTo(gx, gy + 3.0);
                        ctx.lineTo(gx - 2.2, gy);
                        ctx.closePath();
                        ctx.fill();
                    }
                    ctx.restore();
                }
                return;
            }
            if (kind === 'ember' || kind === 'crucible' || kind === 'catacomb') {
                ctx.save();
                if (kind === 'crucible') {
                    if (front) {
                        for (var si = 0; si < 20; si++) {
                            var ss = si * 97.3;
                            var sx = camera.x + ((((ss * 2.4 + Math.sin(t * 0.02 + si) * 14) % (w + 70)) + w + 70) % (w + 70)) - 35;
                            var sy = camera.y + ((((ss * 1.9 - t * 0.48) % (h + 70)) + h + 70) % (h + 70)) - 35;
                            ctx.globalAlpha = 0.34 + (si % 3) * 0.08;
                            ctx.fillStyle = si % 2 === 0 ? '#f0c474' : '#d98744';
                            ctx.beginPath();
                            ctx.moveTo(sx, sy - 3.2);
                            ctx.lineTo(sx + 2.0, sy);
                            ctx.lineTo(sx, sy + 3.2);
                            ctx.lineTo(sx - 2.0, sy);
                            ctx.closePath();
                            ctx.fill();
                        }
                    }
                } else if (kind === 'catacomb') {
                    if (front) {
                        for (var ci = 0; ci < 28; ci++) {
                            var cs = ci * 97.1;
                            var cxp = camera.x + ((((cs * 2.5 + Math.sin(t * 0.02 + ci) * 18) % (w + 60)) + w + 60) % (w + 60)) - 30;
                            var cyp = camera.y + ((((cs * 1.7 - t * 0.44) % (h + 60)) + h + 60) % (h + 60)) - 30;
                            ctx.globalAlpha = 0.48 + (ci % 3) * 0.16;
                            ctx.fillStyle = ci % 2 ? '#ffd68a' : '#ff8c42';
                            ctx.beginPath();
                            ctx.arc(cxp, cyp, 1.5 + (ci % 3) * 0.5, 0, TAU);
                            ctx.fill();
                        }
                    }
                } else {
                    var ashCount = front ? 34 : 20;
                    ctx.lineCap = 'round';
                    for (var ai = 0; ai < ashCount; ai++) {
                        var asalt = ai * 83.7 + (front ? 211 : 19);
                        var apx = camera.x + ((((asalt * 2.7 + t * (front ? 1.15 : 0.45)) % (w + 90)) + w + 90) % (w + 90)) - 45;
                        var apy = camera.y + ((((asalt * 1.9 + t * (front ? 0.35 : 0.15)) % (h + 90)) + h + 90) % (h + 90)) - 45;
                        if (ai % 3 === 0) {
                            ctx.globalAlpha = front ? 0.78 : 0.42;
                            ctx.strokeStyle = ai % 6 === 0 ? '#ffd88a' : '#ff7b3b';
                            ctx.lineWidth = front ? 2.1 : 1.3;
                            ctx.beginPath();
                            ctx.moveTo(apx, apy);
                            ctx.lineTo(apx - (front ? 7.5 : 4.2), apy - (front ? 2.8 : 1.4));
                            ctx.stroke();
                        } else {
                            ctx.globalAlpha = front ? 0.45 : 0.24;
                            ctx.fillStyle = '#d4c6c0';
                            ctx.beginPath();
                            ctx.arc(apx, apy, front ? 1.7 : 1.1, 0, TAU);
                            ctx.fill();
                        }
                    }
                }
                ctx.restore();
                return;
            }
            if (kind === 'void') {
                if (front) {
                    ctx.save();
                    for (var vi = 0; vi < 26; vi++) {
                        var vs = vi * 89.3 + 41;
                        var vx = camera.x + ((((vs * 2.5 + Math.sin(t * 0.022 + vi) * 16) % (w + 80)) + w + 80) % (w + 80)) - 40;
                        var vy = camera.y + ((((vs * 1.9 - t * 0.40) % (h + 80)) + h + 80) % (h + 80)) - 40;
                        ctx.globalAlpha = 0.36 + (vi % 3) * 0.14;
                        if (vi % 4 === 0) {
                            /* Levitating miniature stone ruin shard */
                            ctx.save();
                            ctx.translate(vx, vy);
                            ctx.rotate(t * 0.02 + vi);
                            ctx.fillStyle = '#9c82bf';
                            ctx.fillRect(-3.2, -3.2, 6.4, 6.4);
                            ctx.restore();
                        } else {
                            ctx.fillStyle = vi % 2 === 0 ? '#e3c7ff' : '#a984d9';
                            ctx.beginPath();
                            ctx.arc(vx, vy, 1.5 + (vi % 3) * 0.45, 0, TAU);
                            ctx.fill();
                        }
                    }
                    ctx.restore();
                }
                return;
            }
            if (!front) return;
            var color =
                    kind === 'ember'
                        ? '#ffaf69'
                        : kind === 'thorn'
                          ? '#bbf487'
                          : kind === 'tide'
                            ? '#87dfdf'
                            : kind === 'void'
                              ? '#f193db'
                              : '#e5cf86',
                countOther = kind === 'thorn' ? 32 : 22;
            ctx.save();
            for (var q = 0; q < countOther; q++) {
                var salt = q * 91.7,
                    px =
                        ((((salt * 2.7 + t * (kind === 'tide' ? 0.3 : 0.13)) % (w + 80)) + w + 80) %
                            (w + 80)) -
                        40,
                    py =
                        ((((salt * 1.8 - t * (kind === 'ember' ? 0.6 : 0.2)) % (h + 80)) + h + 80) %
                            (h + 80)) -
                        40;
                ctx.globalAlpha = 0.24 + (q % 4) * 0.08;
                ctx.fillStyle = color;
                ctx.beginPath();
                ctx.arc(camera.x + px, camera.y + py, 1.5 + (q % 5) * 0.35, 0, TAU);
                ctx.fill();
            }
            ctx.restore();
            return;
        }
        var w = viewportWidth / currentZoom,
            h = viewportHeight / currentZoom,
            t = visualTick,
            count = front ? 31 : 19;
        ctx.save();
        for (var i = 0; i < count; i++) {
            var salt = i * 83.27 + (front ? 127 : 9),
                x = ((((salt * 2.17 + t * (front ? 0.2 : 0.09)) % (w + 90)) + w + 90) % (w + 90)) - 45,
                y =
                    ((((salt * 3.71 - t * (kind === 'spore' ? 0.15 : 0.25)) % (h + 90)) + h + 90) %
                        (h + 90)) -
                    45;
            x += camera.x + Math.sin(t * 0.014 + i * 1.3) * (front ? 11 : 6);
            y += camera.y;
            ctx.globalAlpha = (front ? 0.22 : 0.1) + (i % 4) * 0.06;
            ctx.fillStyle =
                kind === 'spore'
                    ? i % 3
                        ? '#89dfff'
                        : '#b8c2ff'
                    : i % 3 === 0
                      ? '#ffbfe9'
                      : i % 3 === 1
                        ? '#9edfff'
                        : '#c4baff';
            if (kind === 'mirror' && i % 4 === 0) {
                ctx.strokeStyle = ctx.fillStyle;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(x - 3, y);
                ctx.lineTo(x + 3, y);
                ctx.moveTo(x, y - 3);
                ctx.lineTo(x, y + 3);
                ctx.stroke();
            } else {
                ctx.beginPath();
                ctx.arc(x, y, 1.2 + (i % 3) * 0.5, 0, TAU);
                ctx.fill();
            }
        }
        ctx.restore();
    }

function drawAtmosphere() {
        drawNewBiomeAtmosphere();
    }

function drawFloor() {
        if (drawNewBiomeFloor()) return;
        var kind = currentBiome.hazard;
        if (kind !== 'spore' && kind !== 'mirror') {
            drawStaticBiomeFloor();
            return;
        }
        var art = BIOME_ART[kind],
            left = camera.x - 150,
            top = camera.y - 150,
            w = viewportWidth / currentZoom + 300,
            h = viewportHeight / currentZoom + 300,
            t = visualTick,
            span = 330;
        ctx.save();
        var ground = ctx.createLinearGradient(left, top, left + w, top + h);
        ground.addColorStop(0, art.tileB);
        ground.addColorStop(0.5, art.tileA);
        ground.addColorStop(1, currentBiome.floor);
        ctx.fillStyle = ground;
        ctx.fillRect(left, top, w, h);
        for (var band = Math.floor((top - 220) / 290) * 290; band < top + h + 240; band += 290) {
            ctx.beginPath();
            ctx.moveTo(left - 70, band + 65);
            for (var bx = left - 70; bx < left + w + 90; bx += 65)
                ctx.lineTo(bx, band + 65 + Math.sin(bx * 0.0035 + band * 0.004) * 37);
            for (bx = left + w + 90; bx >= left - 70; bx -= 65)
                ctx.lineTo(bx, band + 158 + Math.sin(bx * 0.004 + band * 0.003) * 28);
            ctx.closePath();
            ctx.fillStyle = kind === 'spore' ? 'rgba(0,7,27,.42)' : 'rgba(23,9,37,.38)';
            ctx.fill();
            ctx.strokeStyle = kind === 'spore' ? 'rgba(63,153,237,.20)' : 'rgba(220,139,240,.20)';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(left - 70, band + 65);
            for (bx = left - 70; bx < left + w + 90; bx += 65)
                ctx.lineTo(bx, band + 65 + Math.sin(bx * 0.0035 + band * 0.004) * 37);
            ctx.stroke();
        }
        for (var gx = Math.floor((left - span) / span) * span; gx < left + w + span; gx += span)
            for (var gy = Math.floor((top - span) / span) * span; gy < top + h + span; gy += span) {
                if (
                    gx > ARENA_LIMIT ||
                    gy > ARENA_LIMIT ||
                    gx + span < -ARENA_LIMIT ||
                    gy + span < -ARENA_LIMIT
                )
                    continue;
                var seed = floorHash(gx / span, gy / span),
                    seed2 = floorHash(gy / span + 47, gx / span - 19),
                    x = gx + 72 + seed * 180,
                    y = gy + 74 + seed2 * 177;
                if (!isWorldVisible(x, y, 180)) continue;
                if (kind === 'spore') {
                    ctx.fillStyle = '#0b2446';
                    ctx.beginPath();
                    ctx.ellipse(x, y, 105, 42, seed - 0.5, 0, TAU);
                    ctx.fill();
                    ctx.strokeStyle = 'rgba(68,186,226,.24)';
                    ctx.lineWidth = 2;
                    ctx.stroke();
                    ctx.strokeStyle = 'rgba(86,174,234,.18)';
                    ctx.lineWidth = 2;
                    for (var vein = 0; vein < 3; vein++) {
                        ctx.beginPath();
                        ctx.moveTo(x - 105, y + vein * 12 - 12);
                        ctx.bezierCurveTo(
                            x - 44,
                            y - 30 + vein * 17,
                            x + 30,
                            y + 32 - vein * 12,
                            x + 109,
                            y + vein * 9 - 14,
                        );
                        ctx.stroke();
                    }
                    if(runtimeSettings.graphicsLighting) {
                    var bloom = ctx.createRadialGradient(x, y - 18, 3, x, y - 18, 105);
                    bloom.addColorStop(0, 'rgba(53,150,246,.17)');
                    bloom.addColorStop(1, 'rgba(39,118,235,0)');
                    ctx.fillStyle = bloom;
                    ctx.fillRect(x - 105, y - 123, 210, 210);
                    }
                    if (seed < 0.43) {
                        expansionMushroom(ctx, x - 17, y - 13, 42 + seed2 * 27, seed * 9, 0.61);
                        expansionMushroom(ctx, x + 38, y + 17, 18 + seed * 14, seed2 * 7, 0.56);
                    } else {
                        ctx.fillStyle = 'rgba(143,232,255,.42)';
                        for (var moss = 0; moss < 9; moss++) {
                            ctx.beginPath();
                            ctx.arc(
                                x - 70 + moss * 17,
                                y + Math.sin(moss * 1.7 + seed) * 20,
                                1.8 + (moss % 2),
                                0,
                                TAU,
                            );
                            ctx.fill();
                        }
                    }
                } else {
                    ctx.save();
                    ctx.translate(x, y);
                    ctx.rotate((seed - 0.5) * 0.4);
                    ctx.fillStyle = '#322941';
                    ctx.strokeStyle = 'rgba(188,167,221,.28)';
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.moveTo(-104, -24);
                    ctx.lineTo(-53, -63);
                    ctx.lineTo(47, -52);
                    ctx.lineTo(109, 3);
                    ctx.lineTo(52, 52);
                    ctx.lineTo(-64, 43);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();
                    ctx.strokeStyle = 'rgba(169,223,246,.21)';
                    ctx.beginPath();
                    ctx.moveTo(-104, -24);
                    ctx.lineTo(0, -4);
                    ctx.lineTo(52, 52);
                    ctx.moveTo(0, -4);
                    ctx.lineTo(47, -52);
                    ctx.stroke();
                    if (seed < 0.6) {
                        ctx.globalAlpha = 0.74;
                        expansionCrystal(ctx, -18, -4, 30 + seed2 * 25, '#ab91e9', -0.21);
                        expansionCrystal(ctx, 8, 9, 22 + seed * 14, '#63bfec', 0.31);
                        expansionCrystal(ctx, 34, 18, 15 + seed2 * 12, '#f091d4', 0.44);
                    } else {
                        ctx.fillStyle = 'rgba(239,167,231,.35)';
                        ctx.beginPath();
                        ctx.ellipse(0, -8, 70, 19, -0.12, 0, TAU);
                        ctx.fill();
                        ctx.strokeStyle = 'rgba(248,192,235,.31)';
                        ctx.beginPath();
                        ctx.ellipse(0, -8, 60, 14, -0.12, 0.13, 2.9);
                        ctx.stroke();
                    }
                    ctx.restore();
                }
                if(!performanceBuildingFloor && runtimeSettings.graphicsAmbient) {
                // Tiny glints are bounded by cell count, never spawned as particle entities.
                ctx.save();
                ctx.globalAlpha = 0.17 + 0.16 * Math.sin(t * 0.022 + seed * TAU);
                ctx.strokeStyle = kind === 'spore' ? '#adf9ff' : '#ffdcff';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(x - 55, y - 42);
                ctx.lineTo(x - 47, y - 42);
                ctx.moveTo(x - 51, y - 46);
                ctx.lineTo(x - 51, y - 38);
                ctx.stroke();
                ctx.restore();
                }
            }
        drawDungeonWalls(art);
        ctx.restore();
    }

function drawGame() {
        perfStats.culledDraws = 0;
        perfStats.drawnEntities = 0;
        ctx.save();
        ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
        // Keep this opaque viewport fill: browsers can use it to discard prior canvas work.
        ctx.fillStyle = currentBiome.floor;
        ctx.fillRect(0, 0, viewportWidth, viewportHeight);
        ctx.scale(currentZoom, currentZoom);
        ctx.translate(-camera.x, -camera.y);
        drawFloor();
        drawBiome172Telegraphs();
        drawBiomeWeather(false);
        drawWorldList(hazards, 90);
        drawWorldList(biomeProps, 55);
        drawWorldList(obstacles, 55);
        drawWorldList(pickups, 18);
        drawWorldList(totems, 30);
        for (var fbi = 0; fbi < bullets.length; fbi++) {
            var fb = bullets[fbi];
            if (!fb || fb.dead || !fb.friendly) continue;
            if (!isWorldVisible(fb.x, fb.y, (fb.radius || 0) + 28)) { perfStats.culledDraws++; continue; }
            perfStats.drawnEntities++;
            fb.draw();
        }
        drawWorldList(dyingEnemies, 25);
        drawWorldList(enemies, 35);
        for (var hbi = 0; hbi < bullets.length; hbi++) {
            var hb = bullets[hbi];
            if (!hb || hb.dead || hb.friendly) continue;
            if (!isWorldVisible(hb.x, hb.y, (hb.radius || 0) + 28)) { perfStats.culledDraws++; continue; }
            perfStats.drawnEntities++;
            hb.draw();
        }
        var renderParty19 = typeof partyPlayers === 'function' ? partyPlayers() : (player ? [player] : []);
        for (var rpi = 0; rpi < renderParty19.length; rpi++) {
            var rpMember = renderParty19[rpi];
            if (!rpMember) continue;
            withActivePlayer(rpMember, function () {
                var vox = Number(rpMember._visualOffsetX) || 0;
                var voy = Number(rpMember._visualOffsetY) || 0;
                var hasVoff = Math.abs(vox) > 0.05 || Math.abs(voy) > 0.05;
                if (hasVoff) { ctx.save(); ctx.translate(vox, voy); }
                rpMember.draw();
                runtime.items.draw(rpMember, ctx);
                if (typeof drawPartyMemberOverlay === 'function') drawPartyMemberOverlay(rpMember, ctx);
                if (hasVoff) ctx.restore();
            });
        }
        drawWorldList(slashes, 260);
        if (particles.length) {
            drawWorldList(particles, 12);
            ctx.globalAlpha = 1;
        }
        drawEffects();
        drawAtmosphere();
        drawBiomeWeather(true);
        drawEnemyHealthLabels();
        ctx.restore();
        drawLastEnemyIndicators();
    }

function drawLastEnemyIndicators() {
        if (!gameActive || lobbyActive || shopMode || cacheMode || !enemies || !enemies.length) return;
        var living = [];
        for (var i = 0; i < enemies.length; i++) {
            var en = enemies[i];
            if (en && !en.dead && !en.isDummy) living.push(en);
        }
        if (!living.length || living.length > 4) return;
        var cx = viewportWidth * 0.5;
        var cy = viewportHeight * 0.5;
        var padX = 28;
        var padTop = 64;
        var padBottom = 40;
        var halfW = Math.max(40, cx - padX);
        var halfHTop = Math.max(40, cy - padTop);
        var halfHBot = Math.max(40, viewportHeight - padBottom - cy);
        var pulse = 0.5 + 0.5 * Math.sin((gameTimeMs || 0) * 0.008);
        ctx.save();
        ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
        for (var j = 0; j < living.length; j++) {
            var foe = living[j];
            var sx = (foe.x - camera.x) * currentZoom;
            var sy = (foe.y - camera.y) * currentZoom;
            if (sx >= 14 && sx <= viewportWidth - 14 && sy >= 14 && sy <= viewportHeight - 14) continue;
            var dx = sx - cx;
            var dy = sy - cy;
            var angle = Math.atan2(dy, dx);
            var cos = Math.cos(angle);
            var sin = Math.sin(angle);
            var tx = Math.abs(cos) > 1e-4 ? halfW / Math.abs(cos) : 1e9;
            var ty = sin < -1e-4 ? halfHTop / Math.abs(sin) : (sin > 1e-4 ? halfHBot / Math.abs(sin) : 1e9);
            var t = Math.min(tx, ty);
            var ix = clamp(cx + cos * t, padX, viewportWidth - padX);
            var iy = clamp(cy + sin * t, padTop, viewportHeight - padBottom);
            var color = foe.elite ? '#f1c40f' : '#ff5b5b';
            ctx.save();
            ctx.translate(ix, iy);
            ctx.rotate(angle);
            ctx.globalAlpha = 0.72 + pulse * 0.25;
            // Outer chevron arrow pointing toward the off-screen enemy
            ctx.beginPath();
            ctx.moveTo(12, 0);
            ctx.lineTo(-7, -8);
            ctx.lineTo(-3, 0);
            ctx.lineTo(-7, 8);
            ctx.closePath();
            ctx.fillStyle = color;
            ctx.fill();
            ctx.lineWidth = 2;
            ctx.strokeStyle = 'rgba(10, 12, 18, 0.9)';
            ctx.stroke();
            // Subtle inner highlight
            ctx.beginPath();
            ctx.arc(-1, 0, 2.2, 0, TAU);
            ctx.fillStyle = '#ffffff';
            ctx.fill();
            ctx.restore();
        }
        ctx.restore();
    }

/* === src/render/graphics.js === */
/* render/graphics.js — data, mechanics, and static art belong to this content family. */
'use strict';



function graphicsInvalidate() {
        graphicsFloor.key='';graphicsLights.key='';graphicsLastDraw=-Infinity;
        if (runtime.legendaryArt184 && typeof runtime.legendaryArt184.invalidateCache === 'function') runtime.legendaryArt184.invalidateCache();
    }

function graphicsLightSprite(size,stops,inner) {
        var surface=document.createElement('canvas');surface.width=surface.height=size;
        var g=surface.getContext('2d'),gradient=g.createRadialGradient(size/2,size/2,inner,size/2,size/2,size/2);
        stops.forEach(function(stop){gradient.addColorStop(stop[0],stop[1]);});g.fillStyle=gradient;g.fillRect(0,0,size,size);
        return surface;
    }


function graphicsSoftBeamSprite19(w, h, r, g, b, alpha) {
        var surface = document.createElement('canvas');
        surface.width = w;
        surface.height = h;
        var gc = surface.getContext('2d');
        var gx = gc.createLinearGradient(0, 0, w, 0);
        gx.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',0)');
        gx.addColorStop(0.5, 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')');
        gx.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
        gc.fillStyle = gx;
        gc.fillRect(0, 0, w, h);
        gc.globalCompositeOperation = 'destination-in';
        var gy = gc.createLinearGradient(0, 0, 0, h);
        gy.addColorStop(0, 'rgba(255,255,255,0.92)');
        gy.addColorStop(0.55, 'rgba(255,255,255,0.48)');
        gy.addColorStop(1, 'rgba(255,255,255,0)');
        gc.fillStyle = gy;
        gc.fillRect(0, 0, w, h);
        return surface;
    }

/* v1.9 Ultra-Lightweight Pre-Baked Parallax Fog */
var fogPuffSprites19 = Object.create(null);

function getFogPuffSprite19(kind) {
    var key = kind || 'frost';
    if (fogPuffSprites19[key]) return fogPuffSprites19[key];
    var stops = key === 'frost'
        ? [[0, 'rgba(220, 242, 255, 0.24)'], [0.5, 'rgba(165, 215, 248, 0.10)'], [1, 'rgba(130, 190, 230, 0)']]
        : key === 'glacier'
          ? [[0, 'rgba(128, 240, 224, 0.20)'], [0.52, 'rgba(84, 186, 224, 0.095)'], [1, 'rgba(20, 62, 92, 0)']]
          : key === 'ember'
            ? [[0, 'rgba(202, 186, 178, 0.22)'], [0.52, 'rgba(128, 106, 98, 0.095)'], [1, 'rgba(40, 30, 30, 0)']]
            : key === 'catacomb'
              ? [[0, 'rgba(116, 86, 118, 0.22)'], [0.5, 'rgba(54, 34, 62, 0.13)'], [1, 'rgba(14, 8, 22, 0)']]
              : key === 'void'
                ? [[0, 'rgba(155, 118, 212, 0.22)'], [0.5, 'rgba(82, 54, 128, 0.11)'], [1, 'rgba(20, 12, 34, 0)']]
                : key === 'spore'
                  ? [[0, 'rgba(115, 230, 255, 0.18)'], [0.5, 'rgba(75, 160, 235, 0.08)'], [1, 'rgba(40, 90, 180, 0)']]
                  : key === 'tide' || key === 'moontide'
                    ? [[0, 'rgba(170, 245, 242, 0.18)'], [0.5, 'rgba(95, 195, 210, 0.08)'], [1, 'rgba(40, 120, 145, 0)']]
                    : [[0, 'rgba(210, 220, 245, 0.14)'], [0.5, 'rgba(150, 165, 205, 0.06)'], [1, 'rgba(80, 95, 130, 0)']];
    var sprite = graphicsLightSprite(160, stops, 4);
    fogPuffSprites19[key] = sprite;
    return sprite;
}

function drawBiomeFog19(front) {
    if (!runtimeSettings.graphicsAmbient) return;
    var kind = (currentBiome && currentBiome.hazard) || 'frost';
    if (kind !== 'frost' && kind !== 'glacier' && kind !== 'ember' && kind !== 'catacomb' && kind !== 'void' && kind !== 'spore' && kind !== 'tide' && kind !== 'moontide') return;
    var w = viewportWidth / currentZoom,
        h = viewportHeight / currentZoom,
        t = visualTick,
        sprite = getFogPuffSprite19(kind),
        puffCount = (kind === 'ember' || kind === 'catacomb' || kind === 'void' || kind === 'glacier') ? (front ? 4 : 5) : (front ? 3 : 4);
    ctx.save();
    for (var i = 0; i < puffCount; i++) {
        var seed = (i + 1) * 137.53 + (front ? 509 : 113),
            speedX = (kind === 'ember' ? (front ? 0.52 : 0.24) : kind === 'catacomb' ? (front ? 0.28 : 0.14) : kind === 'void' ? (front ? 0.26 : 0.13) : kind === 'glacier' ? (front ? 0.24 : 0.12) : (front ? 0.36 : 0.18)) * (0.85 + (i % 3) * 0.2),
            spanW = w + 480,
            spanH = h + 380,
            localX = ((((seed * 3.17 + t * speedX) % spanW) + spanW) % spanW) - 240,
            localY = ((((seed * 4.73 + Math.sin(t * 0.01 + i * 1.7) * 22) % spanH) + spanH) % spanH) - 190,
            wx = camera.x + localX,
            wy = camera.y + localY,
            rx = (front ? 220 : 270) + (i % 3) * 36,
            ry = (front ? 120 : 148) + (i % 2) * 24;
        ctx.globalAlpha = kind === 'frost' ? (front ? 0.09 : 0.13) : kind === 'glacier' ? (front ? 0.22 : 0.32) : kind === 'ember' ? (front ? 0.48 : 0.68) : kind === 'catacomb' ? (front ? 0.42 : 0.58) : kind === 'void' ? (front ? 0.36 : 0.54) : (front ? 0.12 : 0.15);
        ctx.drawImage(sprite, wx - rx, wy - ry, rx * 2, ry * 2);
    }
    ctx.restore();
}

DKBoot.add(104, "graphics-state", function () {
(graphicsStats = {floorBuilds:0,floorHits:0,lightBuilds:0,lightingFrames:0,snowFrames:0,snowStrokes:0,ambientFrames:0,draws:0,skippedDraws:0});

(performanceBuildingFloor = false);

(graphicsFloor = {surface:document.createElement('canvas'),key:'',x:0,y:0,w:0,h:0,scale:1});

(graphicsLights = {key:'',lamp:null,prop:null,haze:null,vignette:null,mist:null,godRay:null,torchCutout:null,torchBloom:null,shadowCanvas:null});

(graphicsLastDraw = -Infinity, graphicsLastMode = '');

(graphicsOriginalFloor = drawFloor);

drawFloor = function () {
        var worldW=viewportWidth/currentZoom, worldH=viewportHeight/currentZoom;
        var bucket=Math.max(.1,Math.round(currentZoom*20)/20);
        var key=currentBiome.hazard+'|'+viewportWidth+'|'+viewportHeight+'|'+pixelRatio+'|'+bucket+'|'+runtimeSettings.graphicsLighting+'|'+runtimeSettings.graphicsGlow;
        var floor=graphicsFloor;
        if(floor.key!==key || camera.x<floor.x+8 || camera.y<floor.y+8 || camera.x+worldW>floor.x+floor.w-8 || camera.y+worldH>floor.y+floor.h-8) {
            var pad=192/currentZoom, cacheW=worldW+pad*2, cacheH=worldH+pad*2;
            // Keep only one floor and bound its backing store to about 16 MiB.
            var scale=Math.min(pixelRatio*bucket,4096/cacheW,4096/cacheH,Math.sqrt(4194304/(cacheW*cacheH)));
            floor.x=camera.x-pad;floor.y=camera.y-pad;floor.w=cacheW;floor.h=cacheH;floor.scale=scale;
            floor.surface.width=Math.ceil(cacheW*scale);floor.surface.height=Math.ceil(cacheH*scale);
            var g=floor.surface.getContext('2d',{alpha:false}),savedCtx=ctx,savedCamera=camera,savedW=viewportWidth,savedH=viewportHeight;
            g.setTransform(scale,0,0,scale,-floor.x*scale,-floor.y*scale);
            g.fillStyle=currentBiome.floor;g.fillRect(floor.x,floor.y,cacheW,cacheH);
            try {
                ctx=g;camera={x:floor.x,y:floor.y};viewportWidth=cacheW*currentZoom;viewportHeight=cacheH*currentZoom;
                performanceBuildingFloor=true;graphicsOriginalFloor();
            } finally {
                performanceBuildingFloor=false;ctx=savedCtx;camera=savedCamera;viewportWidth=savedW;viewportHeight=savedH;
            }
            floor.key=key;graphicsStats.floorBuilds++;
        } else graphicsStats.floorHits++;
        ctx.drawImage(floor.surface,0,0,floor.surface.width,floor.surface.height,floor.x,floor.y,floor.surface.width/floor.scale,floor.surface.height/floor.scale);
        if (typeof drawEmberCrucibleOverlay19 === 'function') drawEmberCrucibleOverlay19();
        drawNewBiomeFloorAmbient183();
        if(runtimeSettings.graphicsAmbient && (currentBiome.hazard==='spore'||currentBiome.hazard==='mirror')) {
            var left=camera.x-150,top=camera.y-150,span=330;
            ctx.save();ctx.lineWidth=1;ctx.strokeStyle=currentBiome.hazard==='spore'?'#adf9ff':'#ffdcff';
            for(var gx=Math.floor((left-span)/span)*span;gx<left+worldW+300+span;gx+=span)
                for(var gy=Math.floor((top-span)/span)*span;gy<top+worldH+300+span;gy+=span) {
                    if(gx>ARENA_LIMIT||gy>ARENA_LIMIT||gx+span<-ARENA_LIMIT||gy+span<-ARENA_LIMIT)continue;
                    var seed=floorHash(gx/span,gy/span),seed2=floorHash(gy/span+47,gx/span-19),x=gx+72+seed*180,y=gy+74+seed2*177;
                    if(!isWorldVisible(x,y,180))continue;
                    ctx.globalAlpha=.17+.16*Math.sin(visualTick*.022+seed*TAU);
                    ctx.beginPath();ctx.moveTo(x-55,y-42);ctx.lineTo(x-47,y-42);ctx.moveTo(x-51,y-46);ctx.lineTo(x-51,y-38);ctx.stroke();
                }
            ctx.restore();
        }
    };

drawAtmosphere = function () {
        if(!runtimeSettings.graphicsLighting)return;
        var kind=currentBiome.hazard,w=viewportWidth,h=viewportHeight,cache=graphicsLights;
        ctx.save();ctx.setTransform(pixelRatio,0,0,pixelRatio,0,0);
        var zoomBucket=Math.max(.35,Math.round(currentZoom*20)/20);
        var lightScale=clamp(zoomBucket/.75,.45,1.25)*(w<640?.76:1);
        var key=kind+'|'+w+'|'+h+'|'+pixelRatio+'|'+zoomBucket;
        if(cache.key!==key) {
            var frost=kind==='frost',palette183=biome183LightingPalette(kind);
            var propSize=Math.max(110,Math.round((kind==='ember'?320:kind==='crucible'?220:300)*lightScale));
            cache.lamp=null;
            cache.prop=graphicsLightSprite(propSize,[
                [0, palette183 ? palette183.prop : frost ? 'rgba(255,184,92,.26)' : kind==='glacier' ? 'rgba(136,242,255,.24)' : kind==='crucible' ? 'rgba(232,168,86,.15)' : kind==='ember' ? 'rgba(255,152,78,.24)' : kind==='catacomb' ? 'rgba(255,186,98,.28)' : kind==='void' ? 'rgba(198,152,245,.22)' : 'rgba(155,235,218,.20)'],
                [0.5, kind==='crucible' ? 'rgba(195,104,46,.05)' : (kind==='ember'||kind==='catacomb'||frost) ? 'rgba(195,108,48,.085)' : kind==='glacier' ? 'rgba(82,198,232,.075)' : kind==='void' ? 'rgba(122,76,184,.075)' : 'rgba(0,0,0,0)'],
                [1, 'rgba(0,0,0,0)']
            ], 3);
            cache.electric=graphicsLightSprite(Math.max(140,Math.round(340*lightScale)),[[0,'rgba(140,232,255,.38)'],[.42,'rgba(95,180,255,.16)'],[1,'rgba(0,0,0,0)']],2);
            cache.warm=graphicsLightSprite(Math.max(120,Math.round(280*lightScale)),[[0,'rgba(255,210,135,.32)'],[.45,'rgba(255,140,70,.13)'],[1,'rgba(0,0,0,0)']],2);
            cache.godRay = kind === 'ember'
                ? graphicsSoftBeamSprite19(240, 960, 255, 192, 128, 0.135)
                : kind === 'void'
                  ? graphicsSoftBeamSprite19(240, 960, 212, 178, 255, 0.105)
                  : kind === 'glacier'
                    ? graphicsSoftBeamSprite19(280, 960, 84, 245, 196, 0.155)
                    : null;
            cache.godRayAlt = kind === 'glacier'
                ? graphicsSoftBeamSprite19(280, 960, 118, 212, 255, 0.145)
                : null;
            if (kind === 'catacomb' || kind === 'frost') {
                cache.torchCutout = cache.torchCutout || graphicsLightSprite(260, [
                    [0, 'rgba(255, 238, 195, 1)'],
                    [0.42, 'rgba(255, 185, 112, 0.85)'],
                    [0.75, 'rgba(185, 98, 55, 0.34)'],
                    [1, 'rgba(0, 0, 0, 0)']
                ], 8);
                cache.torchBloom = cache.torchBloom || graphicsLightSprite(240, [
                    [0, 'rgba(255, 196, 112, 0.30)'],
                    [0.48, 'rgba(255, 134, 58, 0.12)'],
                    [1, 'rgba(0, 0, 0, 0)']
                ], 4);
                if (!cache.shadowCanvas && typeof document !== 'undefined') cache.shadowCanvas = document.createElement('canvas');
            }
            cache.haze=ctx.createLinearGradient(0,0,w,h);
            cache.haze.addColorStop(0,palette183?palette183.haze:frost?'rgba(145,195,240,.08)':kind==='glacier'?'rgba(95,215,235,.075)':kind==='crucible'?'rgba(225,168,98,.05)':kind==='ember'?'rgba(215,122,74,.065)':kind==='catacomb'?'rgba(42,20,48,.10)':kind==='thorn'?'rgba(70,150,105,.10)':kind==='tide'?'rgba(45,160,185,.11)':kind==='void'?'rgba(162,122,218,.06)':'rgba(185,140,55,.10)');
            cache.haze.addColorStop(1,kind==='crucible'?'rgba(62,32,22,.025)':'rgba(0,0,0,.04)');
            cache.vignette=ctx.createRadialGradient(w*.5,h*.48,Math.min(w,h)*.24,w*.5,h*.48,Math.max(w,h)*.80);
            cache.vignette.addColorStop(0,'rgba(2,5,13,0)');
            cache.vignette.addColorStop(1,frost?'rgba(8,14,24,.30)':kind==='glacier'?'rgba(6,16,28,.22)':kind==='crucible'?'rgba(18,11,9,.17)':kind==='ember'?'rgba(16,11,13,.38)':kind==='catacomb'?'rgba(8,4,16,.44)':kind==='void'?'rgba(10,10,22,.22)':'rgba(0,0,0,.21)');
            cache.mist=null;
            if(kind==='spore'||kind==='mirror') {
                cache.mist=ctx.createLinearGradient(0,0,w,h);
                cache.mist.addColorStop(0,kind==='spore'?'rgba(24,109,216,.09)':'rgba(182,106,218,.065)');
                cache.mist.addColorStop(1,kind==='spore'?'rgba(71,22,140,.06)':'rgba(79,177,220,.05)');
            }
            cache.key=key;graphicsStats.lightBuilds++;
        }

        if ((kind === 'catacomb' || kind === 'frost') && cache.shadowCanvas && cache.torchCutout) {
            /* === TORCHLIT CATACOMB & PINEHEARTH HOMESTEAD: Dynamic Fog + Warm Sanctuary Lantern Pools === */
            var isFrostNight = kind === 'frost';
            var sw = Math.max(1, Math.round(w * 0.5)),
                sh = Math.max(1, Math.round(h * 0.5));
            if (cache.shadowCanvas.width !== sw || cache.shadowCanvas.height !== sh) {
                cache.shadowCanvas.width = sw;
                cache.shadowCanvas.height = sh;
            }
            var sg = cache.shadowCanvas.getContext('2d');
            if (sg) {
                var flick = 1 + Math.sin(visualTick * 0.17) * 0.035 + Math.cos(visualTick * 0.29) * 0.02;
                sg.globalCompositeOperation = 'source-over';
                sg.clearRect(0, 0, sw, sh);
                sg.fillStyle = isFrostNight ? 'rgba(10, 18, 30, 0.38)' : 'rgba(11, 7, 19, 0.57)';
                sg.fillRect(0, 0, sw, sh);
                sg.globalCompositeOperation = 'destination-out';
                var scaleS = 0.5 * currentZoom;
                function carveLight(wx, wy, worldRadius) {
                    var sx = (wx - camera.x) * scaleS,
                        sy = (wy - camera.y) * scaleS,
                        sr = worldRadius * scaleS;
                    if (sx < -sr || sy < -sr || sx > sw + sr || sy > sh + sr) return;
                    sg.drawImage(cache.torchCutout, sx - sr, sy - sr, sr * 2, sr * 2);
                }
                forEachLivingPlayer(function (p) {
                    carveLight(p.x, p.y, 345 * flick);
                });
                for (var bi = 0; bi < biomeProps.length; bi++) {
                    var bpC = biomeProps[bi];
                    if (!bpC || bpC.dead) continue;
                    var brC = (bpC.kind === 'ironBrazier' || bpC.kind === 'hearthBrazier')
                        ? (bpC.litTimer > 0 ? (isFrostNight ? 355 : 390) * flick : 118)
                        : 205;
                    carveLight(bpC.x, bpC.y, brC);
                }
                for (var hiC = 0; hiC < hazards.length; hiC++) {
                    var hzC = hazards[hiC];
                    if (!hzC || hzC.dead) continue;
                    var hrC = hzC.kind === 'catacomb' ? (168 + (hzC.flareGlow > 0 ? (hzC.flareGlow / 38) * 125 : 0)) : 165;
                    carveLight(hzC.x, hzC.y, hrC);
                }
                var limC = ARENA_LIMIT;
                for (var sbC = -limC + 120; sbC < limC; sbC += 220) {
                    carveLight(sbC, -limC - 12, 185 * flick);
                    carveLight(sbC, limC + 12, 185 * flick);
                    carveLight(-limC - 12, sbC, 185 * flick);
                    carveLight(limC + 12, sbC, 185 * flick);
                }
                ctx.drawImage(cache.shadowCanvas, 0, 0, sw, sh, 0, 0, w, h);
            }
            ctx.globalCompositeOperation = 'screen';
            if (cache.torchBloom) {
                var flickB = 1 + Math.sin(visualTick * 0.17) * 0.04;
                if (!isFrostNight) {
                    forEachLivingPlayer(function (p) {
                        var pbx = (p.x - camera.x) * currentZoom, pby = (p.y - camera.y) * currentZoom, pbr = 310 * currentZoom * flickB;
                        ctx.drawImage(cache.torchBloom, pbx - pbr, pby - pbr, pbr * 2, pbr * 2);
                    });
                }
                for (var bi2 = 0; bi2 < biomeProps.length; bi2++) {
                    var bpB = biomeProps[bi2];
                    if (!bpB || bpB.dead || (bpB.kind !== 'ironBrazier' && bpB.kind !== 'hearthBrazier') || !(bpB.litTimer > 0)) continue;
                    var bbx = (bpB.x - camera.x) * currentZoom, bby = (bpB.y - camera.y) * currentZoom, bbr = (isFrostNight ? 260 : 305) * currentZoom * flickB;
                    if (bbx > -bbr && bby > -bbr && bbx < w + bbr && bby < h + bbr) {
                        ctx.drawImage(cache.torchBloom, bbx - bbr, bby - bbr, bbr * 2, bbr * 2);
                    }
                }
                if (isFrostNight) {
                    var limF = ARENA_LIMIT;
                    for (var fpL = -limF; fpL <= limF; fpL += 220) {
                        var fPts = [[fpL, -limF], [fpL, limF], [-limF, fpL], [limF, fpL]];
                        for (var fpi = 0; fpi < fPts.length; fpi++) {
                            var flx = (fPts[fpi][0] - camera.x) * currentZoom, fly = (fPts[fpi][1] - camera.y) * currentZoom, flr = 105 * currentZoom;
                            if (flx > -flr && fly > -flr && flx < w + flr && fly < h + flr) {
                                ctx.drawImage(cache.torchBloom, flx - flr, fly - flr, flr * 2, flr * 2);
                            }
                        }
                    }
                }
            }
            ctx.globalCompositeOperation = 'source-over';
            ctx.fillStyle = cache.vignette;
            ctx.fillRect(0, 0, w, h);
            ctx.restore();
            graphicsStats.lightingFrames++;
            return;
        }

        ctx.fillStyle=cache.haze;ctx.fillRect(0,0,w,h);ctx.globalCompositeOperation='screen';
        if (cache.godRay) {
            var rayOrigins = kind === 'glacier' ? [0.12 * w, 0.45 * w, 0.76 * w] : [0.05 * w, 0.34 * w, 0.65 * w];
            for (var ri = 0; ri < rayOrigins.length; ri++) {
                var raySprite = (kind === 'glacier' && ri === 1 && cache.godRayAlt) ? cache.godRayAlt : cache.godRay;
                var rayW = kind === 'glacier' ? 320 : 280;
                ctx.save();
                ctx.translate(rayOrigins[ri] + Math.sin(visualTick * 0.008 + ri) * 16, -45);
                ctx.rotate(kind === 'glacier' ? -0.46 : -0.56);
                ctx.drawImage(raySprite, -rayW * 0.5, 0, rayW, h * 1.45);
                ctx.restore();
            }
        }
        var pr=cache.prop.width/2;
        var sceneryLamps=kind==='moontide'?hazards:biomeProps;
        for(var i=0;i<sceneryLamps.length;i++) {
            var prop=sceneryLamps[i];if(prop.dead||prop.cooldown>0)continue;
            var lx=(prop.x-camera.x)*currentZoom,ly=(prop.y-camera.y)*currentZoom;
            if(lx<-pr||ly<-pr||lx>w+pr||ly>h+pr)continue;
            ctx.drawImage(cache.prop,lx-pr,ly-pr);
        }
        if (kind === 'ember' || kind === 'crucible') {
            var hzAlpha = kind === 'crucible' ? 0.55 : 1;
            ctx.globalAlpha = hzAlpha;
            for (var hzi = 0; hzi < hazards.length; hzi++) {
                var hzL = hazards[hzi];
                if (!hzL || hzL.dead || (hzL.kind !== 'ember' && hzL.kind !== 'crucible')) continue;
                var hlx = (hzL.x - camera.x) * currentZoom, hly = (hzL.y - camera.y) * currentZoom;
                if (hlx < -pr || hly < -pr || hlx > w + pr || hly > h + pr) continue;
                ctx.drawImage(cache.prop, hlx - pr, hly - pr);
            }
            ctx.globalAlpha = 1;
        }
        if (player && player.solarTemperTimer > 0 && cache.warm) {
            var pxS = (player.x - camera.x) * currentZoom, pyS = (player.y - camera.y) * currentZoom, srP = cache.warm.width * 0.54;
            ctx.globalAlpha = Math.min(0.48, 0.22 + (player.solarTemperTimer / 240) * 0.24);
            ctx.drawImage(cache.warm, pxS - srP, pyS - srP, srP * 2, srP * 2);
            ctx.globalAlpha = 1;
        }
        if(runtimeSettings.graphicsGlow && cache.electric && cache.warm) {
            var er=cache.electric.width/2, wr=cache.warm.width/2, dynLights=0;
            for(var ei=effects.length-1;ei>=0&&dynLights<14;ei--) {
                var ef=effects[ei];if(!ef||ef.life<=0)continue;
                if(ef.type==='lightning'&&ef.points&&ef.points.length) {
                    for(var lpi=0;lpi<ef.points.length&&dynLights<14;lpi+=Math.max(1,ef.points.length-1)) {
                        var pt=ef.points[lpi], ex=(pt.x-camera.x)*currentZoom, ey=(pt.y-camera.y)*currentZoom;
                        if(ex>-er&&ey>-er&&ex<w+er&&ey<h+er){ctx.globalAlpha=Math.min(1,ef.life*0.95);ctx.drawImage(cache.electric,ex-er,ey-er);dynLights++;}
                    }
                } else if(ef.type==='vintageStorm18'&&ef.points18&&ef.points18.length) {
                    var spt=ef.points18[ef.points18.length-1], sx=(spt.x-camera.x)*currentZoom, sy=(spt.y-camera.y)*currentZoom;
                    if(sx>-er&&sy>-er&&sx<w+er&&sy<h+er){ctx.globalAlpha=Math.min(1,ef.life*0.9);ctx.drawImage(cache.electric,sx-er,sy-er);dynLights++;}
                } else if(ef.type==='skyThunderBolt19'||ef.type==='thunderForgeImpact'||ef.type==='wifiSignalPulse19') {
                    var tx=(ef.x-camera.x)*currentZoom, ty=(ef.y-camera.y)*currentZoom, scaleE=ef.type==='skyThunderBolt19'?1.45:0.85, sr=er*scaleE;
                    if(tx>-sr&&ty>-sr&&tx<w+sr&&ty<h+sr){ctx.globalAlpha=Math.min(1,(ef.life||0.5)*(ef.type==='skyThunderBolt19'?1.0:0.75));ctx.drawImage(cache.electric,tx-sr,ty-sr,sr*2,sr*2);dynLights++;}
                } else if(ef.type==='muzzle'||ef.type==='rune'||ef.type==='slashFlash') {
                    var fx=(ef.x-camera.x)*currentZoom, fy=(ef.y-camera.y)*currentZoom;
                    if(fx>-wr&&fy>-wr&&fx<w+wr&&fy<h+wr){ctx.globalAlpha=Math.min(0.65,(ef.life||0.5)*0.55);ctx.drawImage(cache.warm,fx-wr*0.65,fy-wr*0.65,wr*1.3,wr*1.3);dynLights++;}
                }
            }
            ctx.globalAlpha=1;
        }
        ctx.globalCompositeOperation='source-over';ctx.fillStyle=cache.vignette;ctx.fillRect(0,0,w,h);
        if(cache.mist){ctx.fillStyle=cache.mist;ctx.fillRect(0,0,w,h);}
        ctx.restore();graphicsStats.lightingFrames++;
    };

(graphicsOriginalWeather = drawBiomeWeather);

drawBiomeWeather = function (front) {
        drawBiomeFog19(front);
        if(currentBiome.hazard!=='frost') {
            if(runtimeSettings.graphicsAmbient){graphicsStats.ambientFrames++;graphicsOriginalWeather(front);}
            return;
        }
        if(!runtimeSettings.graphicsSnow)return;
        var w=viewportWidth/currentZoom,h=viewportHeight/currentZoom,t=visualTick;
        var count=front?(w>850?28:18):(w>850?22:14),layer=front?1.32:.65;
        ctx.save();ctx.lineCap='round';ctx.strokeStyle=front?'#d8f2ff':'#7ea8c8';
        // Group identical alpha/line-width flakes into paths instead of stroking each one.
        var alphas=front?4:5,widths=front?2:1;
        for(var alpha=0;alpha<alphas;alpha++)for(var width=0;width<widths;width++) {
            ctx.globalAlpha=front?.38+alpha*.07:.15+alpha*.04;ctx.lineWidth=front?(width?2.6:1.4):1;ctx.beginPath();
            var drawn=0;
            for(var i=alpha;i<count;i+=alphas) {
                if(front&&((i%9===0)?1:0)!==width)continue;
                var seed=i*73.31+(front?277:0),x=((seed*1.97+t*(.52+(i%4)*.09)*layer)%(w+110)+(w+110))%(w+110)-55;
                var y=((seed*2.63+t*(1.15+(i%5)*.15)*layer)%(h+110)+(h+110))%(h+110)-55;
                var wx=camera.x+x+Math.sin(t*.025+i)*7,wy=camera.y+y;
                ctx.moveTo(wx,wy);ctx.lineTo(wx-(front?6:2.5)-(i%3)*1.5,wy+(front?9:4.5));drawn++;
            }
            if(drawn){ctx.stroke();graphicsStats.snowStrokes++;}
        }
        if(front) {
            ctx.fillStyle='#e6f7ff';
            for(var dot=0;dot<count;dot+=11) {
                var seed=dot*73.31+277,x=((seed*1.97+t*(.52+(dot%4)*.09)*layer)%(w+110)+(w+110))%(w+110)-55;
                var y=((seed*2.63+t*(1.15+(dot%5)*.15)*layer)%(h+110)+(h+110))%(h+110)-55;
                ctx.globalAlpha=.38+(dot%4)*.07;ctx.beginPath();ctx.arc(camera.x+x+Math.sin(t*.025+dot)*7,camera.y+y,1.8,0,TAU);ctx.fill();
            }
            ctx.globalAlpha=.08;ctx.strokeStyle='#b8e2ff';ctx.lineWidth=7;ctx.beginPath();
            var gy=camera.y+((t*.65)%(h+260))-80;
            ctx.moveTo(camera.x-90,gy);ctx.bezierCurveTo(camera.x+w*.3,gy-26,camera.x+w*.65,gy+20,camera.x+w+90,gy-18);
            ctx.stroke();graphicsStats.snowStrokes++;
        }
        ctx.restore();graphicsStats.snowFrames++;
    };

/* graphics-frame */
(graphicsOriginalDraw = drawGame);

drawGame = function () {
        if(document.hidden){graphicsStats.skippedDraws++;return;}
        if(!gameActive&&el('start-screen').style.display!=='none'){graphicsStats.skippedDraws++;return;}
        var isOnlineCoop19=typeof networkRole==='string'&&networkRole!=='local',mode=!gameActive?'idle':shopMode?'shop':(!isOnlineCoop19&&(gamePaused||inventoryOpen))?'paused':'play',now=performance.now();
        if(mode!=='play'&&mode===graphicsLastMode&&now-graphicsLastDraw<100){graphicsStats.skippedDraws++;return;}
        graphicsLastDraw=now;graphicsLastMode=mode;graphicsStats.draws++;graphicsOriginalDraw();
    };

(graphicsOriginalParticles = addParticles);

addParticles = function (x,y,color,count,speed) {
        if(runtimeSettings.graphicsParticles==='off')return;
        if(runtimeSettings.graphicsParticles==='reduced') {
            count=Math.max(1,Math.ceil(count/3));graphicsOriginalParticles(x,y,color,count,speed);capArray(particles,180);
        } else graphicsOriginalParticles(x,y,color,count,speed);
    };
});

DKBoot.add(107, "graphics-api", function () {
runtime.graphics={
        settings:function(){
            var out={};
            graphicsControls.forEach(function(pair){out[pair[1]]=runtimeSettings[pair[1]];});
            out.weaponGraphicsDefault = runtimeSettings.weaponGraphicsDefault || 'max';
            out.weaponGraphics = Object.assign({}, runtimeSettings.weaponGraphics || {});
            return out;
        },
        stats:function(){return Object.assign({floorPixels:graphicsFloor.surface.width*graphicsFloor.surface.height},graphicsStats);},
        invalidate:graphicsInvalidate,
        preset:graphicsPreset,
        draw:function(){graphicsOriginalDraw();},
        weaponEffectLevel:function(id){return runtime.weapons.effectLevel(id);},
        setWeaponEffectLevel:function(id,mode){var ok=runtime.weapons.setEffectLevel(id,mode);if(ok&&typeof renderWeaponGraphicsUI==='function')renderWeaponGraphicsUI();return ok;},
        set:function(key,value){
            if(!graphicsControls.some(function(pair){return pair[1]===key;}))return false;
            if(key==='graphicsParticles'||key==='graphicsWeaponGlow'){if(['full','reduced','off'].indexOf(value)<0)return false;}
            else if(key==='graphicsTrails'){if(['full','reduced','lowfps','off'].indexOf(value)<0)return false;}
            else if(key==='graphicsWeaponGrow'){if(['on','reduced','off'].indexOf(value)<0)return false;}
            else if(key==='graphicsWeaponAuras'){if(['full','reduced','minimal'].indexOf(value)<0)return false;}
            else if(key==='graphicsDamageNumbers'){if(['full','crits','off'].indexOf(value)<0)return false;}
            else if(key==='weaponGraphicsDefault'){if(['max','reduced','minimal'].indexOf(value)<0)return false;}
            else if(key==='graphicsTargetFps'){value=Number(value);if([0,60,90,120].indexOf(value)<0)return false;}
            else if(typeof value!=='boolean')return false;
            runtimeSettings[key]=value;graphicsApply();return true;
        }
    };

window.DK_DEBUG.graphics=runtime.graphics;
});
