/* Equipment browser, field guide, and structured descriptions */

/* === src/ui/equipment-browser.js === */
/* ui/equipment-browser.js — data, mechanics, and static art belong to this content family. */
'use strict';



function makeCoinMark(small) {
        var node = document.createElement('span');
        node.className = 'coin-mark' + (small ? ' small' : '');
        node.setAttribute('aria-hidden', 'true');
        return node;
    }

function createArtCanvas(kind, id, def, size) {
        size = size || 62;
        var canvasNode = document.createElement('canvas'),
            ratio = 2;
        canvasNode.width = size * ratio;
        canvasNode.height = size * ratio;
        canvasNode.style.width = size + 'px';
        canvasNode.style.height = size + 'px';
        canvasNode.className = 'shop-art-canvas';
        canvasNode.dataset.kind = kind;
        canvasNode.dataset.id = id;
        var g = canvasNode.getContext('2d');
        g.setTransform(ratio, 0, 0, ratio, 0, 0);
        g.clearRect(0, 0, size, size);
        if (kind === 'weapon') drawWeaponShopModel(g, def, size);
        else if (kind === 'active') drawSkillShopModel(g, id, def, size);
        else if (kind === 'enemy') drawEnemyShopModel(g, id, def, size);
        else if (kind === 'memory') drawMemoryShopModel(g, id, def, size);
        else if (kind === 'biome') drawBiomeShopModel(g, id, def, size);
        else drawItemShopModel(g, id, def, size);
        return canvasNode;
    }

function drawWeaponShopModel(g, w, size) {
        var oldCtx = ctx,
            renderer = runtime.weapons.heldRenderer(w),
            bounds = renderer && renderer.bounds,
            scale;
        g.save();
        if (bounds) {
            var width = Math.max(1, bounds.maxX - bounds.minX),
                height = Math.max(1, bounds.maxY - bounds.minY);
            scale = Math.min(1.25, (size - 6) / width, (size - 6) / height);
            g.translate(
                size / 2 - ((bounds.minX + bounds.maxX) * scale) / 2,
                size / 2 - ((bounds.minY + bounds.maxY) * scale) / 2,
            );
        } else {
            scale = Math.min(1, size / 66);
            g.translate(1, size * 0.52);
        }
        g.scale(scale, scale);
        try {
            ctx = g;
            drawHeldWeapon(w, true);
        } finally {
            ctx = oldCtx;
            g.restore();
        }
    }

function drawEnemyShopModel(g, id, def, size) {
        // The exact live enemy renderer, given an inert specimen so the Wiki never spawns enemies.
        var specimen = Object.create(Enemy.prototype),
            oldCtx = ctx;
        Object.assign(specimen, {
            x: 0,
            y: 0,
            kind: id,
            color: def.color,
            radius: def.radius,
            flash: 0,
            elite: false,
            hidden: false,
            shieldMax: 12,
            shieldHp: 12,
            orbit: 1,
            aim: 0,
            reflectCooldown: 0,
            state: 'idle',
            stun: 0,
            burn: 0,
            poison: 0,
            curse: 0,
        });
        g.save();
        g.translate(size * 0.5, size * 0.52);
        var previewExtent = (def && (def.expansion === '1.7.2' || def.previewExtent)) ? (def.previewExtent || 86) : 54;
        g.scale(Math.min(1.38, size / previewExtent), Math.min(1.38, size / previewExtent));
        try {
            ctx = g;
            specimen.draw();
        } finally {
            ctx = oldCtx;
            g.restore();
        }
    }

function drawMemoryShopModel(g, id, def, size) {
        var r = size / 64;
        g.save();
        g.scale(r, r);
        g.translate(32, 32);
        g.strokeStyle = def.color;
        g.lineWidth = 3;
        g.beginPath();
        g.arc(0, 0, 22, 0, TAU);
        g.stroke();
        g.rotate(Math.PI / 4);
        g.strokeRect(-11, -11, 22, 22);
        g.fillStyle = def.color;
        g.beginPath();
        g.arc(0, 0, 6, 0, TAU);
        g.fill();
        g.restore();
    }

function drawBiomeShopModel(g, id, def, size) {
        var art = BIOME_ART[id],
            oldCtx = ctx;
        g.save();
        g.scale(size / 64, size / 64);
        g.fillStyle = art.tileA;
        g.fillRect(0, 0, 64, 64);
        g.fillStyle = art.tileB;
        g.globalAlpha = 0.5;
        g.beginPath();
        g.moveTo(-5, 28);
        g.bezierCurveTo(15, 7, 32, 49, 69, 18);
        g.lineTo(69, 69);
        g.lineTo(-5, 69);
        g.closePath();
        g.fill();
        g.globalAlpha = 1;
        if (id === 'frost') {
            g.fillStyle = '#c3e2f2';
            g.beginPath();
            g.arc(48, 13, 6, 0, TAU);
            g.fill();
            g.fillStyle = '#1b374d';
            g.beginPath();
            g.moveTo(0, 41);
            g.quadraticCurveTo(23, 25, 64, 42);
            g.lineTo(64, 64);
            g.lineTo(0, 64);
            g.fill();
            g.fillStyle = '#e2f4f8';
            g.beginPath();
            g.moveTo(0, 43);
            g.quadraticCurveTo(23, 27, 64, 44);
            g.lineTo(64, 49);
            g.quadraticCurveTo(24, 32, 0, 49);
            g.fill();
            g.strokeStyle = '#a07152';
            g.lineWidth = 4;
            g.beginPath();
            g.moveTo(0, 54);
            g.lineTo(64, 54);
            g.moveTo(10, 37);
            g.lineTo(10, 64);
            g.moveTo(54, 38);
            g.lineTo(54, 64);
            g.stroke();
        } else {
            try {
                ctx = g;
                drawFloorMotif(32, 32, art, 0.1);
            } finally {
                ctx = oldCtx;
            }
        }
        g.restore();
    }

function shopStarPath(g, cx, cy, r1, r2, points) {
        g.beginPath();
        for (var i = 0; i < points * 2; i++) {
            var a = -Math.PI / 2 + (i * Math.PI) / points,
                r = i % 2 ? r2 : r1,
                x = cx + Math.cos(a) * r,
                y = cy + Math.sin(a) * r;
            if (i === 0) g.moveTo(x, y);
            else g.lineTo(x, y);
        }
        g.closePath();
    }

function drawStatIcon(g, type, size) {
        var k = size / 20;
        g.save();
        g.scale(k, k);
        g.strokeStyle = '#101010';
        g.fillStyle = '#d8d8d8';
        g.lineWidth = 1.6;
        g.lineJoin = 'round';
        g.lineCap = 'round';
        if (type === 'wave') {
            g.fillStyle = '#d8b647';
            g.beginPath();
            g.moveTo(3, 16);
            g.lineTo(8, 11);
            g.lineTo(8, 16);
            g.lineTo(13, 11);
            g.lineTo(13, 16);
            g.lineTo(18, 11);
            g.lineTo(18, 18);
            g.lineTo(3, 18);
            g.closePath();
            g.fill();
            g.stroke();
        } else if (type === 'hp') {
            g.fillStyle = '#d94b50';
            g.beginPath();
            g.moveTo(10, 18);
            g.bezierCurveTo(1, 12, 2, 4, 7, 4);
            g.bezierCurveTo(10, 4, 10, 7, 10, 7);
            g.bezierCurveTo(10, 7, 11, 4, 14, 4);
            g.bezierCurveTo(20, 4, 19, 12, 10, 18);
            g.fill();
            g.stroke();
        } else if (type === 'armor') {
            g.fillStyle = '#aab3bb';
            g.beginPath();
            g.moveTo(10, 2);
            g.lineTo(17, 5);
            g.lineTo(15, 14);
            g.lineTo(10, 18);
            g.lineTo(5, 14);
            g.lineTo(3, 5);
            g.closePath();
            g.fill();
            g.stroke();
        } else if (type === 'mana') {
            g.fillStyle = '#55aeee';
            g.beginPath();
            g.moveTo(10, 2);
            g.quadraticCurveTo(18, 11, 14, 16);
            g.quadraticCurveTo(10, 20, 6, 16);
            g.quadraticCurveTo(2, 11, 10, 2);
            g.fill();
            g.stroke();
        } else if (type === 'melee') {
            g.save();
            g.translate(10, 10);
            g.rotate(-0.7);
            g.fillStyle = '#cbd2d7';
            g.fillRect(-2, -8, 4, 12);
            g.strokeRect(-2, -8, 4, 12);
            g.fillStyle = '#795536';
            g.fillRect(-1, 4, 2, 6);
            g.fillRect(-5, 3, 10, 2);
            g.restore();
        } else if (type === 'gun') {
            g.fillStyle = '#89939a';
            g.fillRect(3, 6, 13, 6);
            g.strokeRect(3, 6, 13, 6);
            g.fillStyle = '#65462f';
            g.fillRect(7, 12, 5, 6);
            g.strokeRect(7, 12, 5, 6);
        } else if (type === 'magic') {
            g.fillStyle = '#ac78db';
            shopStarPath(g, 10, 10, 8, 3.5, 6);
            g.fill();
            g.stroke();
        } else if (type === 'archer') {
            g.strokeStyle = '#c9aa72';
            g.lineWidth = 2.5;
            g.beginPath();
            g.arc(8, 10, 7, -1.1, 1.1);
            g.stroke();
            g.strokeStyle = '#ddd';
            g.lineWidth = 1;
            g.beginPath();
            g.moveTo(11, 4);
            g.lineTo(10, 10);
            g.lineTo(11, 16);
            g.stroke();
            g.beginPath();
            g.moveTo(6, 10);
            g.lineTo(18, 10);
            g.stroke();
        } else if (type === 'damage') {
            g.strokeStyle = '#e05858';
            g.lineWidth = 2.5;
            g.beginPath();
            g.moveTo(4, 16);
            g.lineTo(16, 4);
            g.moveTo(4, 4);
            g.lineTo(16, 16);
            g.stroke();
        } else if (type === 'speed') {
            g.strokeStyle = '#e3d45f';
            g.lineWidth = 2;
            for (var s = 0; s < 3; s++) {
                g.beginPath();
                g.moveTo(2, 5 + s * 5);
                g.lineTo(13, 5 + s * 5);
                g.lineTo(9, 2 + s * 5);
                g.moveTo(13, 5 + s * 5);
                g.lineTo(9, 8 + s * 5);
                g.stroke();
            }
        } else if (type === 'crit') {
            g.strokeStyle = '#f0e4b2';
            g.lineWidth = 2;
            g.beginPath();
            g.arc(10, 10, 6, 0, TAU);
            g.moveTo(10, 1);
            g.lineTo(10, 5);
            g.moveTo(10, 15);
            g.lineTo(10, 19);
            g.moveTo(1, 10);
            g.lineTo(5, 10);
            g.moveTo(15, 10);
            g.lineTo(19, 10);
            g.stroke();
        } else if (type === 'dodge') {
            g.fillStyle = '#70604f';
            g.beginPath();
            g.moveTo(4, 13);
            g.lineTo(10, 12);
            g.lineTo(12, 7);
            g.lineTo(15, 8);
            g.lineTo(14, 13);
            g.lineTo(18, 15);
            g.lineTo(16, 18);
            g.lineTo(5, 18);
            g.closePath();
            g.fill();
            g.stroke();
        } else if (type === 'lifesteal') {
            g.fillStyle = '#a62d3b';
            g.beginPath();
            g.moveTo(10, 2);
            g.quadraticCurveTo(17, 10, 14, 16);
            g.quadraticCurveTo(10, 20, 6, 16);
            g.quadraticCurveTo(3, 10, 10, 2);
            g.fill();
            g.stroke();
        } else if (type === 'luck') {
            g.fillStyle = '#6cc36b';
            for (var l = 0; l < 4; l++) {
                var a = (l * TAU) / 4;
                g.beginPath();
                g.arc(10 + Math.cos(a) * 4, 10 + Math.sin(a) * 4, 4, 0, TAU);
                g.fill();
                g.stroke();
            }
        } else if (type === 'pickup') {
            g.strokeStyle = '#d34b4b';
            g.lineWidth = 4;
            g.beginPath();
            g.arc(10, 10, 6, 0.1 * Math.PI, 0.9 * Math.PI, true);
            g.stroke();
        } else if (type === 'enemyCount') {
            g.fillStyle = '#f3d488';
            g.beginPath();
            g.moveTo(5, 7); g.lineTo(2, 2); g.lineTo(8, 5);
            g.moveTo(15, 7); g.lineTo(18, 2); g.lineTo(12, 5);
            g.fill(); g.stroke();
            g.fillStyle = '#e05858';
            g.beginPath();
            g.arc(10, 10, 6, Math.PI, 0, false);
            g.lineTo(15, 16); g.lineTo(12, 15); g.lineTo(10, 17); g.lineTo(8, 15); g.lineTo(5, 16);
            g.closePath();
            g.fill(); g.stroke();
            g.fillStyle = '#141416';
            g.fillRect(7, 9, 2.2, 2.2);
            g.fillRect(10.8, 9, 2.2, 2.2);
        } else if (type === 'enemyHp') {
            g.fillStyle = '#b83548';
            g.beginPath();
            g.moveTo(10, 18);
            g.bezierCurveTo(1, 12, 2, 4, 7, 4);
            g.bezierCurveTo(10, 4, 10, 7, 10, 7);
            g.bezierCurveTo(10, 7, 11, 4, 14, 4);
            g.bezierCurveTo(20, 4, 19, 12, 10, 18);
            g.fill(); g.stroke();
            g.fillStyle = '#99a3b2';
            g.fillRect(4, 9, 12, 2.6);
            g.strokeRect(4, 9, 12, 2.6);
        } else if (type === 'enemySpeed') {
            g.strokeStyle = '#ff8b3d';
            g.lineWidth = 2.2;
            for (var es = 0; es < 2; es++) {
                var ox = es * 6;
                g.beginPath();
                g.moveTo(4 + ox, 4);
                g.lineTo(10 + ox, 10);
                g.lineTo(4 + ox, 16);
                g.stroke();
            }
        } else if (type === 'eliteRate') {
            g.fillStyle = '#f2c94c';
            g.beginPath();
            g.moveTo(3, 15);
            g.lineTo(4, 6);
            g.lineTo(8, 10);
            g.lineTo(10, 4);
            g.lineTo(12, 10);
            g.lineTo(16, 6);
            g.lineTo(17, 15);
            g.closePath();
            g.fill(); g.stroke();
            g.fillStyle = '#e05858';
            g.beginPath();
            g.arc(10, 12, 2, 0, TAU);
            g.fill();
        } else if (type === 'vitality') {
            g.fillStyle = '#d94b50';
            g.beginPath();
            g.moveTo(10, 17);
            g.bezierCurveTo(2, 12, 2, 4, 7, 4);
            g.bezierCurveTo(9.5, 4, 10, 6.5, 10, 6.5);
            g.lineTo(10, 17);
            g.closePath();
            g.fill(); g.stroke();
            g.fillStyle = '#8ec5ee';
            g.beginPath();
            g.moveTo(10, 3);
            g.lineTo(17, 5.5);
            g.lineTo(15.5, 13.5);
            g.lineTo(10, 17);
            g.closePath();
            g.fill(); g.stroke();
        } else if (type === 'weapon') {
            g.save();
            g.translate(10, 10);
            g.rotate(-0.65);
            g.fillStyle = '#dce3ea';
            g.fillRect(-2, -8, 4, 11);
            g.strokeRect(-2, -8, 4, 11);
            g.fillStyle = '#f2c94c';
            g.fillRect(-5, 2.5, 10, 2.5);
            g.strokeRect(-5, 2.5, 10, 2.5);
            g.fillStyle = '#8b5a36';
            g.fillRect(-1.5, 5, 3, 4.5);
            g.restore();
        } else if (type === 'coin') {
            g.fillStyle = '#f2c94c';
            g.beginPath();
            g.arc(10, 10, 7.2, 0, TAU);
            g.fill(); g.stroke();
            g.strokeStyle = '#b8861b';
            g.lineWidth = 1.3;
            g.beginPath();
            g.arc(10, 10, 4.6, 0, TAU);
            g.stroke();
            g.fillStyle = '#fff4b8';
            g.fillRect(9.1, 6.8, 1.8, 6.4);
        } else if (type === 'supply') {
            g.fillStyle = '#55aeee';
            shopStarPath(g, 8, 9, 6.2, 2.6, 4);
            g.fill(); g.stroke();
            g.fillStyle = '#74e56e';
            g.fillRect(13, 11, 4, 2);
            g.fillRect(14, 10, 2, 4);
        } else if (type === 'variety') {
            g.fillStyle = '#bd72ee';
            g.beginPath();
            g.moveTo(10, 2);
            g.lineTo(17, 9);
            g.lineTo(10, 18);
            g.lineTo(3, 9);
            g.closePath();
            g.fill(); g.stroke();
            g.fillStyle = '#f3d488';
            g.beginPath();
            g.moveTo(10, 5.5);
            g.lineTo(13.5, 9);
            g.lineTo(10, 14);
            g.lineTo(6.5, 9);
            g.closePath();
            g.fill();
        } else if (type === 'wallet') {
            g.fillStyle = '#b3773b';
            g.beginPath();
            g.moveTo(6, 7);
            g.quadraticCurveTo(3, 12, 5, 17);
            g.lineTo(15, 17);
            g.quadraticCurveTo(17, 12, 14, 7);
            g.closePath();
            g.fill(); g.stroke();
            g.fillStyle = '#d8a15d';
            g.beginPath();
            g.moveTo(6, 4); g.lineTo(14, 4); g.lineTo(13, 7); g.lineTo(7, 7); g.closePath();
            g.fill(); g.stroke();
            g.fillStyle = '#f2c94c';
            g.beginPath();
            g.arc(10, 12, 2.4, 0, TAU);
            g.fill(); g.stroke();
        } else if (type === 'shop') {
            g.fillStyle = '#484d56';
            g.fillRect(4, 9, 12, 8);
            g.strokeRect(4, 9, 12, 8);
            g.fillStyle = '#e05858';
            g.beginPath();
            g.moveTo(2.5, 9); g.lineTo(5, 4); g.lineTo(15, 4); g.lineTo(17.5, 9); g.closePath();
            g.fill(); g.stroke();
            g.fillStyle = '#f3d488';
            g.fillRect(8, 12, 4, 5);
            g.strokeRect(8, 12, 4, 5);
        } else if (type === 'modifiers' || type === 'configSliders') {
            g.strokeStyle = '#9aa4b0';
            g.lineWidth = 2;
            [5, 10, 15].forEach(function (yy) {
                g.beginPath(); g.moveTo(2.5, yy); g.lineTo(17.5, yy); g.stroke();
            });
            [[7, 5, '#f2c94c'], [13, 10, '#70e6ff'], [8.5, 15, '#74e56e']].forEach(function (pt) {
                g.fillStyle = pt[2];
                g.beginPath(); g.arc(pt[0], pt[1], 2.4, 0, TAU); g.fill(); g.stroke();
            });
        } else if (type && type.indexOf('config') === 0) {
            drawConfigurationIcon185(g, type);
        } else {
            g.fillStyle = '#ddd';
            g.fillRect(4, 4, 12, 12);
            g.strokeRect(4, 4, 12, 12);
        }
        g.restore();
    }


