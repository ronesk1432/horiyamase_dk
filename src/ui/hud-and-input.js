/* Menus, unified HUD/ammo HUD, and combat input controls */

/* === src/ui/menus.js === */
/* ui/menus.js — data, mechanics, and static art belong to this content family. */
'use strict';



function showToast(text, color) {
        var node = el('toast');
        node.textContent = text;
        node.style.color = color || '#f1c40f';
        node.classList.add('show');
        toastTimer = 115;
    }

function requestStopRun(button) {
        var now = performance.now();
        if (now < stopConfirmUntil) {
            stopConfirmUntil = 0;
            el('inventory-screen').style.display = 'none';
            el('pause-screen').style.display = 'none';
            inventoryOpen = false;
            if (typeof networkRole === 'string' && networkRole === 'guest' && typeof leaveToMenu === 'function') {
                leaveToMenu();
                showToast('LEFT CO-OP ROOM', '#ff6b6b');
                return;
            }
            endGame('RUN ENDED');
            return;
        }
        stopConfirmUntil = now + 2500;
        button.textContent = 'PRESS AGAIN TO STOP';
        showToast('PRESS STOP AGAIN TO END THIS RUN', '#ff6b6b');
        setTimeout(function () {
            if (performance.now() >= stopConfirmUntil) {
                stopConfirmUntil = 0;
                el('stop-btn').textContent = 'STOP RUN';
                el('inventory-stop-btn').textContent = 'STOP RUN';
            }
        }, 2600);
    }

function v18ReturnToMainMenu() {
        if (typeof isMultiplayerSession === 'function' && isMultiplayerSession() && typeof enterOfflineMode === 'function') {
            enterOfflineMode();
        }
        exitArsenalTrial();
        dyingEnemies = [];
        particles = [];
        obstacles = [];
        biomeProps = [];
        pendingShots = [];
        cacheOffers = [];
        shopOffers = [];
        waveTransition = false;
        waveVacuum = false;
        screenShake = 0;
        worldSlowTimer = 0;
        enemyGridReady = false;
        closeSandbox(true);
        syncSandboxButton();
        resetInputState();
        lastTime = performance.now();
        el('start-btn').focus({ preventScroll: true });
    }

var v18MenuBackdropCache = null;
var v18MenuBackdropW = 0;
var v18MenuBackdropH = 0;

function seedV18Menu(index) {
        var value = Math.sin(index * 127.1 + 311.7) * 43758.5453;
        return value - Math.floor(value);
    }

function ensureV18MenuBackdrop(w, h) {
        if (v18MenuBackdropCache && v18MenuBackdropW === w && v18MenuBackdropH === h) {
            return v18MenuBackdropCache;
        }
        var off = v18MenuBackdropCache || document.createElement('canvas');
        off.width = w;
        off.height = h;
        var g = off.getContext('2d');
        g.imageSmoothingEnabled = false;

        /* 1. Deep vaulted subterranean crypt backdrop */
        var bg = g.createLinearGradient(0, 0, 0, h);
        bg.addColorStop(0, '#07040a');
        bg.addColorStop(0.45, '#130c14');
        bg.addColorStop(0.75, '#1a1117');
        bg.addColorStop(1, '#100a0e');
        g.fillStyle = bg;
        g.fillRect(0, 0, w, h);

        /* Subtle background catacomb ashlar brick masonry */
        var ground = Math.floor(h * 0.72);
        var bh = 16, bw = 34;
        for (var by = 0; by < ground; by += bh) {
            var rowIdx = Math.floor(by / bh);
            var rowOff = (rowIdx % 2) * 17;
            for (var bx = -bw; bx < w + bw; bx += bw) {
                var hsh = seedV18Menu(bx * 0.13 + rowIdx * 19.7);
                g.fillStyle = hsh > 0.68 ? '#1b1219' : hsh > 0.34 ? '#150e15' : '#100a11';
                g.fillRect(bx + rowOff + 1, by + 1, bw - 2, bh - 2);
            }
        }

        /* Distant pointed stone archway receding behind the center menu */
        var cx = Math.floor(w * 0.5);
        g.fillStyle = '#09050c';
        g.beginPath();
        g.moveTo(cx - 118, ground);
        g.lineTo(cx - 118, Math.floor(h * 0.34));
        g.quadraticCurveTo(cx - 110, Math.floor(h * 0.14), cx, Math.floor(h * 0.08));
        g.quadraticCurveTo(cx + 110, Math.floor(h * 0.14), cx + 118, Math.floor(h * 0.34));
        g.lineTo(cx + 118, ground);
        g.closePath();
        g.fill();
        g.strokeStyle = '#2d1f26';
        g.lineWidth = 8;
        g.stroke();

        /* Far inner vaulted iron portcullis & warm hearth ember glow deep down the corridor */
        var deepGlow = g.createRadialGradient(cx, ground - 16, 6, cx, ground - 16, 130);
        deepGlow.addColorStop(0, 'rgba(255, 118, 42, 0.24)');
        deepGlow.addColorStop(0.55, 'rgba(155, 48, 22, 0.10)');
        deepGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        g.fillStyle = deepGlow;
        g.fillRect(cx - 130, ground - 146, 260, 150);
        g.fillStyle = '#181016';
        for (var bar = cx - 84; bar <= cx + 84; bar += 24) {
            g.fillRect(bar - 2, Math.floor(h * 0.24), 4, ground - Math.floor(h * 0.24));
        }
        g.fillRect(cx - 96, Math.floor(h * 0.36), 192, 4);
        g.fillRect(cx - 96, Math.floor(h * 0.54), 192, 4);

        /* 2. Perspective cobblestone crypt floor */
        g.fillStyle = '#160f14';
        g.fillRect(0, ground, w, h - ground);
        for (var fy = ground; fy < h; fy += 14) {
            var depth = (fy - ground) / Math.max(1, h - ground);
            var cw = Math.floor(24 + depth * 32);
            var fOff = (Math.floor((fy - ground) / 14) % 2) * Math.floor(cw * 0.5);
            for (var fx = -cw; fx < w + cw; fx += cw) {
                var fh = seedV18Menu(fx * 0.17 + fy * 0.31);
                g.fillStyle = fh > 0.65 ? '#261b20' : fh > 0.32 ? '#1f161b' : '#191116';
                g.fillRect(fx + fOff + 1, fy + 1, cw - 2, 12);
                g.fillStyle = 'rgba(255, 206, 160, 0.04)';
                g.fillRect(fx + fOff + 2, fy + 1, cw - 4, 2);
            }
        }

        /* 3. Framing gothic stone crypt pillars */
        function drawPillar(px, pw, topY, botY, shade, rimSide) {
            g.fillStyle = '#120b10';
            g.fillRect(px - 4, topY, pw + 8, botY - topY);
            g.fillStyle = shade;
            g.fillRect(px, topY, pw, botY - topY);
            g.fillStyle = '#3a2a2f';
            g.fillRect(px - 6, topY, pw + 12, 12);
            g.fillRect(px - 6, botY - 14, pw + 12, 14);
            g.fillStyle = 'rgba(255, 166, 86, 0.16)';
            g.fillRect(rimSide > 0 ? px + pw - 4 : px, topY + 12, 4, botY - topY - 26);
        }
        drawPillar(112, 34, 0, ground + 12, '#22171d', 1);
        drawPillar(w - 146, 34, 0, ground + 12, '#22171d', -1);
        drawPillar(16, 48, 0, h, '#2c1f24', 1);
        drawPillar(w - 64, 48, 0, h, '#2c1f24', -1);

        /* Static wall sconce brackets & iron brazier stands */
        function drawSconceMount(sx, sy) {
            g.fillStyle = '#1b1418';
            g.fillRect(sx - 5, sy, 10, 4);
            g.fillRect(sx - 2, sy + 4, 4, 16);
            g.fillStyle = '#6f5246';
            g.fillRect(sx - 6, sy - 2, 12, 3);
        }
        drawSconceMount(129, Math.floor(h * 0.36));
        drawSconceMount(w - 129, Math.floor(h * 0.36));
        drawSconceMount(46, Math.floor(h * 0.24));
        drawSconceMount(w - 46, Math.floor(h * 0.24));

        function drawBrazierStand(bx, by) {
            g.fillStyle = '#0c070b';
            g.fillRect(bx - 18, by + 20, 36, 5);
            g.fillStyle = '#2d2125';
            g.fillRect(bx - 12, by + 4, 4, 18);
            g.fillRect(bx + 8, by + 4, 4, 18);
            g.fillRect(bx - 2, by + 6, 4, 17);
            g.fillStyle = '#3b2b2e';
            g.fillRect(bx - 18, by - 4, 36, 9);
            g.fillStyle = '#755346';
            g.fillRect(bx - 20, by - 6, 40, 3);
            g.fillStyle = '#ff7b24';
            g.fillRect(bx - 13, by - 5, 26, 3);
        }
        drawBrazierStand(136, ground + 18);
        drawBrazierStand(w - 136, ground + 18);

        v18MenuBackdropCache = off;
        v18MenuBackdropW = w;
        v18MenuBackdropH = h;
        return off;
    }

