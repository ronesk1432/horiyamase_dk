/* Settings, graphics preview, run setup, and keybindings */

/* --- src/ui/settings-and-controls.js --- */
/* ui/settings-and-controls.js — Settings state, presets, display/fullscreen, and weapon graphics UI. */
'use strict';

var runSetupReturnScreen = 'start';
var runSetupWeaponListBuilt = false;
var weaponFxCategoriesBuilt = false;
var gfxPreviewWeaponListBuilt = false;
var gfxPreviewBiomeListBuilt = false;
var gfxPreviewRaf = 0;
var gfxPreviewLastMs = 0;
var gfxPreviewFpsSmoothed = 60;
var gfxPreviewFocusKey = '';
var gfxPreviewSimScene = null;

var RUN_MODIFIER_PRESETS_185 = {
    standard: {
        preset: 'standard',
        enemyCountPct: 100,
        enemyHpPct: 100,
        enemySpeedPct: 100,
        eliteRatePct: 100,
        weaponDamagePct: 100,
        attackSpeedPct: 100,
        playerHpPct: 100,
        coinRatePct: 100,
        dropRatePct: 100,
        varietyRatePct: 100,
        shopEvery: 5,
        startWeapon: 'rustPistol'
    },
    explorer: {
        preset: 'explorer',
        enemyCountPct: 80,
        enemyHpPct: 75,
        enemySpeedPct: 90,
        eliteRatePct: 60,
        weaponDamagePct: 125,
        attackSpeedPct: 115,
        playerHpPct: 150,
        coinRatePct: 150,
        dropRatePct: 150,
        varietyRatePct: 160,
        shopEvery: 4,
        startWeapon: 'rustPistol'
    },
    swarm: {
        preset: 'swarm',
        enemyCountPct: 185,
        enemyHpPct: 85,
        enemySpeedPct: 110,
        eliteRatePct: 150,
        weaponDamagePct: 115,
        attackSpeedPct: 120,
        playerHpPct: 120,
        coinRatePct: 175,
        dropRatePct: 160,
        varietyRatePct: 175,
        shopEvery: 5,
        startWeapon: 'randomRare'
    },
    nightfall: {
        preset: 'nightfall',
        enemyCountPct: 145,
        enemyHpPct: 165,
        enemySpeedPct: 120,
        eliteRatePct: 220,
        weaponDamagePct: 100,
        attackSpeedPct: 100,
        playerHpPct: 100,
        coinRatePct: 150,
        dropRatePct: 125,
        varietyRatePct: 200,
        shopEvery: 5,
        startWeapon: 'rustPistol'
    },
    treasure: {
        preset: 'treasure',
        enemyCountPct: 125,
        enemyHpPct: 115,
        enemySpeedPct: 100,
        eliteRatePct: 180,
        weaponDamagePct: 135,
        attackSpeedPct: 125,
        playerHpPct: 125,
        coinRatePct: 300,
        dropRatePct: 250,
        varietyRatePct: 350,
        shopEvery: 3,
        startWeapon: 'randomLegendary'
    }
};

var RUN_MODIFIER_SLIDERS_185 = [
    { key: 'enemyCountPct', rangeId: 'run-enemy-count-range', inputId: 'run-enemy-count-input', min: 25, max: 300, icon: 'configEnemyCount' },
    { key: 'enemyHpPct', rangeId: 'run-enemy-hp-range', inputId: 'run-enemy-hp-input', min: 25, max: 500, icon: 'configEnemyHp' },
    { key: 'enemySpeedPct', rangeId: 'run-enemy-speed-range', inputId: 'run-enemy-speed-input', min: 50, max: 200, icon: 'configEnemySpeed' },
    { key: 'eliteRatePct', rangeId: 'run-elite-rate-range', inputId: 'run-elite-rate-input', min: 0, max: 400, icon: 'configEliteRate' },
    { key: 'weaponDamagePct', rangeId: 'run-weapon-damage-range', inputId: 'run-weapon-damage-input', min: 25, max: 500, icon: 'configDamage' },
    { key: 'attackSpeedPct', rangeId: 'run-attack-speed-range', inputId: 'run-attack-speed-input', min: 50, max: 300, icon: 'configAttackSpeed' },
    { key: 'playerHpPct', rangeId: 'run-player-hp-range', inputId: 'run-player-hp-input', min: 50, max: 300, icon: 'configVitality' },
    { key: 'coinRatePct', rangeId: 'run-coin-rate-range', inputId: 'run-coin-rate-input', min: 0, max: 500, icon: 'configCoin' },
    { key: 'dropRatePct', rangeId: 'run-drop-rate-range', inputId: 'run-drop-rate-input', min: 0, max: 400, icon: 'configSupply' },
    { key: 'varietyRatePct', rangeId: 'run-variety-rate-range', inputId: 'run-variety-rate-input', min: 50, max: 500, icon: 'configVariety' }
];

var CONFIG_ROW_ICON_MAP_185 = {
    'ui-color-mode-select': 'configUiColor',
    'ui-space-mode-select': 'configUiSpace',
    'ui-scale-range': 'configUiScale',
    'ui-scale-input': 'configUiScale',
    'text-scale-range': 'configTextScale',
    'text-scale-input': 'configTextScale',
    'graphics-weapon-glow-select': 'configWeaponGlow',
    'graphics-weapon-grow-select': 'configWeaponGrow',
    'graphics-lighting-select': 'configLighting',
    'graphics-snow-select': 'configSnow',
    'graphics-ambient-select': 'configAmbient',
    'graphics-glow-select': 'configEquipGlow',
    'graphics-particles-select': 'configParticles',
    'graphics-trails-select': 'configTrails',
    'graphics-auras-select': 'configAuras',
    'graphics-dmgnum-select': 'configDmgNum',
    'graphics-fps-select': 'configFps',
    'graphics-cache-select': 'configCache',
    'weapon-graphics-default-select': 'configSliders',
    'settings-resolution-select': 'configResolution',
    'camera-distance-select': 'configCameraZoom',
    'camera-follow-select': 'configCameraFollow',
    'screen-shake-select': 'configShake',
    'fullscreen-btn': 'configFullscreen',
    'pc-autoaim-select': 'configAim',
    'enemy-hp-select': 'configEnemyHud',
    'customize-controls-btn': 'configControls',
    'start-coins-input': 'configWallet',
    'open-run-setup-btn': 'configSliders',
    'sandbox-toggle-btn': 'configSandbox',
    'reset-settings-btn': 'configReset',
    'sfx-volume-select': 'configVolume',
    'sound-toggle-btn': 'configSound',
    'language-select': 'configLanguage',
    'run-enemy-count-range': 'configEnemyCount',
    'run-enemy-hp-range': 'configEnemyHp',
    'run-enemy-speed-range': 'configEnemySpeed',
    'run-elite-rate-range': 'configEliteRate',
    'run-weapon-damage-range': 'configDamage',
    'run-attack-speed-range': 'configAttackSpeed',
    'run-player-hp-range': 'configVitality',
    'run-start-weapon-select': 'configWeapon',
    'run-coin-rate-range': 'configCoin',
    'run-drop-rate-range': 'configSupply',
    'run-variety-rate-range': 'configVariety',
    'run-start-coins-input': 'configWallet',
    'run-shop-every-select': 'configShop'
};

function resize() {
    viewportWidth = innerWidth;
    viewportHeight = innerHeight;
    touchMode = matchMedia('(pointer: coarse)').matches;
    pixelRatio = Math.max(0.7, Math.min(2, (Number(devicePixelRatio) || 1) * renderScale));
    canvas.width = Math.max(320, Math.round(viewportWidth * pixelRatio));
    canvas.height = Math.max(240, Math.round(viewportHeight * pixelRatio));
    canvas.style.width = viewportWidth + 'px';
    canvas.style.height = viewportHeight + 'px';
    document.documentElement.style.setProperty('--dk-vw', viewportWidth + 'px');
    document.documentElement.style.setProperty('--dk-vh', viewportHeight + 'px');
    if (typeof runtime !== 'undefined' && runtime && runtime.uxNext && typeof runtime.uxNext.fit === 'function') runtime.uxNext.fit();
    ctx.imageSmoothingEnabled = true;
    if (typeof v18WakeMenuScene === 'function' && typeof v18MenuVisible === 'function' && v18MenuVisible())
        v18WakeMenuScene();
    if (typeof applyControlLayout === 'function' && runtimeSettings)
        requestAnimationFrame(applyControlLayout);
}

function isTouchDevice() {
    return touchMode;
}

function fullscreenElement() {
    return document.fullscreenElement || document.webkitFullscreenElement || null;
}

function syncFullscreenUI() {
    var active = !!fullscreenElement();
    var b = el('fullscreen-btn');
    if (b) b.textContent = active ? 'EXIT FULLSCREEN' : 'FULLSCREEN';
    var hb = el('hud-fullscreen-btn');
    if (hb) {
        hb.textContent = active ? '⊡' : '⛶';
        hb.title = active ? 'Exit Fullscreen (F11)' : 'Fullscreen (F11)';
    }
    resize();
}

function toggleFullscreen() {
    try {
        if (fullscreenElement()) {
            var exit = document.exitFullscreen || document.webkitExitFullscreen;
            if (exit) {
                var p = exit.call(document);
                if (p && p.catch) p.catch(function () {});
            }
        } else {
            var root = document.documentElement,
                req = root.requestFullscreen || root.webkitRequestFullscreen;
            if (req) {
                var p = req.call(root);
                if (p && p.catch) p.catch(function () {});
            } else showToast('FULLSCREEN NOT AVAILABLE', '#fff');
        }
    } catch (err) {
        showToast('FULLSCREEN NOT AVAILABLE', '#fff');
    }
    setTimeout(syncFullscreenUI, 60);
}

function resetInputState() {
    if (runtime.controlEditor) runtime.controlEditor.releaseAll();
    if (player) player.dashInputLock = false;
    Object.keys(keys).forEach(function (k) {
        keys[k] = false;
    });
    mouse.down = false;
    Object.keys(buttons).forEach(function (k) {
        buttons[k] = false;
    });
    joystick.active = false;
    joystick.x = 0;
    joystick.y = 0;
    joystick.id = null;
    var knob = el('joystick-knob');
    if (knob) knob.style.transform = 'translate(0,0)';
}

function handleVisibilityLoss() {
    resetInputState();
    var isCoop = typeof isOnlineCoop === 'function' && isOnlineCoop();
    if (
        !isCoop &&
        document.hidden &&
        gameActive &&
        !gamePaused &&
        !shopMode &&
        !inventoryOpen &&
        !controlsCustomizing
    ) {
        togglePause();
    }
}

function ensureRunModifiers185() {
    if (!runtimeSettings.runModifiers || typeof runtimeSettings.runModifiers !== 'object') {
        runtimeSettings.runModifiers = Object.assign({}, RUN_MODIFIER_PRESETS_185.standard);
    }
    return runtimeSettings.runModifiers;
}

var weaponIconThumbCache185 = Object.create(null);
function drawWeaponIconThumb185(w, canvasNode) {
    if (!w || !canvasNode) return;
    var cw = canvasNode.width, ch = canvasNode.height;
    var cached = weaponIconThumbCache185[w.id];
    if (!cached) {
        cached = document.createElement('canvas');
        cached.width = cw;
        cached.height = ch;
        var cg = cached.getContext('2d');
        var savedCtx = ctx;
        try {
            ctx = cg;
            cg.save();
            cg.translate(cw * 0.24, ch * 0.52);
            cg.scale(0.52, 0.52);
            drawHeldWeapon(w, true, true, {
                player: null,
                firearm: {},
                active: false,
                progress: 0,
                impact: 0,
                chargePull: 0,
                side: 1,
                tick: 0,
                displayOnly: true,
                floating: true,
                isThrust: false,
                meleeImpact: 0,
                released: false
            });
            cg.restore();
            weaponIconThumbCache185[w.id] = cached;
        } catch (err) {} finally {
            ctx = savedCtx;
        }
    }
    var g = canvasNode.getContext('2d');
    g.clearRect(0, 0, cw, ch);
    if (cached) g.drawImage(cached, 0, 0);
}