function drawMiniCog185(g, cx, cy, outerR, innerR, teeth, fill) {
    g.save();
    g.translate(cx, cy);
    g.fillStyle = fill || '#d6dde6';
    g.strokeStyle = '#101014';
    g.lineWidth = 1.35;
    g.beginPath();
    var steps = (teeth || 6) * 2;
    for (var i = 0; i < steps; i++) {
        var a = (i * TAU) / steps;
        var r = (i & 1) ? outerR * 0.78 : outerR;
        var x = Math.cos(a) * r, y = Math.sin(a) * r;
        if (i === 0) g.moveTo(x, y);
        else g.lineTo(x, y);
    }
    g.closePath();
    g.fill();
    g.stroke();
    g.fillStyle = '#1d2026';
    g.beginPath();
    g.arc(0, 0, innerR, 0, TAU);
    g.fill();
    g.stroke();
    g.restore();
}

function drawMiniSliderFooter185(g, knobX, accent) {
    g.save();
    g.strokeStyle = '#101014';
    g.lineWidth = 3.2;
    g.beginPath(); g.moveTo(3, 16.5); g.lineTo(17, 16.5); g.stroke();
    g.strokeStyle = '#8d97a4';
    g.lineWidth = 1.6;
    g.beginPath(); g.moveTo(3, 16.5); g.lineTo(17, 16.5); g.stroke();
    g.strokeStyle = accent || '#f2c94c';
    g.beginPath(); g.moveTo(3, 16.5); g.lineTo(knobX, 16.5); g.stroke();
    g.fillStyle = accent || '#f2c94c';
    g.strokeStyle = '#101014';
    g.lineWidth = 1.3;
    g.beginPath(); g.arc(knobX, 16.5, 2.2, 0, TAU); g.fill(); g.stroke();
    g.restore();
}

function drawConfigurationIcon185(g, type) {
    if (type === 'configCog') {
        drawMiniCog185(g, 10, 10, 7.8, 2.7, 8, '#f2c94c');
    } else if (type === 'configUiColor') {
        g.fillStyle = '#1b1c1f';
        g.fillRect(2.5, 2.5, 15, 15);
        g.strokeRect(2.5, 2.5, 15, 15);
        var swatches = [['#262628', 4, 4], ['#141619', 10.5, 4], ['#243447', 4, 10.5], ['#f2c94c', 10.5, 10.5]];
        swatches.forEach(function (sw) {
            g.fillStyle = sw[0];
            g.fillRect(sw[1], sw[2], 5.5, 5.5);
            g.strokeRect(sw[1], sw[2], 5.5, 5.5);
        });
    } else if (type === 'configUiSpace') {
        g.fillStyle = '#2b313a';
        g.fillRect(2.5, 3, 15, 14);
        g.strokeRect(2.5, 3, 15, 14);
        g.fillStyle = '#70e6ff';
        g.fillRect(4.5, 5, 11, 2.5);
        g.fillRect(4.5, 8.8, 11, 2.5);
        g.fillStyle = '#f2c94c';
        g.fillRect(4.5, 12.6, 11, 2.5);
    } else if (type === 'configUiScale') {
        g.fillStyle = '#353d49';
        g.fillRect(2.5, 3, 15, 10.5);
        g.strokeRect(2.5, 3, 15, 10.5);
        g.fillStyle = '#70e6ff';
        g.fillRect(4.5, 5, 6, 4.5);
        g.strokeStyle = '#f2c94c';
        g.lineWidth = 1.5;
        g.beginPath();
        g.moveTo(12, 10.5); g.lineTo(15.5, 7);
        g.moveTo(13, 7); g.lineTo(15.5, 7); g.lineTo(15.5, 9.5);
        g.stroke();
        drawMiniSliderFooter185(g, 12.5, '#70e6ff');
    } else if (type === 'configTextScale') {
        g.fillStyle = '#f3d488';
        g.font = 'bold 10px sans-serif';
        g.textAlign = 'center';
        g.strokeStyle = '#101014';
        g.lineWidth = 2.4;
        g.strokeText('Aa', 10, 12);
        g.fillText('Aa', 10, 12);
        drawMiniSliderFooter185(g, 11.5, '#f2c94c');
    } else if (type === 'configWeaponGlow') {
        drawMiniCog185(g, 10, 8.5, 6.6, 2.1, 6, '#4a5568');
        g.fillStyle = '#70e6ff';
        shopStarPath(g, 10, 8.5, 5.8, 2.1, 4);
        g.fill(); g.stroke();
        drawMiniSliderFooter185(g, 13.5, '#70e6ff');
    } else if (type === 'configWeaponGrow') {
        g.strokeStyle = '#70e6ff';
        g.lineWidth = 1.5;
        g.beginPath(); g.arc(10, 8.5, 3.2, 0, TAU); g.stroke();
        g.strokeStyle = '#f2c94c';
        g.beginPath(); g.arc(10, 8.5, 6.1, 0, TAU); g.stroke();
        drawMiniSliderFooter185(g, 12, '#f2c94c');
    } else if (type === 'configLighting') {
        g.strokeStyle = '#f2c94c';
        g.lineWidth = 1.6;
        for (var li = 0; li < 8; li++) {
            var la = (li * TAU) / 8;
            g.beginPath();
            g.moveTo(10 + Math.cos(la) * 4.2, 8.5 + Math.sin(la) * 4.2);
            g.lineTo(10 + Math.cos(la) * 6.8, 8.5 + Math.sin(la) * 6.8);
            g.stroke();
        }
        g.fillStyle = '#ffd75e';
        g.beginPath(); g.arc(10, 8.5, 3.4, 0, TAU); g.fill(); g.stroke();
        drawMiniSliderFooter185(g, 13, '#ffd75e');
    } else if (type === 'configSnow') {
        g.strokeStyle = '#9edfff';
        g.lineWidth = 1.7;
        for (var si = 0; si < 3; si++) {
            var sa = (si * Math.PI) / 3;
            g.beginPath();
            g.moveTo(10 - Math.cos(sa) * 5.8, 8.5 - Math.sin(sa) * 5.8);
            g.lineTo(10 + Math.cos(sa) * 5.8, 8.5 + Math.sin(sa) * 5.8);
            g.stroke();
        }
        g.fillStyle = '#ffffff';
        g.beginPath(); g.arc(10, 8.5, 1.8, 0, TAU); g.fill();
        drawMiniSliderFooter185(g, 11.5, '#9edfff');
    } else if (type === 'configAmbient') {
        g.fillStyle = '#bd72ee';
        shopStarPath(g, 7, 7.5, 4.2, 1.6, 4);
        g.fill(); g.stroke();
        g.fillStyle = '#70e6ff';
        shopStarPath(g, 13.5, 9.5, 3.6, 1.4, 4);
        g.fill(); g.stroke();
        drawMiniSliderFooter185(g, 11, '#bd72ee');
    } else if (type === 'configEquipGlow') {
        g.strokeStyle = '#f2c94c';
        g.lineWidth = 1.4;
        g.beginPath(); g.arc(10, 8.5, 6, 0, TAU); g.stroke();
        g.fillStyle = '#74e56e';
        g.beginPath();
        g.moveTo(10, 4); g.lineTo(14, 8.5); g.lineTo(10, 13); g.lineTo(6, 8.5); g.closePath();
        g.fill(); g.stroke();
        drawMiniSliderFooter185(g, 12.5, '#74e56e');
    } else if (type === 'configParticles') {
        g.fillStyle = '#ff8b3d';
        shopStarPath(g, 10, 8.5, 5.2, 2.1, 6);
        g.fill(); g.stroke();
        drawMiniSliderFooter185(g, 12.5, '#ff8b3d');
    } else if (type === 'configTrails') {
        g.strokeStyle = '#70e6ff';
        g.lineWidth = 1.8;
        [5.5, 8.5, 11.5].forEach(function (yy, idx) {
            g.beginPath(); g.moveTo(3 + idx * 1.5, yy); g.lineTo(12.5, yy); g.stroke();
        });
        g.fillStyle = '#f2c94c';
        g.beginPath(); g.moveTo(17, 8.5); g.lineTo(12, 5); g.lineTo(12, 12); g.closePath();
        g.fill(); g.stroke();
        drawMiniSliderFooter185(g, 13, '#70e6ff');
    } else if (type === 'configAuras') {
        g.strokeStyle = '#bd72ee';
        g.lineWidth = 1.6;
        g.beginPath(); g.arc(10, 8.5, 5.8, 0, TAU); g.stroke();
        g.fillStyle = '#f2c94c';
        shopStarPath(g, 10, 8.5, 4.2, 1.7, 4);
        g.fill(); g.stroke();
        drawMiniSliderFooter185(g, 12, '#bd72ee');
    } else if (type === 'configDmgNum') {
        g.fillStyle = '#2b303a';
        g.fillRect(3, 3, 14, 9.5);
        g.strokeRect(3, 3, 14, 9.5);
        g.fillStyle = '#ffe879';
        g.font = 'bold 7.5px monospace';
        g.textAlign = 'center';
        g.fillText('99!', 10, 10.2);
        drawMiniSliderFooter185(g, 13, '#ffe879');
    } else if (type === 'configFps') {
        g.fillStyle = '#2b323c';
        g.beginPath(); g.arc(10, 10.5, 6.8, Math.PI, 0, false); g.closePath();
        g.fill(); g.stroke();
        g.strokeStyle = '#74e56e';
        g.lineWidth = 1.8;
        g.beginPath(); g.arc(10, 10.5, 5, Math.PI * 1.12, Math.PI * 1.88, false); g.stroke();
        g.strokeStyle = '#f2c94c';
        g.lineWidth = 2;
        g.beginPath(); g.moveTo(10, 10.5); g.lineTo(14.2, 6.2); g.stroke();
        drawMiniSliderFooter185(g, 13.5, '#74e56e');
    } else if (type === 'configCache') {
        g.fillStyle = '#354252';
        g.fillRect(5, 3.5, 10, 9.5);
        g.strokeRect(5, 3.5, 10, 9.5);
        g.fillStyle = '#74e56e';
        g.fillRect(7.2, 5.7, 5.6, 5.1);
        drawMiniSliderFooter185(g, 14, '#74e56e');
    } else if (type === 'configResolution') {
        g.fillStyle = '#323b48';
        g.fillRect(3, 3, 14, 9.5);
        g.strokeRect(3, 3, 14, 9.5);
        g.fillStyle = '#70e6ff';
        g.fillRect(5, 5, 4.5, 3);
        g.fillStyle = '#f2c94c';
        g.fillRect(10.5, 7.5, 4.5, 3);
        drawMiniSliderFooter185(g, 12.5, '#70e6ff');
    } else if (type === 'configCameraZoom') {
        g.fillStyle = '#2f3946';
        g.beginPath(); g.arc(9, 8, 5.2, 0, TAU); g.fill(); g.stroke();
        g.strokeStyle = '#70e6ff';
        g.lineWidth = 1.5;
        g.beginPath();
        g.moveTo(6.5, 8); g.lineTo(11.5, 8);
        g.moveTo(9, 5.5); g.lineTo(9, 10.5);
        g.stroke();
        g.strokeStyle = '#f2c94c';
        g.lineWidth = 2.4;
        g.beginPath(); g.moveTo(12.8, 11.2); g.lineTo(16.8, 14); g.stroke();
        drawMiniSliderFooter185(g, 11.5, '#70e6ff');
    } else if (type === 'configCameraFollow') {
        g.strokeStyle = '#f2c94c';
        g.lineWidth = 1.7;
        g.strokeRect(4, 3.5, 12, 9);
        g.fillStyle = '#74e56e';
        g.beginPath(); g.arc(10, 8, 2.2, 0, TAU); g.fill();
        drawMiniSliderFooter185(g, 11, '#74e56e');
    } else if (type === 'configShake') {
        g.fillStyle = '#393242';
        g.fillRect(5.5, 3.5, 9, 9);
        g.strokeRect(5.5, 3.5, 9, 9);
        g.strokeStyle = '#ff8b3d';
        g.lineWidth = 1.6;
        g.beginPath();
        g.moveTo(2.8, 5); g.lineTo(1.8, 8); g.lineTo(2.8, 11);
        g.moveTo(17.2, 5); g.lineTo(18.2, 8); g.lineTo(17.2, 11);
        g.stroke();
        drawMiniSliderFooter185(g, 10.5, '#ff8b3d');
    } else if (type === 'configFullscreen') {
        g.strokeStyle = '#f2c94c';
        g.lineWidth = 1.8;
        g.beginPath();
        g.moveTo(3.5, 7); g.lineTo(3.5, 3.5); g.lineTo(7, 3.5);
        g.moveTo(13, 3.5); g.lineTo(16.5, 3.5); g.lineTo(16.5, 7);
        g.moveTo(3.5, 10); g.lineTo(3.5, 13); g.lineTo(7, 13);
        g.moveTo(13, 13); g.lineTo(16.5, 13); g.lineTo(16.5, 10);
        g.stroke();
        drawMiniSliderFooter185(g, 13, '#f2c94c');
    } else if (type === 'configAim') {
        g.strokeStyle = '#f2c94c';
        g.lineWidth = 1.6;
        g.beginPath(); g.arc(10, 8.2, 4.8, 0, TAU); g.stroke();
        g.beginPath();
        g.moveTo(10, 2.2); g.lineTo(10, 5);
        g.moveTo(10, 11.4); g.lineTo(10, 14);
        g.moveTo(4, 8.2); g.lineTo(6.8, 8.2);
        g.moveTo(13.2, 8.2); g.lineTo(16, 8.2);
        g.stroke();
        drawMiniSliderFooter185(g, 12, '#f2c94c');
    } else if (type === 'configEnemyHud') {
        g.fillStyle = '#e05858';
        g.fillRect(3.5, 4.5, 13, 4);
        g.strokeRect(3.5, 4.5, 13, 4);
        g.fillStyle = '#74e56e';
        g.fillRect(4.5, 5.3, 8.5, 2.4);
        drawMiniSliderFooter185(g, 12, '#e05858');
    } else if (type === 'configControls') {
        g.fillStyle = '#8d97a4';
        g.fillRect(3.5, 6.5, 6, 2.4);
        g.fillRect(5.3, 4.7, 2.4, 6);
        g.strokeRect(3.5, 6.5, 6, 2.4);
        g.fillStyle = '#e05858';
        g.beginPath(); g.arc(13, 6.5, 1.9, 0, TAU); g.fill(); g.stroke();
        g.fillStyle = '#f2c94c';
        g.beginPath(); g.arc(15.8, 9.2, 1.9, 0, TAU); g.fill(); g.stroke();
        drawMiniSliderFooter185(g, 11.5, '#f2c94c');
    } else if (type === 'configSandbox') {
        drawMiniCog185(g, 10, 8.5, 5.8, 2, 6, '#70e6ff');
        drawMiniSliderFooter185(g, 13, '#70e6ff');
    } else if (type === 'configReset') {
        drawMiniCog185(g, 10, 10, 5.2, 1.8, 6, '#e05858');
        g.strokeStyle = '#f2c94c';
        g.lineWidth = 1.7;
        g.beginPath(); g.arc(10, 10, 7.6, -Math.PI * 0.75, Math.PI * 0.65, false); g.stroke();
    } else if (type === 'configVolume' || type === 'configSound') {
        g.fillStyle = '#dce3ea';
        g.beginPath();
        g.moveTo(3.5, 6.8); g.lineTo(6.5, 6.8); g.lineTo(10.5, 3.8); g.lineTo(10.5, 12.8); g.lineTo(6.5, 9.8); g.lineTo(3.5, 9.8); g.closePath();
        g.fill(); g.stroke();
        g.strokeStyle = '#74e56e';
        g.lineWidth = 1.6;
        g.beginPath(); g.arc(11.2, 8.3, 3, -0.7, 0.7); g.stroke();
        g.beginPath(); g.arc(11.2, 8.3, 5.2, -0.7, 0.7); g.stroke();
        drawMiniSliderFooter185(g, 13, '#74e56e');
    } else if (type === 'configLanguage') {
        g.fillStyle = '#355c7d';
        g.beginPath(); g.arc(10, 8.3, 5.5, 0, TAU); g.fill(); g.stroke();
        g.strokeStyle = '#9edfff';
        g.lineWidth = 1.2;
        g.beginPath();
        g.ellipse(10, 8.3, 2.6, 5.3, 0, 0, TAU);
        g.moveTo(4.7, 8.3); g.lineTo(15.3, 8.3);
        g.stroke();
        drawMiniSliderFooter185(g, 12, '#9edfff');
    } else if (type === 'configEnemyCount') {
        drawStatIcon(g, 'enemyCount', 20);
        drawMiniSliderFooter185(g, 12, '#e05858');
    } else if (type === 'configEnemyHp') {
        drawStatIcon(g, 'enemyHp', 20);
        drawMiniSliderFooter185(g, 12, '#b83548');
    } else if (type === 'configEnemySpeed') {
        drawStatIcon(g, 'enemySpeed', 20);
        drawMiniSliderFooter185(g, 12, '#ff8b3d');
    } else if (type === 'configEliteRate') {
        drawStatIcon(g, 'eliteRate', 20);
        drawMiniSliderFooter185(g, 12, '#f2c94c');
    } else if (type === 'configDamage') {
        drawStatIcon(g, 'damage', 20);
        drawMiniSliderFooter185(g, 12, '#e05858');
    } else if (type === 'configAttackSpeed') {
        drawStatIcon(g, 'speed', 20);
        drawMiniSliderFooter185(g, 12, '#e3d45f');
    } else if (type === 'configVitality') {
        drawStatIcon(g, 'vitality', 20);
        drawMiniSliderFooter185(g, 12, '#8ec5ee');
    } else if (type === 'configWeapon') {
        drawStatIcon(g, 'weapon', 20);
        drawMiniSliderFooter185(g, 12, '#f2c94c');
    } else if (type === 'configCoin') {
        drawStatIcon(g, 'coin', 20);
        drawMiniSliderFooter185(g, 12, '#f2c94c');
    } else if (type === 'configSupply') {
        drawStatIcon(g, 'supply', 20);
        drawMiniSliderFooter185(g, 12, '#55aeee');
    } else if (type === 'configVariety') {
        drawStatIcon(g, 'variety', 20);
        drawMiniSliderFooter185(g, 12, '#bd72ee');
    } else if (type === 'configWallet') {
        drawStatIcon(g, 'wallet', 20);
        drawMiniSliderFooter185(g, 12, '#f2c94c');
    } else if (type === 'configShop') {
        drawStatIcon(g, 'shop', 20);
        drawMiniSliderFooter185(g, 12, '#e05858');
    } else {
        drawMiniCog185(g, 10, 8.5, 5.8, 2, 6, '#dce3ea');
        drawMiniSliderFooter185(g, 12, '#f2c94c');
    }
}