function drawV18MenuScene(now) {
        var scene = el('v18-menu-scene');
        if (!scene) return;
        var w = 720, h = Math.max(280, Math.min(1250, Math.round(720 * innerHeight / Math.max(innerWidth, 1))));
        if (scene.width !== w || scene.height !== h) { scene.width = w; scene.height = h; }
        var g = scene.getContext('2d');
        var t = v18MenuMotion.matches ? 0 : now / 1000;
        g.imageSmoothingEnabled = false;

        var ground = Math.floor(h * 0.72);
        var cx = Math.floor(w * 0.5);

        /* Blit cached static catacomb masonry, archway, floor & fixtures in a single drawImage */
        g.drawImage(ensureV18MenuBackdrop(w, h), 0, 0);

        /* Dynamic glowing underfloor iron furnace grates */
        function drawFloorGrate(gx, gy, gw, gh, flick) {
            var glow = g.createRadialGradient(gx, gy, 4, gx, gy, gw * 1.15);
            glow.addColorStop(0, 'rgba(255, 136, 48, ' + (0.38 * flick).toFixed(3) + ')');
            glow.addColorStop(0.55, 'rgba(205, 62, 24, ' + (0.16 * flick).toFixed(3) + ')');
            glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
            g.fillStyle = glow;
            g.fillRect(gx - gw * 1.2, gy - gw * 0.8, gw * 2.4, gw * 1.6);
            g.fillStyle = '#240f0c';
            g.fillRect(gx - gw * 0.5, gy - gh * 0.5, gw, gh);
            g.fillStyle = 'rgba(255, 118, 36, ' + (0.52 * flick).toFixed(3) + ')';
            g.fillRect(gx - gw * 0.44, gy - gh * 0.38, gw * 0.88, gh * 0.76);
            g.fillStyle = '#140d11';
            for (var i = -2; i <= 2; i++) {
                g.fillRect(Math.floor(gx + i * (gw * 0.17)) - 2, Math.floor(gy - gh * 0.5), 4, gh);
            }
            g.strokeStyle = '#5c4648';
            g.lineWidth = 2;
            g.strokeRect(Math.floor(gx - gw * 0.5), Math.floor(gy - gh * 0.5), gw, gh);
        }
        var fA = 0.88 + Math.sin(t * 5.2) * 0.08 + Math.cos(t * 9.1) * 0.04;
        var fB = 0.88 + Math.sin(t * 4.7 + 1.8) * 0.08 + Math.cos(t * 8.4 + 0.6) * 0.04;
        drawFloorGrate(w * 0.23, ground + (h - ground) * 0.48, 72, 24, fA);
        drawFloorGrate(w * 0.77, ground + (h - ground) * 0.48, 72, 24, fB);
        drawFloorGrate(cx, ground + (h - ground) * 0.24, 58, 16, (fA + fB) * 0.5);

        /* Dynamic flickering torch flames */
        function drawTorchFlame(tx, ty, scale, phase) {
            var fl = 0.92 + Math.sin(t * 7.8 + phase) * 0.10 + Math.cos(t * 13.4 + phase * 1.7) * 0.05;
            var r = 98 * scale * fl;
            var halo = g.createRadialGradient(tx, ty - 6 * scale, 2, tx, ty - 6 * scale, r);
            halo.addColorStop(0, 'rgba(255, 224, 138, 0.42)');
            halo.addColorStop(0.32, 'rgba(255, 136, 44, 0.20)');
            halo.addColorStop(0.68, 'rgba(185, 52, 24, 0.07)');
            halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
            g.fillStyle = halo;
            g.fillRect(tx - r, ty - 6 * scale - r, r * 2, r * 2);

            var fh = Math.round(16 * scale * fl), fw = Math.round(10 * scale);
            var sway = Math.round(Math.sin(t * 6.5 + phase) * 2 * scale);
            g.fillStyle = '#e04f1e';
            g.fillRect(Math.floor(tx - fw * 0.5), Math.floor(ty - fh * 0.65), fw, Math.ceil(fh * 0.65));
            g.fillRect(Math.floor(tx - fw * 0.35 + sway * 0.5), Math.floor(ty - fh), Math.ceil(fw * 0.7), Math.ceil(fh * 0.5));
            g.fillStyle = '#ffae38';
            g.fillRect(Math.floor(tx - fw * 0.32), Math.floor(ty - fh * 0.62), Math.ceil(fw * 0.64), Math.ceil(fh * 0.52));
            g.fillStyle = '#fff3bf';
            g.fillRect(Math.floor(tx - fw * 0.18), Math.floor(ty - fh * 0.36), Math.max(2, Math.ceil(fw * 0.36)), Math.max(3, Math.ceil(fh * 0.30)));
        }
        drawTorchFlame(129, Math.floor(h * 0.36) - 2, 0.92, 0.4);
        drawTorchFlame(w - 129, Math.floor(h * 0.36) - 2, 0.92, 2.1);
        drawTorchFlame(46, Math.floor(h * 0.24) - 2, 0.92, 3.7);
        drawTorchFlame(w - 46, Math.floor(h * 0.24) - 2, 0.92, 5.2);
        drawTorchFlame(136, ground + 12, 1.38, 1.2);
        drawTorchFlame(w - 136, ground + 12, 1.38, 4.4);

        /* Layered creeping catacomb umbral fog wisps drifting across the hall */
        for (var fog = 0; fog < 7; fog++) {
            var fogSpeed = 6 + (fog % 3) * 4;
            var fx2 = ((seedV18Menu(fog + 501) * (w + 260) + t * fogSpeed) % (w + 260)) - 130;
            var fy2 = ground - 16 + (fog % 4) * 26 + Math.sin(t * 0.45 + fog) * 5;
            var frx = 115 + (fog % 3) * 42, fry = 24 + (fog % 2) * 10;
            var fogGrd = g.createRadialGradient(fx2, fy2, 4, fx2, fy2, frx);
            fogGrd.addColorStop(0, fog % 2 === 0 ? 'rgba(98, 66, 108, 0.24)' : 'rgba(138, 84, 72, 0.16)');
            fogGrd.addColorStop(0.55, 'rgba(34, 18, 42, 0.14)');
            fogGrd.addColorStop(1, 'rgba(10, 5, 16, 0)');
            g.fillStyle = fogGrd;
            g.fillRect(fx2 - frx, fy2 - fry, frx * 2, fry * 2);
        }

        /* Gentle rising golden torch embers (respects graphicsSnow / reduced motion) */
        for (var ember = 0; ember < (runtimeSettings.graphicsSnow ? 52 : 0); ember++) {
            var eSpd = 0.024 + seedV18Menu(ember + 67) * 0.036;
            var ey = (1 - ((seedV18Menu(ember + 351) + t * eSpd) % 1)) * (h + 12) - 6;
            var ex = (seedV18Menu(ember + 431) * w + Math.sin(t * 0.9 + ember * 1.7) * 14) % w;
            if (ex < 0) ex += w;
            g.globalAlpha = 0.28 + seedV18Menu(ember + 471) * 0.52;
            g.fillStyle = ember % 3 === 0 ? '#fff0b3' : ember % 2 === 0 ? '#ffb347' : '#ff6f2c';
            var sz = ember % 6 === 0 ? 2 : 1;
            g.fillRect(Math.floor(ex), Math.floor(ey), sz, sz);
        }
        g.globalAlpha = 1;
    }

