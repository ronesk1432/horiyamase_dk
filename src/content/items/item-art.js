/* content/items/item-art.js — Item shop icon artwork and item rule actions. */
'use strict';

function drawItemShopModel(g, id, def, size) {
        var customItemArt = runtime.content.itemRenderers && runtime.content.itemRenderers[id];
        if (customItemArt && typeof customItemArt.draw === 'function') {
            g.save();
            customItemArt.draw(g, def, size);
            g.restore();
            return;
        }
        var k = size / 64;
        g.save();
        g.scale(k, k);
        g.lineJoin = 'round';
        g.lineCap = 'round';
        g.lineWidth = 2;
        g.strokeStyle = '#111';
        function box(x, y, w, h, fill) {
            g.fillStyle = fill;
            g.fillRect(x, y, w, h);
            g.strokeRect(x, y, w, h);
        }
        function circ(x, y, r, fill) {
            g.fillStyle = fill;
            g.beginPath();
            g.arc(x, y, r, 0, TAU);
            g.fill();
            g.stroke();
        }
        function boot(fill) {
            g.fillStyle = fill;
            g.beginPath();
            g.moveTo(18, 17);
            g.lineTo(36, 18);
            g.lineTo(36, 34);
            g.quadraticCurveTo(46, 38, 50, 45);
            g.lineTo(46, 51);
            g.lineTo(17, 51);
            g.lineTo(14, 44);
            g.lineTo(22, 36);
            g.closePath();
            g.fill();
            g.stroke();
            g.fillStyle = '#e5e5e5';
            g.fillRect(18, 48, 29, 4);
        }
        switch (id) {
            case 'stick':
                g.save();
                g.translate(8, 32);
                g.rotate(-0.42);
                g.lineCap = 'round';
                g.strokeStyle = '#2d1d12';
                g.lineWidth = 11;
                g.beginPath();
                g.moveTo(0, 0);
                g.lineTo(47, 0);
                g.stroke();
                g.strokeStyle = '#9c6b3e';
                g.lineWidth = 7;
                g.beginPath();
                g.moveTo(1, 0);
                g.lineTo(47, 0);
                g.stroke();
                g.strokeStyle = '#c99a64';
                g.lineWidth = 2;
                g.beginPath();
                g.moveTo(7, -2);
                g.lineTo(32, -2);
                g.stroke();
                g.fillStyle = '#5f3b22';
                g.beginPath();
                g.arc(15, 0, 4, 0, TAU);
                g.arc(37, 0, 3, 0, TAU);
                g.fill();
                g.restore();
                break;
            case 'duckToy':
                g.fillStyle = '#f6d34b';
                g.beginPath();
                g.ellipse(29, 39, 17, 11, 0, 0, TAU);
                g.fill();
                g.stroke();
                circ(43, 28, 9, '#f6d34b');
                g.fillStyle = '#e58b26';
                g.beginPath();
                g.moveTo(50, 28);
                g.lineTo(61, 32);
                g.lineTo(50, 35);
                g.closePath();
                g.fill();
                g.stroke();
                circ(46, 25, 1.6, '#101010');
                g.fillStyle = '#dfb832';
                g.beginPath();
                g.ellipse(27, 38, 8, 5, -0.25, 0, TAU);
                g.fill();
                g.stroke();
                g.fillStyle = '#f7e06b';
                g.beginPath();
                g.moveTo(35, 18);
                g.lineTo(39, 10);
                g.lineTo(43, 16);
                g.lineTo(48, 9);
                g.lineTo(50, 20);
                g.closePath();
                g.fill();
                g.stroke();
                break;
            case 'energyDrink':
                box(21, 11, 22, 42, '#c9cfd4');
                g.fillStyle = '#111';
                g.fillRect(23, 14, 18, 3);
                g.fillStyle = '#d94b45';
                g.beginPath();
                g.moveTo(23, 40);
                g.lineTo(40, 19);
                g.lineTo(41, 30);
                g.lineTo(25, 50);
                g.closePath();
                g.fill();
                g.stroke();
                g.strokeStyle = '#777';
                g.beginPath();
                g.ellipse(32, 11, 11, 3, 0, 0, TAU);
                g.stroke();
                break;
            case 'goofyGlasses':
                g.strokeStyle = '#222';
                g.lineWidth = 5;
                g.beginPath();
                g.arc(20, 31, 11, 0, TAU);
                g.arc(44, 31, 11, 0, TAU);
                g.moveTo(31, 31);
                g.lineTo(33, 31);
                g.moveTo(9, 28);
                g.lineTo(3, 23);
                g.moveTo(55, 28);
                g.lineTo(61, 23);
                g.stroke();
                g.strokeStyle = '#73d6ff';
                g.lineWidth = 2;
                g.beginPath();
                g.arc(20, 31, 8, 0, TAU);
                g.arc(44, 31, 8, 0, TAU);
                g.stroke();
                break;
            case 'bandageBox':
                box(12, 17, 40, 31, '#d9d7cf');
                g.fillStyle = '#b63f38';
                g.fillRect(27, 21, 10, 23);
                g.fillRect(20, 28, 24, 9);
                break;
            case 'wrench':
                g.save();
                g.translate(31, 33);
                g.rotate(-0.65);
                g.fillStyle = '#aeb5bb';
                g.fillRect(-4, -20, 8, 39);
                g.beginPath();
                g.arc(0, 19, 7, 0, TAU);
                g.fill();
                g.stroke();
                g.beginPath();
                g.moveTo(-8, -19);
                g.lineTo(-4, -30);
                g.lineTo(3, -24);
                g.lineTo(10, -30);
                g.lineTo(7, -18);
                g.lineTo(2, -14);
                g.lineTo(-3, -14);
                g.closePath();
                g.fill();
                g.stroke();
                g.restore();
                break;
            case 'stickerPack':
                box(13, 13, 38, 40, '#f0e6c4');
                g.fillStyle = '#d95667';
                shopStarPath(g, 25, 29, 9, 4, 5);
                g.fill();
                g.stroke();
                g.fillStyle = '#5ab0e6';
                g.beginPath();
                g.arc(40, 38, 7, 0, TAU);
                g.fill();
                g.stroke();
                break;
            case 'spareBattery':
                box(18, 11, 28, 42, '#30343a');
                g.fillStyle = '#b9bec3';
                g.fillRect(26, 7, 12, 5);
                g.fillStyle = '#63d77b';
                g.fillRect(22, 35, 20, 13);
                g.fillStyle = '#d9f3df';
                g.fillRect(29, 20, 6, 13);
                g.fillRect(25, 24, 14, 5);
                break;
            case 'redSneakers':
                boot('#d34b47');
                g.fillStyle = '#f2f2f2';
                g.fillRect(22, 26, 12, 3);
                g.fillRect(23, 32, 13, 3);
                break;
            case 'vitality':
                box(15, 15, 34, 34, '#e3e0d4');
                g.fillStyle = '#c4423b';
                g.fillRect(28, 20, 8, 24);
                g.fillRect(20, 28, 24, 8);
                break;
            case 'muscle':
                g.strokeStyle = '#9ba2a8';
                g.lineWidth = 7;
                g.beginPath();
                g.moveTo(18, 32);
                g.lineTo(46, 32);
                g.stroke();
                box(9, 21, 8, 22, '#4a4e54');
                box(18, 24, 6, 16, '#6a6f75');
                box(40, 24, 6, 16, '#6a6f75');
                box(47, 21, 8, 22, '#4a4e54');
                break;
            case 'reflex':
                g.fillStyle = '#6d4a32';
                g.beginPath();
                g.moveTo(15, 45);
                g.lineTo(18, 20);
                g.quadraticCurveTo(21, 14, 25, 20);
                g.lineTo(27, 12);
                g.quadraticCurveTo(31, 9, 33, 15);
                g.lineTo(34, 22);
                g.lineTo(38, 13);
                g.quadraticCurveTo(42, 12, 43, 18);
                g.lineTo(43, 28);
                g.lineTo(48, 20);
                g.quadraticCurveTo(53, 21, 50, 31);
                g.lineTo(43, 47);
                g.closePath();
                g.fill();
                g.stroke();
                break;
            case 'boots':
                boot('#6e4c2f');
                break;
            case 'focus':
                g.strokeStyle = '#a6e2ff';
                g.lineWidth = 5;
                g.beginPath();
                g.arc(28, 28, 13, 0, TAU);
                g.stroke();
                g.strokeStyle = '#8a6a42';
                g.lineWidth = 5;
                g.beginPath();
                g.moveTo(37, 38);
                g.lineTo(51, 52);
                g.stroke();
                g.fillStyle = 'rgba(180,230,255,.28)';
                g.beginPath();
                g.arc(28, 28, 9, 0, TAU);
                g.fill();
                break;
            case 'armor':
                g.fillStyle = '#9ea7ae';
                g.beginPath();
                g.moveTo(32, 10);
                g.lineTo(49, 17);
                g.lineTo(45, 43);
                g.lineTo(32, 54);
                g.lineTo(19, 43);
                g.lineTo(15, 17);
                g.closePath();
                g.fill();
                g.stroke();
                g.strokeStyle = '#d8e0e5';
                g.beginPath();
                g.moveTo(32, 14);
                g.lineTo(32, 47);
                g.stroke();
                break;
            case 'luck':
                box(15, 15, 34, 34, '#d9bd55');
                g.fillStyle = '#241d0d';
                for (var q = 0; q < 5; q++) {
                    var dx = [23, 41, 32, 23, 41][q],
                        dy = [23, 23, 32, 41, 41][q];
                    g.beginPath();
                    g.arc(dx, dy, 3, 0, TAU);
                    g.fill();
                }
                break;
            case 'magnet':
                g.strokeStyle = '#c94545';
                g.lineWidth = 10;
                g.beginPath();
                g.arc(32, 32, 17, 0.15 * Math.PI, 0.85 * Math.PI, true);
                g.stroke();
                g.strokeStyle = '#cfd4d8';
                g.lineWidth = 10;
                g.beginPath();
                g.moveTo(15, 37);
                g.lineTo(12, 45);
                g.moveTo(49, 37);
                g.lineTo(52, 45);
                g.stroke();
                break;
            case 'manaWell':
                g.fillStyle = '#4779aa';
                g.beginPath();
                g.moveTo(23, 15);
                g.lineTo(41, 15);
                g.lineTo(44, 47);
                g.quadraticCurveTo(32, 55, 20, 47);
                g.closePath();
                g.fill();
                g.stroke();
                g.fillStyle = '#6fd7ff';
                g.beginPath();
                g.ellipse(32, 39, 9, 11, 0, 0, TAU);
                g.fill();
                break;
            case 'channeling':
                g.strokeStyle = '#b9c5cf';
                g.lineWidth = 4;
                g.beginPath();
                g.moveTo(32, 51);
                g.lineTo(32, 20);
                g.moveTo(22, 51);
                g.lineTo(42, 51);
                g.stroke();
                circ(32, 17, 5, '#6ed8ff');
                g.strokeStyle = '#6ed8ff';
                g.lineWidth = 2;
                for (var cr = 0; cr < 3; cr++) {
                    g.beginPath();
                    g.arc(32, 17, 10 + cr * 6, -2.5, -0.65);
                    g.stroke();
                }
                break;
            case 'vampirism':
                g.fillStyle = '#f0eadf';
                g.beginPath();
                g.moveTo(20, 15);
                g.quadraticCurveTo(28, 22, 31, 50);
                g.quadraticCurveTo(20, 43, 15, 28);
                g.closePath();
                g.fill();
                g.stroke();
                g.fillStyle = '#c43f4c';
                g.beginPath();
                g.moveTo(42, 12);
                g.quadraticCurveTo(49, 25, 46, 45);
                g.quadraticCurveTo(39, 36, 36, 20);
                g.closePath();
                g.fill();
                g.stroke();
                break;
            case 'evasion':
                boot('#24262a');
                g.fillStyle = 'rgba(95,75,135,.55)';
                for (var ev = 0; ev < 3; ev++) {
                    g.beginPath();
                    g.ellipse(14 - ev * 5, 44 - ev * 5, 8 - ev, 4, 0, 0, TAU);
                    g.fill();
                }
                break;
            case 'dashCapacitor':
                box(17, 13, 30, 39, '#2f3940');
                g.fillStyle = '#70d9ff';
                g.beginPath();
                g.moveTo(34, 16);
                g.lineTo(25, 33);
                g.lineTo(34, 31);
                g.lineTo(28, 48);
                g.lineTo(43, 27);
                g.lineTo(34, 29);
                g.closePath();
                g.fill();
                break;
            case 'phoenixSigil':
                circ(32, 32, 21, '#6c3629');
                g.fillStyle = '#ff7b3b';
                g.beginPath();
                g.moveTo(32, 47);
                g.quadraticCurveTo(18, 35, 28, 19);
                g.quadraticCurveTo(31, 12, 32, 10);
                g.quadraticCurveTo(46, 27, 38, 35);
                g.quadraticCurveTo(35, 40, 32, 47);
                g.fill();
                g.stroke();
                break;
            case 'orbitingWard':
                circ(32, 32, 9, '#7cc8ff');
                g.strokeStyle = '#c9edff';
                g.lineWidth = 3;
                g.beginPath();
                g.ellipse(32, 32, 25, 12, 0.35, 0, TAU);
                g.stroke();
                circ(52, 39, 3, '#e9fbff');
                break;
            case 'executioner':
                g.fillStyle = '#aeb4b9';
                g.beginPath();
                g.moveTo(17, 16);
                g.lineTo(39, 12);
                g.lineTo(50, 25);
                g.lineTo(31, 32);
                g.closePath();
                g.fill();
                g.stroke();
                g.fillStyle = '#65432c';
                g.fillRect(28, 28, 6, 27);
                break;
            case 'manaShield':
                g.fillStyle = '#405e91';
                g.beginPath();
                g.moveTo(32, 10);
                g.lineTo(49, 18);
                g.lineTo(45, 42);
                g.lineTo(32, 53);
                g.lineTo(19, 42);
                g.lineTo(15, 18);
                g.closePath();
                g.fill();
                g.stroke();
                circ(32, 31, 7, '#6fd7ff');
                break;
            case 'alchemist':
                g.fillStyle = '#d9e1e6';
                g.beginPath();
                g.moveTo(25, 10);
                g.lineTo(39, 10);
                g.lineTo(38, 23);
                g.lineTo(50, 47);
                g.quadraticCurveTo(32, 57, 14, 47);
                g.lineTo(26, 23);
                g.closePath();
                g.fill();
                g.stroke();
                g.fillStyle = '#7fd65b';
                g.beginPath();
                g.moveTo(18, 43);
                g.quadraticCurveTo(31, 37, 46, 43);
                g.lineTo(50, 47);
                g.quadraticCurveTo(32, 56, 14, 47);
                g.closePath();
                g.fill();
                break;
            case 'scavenger':
                box(17, 15, 30, 38, '#716048');
                g.fillStyle = '#a68d67';
                g.fillRect(20, 10, 24, 10);
                g.strokeRect(20, 10, 24, 10);
                g.fillStyle = '#34302a';
                g.fillRect(24, 29, 16, 12);
                break;
            case 'calmMind':
                g.fillStyle = '#d8d4c5';
                g.beginPath();
                g.roundRect(14, 24, 31, 22, 5);
                g.fill();
                g.stroke();
                g.beginPath();
                g.arc(46, 34, 8, -Math.PI / 2, Math.PI / 2);
                g.stroke();
                g.strokeStyle = '#c7f4ff';
                g.lineWidth = 2;
                for (var st = 0; st < 3; st++) {
                    g.beginPath();
                    g.moveTo(21 + st * 8, 21);
                    g.quadraticCurveTo(17 + st * 8, 15, 22 + st * 8, 9);
                    g.stroke();
                }
                break;
            case 'gunslinger':
                g.fillStyle = '#735236';
                for (var am = 0; am < 5; am++) {
                    g.save();
                    g.translate(17 + am * 8, 34 + (am % 2) * 2);
                    g.rotate(-0.15);
                    g.fillStyle = '#d6a23a';
                    g.fillRect(-3, -12, 6, 20);
                    g.fillStyle = '#555';
                    g.fillRect(-3, -12, 6, 5);
                    g.restore();
                }
                break;
            case 'closeQuarters':
                g.fillStyle = '#a8413d';
                g.beginPath();
                g.moveTo(17, 42);
                g.lineTo(15, 27);
                g.quadraticCurveTo(15, 18, 24, 18);
                g.lineTo(38, 17);
                g.quadraticCurveTo(49, 18, 50, 29);
                g.lineTo(45, 42);
                g.lineTo(34, 50);
                g.closePath();
                g.fill();
                g.stroke();
                break;
            case 'spellEcho':
                circ(27, 32, 13, '#64548a');
                g.strokeStyle = '#d7cfff';
                g.lineWidth = 3;
                for (var er = 0; er < 3; er++) {
                    g.beginPath();
                    g.arc(34, 32, 15 + er * 6, -0.9, 0.9);
                    g.stroke();
                }
                break;
            case 'biomeScholar':
                box(13, 14, 38, 37, '#5e7042');
                g.fillStyle = '#e6e0b8';
                g.fillRect(17, 18, 14, 29);
                g.fillRect(33, 18, 14, 29);
                g.strokeStyle = '#2d3522';
                g.beginPath();
                g.moveTo(32, 18);
                g.lineTo(32, 48);
                g.stroke();
                g.fillStyle = '#79a852';
                g.beginPath();
                g.ellipse(24, 32, 6, 3, -0.6, 0, TAU);
                g.fill();
                break;
            case 'bloodLedger':
                box(14, 12, 36, 40, '#6f252a');
                g.fillStyle = '#c49a3c';
                g.fillRect(42, 12, 4, 40);
                g.fillRect(26, 28, 13, 4);
                break;
            case 'glassOath':
                g.fillStyle = 'rgba(180,225,245,.55)';
                g.beginPath();
                g.moveTo(31, 8);
                g.lineTo(50, 24);
                g.lineTo(42, 53);
                g.lineTo(19, 48);
                g.lineTo(12, 24);
                g.closePath();
                g.fill();
                g.stroke();
                g.strokeStyle = '#f0fbff';
                g.beginPath();
                g.moveTo(31, 10);
                g.lineTo(27, 29);
                g.lineTo(39, 25);
                g.lineTo(32, 49);
                g.moveTo(27, 29);
                g.lineTo(18, 23);
                g.stroke();
                break;
            case 'eliteHunt':
                g.fillStyle = '#d7b24c';
                g.beginPath();
                g.moveTo(21, 13);
                g.lineTo(43, 13);
                g.lineTo(40, 30);
                g.quadraticCurveTo(32, 39, 24, 30);
                g.closePath();
                g.fill();
                g.stroke();
                g.fillRect(29, 31, 6, 11);
                g.fillRect(22, 42, 20, 6);
                g.strokeRect(22, 42, 20, 6);
                break;
            case 'hasteCovenant':
                circ(32, 33, 19, '#d8d8d8');
                g.fillStyle = '#333';
                g.fillRect(29, 7, 6, 8);
                g.strokeRect(29, 7, 6, 8);
                g.strokeStyle = '#b34242';
                g.lineWidth = 3;
                g.beginPath();
                g.moveTo(32, 33);
                g.lineTo(41, 22);
                g.stroke();
                g.beginPath();
                g.moveTo(32, 33);
                g.lineTo(25, 28);
                g.stroke();
                break;
            case 'couponBook':
                box(13, 15, 36, 34, '#efd7a0');
                g.strokeStyle = '#a76554';
                g.setLineDash([2, 3]);
                g.strokeRect(17, 19, 28, 26);
                g.setLineDash([]);
                g.strokeStyle = '#b85248';
                g.lineWidth = 3;
                g.beginPath();
                g.moveTo(23, 39);
                g.lineTo(42, 23);
                g.moveTo(23, 25);
                g.lineTo(25, 25);
                g.moveTo(40, 38);
                g.lineTo(42, 38);
                g.stroke();
                break;
            case 'lunchbox':
                box(12, 21, 40, 31, '#92b8c4');
                g.fillStyle = '#e6a856';
                g.fillRect(12, 39, 40, 7);
                g.strokeStyle = '#e4e9e5';
                g.lineWidth = 4;
                g.beginPath();
                g.arc(32, 20, 10, Math.PI, TAU);
                g.stroke();
                box(27, 32, 10, 9, '#e8e0c7');
                break;
            case 'shoppingCart':
                g.strokeStyle = '#ccd4d8';
                g.lineWidth = 4;
                g.beginPath();
                g.moveTo(7, 17);
                g.lineTo(15, 17);
                g.lineTo(23, 42);
                g.lineTo(48, 42);
                g.lineTo(54, 24);
                g.lineTo(19, 24);
                g.moveTo(25, 30);
                g.lineTo(50, 30);
                g.moveTo(28, 36);
                g.lineTo(48, 36);
                g.stroke();
                circ(27, 49, 4, '#444');
                circ(46, 49, 4, '#444');
                break;
            case 'garlicBread':
                g.fillStyle = '#b88043';
                g.beginPath();
                g.roundRect(12, 22, 40, 27, 11);
                g.fill();
                g.stroke();
                g.fillStyle = '#e7bd6c';
                g.beginPath();
                g.roundRect(15, 24, 34, 21, 9);
                g.fill();
                g.fillStyle = '#e6e7b3';
                for (var gb = 0; gb < 5; gb++) {
                    g.beginPath();
                    g.ellipse(20 + gb * 6, 32 + (gb % 2) * 7, 2, 1, gb, 0, TAU);
                    g.fill();
                }
                break;
            case 'brickSock':
                g.fillStyle = '#eee1ce';
                g.beginPath();
                g.moveTo(20, 12);
                g.lineTo(36, 12);
                g.lineTo(35, 32);
                g.lineTo(48, 38);
                g.lineTo(47, 52);
                g.lineTo(16, 52);
                g.lineTo(14, 42);
                g.lineTo(23, 34);
                g.closePath();
                g.fill();
                g.stroke();
                box(21, 31, 18, 14, '#a45b4c');
                g.strokeStyle = '#e4a890';
                g.beginPath();
                g.moveTo(22, 37);
                g.lineTo(37, 37);
                g.stroke();
                break;
            case 'windupKey':
                circ(32, 37, 11, '#d8ad50');
                g.fillStyle = '#eec863';
                g.beginPath();
                g.ellipse(20, 18, 9, 6, -0.5, 0, TAU);
                g.ellipse(44, 18, 9, 6, 0.5, 0, TAU);
                g.fill();
                g.stroke();
                g.fillRect(29, 20, 6, 18);
                break;
            case 'pocketFan':
                box(18, 26, 28, 25, '#80c7d4');
                circ(32, 31, 13, '#edf1ec');
                g.strokeStyle = '#6ba5b7';
                g.lineWidth = 2;
                g.beginPath();
                g.arc(32, 31, 10, 0, TAU);
                g.stroke();
                g.fillStyle = '#5fa4bd';
                for (var fan = 0; fan < 4; fan++) {
                    g.save();
                    g.translate(32, 31);
                    g.rotate((fan * TAU) / 4);
                    g.beginPath();
                    g.ellipse(0, -6, 3, 6, 0.4, 0, TAU);
                    g.fill();
                    g.restore();
                }
                circ(32, 31, 2, '#475e69');
                break;
            case 'bubbleWrap':
                box(10, 12, 44, 42, '#b9dbea');
                for (var bw = 0; bw < 3; bw++)
                    for (var bx = 0; bx < 4; bx++) {
                        g.fillStyle = '#effaff';
                        g.beginPath();
                        g.arc(17 + bx * 10, 20 + bw * 12, 4, 0, TAU);
                        g.fill();
                        g.strokeStyle = '#88b6c7';
                        g.stroke();
                    }
                break;
            case 'partyHorn':
                g.save();
                g.translate(15, 39);
                g.rotate(-0.23);
                g.fillStyle = '#e69bd6';
                g.beginPath();
                g.moveTo(0, -7);
                g.lineTo(38, -13);
                g.lineTo(38, 13);
                g.lineTo(0, 7);
                g.closePath();
                g.fill();
                g.stroke();
                g.fillStyle = '#fee190';
                g.fillRect(0, -7, 5, 14);
                g.strokeStyle = '#fff1be';
                for (var ph = 0; ph < 3; ph++) {
                    g.beginPath();
                    g.moveTo(12 + ph * 9, -8);
                    g.lineTo(17 + ph * 9, 8);
                    g.stroke();
                }
                g.restore();
                break;
            case 'glitterBomb':
                circ(31, 37, 17, '#9c6bad');
                g.strokeStyle = '#dfbd82';
                g.lineWidth = 3;
                g.beginPath();
                g.moveTo(32, 19);
                g.lineTo(38, 9);
                g.stroke();
                g.fillStyle = '#f9e67a';
                for (var gl = 0; gl < 5; gl++) {
                    shopStarPath(g, 13 + gl * 11, 14 + (gl % 2) * 7, 3, 1.2, 4);
                    g.fill();
                }
                break;
            case 'printerInk':
                box(14, 17, 36, 33, '#a4a8ad');
                box(19, 11, 26, 10, '#454b53');
                box(20, 27, 24, 17, '#28252f');
                g.fillStyle = '#ad82cf';
                g.beginPath();
                g.moveTo(26, 40);
                g.lineTo(38, 40);
                g.lineTo(32, 51);
                g.closePath();
                g.fill();
                break;
            case 'alarmClock':
                circ(32, 34, 18, '#f4d086');
                g.fillStyle = '#fff9e6';
                g.beginPath();
                g.arc(32, 34, 13, 0, TAU);
                g.fill();
                g.strokeStyle = '#8c5745';
                g.lineWidth = 3;
                g.beginPath();
                g.moveTo(32, 34);
                g.lineTo(32, 24);
                g.moveTo(32, 34);
                g.lineTo(41, 38);
                g.stroke();
                circ(16, 13, 7, '#e9a77a');
                circ(48, 13, 7, '#e9a77a');
                break;
            case 'velcroGloves':
                g.fillStyle = '#76ba88';
                for (var vg = 0; vg < 2; vg++) {
                    g.save();
                    g.translate(vg ? 36 : 11, vg ? 24 : 18);
                    g.rotate(vg ? -0.28 : 0.25);
                    g.beginPath();
                    g.roundRect(0, 11, 18, 26, 5);
                    g.fill();
                    g.stroke();
                    for (var finger = 0; finger < 4; finger++) g.fillRect(finger * 5, 0, 4, 16);
                    g.strokeStyle = '#d8f3ca';
                    g.beginPath();
                    g.moveTo(1, 27);
                    g.lineTo(17, 27);
                    g.stroke();
                    g.restore();
                }
                break;
            case 'whoopeeCushion':
                g.fillStyle = '#f28cc0';
                g.beginPath();
                g.ellipse(29, 35, 21, 16, -0.14, 0, TAU);
                g.fill();
                g.stroke();
                g.fillRect(46, 32, 10, 6);
                g.fillStyle = '#c4457d';
                g.beginPath();
                g.arc(27, 35, 7, 0, TAU);
                g.fill();
                g.fillStyle = '#f6e3f0';
                g.beginPath();
                g.arc(25, 32, 2, 0, TAU);
                g.fill();
                break;
            case 'cassettePlayer':
                box(10, 19, 44, 31, '#5a6880');
                box(15, 25, 34, 15, '#e1c8bd');
                circ(23, 32, 5, '#50414b');
                circ(41, 32, 5, '#50414b');
                g.fillStyle = '#d278a4';
                g.fillRect(18, 43, 27, 4);
                g.strokeStyle = '#dfe6ed';
                g.beginPath();
                g.arc(41, 21, 9, Math.PI, TAU);
                g.stroke();
                break;
            case 'pizzaParty':
                g.fillStyle = '#c48852';
                g.beginPath();
                g.moveTo(12, 16);
                g.quadraticCurveTo(32, 12, 52, 16);
                g.lineTo(32, 53);
                g.closePath();
                g.fill();
                g.stroke();
                g.fillStyle = '#e6bb66';
                g.beginPath();
                g.moveTo(14, 20);
                g.lineTo(49, 20);
                g.lineTo(32, 49);
                g.closePath();
                g.fill();
                g.stroke();
                circ(31, 26, 4, '#bb5344');
                circ(25, 35, 4, '#bb5344');
                circ(39, 32, 3, '#bb5344');
                break;
            case 'miniFridge':
                box(19, 9, 27, 47, '#a2dbea');
                g.strokeStyle = '#eafcff';
                g.beginPath();
                g.moveTo(20, 32);
                g.lineTo(45, 32);
                g.stroke();
                g.fillStyle = '#5b91a9';
                g.fillRect(22, 19, 4, 8);
                g.fillRect(22, 36, 4, 8);
                g.fillStyle = '#fff4c0';
                g.fillRect(34, 14, 7, 7);
                break;
            case 'toyRobot':
                box(18, 17, 28, 25, '#82cdd5');
                box(21, 42, 6, 12, '#557c91');
                box(38, 42, 6, 12, '#557c91');
                box(13, 25, 5, 14, '#557c91');
                box(46, 25, 5, 14, '#557c91');
                circ(25, 28, 3, '#fff3a3');
                circ(39, 28, 3, '#fff3a3');
                g.strokeStyle = '#bcefff';
                g.beginPath();
                g.moveTo(32, 17);
                g.lineTo(32, 11);
                g.stroke();
                circ(32, 10, 3, '#f9a6ae');
                break;
            default:
                box(15, 17, 34, 32, rarityColor(def.rarity || 'common'));
                g.fillStyle = '#222';
                g.fillRect(23, 23, 18, 17);
                break;
        }
        g.restore();
    }