function renderWeaponGraphicsUI() {
    var grid = el('weapon-fx-grid');
    if (!grid || typeof WEAPON_DEFS === 'undefined') return;
    var catSelect = el('weapon-fx-category');
    if (catSelect && !weaponFxCategoriesBuilt) {
        weaponFxCategoriesBuilt = true;
        var cats = {};
        Object.keys(WEAPON_DEFS).forEach(function (id) {
            var c = WEAPON_DEFS[id] && WEAPON_DEFS[id].category;
            if (c) cats[c] = true;
        });
        Object.keys(cats).sort().forEach(function (c) {
            var opt = document.createElement('option');
            opt.value = c;
            opt.textContent = c;
            catSelect.appendChild(opt);
        });
    }

    var searchEl = el('weapon-fx-search');
    var catEl = el('weapon-fx-category');
    var rarEl = el('weapon-fx-rarity');
    var badgeEl = el('weapon-fx-override-count');
    var query = searchEl ? String(searchEl.value || '').trim().toLowerCase() : '';
    var catFilter = catEl ? String(catEl.value || '').trim().toUpperCase() : '';
    var rarFilter = rarEl ? String(rarEl.value || '').trim().toLowerCase() : '';
    var map = (runtimeSettings && runtimeSettings.weaponGraphics) || {};
    var defLevel = (runtimeSettings && runtimeSettings.weaponGraphicsDefault) || 'max';

    var ids = Object.keys(WEAPON_DEFS);
    var overrideCount = 0;
    ids.forEach(function (id) {
        if (map[id] === 'max' || map[id] === 'reduced' || map[id] === 'minimal') overrideCount++;
    });
    if (badgeEl) {
        badgeEl.textContent = overrideCount + (overrideCount === 1 ? ' OVERRIDE' : ' OVERRIDES');
    }
    var detailsEl = el('weapon-fx-details');
    if (detailsEl) {
        if (!detailsEl.dataset.lazyBound) {
            detailsEl.dataset.lazyBound = '1';
            detailsEl.addEventListener('toggle', function () {
                if (detailsEl.open) renderWeaponGraphicsUI();
            });
        }
        if (!detailsEl.open) return;
    }

    var rarityOrder = { mythical: 0, legendary: 1, epic: 2, rare: 3, uncommon: 4, common: 5 };
    ids.sort(function (a, b) {
        var wa = WEAPON_DEFS[a], wb = WEAPON_DEFS[b];
        var ra = rarityOrder[wa.rarity] != null ? rarityOrder[wa.rarity] : 9;
        var rb = rarityOrder[wb.rarity] != null ? rarityOrder[wb.rarity] : 9;
        if (ra !== rb) return ra - rb;
        return String(wa.name || a).localeCompare(String(wb.name || b));
    });

    var filtered = ids.filter(function (id) {
        var w = WEAPON_DEFS[id];
        if (!w) return false;
        if (catFilter && String(w.category || '').toUpperCase() !== catFilter) return false;
        if (rarFilter && String(w.rarity || '').toLowerCase() !== rarFilter) return false;
        if (query) {
            var hay = (String(w.name || '') + ' ' + String(w.id || '') + ' ' + String(w.rarity || '') + ' ' + String(w.category || '')).toLowerCase();
            if (hay.indexOf(query) === -1) return false;
        }
        return true;
    });

    var filterSignature = filtered.join(',');
    if (grid.dataset.filterSignature === filterSignature && grid.children.length === filtered.length && filtered.length > 0) {
        Array.prototype.forEach.call(grid.children, function (card, idx) {
            var id = filtered[idx];
            var w = WEAPON_DEFS[id];
            if (!w) return;
            var override = map[id] || 'auto';
            var hasOverride = override === 'max' || override === 'reduced' || override === 'minimal';
            var effective = hasOverride ? override : defLevel;
            card.classList.toggle('has-override', hasOverride);
            var sub = card.querySelector('.weapon-fx-meta small');
            if (sub) {
                sub.textContent = String(w.rarity || 'common').toUpperCase() + ' · ' + String(w.category || 'WEAPON').toUpperCase() + ' · ' + (hasOverride ? 'OVERRIDE: ' + effective.toUpperCase() : 'DEFAULT (' + defLevel.toUpperCase() + ')');
            }
            var sel = card.querySelector('select.weapon-fx-select');
            if (sel) {
                if (sel.options[0]) sel.options[0].textContent = 'DEFAULT (' + defLevel.toUpperCase() + ')';
                sel.value = override;
            }
        });
        return;
    }
    grid.dataset.filterSignature = filterSignature;
    grid.innerHTML = '';
    if (!filtered.length) {
        var empty = document.createElement('div');
        empty.className = 'setting-note';
        empty.style.gridColumn = '1 / -1';
        empty.textContent = 'No matching weapons.';
        grid.appendChild(empty);
        return;
    }

    var frag = document.createDocumentFragment();
    filtered.forEach(function (id) {
        var w = WEAPON_DEFS[id];
        var override = map[id] || 'auto';
        var hasOverride = override === 'max' || override === 'reduced' || override === 'minimal';
        var effective = hasOverride ? override : defLevel;
        var card = document.createElement('div');
        card.className = 'weapon-fx-card' + (hasOverride ? ' has-override' : '');
        card.setAttribute('data-rarity', w.rarity || 'common');

        var artWrap = document.createElement('div');
        artWrap.className = 'weapon-fx-art';
        var iconCanvas = document.createElement('canvas');
        iconCanvas.width = 48;
        iconCanvas.height = 48;
        artWrap.appendChild(iconCanvas);
        drawWeaponIconThumb185(w, iconCanvas);

        var meta = document.createElement('div');
        meta.className = 'weapon-fx-meta';
        var title = document.createElement('strong');
        title.textContent = w.name || w.id;
        var sub = document.createElement('small');
        sub.textContent = String(w.rarity || 'common').toUpperCase() + ' · ' + String(w.category || 'WEAPON').toUpperCase() + ' · ' + (hasOverride ? 'OVERRIDE: ' + effective.toUpperCase() : 'DEFAULT (' + defLevel.toUpperCase() + ')');
        meta.appendChild(title);
        meta.appendChild(sub);

        var sel = document.createElement('select');
        sel.className = 'weapon-fx-select';
        sel.setAttribute('aria-label', (w.name || w.id) + ' effect level');
        [
            ['auto', 'DEFAULT (' + defLevel.toUpperCase() + ')'],
            ['max', 'MAX EFFECTS'],
            ['reduced', 'REDUCED'],
            ['minimal', 'MINIMAL']
        ].forEach(function (pair) {
            var opt = document.createElement('option');
            opt.value = pair[0];
            opt.textContent = pair[1];
            if (override === pair[0]) opt.selected = true;
            sel.appendChild(opt);
        });
        sel.addEventListener('change', function () {
            if (runtime.weapons && typeof runtime.weapons.setEffectLevel === 'function') {
                runtime.weapons.setEffectLevel(id, this.value);
            }
            var pvSel = el('graphics-preview-weapon-select');
            if (pvSel && WEAPON_DEFS[id]) {
                populatePreviewSelects185();
                pvSel.value = id;
                equipShowcaseWeapon185(id);
            }
            renderWeaponGraphicsUI();
            syncConfigurationIcons185();
            syncGraphicsPreviewPills185();
        });

        card.addEventListener('click', function (e) {
            if (e.target === sel) return;
            var pvSel = el('graphics-preview-weapon-select');
            if (pvSel) {
                populatePreviewSelects185();
                pvSel.value = id;
                equipShowcaseWeapon185(id);
            }
        });

        card.appendChild(artWrap);
        card.appendChild(meta);
        card.appendChild(sel);
        frag.appendChild(card);
    });
    grid.appendChild(frag);
    if (runtime.i18n181 && typeof runtime.i18n181.apply === "function") {
        runtime.i18n181.apply(el("weapon-fx-details") || grid);
    }
}

/* --- src/ui/graphics-preview.js --- */
/* ui/graphics-preview.js — Configuration icons and live dungeon graphics preview. */
'use strict';

/* ============================================================================
 * UNIFIED CONFIGURATION ICONS ACROSS ALL SETTINGS & EXPEDITION SETUP OPTIONS
 * ============================================================================ */
function resolveRowIconType185(row) {
    if (!row) return 'configCog';
    var existing = row.getAttribute('data-config-icon');
    if (existing) return existing;
    var controls = row.querySelectorAll('select, input, button');
    for (var i = 0; i < controls.length; i++) {
        var cid = controls[i].id;
        if (cid && CONFIG_ROW_ICON_MAP_185[cid]) {
            row.setAttribute('data-config-icon', CONFIG_ROW_ICON_MAP_185[cid]);
            return CONFIG_ROW_ICON_MAP_185[cid];
        }
    }
    var focusKey = row.getAttribute('data-gfx-focus');
    if (focusKey) {
        var focusMap = {
            weaponGlow: 'configWeaponGlow',
            weaponGrow: 'configWeaponGrow',
            lighting: 'configLighting',
            snow: 'configSnow',
            ambient: 'configAmbient',
            glow: 'configEquipGlow',
            particles: 'configParticles',
            trails: 'configTrails',
            auras: 'configAuras',
            dmgnum: 'configDmgNum',
            fps: 'configFps',
            cache: 'configCache',
            weaponDefault: 'configSliders'
        };
        if (focusMap[focusKey]) {
            row.setAttribute('data-config-icon', focusMap[focusKey]);
            return focusMap[focusKey];
        }
    }
    row.setAttribute('data-config-icon', 'configCog');
    return 'configCog';
}

function evaluateRowConfigState185(row) {
    var ctrl = row.querySelector('select, input[type="number"], input[type="range"], button');
    if (!ctrl) return 'active';
    var id = ctrl.id;
    if (id === 'ui-color-mode-select') return (runtimeSettings.uiColorMode && runtimeSettings.uiColorMode !== 'default') ? 'modified' : 'active';
    if (id === 'ui-space-mode-select') return (runtimeSettings.uiSpaceMode && runtimeSettings.uiSpaceMode !== 'normal') ? 'modified' : 'active';
    if (id === 'graphics-lighting-select') return runtimeSettings.graphicsLighting ? 'active' : 'off';
    if (id === 'graphics-snow-select') return runtimeSettings.graphicsSnow ? 'active' : 'off';
    if (id === 'graphics-ambient-select') return runtimeSettings.graphicsAmbient ? 'active' : 'off';
    if (id === 'graphics-glow-select') return runtimeSettings.graphicsGlow ? 'active' : 'off';
    if (id === 'graphics-cache-select') return runtimeSettings.graphicsSpriteCache !== false ? 'active' : 'off';
    if (id === 'graphics-weapon-glow-select') return runtimeSettings.graphicsWeaponGlow === 'off' ? 'off' : runtimeSettings.graphicsWeaponGlow === 'reduced' ? 'modified' : 'active';
    if (id === 'graphics-weapon-grow-select') return runtimeSettings.graphicsWeaponGrow === 'off' ? 'off' : runtimeSettings.graphicsWeaponGrow === 'reduced' ? 'modified' : 'active';
    if (id === 'graphics-particles-select') return runtimeSettings.graphicsParticles === 'off' ? 'off' : runtimeSettings.graphicsParticles === 'reduced' ? 'modified' : 'active';
    if (id === 'graphics-trails-select') return runtimeSettings.graphicsTrails === 'off' ? 'off' : (runtimeSettings.graphicsTrails === 'reduced' || runtimeSettings.graphicsTrails === 'lowfps') ? 'modified' : 'active';
    if (id === 'graphics-auras-select') return runtimeSettings.graphicsWeaponAuras === 'minimal' ? 'off' : runtimeSettings.graphicsWeaponAuras === 'reduced' ? 'modified' : 'active';
    if (id === 'graphics-dmgnum-select') return runtimeSettings.graphicsDamageNumbers === 'off' ? 'off' : runtimeSettings.graphicsDamageNumbers === 'crits' ? 'modified' : 'active';
    if (id === 'weapon-graphics-default-select') return runtimeSettings.weaponGraphicsDefault === 'minimal' ? 'off' : runtimeSettings.weaponGraphicsDefault === 'reduced' ? 'modified' : 'active';
    if (id === 'enemy-hp-select') return runtimeSettings.showEnemyHP ? 'active' : 'off';
    if (id === 'pc-autoaim-select') return runtimeSettings.pcAutoAim ? 'active' : 'off';
    if (id === 'sandbox-toggle-btn') return runtimeSettings.sandboxEnabled ? 'modified' : 'off';
    if (id === 'sound-toggle-btn') return !audio.muted ? 'active' : 'off';
    if (id.indexOf('run-') === 0) {
        if (ctrl.type === 'range' || ctrl.type === 'number') {
            var v = Number(ctrl.value);
            if (id === 'run-start-coins-input') return v > 0 ? 'modified' : 'active';
            return v !== 100 ? 'modified' : 'active';
        }
        if (id === 'run-start-weapon-select') return ctrl.value !== 'rustPistol' ? 'modified' : 'active';
        if (id === 'run-shop-every-select') return Number(ctrl.value) !== 5 ? 'modified' : 'active';
    }
    return 'active';
}