function v18MenuVisible() {
        return !document.hidden && el('start-screen').style.display !== 'none';
    }

function v18RunMenuScene(now) {
        v18MenuFrame = 0;
        if (!v18MenuVisible()) return;
        if (now - v18MenuLastFrame >= 33 || v18MenuMotion.matches) {
            v18MenuLastFrame = now;
            drawV18MenuScene(now);
        }
        if (!v18MenuMotion.matches) v18MenuFrame = requestAnimationFrame(v18RunMenuScene);
    }

function v18WakeMenuScene() {
        v18SyncHudVisibility();
        if (v18MenuFrame) cancelAnimationFrame(v18MenuFrame);
        v18MenuFrame = 0;
        if (v18MenuVisible()) { drawV18MenuScene(performance.now()); if (!v18MenuMotion.matches) v18MenuFrame = requestAnimationFrame(v18RunMenuScene); }
    }

function v18InitMenus() {
        el('death-main-menu-btn').addEventListener('click', v18ReturnToMainMenu);
        var searchTimer = 0;
        el('sandbox-v18-search').addEventListener('input', function () { clearTimeout(searchTimer); searchTimer = setTimeout(renderV18Sandbox, 90); });
        el('sandbox-v18-new').addEventListener('change', renderV18Sandbox);
        el('sandbox-v18-category').addEventListener('change', renderV18Sandbox);
        var category = el('sandbox-v18-category');
        Array.from(new Set(Object.keys(WEAPON_DEFS).map(function (id) { return WEAPON_DEFS[id].category; }))).sort().forEach(function (value) {
            var option = document.createElement('option'); option.value = value; option.textContent = value; category.appendChild(option);
        });
        ['sandbox-add-coins-btn', 'sandbox-refill-btn', 'sandbox-clear-shots-btn'].forEach(function (id) {
            el(id).addEventListener('click', function () {
                var message = id === 'sandbox-add-coins-btn' ? 'Coins added · wallet ' + coins + '.' : id === 'sandbox-refill-btn' ? 'HP, armor, and mana restored.' : 'Hostile projectiles cleared.';
                el('sandbox-v18-status').textContent = message;
            });
        });
        new MutationObserver(v18WakeMenuScene).observe(el('start-screen'), { attributes: true, attributeFilter: ['style'] });
        new MutationObserver(v18SyncHudVisibility).observe(el('game-over-screen'), { attributes: true, attributeFilter: ['style'] });
        window.addEventListener('resize', v18WakeMenuScene);
        document.addEventListener('visibilitychange', v18WakeMenuScene);
        if (v18MenuMotion.addEventListener) v18MenuMotion.addEventListener('change', v18WakeMenuScene);
        else if (v18MenuMotion.addListener) v18MenuMotion.addListener(v18WakeMenuScene);
        v18WakeMenuScene();
        window.DK_DEBUG.v18Menu = {
            home: v18ReturnToMainMenu,
            openSandbox: openSandbox,
            closeSandbox: closeSandbox,
            renderSandbox: renderV18Sandbox,
            endRun: endGame,
            setSandboxEnabled: function (value) { runtimeSettings.sandboxEnabled = !!value; syncSandboxButton(); },
        };
    }

/* === src/ui/hud.js === */
/* ui/hud.js — data, mechanics, and static art belong to this content family. */
'use strict';