function createStatIcon(type, customSize) {
        var c = document.createElement('canvas'),
            s = customSize || 18,
            r = 2;
        c.width = s * r;
        c.height = s * r;
        c.style.width = s + 'px';
        c.style.height = s + 'px';
        c.className = 'shop-stat-icon';
        var g = c.getContext('2d');
        g.setTransform(r, 0, 0, r, 0, 0);
        drawStatIcon(g, type, s);
        return c;
    }

function wikiCatalog() {
        if (wikiTab === 'biome') {
            var biomes = {};
            BIOMES.forEach(function (b) {
                biomes[b.hazard] = b;
            });
            return biomes;
        }
        if (wikiTab === 'memory') {
            var memories = {};
            BIOMES.forEach(function (b) {
                memories[b.resonance] = DUNGEON_MEMORY_DEFS[b.resonance];
            });
            return memories;
        }
        return wikiTab === 'weapon'
            ? WEAPON_DEFS
            : wikiTab === 'item'
              ? ITEM_DEFS
              : wikiTab === 'active'
                ? ACTIVE_DEFS
                : wikiTab === 'combo'
                  ? SYNERGY_DEFS
                  : ENEMY_BASE;
    }

function wikiDescription(id, def) {
        return wikiTab === 'enemy'
            ? (def && def.desc) || ENEMY_GUIDE[id] || 'A dungeon inhabitant.'
            : wikiTab === 'biome'
              ? def.mechanic +
                ' Featured enemies: ' +
                ENEMY_BASE[def.enemy].name +
                ' and ' +
                ENEMY_BASE[def.enemy2].name +
                '.'
              : def.desc || 'A lost dungeon memory.';
    }

function wikiFacts(id, def) {
        if (wikiTab === 'weapon')
            return (
                def.category +
                ' · DMG ' +
                fmt(def.damage) +
                ' · ' +
                Math.round(def.rate) +
                ' MS / ATTACK' +
                (def.mana ? ' · ' + def.mana + ' MANA' : '') +
                (def.reach ? ' · REACH ' + def.reach : '') +
                (def.charge ? ' · CHARGE ' + def.charge + ' MS' : '')
            );
        if (wikiTab === 'enemy')
            return 'BASE HP ' + def.hp + ' · SPEED ' + def.speed + ' · RADIUS ' + def.radius;
        if (wikiTab === 'biome') return 'ROOM OBJECT ' + def.prop + ' · RESONANCE ' + def.resonance;
        if (wikiTab === 'combo')
            return def.needs
                .map(function (piece) {
                    var parts = piece.split(':'),
                        source = parts[0] === 'item' ? ITEM_DEFS : WEAPON_DEFS;
                    return source[parts[1]].name;
                })
                .join(' + ');
        if (wikiTab === 'active')
            return (
                'COOLDOWN ' +
                (def.cooldown ? Math.round(def.cooldown / 60) + ' S' : 'VARIES') +
                (def.mana ? ' · ' + def.mana + ' MANA' : '')
            );
        return wikiTab === 'item'
            ? (def.stackable ? 'STACKABLE' : 'UNIQUE') + ' · ' + (def.price || 0) + ' COINS'
            : 'LEARN BY RESONATING TWICE IN ITS BIOME';
    }

function createWikiArt(kind, id, def, size) {
        if (kind !== 'combo') return createArtCanvas(kind, id, def, size);
        var wrap = document.createElement('span');
        wrap.className = 'wiki-combo-art';
        def.needs.forEach(function (piece, index) {
            if (index) {
                var plus = document.createElement('span');
                plus.textContent = '+';
                wrap.appendChild(plus);
            }
            var parts = piece.split(':'),
                source = parts[0] === 'item' ? ITEM_DEFS : WEAPON_DEFS;
            wrap.appendChild(createArtCanvas(parts[0], parts[1], source[parts[1]], size > 70 ? 35 : 18));
        });
        return wrap;
    }

function renderWikiEmptyPrompt(detail) {
        if (!detail) return;
        detail.textContent = '';
        var prompt = document.createElement('div');
        prompt.className = 'wiki-empty-prompt';
        var title = document.createElement('strong');
        title.textContent = 'SELECT AN ENTRY TO INSPECT';
        var sub = document.createElement('p');
        sub.textContent = 'Click any weapon, item, skill, or enemy card to view its full stats, description, and combat mechanics.';
        prompt.appendChild(title);
        prompt.appendChild(sub);
        detail.appendChild(prompt);
    }

function selectWikiEntry(id, def) {
        wikiSelected = id;
        var grid = el('wiki-grid');
        if (grid) {
            Array.prototype.forEach.call(grid.children, function (c) {
                c.classList.toggle('v18-card-selected', c.dataset.entryId === id);
            });
        }
        var inspector = document.querySelector('#wiki-screen .reference-inspector');
        if (inspector) inspector.open = true;
        var detail = el('wiki-detail');
        detail.textContent = '';
        detail.appendChild(createWikiArt(wikiTab, id, def, 100));
        var title = document.createElement('strong');
        title.textContent = def.name || id;
        detail.appendChild(title);
        var facts = document.createElement('small');
        facts.textContent = wikiFacts(id, def);
        detail.appendChild(facts);
        var description = document.createElement('p');
        description.textContent = wikiDescription(id, def);
        detail.appendChild(description);
        if (def.inspiration) {
            var note = document.createElement('p');
            note.className = 'reference-note';
            note.textContent = 'TERRARIA REFERENCE · ' + def.inspiration;
            detail.appendChild(note);
        }
        if (def.source) {
            var link = document.createElement('a');
            link.href = def.source;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.textContent = 'READ THE OFFICIAL WIKI ↗';
            link.className = 'reference-link';
            detail.appendChild(link);
        }
        v18AppendGunFacts(detail, def);
        if (runtime.descriptions && typeof runtime.descriptions.hydrate === 'function') {
            runtime.descriptions.hydrate(detail);
        }
        if (runtime.i18n181 && typeof runtime.i18n181.apply === 'function') {
            runtime.i18n181.apply(detail);
        }
    }

function renderWiki() {
        var tabs = el('wiki-tabs');
        tabs.textContent = '';
        var tabFrag = document.createDocumentFragment();
        [
            ['weapon', 'WEAPONS'],
            ['item', 'ITEMS'],
            ['active', 'SKILLS'],
            ['combo', 'COMBOS'],
            ['enemy', 'ENEMIES'],
            ['memory', 'MEMORIES'],
            ['biome', 'BIOMES'],
        ].forEach(function (pair) {
            var b = document.createElement('button');
            b.className = 'wiki-tab' + (wikiTab === pair[0] ? ' active' : '');
            b.textContent = pair[1];
            b.type = 'button';
            b.addEventListener('click', function () {
                wikiTab = pair[0];
                wikiSelected = '';
                el('wiki-rarity').value = '';
                renderWiki();
            });
            tabFrag.appendChild(b);
        });
        tabs.appendChild(tabFrag);
        var grid = el('wiki-grid'),
            catalog = wikiCatalog(),
            query = el('wiki-search').value.trim().toLowerCase(),
            rarity = el('wiki-rarity').value;
        grid.textContent = '';
        el('wiki-rarity').disabled =
            wikiTab === 'enemy' || wikiTab === 'memory' || wikiTab === 'biome' || wikiTab === 'combo';
        var count = 0,
            selectedStillVisible = false,
            frag = document.createDocumentFragment();
        Object.keys(catalog).forEach(function (id) {
            var def = catalog[id];
            if (el('wiki-new-only').checked && def.expansion !== '1.8') return;
            if (rarity && def.rarity !== rarity) return;
            if (query) {
                var description = wikiDescription(id, def),
                    facts = wikiFacts(id, def);
                if (
                    (def.name || id).toLowerCase().indexOf(query) < 0 &&
                    description.toLowerCase().indexOf(query) < 0 &&
                    facts.toLowerCase().indexOf(query) < 0
                )
                    return;
            }
            count++;
            if (id === wikiSelected) selectedStillVisible = true;
            var card = document.createElement('button');
            card.className = 'shop-card wiki-compact-card' + (id === wikiSelected ? ' v18-card-selected' : '');
            card.type = 'button';
            card.dataset.rarity = def.rarity || 'common';
            card.dataset.entryId = id;
            card.dataset.entryKind = wikiTab;
            card.setAttribute('aria-label', 'Read ' + (def.name || id));
            var band = document.createElement('span');
            band.className = 'shop-card-rarity-band';
            card.appendChild(band);
            var head = document.createElement('div');
            head.className = 'shop-card-head';
            var art = document.createElement('span');
            art.className = 'shop-card-art';
            art.appendChild(createWikiArt(wikiTab, id, def, 52));
            head.appendChild(art);
            var title = document.createElement('span');
            title.className = 'shop-card-title';
            var strong = document.createElement('strong');
            strong.textContent = def.name || id;
            title.appendChild(strong);
            var sub = document.createElement('span');
            sub.className = 'shop-card-sub';
            sub.textContent =
                wikiTab === 'enemy'
                    ? 'DUNGEON ENEMY'
                    : wikiTab === 'memory'
                      ? 'DUNGEON MEMORY'
                      : wikiTab === 'biome'
                        ? 'DUNGEON ROOM'
                        : wikiTab === 'combo'
                          ? 'BUILD COMBO'
                          : (def.rarity || 'common').toUpperCase() +
                            (wikiTab === 'weapon' ? ' · ' + def.category : '');
            title.appendChild(sub);
            head.appendChild(title);
            card.appendChild(head);
            card.addEventListener('click', function () {
                selectWikiEntry(id, def);
            });
            frag.appendChild(card);
        });
        grid.appendChild(frag);
        el('wiki-count').textContent = count + ' / ' + Object.keys(catalog).length;
        if (!count) {
            wikiSelected = '';
            el('wiki-detail').textContent = 'No matching entries. Try another name or effect.';
        } else if (selectedStillVisible && catalog[wikiSelected]) {
            selectWikiEntry(wikiSelected, catalog[wikiSelected]);
        } else {
            wikiSelected = '';
            renderWikiEmptyPrompt(el('wiki-detail'));
        }
    }