function installConfigurationIcons185() {
    if (typeof createStatIcon !== 'function') return;

    // 1. Attach unified configuration icon badges to ALL .setting-row elements in #settings-screen and #run-setup-screen
    var rows = document.querySelectorAll('#settings-screen .setting-row, #run-setup-screen .setting-row');
    Array.prototype.forEach.call(rows, function (row) {
        var labelEl = row.querySelector(':scope > span:first-child, :scope > label:first-child');
        if (!labelEl) return;
        if (!labelEl.classList.contains('run-config-label-with-icon')) {
            var iconType = resolveRowIconType185(row);
            labelEl.classList.add('run-config-label-with-icon');

            var copyWrap = document.createElement('span');
            copyWrap.className = 'run-config-copy';
            while (labelEl.firstChild) {
                copyWrap.appendChild(labelEl.firstChild);
            }

            var badge = document.createElement('span');
            badge.className = 'run-config-icon-badge';
            badge.setAttribute('aria-hidden', 'true');
            badge.appendChild(createStatIcon(iconType, 20));

            labelEl.appendChild(badge);
            labelEl.appendChild(copyWrap);
        }

        var focusKey = row.getAttribute('data-gfx-focus');
        if (focusKey && !row.dataset.gfxHoverBound) {
            row.dataset.gfxHoverBound = '1';
            row.addEventListener('pointerenter', function () {
                gfxPreviewFocusKey = focusKey;
                updateGraphicsFocusNote185(focusKey);
            });
            row.addEventListener('pointerleave', function () {
                if (gfxPreviewFocusKey === focusKey) {
                    gfxPreviewFocusKey = '';
                    updateGraphicsFocusNote185('');
                }
            });
        }
    });

    // 2. Attach configuration icons to section headings in #run-setup-screen and #settings-screen
    var headingIcons = [
        ['run-setup-enemies-heading', 'configEnemyCount'],
        ['run-setup-combat-heading', 'configDamage'],
        ['run-setup-economy-heading', 'configCoin']
    ];
    headingIcons.forEach(function (pair) {
        var h = el(pair[0]);
        if (h && !h.classList.contains('has-stat-icon')) {
            h.classList.add('has-stat-icon');
            h.insertBefore(createStatIcon(pair[1], 18), h.firstChild);
        }
    });

    var panelHeadings = [
        ['#dk-settings-panel-gameplay > h3', 'configControls'],
        ['#dk-settings-panel-display > h3', 'configResolution'],
        ['#dk-settings-panel-audio > h3', 'configVolume'],
        ['#dk-settings-panel-language > h3', 'configLanguage']
    ];
    panelHeadings.forEach(function (pair) {
        var h = document.querySelector(pair[0]);
        if (h && !h.classList.contains('has-stat-icon')) {
            h.classList.add('has-stat-icon');
            h.insertBefore(createStatIcon(pair[1], 18), h.firstChild);
        }
    });

    var wfxSummary = el('weapon-fx-summary');
    if (wfxSummary && !wfxSummary.classList.contains('has-stat-icon')) {
        wfxSummary.classList.add('has-stat-icon');
        var titleWrap = document.createElement('span');
        titleWrap.className = 'weapon-fx-summary-title';
        titleWrap.appendChild(createStatIcon('configSliders', 18));
        var firstNode = wfxSummary.firstChild;
        if (firstNode && firstNode.nodeType === 3) {
            titleWrap.appendChild(firstNode);
            wfxSummary.insertBefore(titleWrap, wfxSummary.firstChild);
        }
    }

    syncConfigurationIcons185();
}

function syncConfigurationIcons185() {
    var rows = document.querySelectorAll('#settings-screen .setting-row, #run-setup-screen .setting-row');
    Array.prototype.forEach.call(rows, function (row) {
        var badge = row.querySelector('.run-config-icon-badge');
        if (!badge) return;
        var st = evaluateRowConfigState185(row);
        badge.classList.toggle('is-active', st === 'active');
        badge.classList.toggle('is-modified', st === 'modified');
        badge.classList.toggle('is-off', st === 'off');
    });
}

function updateGraphicsFocusNote185(key) {
    var note = el('graphics-preview-focus-note');
    if (!note) return;
    var descriptions = {
        weaponGlow: 'SHOWCASING WEAPON GLOW: Watch the luminous halo on the knight’s held weapon, flying projectiles, and sanctuary rings.',
        weaponGrow: 'SHOWCASING WEAPON GROW & PULSE: Watch how weapon rays, rings, and cast blooms dynamically expand in combat.',
        lighting: 'SHOWCASING LIGHTING: Watch the real dungeon torch light cone around the knight, prop lamps, colored haze, and dark vignette.',
        snow: 'SHOWCASING SNOW: Watch the real Night Winter falling snow and wind gusts sweep across the arena.',
        ambient: 'SHOWCASING AMBIENT PARTICLES: Watch the drifting biome embers, spores, and floor glints.',
        glow: 'SHOWCASING EQUIPMENT GLOW: Watch the glow around coins, mana stars, and dungeon braziers/lanterns.',
        particles: 'SHOWCASING COMBAT PARTICLES: Watch hit sparks and elemental bursts fly off enemies when struck.',
        trails: 'SHOWCASING PROJECTILE TRAILS: Watch projectile motion ribbons streak behind every shot.',
        auras: 'SHOWCASING WEAPON CAST AURAS & BLOOMS: Watch sanctuary dials, cast rings, and floating weapons in real time.',
        dmgnum: 'SHOWCASING DAMAGE NUMBERS: Watch real floating damage numbers and critical callouts pop above enemies.',
        fps: 'SHOWCASING TARGET FPS: Caps frame presentation rate while gameplay physics run at a locked 60Hz.',
        cache: 'SHOWCASING ZERO-LOSS TILE CACHE: Pre-bakes glowing projectiles and sanctuaries into fast offscreen GPU tiles.',
        weaponDefault: 'SHOWCASING DEFAULT WEAPON EFFECTS: Sets the baseline effect density across your arsenal.'
    };
    var rawNote = descriptions[key] || "Toggle any option to see how the dungeon and weapons look in real time.";
    note.textContent = (runtime.i18n181 && typeof runtime.i18n181.translate === "function") ? runtime.i18n181.translate(rawNote) : rawNote;
}

function syncGraphicsPreviewPills185() {
    var box = el('graphics-preview-pills');
    if (!box) return;
    var items = [
        {
            label: 'WEAPON GLOW: ' + String(runtimeSettings.graphicsWeaponGlow || 'full').toUpperCase(),
            state: runtimeSettings.graphicsWeaponGlow === 'off' ? 'off' : runtimeSettings.graphicsWeaponGlow === 'reduced' ? 'reduced' : 'on',
            cycle: function () {
                var cur = runtimeSettings.graphicsWeaponGlow || 'full';
                runtimeSettings.graphicsWeaponGlow = cur === 'full' ? 'reduced' : cur === 'reduced' ? 'off' : 'full';
                graphicsApply();
            }
        },
        {
            label: 'WEAPON GROW: ' + String(runtimeSettings.graphicsWeaponGrow || 'on').toUpperCase(),
            state: runtimeSettings.graphicsWeaponGrow === 'off' ? 'off' : runtimeSettings.graphicsWeaponGrow === 'reduced' ? 'reduced' : 'on',
            cycle: function () {
                var cur = runtimeSettings.graphicsWeaponGrow || 'on';
                runtimeSettings.graphicsWeaponGrow = cur === 'on' ? 'reduced' : cur === 'reduced' ? 'off' : 'on';
                graphicsApply();
            }
        },
        {
            label: 'LIGHTING: ' + (runtimeSettings.graphicsLighting ? 'ON' : 'OFF'),
            state: runtimeSettings.graphicsLighting ? 'on' : 'off',
            cycle: function () {
                runtimeSettings.graphicsLighting = !runtimeSettings.graphicsLighting;
                graphicsApply();
            }
        },
        {
            label: 'SNOW: ' + (runtimeSettings.graphicsSnow ? 'ON' : 'OFF'),
            state: runtimeSettings.graphicsSnow ? 'on' : 'off',
            cycle: function () {
                runtimeSettings.graphicsSnow = !runtimeSettings.graphicsSnow;
                graphicsApply();
            }
        },
        {
            label: 'TRAILS: ' + (runtimeSettings.graphicsTrails === 'lowfps' ? 'LOW FPS' : String(runtimeSettings.graphicsTrails || 'full').toUpperCase()),
            state: runtimeSettings.graphicsTrails === 'off' ? 'off' : (runtimeSettings.graphicsTrails === 'reduced' || runtimeSettings.graphicsTrails === 'lowfps') ? 'reduced' : 'on',
            cycle: function () {
                var cur = runtimeSettings.graphicsTrails || 'full';
                runtimeSettings.graphicsTrails = cur === 'full' ? 'reduced' : cur === 'reduced' ? 'lowfps' : cur === 'lowfps' ? 'off' : 'full';
                graphicsApply();
            }
        },
        {
            label: 'AURAS: ' + String(runtimeSettings.graphicsWeaponAuras || 'full').toUpperCase(),
            state: runtimeSettings.graphicsWeaponAuras === 'minimal' ? 'off' : runtimeSettings.graphicsWeaponAuras === 'reduced' ? 'reduced' : 'on',
            cycle: function () {
                var cur = runtimeSettings.graphicsWeaponAuras || 'full';
                runtimeSettings.graphicsWeaponAuras = cur === 'full' ? 'reduced' : cur === 'reduced' ? 'minimal' : 'full';
                graphicsApply();
            }
        },
        {
            label: 'PARTICLES: ' + String(runtimeSettings.graphicsParticles || 'full').toUpperCase(),
            state: runtimeSettings.graphicsParticles === 'off' ? 'off' : runtimeSettings.graphicsParticles === 'reduced' ? 'reduced' : 'on',
            cycle: function () {
                var cur = runtimeSettings.graphicsParticles || 'full';
                runtimeSettings.graphicsParticles = cur === 'full' ? 'reduced' : cur === 'reduced' ? 'off' : 'full';
                graphicsApply();
            }
        },
        {
            label: 'DMG TEXT: ' + String(runtimeSettings.graphicsDamageNumbers || 'full').toUpperCase(),
            state: runtimeSettings.graphicsDamageNumbers === 'off' ? 'off' : runtimeSettings.graphicsDamageNumbers === 'crits' ? 'reduced' : 'on',
            cycle: function () {
                var cur = runtimeSettings.graphicsDamageNumbers || 'full';
                runtimeSettings.graphicsDamageNumbers = cur === 'full' ? 'crits' : cur === 'crits' ? 'off' : 'full';
                graphicsApply();
            }
        }
    ];
    box.innerHTML = '';
    items.forEach(function (item) {
        var pill = document.createElement('button');
        pill.type = 'button';
        pill.className = 'dk-gfx-pill is-' + item.state;
        var tr = runtime.i18n181 && typeof runtime.i18n181.translate === "function" ? runtime.i18n181.translate : function (x) { return x; };
        pill.textContent = tr(item.label);
        pill.title = 'Click to toggle ' + item.label.split(':')[0];
        pill.addEventListener('click', item.cycle);
        box.appendChild(pill);
    });
}

/* ============================================================================
 * REAL-GAME LIVE COMBAT SHOWCASE ENGINE (#graphics-preview-canvas)
 * Runs the actual Dungeon Knight world renderer (drawGame), real Player,
 * real Enemies, real Weapons, real BiomeProps/Obstacles/Pickups, and real
 * Weather/Lighting on an isolated stage.
 * ============================================================================ */
function populatePreviewSelects185() {
    var wSel = el('graphics-preview-weapon-select');
    if (wSel && typeof WEAPON_DEFS !== 'undefined' && !gfxPreviewWeaponListBuilt) {
        gfxPreviewWeaponListBuilt = true;
        var currentVal = wSel.value || 'chronoPendulum';
        wSel.innerHTML = '';
        var featuredIds = ['crimsonLaser', 'cobaltLaser', 'chronoPendulum', 'dawnstarCannon', 'seraphOrrery', 'rrharall', 'heavenfallBallista', 'moonGardenReliquary', 'astralChoir', 'eclipseBow', 'riftRail', 'crowncrusher'];
        var featGroup = document.createElement('optgroup');
        featGroup.label = 'RETURNED LEGENDS & MYTHICS';
        featuredIds.forEach(function (id) {
            if (!WEAPON_DEFS[id]) return;
            var opt = document.createElement('option');
            opt.value = id;
            opt.textContent = WEAPON_DEFS[id].name;
            featGroup.appendChild(opt);
        });
        wSel.appendChild(featGroup);

        var allGroup = document.createElement('optgroup');
        allGroup.label = 'ALL ARSENAL WEAPONS';
        Object.keys(WEAPON_DEFS).sort(function (a, b) {
            return String(WEAPON_DEFS[a].name || a).localeCompare(String(WEAPON_DEFS[b].name || b));
        }).forEach(function (id) {
            if (featuredIds.indexOf(id) >= 0) return;
            var w = WEAPON_DEFS[id];
            if (!w) return;
            var opt = document.createElement('option');
            opt.value = id;
            opt.textContent = w.name + ' · ' + String(w.rarity || 'common').toUpperCase();
            allGroup.appendChild(opt);
        });
        wSel.appendChild(allGroup);
        wSel.value = WEAPON_DEFS[currentVal] ? currentVal : 'chronoPendulum';
    }

    var bSel = el('graphics-preview-biome-select');
    if (bSel && typeof BIOMES !== 'undefined' && !gfxPreviewBiomeListBuilt) {
        gfxPreviewBiomeListBuilt = true;
        var curB = bSel.value || 'frost';
        bSel.innerHTML = '';
        var liveOpt = document.createElement('option');
        liveOpt.value = 'liveRun';
        liveOpt.textContent = 'CURRENT LIVE RUN (WHEN IN GAME)';
        bSel.appendChild(liveOpt);

        BIOMES.forEach(function (b) {
            var opt = document.createElement('option');
            opt.value = b.hazard;
            opt.textContent = b.name + ' · ' + String(b.hazard || '').toUpperCase();
            bSel.appendChild(opt);
        });
        bSel.value = curB;
    }
}