function updateHUD() {
        if (mainPlayer && player && player !== mainPlayer) return;
        if (player) {
            hudStyle('hp-bar', 'width', clamp((player.hp / player.maxHp) * 100, 0, 100) + '%');
            hudText('hp-text', 'HP ' + fmt(Math.max(0, player.hp)) + '/' + fmt(player.maxHp));
            hudStyle('armor-bar', 'width', clamp((player.armor / player.maxArmor) * 100, 0, 100) + '%');
            hudText(
                'armor-text',
                'ARMOR ' +
                    fmt(player.armor) +
                    '/' +
                    player.maxArmor +
                    (player.armor < player.maxArmor && player.armorRegenDelay > 0
                        ? ' · ' + Math.ceil(player.armorRegenDelay / 60) + 'S'
                        : ''),
            );
            hudStyle('mana-bar', 'width', clamp((player.mana / player.maxMana) * 100, 0, 100) + '%');
            hudText('mana-text', 'MANA ' + Math.floor(player.mana) + '/' + player.maxMana);
            hudText('coin-count', coins);
        }
        if (arsenalTrial) {
            hudText('wave-display', 'ARSENAL TRIAL');
        }
    }

function updateWeaponHUD() {
        if (mainPlayer && player && player !== mainPlayer) return;
        if (!player) return;
        var w = player.weapon;
        hudText('weapon-name', w.name);
        hudStyle('weapon-name', 'color', w.color);
    }

function updateCooldownHUD() {
        if (mainPlayer && player && player !== mainPlayer) return;
        if (!player) return;
        var dashStatus = player.getDashStatus
            ? player.getDashStatus()
            : {
                  charges: player.dashCooldown <= 0 ? 1 : 0,
                  max: 1,
                  recharge: player.dashCooldown,
                  rechargeMax: player.dashCooldownMax,
              };
        var dashPct =
            dashStatus.charges > 0 ? 0 : clamp((dashStatus.recharge / dashStatus.rechargeMax) * 100, 0, 100);
        hudText(
            'dash-charge-label',
            dashStatus.max > 1
                ? 'DASH ' +
                      dashStatus.charges +
                      '/' +
                      dashStatus.max +
                      ' · ' +
                      (dashStatus.buffered
                          ? 'CLOUD QUEUED'
                          : dashStatus.charges === 0
                            ? 'RECHARGING'
                            : dashStatus.nextKind === 'cloud'
                              ? 'NEXT: CLOUD'
                              : 'NEXT: NORMAL')
                : '',
        );
        hudStyle('desktop-dash-cd', 'height', dashPct + '%');
        hudStyle('mobile-dash-cd', 'height', dashPct + '%');
        var activePct = 0;
        if (player.active) {
            var def = ACTIVE_DEFS[player.active];
            activePct = clamp(
                (player.activeCooldown /
                    (def.cooldown * Math.max(0.65, 1 - (player.activeLevel - 1) * 0.1))) *
                    100,
                0,
                100,
            );
            hudText('active-label', 'E\n' + def.name.replace('HANDHELD ', '').split(' ')[0]);
        } else hudText('active-label', 'E\nNO SKILL');
        hudStyle('active-cd', 'height', activePct + '%');
        hudStyle('mobile-active-cd', 'height', activePct + '%');
    }

function enemyHealthLabel(enemy) {
        if (!enemy || enemy.dead || enemy.hidden || !(enemy.hp > 0) || !(enemy.maxHp > 0)) return '';
        // Whole health rounds up so a living enemy never reads as zero.
        return Math.ceil(Math.min(enemy.hp, enemy.maxHp)) + '/' + Math.ceil(enemy.maxHp);
    }

function drawEnemyHealthLabels() {
        if (!runtimeSettings.showEnemyHP) return;
        var zoom = Math.max(0.05, currentZoom);
        ctx.save();
        ctx.font = '9px "Press Start 2P", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
        for (var i = 0; i < enemies.length; i++) {
            var enemy = enemies[i], label = enemyHealthLabel(enemy);
            if (!label || !isWorldVisible(enemy.x, enemy.y, 70 / zoom)) continue;
            ctx.save();
            ctx.translate(enemy.x, enemy.y - enemy.radius - (enemy.oathTime > 0 ? 33 : 9) / zoom);
            ctx.scale(1 / zoom, 1 / zoom);
            var width = Math.ceil(ctx.measureText(label).width) + 8;
            ctx.fillStyle = 'rgba(8, 12, 18, 0.82)';
            ctx.fillRect(-width / 2, -12, width, 14);
            ctx.fillStyle = '#fff4da';
            ctx.fillText(label, 0, 0);
            ctx.restore();
        }
        ctx.restore();
    }

function requestSisuReload(e) {
        if (controlsCustomizing) return;
        if (e) { e.preventDefault(); e.stopPropagation(); }
        if (gameActive && !gamePaused && !shopMode && !cacheMode && !inventoryOpen && player) {
            if (player.reloadFirearm()) {
                mouse.down = false; buttons.fire = false;
                syncSisuAmmoHUD();
            }
        }
    }

var unifiedAmmoHudKey = '';

function invalidateAmmoHUD() {
    unifiedAmmoHudKey = '';
    graphicsAmmoKey = '';
    classicAmmoKey = '';
    gun184AmmoKey = '';
    ammo185HUDKey = '';
}
function gun184InvalidateOtherHUD() { invalidateAmmoHUD(); }
function ammo185Invalidate() { invalidateAmmoHUD(); }

function heldAmmo(p) {
    if (!p || !p.weapon) return null;
    var w = p.weapon;
    if (typeof isSisuFirearm === 'function' && isSisuFirearm(w)) return sisuState(p, w);
    if (typeof isClassicMagazine === 'function' && isClassicMagazine(w)) return classicState(p, w);
    if (typeof gun184Is === 'function' && gun184Is(w)) return gun184State(p, w);
    if (typeof ammo185Is === 'function' && ammo185Is(w)) return ammo185State(p, w);
    return null;
}

function syncReloadControlsOverlay() {
    if (typeof controlsCustomizing !== 'undefined' && controlsCustomizing) {
        sisuTouchReload.disabled = false;
        return;
    }
    var s = gameActive ? heldAmmo(player) : null;
    if (!s) return;
    var loading = s.reloadRemaining > 0;
    var progress = Math.round(clamp(s.reloadProgress || 0, 0, 1) * 100);
    [sisuDesktopReload, sisuTouchReload].forEach(function (button) {
        button.classList.toggle('reloading', loading);
        button.style.setProperty('--reload-progress', progress + '%');
        button.disabled = loading || s.ammo >= s.capacity || (s.pumpRemaining || 0) > 0;
        button.textContent = button === sisuDesktopReload ? (loading ? '…' : 'R') : (loading ? progress + '%' : 'RELOAD');
        button.setAttribute('aria-label', loading ? 'Reloading ' + progress + ' percent' : 'Reload ' + player.weapon.name + ', ' + s.ammo + ' of ' + s.capacity + ' rounds');
        button.title = loading ? 'Reloading · ' + (s.reloadRemaining / 1000).toFixed(1) + 's' : 'Reload (R)';
    });
}