function openWiki(from) {
        if (el('wiki-screen').style.display === 'flex') return;
        resetInputState();
        wikiReturn =
            from ||
            (!gameActive
                ? 'start'
                : inventoryOpen
                  ? 'inventory'
                  : shopMode
                    ? 'shop'
                    : gamePaused
                      ? 'pause'
                      : 'run');
        if (wikiReturn === 'start') el('start-screen').style.display = 'none';
        else if (wikiReturn === 'pause') el('pause-screen').style.display = 'none';
        else if (wikiReturn === 'inventory') el('inventory-screen').style.display = 'none';
        else if (wikiReturn === 'shop') el('shop-room-ui').style.display = 'none';
        else {
            gamePaused = true;
            pauseReason = 'wiki';
        }
        wikiSelected = '';
        renderWiki();
        el('wiki-screen').style.display = 'flex';
        el('wiki-screen').scrollTop = 0;
    }

function closeWiki() {
        el('wiki-screen').style.display = 'none';
        if (wikiReturn === 'start') el('start-screen').style.display = 'flex';
        else if (wikiReturn === 'pause') el('pause-screen').style.display = 'flex';
        else if (wikiReturn === 'inventory') el('inventory-screen').style.display = 'flex';
        else if (wikiReturn === 'shop') el('shop-room-ui').style.display = 'block';
        else {
            gamePaused = false;
            pauseReason = '';
        }
        resetInputState();
        lastTime = performance.now();
    }

function inventoryButton(title, subtitle, color, equipped, onClick, artKind, artId, artDef) {
        var button = document.createElement('button');
        button.className = 'inventory-entry' + (equipped ? ' equipped' : '');
        button.style.borderColor = equipped ? '#f1c40f' : color;
        var wrap = document.createElement('span');
        wrap.className = 'inventory-entry-art';
        if (artKind) wrap.appendChild(createArtCanvas(artKind, artId, artDef, 40));
        var content = document.createElement('span'),
            strong = document.createElement('strong');
        strong.textContent = (equipped ? 'EQUIPPED · ' : '') + title;
        strong.style.color = color;
        content.appendChild(strong);
        // Keep level, rarity, cooldown and copy count separate from the rich rules.
        var summaryCopy = String(subtitle || ''), descriptionAt = artDef && artDef.desc ? summaryCopy.indexOf(artDef.desc) : -1;
        if (descriptionAt >= 0) summaryCopy = summaryCopy.slice(0, descriptionAt).replace(/[\s·]+$/, '');
        if (summaryCopy) {
            var summary = document.createElement('small');
            summary.className = 'inventory-entry-summary'; summary.textContent = summaryCopy;
            content.appendChild(summary);
        }
        if (artDef && artDef.desc) content.appendChild(document.createTextNode(artDef.desc));
        wrap.appendChild(content);
        button.appendChild(wrap);
        button.addEventListener('click', onClick);
        return button;
    }

function renderInventory() {
        ensurePlayerItemState();
        if (!player) return;
        el('inventory-depth').textContent = 'WAVE ' + wave;
        var floatNode = el('inventory-floating-slots');
        floatNode.textContent = '';
        for (var fi = 0; fi < 4; fi++) {
            var state = player.floatingSlots[fi],
                slotLabel = document.createElement('div'),
                slotWeapon = state && player.getWeapon(state.id);
            slotLabel.className = 'float-slot-label';
            if (slotWeapon) slotLabel.appendChild(createArtCanvas('weapon', slotWeapon.id, slotWeapon, 33));
            var slotText = document.createElement('span');
            slotText.textContent = fi + 1 + ' · ' + (slotWeapon ? slotWeapon.name : 'EMPTY');
            slotLabel.appendChild(slotText);
            slotLabel.title = 'FLOAT ' + (fi + 1) + ' · ' + (slotWeapon ? slotWeapon.name : 'EMPTY');
            floatNode.appendChild(slotLabel);
        }
        var weaponsNode = el('inventory-weapons');
        weaponsNode.textContent = '';
        player.inventory.forEach(function (w) {
            var wrap = document.createElement('div');
            wrap.appendChild(
                inventoryButton(
                    w.name,
                    'LV ' +
                        w.level +
                        ' · ' +
                        RARITIES[w.rarity].name +
                        ' · ' +
                        w.category +
                        ' · DMG ' +
                        fmt(w.damage * weaponLevelScale(w)) +
                        (player.weapon === w ? ' · MANUAL' : ''),
                    w.color,
                    player.weapon === w,
                    function () {
                        player.equipManual(w);
                    },
                    'weapon',
                    w.id,
                    w,
                ),
            );
            var assignment = document.createElement('div');
            assignment.className = 'float-assignment';
            for (var slotNumber = 0; slotNumber < 4; slotNumber++)
                (function (si) {
                    var active = player.floatingSlots[si] && player.floatingSlots[si].id === w.id,
                        b = document.createElement('button');
                    b.textContent = active ? 'FLOAT ' + (si + 1) + ' ✓' : 'FLOAT ' + (si + 1);
                    b.className = active ? 'active' : '';
                    b.title = active
                        ? 'Remove ' + w.name + ' from floating slot ' + (si + 1)
                        : 'Assign ' + w.name + ' to floating slot ' + (si + 1);
                    b.addEventListener('click', function () {
                        player.assignFloating(si, w.id);
                    });
                    assignment.appendChild(b);
                })(slotNumber);
            wrap.appendChild(assignment);
            weaponsNode.appendChild(wrap);
        });
        var activeNode = el('inventory-actives');
        activeNode.textContent = '';
        var activeIds = Object.keys(player.activeSkills);
        if (!activeIds.length)
            activeNode.textContent = 'No active skills yet. Find skill cards in the Armory.';
        activeIds.forEach(function (id) {
            var def = ACTIVE_DEFS[id],
                level = player.activeSkills[id],
                cooldown = Math.max(0, player.activeCooldowns[id] || 0);
            activeNode.appendChild(
                inventoryButton(
                    def.name,
                    'LV ' +
                        level +
                        ' · ' +
                        (cooldown > 0 ? Math.ceil(cooldown / 60) + 'S COOLDOWN' : 'READY') +
                        ' · ' +
                        def.desc,
                    rarityColor(def.rarity),
                    player.active === id,
                    function () {
                        player.equipActiveSkill(id);
                        renderInventory();
                    },
                    'active',
                    id,
                    def,
                ),
            );
        });
        var itemNode = el('inventory-items');
        itemNode.textContent = '';
        if (!player.itemOrder.length)
            itemNode.textContent = 'No items yet. Buy items in the Armory to shape your build.';
        player.itemOrder.forEach(function (id) {
            var def = ITEM_DEFS[id],
                count = player.items[id] || 0;
            itemNode.appendChild(
                inventoryButton(
                    def.name,
                    'x' + count + ' · ' + def.desc,
                    rarityColor(def.rarity),
                    false,
                    function () {},
                    'item',
                    id,
                    def,
                ),
            );
        });
        var memoryNode = el('inventory-memories');
        memoryNode.textContent = '';
        var memoryIds = Object.keys(player.memories);
        if (!memoryIds.length)
            memoryNode.textContent =
                'Invoke a biome Resonance twice to learn its Memory. Current ' +
                currentBiome.resonance +
                ': ' +
                (player.memoryProgress[currentBiome.resonance] || 0) +
                '/2.';
        memoryIds.forEach(function (kind) {
            var def = DUNGEON_MEMORY_DEFS[kind];
            memoryNode.appendChild(
                inventoryButton(
                    def.name,
                    def.desc,
                    def.color,
                    player.primeMemory === kind,
                    function () {
                        player.primeMemory = kind;
                        renderInventory();
                        showToast(def.name + ' EQUIPPED', def.color);
                    },
                    'memory',
                    kind,
                    def,
                ),
            );
        });
        var timed = [];
        if (player.berserk > 0) timed.push('CRIMSON SURGE ' + Math.ceil(player.berserk / 60) + 'S');
        if (player.overclock > 0) timed.push('ARC OVERCLOCK ' + Math.ceil(player.overclock / 60) + 'S');
        if (player.echoSealTimer > 0) timed.push('ECHO SEAL ' + Math.ceil(player.echoSealTimer / 60) + 'S');
        if (player.bladeHaloTimer > 0)
            timed.push('BLADE HALO ' + Math.ceil(player.bladeHaloTimer / 60) + 'S');
        if (player.resonanceTimer > 0)
            timed.push(player.resonanceKind + ' ' + Math.ceil(player.resonanceTimer / 60) + 'S');
        el('inventory-status').textContent = [
            'HP ' + fmt(player.hp) + ' / ' + player.maxHp,
            'ARMOR ' + fmt(player.armor) + ' / ' + player.maxArmor,
            'MANA ' + Math.floor(player.mana) + ' / ' + player.maxMana,
            '',
            'DAMAGE +' + Math.round((player.damageMultiplier() - 1) * 100) + '%',
            'ATTACK SPEED +' + Math.round((player.attackRateMultiplier() - 1) * 100) + '%',
            'MOVE SPEED +' + Math.round(player.stats.speed * 100) + '%',
            'CRIT ' + Math.round(player.stats.crit * 100) + '%',
            'DODGE ' + Math.round(player.stats.dodge * 100) + '%',
            'LIFESTEAL ' + fmt(player.stats.lifesteal * 100) + '%' + (player.stats.lifesteal > 0 ? ' · 3S COOLDOWN' : ''),
            'COIN BONUS +' +
                Math.round((player.stats.coin + (player.primeMemory === 'GOLD SCRIPT' ? 0.08 : 0)) * 100) +
                '%',
            '',
            'ITEMS OWNED: ' + player.itemOrder.length,
            'PRIME MEMORY: ' + (player.primeMemory ? DUNGEON_MEMORY_DEFS[player.primeMemory].name : 'NONE'),
            '',
            'BIOME: ' + currentBiome.name,
            currentBiome.mechanic,
            timed.length ? '' : '',
            timed.length ? 'ACTIVE BUFFS' : '',
            timed.length ? '• ' + timed.join(' | ') : '',
        ]
            .filter(function (line, index) {
                return line !== '' || index === 3 || index === 12 || index === 15;
            })
            .join('\n');
        renderSynergies(el('inventory-synergies'));
    }

function openInventory() {
        if (!gameActive || inventoryOpen || cacheMode) return;
        resetInputState();
        inventoryReturnPause = gamePaused && pauseReason === 'pause';
        inventoryOpen = true;
        syncSandboxButton();
        gamePaused = true;
        pauseReason = 'inventory';
        el('pause-screen').style.display = 'none';
        renderInventory();
        el('inventory-screen').style.display = 'flex';
        mouse.down = false;
    }

function closeInventory() {
        if (!inventoryOpen) return;
        resetInputState();
        inventoryOpen = false;
        syncSandboxButton();
        el('inventory-screen').style.display = 'none';
        if (shopMode) {
            gamePaused = false;
            pauseReason = 'shop';
            if (typeof renderShop === 'function') renderShop();
        } else if (inventoryReturnPause) {
            gamePaused = true;
            pauseReason = 'pause';
            el('pause-screen').style.display = 'flex';
        } else {
            gamePaused = false;
            pauseReason = '';
        }
        if (typeof sendLocalBuildUpdate === 'function') sendLocalBuildUpdate();
        lastTime = performance.now();
    }

function bindWiki() {
        el('start-wiki-btn').addEventListener('click', function () {
            openWiki('start');
        });
        el('pause-wiki-btn').addEventListener('click', function () {
            openWiki('pause');
        });
        el('wiki-btn').addEventListener('click', function () {
            if (gameActive && !shopMode && !inventoryOpen) {
                if (runtimeSettings.sandboxEnabled) openSandbox();
                else openWiki('run');
            }
        });
        el('inventory-wiki-btn').addEventListener('click', function () {
            openWiki('inventory');
        });
        el('shop-wiki-btn').addEventListener('click', function () {
            openWiki('shop');
        });
        el('wiki-close-btn').addEventListener('click', closeWiki);
        var searchDelay = 0;
        el('wiki-search').addEventListener('input', function () {
            clearTimeout(searchDelay);
            searchDelay = setTimeout(renderWiki, 90);
        });
        el('wiki-rarity').addEventListener('change', renderWiki);
        el('wiki-new-only').addEventListener('change', renderWiki);
        window.addEventListener(
            'keydown',
            function (e) {
                var k = e.key.toLowerCase();
                if (el('trial-screen').style.display === 'flex') {
                    if (k === 'escape') {
                        closeTrialSelection();
                        e.preventDefault();
                    }
                    // Keep combat shortcuts out of the trial while allowing
                    // normal typing, Thai input, deletion, Tab and selection.
                    e.stopImmediatePropagation();
                    return;
                }
                if (el('wiki-screen').style.display === 'flex') {
                    if (k === 'escape') {
                        closeWiki();
                        e.preventDefault();
                    }
                    e.stopImmediatePropagation();
                    return;
                }
                if (e.target && /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) {
                    if (k === 'escape' && el('settings-screen').style.display === 'flex') {
                        closeSettings();
                        e.preventDefault();
                    }
                    e.stopImmediatePropagation();
                    return;
                }
                if (
                    k === 'k' &&
                    !e.repeat &&
                    el('settings-screen').style.display !== 'flex' &&
                    el('sandbox-screen').style.display !== 'flex' &&
                    el('game-over-screen').style.display !== 'flex'
                ) {
                    openWiki();
                    e.preventDefault();
                    e.stopImmediatePropagation();
                }
            },
            true,
        );
    }

function v18AppendGunFacts(detail, def) {
        if (!def.firearm) return;
        var f = def.firearm, facts = document.createElement('p');
        facts.className = 'reference-note';
        facts.textContent = def.history + '\n' + f.magazine + ' ROUNDS · ' +
            (f.reloadMs / 1000).toFixed(1) + ' S RELOAD' +
            (f.kind === 'bolt' ? '\nSTEADY AIM ' + (f.aimMs / 1000).toFixed(2) + ' S · RELEASE TO FIRE' :
                '\n' + Math.round(60000 / def.rate) + ' RPM · SHORT BURSTS KEEP THE BARREL COOL');
        detail.appendChild(facts);
        var source = def.reference && def.reference.url || def.referenceUrl;
        if (source) {
            var link = document.createElement('a');
            link.href = source;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.className = 'reference-link';
            link.textContent = 'VIEW WEAPON REFERENCE ↗';
            detail.appendChild(link);
        }
    }