function findBiomeByHazard185(hazard) {
    if (typeof BIOMES === 'undefined' || !BIOMES.length) return null;
    for (var i = 0; i < BIOMES.length; i++) {
        if (BIOMES[i].hazard === hazard) return BIOMES[i];
    }
    return BIOMES[0];
}

function spawnShowcaseEnemies185(sc) {
    if (!sc || typeof Enemy !== 'function') return;
    var b = sc.biome || BIOMES[0];
    var eType1 = (b && b.enemy && ENEMY_BASE[b.enemy]) ? b.enemy : 'chaser';
    var eType2 = (b && b.enemy2 && ENEMY_BASE[b.enemy2]) ? b.enemy2 : 'shooter';
    var spots = [
        { x: 145, y: -38, type: eType1, elite: true },
        { x: 175, y: 36, type: eType2, elite: false },
        { x: 110, y: 52, type: eType1, elite: false },
        { x: -155, y: -28, type: eType2, elite: false }
    ];
    sc.enemies = [];
    spots.forEach(function (sp) {
        var e = new Enemy(sp.x, sp.y, sp.type, { elite: sp.elite });
        e.maxHp = sp.elite ? 520 : 320;
        e.hp = e.maxHp;
        sc.enemies.push(e);
    });
}

function buildShowcaseBiomeStage185(sc, hazard) {
    sc.biome = findBiomeByHazard185(hazard) || BIOMES[0];
    sc.biomeProps = [];
    sc.obstacles = [];
    sc.pickups = [];
    sc.hazards = [];
    sc.bullets = [];
    sc.slashes = [];
    sc.effects = [];
    sc.particles = [];
    sc.dyingEnemies = [];
    sc.pendingShots = [];
    sc.totems = [];
    if (typeof BiomeProp === 'function') {
        var propKind = (sc.biome && sc.biome.prop) || 'iceCrate';
        sc.biomeProps.push(new BiomeProp(-135, -62, propKind));
        sc.biomeProps.push(new BiomeProp(150, -64, propKind));
    }
    if (typeof Obstacle === 'function') {
        sc.obstacles.push(new Obstacle(-165, 58, 36, 36));
        sc.obstacles.push(new Obstacle(185, 62, 36, 36));
    }
    if (typeof Pickup === 'function') {
        sc.pickups.push(new Pickup(-32, 68, 'coin', 5));
        sc.pickups.push(new Pickup(28, 68, 'mana', 10));
    }
    spawnShowcaseEnemies185(sc);
    sc.floorCache.key = '';
    sc.lightCache.key = '';
}

function equipShowcaseWeapon185(weaponId) {
    if (!gfxPreviewSimScene || !gfxPreviewSimScene.player || typeof weaponCopy !== 'function') return;
    var sc = gfxPreviewSimScene;
    var wId = (typeof WEAPON_DEFS !== 'undefined' && WEAPON_DEFS[weaponId]) ? weaponId : 'chronoPendulum';
    var w = weaponCopy(wId);
    w.level = 3;
    sc.player.inventory = [w];
    sc.player.weaponIndex = 0;
    sc.player.weapon = w;
    sc.player.mana = sc.player.maxMana = 200;
    sc.player.lastShot = -10000;
    sc.hazards.length = 0;
    sc.bullets.length = 0;
    sc.slashes.length = 0;
    sc.pendingShots.length = 0;
    if (typeof sc.player.formatWeaponSwapCallout === 'function') {
        sc.player.weaponSwapCallout = {
            text: sc.player.formatWeaponSwapCallout(w),
            timer: 56,
            maxTimer: 56,
            color: (typeof RARITY_COLORS !== 'undefined' && RARITY_COLORS[w.rarity]) || '#f3d488'
        };
    }
}

function ensureRealGameShowcase185() {
    if (gfxPreviewSimScene) return gfxPreviewSimScene;
    var p = new Player(-60, 0);
    p.maxHp = 20;
    p.hp = 20;
    p.maxArmor = 10;
    p.armor = 10;
    p.maxMana = 200;
    p.mana = 200;
    if (typeof ITEM_DEFS !== 'undefined' && ITEM_DEFS.cloudBottle && typeof ITEM_DEFS.cloudBottle.apply === 'function') {
        ITEM_DEFS.cloudBottle.apply(p);
    }
    if (typeof weaponCopy === 'function') {
        p.floating = [weaponCopy('bladeStaff'), weaponCopy('emberWand')];
    }
    gfxPreviewSimScene = {
        player: p,
        enemies: [],
        dyingEnemies: [],
        bullets: [],
        slashes: [],
        particles: [],
        effects: [],
        pickups: [],
        obstacles: [],
        hazards: [],
        biomeProps: [],
        totems: [],
        pendingShots: [],
        biome: (typeof BIOMES !== 'undefined' && BIOMES[0]) || null,
        camera: { x: -280, y: -118 },
        visualTick: 0,
        visualTimeMs: 0,
        gameTimeMs: 1000,
        stepAccumulatorMs: 0,
        pointerActive: false,
        pointerWorldX: 120,
        pointerWorldY: 0,
        floorCache: { surface: document.createElement('canvas'), key: '', x: 0, y: 0, w: 0, h: 0, scale: 1 },
        lightCache: { key: '', lamp: null, prop: null, haze: null, vignette: null, mist: null }
    };
    var bSel = el('graphics-preview-biome-select');
    var wSel = el('graphics-preview-weapon-select');
    var bHazard = (bSel && bSel.value && bSel.value !== 'liveRun') ? bSel.value : 'frost';
    buildShowcaseBiomeStage185(gfxPreviewSimScene, bHazard);
    equipShowcaseWeapon185((wSel && wSel.value) || 'chronoPendulum');
    return gfxPreviewSimScene;
}