function syncSisuAmmoHUD() {
    if (mainPlayer && player && player !== mainPlayer) return;
    if (!sisuAmmoHUD || !sisuDesktopReload || !sisuTouchReload) return;
    var w = gameActive && player ? player.weapon : null;
    var mode = !w ? 'off'
        : (typeof ammo185Is === 'function' && ammo185Is(w)) ? 'ammo185'
        : (typeof gun184Is === 'function' && gun184Is(w)) ? 'gun184'
        : (typeof isClassicMagazine === 'function' && isClassicMagazine(w)) ? 'classic'
        : (typeof isSisuFirearm === 'function' && isSisuFirearm(w)) ? 'sisu'
        : 'off';

    if (mode === 'off') {
        if (unifiedAmmoHudKey !== 'off') {
            unifiedAmmoHudKey = 'off';
            sisuAmmoHUD.style.display = 'none';
            sisuDesktopReload.style.display = 'none';
            sisuTouchReload.style.display = 'none';
        }
        syncReloadControlsOverlay();
        return;
    }

    var s, key, note = '', meterVisible = false, meterPct = 0, meterColor = '#b4d9e9', title = '', disabled = false;
    if (mode === 'ammo185') {
        s = ammo185State(player, w);
        key = '185|' + w.id + '|' + s.ammo + '|' + s.reloadStage + '|' + Math.round(s.reloadProgress * 100);
        note = s.reloadRemaining > 0 ? 'RELOAD' : '';
        meterVisible = !!note;
        meterPct = Math.round(s.reloadProgress * 100);
        meterColor = '#61dee5';
        title = w.name + ' · ' + AMMO185_DEFS[w.id].label + ' · R reloads';
        disabled = s.reloadRemaining > 0 || s.ammo >= s.capacity;
        ammo185HUDKey = key;
    } else if (mode === 'gun184') {
        s = gun184State(player, w);
        key = '184|' + w.id + '|' + s.ammo + '|' + s.reloadStage + '|' + Math.round(s.reloadProgress * 100);
        note = s.reloadRemaining > 0 ? (w.id === 'ricochetRevolver' ? 'CYLINDER' : 'RELOAD') : '';
        meterVisible = !!note;
        meterPct = Math.round(s.reloadProgress * 100);
        meterColor = '#b4d9e9';
        title = w.name + ' · ' + s.ammo + '/' + s.capacity + ' · R reloads';
        disabled = s.reloadRemaining > 0 || s.ammo >= s.capacity;
        gun184AmmoKey = key;
    } else if (mode === 'classic') {
        s = classicState(player, w);
        key = 'cls|' + w.id + '|' + s.ammo + '|' + Math.round(s.reloadProgress * 100) + '|' + Math.ceil(s.reloadRemaining / 1000) + '|' + (s.pumpRemaining > 0);
        note = s.reloadRemaining > 0 ? (w.id === 'scattergun' && w.level < 3 ? 'LOAD SHELL' : 'RELOAD') : '';
        meterVisible = !!note;
        meterPct = Math.round(s.reloadProgress * 100);
        meterColor = '#b4d9e9';
        title = w.name + ' · ' + s.ammo + '/' + s.capacity + ' · R reloads';
        disabled = s.reloadRemaining > 0 || s.ammo >= s.capacity || s.pumpRemaining > 0;
        classicAmmoKey = key;
    } else {
        s = sisuState(player, w);
        key = 'sisu|' + w.id + '|' + s.ammo + '|' + s.reloadStage + '|' + Math.ceil(s.reloadRemaining / 1000) + '|' + Math.round(s.reloadProgress * 100) + '|' + Math.round(s.aim * 100) + '|' + s.aiming + '|' + Math.round(s.heat * 100);
        note = s.reloadRemaining > 0 ? 'RELOAD ' + Math.ceil(s.reloadRemaining / 1000) + 's' : s.aiming ? 'AIM ' + Math.round(s.aim * 100) + '%' : '';
        meterVisible = s.heat > 0.08 || s.aiming || s.reloadRemaining > 0;
        var progress = s.reloadRemaining > 0 ? s.reloadProgress : s.aiming ? s.aim : s.heat;
        meterPct = Math.round(progress * 100);
        meterColor = (s.aiming || s.reloadRemaining > 0) ? '#b4d9e9' : (s.heat >= 0.85 ? '#f45c3d' : s.heat > 0.45 ? '#e99953' : '#ccaa69');
        title = 'Ammo ' + s.ammo + '/' + s.capacity + ' · barrel heat ' + Math.round(s.heat * 100) + '%';
        disabled = s.reloadRemaining > 0 || s.ammo === s.capacity;
        graphicsAmmoKey = key;
    }

    if (key !== unifiedAmmoHudKey) {
        unifiedAmmoHudKey = key;
        sisuAmmoHUD.style.display = 'block';
        sisuDesktopReload.style.display = 'inline-block';
        sisuTouchReload.style.display = 'flex';
        hudText('sisu-ammo-text', s.ammo + '/' + s.capacity);
        hudText('sisu-ammo-state', note);
        hudStyle('sisu-ammo-state', 'display', note ? 'block' : 'none');
        if (mode === 'sisu') hudStyle('sisu-ammo-state', 'color', s.heat >= 0.85 ? '#ff9271' : '#b6cbd0');
        var meter = sisuAmmoHUD.querySelector('.sisu-meter');
        if (meter) meter.style.display = meterVisible ? 'block' : 'none';
        hudStyle('sisu-ammo-heat', 'width', meterPct + '%');
        hudStyle('sisu-ammo-heat', 'background', meterColor);
        sisuAmmoHUD.title = title;
        sisuDesktopReload.disabled = sisuTouchReload.disabled = disabled;
        sisuDesktopReload.textContent = s.reloadRemaining > 0 ? '…' : 'R';
        sisuTouchReload.textContent = s.reloadRemaining > 0 ? '…' : 'RELOAD';
        sisuDesktopReload.title = 'Reload (R)';
        sisuDesktopReload.setAttribute('aria-label', 'Reload ' + w.name);
        sisuTouchReload.setAttribute('aria-label', 'Reload ' + w.name);
    }
    syncReloadControlsOverlay();
}