DKBoot.add(15, "catalog-seed", function () {
(ITEM_SEED = {});

/* vitality */
ITEM_SEED["vitality"] = Object.assign({}, GAME_DATA.items["vitality"], {
apply: function (p) {
                p.maxHp += GAME_DATA.items.vitality.bonuses.maxHp;
                p.hp = Math.min(p.maxHp, p.hp + GAME_DATA.items.vitality.bonuses.restoreHp);
            }
});

/* muscle */
ITEM_SEED["muscle"] = Object.assign({}, GAME_DATA.items["muscle"], {
apply: function (p) {
                p.stats.damage += GAME_DATA.items.muscle.bonuses.damage;
            }
});

/* reflex */
ITEM_SEED["reflex"] = Object.assign({}, GAME_DATA.items["reflex"], {
apply: function (p) {
                p.stats.attackSpeed += GAME_DATA.items.reflex.bonuses.attackSpeed;
            }
});

/* boots */
ITEM_SEED["boots"] = Object.assign({}, GAME_DATA.items["boots"], {
apply: function (p) {
                p.stats.speed += GAME_DATA.items.boots.bonuses.speed;
            }
});

/* focus */
ITEM_SEED["focus"] = Object.assign({}, GAME_DATA.items["focus"], {
apply: function (p) {
                p.stats.crit += GAME_DATA.items.focus.bonuses.crit;
            }
});

/* armor */
ITEM_SEED["armor"] = Object.assign({}, GAME_DATA.items["armor"], {
apply: function (p) {
                p.stats.armor += GAME_DATA.items.armor.bonuses.armor;
            }
});

/* luck */
ITEM_SEED["luck"] = Object.assign({}, GAME_DATA.items["luck"], {
apply: function (p) {
                p.stats.luck += GAME_DATA.items.luck.bonuses.luck;
            }
});

/* magnet */
ITEM_SEED["magnet"] = Object.assign({}, GAME_DATA.items["magnet"], {
apply: function (p) {
                p.stats.coin += GAME_DATA.items.magnet.bonuses.coin;
            }
});

/* mana-well */
ITEM_SEED["manaWell"] = Object.assign({}, GAME_DATA.items["manaWell"], {
apply: function (p) {
                p.maxMana += GAME_DATA.items.manaWell.bonuses.maxMana;
                p.mana = Math.min(p.maxMana, p.mana + GAME_DATA.items.manaWell.bonuses.restoreMana);
            }
});

/* channeling */
ITEM_SEED["channeling"] = Object.assign({}, GAME_DATA.items["channeling"], {
apply: function (p) {
                p.stats.manaRegen += GAME_DATA.items.channeling.bonuses.manaRegen;
            }
});

/* vampirism */
ITEM_SEED["vampirism"] = Object.assign({}, GAME_DATA.items["vampirism"], {
apply: function (p) {
                p.stats.lifesteal += GAME_DATA.items.vampirism.bonuses.lifesteal;
            }
});

/* evasion */
ITEM_SEED["evasion"] = Object.assign({}, GAME_DATA.items["evasion"], {
apply: function (p) {
                p.stats.dodge += GAME_DATA.items.evasion.bonuses.dodge;
            }
});

/* dash-capacitor */
ITEM_SEED["dashCapacitor"] = Object.assign({}, GAME_DATA.items["dashCapacitor"], {
apply: function (p) {
                p.passives.dashCapacitor = true;
            }
});

/* phoenix-sigil */
ITEM_SEED["phoenixSigil"] = Object.assign({}, GAME_DATA.items["phoenixSigil"], {
apply: function (p) {
                p.passives.phoenixSigil = true;
            }
});

/* orbiting-ward */
ITEM_SEED["orbitingWard"] = Object.assign({}, GAME_DATA.items["orbitingWard"], {
apply: function (p) {
                p.passives.orbitingWard = true;
            }
});

/* executioner */
ITEM_SEED["executioner"] = Object.assign({}, GAME_DATA.items["executioner"], {
apply: function (p) {
                p.passives.executioner = true;
            }
});

/* mana-shield */
ITEM_SEED["manaShield"] = Object.assign({}, GAME_DATA.items["manaShield"], {
apply: function (p) {
                p.passives.manaShield = true;
            }
});

/* alchemist */
ITEM_SEED["alchemist"] = Object.assign({}, GAME_DATA.items["alchemist"], {
apply: function (p) {
                p.passives.alchemist = true;
            }
});

/* scavenger */
ITEM_SEED["scavenger"] = Object.assign({}, GAME_DATA.items["scavenger"], {
apply: function (p) {
                p.passives.scavenger = true;
            }
});

/* calm-mind */
ITEM_SEED["calmMind"] = Object.assign({}, GAME_DATA.items["calmMind"], {
apply: function (p) {
                p.passives.calmMind = true;
                p.maxMana += GAME_DATA.items.calmMind.bonuses.maxMana;
                p.mana = Math.min(p.maxMana, p.mana + GAME_DATA.items.calmMind.bonuses.restoreMana);
            }
});

/* gunslinger */
ITEM_SEED["gunslinger"] = Object.assign({}, GAME_DATA.items["gunslinger"], {
apply: function (p) {
                p.passives.gunslinger = true;
            }
});

/* close-quarters */
ITEM_SEED["closeQuarters"] = Object.assign({}, GAME_DATA.items["closeQuarters"], {
apply: function (p) {
                p.passives.closeQuarters = true;
            }
});

/* spell-echo */
ITEM_SEED["spellEcho"] = Object.assign({}, GAME_DATA.items["spellEcho"], {
apply: function (p) {
                p.passives.spellEcho = true;
            }
});

/* biome-scholar */
ITEM_SEED["biomeScholar"] = Object.assign({}, GAME_DATA.items["biomeScholar"], {
apply: function (p) {
                p.passives.biomeScholar = true;
            }
});

/* blood-ledger */
ITEM_SEED["bloodLedger"] = Object.assign({}, GAME_DATA.items["bloodLedger"], {
apply: function (p) {
                p.pacts.bloodLedger = true;
            }
});

/* glass-oath */
ITEM_SEED["glassOath"] = Object.assign({}, GAME_DATA.items["glassOath"], {
apply: function (p) {
                p.pacts.glassOath = true;
                p.maxHp = Math.max(GAME_DATA.items.glassOath.bonuses.minimumMaxHp, p.maxHp - GAME_DATA.items.glassOath.bonuses.maxHpPenalty);
                p.hp = Math.min(p.hp, p.maxHp);
            }
});

/* elite-hunt */
ITEM_SEED["eliteHunt"] = Object.assign({}, GAME_DATA.items["eliteHunt"], {
apply: function (p) {
                p.pacts.eliteHunt = true;
                p.stats.luck += GAME_DATA.items.eliteHunt.bonuses.luck;
            }
});

/* haste-covenant */
ITEM_SEED["hasteCovenant"] = Object.assign({}, GAME_DATA.items["hasteCovenant"], {
apply: function (p) {
                p.pacts.hasteCovenant = true;
                p.stats.speed += GAME_DATA.items.hasteCovenant.bonuses.speed;
                p.stats.attackSpeed += GAME_DATA.items.hasteCovenant.bonuses.attackSpeed;
            }
});

/* stick */
ITEM_SEED["stick"] = Object.assign({}, GAME_DATA.items["stick"], {
apply: function () {},
onUpdate: function (p, step, state, count) {
                if (!state.instances) state.instances = [];
                while (state.instances.length < count)
                    state.instances.push({
                        cooldown: state.instances.length * 10,
                        anim: 0,
                        animMax: 30,
                        angle: 0,
                        targetId: 0,
                        hit: false,
                    });
                if (state.instances.length > count) state.instances.length = count;
                for (var si = 0; si < state.instances.length; si++) {
                    var inst = state.instances[si];
                    inst.cooldown = Math.max(0, (inst.cooldown || 0) - step);
                    if (inst.anim > 0) {
                        var before = 1 - inst.anim / inst.animMax;
                        inst.anim = Math.max(0, inst.anim - step);
                        var after = 1 - inst.anim / inst.animMax;
                        if (!inst.hit && before < 0.48 && after >= 0.48) {
                            var target = null;
                            for (var ti = 0; ti < enemies.length; ti++) {
                                var candidate = enemies[ti];
                                if (candidate.id === inst.targetId && !candidate.dead) {
                                    target = candidate;
                                    break;
                                }
                            }
                            if (target && withinRadius(target.x, target.y, p.x, p.y, 500)) {
                                inst.angle = Math.atan2(target.y - p.y, target.x - p.x);
                                damageEnemy(target, 5.5 * p.damageMultiplier(), {
                                    direct: true,
                                    knockback: 3,
                                    angle: inst.angle,
                                    sourceId: 'stick',
                                });
                                addParticles(target.x, target.y, '#d7b47a', 5, 2.2);
                                addRing(target.x, target.y, '#c89b5d', 20, 2);
                                if (
                                    synergyActive(p, 'duckSticks') &&
                                    (state.jabs = (state.jabs || 0) + 1) % 3 === 0
                                ) {
                                    explode(
                                        target.x,
                                        target.y,
                                        66,
                                        5 * p.damageMultiplier(),
                                        true,
                                        '#ffe580',
                                        'shock',
                                        false,
                                    );
                                    addFloat('QUACK!', target.x, target.y - 36, '#ffe580');
                                }
                            }
                            inst.hit = true;
                        }
                    } else if (inst.cooldown <= 0) {
                        var nearest = closestEnemy(p.x, p.y, 460);
                        if (nearest) {
                            inst.targetId = nearest.id;
                            inst.angle = Math.atan2(nearest.y - p.y, nearest.x - p.x);
                            inst.anim = inst.animMax;
                            inst.hit = false;
                            inst.cooldown = 60;
                        }
                    }
                }
            },
onDraw: function (p, g, state, count) {
                if (!state.instances) return;
                for (var si = 0; si < state.instances.length; si++) {
                    var inst = state.instances[si],
                        orbit = visualTick * 0.018 + (si * TAU) / Math.max(1, count),
                        baseX = p.x + Math.cos(orbit) * 48,
                        baseY = p.y + Math.sin(orbit) * 34,
                        progress = inst.anim > 0 ? 1 - inst.anim / inst.animMax : 0,
                        thrust = 0;
                    if (inst.anim > 0) {
                        if (progress < 0.32) {
                            var a = progress / 0.32;
                            thrust = -11 * a * a;
                        } else if (progress < 0.48) {
                            var b = (progress - 0.32) / 0.16;
                            thrust = -11 + 43 * (1 - Math.pow(1 - b, 3));
                        } else if (progress < 0.56) thrust = 32;
                        else {
                            var c = (progress - 0.56) / 0.44;
                            c = c * c * (3 - 2 * c);
                            thrust = 32 * (1 - c);
                        }
                    }
                    var ang = inst.angle || p.angle;
                    g.save();
                    g.translate(baseX, baseY);
                    g.rotate(ang);
                    g.translate(thrust, 0);
                    g.lineCap = 'round';
                    g.strokeStyle = '#2d1d12';
                    g.lineWidth = 8;
                    g.beginPath();
                    g.moveTo(-22, 0);
                    g.lineTo(29, 0);
                    g.stroke();
                    g.strokeStyle = '#9c6b3e';
                    g.lineWidth = 5;
                    g.beginPath();
                    g.moveTo(-21, 0);
                    g.lineTo(30, 0);
                    g.stroke();
                    g.strokeStyle = '#c99a64';
                    g.lineWidth = 2;
                    g.beginPath();
                    g.moveTo(-14, -1);
                    g.lineTo(16, -1);
                    g.stroke();
                    g.fillStyle = '#654126';
                    g.beginPath();
                    g.arc(-6, 0, 3, 0, TAU);
                    g.fill();
                    g.restore();
                }
            }
});

/* duck-toy */
ITEM_SEED["duckToy"] = Object.assign({}, GAME_DATA.items["duckToy"], {
apply: function (p) {
                p.stats.dodge += GAME_DATA.items.duckToy.bonuses.dodge;
                p.stats.speed += GAME_DATA.items.duckToy.bonuses.speed;
                p.stats.luck += GAME_DATA.items.duckToy.bonuses.luck;
            },
onUpdate: function (p, step, state) {
                state.cooldown = Math.max(0, (state.cooldown || 0) - step);
                state.sprint = Math.max(0, (state.sprint || 0) - step);
                if (state.sprint > 0) p.itemSpeedMultiplier = Math.max(p.itemSpeedMultiplier, 1.35);
            },
onBeforeHit: function (p, hit, state) {
                if ((state.cooldown || 0) > 0 || !(hit.hpLoss > 0) || p.hp - hit.hpLoss > p.maxHp * 0.35)
                    return;
                hit.hpLoss = 0;
                state.cooldown = 1080;
                state.sprint = 150;
                p.invuln = Math.max(p.invuln, 54);
                var cleared = 0;
                for (var bi = 0; bi < bullets.length; bi++) {
                    var b = bullets[bi];
                    if (!b.dead && !b.friendly && withinRadius(b.x, b.y, p.x, p.y, 260)) {
                        b.dead = true;
                        cleared++;
                    }
                }
                for (var ei = 0; ei < enemies.length; ei++) {
                    var e = enemies[ei];
                    if (e.dead || !withinRadius(e.x, e.y, p.x, p.y, 235)) continue;
                    var a = Math.atan2(e.y - p.y, e.x - p.x),
                        push = 72;
                    e.x += Math.cos(a) * push;
                    e.y += Math.sin(a) * push;
                    e.stun = Math.max(e.stun, 38);
                }
                addFloat('QUACK!', p.x, p.y - 50, '#ffe16b');
                addRing(p.x, p.y, '#ffe16b', 125, 8);
                addRing(p.x, p.y, '#f1c40f', 245, 4);
                addParticles(p.x, p.y, '#ffe16b', 18, 5);
                screenShake = Math.max(screenShake, 4);
                sfx('clear');
                showToast('EMERGENCY QUACK · ' + cleared + ' SHOTS CLEARED', '#ffe16b');
            }
});

/* energy-drink */
ITEM_SEED["energyDrink"] = Object.assign({}, GAME_DATA.items["energyDrink"], {
apply: function (p) {
                p.stats.speed += GAME_DATA.items.energyDrink.bonuses.speed;
                p.stats.attackSpeed += GAME_DATA.items.energyDrink.bonuses.attackSpeed;
            }
});

/* goofy-glasses */
ITEM_SEED["goofyGlasses"] = Object.assign({}, GAME_DATA.items["goofyGlasses"], {
apply: function (p) {
                p.stats.crit += GAME_DATA.items.goofyGlasses.bonuses.crit;
                p.stats.luck += GAME_DATA.items.goofyGlasses.bonuses.luck;
            }
});

/* bandage-box */
ITEM_SEED["bandageBox"] = Object.assign({}, GAME_DATA.items["bandageBox"], {
apply: function (p) {
                p.maxHp += GAME_DATA.items.bandageBox.bonuses.maxHp;
                p.hp = Math.min(p.maxHp, p.hp + GAME_DATA.items.bandageBox.bonuses.restoreHp);
            }
});

/* wrench */
ITEM_SEED["wrench"] = Object.assign({}, GAME_DATA.items["wrench"], {
apply: function (p) {
                p.stats.damage += GAME_DATA.items.wrench.bonuses.damage;
                p.stats.armor += GAME_DATA.items.wrench.bonuses.armor;
            }
});

/* sticker-pack */
ITEM_SEED["stickerPack"] = Object.assign({}, GAME_DATA.items["stickerPack"], {
apply: function (p) {
                p.stats.luck += GAME_DATA.items.stickerPack.bonuses.luck;
                p.stats.speed += GAME_DATA.items.stickerPack.bonuses.speed;
            }
});

/* spare-battery */
ITEM_SEED["spareBattery"] = Object.assign({}, GAME_DATA.items["spareBattery"], {
apply: function (p) {
                p.maxMana += GAME_DATA.items.spareBattery.bonuses.maxMana;
                p.mana = Math.min(p.maxMana, p.mana + GAME_DATA.items.spareBattery.bonuses.restoreMana);
                p.stats.manaRegen += GAME_DATA.items.spareBattery.bonuses.manaRegen;
            }
});

/* red-sneakers */
ITEM_SEED["redSneakers"] = Object.assign({}, GAME_DATA.items["redSneakers"], {
apply: function (p) {
                p.stats.speed += GAME_DATA.items.redSneakers.bonuses.speed;
                p.stats.dodge += GAME_DATA.items.redSneakers.bonuses.dodge;
            }
});

/* catalog */
Object.keys(ITEM_SEED).forEach(function (id) {
        runtime.defineItem(id, ITEM_SEED[id]);
    });

/* catalog-seed-2 */
(CHAOS_ITEMS = {});

/* coupon-book */
CHAOS_ITEMS["couponBook"] = Object.assign({}, GAME_DATA.items["couponBook"], {
apply: function (p, n) {
                if (shopMode && n <= GAME_DATA.items.couponBook.bonuses.discountPurchaseLimit)
                    for (var i = 0; i < shopOffers.length; i++)
                        if (shopOffers[i] && !shopOffers[i].bought)
                            shopOffers[i].price = Math.max(1, Math.floor(shopOffers[i].price * GAME_DATA.items.couponBook.bonuses.purchaseDiscountFactor));
            }
});

/* lunchbox */
CHAOS_ITEMS["lunchbox"] = Object.assign({}, GAME_DATA.items["lunchbox"], {
apply: function () {},
onKill: function (p, e, s, n) {
                s.kills = (s.kills || 0) + 1;
                if (s.kills % 5 === 0) {
                    p.mana = Math.min(p.maxMana, p.mana + 9 * n);
                    addFloat('LUNCH!', p.x, p.y - 32, '#93cfff');
                }
            }
});

/* shopping-cart */
CHAOS_ITEMS["shoppingCart"] = Object.assign({}, GAME_DATA.items["shoppingCart"], {
apply: function () {},
onKill: function (p, e, s) {
                s.kills = (s.kills || 0) + 1;
                if (s.kills % 8 === 0) {
                    pickups.push(new Pickup(e.x, e.y, 'coin', 2, (p && p.netId) || 'local'));
                    s.sprint = 85;
                    if (synergyActive(p, 'lunchRun')) {
                        p.hp = Math.min(p.maxHp, p.hp + 1);
                        p.armor = Math.min(p.maxArmor, p.armor + 1);
                        addFloat('LUNCH RUN!', p.x, p.y - 35, '#baffd4');
                    }
                }
            },
onUpdate: function (p, step, s) {
                s.sprint = Math.max(0, (s.sprint || 0) - step);
                if (s.sprint > 0) p.itemSpeedMultiplier = Math.max(p.itemSpeedMultiplier, 1.22);
            }
});

/* garlic-bread */
CHAOS_ITEMS["garlicBread"] = Object.assign({}, GAME_DATA.items["garlicBread"], {
apply: function () {},
onKill: function (p, e, s) {
                s.kills = (s.kills || 0) + 1;
                if (s.kills % 7 === 0) {
                    p.hp = Math.min(p.maxHp, p.hp + 1);
                    addFloat('+1 BREAD', p.x, p.y - 36, '#ffdfaa');
                }
            },
onAttackHit: function (p, e, d, o, s) {
                if (o.status === 'burn' && (!s.lastHeal || gameTimeMs - s.lastHeal > 1300)) {
                    s.lastHeal = gameTimeMs;
                    p.hp = Math.min(p.maxHp, p.hp + 0.13);
                }
            }
});

/* brick-sock */
CHAOS_ITEMS["brickSock"] = Object.assign({}, GAME_DATA.items["brickSock"], {
apply: function (p) {
                p.stats.knockback = (p.stats.knockback || 0) + GAME_DATA.items.brickSock.bonuses.knockback;
            },
onAttackHit: function (p, e, d, o, s) {
                if (!WEAPON_DEFS[o.sourceId] || WEAPON_DEFS[o.sourceId].category !== 'MELEE' || e.dead)
                    return;
                s.hits = (s.hits || 0) + 1;
                if (s.hits % 6 === 0) {
                    e.stun = Math.max(e.stun, 23);
                    addFloat('BONK!', e.x, e.y - 30, '#f8e1ad');
                }
            }
});

/* windup-key */
CHAOS_ITEMS["windupKey"] = Object.assign({}, GAME_DATA.items["windupKey"], {
apply: function () {},
onUpdate: function (p, step, s, n) {
                p.floatRateMultiplier *= 1 + 0.08 + 0.12 * n;
            }
});

/* pocket-fan */
CHAOS_ITEMS["pocketFan"] = Object.assign({}, GAME_DATA.items["pocketFan"], {
apply: function () {},
onUpdate: function (p, step, s) {
                s.t = (s.t || 0) + step;
                if (s.t < 180) return;
                s.t %= 180;
                for (var i = 0; i < enemies.length; i++) {
                    var e = enemies[i];
                    if (e.dead || !withinRadius(e.x, e.y, p.x, p.y, 185)) continue;
                    var a = Math.atan2(e.y - p.y, e.x - p.x);
                    e.kvx += Math.cos(a) * 15;
                    e.kvy += Math.sin(a) * 15;
                }
                for (i = 0; i < bullets.length; i++)
                    if (!bullets[i].friendly && withinRadius(bullets[i].x, bullets[i].y, p.x, p.y, 120))
                        bullets[i].dead = true;
                addRing(p.x, p.y, '#c4edf7', 185, 3);
            }
});

/* bubble-wrap */
CHAOS_ITEMS["bubbleWrap"] = Object.assign({}, GAME_DATA.items["bubbleWrap"], {
apply: function () {},
onUpdate: function (p, step, s) {
                s.cd = Math.max(0, (s.cd || 0) - step);
            },
onBeforeHit: function (p, h, s) {
                if (s.cd > 0 || h.armorLoss <= 0) return;
                h.armorLoss = Math.max(0, h.armorLoss - 1);
                s.cd = 540;
                var bonk = synergyActive(p, 'bubbleBonk');
                for (var i = 0; i < enemies.length; i++) {
                    var e = enemies[i];
                    if (e.dead || !withinRadius(e.x, e.y, p.x, p.y, 145)) continue;
                    var a = Math.atan2(e.y - p.y, e.x - p.x);
                    e.kvx += Math.cos(a) * 12;
                    e.kvy += Math.sin(a) * 12;
                    if (bonk)
                        damageEnemy(e, 4 * p.damageMultiplier(), { direct: false, silent: true, stun: 22 });
                }
                addRing(p.x, p.y, bonk ? '#ffd980' : '#d9f7ff', 145, 5);
                addFloat(bonk ? 'BUBBLE BONK!' : 'POP!', p.x, p.y - 36, '#d9f7ff');
            }
});

/* party-horn */
CHAOS_ITEMS["partyHorn"] = Object.assign({}, GAME_DATA.items["partyHorn"], {
apply: function () {},
onKill: function (p, e, s) {
                s.kills = (s.kills || 0) + 1;
                if (s.kills % 6 !== 0) return;
                var target = closestEnemy(e.x, e.y, 300);
                if (target) chainLightning(e, target, 4 * p.damageMultiplier(), 3, '#ff89e5', true);
                addFloat('TOOT!', e.x, e.y - 24, '#ff89e5');
            }
});

/* glitter-bomb */
CHAOS_ITEMS["glitterBomb"] = Object.assign({}, GAME_DATA.items["glitterBomb"], {
apply: function () {},
onKill: function (p, e, s) {
                s.kills = (s.kills || 0) + 1;
                if (s.kills % 5 !== 0 || s.lock) return;
                s.lock = true;
                explode(e.x, e.y, 82, 6 * p.damageMultiplier(), true, '#ffb8ed', '', false);
                s.lock = false;
            }
});

/* printer-ink */
CHAOS_ITEMS["printerInk"] = Object.assign({}, GAME_DATA.items["printerInk"], {
apply: function () {},
onUpdate: function (p, step, s) {
                s.cd = Math.max(0, (s.cd || 0) - step);
            },
onAttackHit: function (p, e, d, o, s) {
                if (!o.crit || e.dead || s.cd > 0) return;
                applyStatus(e, 'poison');
                s.cd = 15;
                addFloat('INKED', e.x, e.y - 22, '#b992d9');
            }
});

/* alarm-clock */
CHAOS_ITEMS["alarmClock"] = Object.assign({}, GAME_DATA.items["alarmClock"], {
apply: function () {},
onUpdate: function (p, step, s) {
                s.t = (s.t || 0) + step;
                if (s.t < 420) return;
                s.t %= 420;
                var found = false;
                for (var i = 0; i < enemies.length; i++) {
                    var e = enemies[i];
                    if (e.dead || !withinRadius(e.x, e.y, p.x, p.y, 245)) continue;
                    e.stun = Math.max(e.stun, 28);
                    found = true;
                }
                if (found) {
                    addRing(p.x, p.y, '#ffd768', 245, 5);
                    addFloat('RING!', p.x, p.y - 46, '#ffd768');
                }
            }
});

/* velcro-gloves */
CHAOS_ITEMS["velcroGloves"] = Object.assign({}, GAME_DATA.items["velcroGloves"], {
apply: function () {},
onAttackHit: function (p, e, d, o, s) {
                s.hits = (s.hits || 0) + 1;
                if (s.hits % 12 !== 0 || e.dead) return;
                var a = Math.atan2(p.y - e.y, p.x - e.x);
                e.kvx += Math.cos(a) * 17;
                e.kvy += Math.sin(a) * 17;
                e.freeze = Math.max(e.freeze, 90);
                addRing(e.x, e.y, '#a5efbe', 48, 3);
            }
});

/* whoopee-cushion */
CHAOS_ITEMS["whoopeeCushion"] = Object.assign({}, GAME_DATA.items["whoopeeCushion"], {
apply: function () {},
onUpdate: function (p, step, s) {
                s.cd = Math.max(0, (s.cd || 0) - step);
            },
onBeforeHit: function (p, h, s) {
                if (s.cd > 0 || h.dealt <= 0) return;
                s.cd = 720;
                explode(p.x, p.y, 180, 9 * p.damageMultiplier(), true, '#a5f079', 'poison', false);
                addFloat('PFFFFT!', p.x, p.y - 47, '#a5f079');
            }
});

/* cassette-player */
CHAOS_ITEMS["cassettePlayer"] = Object.assign({}, GAME_DATA.items["cassettePlayer"], {
apply: function () {},
onUpdate: function (p) {
                var n = p.floatingSlots.filter(Boolean).length;
                p.floatRateMultiplier *= 1 + n * 0.08;
                if (n === 4) p.itemDamageMultiplier *= 1.12;
            }
});

/* pizza-party */
CHAOS_ITEMS["pizzaParty"] = Object.assign({}, GAME_DATA.items["pizzaParty"], {
apply: function () {},
onWaveStart: function (p, s) {
                p.hp = Math.min(p.maxHp, p.hp + 2);
                s.buff = 300;
                addFloat('PIZZA TIME!', p.x, p.y - 40, '#ffb37c');
            },
onUpdate: function (p, step, s) {
                s.buff = Math.max(0, (s.buff || 0) - step);
                if (s.buff > 0) p.itemDamageMultiplier *= 1.2;
            }
});

/* mini-fridge */
CHAOS_ITEMS["miniFridge"] = Object.assign({}, GAME_DATA.items["miniFridge"], {
apply: function () {},
onUpdate: function (p, step, s) {
                s.t = (s.t || 0) + step;
                if (s.t < 600) return;
                var low = p.hp < p.maxHp * 0.5,
                    thermal = synergyActive(p, 'thermalShock');
                if (!low && !thermal) return;
                var e = closestEnemy(p.x, p.y, 320);
                if (!low && (!e || e.burn <= 0)) return;
                s.t = 0;
                if (low) {
                    p.hp = Math.min(p.maxHp, p.hp + 1.5);
                    addFloat('SNACK!', p.x, p.y - 40, '#c9efff');
                }
                if (e) applyStatus(e, 'freeze');
            }
});

/* toy-robot */
CHAOS_ITEMS["toyRobot"] = Object.assign({}, GAME_DATA.items["toyRobot"], {
apply: function () {},
onUpdate: function (p, step, s) {
                s.t = (s.t || 0) + step;
                var charged = synergyActive(p, 'clockworkBuddy');
                if (s.t < (charged ? 91 : 120)) return;
                var e = closestEnemy(p.x, p.y, 480);
                if (!e) return;
                s.t = 0;
                var a = Math.atan2(e.y - p.y, e.x - p.x),
                    bench = synergyActive(p, 'gadgetBench');
                bullets.push(
                    new Bullet({
                        x: p.x - 26,
                        y: p.y + 26,
                        angle: a,
                        speed: 11,
                        damage: 8 * p.damageMultiplier(),
                        friendly: true,
                        color: '#8ae9ff',
                        sourceId: 'toyRobot',
                        type: 'gearTooth',
                        homing: 0.09,
                        knockback: 3,
                        life: 85,
                        tesla: bench,
                    }),
                );
                if (charged && (s.shots = (s.shots || 0) + 1) % 2 === 0)
                    bullets.push(
                        new Bullet({
                            x: p.x - 18,
                            y: p.y + 18,
                            angle: a + 0.16,
                            speed: 11.5,
                            damage: 4 * p.damageMultiplier(),
                            friendly: true,
                            color: '#f4d98b',
                            sourceId: 'toyRobot',
                            type: 'gearTooth',
                            homing: 0.11,
                            status: 'shock',
                            life: 85,
                        }),
                    );
                addRing(p.x - 26, p.y + 26, bench ? '#f8e394' : '#8ae9ff', 30, 2);
            }
});

/* catalog-2 */
Object.keys(CHAOS_ITEMS).forEach(function (id) {
        runtime.defineItem(id, CHAOS_ITEMS[id]);
    });

(ITEM_DEFS = runtime.content.items);
});

/* Item-specific presentation selected by the declarative rule above. */
var DUCK_TOY_RULE_ACTIONS = {
    duckQuackVisual: function (p, context) {
        addFloat('QUACK!', p.x, p.y - 50, '#ffe16b'); addRing(p.x, p.y, '#ffe16b', 125, 8); addRing(p.x, p.y, '#f1c40f', 245, 4);
        addParticles(p.x, p.y, '#ffe16b', 18, 5); screenShake = Math.max(screenShake, 4); sfx('clear');
        showToast('EMERGENCY QUACK · ' + (context.cleared || 0) + ' SHOTS CLEARED', '#ffe16b');
    }
};
function registerItemRuleContent181() { ITEM_DEFS.duckToy.ruleActions = DUCK_TOY_RULE_ACTIONS; }