function stepAndDrawRealGameShowcase185(previewCanvas, dtMs) {
    var bSel = el('graphics-preview-biome-select');
    var wSel = el('graphics-preview-weapon-select');
    var requestedBiome = (bSel && bSel.value) || 'frost';

    // If user chose CURRENT LIVE RUN and a run is active, render the real active run directly!
    if (requestedBiome === 'liveRun' && gameActive && player) {
        var gLive = previewCanvas.getContext('2d');
        var dprLive = Math.max(1, Math.min(2, (Number(devicePixelRatio) || 1) * renderScale));
        var cssW = 560, cssH = 236;
        var targetW = Math.round(cssW * dprLive), targetH = Math.round(cssH * dprLive);
        if (previewCanvas.width !== targetW || previewCanvas.height !== targetH) {
            previewCanvas.width = targetW;
            previewCanvas.height = targetH;
        }
        var scCache = ensureRealGameShowcase185();
        var savedLive = {
            ctx: ctx,
            viewportWidth: viewportWidth,
            viewportHeight: viewportHeight,
            pixelRatio: pixelRatio,
            cameraX: camera.x,
            cameraY: camera.y,
            currentZoom: currentZoom,
            graphicsFloor: graphicsFloor,
            graphicsLights: graphicsLights,
            viewBounds: Object.assign({}, viewBounds)
        };
        try {
            ctx = gLive;
            viewportWidth = cssW;
            viewportHeight = cssH;
            pixelRatio = dprLive;
            currentZoom = gameplayZoom(0.74);
            camera.x = player.x - viewportWidth / currentZoom / 2;
            camera.y = player.y - viewportHeight / currentZoom / 2;
            graphicsFloor = scCache.floorCache;
            graphicsLights = scCache.lightCache;
            viewBounds.cameraX = NaN;
            graphicsOriginalDraw();
        } finally {
            ctx = savedLive.ctx;
            viewportWidth = savedLive.viewportWidth;
            viewportHeight = savedLive.viewportHeight;
            pixelRatio = savedLive.pixelRatio;
            camera.x = savedLive.cameraX;
            camera.y = savedLive.cameraY;
            currentZoom = savedLive.currentZoom;
            graphicsFloor = savedLive.graphicsFloor;
            graphicsLights = savedLive.graphicsLights;
            Object.assign(viewBounds, savedLive.viewBounds);
        }
        return;
    }

    var sc = ensureRealGameShowcase185();
    var targetHazard = requestedBiome === 'liveRun' ? 'frost' : requestedBiome;
    if (!sc.biome || sc.biome.hazard !== targetHazard) {
        buildShowcaseBiomeStage185(sc, targetHazard);
    }
    var desiredWeapon = (wSel && wSel.value) || 'chronoPendulum';
    if (!sc.player.weapon || sc.player.weapon.id !== desiredWeapon) {
        equipShowcaseWeapon185(desiredWeapon);
    }

    var dpr = Math.max(1, Math.min(2, (Number(devicePixelRatio) || 1) * renderScale));
    var viewW = 560, viewH = 236;
    var backingW = Math.round(viewW * dpr), backingH = Math.round(viewH * dpr);
    if (previewCanvas.width !== backingW || previewCanvas.height !== backingH) {
        previewCanvas.width = backingW;
        previewCanvas.height = backingH;
        sc.floorCache.key = '';
        sc.lightCache.key = '';
    }

    var g = previewCanvas.getContext('2d');
    var saved = {
        ctx: ctx,
        viewportWidth: viewportWidth,
        viewportHeight: viewportHeight,
        pixelRatio: pixelRatio,
        camera: camera,
        currentZoom: currentZoom,
        targetZoom: targetZoom,
        viewBounds: Object.assign({}, viewBounds),
        player: player,
        enemies: enemies,
        dyingEnemies: dyingEnemies,
        bullets: bullets,
        slashes: slashes,
        particles: particles,
        effects: effects,
        pickups: pickups,
        obstacles: obstacles,
        hazards: hazards,
        biomeProps: biomeProps,
        totems: totems,
        pendingShots: pendingShots,
        currentBiome: currentBiome,
        newBiomeMechanics: newBiomeMechanics,
        visualTick: visualTick,
        visualTimeMs: visualTimeMs,
        gameTimeMs: gameTimeMs,
        timeRemainder18: typeof timeRemainder18 === "number" ? timeRemainder18 : 0,
        audioMuted: audio.muted,
        gameActive: gameActive,
        gamePaused: gamePaused,
        shopMode: shopMode,
        inventoryOpen: inventoryOpen,
        screenShake: screenShake,
        graphicsFloor: graphicsFloor,
        graphicsLights: graphicsLights,
        keys: Object.assign({}, keys),
        mouse: Object.assign({}, mouse),
        buttons: Object.assign({}, buttons),
        joystick: Object.assign({}, joystick),
        enemyGridReady: enemyGridReady
    };

    try {
        ctx = g;
        viewportWidth = viewW;
        viewportHeight = viewH;
        pixelRatio = dpr;
        camera = sc.camera;
        currentBiome = sc.biome;
        newBiomeMechanics = null;
        player = sc.player;
        enemies = sc.enemies;
        dyingEnemies = sc.dyingEnemies;
        bullets = sc.bullets;
        slashes = sc.slashes;
        particles = sc.particles;
        effects = sc.effects;
        pickups = sc.pickups;
        obstacles = sc.obstacles;
        hazards = sc.hazards;
        biomeProps = sc.biomeProps;
        totems = sc.totems;
        pendingShots = sc.pendingShots;
        graphicsFloor = sc.floorCache;
        graphicsLights = sc.lightCache;
        audio.muted = true;
        gameActive = true;
        gamePaused = false;
        shopMode = false;
        inventoryOpen = false;
        viewBounds.cameraX = NaN;

        var zoomVal = clamp(gameplayZoom(0.74), 0.35, 1.35);
        currentZoom = zoomVal;
        targetZoom = zoomVal;

        var stepMs19 = clamp(Number(dtMs) || 16.67, 1, 50);
        var dtStep19 = stepMs19 / TIME_STEP18;
        sc.visualTimeMs += stepMs19;
        sc.visualTick = sc.visualTimeMs / TIME_STEP18;
        sc.stepAccumulatorMs = 0;
        sc.gameTimeMs += stepMs19;
        {
            visualTick = sc.visualTick;
            visualTimeMs = sc.visualTimeMs;
            gameTimeMs = sc.gameTimeMs;

            // Keep enemies alive / respawn in showcase arena so real combat never stalls
            var aliveEnemies = 0;
            for (var ei = 0; ei < enemies.length; ei++) {
                if (!enemies[ei].dead) aliveEnemies++;
            }
            if (aliveEnemies < 3) {
                spawnShowcaseEnemies185(sc);
            }

            // Pick target enemy for aiming
            var targetEnemy = null, bestDist = Infinity;
            for (var ti = 0; ti < enemies.length; ti++) {
                var cand = enemies[ti];
                if (cand.dead) continue;
                var d = Math.hypot(cand.x - player.x, cand.y - player.y);
                if (d < bestDist) {
                    bestDist = d;
                    targetEnemy = cand;
                }
            }

            // Gentle figure-8 patrol movement around (-55, 0) via virtual joystick
            var patrolPhase = sc.visualTick * 0.022;
            var desiredX = -55 + Math.cos(patrolPhase) * 65;
            var desiredY = Math.sin(patrolPhase * 2) * 36;
            var dxMove = desiredX - player.x;
            var dyMove = desiredY - player.y;
            var moveDist = Math.hypot(dxMove, dyMove) || 1;
            joystick.active = moveDist > 4;
            joystick.x = clamp(dxMove / 45, -0.75, 0.75);
            joystick.y = clamp(dyMove / 45, -0.75, 0.75);
            keys.w = keys.a = keys.s = keys.d = keys.q = keys.e = keys.space = false;

            // Periodic dash every ~210 ticks so dash trail & under-player dash bar are showcased
            if (Math.floor(sc.visualTick) % 210 === 90 && player.canDash()) {
                player.requestDash();
            }

            // Aim at pointer or nearest enemy
            var aimWorldX = sc.pointerActive ? sc.pointerWorldX : (targetEnemy ? targetEnemy.x : player.x + 160);
            var aimWorldY = sc.pointerActive ? sc.pointerWorldY : (targetEnemy ? targetEnemy.y : player.y);
            mouse.x = (aimWorldX - camera.x) * currentZoom;
            mouse.y = (aimWorldY - camera.y) * currentZoom;
            player.angle = Math.atan2(aimWorldY - player.y, aimWorldX - player.x);

            // Handle charge/bow weapons vs automatic weapons
            var w = player.weapon;
            var isHoldReleaseWeapon = w && (w.handler === 'bow' || w.id === 'heavenfallBallista' || w.id === 'finnishMosin' || w.id === 'reedCrossbow' || w.id === 'voidSword');
            if (isHoldReleaseWeapon) {
                var cycleTicks = 64;
                var phaseTick = Math.floor(sc.visualTick) % cycleTicks;
                mouse.down = phaseTick < (cycleTicks - 8);
                buttons.fire = mouse.down;
            } else {
                mouse.down = true;
                buttons.fire = true;
            }

            // Keep player HP/Armor/Mana topped up for continuous showcase
            player.hp = player.maxHp;
            player.armor = player.maxArmor;
            player.mana = player.maxMana;

            syncFrameRates(dtStep19);
            rebuildEnemyGrid();
            player.update(dtStep19, gameTimeMs);
            processPendingShots(dtStep19);

            for (var uei = 0; uei < enemies.length; uei++) {
                var en = enemies[uei];
                if (en.dead) continue;
                var distToPlayer = Math.hypot(en.x - player.x, en.y - player.y);
                if (distToPlayer < 85 && distToPlayer > 0.001) {
                    en.x += ((en.x - player.x) / distToPlayer) * 1.6 * dtStep19;
                    en.y += ((en.y - player.y) / distToPlayer) * 1.6 * dtStep19;
                }
                en.update(dtStep19);
                en.x = clamp(en.x, -230, 230);
                en.y = clamp(en.y, -92, 92);
                if (en.hp < en.maxHp * 0.22) en.hp = en.maxHp;
            }
            rebuildEnemyGrid();
            for (var di = 0; di < dyingEnemies.length; di++) dyingEnemies[di].life -= dtStep19;
            for (var bpi = 0; bpi < biomeProps.length; bpi++) biomeProps[bpi].update(dtStep19);
            updateBullets(dtStep19);
            for (var pai = 0; pai < particles.length; pai++) particles[pai].update(dtStep19);
            updateEffects(dtStep19);
            handleCollisions();
            cleanArrays();

            // Keep coin & mana pickups present to showcase Equipment Glow
            if (pickups.length < 2 && typeof Pickup === 'function') {
                pickups.push(new Pickup(-32, 68, 'coin', 5));
                pickups.push(new Pickup(28, 68, 'mana', 10));
            }
            for (var pki = 0; pki < pickups.length; pki++) {
                pickups[pki].x = pki === 0 ? -32 : 28;
                pickups[pki].y = 68;
            }

            // Smooth camera follow centered between knight and combat action
            var focusX = player.x * 0.55 + 30;
            var focusY = player.y * 0.55;
            var follow = frameBlend(cameraFollowFactor(0.12), dtStep19);
            camera.x += (focusX - viewportWidth / currentZoom / 2 - camera.x) * follow;
            camera.y += (focusY - viewportHeight / currentZoom / 2 - camera.y) * follow;
        }

        visualTick = sc.visualTick;
        visualTimeMs = sc.visualTimeMs;
        gameTimeMs = sc.gameTimeMs;
        timeRemainder18 = sc.stepAccumulatorMs;
        viewBounds.cameraX = NaN;

        // Render the 100% REAL GAME onto #graphics-preview-canvas!
        graphicsOriginalDraw();
    } finally {
        ctx = saved.ctx;
        viewportWidth = saved.viewportWidth;
        viewportHeight = saved.viewportHeight;
        pixelRatio = saved.pixelRatio;
        camera = saved.camera;
        currentZoom = saved.currentZoom;
        targetZoom = saved.targetZoom;
        Object.assign(viewBounds, saved.viewBounds);
        player = saved.player;
        enemies = saved.enemies;
        dyingEnemies = saved.dyingEnemies;
        bullets = saved.bullets;
        slashes = saved.slashes;
        particles = saved.particles;
        effects = saved.effects;
        pickups = saved.pickups;
        obstacles = saved.obstacles;
        hazards = saved.hazards;
        biomeProps = saved.biomeProps;
        totems = saved.totems;
        pendingShots = saved.pendingShots;
        currentBiome = saved.currentBiome;
        newBiomeMechanics = saved.newBiomeMechanics;
        visualTick = saved.visualTick;
        visualTimeMs = saved.visualTimeMs;
        gameTimeMs = saved.gameTimeMs;
        timeRemainder18 = saved.timeRemainder18;
        audio.muted = saved.audioMuted;
        gameActive = saved.gameActive;
        gamePaused = saved.gamePaused;
        shopMode = saved.shopMode;
        inventoryOpen = saved.inventoryOpen;
        screenShake = saved.screenShake;
        graphicsFloor = saved.graphicsFloor;
        graphicsLights = saved.graphicsLights;
        Object.assign(keys, saved.keys);
        Object.assign(mouse, saved.mouse);
        Object.assign(buttons, saved.buttons);
        Object.assign(joystick, saved.joystick);
        enemyGridReady = saved.enemyGridReady;
    }
}

var gfxPreviewLastPerfMs = 0;
var gfxPreviewLastPerfText = '';

function drawGraphicsPreviewFrame185(now) {
    var settingsScr = el('settings-screen');
    var previewCanvas = el('graphics-preview-canvas');
    if (document.hidden || !settingsScr || settingsScr.style.display === 'none' || !previewCanvas) {
        gfxPreviewRaf = 0;
        return;
    }
    var displayPanel = el('dk-settings-panel-display');
    if (displayPanel && displayPanel.hidden) {
        gfxPreviewRaf = 0;
        return;
    }

    var dt = gfxPreviewLastMs ? Math.min(50, Math.max(4, now - gfxPreviewLastMs)) : 16.67;
    gfxPreviewLastMs = now;
    var instFps = 1000 / Math.max(1, dt);
    gfxPreviewFpsSmoothed = gfxPreviewFpsSmoothed * 0.9 + instFps * 0.1;

    if (now - gfxPreviewLastPerfMs >= 250) {
        gfxPreviewLastPerfMs = now;
        var perfBadge = el('graphics-preview-perf');
        if (perfBadge) {
            var targetCap = Number(runtimeSettings.graphicsTargetFps) || 0;
            var shownFps = targetCap > 0 ? Math.min(targetCap, Math.round(gfxPreviewFpsSmoothed)) : Math.round(gfxPreviewFpsSmoothed);
            var nextText = shownFps + ' FPS · ' + (runtimeSettings.graphicsSpriteCache !== false ? 'CACHE ON' : 'LIVE VEC');
            if (nextText !== gfxPreviewLastPerfText) {
                gfxPreviewLastPerfText = nextText;
                perfBadge.textContent = nextText;
            }
        }
    }

    stepAndDrawRealGameShowcase185(previewCanvas, dt);
    gfxPreviewRaf = requestAnimationFrame(drawGraphicsPreviewFrame185);
}

if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('visibilitychange', function () {
        if (document.hidden) {
            stopGraphicsPreview185();
        } else {
            var settingsScr = el('settings-screen');
            var displayPanel = el('dk-settings-panel-display');
            if (settingsScr && settingsScr.style.display !== 'none' && (!displayPanel || !displayPanel.hidden)) {
                startGraphicsPreview185();
            }
        }
    });
}

function startGraphicsPreview185() {
    populatePreviewSelects185();
    if (!gfxPreviewRaf && !document.hidden) {
        gfxPreviewLastMs = performance.now();
        gfxPreviewRaf = requestAnimationFrame(drawGraphicsPreviewFrame185);
    }
}

function stopGraphicsPreview185() {
    if (gfxPreviewRaf) {
        cancelAnimationFrame(gfxPreviewRaf);
        gfxPreviewRaf = 0;
    }
}

/* --- src/ui/run-setup-and-bindings.js --- */
/* ui/run-setup-and-bindings.js — Run setup UI, settings sync, control customization, and bindings. */
'use strict';

function populateRunSetupWeaponSelect() {
    var sel = el('run-start-weapon-select');
    if (!sel || typeof WEAPON_DEFS === 'undefined') return;
    if (runSetupWeaponListBuilt && sel.options.length > 6) return;
    runSetupWeaponListBuilt = true;
    var existingGroup = sel.querySelector('optgroup[data-catalog="1"]');
    if (existingGroup) existingGroup.remove();

    var group = document.createElement('optgroup');
    group.label = 'CHOOSE SPECIFIC WEAPON';
    group.setAttribute('data-catalog', '1');
    var ids = Object.keys(WEAPON_DEFS).sort(function (a, b) {
        return String(WEAPON_DEFS[a].name || a).localeCompare(String(WEAPON_DEFS[b].name || b));
    });
    ids.forEach(function (id) {
        var w = WEAPON_DEFS[id];
        if (!w) return;
        var opt = document.createElement('option');
        opt.value = id;
        opt.textContent = (w.name || id) + ' · ' + String(w.rarity || 'common').toUpperCase();
        group.appendChild(opt);
    });
    sel.appendChild(group);
}

function detectMatchingPreset185(rm) {
    var presetNames = Object.keys(RUN_MODIFIER_PRESETS_185);
    for (var i = 0; i < presetNames.length; i++) {
        var name = presetNames[i];
        var p = RUN_MODIFIER_PRESETS_185[name];
        var match = true;
        for (var j = 0; j < RUN_MODIFIER_SLIDERS_185.length; j++) {
            var k = RUN_MODIFIER_SLIDERS_185[j].key;
            if (Math.round(Number(rm[k]) || 100) !== p[k]) {
                match = false;
                break;
            }
        }
        if (match && Number(rm.shopEvery || 5) === p.shopEvery && String(rm.startWeapon || 'rustPistol') === p.startWeapon) {
            return name;
        }
    }
    return 'custom';
}