DKBoot.add(91, "ammo-hud", function () {
(sisuHUDStyle = document.createElement('style'));

sisuHUDStyle.textContent = '#sisu-ammo-hud{color:#e9e2c9;font-size:8px;line-height:1.7;max-width:260px;display:none}#sisu-ammo-hud .sisu-meter{height:4px;background:#273039;margin-top:3px;width:156px}#sisu-ammo-heat{height:100%;width:0;background:#ccaa69;transition:width .12s,background .12s}#sisu-reload-desktop{display:none;pointer-events:auto;margin-top:8px;color:#e7ecdf;background:#26353d;border:2px solid #718894;padding:9px;font-size:8px;cursor:pointer}#sisu-reload-desktop:disabled{opacity:.6;cursor:default}#sisu-reload-btn{display:none;width:54px;height:54px;grid-column:2;grid-row:1;background:rgba(43,80,88,.84);font-size:9px;padding:4px}#sisu-reload-btn:disabled{opacity:.65}#sisu-reload-desktop:focus-visible,#sisu-reload-btn:focus-visible{outline:2px solid #fff;outline-offset:3px}';

document.head.appendChild(sisuHUDStyle);

(sisuAmmoHUD = document.createElement('div'));

sisuAmmoHUD.id = 'sisu-ammo-hud';

sisuAmmoHUD.innerHTML = '<div id="sisu-ammo-text"></div><div id="sisu-ammo-state"></div><div class="sisu-meter" aria-hidden="true"><div id="sisu-ammo-heat"></div></div>';

document.querySelector('.stats-left').appendChild(sisuAmmoHUD);

(sisuDesktopReload = document.createElement('button'));

sisuDesktopReload.id = 'sisu-reload-desktop';

sisuDesktopReload.type = 'button';

sisuDesktopReload.textContent = 'R · RELOAD';

document.querySelector('.weapon-card').appendChild(sisuDesktopReload);

(sisuTouchReload = document.createElement('button'));

sisuTouchReload.id = 'sisu-reload-btn';

sisuTouchReload.type = 'button';

sisuTouchReload.className = 'btn-circle';

sisuTouchReload.textContent = 'RELOAD';

sisuTouchReload.setAttribute('aria-label', 'Reload firearm');

document.querySelector('#mobile-controls .action-group').appendChild(sisuTouchReload);

sisuDesktopReload.addEventListener('pointerdown', requestSisuReload);

sisuDesktopReload.addEventListener('click', requestSisuReload);

sisuTouchReload.addEventListener('pointerdown', requestSisuReload);

sisuTouchReload.addEventListener('click', requestSisuReload);

window.addEventListener('keydown', function (e) {
        if (e.key.toLowerCase() === 'r' && !e.repeat && !(e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))) requestSisuReload(e);
    });

(sisuOriginalWeaponHUD = updateWeaponHUD);

updateWeaponHUD = function () {
        sisuOriginalWeaponHUD(); syncSisuAmmoHUD();
    };

(sisuOriginalHUD = updateHUD);

updateHUD = function () { sisuOriginalHUD(); syncSisuAmmoHUD(); };
});

DKBoot.add(98, "compact-hud", function () {
['hp','armor','mana'].forEach(function (kind) {
        var fill = el(kind + '-bar'), label = el(kind + '-text');
        fill.parentNode.appendChild(label);
        fill.parentNode.setAttribute('aria-label', kind === 'hp' ? 'Health' : kind === 'armor' ? 'Armor' : 'Mana');
    });

(compactEquipment = document.createElement('div'));

compactEquipment.className = 'compact-equipment';

(compactCard = document.querySelector('.weapon-card'));

compactEquipment.appendChild(compactCard);

el('ui-layer').appendChild(compactEquipment);

compactCard.insertBefore(sisuAmmoHUD, sisuDesktopReload);

(compactPause = document.createElement('button'));

compactPause.id = 'compact-pause-btn';

compactPause.className = 'hud-tool-btn';

compactPause.type = 'button';

compactPause.textContent = 'II';

compactPause.title = 'Pause (P)';

compactPause.setAttribute('aria-label','Pause game');

compactPause.addEventListener('click', function () { if (gameActive && !inventoryOpen && !shopMode && !gamePaused) togglePause(); });

var compactFsBtn19 = document.createElement('button');
compactFsBtn19.id = 'hud-fullscreen-btn';
compactFsBtn19.className = 'hud-tool-btn';
compactFsBtn19.type = 'button';
compactFsBtn19.textContent = '⛶';
compactFsBtn19.title = 'Fullscreen (F11)';
compactFsBtn19.setAttribute('aria-label', 'Toggle fullscreen');
compactFsBtn19.addEventListener('click', function () { if (typeof toggleFullscreen === 'function') toggleFullscreen(); });
document.querySelector('.hud-tools').appendChild(compactFsBtn19);
document.querySelector('.hud-tools').appendChild(compactPause);

el('inventory-btn').textContent = 'I';

el('inventory-btn').title = 'Inventory (I)';

el('inventory-btn').setAttribute('aria-label','Open inventory');

(compactSandboxSync = syncSandboxButton);

syncSandboxButton = function () {
        compactSandboxSync();
        var mpBlocked = typeof isSandboxAllowed === 'function' && !isSandboxAllowed();
        var sandbox = !mpBlocked && runtimeSettings.sandboxEnabled && gameActive && !shopMode && !inventoryOpen;
        el('wiki-btn').textContent = sandbox ? 'S' : '?';
        el('wiki-btn').title = sandbox ? 'Sandbox' : 'Field Guide (K)';
    };



(compactWeaponSync = updateWeaponHUD);

updateWeaponHUD = function () {
        if (mainPlayer && player && player !== mainPlayer) return;
        compactWeaponSync();
        if(player) el('weapon-name').title = player.weapon.name + ' · Q to swap';
    };

(dashCountDesktop = document.createElement('span'), dashCountMobile = document.createElement('span'));

dashCountDesktop.className = dashCountMobile.className = 'compact-dash-count';

el('desktop-dash-cd').parentNode.appendChild(dashCountDesktop);

el('dash-btn').appendChild(dashCountMobile);

el('desktop-dash-cd').parentNode.querySelector('.skill-label').textContent = 'SPACE';

(compactCooldownSync = updateCooldownHUD);

updateCooldownHUD = function () {
        if (mainPlayer && player && player !== mainPlayer) return;
        compactCooldownSync();
        if(!player) return;
        hudText('active-label','E');
        var icon = el('active-label').parentNode;
        icon.title = player.active ? ACTIVE_DEFS[player.active].name + ' (E)' : 'No active skill';
        icon.style.opacity = player.active ? '1' : '.45';
        var dash = player.getDashStatus && player.getDashStatus(), text = dash && dash.max > 1 ? dash.charges + '/' + dash.max : '';
        dashCountDesktop.textContent = dashCountMobile.textContent = text;
        el('desktop-dash-cd').parentNode.title = 'Dash (Space)';
    };

['trial-gear-btn','trial-refill-btn','trial-exit-btn'].forEach(function(id,index){el(id).textContent=['GEAR','REFILL','EXIT'][index];});

syncSandboxButton();
});