DKBoot.add(51, "field-guide", function () {
(ENEMY_GUIDE = {
        chaser: 'Runs straight at the knight. Simple alone, dangerous in a crowd.',
        shooter: 'Keeps its distance and fires hex bolts.',
        tank: 'A slow, durable frontliner orbited by a fast white armor plate that blocks shots from that side.',
        arcSkimmer: 'A storm kite that sidesteps, opens its wings, then sends two electric darts along marked lanes.',
        coilSentinel: 'A walking capacitor that locks a straight shot before firing a bright electric lance. Move across its marked lane.',
        duneStalker: 'A sand swimmer that crouches, marks a fixed route, and bursts past you. Its recovery leaves it exposed.',
        mirageArcher: 'A desert illusionist that marks three arrow lanes and its sideways escape before shooting and blinking.',
        tideSkater: 'A luminous jellyray that gathers its fins, propels itself along a fixed route, and sheds two sideways pearls.',
        pearlSentry: 'A traveling clam that opens slowly and releases a four-pearl fan. The center lane stays clear.',
        glassMoth: 'A stained-glass moth that drops a seed at a marked place. Leave its circle before it cracks into four slow shards.',
        theBubble: 'Grants an ally a protective bubble every second that reduces damage by 90%, lasts 6 seconds, pops in an explosion after one hit, and heals nearby allies for 2 HP over 2 seconds.',
        spiral: 'Orbits and sends shots outward at a rapid rhythm.',
        nova: 'Charges a radial burst when it gets close.',
        summoner: 'Retreats and summons extra gnawers.',
        orbiter: 'Circles the knight and fires from the flank.',
        charger: 'Shows a line, then lunges along it.',
        shield: 'Its front shield blocks ordinary shots. Circle around it.',
        bomber: 'Throws explosive shells while backing away.',
        leech: 'A quick melee threat that heals when it reaches you.',
        briar: 'Burrows underground and erupts with thorn shots.',
        tidecaller: 'Channels a pull, then releases a tide burst.',
        scribe: 'Fires a fan of bouncing pages.',
        prism: 'Can reflect a shot, then strafes and fires a triple volley.',
        splitter: 'Fires twin crystal shards, sheds a shardling at half health, and splits into two shardlings on death.',
        shardling: 'Small, very quick offspring of the Glass Colony.',
        cinderling: 'Sprints toward nearby dungeon props and triggers them early.',
        frostshaper: 'Conjures freezing frost zones and ice crates near the knight while firing triple frozen bolts.',
        iceBomber:
            'Winds up a thrown frost bomb. Its detonation leaves a slowing icy crater; burning it releases a steam burst.',
        drownedDrummer: 'Raises its drumsticks, then sends out a timed tidal volley and a close-range shove.',
        voidMaw:
            'Projects a gravitational intake vortex that bends and swallows friendly shots. Slaying or melee-striking a gorged Maw ruptures its stored energy onto nearby foes!',
        voidlude:
            'Sleek anti-gravity hover-skiff that circle-strafes, phase-slips away when rushed, and fires twin wing-mounted Void Bolts that curve inward in a pincer arc.',
        riftWeaver:
            'Dimensional obelisk mage that blinks through void tears to flank the knight and launches spinning Tri-Shard Stars that split in flight.',
        fireward:
            'Hooded hearth-pyromancer that walks into range, halts to plant its lantern-staff, and charges a massive blazing Fireball that blasts and knocks back the knight.',
        snowball:
            'Rolled snow-golem armed with a wooden branch stick that waddles in to whack the knight and bursts into 3 fast small Snowlings on defeat.',
        snowling:
            'Small, bouncy mini-snowball spawned when a Snowball bursts apart.',
        gearCourier:
            'Runs close, briefly winds up, drops a mine, then recoils. The mine arms before it fires five gear teeth.',
        rootweaver: 'Places root traps near the knight.',
        glassDuelist: 'Telegraphs a dash, follows through, then recovers.',
        slagKnight: 'Charges forward and leaves a burning trail.',
        chronomancer: 'Blinks around the knight, fires a radial volley, and slows time.',
        boneArcher: 'Takes aim before releasing a fast moonbone arrow.',
        sporeHost: 'Plants poisonous clouds and blooms when defeated.',
    });

(wikiTab = 'weapon', wikiReturn = 'start', wikiSelected = '');
});