function syncRunSetupUI() {
    var isGuest = typeof canEditRunStatus === 'function' && !canEditRunStatus();
    var rm = (isGuest && typeof effectiveRunModifiers === 'function')
        ? effectiveRunModifiers()
        : ensureRunModifiers185();
    populateRunSetupWeaponSelect();

    RUN_MODIFIER_SLIDERS_185.forEach(function (cfg) {
        var val = Math.round(clamp(Number(rm[cfg.key]) != null ? Number(rm[cfg.key]) : 100, cfg.min, cfg.max));
        rm[cfg.key] = val;
        var rNode = el(cfg.rangeId);
        var iNode = el(cfg.inputId);
        if (rNode) { rNode.value = String(val); rNode.disabled = isGuest; }
        if (iNode) { iNode.value = String(val); iNode.disabled = isGuest; }
    });

    var sw = el('run-start-weapon-select');
    if (sw) { sw.value = rm.startWeapon || 'rustPistol'; sw.disabled = isGuest; }

    var sc = el('run-start-coins-input');
    var startCoinsVal = (isGuest && typeof effectiveStartCoins === 'function')
        ? effectiveStartCoins()
        : Math.max(0, Math.floor(Number(runtimeSettings.startCoins) || 0));
    if (sc) { sc.value = String(startCoinsVal); sc.disabled = isGuest; }

    var sf = el('run-shop-every-select');
    if (sf) { sf.value = String([3, 4, 5, 7].indexOf(Number(rm.shopEvery)) >= 0 ? Number(rm.shopEvery) : 5); sf.disabled = isGuest; }

    var resetBtn = el('run-setup-reset-btn');
    if (resetBtn) resetBtn.disabled = isGuest;

    var playBtn = el('run-setup-play-btn');
    if (playBtn) {
        if (runSetupReturnScreen === 'waiting') {
            playBtn.textContent = isGuest ? 'RETURN TO WAITING ROOM' : 'SAVE & RETURN TO ROOM';
        } else {
            playBtn.textContent = '▶ START RUN';
        }
    }

    var subtitleNode = el('run-setup-subtitle');
    if (subtitleNode) {
        subtitleNode.textContent = isGuest
            ? 'GUEST READ-ONLY VIEW · Only the Host can edit pre-game status and difficulty modifiers.'
            : 'Tune enemy swarm density, enemy health, weapon damage, coin drops, and rarity variety before entering the dungeon.';
    }

    var activePreset = detectMatchingPreset185(rm);
    rm.preset = activePreset;
    var presetBtns = document.querySelectorAll('#run-setup-screen [data-run-preset]');
    Array.prototype.forEach.call(presetBtns, function (btn) {
        var isMatch = btn.getAttribute('data-run-preset') === activePreset;
        btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
        btn.disabled = isGuest;
    });

    var summaryEl = el('run-setup-summary');
    if (summaryEl) {
        var weaponLabel = 'RUST PISTOL';
        if (rm.startWeapon === 'randomCommon') weaponLabel = 'RANDOM COMMON';
        else if (rm.startWeapon === 'randomRare') weaponLabel = 'RANDOM RARE+';
        else if (rm.startWeapon === 'randomLegendary') weaponLabel = 'RANDOM LEGEND';
        else if (rm.startWeapon === 'randomAny') weaponLabel = 'RANDOM ANY';
        else if (typeof WEAPON_DEFS !== 'undefined' && WEAPON_DEFS[rm.startWeapon]) {
            weaponLabel = WEAPON_DEFS[rm.startWeapon].name;
        }
        var cards = [
            { label: 'ENEMY DENSITY', value: rm.enemyCountPct + '% · HP ' + rm.enemyHpPct + '%', mod: rm.enemyCountPct !== 100 || rm.enemyHpPct !== 100, icon: 'configEnemyCount' },
            { label: 'ENEMY SPEED & ELITES', value: 'SPD ' + rm.enemySpeedPct + '% · ELITE ' + rm.eliteRatePct + '%', mod: rm.enemySpeedPct !== 100 || rm.eliteRatePct !== 100, icon: 'configEnemySpeed' },
            { label: 'KNIGHT OFFENSE', value: 'DMG ' + rm.weaponDamagePct + '% · SPD ' + rm.attackSpeedPct + '%', mod: rm.weaponDamagePct !== 100 || rm.attackSpeedPct !== 100, icon: 'configDamage' },
            { label: 'KNIGHT VITALITY', value: 'HP/ARMOR ' + rm.playerHpPct + '%', mod: rm.playerHpPct !== 100, icon: 'configVitality' },
            { label: 'COINS & VARIETY', value: 'COIN ' + rm.coinRatePct + '% · VAR ' + rm.varietyRatePct + '%', mod: rm.coinRatePct !== 100 || rm.varietyRatePct !== 100, icon: 'configVariety' },
            { label: 'STARTING GEAR', value: weaponLabel, mod: rm.startWeapon !== 'rustPistol', icon: 'configWeapon' }
        ];
        summaryEl.innerHTML = '';
        cards.forEach(function (c) {
            var pill = document.createElement('div');
            pill.className = 'run-summary-pill' + (c.mod ? ' is-modified' : '');
            var head = document.createElement('div');
            head.className = 'run-summary-pill-head';
            if (typeof createStatIcon === 'function') {
                head.appendChild(createStatIcon(c.icon, 16));
            }
            var sp = document.createElement('span');
            sp.textContent = c.label;
            head.appendChild(sp);
            var st = document.createElement('strong');
            st.textContent = c.value;
            pill.appendChild(head);
            pill.appendChild(st);
            summaryEl.appendChild(pill);
        });
    }
    installConfigurationIcons185();
    if (runtime.i18n181 && typeof runtime.i18n181.apply === "function") {
        runtime.i18n181.apply(el("run-setup-screen"));
    }
}

function applyRunPreset185(presetId) {
    if (typeof canEditRunStatus === 'function' && !canEditRunStatus()) return;
    var preset = RUN_MODIFIER_PRESETS_185[presetId];
    if (!preset) return;
    runtimeSettings.runModifiers = Object.assign({}, preset);
    runtime.saveSettings();
    syncRunSetupUI();
    if (typeof broadcastHostModifiers === 'function') broadcastHostModifiers();
}

function resetRunModifiers185() {
    if (typeof canEditRunStatus === 'function' && !canEditRunStatus()) return;
    applyRunPreset185('standard');
    showToast('EXPEDITION MODIFIERS RESET TO STANDARD', '#f3d488');
}

function openRunSetup(from) {
    runSetupReturnScreen = from || 'start';
    var startScr = el('start-screen');
    var settingsScr = el('settings-screen');
    var waitingScr = el('waiting-screen');
    var setupScr = el('run-setup-screen');
    if (!setupScr) {
        startGame();
        return;
    }
    stopGraphicsPreview185();
    if (startScr) startScr.style.display = 'none';
    if (settingsScr) settingsScr.style.display = 'none';
    if (waitingScr) waitingScr.style.display = 'none';
    syncRunSetupUI();
    setupScr.style.display = 'flex';
}

function closeRunSetup() {
    var setupScr = el('run-setup-screen');
    if (setupScr) setupScr.style.display = 'none';
    if (typeof broadcastHostModifiers === 'function' && networkRole === 'host') {
        broadcastHostModifiers();
    }
    if (runSetupReturnScreen === 'waiting') {
        var waitingScr = el('waiting-screen');
        if (waitingScr) waitingScr.style.display = 'flex';
        if (window.DKLobby && typeof window.DKLobby.refreshModifiersSummary === 'function') {
            window.DKLobby.refreshModifiersSummary();
        }
    } else if (runSetupReturnScreen === 'settings') {
        syncSettingsUI();
        el('settings-screen').style.display = 'flex';
        startGraphicsPreview185();
    } else if (!gameActive) {
        el('start-screen').style.display = 'flex';
    }
}

function syncSettingsUI() {
    var cd = el('camera-distance-select'),
        cf = el('camera-follow-select'),
        ss = el('screen-shake-select'),
        sr = el('settings-resolution-select'),
        pr = el('resolution-select'),
        sc = el('start-coins-input'),
        sb = el('sandbox-toggle-btn');
    if (cd) {
        cd.value = String(runtimeSettings.cameraZoom);
        cd.setAttribute('aria-valuetext', Math.round(runtimeSettings.cameraZoom * 100) + '% zoom');
    }
    var cameraPercent = el('camera-distance-input');
    if (cameraPercent) cameraPercent.value = String(Math.round(runtimeSettings.cameraZoom * 100));
    if (cf) cf.value = String(runtimeSettings.cameraFollow);
    if (ss) ss.value = String(runtimeSettings.screenShake);
    var enemyHP = el('enemy-hp-select'), pcAutoAim = el('pc-autoaim-select');
    if (enemyHP) enemyHP.value = runtimeSettings.showEnemyHP ? 'on' : 'off';
    if (pcAutoAim) pcAutoAim.value = runtimeSettings.pcAutoAim ? 'on' : 'off';
    if (sr) sr.value = String(renderScale);
    if (pr) pr.value = String(renderScale);
    var isGuest = typeof canEditRunStatus === 'function' && !canEditRunStatus();
    var mpBlocked = typeof isSandboxAllowed === 'function' && !isSandboxAllowed();
    if (sc) {
        sc.value = String(isGuest && typeof effectiveStartCoins === 'function' ? effectiveStartCoins() : Math.max(0, Math.floor(Number(runtimeSettings.startCoins) || 0)));
        sc.disabled = isGuest;
    }
    if (sb) {
        if (mpBlocked) {
            sb.textContent = 'DISABLED IN CO-OP';
            sb.disabled = true;
            sb.classList.remove('gold');
        } else {
            sb.disabled = false;
            sb.textContent = runtimeSettings.sandboxEnabled ? 'ON' : 'OFF';
            sb.classList.toggle('gold', !!runtimeSettings.sandboxEnabled);
        }
    }

    var gWeaponGlow = el('graphics-weapon-glow-select'),
        gWeaponGrow = el('graphics-weapon-grow-select'),
        gLighting = el('graphics-lighting-select'),
        gSnow = el('graphics-snow-select'),
        gAmbient = el('graphics-ambient-select'),
        gGlow = el('graphics-glow-select'),
        gParticles = el('graphics-particles-select'),
        gTrails = el('graphics-trails-select'),
        gAuras = el('graphics-auras-select'),
        gDmgNum = el('graphics-dmgnum-select'),
        gFps = el('graphics-fps-select'),
        gCache = el('graphics-cache-select'),
        gWeaponDefault = el('weapon-graphics-default-select');

    if (gWeaponGlow) gWeaponGlow.value = runtimeSettings.graphicsWeaponGlow || 'full';
    if (gWeaponGrow) gWeaponGrow.value = runtimeSettings.graphicsWeaponGrow || 'on';
    if (gLighting) gLighting.value = runtimeSettings.graphicsLighting ? 'on' : 'off';
    if (gSnow) gSnow.value = runtimeSettings.graphicsSnow ? 'on' : 'off';
    if (gAmbient) gAmbient.value = runtimeSettings.graphicsAmbient ? 'on' : 'off';
    if (gGlow) gGlow.value = runtimeSettings.graphicsGlow ? 'on' : 'off';
    if (gParticles) gParticles.value = runtimeSettings.graphicsParticles || 'full';
    if (gTrails) gTrails.value = runtimeSettings.graphicsTrails || 'full';
    if (gAuras) gAuras.value = runtimeSettings.graphicsWeaponAuras || 'full';
    if (gDmgNum) gDmgNum.value = runtimeSettings.graphicsDamageNumbers || 'full';
    if (gFps) gFps.value = String(Number.isFinite(Number(runtimeSettings.graphicsTargetFps)) ? Number(runtimeSettings.graphicsTargetFps) : 60);
    if (gCache) gCache.value = runtimeSettings.graphicsSpriteCache !== false ? 'on' : 'off';
    if (gWeaponDefault) gWeaponDefault.value = runtimeSettings.weaponGraphicsDefault || 'max';

    var uiColorSel = el('ui-color-mode-select'),
        uiSpaceSel = el('ui-space-mode-select');
    if (uiColorSel) uiColorSel.value = runtimeSettings.uiColorMode || 'default';
    if (uiSpaceSel) uiSpaceSel.value = runtimeSettings.uiSpaceMode || 'normal';
    if (document.body) {
        document.body.dataset.uiColor = runtimeSettings.uiColorMode || 'default';
        document.body.dataset.uiSpace = runtimeSettings.uiSpaceMode || 'normal';
    }

    populatePreviewSelects185();
    installConfigurationIcons185();
    syncGraphicsPreviewPills185();
    renderWeaponGraphicsUI();
    syncRunSetupUI();
    syncSoundUI();
    syncFullscreenUI();
    syncSandboxButton();
    var uiHooks = typeof getUIHooks === 'function' ? getUIHooks() : null;
    if (uiHooks && uiHooks.settingsSync) uiHooks.settingsSync.forEach(function (fn) { fn(); });
}

function applyCameraSettingNow() {
    var base = shopMode
        ? isTouchDevice()
            ? 0.62
            : 0.75
        : player && player.weapon && player.weapon.handler === 'rail'
          ? 0.66
          : 0.75;
    targetZoom = gameplayZoom(base);
    if (!gameActive) currentZoom = targetZoom;
}