/* === src/ui/input.js === */
/* ui/input.js — data, mechanics, and static art belong to this content family. */
'use strict';

function bindInputs() {
    window.addEventListener('keydown', function (e) {
        var activeEl = e.target || document.activeElement;
        if (activeEl && (activeEl.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(activeEl.tagName))) {
            if (e.key === 'Escape' && typeof activeEl.blur === 'function') activeEl.blur();
            return;
        }
        var k = e.key.toLowerCase();
        unlockAudio();
        if (k === 'w' || k === 'a' || k === 's' || k === 'd' || k === 'q' || k === 'e') keys[k] = true;
        if (e.code === 'Space') {
            keys.space = true;
            e.preventDefault();
        }
        if (k === 'p' && !e.repeat && !inventoryOpen && el('sandbox-screen').style.display !== 'flex')
            togglePause();
        if (k === 'i' && !e.repeat && el('sandbox-screen').style.display !== 'flex') {
            if (inventoryOpen) closeInventory();
            else openInventory();
        }
        if (k === 'escape' && !e.repeat) {
            if (el('run-setup-screen') && el('run-setup-screen').style.display === 'flex') {
                closeRunSetup();
                e.preventDefault();
            } else if (el('sandbox-screen').style.display === 'flex') {
                closeSandbox(false);
                e.preventDefault();
            } else if (el('settings-screen').style.display === 'flex') {
                closeSettings();
                e.preventDefault();
            } else if (inventoryOpen) {
                closeInventory();
                e.preventDefault();
            } else if (gameActive && !shopMode) {
                togglePause();
                e.preventDefault();
            }
        }
        if (k === 'm' && !e.repeat) {
            setSoundMuted(!audio.muted, false);
            if (!audio.muted) showToast('SOUND ON', '#fff');
        }
    });
    window.addEventListener('keyup', function (e) {
        var k = e.key.toLowerCase();
        if (Object.prototype.hasOwnProperty.call(keys, k)) keys[k] = false;
        if (e.code === 'Space') keys.space = false;
    });
    window.addEventListener('pointerdown', unlockAudio, { capture: true, passive: true });
    window.addEventListener('touchstart', unlockAudio, { capture: true, passive: true });
    window.addEventListener('blur', resetInputState);
    document.addEventListener('visibilitychange', handleVisibilityLoss);
    document.addEventListener('fullscreenchange', syncFullscreenUI);
    document.addEventListener('webkitfullscreenchange', syncFullscreenUI);
    canvas.addEventListener('pointermove', function (e) {
        var r = canvas.getBoundingClientRect();
        mouse.x = e.clientX - r.left;
        mouse.y = e.clientY - r.top;
    });
    canvas.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'mouse' && e.button === 0) mouse.down = true;
    });
    window.addEventListener('pointerup', function (e) {
        if (!e || e.pointerType !== 'mouse' || e.button === 0) mouse.down = false;
    });
    canvas.addEventListener('contextmenu', function (e) {
        e.preventDefault();
    });
    el('start-btn').addEventListener('click', function () {
        if (typeof enterOfflineMode === 'function') enterOfflineMode();
        if (typeof openRunSetup === 'function') openRunSetup('start');
        else startGame();
    });
    el('retry-btn').addEventListener('click', function () {
        if (networkRole === 'guest') return;
        if (networkRole === 'host') startGame(false, true);
        else startGame(false, false);
    });
    el('resume-btn').addEventListener('click', function () {
        togglePause(true);
    });
    el('inventory-btn').addEventListener('click', openInventory);
    el('shop-inventory-btn').addEventListener('click', openInventory);
    el('pause-inventory-btn').addEventListener('click', openInventory);
    el('inventory-close-btn').addEventListener('click', closeInventory);
    el('stop-btn').addEventListener('click', function () {
        requestStopRun(this);
    });
    el('inventory-stop-btn').addEventListener('click', function () {
        requestStopRun(this);
    });
    el('reroll-btn').addEventListener('click', rerollShop);
    el('continue-btn').addEventListener('click', leaveShop);
    el('resolution-select').value = String(renderScale);
    el('resolution-select').addEventListener('change', function () {
        renderScale = clamp(Number(this.value) || 1, 0.7, 1);
        try {
            localStorage.setItem('dungeonKnightRenderScale', String(renderScale));
        } catch (err) {}
        resize();
        syncSettingsUI();
        showToast('RESOLUTION ' + Math.round(renderScale * 100) + '%', '#fff');
    });
}

function setupTouch() {
    function bindStick(zoneId, knobId, state) {
        var zone = el(zoneId),
            knob = el(knobId);
        if (!zone || !knob) return;
        function move(x, y) {
            var dx = x - state.originX,
                dy = y - state.originY,
                d = Math.hypot(dx, dy) || 1,
                max = 35 * clamp(Number((runtimeSettings.controlLayout && runtimeSettings.controlLayout[zoneId] || {}).size) || 1, 0.5, 1.5);
            if (d > max) {
                dx *= max / d;
                dy *= max / d;
            }
            knob.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
            state.x = dx / max;
            state.y = dy / max;
        }
        function finish(e) {
            if (state.id !== e.pointerId) return;
            state.active = false;
            state.x = 0;
            state.y = 0;
            state.id = null;
            knob.style.transform = 'translate(0,0)';
        }
        zone.addEventListener('pointerdown', function (e) {
            if (controlsCustomizing) return;
            e.preventDefault();
            if (state.active) return;
            state.id = e.pointerId;
            state.active = true;
            var r = zone.getBoundingClientRect();
            state.originX = r.left + r.width / 2;
            state.originY = r.top + r.height / 2;
            safePointerCapture(zone, e.pointerId);
            move(e.clientX, e.clientY);
        });
        zone.addEventListener('pointermove', function (e) {
            if (controlsCustomizing || !state.active || state.id !== e.pointerId) return;
            e.preventDefault();
            move(e.clientX, e.clientY);
        });
        zone.addEventListener('pointerup', finish);
        zone.addEventListener('pointercancel', finish);
        zone.addEventListener('lostpointercapture', function (e) {
            if (state.id === e.pointerId) finish(e);
        });
    }
    bindStick('joystick-zone', 'joystick-knob', joystick);
    function bindButton(id, key) {
        var node = el(id);
        if (!node) return;
        var pointerId = null;
        node.addEventListener('pointerdown', function (e) {
            if (controlsCustomizing) return;
            e.preventDefault();
            pointerId = e.pointerId;
            buttons[key] = true;
            safePointerCapture(node, e.pointerId);
        });
        function end(e) {
            if (pointerId !== null && e.pointerId !== pointerId) return;
            buttons[key] = false;
            pointerId = null;
        }
        node.addEventListener('pointerup', end);
        node.addEventListener('pointercancel', end);
        node.addEventListener('lostpointercapture', end);
    }
    bindButton('fire-btn', 'fire');
    bindButton('dash-btn', 'dash');
    bindButton('switch-btn', 'switch');
    bindButton('ability-btn', 'ability');
}