/* === src/ui/descriptions.js === */
/* Structured equipment descriptions. Mechanics and action handlers remain authoritative. */
function installDescriptionsNext(options) {
    'use strict';
    options = options || {};
    var rt = options.runtime || (typeof runtime !== 'undefined' ? runtime : window.DKRuntime);
    var doc = options.document || document;
    if (rt.descriptions && rt.descriptions.version === 'next') return rt.descriptions;
    var getOwner = options.getPlayer || function () { return typeof player !== 'undefined' ? player : null; };
    var levelScale = options.weaponLevelScale || (typeof weaponLevelScale === 'function' ? weaponLevelScale : function (w) { return 1 + (Math.max(1, Number(w.level) || 1) - 1) * .18; });
    var artFactory = options.createArtCanvas || (typeof createArtCanvas === 'function' ? createArtCanvas : null);
    var buckets = { weapon: 'weapons', item: 'items', active: 'activeSkills', enemy: 'enemies', memory: 'memories', biome: 'biomes', combo: 'synergies' };
    var aliases = { weapons: 'weapon', items: 'item', skill: 'active', skills: 'active', activeSkills: 'active', enemies: 'enemy', memories: 'memory', biomes: 'biome', synergies: 'combo' };
    var cardSelector = '.shop-card,.inventory-entry,.trial-card,.shop-owned-tile';
    var bindings = new WeakMap(), bypass = new WeakSet(), scheduled = false, selected = null, pane = null, popover = null, popupAnchor = null, pendingRoots = new Set();
    var holdState = null, suppressedHoldClick = null, HOLD_MS = 500, MOVE_CANCEL_PX = 10;
    var observers = [], mobileQuery = typeof matchMedia === 'function' ? matchMedia('(max-width: 760px)') : { matches: false };
    var terms = {
        trigger: { en: ['On direct hit', 'On hit', 'Direct hits', 'When a hit', 'When hit', 'After a hit', 'Every third', 'Every fifth', 'Press E again', 'On release'], th: ['เมื่อโจมตีโดน', 'เมื่อถูกโจมตี', 'ทุกครั้งที่สาม', 'ทุกครั้งที่ห้า', 'กด E อีกครั้ง', 'เมื่อปล่อย'], tone: 'condition' },
        damage: { en: ['damage'], th: ['ความเสียหาย'], tone: 'damage', title: { en: 'Damage', th: 'ความเสียหาย' }, help: { en: 'Damage shown here belongs to this attack. Critical hits and special weapon effects can change an actual hit.', th: 'ตัวเลขนี้เป็นความเสียหายของการโจมตีนี้ คริติคอลและเอฟเฟกต์เฉพาะอาวุธอาจเปลี่ยนความเสียหายที่โดนจริง' } },
        slow: { en: ['slows', 'slow', 'slowing'], th: ['ลดความเร็ว', 'ช้าลง'], tone: 'damage', title: { en: 'Slow', th: 'ลดความเร็ว' }, help: { en: 'Reduces movement speed. Read this rule for its exact strength, target and duration.', th: 'ลดความเร็วเคลื่อนที่ รายละเอียดอุปกรณ์ระบุอัตราลดความเร็ว เป้าหมาย และระยะเวลาของเอฟเฟกต์' } },
        freeze: { en: ['freezes', 'freeze', 'frozen'], th: ['แช่แข็ง'], tone: 'damage', title: { en: 'Freeze', th: 'แช่แข็ง' }, help: { en: 'Cold control uses this equipment’s own strength and duration.', th: 'ทำให้เป้าหมายหยุดเคลื่อนที่ชั่วคราว ดูระยะเวลาได้จากรายละเอียดอุปกรณ์' } },
        pierce: { en: ['pierces', 'piercing', 'pierce'], th: ['เจาะทะลุ'], tone: 'damage', title: { en: 'Pierce', th: 'เจาะทะลุ' }, help: { en: 'The attack can continue through a target. Its rule states any additional target limit.', th: 'การโจมตีเคลื่อนผ่านเป้าหมายได้ จำนวนเป้าหมายที่ทะลุได้ระบุไว้ในรายละเอียดอาวุธ' } },
        embed: { en: ['embedded', 'embeds', 'embed', 'lodged'], th: ['ปักค้าง', 'ปักติด'], tone: 'damage', title: { en: 'Embedded', th: 'ปักค้าง' }, help: { en: 'Stays attached to the enemy. Only the damage, lifetime and cap stated in this rule apply.', th: 'ปักติดกับศัตรูตามระยะเวลาที่ระบุ รายละเอียดอาวุธบอกความเสียหายและจำนวนที่ปักซ้อนได้' } },
        cooldown: { en: ['cooldown'], th: ['คูลดาวน์'], tone: 'condition', title: { en: 'Cooldown', th: 'คูลดาวน์' }, help: { en: 'The effect must become ready again before it can trigger. Pausing the dungeon pauses its timer.', th: 'ระยะเวลาที่ต้องรอก่อนใช้สกิลหรือเอฟเฟกต์ซ้ำ ตัวนับจะหยุดเมื่อพักเกม' } },
        recall: { en: ['recall', 'time anchor', 'return safely'], th: ['เรียกกลับ', 'จุดยึดเวลา'], tone: 'condition', title: { en: 'Recall', th: 'เรียกกลับ' }, help: { en: 'Press the skill again during the anchor window to return. This does not refund health, mana or ammunition already spent.', th: 'กดสกิลอีกครั้งขณะที่จุดยึดยังอยู่เพื่อกลับไป ไม่คืนเลือด มานา หรือกระสุนที่ใช้ไปแล้ว' } },
        lifesteal: { en: ['life steal', 'lifesteal'], th: ['ดูดเลือด'], tone: 'resource', title: { en: 'Life steal', th: 'ดูดเลือด' }, help: { en: 'Restores health from eligible damage. This item’s own rule defines its healing amount and cooldown.', th: 'ฟื้นฟูพลังชีวิตจากความเสียหายที่เข้าเงื่อนไข ปริมาณที่ฟื้นฟูและคูลดาวน์ขึ้นอยู่กับไอเทม' } },
        mana: { en: ['mana'], th: ['มานา'], tone: 'resource', title: { en: 'Mana', th: 'มานา' }, help: { en: 'The resource spent by spells and some powered attacks.', th: 'ทรัพยากรที่ใช้ร่ายเวทและการโจมตีเสริมพลังบางชนิด' } },
        heal: { en: ['heals', 'healing', 'restore health'], th: ['ฟื้นฟูพลังชีวิต'], tone: 'resource', title: { en: 'Healing', th: 'ฟื้นฟูพลังชีวิต' }, help: { en: 'Restores missing health up to your maximum health.', th: 'ฟื้นฟูพลังชีวิตที่ขาดได้ไม่เกินพลังชีวิตสูงสุด' } },
        reload: { en: ['reloads', 'reload', 'reloading'], th: ['บรรจุกระสุน', 'รีโหลด'], tone: 'condition', title: { en: 'Reload', th: 'บรรจุกระสุน' }, help: { en: 'Use the reload control to refill this weapon. Capacity and reload duration are specific to the weapon.', th: 'ใช้ปุ่มบรรจุกระสุนเพื่อเติมอาวุธนี้ ความจุและเวลาบรรจุเป็นค่าของอาวุธแต่ละชนิด' } }
    };
    var labels = {
        damage: ['Base attack', 'ความเสียหายพื้นฐาน'], mana: ['Mana per attack', 'มานาต่อการโจมตี'], interval: ['Attack interval', 'เวลาต่อการโจมตี'],
        capacity: ['Magazine', 'ความจุกระสุน'], reload: ['Reload', 'เวลาบรรจุกระสุน'], cooldown: ['Cooldown', 'คูลดาวน์'],
        current: ['With your bonuses', 'รวมโบนัสของคุณ'], next: ['Next weapon level', 'อาวุธระดับถัดไป'], compare: ['Before critical hits and special effects.', 'ก่อนคริติคอลและเอฟเฟกต์เฉพาะอาวุธ'],
        perCopy: ['Per copy', 'ต่อหนึ่งชิ้น'], selected: ['Equipment details', 'รายละเอียดอุปกรณ์'], close: ['Close details', 'ปิดรายละเอียด'],
        equip: ['Equip weapon', 'ใช้อาวุธนี้'], skill: ['Equip skill', 'ใช้สกิลนี้'], passive: ['Passive item', 'ไอเทมติดตัว'],
        select: ['Add to loadout', 'เพิ่มในชุดทดลอง'], unselect: ['Remove from loadout', 'นำออกจากชุดทดลอง'], inspect: ['Hold for extra details', 'กดค้างเพื่อดูข้อมูลเพิ่มเติม'],
        equipped: ['Equipped', 'กำลังใช้งาน'], hp: ['Base health', 'พลังชีวิตเริ่มต้น'], speed: ['Move speed', 'ความเร็วเคลื่อนที่'],
        bonusDamage: ['Damage', 'ความเสียหาย'], attackSpeed: ['Attack speed', 'ความเร็วโจมตี'], crit: ['Critical chance', 'โอกาสคริติคอล'], armor: ['Armor', 'เกราะ'],
        luck: ['Luck', 'โชค'], coin: ['Enemy coins', 'เหรียญจากศัตรู'], manaRegen: ['Mana regeneration', 'การฟื้นมานา'], lifesteal: ['Life steal', 'ดูดเลือด'], dodge: ['Dodge chance', 'โอกาสหลบ'],
        maxHp: ['Maximum health', 'พลังชีวิตสูงสุด'], maxMana: ['Maximum mana', 'มานาสูงสุด'], restoreHp: ['Restore health', 'ฟื้นฟูพลังชีวิต'], restoreMana: ['Restore mana', 'ฟื้นมานา'], knockback: ['Knockback', 'แรงผลัก'], summonSlots: ['Summon slots', 'ช่องผู้ช่วย']
    };
    function locale() { return rt.i18n181 && rt.i18n181.getLanguage ? rt.i18n181.getLanguage() : (rt.settings.language === 'th' ? 'th' : 'en'); }
    function l(key, lang) { var pair = labels[key] || [key, key]; return pair[(lang || locale()) === 'th' ? 1 : 0]; }
    function localized(value, lang) { if (value == null) return ''; if (typeof value === 'string') return value; return value[lang] || value.en || value.th || ''; }
    function translate(value, lang) { return rt.i18n181 && rt.i18n181.translate ? rt.i18n181.translate(value, lang) : String(value || ''); }
    function normalize(kind) { return aliases[kind] || kind; }
    function definition(kind, id) {
        var registry = rt.content[buckets[normalize(kind)]];
        return Array.isArray(registry) ? registry.find(function (entry) { return entry.hazard === id || entry.id === id; }) : registry && registry[id];
    }
    function read(object, path) {
        if (!path) return undefined;
        return String(path).split('.').reduce(function (value, key) { return value == null || key === '__proto__' || key === 'constructor' || key === 'prototype' ? undefined : value[key]; }, object);
    }
    function number(value) { var n = Number(value); return Number.isFinite(n) ? String(Math.round(n * 100) / 100) : '—'; }
    function format(value, type, lang) {
        if (value == null || typeof value === 'number' && !Number.isFinite(value)) return '—';
        if (type === 'integer') return String(Math.round(Number(value)));
        // Templates own their grammar and units; field formats only convert numbers.
        if (type === 'percent' || type === 'percentRemaining') return number(Number(value) * 100);
        if (type === 'percentIncrease') return number((Number(value) - 1) * 100);
        if (type === 'percentReduction') return number((1 - Number(value)) * 100);
        if (type === 'secondsFromFrames') return number(Number(value) / 60);
        if (type === 'secondsFromMs') return number(Number(value) / 1000);
        if (type === 'number') return number(value);
        return String(value);
    }
    function fieldValue(field, def, context) {
        field = typeof field === 'string' ? { path: field } : field || {};
        var path = field.path || '', source = def;
        if (path.indexOf('runtime.') === 0) { source = rt; path = path.slice(8); }
        else if (path.indexOf('data.') === 0) { source = rt.data || {}; path = path.slice(5); }
        var value = field.value !== undefined ? field.value : read(source, path);
        if (value === undefined) value = field.fallback;
        if (field.scale === 'weaponDamage' && Number.isFinite(Number(value))) value = Number(value) * context.scale * context.damageMultiplier;
        return value;
    }
    function tokenRule(rule, def, context, lang) {
        var text = localized(rule[lang] !== undefined ? rule[lang] : rule.text || rule, lang), segments = [], fields = rule.fields || {};
        var pattern = /\{([A-Za-z][A-Za-z0-9_.]*)\}/g, last = 0, match;
        while ((match = pattern.exec(text))) {
            if (match.index > last) segments.push({ text: text.slice(last, match.index), tone: rule.tone || 'body' });
            var field = fields[match[1]] || { path: match[1], format: 'number' };
            if (typeof field === 'string') field = { path: field };
            segments.push({ text: format(fieldValue(field, def, context), field.format, lang), tone: (field.tone === 'buff' ? 'damage' : field.tone) || rule.tone || 'body', keyword: field.keyword, help: localized(field.help || field.tip, lang) });
            last = pattern.lastIndex;
        }
        if (last < text.length) segments.push({ text: text.slice(last), tone: rule.tone || 'body' });
        return { segments: segments, text: segments.map(function (part) { return part.text; }).join(''), condition: localized(rule.when || rule.trigger, lang), source: rule };
    }
    function statsFor(kind, def, context, lang) {
        var rows = [];
        function row(key, value, tone, path) { rows.push({ label: l(key, lang), value: value, tone: tone || 'body', path: path || key }); }
        function seconds(value, type) { return format(value, type, lang) + (lang === 'th' ? ' วินาที' : 's'); }
        if (kind === 'weapon') {
            if (Number(def.damage) > 0) row('damage', number(def.damage), 'damage');
            if (Number(def.mana) > 0) row('mana', number(def.mana), 'resource');
            if (Number(def.rate) > 0) row('interval', seconds(def.rate, 'secondsFromMs'), 'condition', 'rate');
            var capacity = def.firearm && def.firearm.magazine || def.magazine;
            var reload = def.firearm && def.firearm.reloadMs || def.reloadMs;
            if (Number(capacity) > 0) row('capacity', number(capacity), 'resource', def.firearm ? 'firearm.magazine' : 'magazine');
            if (Number(reload) > 0) row('reload', seconds(reload, 'secondsFromMs'), 'condition', def.firearm ? 'firearm.reloadMs' : 'reloadMs');
        } else if (kind === 'item' && def.bonuses) {
            var percentages = ['damage', 'attackSpeed', 'speed', 'crit', 'coin', 'manaRegen', 'lifesteal', 'dodge', 'knockback'];
            Object.keys(def.bonuses).forEach(function (key) {
                if (!labels[key] && key !== 'damage') return;
                var value = def.bonuses[key]; if (!Number.isFinite(Number(value))) return;
                var resource = ['maxHp', 'maxMana', 'restoreHp', 'restoreMana', 'manaRegen', 'lifesteal', 'coin'].indexOf(key) >= 0;
                var percentage = percentages.indexOf(key) >= 0;
                rows.push({ label: l(key === 'damage' ? 'bonusDamage' : key, lang), value: (Number(value) >= 0 ? '+' : '') + format(value, percentage ? 'percent' : 'number', lang) + (percentage ? '%' : ''), tone: Number(value) < 0 ? 'penalty' : resource ? 'resource' : 'damage', path: 'bonuses.' + key });
            });
        } else if (kind === 'active' && Number(def.cooldown) > 0) row('cooldown', seconds(def.cooldown, 'secondsFromFrames'), 'condition');
        else if (kind === 'enemy') {
            if (Number(def.hp) > 0) row('hp', number(def.hp), 'damage');
            if (Number(def.speed) > 0) row('speed', number(def.speed), 'body');
        }
        return rows;
    }
    function describe(kind, id, settings) {
        kind = normalize(kind); settings = settings || {};
        var def = settings.definition || definition(kind, id) || {}, lang = settings.locale || locale(), owner = settings.player === undefined ? getOwner() : settings.player;
        var owned = settings.weapon || (kind === 'weapon' && owner && owner.getWeapon ? owner.getWeapon(id) : null);
        var context = { owner: owner, weapon: owned || Object.assign({ level: 1 }, def), damageMultiplier: owner && owner.damageMultiplier ? owner.damageMultiplier() : 1 };
        context.scale = levelScale(context.weapon);
        if (!Number.isFinite(context.scale)) context.scale = 1;
        if (!Number.isFinite(context.damageMultiplier)) context.damageMultiplier = 1;
        if (kind === 'weapon' && owned && id === 'scattergun' && owned.level >= 3) def = Object.assign({}, def, {rate:weaponAttackInterval(owned), reloadMs:1000});
        var registry = rt.descriptionRegistry || {}, structured = def.description || registry[kind] && registry[kind][id] || registry[buckets[kind]] && registry[buckets[kind]][id];
        var summary = structured ? localized(structured.summary, lang) : translate(def.desc || def.mechanic || '', lang);
        var rules = structured && Array.isArray(structured.rules) ? structured.rules.map(function (rule) { return tokenRule(rule, def, context, lang); }) : [];
        var result = { kind: kind, id: id, locale: lang, definition: def, name: translate(def.name || id, lang), summary: summary, rules: rules, stats: statsFor(kind, def, context, lang), comparison: null };
        if (structured && structured.rules) {
            var describedPaths = new Set();
            structured.rules.forEach(function (rule) { Object.keys(rule.fields || {}).forEach(function (key) { var field = rule.fields[key]; if (field && field.path) describedPaths.add(field.path); }); });
            result.stats = result.stats.filter(function (row) { return !describedPaths.has(row.path); });
        }
        if (kind === 'weapon' && owned && Number(owned.damage) > 0 && owned.category !== 'SUMMON') {
            var next = Object.assign({}, owned, { level: Math.max(1, Number(owned.level) || 1) + 1 });
            result.comparison = { current: Number(owned.damage) * context.scale * context.damageMultiplier, next: Number(owned.damage) * levelScale(next) * context.damageMultiplier, level: next.level };
        }
        result.text = [result.summary].concat(result.rules.map(function (rule) { return [rule.condition, rule.text].filter(Boolean).join(' '); })).filter(Boolean).join('\n');
        return result;
    }
    function element(tag, className, text) { var node = doc.createElement(tag); if (className) node.className = className; if (text !== undefined) node.textContent = text; return node; }
    function positionBox(rect, width, height, viewport) {
        var margin = 10, left = Math.max(margin, Math.min(viewport.width - width - margin, rect.left));
        var top = rect.bottom + 8;
        if (top + height > viewport.height - margin) top = rect.top - height - 8;
        return { left: left, top: Math.max(margin, Math.min(viewport.height - height - margin, top)) };
    }
    function closePopover() {
        if (popupAnchor) popupAnchor.setAttribute('aria-expanded', 'false');
        popupAnchor = null;
        if (popover) popover.hidden = true;
    }
    function openPopover(anchor, keyword, ruleText, help) {
        var term = terms[keyword] || {}, lang = locale();
        if (!popover) {
            popover = element('aside', 'dk-keyword-popover'); popover.id = 'dk-keyword-popover'; popover.hidden = true;
            popover.setAttribute('role', 'tooltip'); popover.setAttribute('data-i18n-ignore', ''); doc.body.appendChild(popover);
        }
        if (popupAnchor && popupAnchor !== anchor) popupAnchor.setAttribute('aria-expanded', 'false');
        popupAnchor = anchor; popover.textContent = '';
        popover.appendChild(element('strong', 'dk-keyword-title', (['slow', 'freeze', 'burn', 'poison', 'shock', 'rift', 'curse', 'stun'].indexOf(keyword) >= 0 ? localized(term.title, 'en') : localized(term.title, lang)) || anchor.textContent));
        if (ruleText) popover.appendChild(element('p', 'dk-keyword-rule', ruleText));
        var explanatory = help || localized(term.help, lang);
        if (explanatory) popover.appendChild(element('p', 'dk-keyword-help', explanatory));
        popover.hidden = false; anchor.setAttribute('aria-expanded', 'true');
        var view = { width: doc.documentElement.clientWidth || innerWidth, height: typeof visualViewport !== 'undefined' && visualViewport ? visualViewport.height : doc.documentElement.clientHeight || innerHeight };
        var bounds = popover.getBoundingClientRect(), position = positionBox(anchor.getBoundingClientRect(), Math.min(bounds.width || 300, view.width - 20), bounds.height || 160, view);
        popover.style.left = position.left + 'px'; popover.style.top = position.top + 'px';
    }
    function keywordNode(text, keyword, rule, help, tone) {
        var node = element('span', 'dk-keyword dk-tone-' + (tone || (terms[keyword] || {}).tone || 'body'), text);
        node.setAttribute('role', 'button'); node.tabIndex = 0; node.dataset.keyword = keyword;
        node.setAttribute('aria-controls', 'dk-keyword-popover'); node.setAttribute('aria-expanded', 'false');
        node.addEventListener('pointerenter', function (event) { if (event.pointerType !== 'touch') openPopover(node, keyword, rule, help); });
        node.addEventListener('pointerleave', function () { if (doc.activeElement !== node) closePopover(); });
        node.addEventListener('pointerdown', function () { node.dataset.pointerFocus = 'true'; });
        node.addEventListener('focus', function () { if (!node.dataset.pointerFocus) openPopover(node, keyword, rule, help); });
        node.addEventListener('blur', closePopover);
        node.addEventListener('click', function (event) { delete node.dataset.pointerFocus; event.preventDefault(); event.stopPropagation(); if (popupAnchor === node) closePopover(); else openPopover(node, keyword, rule, help); });
        node.addEventListener('keydown', function (event) {
            if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); event.stopPropagation(); if (popupAnchor === node) closePopover(); else openPopover(node, keyword, rule, help); }
            if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); closePopover(); }
        });
        return node;
    }
    function keywordContext(keyword, model, fallback) {
        if (!model || !terms[keyword]) return fallback;
        var words = (terms[keyword].en || []).concat(terms[keyword].th || []), lines = model.rules.filter(function (line) {
            return words.some(function (word) { return line.text.toLowerCase().indexOf(word.toLowerCase()) >= 0; });
        }).map(function (line) { return line.text; });
        return lines.length ? Array.from(new Set(lines)).join('\n') : fallback;
    }
    function appendProse(parent, text, rule, tone, lang, model) {
        var candidates = [];
        Object.keys(terms).forEach(function (key) { (terms[key][lang] || []).forEach(function (word) { candidates.push({ key: key, word: word }); }); });
        candidates.sort(function (a, b) { return b.word.length - a.word.length; });
        var pattern = candidates.map(function (entry) { return entry.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|');
        if (!pattern) { parent.appendChild(element('span', 'dk-tone-' + tone, text)); return; }
        var regex = new RegExp(pattern, 'gi'), previous = 0, match;
        while ((match = regex.exec(text))) {
            if (lang === 'en' && (/[A-Za-z]/.test(text[match.index - 1] || '') || /[A-Za-z]/.test(text[match.index + match[0].length] || ''))) continue;
            if (match.index > previous) parent.appendChild(element('span', 'dk-tone-' + tone, text.slice(previous, match.index)));
            var entry = candidates.find(function (candidate) { return candidate.word.toLowerCase() === match[0].toLowerCase(); });
            if (entry.key === 'trigger') {
                parent.appendChild(element('span', 'dk-tone-' + (tone === 'penalty' ? 'penalty' : 'condition'), match[0])); previous = match.index + match[0].length; continue;
            }
            if (entry.key === 'pierce' && /\b(?:not|never|cannot|can't|no)\s+$/i.test(text.slice(0, match.index))) {
                parent.appendChild(element('span', 'dk-tone-' + tone, match[0])); previous = match.index + match[0].length; continue;
            }
            var tokenTone = tone === 'penalty' ? 'penalty' : (terms[entry.key] || {}).tone || tone;
            parent.appendChild(keywordNode(match[0], entry.key, keywordContext(entry.key, model, rule), '', tokenTone)); previous = match.index + match[0].length;
        }
        if (previous < text.length) parent.appendChild(element('span', 'dk-tone-' + tone, text.slice(previous)));
    }
    function render(kind, id, settings) {
        settings = settings || {}; var model = describe(kind, id, settings), root = element('div', 'dk-description');
        if (!settings.evolutions && model.kind==='weapon' && model.definition.evolutions && model.definition.evolutions.brief && model.rules.length) {
            var brief=model.definition.evolutions.brief[model.locale]||model.definition.evolutions.brief.en;model.rules[0]={condition:'',segments:[{text:brief,tone:'body'}],text:brief};
        }
        root.setAttribute('data-i18n-ignore', ''); root.dataset.descriptionFor = model.kind + ':' + id; root.lang = model.locale;
        if (model.summary) { var summary = element('p', 'dk-description-summary'); appendProse(summary, model.summary, model.summary, 'body', model.locale, model); root.appendChild(summary); }
        if (model.rules.length) {
            var list = element('ul', 'dk-description-rules');
            model.rules.forEach(function (rule) {
                var line = element('li', 'dk-description-rule');
                if (rule.condition) line.appendChild(element('span', 'dk-tone-condition dk-rule-trigger', rule.condition + ' '));
                rule.segments.forEach(function (part) { if (part.keyword) line.appendChild(keywordNode(part.text, part.keyword, keywordContext(part.keyword, model, rule.text), part.help, part.tone)); else appendProse(line, part.text, rule.text, part.tone, model.locale, model); });
                list.appendChild(line);
            }); root.appendChild(list);
        }
        if (settings.stats !== false && model.stats.length) {
            if (model.kind === 'item' && model.definition.stackable) root.appendChild(element('p', 'dk-tone-condition dk-description-note', l('perCopy', model.locale)));
            var stats = element('dl', 'dk-description-stats');
            model.stats.forEach(function (row) { var wrap = element('div', 'dk-description-stat'); wrap.appendChild(element('dt', '', row.label)); wrap.appendChild(element('dd', 'dk-tone-' + row.tone, row.value)); stats.appendChild(wrap); }); root.appendChild(stats);
        }
        if (settings.compare && model.comparison) {
            var compare = element('div', 'dk-description-comparison');
            compare.appendChild(element('p', '', l('current', model.locale) + ': ' + number(model.comparison.current)));
            compare.appendChild(element('p', 'dk-tone-damage', l('next', model.locale) + ': ' + number(model.comparison.current) + ' → ' + number(model.comparison.next)));
            compare.appendChild(element('small', 'dk-description-note', l('compare', model.locale))); root.appendChild(compare);
        }
        if (settings.evolutions === true && model.kind === 'weapon' && rt.weaponMasteryUI && model.definition.evolutions)
            root.appendChild(rt.weaponMasteryUI.summary(id, model.locale, settings.weapon || (getOwner() && getOwner().getWeapon ? getOwner().getWeapon(id) : null), settings.actions!==false));
        return root;
    }
    function mobile() { return !!mobileQuery.matches; }
    function ensurePane() {
        if (pane) return pane;
        var overlay = element('div', 'dk-detail-overlay'); overlay.id = 'dk-detail-overlay'; overlay.hidden = true; overlay.setAttribute('data-i18n-ignore', '');
        var backdrop = element('button', 'dk-detail-backdrop'); backdrop.type = 'button'; backdrop.tabIndex = -1; backdrop.setAttribute('aria-label', l('close')); backdrop.addEventListener('click', closeDetail);
        var panel = element('aside', 'dk-detail-panel'); panel.id = 'dk-equipment-detail'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-labelledby', 'dk-detail-title'); panel.tabIndex = -1;
        var header = element('header', 'dk-detail-header'), title = element('h2', 'dk-detail-title'); title.id = 'dk-detail-title';
        var close = element('button', 'dk-detail-close', '×'); close.type = 'button'; close.setAttribute('aria-label', l('close')); close.addEventListener('click', closeDetail);
        header.appendChild(title); header.appendChild(close); panel.appendChild(header);
        var scroll = element('div', 'dk-detail-scroll'), art = element('div', 'dk-detail-art'), content = element('div', 'dk-detail-content');
        scroll.appendChild(art); scroll.appendChild(content); panel.appendChild(scroll);
        var actions = element('footer', 'dk-detail-actions'); panel.appendChild(actions); overlay.appendChild(backdrop); overlay.appendChild(panel); doc.body.appendChild(overlay);
        pane = { overlay: overlay, panel: panel, title: title, close: close, art: art, content: content, actions: actions, backdrop: backdrop };
        return pane;
    }
    function screenOf(node) { return node && node.closest ? node.closest('#wiki-screen,#inventory-screen,#shop-room-ui,#trial-screen,#sandbox-screen') : null; }
    function sourceVisible() { return !selected || !selected.screen || selected.screen.isConnected && !selected.screen.hidden && selected.screen.style.display !== 'none'; }
    function identity(card) {
        if (!card) return null;
        var canvas = card.querySelector('canvas[data-kind][data-id],canvas[data-content-kind][data-content-id]');
        var kind = normalize(card.dataset.contentKind || card.dataset.group || canvas && (canvas.dataset.contentKind || canvas.dataset.kind));
        var id = card.dataset.contentId || card.dataset.id || canvas && (canvas.dataset.contentId || canvas.dataset.id);
        if (card.closest('#wiki-grid') && typeof wikiTab !== 'undefined' && normalize(wikiTab) !== kind) {
            var guideKind = normalize(wikiTab), registry = rt.content[buckets[guideKind]], heading = card.querySelector('.shop-card-title strong');
            if (registry && !Array.isArray(registry) && heading) {
                var guideId = Object.keys(registry).find(function (key) { return heading.textContent === registry[key].name || heading.textContent === translate(registry[key].name); });
                if (guideId) { kind = guideKind; id = guideId; }
            }
        }
        return kind && id && definition(kind, id) ? { kind: kind, id: id } : null;
    }
    function findCard(kind, id, screen) {
        var candidates = (screen || doc).querySelectorAll(cardSelector);
        return Array.prototype.find.call(candidates, function (card) { var entry = identity(card); return entry && entry.kind === kind && entry.id === id; });
    }
    function addAction(label, action, disabled) {
        var button = element('button', 'menu-btn dk-detail-action', label); button.type = 'button'; button.disabled = !!disabled;
        button.addEventListener('click', function () {
            if (button.disabled) return; action(); closePopover();
            if (mobile()) closeDetail(); else if (selected) {
                var fresh = findCard(selected.kind, selected.id, selected.screen);
                if (fresh) selected.source = fresh;
                else if (selected.source && !selected.source.isConnected) { closeDetail(); return; }
                updatePane();
            }
        }); pane.actions.appendChild(button);
    }
    function invokeOriginal(node) { if (!node) return; bypass.add(node); try { node.click(); } finally { bypass.delete(node); } }
    function updatePane() {
        if (!selected) return; ensurePane();
        var kind = selected.kind, id = selected.id, owner = getOwner(), def = definition(kind, id) || selected.definition || {}, source = selected.source;
        pane.title.textContent = translate(def.name || id); pane.close.setAttribute('aria-label', l('close')); pane.backdrop.setAttribute('aria-label', l('close'));
        pane.panel.setAttribute('aria-modal', mobile() ? 'true' : 'false'); pane.art.textContent = ''; pane.content.textContent = ''; pane.actions.textContent = '';
        if (artFactory) try { pane.art.appendChild(artFactory(kind, id, def, 100)); } catch (ignored) {}
        if (def.rarity) pane.art.appendChild(element('span', 'dk-detail-rarity', translate(String(def.rarity).toUpperCase())));
        pane.content.appendChild(render(kind, id, { definition: def, compare: true, evolutions:true }));
        if (selected.action) { addAction(localized(selected.action.label, locale()), selected.action.run, selected.action.disabled); return; }
        var shopAction = source && source.querySelector('.shop-buy-card');
        if (shopAction) { addAction(shopAction.textContent, function () { invokeOriginal(shopAction); }, shopAction.disabled); return; }
        if (source && source.classList.contains('trial-card')) {
            addAction(l(source.classList.contains('selected') ? 'unselect' : 'select'), function () { invokeOriginal(source); }); return;
        }
        if (selected.screen && selected.screen.id === 'sandbox-screen') {
            var originalArt = selected.screen.querySelector('#sandbox-v18-detail canvas[data-kind][data-id]');
            if (originalArt && normalize(originalArt.dataset.kind) === kind && originalArt.dataset.id === id) {
                var actions = selected.screen.querySelectorAll('.v18-sandbox-detail-actions button');
                Array.prototype.forEach.call(actions, function (original) { addAction(original.textContent, function () { original.click(); }, original.disabled); });
            }
            return;
        }
        if (source && source.classList.contains('inventory-entry') && kind !== 'item') {
            addAction(l(kind === 'weapon' ? 'equip' : kind === 'active' ? 'skill' : 'equipped'), function () { invokeOriginal(source); }); return;
        }
        if (owner && kind === 'weapon' && owner.getWeapon && owner.getWeapon(id)) {
            var owned = owner.getWeapon(id); addAction(l(owner.weapon === owned ? 'equipped' : 'equip'), function () { owner.equipManual(owned); }, owner.weapon === owned);
        } else if (owner && kind === 'active' && owner.activeSkills && owner.activeSkills[id]) {
            addAction(l(owner.active === id ? 'equipped' : 'skill'), function () { owner.equipActiveSkill(id); }, owner.active === id);
        } else if (kind === 'item' && owner && owner.items && owner.items[id]) pane.actions.appendChild(element('span', 'dk-detail-passive', l('passive')));
    }
    function showDetail(kind, id, settings) {
        settings = settings || {}; closePopover();
        if (selected && selected.source) selected.source.classList.remove('dk-inspected', 'dk-selected');
        selected = { kind: normalize(kind), id: id, source: settings.source || null, screen: settings.screen || screenOf(settings.source), action: settings.action, definition: settings.definition };
        ensurePane(); if (selected.source) selected.source.classList.add('dk-inspected', 'dk-selected');
        updatePane(); pane.overlay.hidden = false; doc.body.classList.add('dk-detail-open');
        if (mobile()) pane.panel.focus({ preventScroll: true });
        return pane.panel;
    }
    function closeDetail() {
        closePopover(); var source = selected && selected.source;
        if (source) source.classList.remove('dk-inspected', 'dk-selected'); selected = null;
        if (pane) pane.overlay.hidden = true; doc.body.classList.remove('dk-detail-open');
        if (source && source.isConnected && mobile()) source.focus({ preventScroll: true });
    }
    function bodyFor(card) {
        var body = card.querySelector('.shop-card-desc'); if (body) return body;
        if (card.classList.contains('trial-card')) return Array.prototype.find.call(card.children, function (child) { return child.tagName === 'SPAN' && !child.classList.contains('trial-card-tag'); });
        if (card.classList.contains('inventory-entry')) {
            var copy = card.querySelector('.inventory-entry-art > span');
            if (copy) {
                Array.prototype.slice.call(copy.childNodes).forEach(function (child) { if (child.nodeType === 3) child.remove(); });
                var existing = copy.querySelector('.dk-inventory-description');
                if (!existing) { existing = element('span', 'dk-inventory-description'); copy.appendChild(existing); }
                copy.classList.add('dk-inventory-rich-copy'); return existing;
            }
        }
        if (card.classList.contains('shop-owned-tile')) {
            card.classList.add('dk-owned-rich');
            if (card.parentElement && card.parentElement.classList.contains('shop-owned-grid')) card.parentElement.classList.add('dk-owned-description-grid');
            var ownedCopy = card.querySelector('.dk-owned-copy');
            if (!ownedCopy) { ownedCopy = element('span', 'dk-owned-copy'); card.appendChild(ownedCopy); }
            return ownedCopy;
        }
        return null;
    }
    function gestureTime() { return typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now(); }
    function ignoredControl(target, card) {
        var control = target && target.closest && target.closest('button,input,select,textarea,a,[contenteditable=true],[role=button]');
        return !!(control && control !== card);
    }
    function cancelHold() {
        if (!holdState) return;
        clearTimeout(holdState.timer);
        if (holdState.fired) suppressedHoldClick = { card: holdState.card, until: gestureTime() + 1400 };
        holdState = null;
    }
    function beginHold(card, binding, event) {
        if (event.isPrimary === false || event.button !== undefined && event.button !== 0 || ignoredControl(event.target, card) || event.target.closest && event.target.closest('.dk-keyword')) return;
        cancelHold();
        if(event.pointerType==='mouse'){event.preventDefault();card.focus({preventScroll:true});}
        var state = { card: card, binding: binding, pointerId: event.pointerId, x: event.clientX, y: event.clientY, fired: false, timer: null };
        state.timer = setTimeout(function () {
            if (holdState !== state || !card.isConnected) return;
            state.fired = true; suppressedHoldClick = { card: card, until: gestureTime() + 2000 };
            showDetail(binding.kind, binding.id, { source: card, definition: binding.definition });
        }, HOLD_MS);
        holdState = state;
    }
    function moveHold(event) {
        if (!holdState || event.pointerId !== holdState.pointerId) return;
        if (Math.hypot(event.clientX - holdState.x, event.clientY - holdState.y) > MOVE_CANCEL_PX) cancelHold();
    }
    function endHold(event) {
        if (!holdState || event.pointerId !== undefined && event.pointerId !== holdState.pointerId) return;
        var fired = holdState.fired; cancelHold();
        if (fired && event.type === 'pointerup') { event.preventDefault(); event.stopImmediatePropagation(); }
    }
    function suppressHoldClick(event) {
        var pending = suppressedHoldClick;
        if (!pending) return;
        if (gestureTime() > pending.until) { suppressedHoldClick = null; return; }
        if (bypass.has(pending.card)) return;
        if (pending.card.contains(event.target) || pane && (event.target === pane.backdrop || event.target === pane.overlay)) {
            event.preventDefault(); event.stopImmediatePropagation(); suppressedHoldClick = null;
        }
    }
    function attach(card, kind, id, settings) {
        settings = settings || {}; kind = normalize(kind);
        if (!card || !definition(kind, id) && !settings.definition) return;
        var binding = bindings.get(card);
        if (!binding) {
            binding = {}; bindings.set(card, binding);
            card.addEventListener('pointerdown', function (event) { beginHold(card, binding, event); }, true);
            card.addEventListener('contextmenu', function (event) {
                if (holdState && holdState.card === card && holdState.fired || suppressedHoldClick && suppressedHoldClick.card === card && gestureTime() <= suppressedHoldClick.until) event.preventDefault();
            });
            if (card.tagName !== 'BUTTON' && !card.hasAttribute('tabindex')) card.tabIndex = 0;
        }
        binding.kind = kind; binding.id = id; binding.definition = settings.definition;
        card.removeAttribute('title');
        card.dataset.descriptionKind = kind; card.dataset.descriptionId = id;
        if (card.closest && card.closest('#wiki-grid')) return;
        var signature = locale() + ':' + kind + ':' + id + ':' + JSON.stringify((settings.definition || definition(kind, id)).description || '') + ':' + (getOwner() && getOwner().getWeapon && getOwner().getWeapon(id) && getOwner().getWeapon(id).level || 0);
        if (card.dataset.descriptionSignature === signature) return;
        card.dataset.descriptionSignature = signature;
        if (kind !== 'weapon' && !card.classList.contains('shop-owned-tile')) {
            var hint = card.querySelector('.dk-inspect-hint');
            if (!hint) { hint = element('span', 'dk-inspect-hint'); hint.setAttribute('data-i18n-ignore', ''); hint.setAttribute('aria-hidden', 'true'); (card.querySelector('.shop-card-title') || card).appendChild(hint); }
            hint.textContent = l('inspect');
        }
        var body = settings.descriptionNode || bodyFor(card);
        if (body) {
            body.classList.remove('dk-card-compact-copy'); body.classList.add('dk-card-full-copy'); body.textContent = '';
            if (card.classList.contains('shop-owned-tile')) body.appendChild(element('strong', 'dk-owned-name', translate((settings.definition || definition(kind, id)).name || id)));
            body.appendChild(render(kind, id, { definition: settings.definition, stats: true, compare: false, actions:false }));
        }
        var meta = card.querySelector('.shop-card-meta') || (card.classList.contains('trial-card') && card.querySelector('small:not(.trial-card-tag)'));
        if (meta) {
            var model = describe(kind, id, { definition: settings.definition });
            var facts = statsFor(kind, model.definition, {}, model.locale);
            if (kind === 'weapon') facts = facts.filter(function (row) { return row.path === 'damage' || /(?:^|\.)magazine$/.test(row.path) || row.path === 'mana' && !model.definition.magazine && !model.definition.firearm; }).slice(0, 2);
            if (kind === 'item') facts = [{ label: l('passive'), value: '', tone: 'resource' }];
            meta.classList.add('dk-card-metadata'); meta.setAttribute('data-i18n-ignore', ''); meta.textContent = '';
            facts.forEach(function (row, index) {
                if (index) meta.appendChild(doc.createTextNode(' · '));
                meta.appendChild(element('span', 'dk-tone-' + row.tone, row.label + (row.value ? ': ' + row.value : '')));
            }); meta.hidden = !!body || !facts.length;
        }
    }
    function hydrateLegacyDetail(detail) {
        if (!detail) return;
        if (detail.id === 'wiki-detail' && (typeof wikiSelected === 'undefined' || !wikiSelected)) return;
        var canvas = detail.querySelector('canvas[data-kind][data-id]');
        if (!canvas) return;
        var kind = normalize(canvas.dataset.kind), id = canvas.dataset.id, def = definition(kind, id);
        if (detail.id === 'wiki-detail' && typeof wikiTab !== 'undefined' && typeof wikiSelected !== 'undefined' && definition(normalize(wikiTab), wikiSelected)) {
            kind = normalize(wikiTab); id = wikiSelected; def = definition(kind, id);
        }
        if (!def) return;
        var copy = detail.querySelector('.dk-legacy-description'), old = Array.prototype.find.call(detail.children, function (node) { return node.tagName === 'P' && !node.classList.contains('reference-note'); });
        if (!copy) { copy = element('div', 'dk-legacy-description'); if (old) old.replaceWith(copy); else detail.appendChild(copy); }
        var signature = locale() + ':' + kind + ':' + id + ':' + JSON.stringify(def.description || def.desc || def.mechanic || '');
        if (copy.dataset.descriptionSignature === signature) return;
        copy.dataset.descriptionSignature = signature; copy.textContent = ''; copy.appendChild(render(kind, id, { definition: def, compare: true }));
    }
    function hydrate(root) {
        root = root || doc;
        var cards = Array.prototype.slice.call(root.querySelectorAll(cardSelector));
        if (root.matches && root.matches(cardSelector)) cards.unshift(root);
        cards.forEach(function (card) { var entry = identity(card); if (entry) attach(card, entry.kind, entry.id); });
        ['wiki-detail', 'sandbox-v18-detail'].forEach(function (id) { var detail=doc.getElementById(id);if(detail&&(root===doc||root===detail||root.contains(detail)||detail.contains(root)))hydrateLegacyDetail(detail); });
        if (selected && !sourceVisible()) closeDetail();
    }
    function refresh(root) {
        root=root&&root.nodeType?root:doc;
        var covered=false;pendingRoots.forEach(function(other){if(other===root||other===doc||other.contains(root))covered=true;else if(root===doc||root.contains(other))pendingRoots.delete(other);});if(!covered)pendingRoots.add(root);
        if (scheduled) return; scheduled = true;
        Promise.resolve().then(function () {
            scheduled = false;var roots=Array.from(pendingRoots);pendingRoots.clear();roots.forEach(function(node){if(node===doc||node.isConnected)hydrate(node);});
            if (selected && selected.source && !selected.source.isConnected) {
                var fresh = findCard(selected.kind, selected.id, selected.screen);
                if (!fresh) { closeDetail(); return; }
                selected.source = fresh; fresh.classList.add('dk-inspected', 'dk-selected');
            }
            if (selected && sourceVisible() && roots.some(function(node){return node===doc||node===selected.screen||node.contains(selected.source);})) updatePane();
        });
    }
    function trapFocus(event) {
        if (!holdState && (event.key === 'Enter' || event.key === ' ')) suppressedHoldClick = null;
        if (event.key === 'ContextMenu' || event.shiftKey && event.key === 'F10') {
            var card = event.target && event.target.closest && event.target.closest(cardSelector), binding = card && bindings.get(card);
            if (binding && !ignoredControl(event.target, card)) { event.preventDefault(); event.stopImmediatePropagation(); cancelHold(); showDetail(binding.kind, binding.id, { source: card, definition: binding.definition }); return; }
        }
        var keyword = event.target && event.target.closest && event.target.closest('.dk-keyword');
        if (keyword && (event.key === 'Enter' || event.key === ' ')) {
            event.preventDefault(); event.stopImmediatePropagation(); keyword.click(); return;
        }
        if (event.key === 'Escape' && popupAnchor) { event.preventDefault(); event.stopImmediatePropagation(); closePopover(); return; }
        if (!selected || !pane || pane.overlay.hidden) return;
        if (event.key === 'Escape') { event.preventDefault(); event.stopImmediatePropagation(); closeDetail(); return; }
        var control = event.target && event.target.closest && event.target.closest('button,a[href]');
        if (control && pane.panel.contains(control) && (event.key === 'Enter' || event.key === ' ')) {
            event.preventDefault(); event.stopImmediatePropagation(); if (!control.disabled) control.click(); return;
        }
        // Legacy guide/trial capture handlers consume keys. Let native Tab still work in this pane.
        if (event.key === 'Tab' && pane.panel.contains(event.target)) event.stopImmediatePropagation();
        if (!mobile() || event.key !== 'Tab') return;
        var targets = Array.prototype.filter.call(pane.panel.querySelectorAll('button:not(:disabled),[tabindex="0"],a[href]'), function (node) { return !node.hidden; });
        if (!targets.length) { event.preventDefault(); pane.panel.focus(); return; }
        var first = targets[0], last = targets[targets.length - 1];
        if (event.shiftKey && (doc.activeElement === first || doc.activeElement === pane.panel)) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && (doc.activeElement === last || doc.activeElement === pane.panel)) { event.preventDefault(); first.focus(); }
    }
    function selftest() {
        var checks = {}, fixture = { damage: 4.5, movement: { firing: .4 }, description: { summary: { en: 'A steady machine gun.', th: 'ปืนกลที่ยิงได้มั่นคง' }, rules: [{ en: 'Deals {damage} damage. While firing, movement is reduced by {slow}%.', th: 'สร้างความเสียหาย {damage} ขณะยิงจะเคลื่อนที่ช้าลง {slow}%', fields: { damage: { path: 'damage', format: 'number', tone: 'damage' }, slow: { path: 'movement.firing', format: 'percentReduction', tone: 'penalty' } } }] } };
        var en = describe('weapon', 'fixture', { definition: fixture, locale: 'en', player: null }), th = describe('weapon', 'fixture', { definition: fixture, locale: 'th', player: null });
        checks.dataDerivedDamageAndSlow = en.text.indexOf('4.5 damage') >= 0 && en.text.indexOf('60%') >= 0;
        checks.authoredThaiSentence = th.text.indexOf('สร้างความเสียหาย 4.5') >= 0 && th.text.indexOf('ช้าลง 60%') >= 0;
        checks.semanticPenaltyTone = en.rules[0].segments.some(function (part) { return part.text === '60' && part.tone === 'penalty'; });
        var owner = { getWeapon: function () { return { damage: 4.5, level: 2, category: 'GUN' }; }, damageMultiplier: function () { return 1.25; } };
        var upgraded = describe('weapon', 'fixture', { definition: fixture, player: owner });
        checks.weaponUpgradeUsesNativeScaling = Math.abs(upgraded.comparison.current - 6.6375) < 1e-8 && Math.abs(upgraded.comparison.next - 7.65) < 1e-8;
        checks.missingValuesAreExplicit = format(undefined, 'number', 'en') === '—';
        checks.noDPSOrCriticalProjection = !Object.prototype.hasOwnProperty.call(upgraded, 'dps') && upgraded.comparison.current < 4.5 * 3;
        var box = positionBox({ left: 385, top: 710, bottom: 735 }, 300, 180, { width: 390, height: 844 });
        checks.popoverFitsMobileViewport = box.left >= 10 && box.left + 300 <= 380 && box.top >= 10 && box.top + 180 <= 834;
        return { pass: Object.keys(checks).every(function (key) { return checks[key]; }), checks: checks };
    }
    async function domTest() {
        var checks = {}, fixture = { damage: 4.5, description: { summary: { en: '<img src=x onerror=void(1)>', th: '<img src=x>' }, rules: [{ en: 'Deals {damage} damage and slows enemies.', th: 'สร้างความเสียหาย {damage} และลดความเร็วศัตรู', fields: { damage: { path: 'damage', format: 'number', tone: 'damage' } } }] } };
        fixture.description.rules.push({ en: 'When hit, restore {mana} mana.', th: 'เมื่อถูกโจมตี ฟื้นมานา {mana}', fields: { mana: { value: 5, format: 'number', tone: 'resource' } } });
        fixture.description.rules.push({ en: 'Cooldown: {cooldown} seconds.', th: 'คูลดาวน์ {cooldown} วินาที', fields: { cooldown: { value: 3, format: 'number', tone: 'condition' } } });
        var node = render('weapon', 'fixture', { definition: fixture, locale: 'en', player: null });
        checks.rendererCreatesSemanticDOM = !!node.querySelector('.dk-tone-damage') && !!node.querySelector('.dk-description-rules');
        checks.everyRuleIsVisibleInline = node.querySelectorAll('.dk-description-rule').length === fixture.description.rules.length && !node.classList.contains('dk-description-compact');
        checks.noHTMLExecution = !node.querySelector('img') && node.textContent.indexOf('<img') >= 0;
        checks.keywordsAreKeyboardReachable = Array.prototype.every.call(node.querySelectorAll('.dk-keyword'), function (key) { return key.tabIndex === 0 && key.getAttribute('role') === 'button' && !!key.getAttribute('aria-controls'); });
        checks.descriptionBypassesWordReplacement = node.hasAttribute('data-i18n-ignore') && node.lang === 'en';
        var savedSelection = selected, oldFocus = doc.activeElement, testRoot = element('div', 'dk-description-dom-test');
        testRoot.style.cssText = 'position:fixed;left:20px;top:20px;max-width:300px;z-index:200001;background:#101a25';
        testRoot.setAttribute('data-i18n-ignore', ''); testRoot.appendChild(node); doc.body.appendChild(testRoot);
        try {
            var keyword = node.querySelector('.dk-keyword'); keyword.focus({ preventScroll: true });
            checks.focusOpensContextualPopover = !!popover && !popover.hidden && popover.textContent.indexOf('4.5') >= 0;
            var rect = popover.getBoundingClientRect(), viewportWidth = doc.documentElement.clientWidth || innerWidth;
            checks.realPopoverFitsViewport = rect.left >= 0 && rect.right <= viewportWidth + 1;
            keyword.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
            checks.escapeClosesPopover = popover.hidden;
            keyword.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
            checks.keywordEnterSurvivesLegacyCapture = !popover.hidden;
            keyword.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
            keyword.blur(); keyword.dispatchEvent(new Event('pointerdown', { bubbles: true })); keyword.focus({ preventScroll: true }); keyword.click();
            checks.firstTapOpensPopover = !popover.hidden; closePopover();
            closeDetail();
            var originalCalls = 0, card = element('button', 'inventory-entry'); card.type = 'button'; card.textContent = 'Fixture';
            card.addEventListener('click', function () { originalCalls++; }); testRoot.appendChild(card);
            attach(card, 'weapon', 'fixture', { definition: fixture });
            function pointer(type, x, y, target) { (target || card).dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: 41, pointerType: 'mouse', isPrimary: true, button: 0, clientX: x === undefined ? 40 : x, clientY: y === undefined ? 40 : y })); }
            function wait(ms) { return new Promise(function (resolve) { setTimeout(resolve, ms); }); }
            pointer('pointerdown'); pointer('pointerup'); card.click(); await Promise.resolve();
            checks.quickClickPreservesOriginalAction = originalCalls === 1 && !selected;
            pointer('pointerdown'); pointer('pointermove', 51, 40);
            pointer('pointerdown'); pointer('pointerup');
            pointer('pointerdown'); pointer('pointercancel');
            pointer('pointerdown'); pointer('lostpointercapture');
            pointer('pointerdown'); eventHost.dispatchEvent(new Event('scroll'));
            await wait(HOLD_MS + 35);
            checks.movementReleaseCancelCaptureAndScrollClearHold = !selected && !holdState && originalCalls === 1;
            pointer('pointerdown'); await wait(HOLD_MS + 35);
            checks.holdOpensWithoutOriginalAction = selected && selected.id === 'fixture' && originalCalls === 1;
            pointer('pointerup'); card.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1 }));
            checks.holdReleaseNeverEquips = originalCalls === 1;
            var equip = pane.actions.querySelector('.dk-detail-action'); equip.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
            checks.detailActionPreservesOriginalHandler = originalCalls === 2;
            closeDetail(); suppressedHoldClick = null;
            card.dispatchEvent(new KeyboardEvent('keydown', { key: 'F10', shiftKey: true, bubbles: true, cancelable: true }));
            checks.keyboardContextInspectionIsOptional = selected && selected.id === 'fixture' && originalCalls === 2;
            var ownedGrid = element('div', 'shop-owned-grid'), ownedTile = element('div', 'shop-owned-tile'); ownedGrid.appendChild(ownedTile); testRoot.appendChild(ownedGrid);
            attach(ownedTile, 'weapon', 'fixture', { definition: fixture });
            checks.ownedTilesHaveVisibleDescriptions = ownedTile.querySelectorAll('.dk-description-rule').length === fixture.description.rules.length && !!ownedTile.querySelector('.dk-owned-name');
            pane.panel.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
            checks.escapeClosesOnlyDetails = !selected && pane.overlay.hidden;
        } finally {
            cancelHold(); suppressedHoldClick = null; closeDetail(); testRoot.remove();
            if (savedSelection && (!savedSelection.source || savedSelection.source.isConnected)) showDetail(savedSelection.kind, savedSelection.id, savedSelection);
            if (oldFocus && oldFocus.isConnected && oldFocus.focus) oldFocus.focus({ preventScroll: true });
        }
        return { pass: Object.keys(checks).every(function (key) { return checks[key]; }), checks: checks };
    }
    // Install before init(): older guide handlers also listen on window in capture phase.
    var eventHost = doc.defaultView || (typeof window !== 'undefined' ? window : doc);
    eventHost.addEventListener('keydown', trapFocus, true);
    eventHost.addEventListener('click', suppressHoldClick, true);
    eventHost.addEventListener('pointermove', moveHold, true);
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (type) { eventHost.addEventListener(type, endHold, true); });
    eventHost.addEventListener('scroll', cancelHold, true); eventHost.addEventListener('blur', cancelHold, true);
    doc.addEventListener('visibilitychange', cancelHold);
    doc.addEventListener('pointerdown', function (event) { cancelHold(); suppressedHoldClick = null; if (popupAnchor && !popupAnchor.contains(event.target) && (!popover || !popover.contains(event.target))) closePopover(); }, true);
    doc.addEventListener('dk-language-change', function () {
        closePopover(); Array.prototype.forEach.call(doc.querySelectorAll('[data-description-signature]'), function (card) { delete card.dataset.descriptionSignature; }); refresh();
    });
    if (typeof addEventListener === 'function') { addEventListener('resize', function () { cancelHold(); closePopover(); if (selected) updatePane(); }); addEventListener('scroll', closePopover, true); }
    if (typeof MutationObserver !== 'undefined') {
        var observer = new MutationObserver(function (records) {
            if(typeof gameActive!=='undefined'&&gameActive&&!gamePaused&&!inventoryOpen&&!shopMode&&!cacheMode)return;
            records.forEach(function(record){
                if(record.type==='attributes'){if(!record.target.hidden&&record.target.style.display!=='none')refresh(record.target);else if(selected&&!sourceVisible())closeDetail();return;}
                var owned='.dk-description,.dk-detail-overlay,.dk-keyword-popover,.dk-inspect-hint,.dk-card-metadata,.dk-owned-name';
                if(record.target.closest&&record.target.closest(owned))return;
                if(Array.prototype.some.call(record.addedNodes||[],function(node){return node.nodeType===1&&!node.matches(owned)&&!node.closest(owned);}))refresh(record.target.closest(cardSelector)||record.target);
            });
        });
        ['wiki-detail', 'sandbox-v18-detail', 'wiki-grid', 'shop-card-grid', 'inventory-weapons', 'inventory-actives', 'inventory-items', 'inventory-memories', 'trial-weapons', 'trial-items', 'trial-skills', 'trial-enemies', 'trial-weapon-grid', 'trial-item-grid', 'trial-active-grid', 'trial-enemy-grid', 'trial-catalog-grid', 'sandbox-v18-grid', 'shop-owned-items', 'shop-owned-weapons'].forEach(function (id) { var node = doc.getElementById(id); if (node) observer.observe(node, { childList: true, subtree: true }); });
        ['wiki-screen', 'inventory-screen', 'shop-room-ui', 'trial-screen', 'sandbox-screen'].forEach(function (id) { var screen = doc.getElementById(id); if (screen) observer.observe(screen, { attributes: true, attributeFilter: ['style', 'hidden'] }); }); observers.push(observer);
    }
    rt.descriptions = { version: 'next', describe: describe, render: render, attach: attach, hydrate: hydrate, refresh: refresh, showDetail: showDetail, closeDetail: closeDetail, closePopover: closePopover, test: selftest, domTest: domTest, positionPopover: positionBox };
    hydrate(doc);
    return rt.descriptions;
}