function openSettings(from) {
    settingsReturnScreen = from || (gameActive && gamePaused ? 'pause' : 'start');
    if (settingsReturnScreen === 'pause') el('pause-screen').style.display = 'none';
    else if (settingsReturnScreen === 'run') {
        resetInputState();
        gamePaused = true;
        pauseReason = 'settings';
    } else el('start-screen').style.display = 'none';

    populatePreviewSelects185();
    if (player && player.weapon && el('graphics-preview-weapon-select')) {
        var pvSel = el('graphics-preview-weapon-select');
        if (pvSel.querySelector('option[value="' + player.weapon.id + '"]')) {
            pvSel.value = player.weapon.id;
            equipShowcaseWeapon185(player.weapon.id);
        }
    }
    if (gameActive && currentBiome && el('graphics-preview-biome-select')) {
        var bSel = el('graphics-preview-biome-select');
        if (bSel.querySelector('option[value="' + currentBiome.hazard + '"]')) {
            bSel.value = currentBiome.hazard;
        }
    }
    syncSettingsUI();
    el('settings-screen').style.display = 'flex';
    startGraphicsPreview185();
}

function closeSettings() {
    stopGraphicsPreview185();
    el('settings-screen').style.display = 'none';
    if (settingsReturnScreen === 'pause' && gameActive) {
        gamePaused = true;
        pauseReason = 'pause';
        el('pause-screen').style.display = 'flex';
    } else if (settingsReturnScreen === 'run' && gameActive) {
        gamePaused = false;
        pauseReason = '';
    } else if (!gameActive) el('start-screen').style.display = 'flex';
    lastTime = performance.now();
}

function clampControlOffset(node, x, y) {
    if (runtime.controlEditor) return runtime.controlEditor.clampOffset(node, x, y);
    var old = node.style.translate;
    node.style.translate = '0px 0px';
    var r = node.getBoundingClientRect();
    node.style.translate = old;
    if (!r.width && !r.height) return { x: Math.round(Number(x) || 0), y: Math.round(Number(y) || 0) };
    var margin = 8,
        minX = margin - r.left,
        maxX = viewportWidth - margin - r.right,
        minY = margin - r.top,
        maxY = viewportHeight - margin - r.bottom;
    return {
        x: Math.round(clamp(Number(x) || 0, minX, maxX)),
        y: Math.round(clamp(Number(y) || 0, minY, maxY)),
    };
}

function applyControlLayout() {
    if (runtime.controlEditor) return runtime.controlEditor.apply();
    var layout = runtimeSettings.controlLayout || {};
    controlNodes.forEach(function (id) {
        var node = el(id),
            p = layout[id];
        if (!node) return;
        if (!p) {
            node.style.translate = '';
            return;
        }
        var safe = clampControlOffset(node, p.x, p.y);
        node.style.translate = safe.x + 'px ' + safe.y + 'px';
    });
}

function resetControlLayout() {
    if (runtime.controlEditor) return runtime.controlEditor.resetAll();
    runtimeSettings.controlLayout = {};
    runtime.saveSettings();
    applyControlLayout();
}

function startControlCustomization() {
    stopGraphicsPreview185();
    resetInputState();
    controlsCustomizing = true;
    el('settings-screen').style.display = 'none';
    el('control-customize-overlay').style.display = 'block';
    document.body.classList.add('customizing-controls');
    el('sisu-reload-btn').disabled = false;
    if (runtime.controlEditor) runtime.controlEditor.begin();
    applyControlLayout();
}

function finishControlCustomization() {
    if (runtime.controlEditor) runtime.controlEditor.end();
    controlsCustomizing = false;
    document.body.classList.remove('customizing-controls');
    el('control-customize-overlay').style.display = 'none';
    applyControlLayout();
    runtime.saveSettings();
    syncSettingsUI();
    syncSisuAmmoHUD();
    el('settings-screen').style.display = 'flex';
    startGraphicsPreview185();
}

function safePointerCapture(node, pointerId) {
    try {
        if (node && node.setPointerCapture) node.setPointerCapture(pointerId);
    } catch (err) {}
}

function setupControlCustomization() {
    if (runtime.controlEditor) runtime.controlEditor.bindNative();
}

function graphicsApply() {
    if (runtimeSettings.graphicsParticles === 'off') {
        particles.length = 0;
        if (gfxPreviewSimScene) gfxPreviewSimScene.particles.length = 0;
    } else if (runtimeSettings.graphicsParticles === 'reduced') {
        capArray(particles, 180);
        if (gfxPreviewSimScene) capArray(gfxPreviewSimScene.particles, 90);
    }
    if (runtimeSettings.graphicsDamageNumbers === 'off') {
        if (typeof effects !== 'undefined') {
            for (var i = effects.length - 1; i >= 0; i--) {
                if (effects[i] && effects[i].type === 'damageNumber') effects.splice(i, 1);
            }
        }
        if (gfxPreviewSimScene && gfxPreviewSimScene.effects) {
            for (var j = gfxPreviewSimScene.effects.length - 1; j >= 0; j--) {
                if (gfxPreviewSimScene.effects[j] && gfxPreviewSimScene.effects[j].type === 'damageNumber') {
                    gfxPreviewSimScene.effects.splice(j, 1);
                }
            }
        }
    }
    var cacheSig = [
        runtimeSettings.graphicsLighting,
        runtimeSettings.graphicsGlow,
        runtimeSettings.graphicsWeaponGlow,
        runtimeSettings.graphicsWeaponGrow,
        runtimeSettings.graphicsWeaponAuras,
        runtimeSettings.graphicsSpriteCache,
        runtimeSettings.weaponGraphicsDefault,
        JSON.stringify(runtimeSettings.weaponGraphics || {})
    ].join('|');
    if (gfxPreviewSimScene && gfxPreviewSimScene.lastCacheSig !== cacheSig) {
        gfxPreviewSimScene.lastCacheSig = cacheSig;
        gfxPreviewSimScene.lightCache.key = '';
        graphicsInvalidate();
    } else if (!gfxPreviewSimScene) {
        graphicsInvalidate();
    }
    runtime.saveSettings();
    syncSettingsUI();
    if (v18MenuVisible()) v18WakeMenuScene();
}

function graphicsPreset(performanceMode) {
    ['graphicsLighting', 'graphicsSnow', 'graphicsAmbient', 'graphicsGlow'].forEach(function (key) {
        runtimeSettings[key] = !performanceMode;
    });
    runtimeSettings.graphicsWeaponGlow = performanceMode ? 'off' : 'full';
    runtimeSettings.graphicsWeaponGrow = performanceMode ? 'off' : 'on';
    runtimeSettings.graphicsParticles = performanceMode ? 'off' : 'full';
    runtimeSettings.graphicsTrails = performanceMode ? 'off' : 'full';
    runtimeSettings.graphicsWeaponAuras = performanceMode ? 'minimal' : 'full';
    runtimeSettings.weaponGraphicsDefault = performanceMode ? 'reduced' : 'max';
    runtimeSettings.graphicsSpriteCache = true;
    renderScale = performanceMode ? 0.7 : 1;
    try {
        localStorage.setItem('dungeonKnightRenderScale', String(renderScale));
    } catch (err) {}
    resize();
    graphicsApply();
}

function bindRunSetupControls() {
    var openFromSettingsBtn = el('open-run-setup-btn');
    if (openFromSettingsBtn) {
        openFromSettingsBtn.addEventListener('click', function () {
            openRunSetup('settings');
        });
    }
    var backTopBtn = el('run-setup-back-top');
    if (backTopBtn) backTopBtn.addEventListener('click', closeRunSetup);
    var backBtn = el('run-setup-back-btn');
    if (backBtn) backBtn.addEventListener('click', closeRunSetup);
    var resetBtn = el('run-setup-reset-btn');
    if (resetBtn) resetBtn.addEventListener('click', resetRunModifiers185);
    var playBtn = el('run-setup-play-btn');
    if (playBtn) {
        playBtn.addEventListener('click', function () {
            if (runSetupReturnScreen === 'waiting') {
                closeRunSetup();
                return;
            }
            var setupScr = el('run-setup-screen');
            if (setupScr) setupScr.style.display = 'none';
            var settingsScr = el('settings-screen');
            if (settingsScr) settingsScr.style.display = 'none';
            startGame();
        });
    }

    var presetBtns = document.querySelectorAll('#run-setup-screen [data-run-preset]');
    Array.prototype.forEach.call(presetBtns, function (btn) {
        btn.addEventListener('click', function () {
            var p = this.getAttribute('data-run-preset');
            if (p && p !== 'custom') applyRunPreset185(p);
        });
    });

    RUN_MODIFIER_SLIDERS_185.forEach(function (cfg) {
        var rNode = el(cfg.rangeId);
        var iNode = el(cfg.inputId);
        function commitValue(raw) {
            if (typeof canEditRunStatus === 'function' && !canEditRunStatus()) return;
            var rm = ensureRunModifiers185();
            var n = Number(raw);
            if (!Number.isFinite(n)) n = 100;
            rm[cfg.key] = Math.round(clamp(n, cfg.min, cfg.max));
            rm.preset = detectMatchingPreset185(rm);
            runtime.saveSettings();
            syncRunSetupUI();
            if (typeof broadcastHostModifiers === 'function') broadcastHostModifiers();
        }
        if (rNode) {
            rNode.addEventListener('input', function () {
                commitValue(this.value);
            });
        }
        if (iNode) {
            iNode.addEventListener('change', function () {
                commitValue(this.value);
            });
        }
    });

    var sw = el('run-start-weapon-select');
    if (sw) {
        sw.addEventListener('change', function () {
            if (typeof canEditRunStatus === 'function' && !canEditRunStatus()) return;
            var rm = ensureRunModifiers185();
            rm.startWeapon = this.value || 'rustPistol';
            rm.preset = detectMatchingPreset185(rm);
            runtime.saveSettings();
            syncRunSetupUI();
            if (typeof broadcastHostModifiers === 'function') broadcastHostModifiers();
        });
    }
    var sc = el('run-start-coins-input');
    if (sc) {
        sc.addEventListener('change', function () {
            if (typeof canEditRunStatus === 'function' && !canEditRunStatus()) return;
            var n = Number(this.value);
            if (!Number.isFinite(n) || n < 0) n = 0;
            runtimeSettings.startCoins = Math.min(Number.MAX_SAFE_INTEGER, Math.floor(n));
            runtime.saveSettings();
            syncSettingsUI();
            if (typeof broadcastHostModifiers === 'function') broadcastHostModifiers();
        });
    }
    var sf = el('run-shop-every-select');
    if (sf) {
        sf.addEventListener('change', function () {
            if (typeof canEditRunStatus === 'function' && !canEditRunStatus()) return;
            var rm = ensureRunModifiers185();
            var v = Number(this.value);
            rm.shopEvery = [3, 4, 5, 7].indexOf(v) >= 0 ? v : 5;
            rm.preset = detectMatchingPreset185(rm);
            runtime.saveSettings();
            syncRunSetupUI();
            if (typeof broadcastHostModifiers === 'function') broadcastHostModifiers();
        });
    }
}