function weaponMovementFactor19(p) {
    if (!p || !p.weapon || !(mouse.down || buttons.fire)) return 1;
    var w = p.weapon, s;
    if (w.id === 'finnishMosin' || w.id === 'mg42') {
        s = sisuState(p, w);
        if (!s || s.reloadRemaining > 0 || s.ammo <= 0 || s.boltRemaining > 0) return 1;
        if (w.id === 'finnishMosin') return s.aiming || s.cooldownMs <= .001 ? w.movement.aiming : 1;
        return w.movement.firing;
    }
    if (w.id === 'starforgeMinigun' && p.mana >= (w.mana || .5)) return w.movement.firing;
    return 1;
}

DKBoot.add(156, "combat-controls", function () {
    (function () {
        function mosinGuide(p) {
            if (!p || p.hp <= 0 || p.weapon.id !== 'finnishMosin') return null;
            var s = sisuState(p, p.weapon);
            if (!s.aiming || s.reloadRemaining > 0 || s.boltRemaining > 0) return null;
            return { aim: s.aim, spread: sisuSpread(p.weapon, s, s.aim), angle: p.angle };
        }
        function drawMosinGuide(p, g) {
            var guide = mosinGuide(p);
            if (!guide) return;
            g = g || ctx;
            var length = 370, half = guide.spread * .5;
            g.save(); g.translate(p.x, p.y); g.rotate(guide.angle);
            g.lineWidth = 1 / Math.max(.15, currentZoom); g.lineCap = 'round';
            g.strokeStyle = 'rgba(255,255,255,.36)';
            for (var side = -1; side <= 1; side += 2) {
                g.beginPath(); g.moveTo(56, side * 2.5);
                g.lineTo(56 + Math.cos(half) * length, side * (2.5 + Math.sin(half) * length)); g.stroke();
            }
            if (guide.aim >= .98) {
                g.strokeStyle = 'rgba(255,255,255,.65)';
                g.beginPath(); g.moveTo(56 + length - 5, 0); g.lineTo(56 + length + 5, 0); g.stroke();
            }
            g.restore();
        }
        var reloadStyle = document.createElement('style');
        reloadStyle.textContent = '.compact-equipment #sisu-reload-desktop{touch-action:manipulation;position:relative;z-index:2}body.customizing-controls #sisu-reload-btn{display:flex!important;opacity:1;cursor:move}#sisu-reload-desktop.reloading,#sisu-reload-btn.reloading{background:linear-gradient(to right,rgba(116,216,194,.34) var(--reload-progress),rgba(25,37,41,.92) var(--reload-progress));border-color:#80c8bb}#sisu-reload-desktop:not(:disabled):hover{background:#34534f;border-color:#d5f5e7}#sisu-reload-desktop:not(:disabled):active,#sisu-reload-btn:not(:disabled):active{transform:translateY(1px)}';
        document.head.appendChild(reloadStyle);
        runtime.combatControls19 = {
            movementFactor: function () { return player ? weaponMovementFactor19(player) : 1; },
            mosinGuide: function () { return mosinGuide(player); },
            drawMosinGuide: drawMosinGuide,
            ammo: function () { var s = heldAmmo(player); return s ? { ammo:s.ammo, capacity:s.capacity, reloading:s.reloadRemaining>0, remainingMs:s.reloadRemaining, stage:s.reloadStage } : null; }
        };
    })();

    runtime.progressionBalance18 = {
        intermission: waveIntermissionType
    };

    /* v2.0 iPadOS / iOS Safari Double-Tap & Pinch Anti-Zoom Guard */
    (function installIpadAntiZoom20() {
        if (typeof document === 'undefined' || typeof window === 'undefined') return;
        function isTextEditable(node) {
            if (!node || !node.tagName) return false;
            var tag = node.tagName.toUpperCase();
            if (tag === 'TEXTAREA' || tag === 'SELECT') return true;
            if (tag === 'INPUT') {
                var tp = String(node.type || 'text').toLowerCase();
                return tp !== 'button' && tp !== 'checkbox' && tp !== 'radio' && tp !== 'range' && tp !== 'submit';
            }
            return !!node.isContentEditable;
        }
        function blockGesture(e) {
            if (e && e.cancelable) e.preventDefault();
        }
        document.addEventListener('gesturestart', blockGesture, { passive: false });
        document.addEventListener('gesturechange', blockGesture, { passive: false });
        document.addEventListener('gestureend', blockGesture, { passive: false });
        document.addEventListener('dblclick', function (e) {
            if (!isTextEditable(e.target) && e.cancelable) e.preventDefault();
        }, { passive: false });

        var lastTapTime = 0, lastTapX = 0, lastTapY = 0;
        document.addEventListener('touchend', function (e) {
            if (!e || e.touches.length > 0 || !e.changedTouches || e.changedTouches.length !== 1) return;
            var target = e.target;
            if (isTextEditable(target)) return;
            var now = performance.now ? performance.now() : Date.now();
            var touch = e.changedTouches[0];
            var dt = now - lastTapTime;
            var distTap = Math.hypot(touch.clientX - lastTapX, touch.clientY - lastTapY);
            lastTapTime = now;
            lastTapX = touch.clientX;
            lastTapY = touch.clientY;
            if (dt > 0 && dt <= 320 && distTap <= 56 && e.cancelable) {
                e.preventDefault();
                /* Preserve rapid double-tap clicks on standard UI controls without triggering Safari zoom */
                var inTouchPad = target && target.closest && target.closest('#mobile-controls, .custom-shortcut-button, #sisu-reload-btn');
                if (!inTouchPad && target && target.closest) {
                    var clickable = target.closest('button, a, [role="button"], .menu-btn, .shop-card, .trial-card, .inv-slot, .hud-tool-btn, .wiki-tab, .dk-section-tab');
                    if (clickable && typeof clickable.click === 'function' && !clickable.disabled) {
                        clickable.click();
                    }
                }
            }
        }, { passive: false });
    })();
});