function bindSettings() {
    el('start-settings-btn').addEventListener('click', function () {
        openSettings('start');
    });
    el('pause-settings-btn').addEventListener('click', function () {
        openSettings('pause');
    });
    el('run-settings-btn').addEventListener('click', function () {
        if (gameActive && !shopMode && !inventoryOpen) openSettings('run');
    });
    el('settings-back-btn').addEventListener('click', closeSettings);
    var quickBack = el('settings-quick-back');
    if (quickBack) quickBack.addEventListener('click', closeSettings);

    function setCameraDistance(value) {
        if (!Number.isFinite(value)) { syncSettingsUI(); return; }
        runtimeSettings.cameraZoom = Math.round(clamp(value, 0.1, 5) * 100) / 100;
        runtime.saveSettings();
        applyCameraSettingNow();
        syncSettingsUI();
    }
    el('camera-distance-select').addEventListener('input', function () {
        setCameraDistance(Number(this.value));
    });
    el('camera-distance-input').addEventListener('input', function () {
        if (this.value === '') return;
        var value = Number(this.value);
        if (Number.isFinite(value) && value >= 10 && value <= 500) setCameraDistance(value / 100);
    });
    el('camera-distance-input').addEventListener('change', function () {
        setCameraDistance(this.value === '' ? runtimeSettings.cameraZoom : Number(this.value) / 100);
    });
    el('camera-follow-select').addEventListener('change', function () {
        runtimeSettings.cameraFollow = clamp(Number(this.value) || 1, 0.5, 1.5);
        runtime.saveSettings();
        syncConfigurationIcons185();
    });
    el('screen-shake-select').addEventListener('change', function () {
        runtimeSettings.screenShake = clamp(Number(this.value), 0, 1);
        runtime.saveSettings();
        syncConfigurationIcons185();
    });
    el('enemy-hp-select').addEventListener('change', function () {
        runtimeSettings.showEnemyHP = this.value === 'on';
        runtime.saveSettings();
        syncConfigurationIcons185();
    });
    el('pc-autoaim-select').addEventListener('change', function () {
        runtimeSettings.pcAutoAim = this.value === 'on';
        if (player) {
            player.aimTargetId = null;
            player.aimLockAge = 0;
            player.aimRetargetClock = 0;
        }
        runtime.saveSettings();
        syncConfigurationIcons185();
    });
    el('start-coins-input').addEventListener('change', function () {
        var n = Number(this.value);
        if (!Number.isFinite(n) || n < 0) n = 0;
        runtimeSettings.startCoins = Math.min(Number.MAX_SAFE_INTEGER, Math.floor(n));
        this.value = String(runtimeSettings.startCoins);
        runtime.saveSettings();
        syncRunSetupUI();
        syncConfigurationIcons185();
        showToast('NEXT RUN STARTS WITH ' + runtimeSettings.startCoins + ' COINS', '#f1c40f');
    });
    el('sandbox-toggle-btn').addEventListener('click', function () {
        runtimeSettings.sandboxEnabled = !runtimeSettings.sandboxEnabled;
        runtime.saveSettings();
        if (!runtimeSettings.sandboxEnabled) closeSandbox(true);
        syncSettingsUI();
        showToast('SANDBOX ' + (runtimeSettings.sandboxEnabled ? 'ON' : 'OFF'), '#f1c40f');
    });
    el('settings-resolution-select').addEventListener('change', function () {
        renderScale = clamp(Number(this.value) || 1, 0.7, 1);
        try {
            localStorage.setItem('dungeonKnightRenderScale', String(renderScale));
        } catch (err) {}
        resize();
        syncSettingsUI();
        showToast('RESOLUTION ' + Math.round(renderScale * 100) + '%', '#fff');
    });
    el('sfx-volume-select').addEventListener('change', function () {
        setSoundVolume(this.value, false);
        syncConfigurationIcons185();
    });
    el('sound-toggle-btn').addEventListener('click', function () {
        setSoundMuted(!audio.muted, false);
        syncConfigurationIcons185();
    });
    el('fullscreen-btn').addEventListener('click', toggleFullscreen);
    el('customize-controls-btn').addEventListener('click', startControlCustomization);
    el('controls-done-btn').addEventListener('click', function (e) {
        e.stopPropagation();
        finishControlCustomization();
    });
    el('controls-reset-btn').addEventListener('click', function (e) {
        e.stopPropagation();
        resetControlLayout();
    });

    /* Interactive pointer aiming & dash trigger on the Real-Game Showcase canvas */
    var pvCanvas = el('graphics-preview-canvas');
    if (pvCanvas) {
        pvCanvas.addEventListener('pointermove', function (e) {
            if (!gfxPreviewSimScene) return;
            var r = pvCanvas.getBoundingClientRect();
            var nx = (e.clientX - r.left) / Math.max(1, r.width);
            var ny = (e.clientY - r.top) / Math.max(1, r.height);
            var z = clamp(gameplayZoom(0.74), 0.35, 1.35);
            gfxPreviewSimScene.pointerActive = true;
            gfxPreviewSimScene.pointerWorldX = gfxPreviewSimScene.camera.x + (nx * 560) / z;
            gfxPreviewSimScene.pointerWorldY = gfxPreviewSimScene.camera.y + (ny * 236) / z;
        });
        pvCanvas.addEventListener('pointerleave', function () {
            if (gfxPreviewSimScene) gfxPreviewSimScene.pointerActive = false;
        });
        pvCanvas.addEventListener('pointerdown', function () {
            if (gfxPreviewSimScene && gfxPreviewSimScene.player && gfxPreviewSimScene.player.canDash()) {
                gfxPreviewSimScene.player.requestDash();
            }
        });
    }

    var pvWeaponSel = el('graphics-preview-weapon-select');
    if (pvWeaponSel) {
        pvWeaponSel.addEventListener('change', function () {
            equipShowcaseWeapon185(this.value);
        });
    }
    var pvBiomeSel = el('graphics-preview-biome-select');
    if (pvBiomeSel) {
        pvBiomeSel.addEventListener('change', function () {
            if (gfxPreviewSimScene && this.value !== 'liveRun') {
                buildShowcaseBiomeStage185(gfxPreviewSimScene, this.value);
            }
        });
    }

    /* Native Graphics & Per-Weapon Effects Bindings */
    var graphicsBooleanSelects = [
        ['graphics-lighting-select', 'graphicsLighting'],
        ['graphics-snow-select', 'graphicsSnow'],
        ['graphics-ambient-select', 'graphicsAmbient'],
        ['graphics-glow-select', 'graphicsGlow'],
        ['graphics-cache-select', 'graphicsSpriteCache']
    ];
    graphicsBooleanSelects.forEach(function (pair) {
        var node = el(pair[0]);
        if (!node) return;
        node.addEventListener('change', function () {
            runtimeSettings[pair[1]] = this.value === 'on';
            graphicsApply();
        });
    });

    var uiColorNode = el('ui-color-mode-select');
    if (uiColorNode) {
        uiColorNode.addEventListener('change', function () {
            runtimeSettings.uiColorMode = this.value || 'default';
            if (document.body) document.body.dataset.uiColor = runtimeSettings.uiColorMode;
            runtime.saveSettings();
            syncSettingsUI();
            showToast('UI COLOR: ' + this.options[this.selectedIndex].textContent, '#f3d488');
        });
    }
    var uiSpaceNode = el('ui-space-mode-select');
    if (uiSpaceNode) {
        uiSpaceNode.addEventListener('change', function () {
            runtimeSettings.uiSpaceMode = this.value || 'normal';
            if (document.body) document.body.dataset.uiSpace = runtimeSettings.uiSpaceMode;
            runtime.saveSettings();
            syncSettingsUI();
            showToast('UI SPACING: ' + this.options[this.selectedIndex].textContent, '#70e6ff');
        });
    }

    var graphicsEnumSelects = [
        ['graphics-weapon-glow-select', 'graphicsWeaponGlow'],
        ['graphics-weapon-grow-select', 'graphicsWeaponGrow'],
        ['graphics-particles-select', 'graphicsParticles'],
        ['graphics-trails-select', 'graphicsTrails'],
        ['graphics-auras-select', 'graphicsWeaponAuras'],
        ['graphics-dmgnum-select', 'graphicsDamageNumbers'],
        ['weapon-graphics-default-select', 'weaponGraphicsDefault']
    ];
    graphicsEnumSelects.forEach(function (pair) {
        var node = el(pair[0]);
        if (!node) return;
        node.addEventListener('change', function () {
            runtimeSettings[pair[1]] = this.value;
            graphicsApply();
        });
    });

    var gFps = el('graphics-fps-select');
    if (gFps) {
        gFps.addEventListener('change', function () {
            var v = Number(this.value);
            runtimeSettings.graphicsTargetFps = [0, 60, 90, 120].indexOf(v) >= 0 ? v : 60;
            graphicsApply();
            showToast('TARGET FRAME RATE: ' + (runtimeSettings.graphicsTargetFps === 0 ? 'UNLIMITED' : runtimeSettings.graphicsTargetFps + ' FPS'), '#f3d488');
        });
    }

    var wfxSearch = el('weapon-fx-search');
    if (wfxSearch) wfxSearch.addEventListener('input', renderWeaponGraphicsUI);
    var wfxCat = el('weapon-fx-category');
    if (wfxCat) wfxCat.addEventListener('change', renderWeaponGraphicsUI);
    var wfxRar = el('weapon-fx-rarity');
    if (wfxRar) wfxRar.addEventListener('change', renderWeaponGraphicsUI);

    var wfxAllMax = el('weapon-fx-all-max');
    if (wfxAllMax) {
        wfxAllMax.addEventListener('click', function () {
            runtimeSettings.weaponGraphics = {};
            runtimeSettings.weaponGraphicsDefault = 'max';
            graphicsApply();
            showToast('ALL WEAPONS SET TO MAX EFFECTS', '#f3d488');
        });
    }
    var wfxAllRed = el('weapon-fx-all-reduced');
    if (wfxAllRed) {
        wfxAllRed.addEventListener('click', function () {
            runtimeSettings.weaponGraphics = {};
            runtimeSettings.weaponGraphicsDefault = 'reduced';
            graphicsApply();
            showToast('ALL WEAPONS SET TO REDUCED EFFECTS', '#f3d488');
        });
    }
    var wfxLegendsMax = el('weapon-fx-legends-max');
    if (wfxLegendsMax) {
        wfxLegendsMax.addEventListener('click', function () {
            runtimeSettings.weaponGraphicsDefault = 'reduced';
            runtimeSettings.weaponGraphics = {};
            if (typeof WEAPON_DEFS !== 'undefined') {
                Object.keys(WEAPON_DEFS).forEach(function (id) {
                    var r = WEAPON_DEFS[id] && WEAPON_DEFS[id].rarity;
                    if (r === 'legendary' || r === 'mythical') {
                        runtimeSettings.weaponGraphics[id] = 'max';
                    }
                });
            }
            graphicsApply();
            showToast('LEGENDARY & MYTHICAL WEAPONS SET TO MAX', '#f3d488');
        });
    }
    var wfxReset = el('weapon-fx-reset');
    if (wfxReset) {
        wfxReset.addEventListener('click', function () {
            if (runtime.weapons && typeof runtime.weapons.resetEffectLevels === 'function') {
                runtime.weapons.resetEffectLevels();
            }
            graphicsApply();
            showToast('WEAPON GRAPHICS OVERRIDES CLEARED', '#f3d488');
        });
    }

    var perfBtn = el('graphics-performance-btn');
    if (perfBtn) perfBtn.addEventListener('click', function () { graphicsPreset(true); });
    var defBtn = el('graphics-default-btn');
    if (defBtn) defBtn.addEventListener('click', function () { graphicsPreset(false); });

    bindRunSetupControls();

    el('reset-settings-btn').addEventListener('click', function () {
        runtime.resetSettings();
        runtimeSettings = runtime.settings;
        audio.volume = 1;
        audio.muted = false;
        renderScale = 1;
        try {
            localStorage.setItem('dungeonKnightRenderScale', '1');
        } catch (err) {}
        resetControlLayout();
        resize();
        applyCameraSettingNow();
        graphicsInvalidate();
        syncSettingsUI();
        showToast('SETTINGS RESET', '#fff');
    });
    syncSettingsUI();
    applyControlLayout();
    setupControlCustomization();
}

DKBoot.add(53, "settings", function () {
    settingsReturnScreen = 'start';
    controlsCustomizing = false;
    controlNodes = ['joystick-zone', 'fire-btn', 'switch-btn', 'ability-btn', 'dash-btn', 'sisu-reload-btn'];
});

DKBoot.add(105, "graphics-settings", function () {
    graphicsControls = [
        ['graphics-weapon-glow-select', 'graphicsWeaponGlow'],
        ['graphics-weapon-grow-select', 'graphicsWeaponGrow'],
        ['graphics-lighting-select', 'graphicsLighting'],
        ['graphics-snow-select', 'graphicsSnow'],
        ['graphics-ambient-select', 'graphicsAmbient'],
        ['graphics-glow-select', 'graphicsGlow'],
        ['graphics-particles-select', 'graphicsParticles'],
        ['graphics-trails-select', 'graphicsTrails'],
        ['graphics-auras-select', 'graphicsWeaponAuras'],
        ['graphics-dmgnum-select', 'graphicsDamageNumbers'],
        ['graphics-fps-select', 'graphicsTargetFps'],
        ['graphics-cache-select', 'graphicsSpriteCache'],
        ['weapon-graphics-default-select', 'weaponGraphicsDefault']
    ];
    window.addEventListener('resize', graphicsInvalidate);
    document.addEventListener('dk-language-change', function () {
        syncGraphicsPreviewPills185();
        updateGraphicsFocusNote185(gfxPreviewFocusKey);
        renderWeaponGraphicsUI();
        syncRunSetupUI();
        if (runtime.i18n181 && typeof runtime.i18n181.apply === "function") {
            runtime.i18n181.apply(el("settings-screen"));
            runtime.i18n181.apply(el("run-setup-screen"));
        }
    });
    document.addEventListener('visibilitychange', function () {
        graphicsLastDraw = -Infinity;
    });
    runtime.runSetup185 = {
        open: openRunSetup,
        close: closeRunSetup,
        sync: syncRunSetupUI,
        applyPreset: applyRunPreset185,
        reset: resetRunModifiers185,
        presets: RUN_MODIFIER_PRESETS_185,
        renderWeaponGraphics: renderWeaponGraphicsUI,
        drawPreviewFrame: drawGraphicsPreviewFrame185,
        installConfigIcons: installConfigurationIcons185
    };
});
