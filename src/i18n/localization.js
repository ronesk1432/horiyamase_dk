/* i18n/localization.js — Runtime localization engine (dictionaries live in src/i18n/locales/). */
'use strict';

DKBoot.add(158, "registration", function () {
(initializeI18n181 = (function () {
    'use strict';
    var catalog = GAME_DATA.i18n || {}, english = catalog.en || {}, thai = catalog.th || {},
        language = 'en', initialized = false, observer = null,
        textRecords = new WeakMap(), attributeRecords = new WeakMap(), cache = new Map(),
        exact = Object.create(null), partial = Object.create(null), phrasePattern = null,
        properNames = new Set(), properPattern = null, localizedNames = [], messages = [],
        attributes = ['title', 'aria-label', 'placeholder', 'aria-valuetext'];
    function escapeRE(value) { return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
    function add(source, target, includePartial) {
        if (!source || typeof target !== 'string' || source === target || properNames.has(source.trim().toLowerCase())) return;
        exact[source.trim()] = target;
        if (includePartial) partial[source.trim().toLowerCase()] = target;
    }
    function compile() {
        // Dynamic labels are authored as complete Thai messages, with numeric
        // placeholders, before the compatibility word lookup is considered.
        messages = (thai.messages || []).map(function (entry) {
            return { pattern: new RegExp(entry.pattern, 'i'), text: entry.text };
        });
        // Names are identity, while UI labels and mechanical explanations are localized.
        var names = [];
        function preserve(name) {
            if (!name || typeof name !== 'string') return;
            var key = name.trim().toLowerCase();
            if (!key || properNames.has(key)) return;
            properNames.add(key); names.push(name.trim());
        }
        Object.keys(english.content || {}).forEach(function(kind) {
            Object.keys(english.content[kind]).forEach(function(id) {
                var entry = english.content[kind][id], localized = thai.content && thai.content[kind] && thai.content[kind][id];
                preserve(entry.name);
                if (localized && entry.name) {
                    if (['enemies','biomes','memories','synergies'].indexOf(kind) >= 0 && localized.name && localized.name !== entry.name)
                        localizedNames.push({from:localized.name,to:entry.name});
                    localized.name = entry.name;
                }
            });
        });
        Object.keys(runtime.content).forEach(function(bucket) {
            var values = runtime.content[bucket];
            if (!values || typeof values !== 'object') return;
            Object.keys(values).forEach(function(id) { if(values[id] && values[id].name) preserve(values[id].name); });
        });
        (runtime.content.biomes || []).forEach(function(biome) { preserve(biome.resonance); });
        ['Burn','Freeze','Shock','Poison','Rift','Curse','Stun','Slow','Oath Vow','Widow Silk','Tessellated','Summon Tag'].forEach(preserve);
        names.sort(function(a,b) { return b.length-a.length; });
        properPattern = names.length ? new RegExp('(^|[^A-Za-z])(' + names.map(escapeRE).join('|') + ')(?=$|[^A-Za-z])', 'gi') : null;
        localizedNames.sort(function(a,b) { return b.from.length-a.from.length; });
        Object.assign(thai.ui, {
            "UI COLOR THEME": "โทนสีหน้าต่าง UI",
            "Choose interface background color and darkness.": "เลือกโทนสีพื้นหลังและความเข้มของหน้าต่าง UI",
            "Choose the interface color scheme, including Slightly More Black or themed dark palettes.": "เลือกโทนสีของหน้าต่าง UI รวมถึงโหมดสีดำเข้มขึ้นหรือธีมสีเข้มต่างๆ",
            "DEFAULT CHARCOAL": "สีเทาเข้มมาตรฐาน (Default)",
            "DEFAULT · SLIGHTLY MORE BLACK": "สีดำเข้มขึ้นเล็กน้อย (Slightly More Black)",
            "DEEP OBSIDIAN": "สีดำนิล (Deep Obsidian)",
            "DEEP OBSIDIAN BLACK": "สีดำนิล (Deep Obsidian)",
            "MIDNIGHT SLATE": "สีน้ำเงินมิดไนท์ (Midnight Slate)",
            "MIDNIGHT SLATE BLUE": "สีน้ำเงินมิดไนท์ (Midnight Slate)",
            "CRIMSON KEEP": "สีแดงคริมสัน (Crimson)",
            "CRIMSON BLOODSTONE": "สีแดงคริมสัน (Crimson)",
            "EMERALD VAULT": "สีเขียวมรกต (Emerald)",
            "EMERALD SANCTUM": "สีเขียวมรกต (Emerald)",
            "VOID AMETHYST": "สีม่วงอเมทิสต์ (Amethyst)",
            "AMETHYST VOID": "สีม่วงอเมทิสต์ (Amethyst)",
            "UI FREE SPACE & PADDING": "ระยะห่างและพื้นที่ว่าง UI",
            "Reduce unused blank space and padding around text and cards.": "ลดพื้นที่ว่างและขอบที่ไม่ได้ใช้งานรอบข้อความและปุ่ม",
            "Reduce wasted blank space around text, cards, and panels across all menus.": "ลดพื้นที่ว่างส่วนเกินรอบข้อความ การ์ด และหน้าต่างในทุกเมนู",
            "NORMAL · BALANCED": "ระยะห่างปกติ (Normal)",
            "NORMAL SPACING": "ระยะห่างปกติ (Normal)",
            "COMPACT · REDUCED SPACE": "กระชับ · ลดพื้นที่ว่าง (Compact)",
            "COMPACT · LESS BLANK SPACE": "กระชับ · ลดพื้นที่ว่าง (Compact)",
            "ULTRA TIGHT · MINIMAL SPACE": "กระชับพิเศษ · พื้นที่ต่ำสุด (Ultra)",
            "ULTRA COMPACT · MAX CONTENT": "กระชับพิเศษ · เนื้อหาสูงสุด (Ultra)",
            "SPACIOUS · EXTRA ROOM": "โปร่งโล่ง · เพิ่มพื้นที่ว่าง (Spacious)",
            "SPACIOUS · EXTRA BREATHING ROOM": "โปร่งโล่ง · เพิ่มพื้นที่ว่าง (Spacious)",
            "SELECT AN ENTRY TO INSPECT": "เลือกรายการเพื่อดูข้อมูล",
            "Click any weapon, item, skill, or enemy card to view its full stats, description, and combat mechanics.": "คลิกที่อาวุธ ไอเทม สกิล หรือศัตรูในตารางเพื่อดูค่าสถานะ คำอธิบาย และกลไกการต่อสู้แบบเต็ม"
        });
        Object.keys(thai.ui || {}).forEach(function (key) { add(key, thai.ui[key], key.length > 12); });
        Object.keys(thai.tokens || {}).forEach(function (key) { add(key, thai.tokens[key], true); });
        Object.keys(thai.content || {}).forEach(function (kind) {
            var en = (english.content || {})[kind] || {}, th = thai.content[kind];
            Object.keys(th).forEach(function (id) {
                Object.keys(th[id]).forEach(function (field) { if(field !== 'name') add(en[id] && en[id][field], th[id][field], true); });
            });
        });
        var phrases = Object.keys(partial).sort(function (a, b) { return b.length - a.length; });
        phrasePattern = phrases.length ? new RegExp('(^|[^A-Za-z])(' + phrases.map(escapeRE).join('|') + ')(?=$|[^A-Za-z])', 'gi') : null;
    }
    function translate(value, locale) {
        var source = String(value === undefined || value === null ? '' : value), lang = locale || language;
        if (lang !== 'th' || !/[A-Za-z]/.test(source)) return source;
        if (properNames.has(source.trim().toLowerCase())) return source;
        if (cache.has(source)) return cache.get(source);
        var trim = source.trim(), translated = exact[trim];
        if (translated === undefined) {
            for (var i = 0; i < messages.length; i++) {
                var match = messages[i].pattern.exec(trim);
                if (!match) continue;
                translated = messages[i].text.replace(/\{(\d+)\}/g, function (_, index) {
                    return translate(match[Number(index)] || '', 'th');
                });
                break;
            }
        }
        if (translated === undefined) {
            var protectedNames = [];
            translated = properPattern ? source.replace(properPattern, function(_, prefix, name) { protectedNames.push(name); return prefix + '\uE000' + (protectedNames.length-1) + '\uE001'; }) : source;
            if (phrasePattern) translated = translated.replace(phrasePattern, function (_, prefix, key) { return prefix + partial[key.toLowerCase()]; });
            translated = translated.replace(/(\d(?:[\d.,]*))\s*[sS]\b/g, '$1 วิ');
            translated = translated.replace(/\uE000(\d+)\uE001/g, function(_, index) { return protectedNames[Number(index)]; });
        } else translated = source.slice(0, source.indexOf(trim)) + translated + source.slice(source.indexOf(trim) + trim.length);
        localizedNames.forEach(function(pair) { translated = translated.split(pair.from).join(' ' + pair.to + ' '); });
        if (cache.size > 2500) cache.clear();
        cache.set(source, translated);
        return translated;
    }
    function skipped(node) {
        var parent = node.nodeType === 1 ? node : node.parentElement;
        return !!(parent && parent.closest('script,style,code,textarea,#ui-layer,[data-i18n-ignore]'));
    }
    function translateText(node) {
        if (!node || node.nodeType !== 3 || skipped(node)) return;
        var old = textRecords.get(node), source = old && node.nodeValue === old.translated ? old.original : node.nodeValue,
            value = translate(source);
        textRecords.set(node, { original: source, translated: value });
        if (node.nodeValue !== value) node.nodeValue = value;
    }
    function translateAttributes(node) {
        if (!node || node.nodeType !== 1 || skipped(node)) return;
        var records = attributeRecords.get(node) || {};
        attributes.forEach(function (name) {
            if (!node.hasAttribute(name)) return;
            var current = node.getAttribute(name), old = records[name], source = old && current === old.translated ? old.original : current,
                translated = translate(source);
            records[name] = { original: source, translated: translated };
            if (current !== translated) node.setAttribute(name, translated);
        });
        attributeRecords.set(node, records);
    }
    function translateTree(root) {
        if (!root || skipped(root)) return;
        if (root.nodeType === 3) { translateText(root); return; }
        if (root.nodeType === 1) translateAttributes(root);
        var walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {acceptNode:function(node){return node.nodeType===1&&node.matches('script,style,code,textarea,[data-i18n-ignore]')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT;}}), node;
        while ((node = walker.nextNode())) {
            if (node.nodeType === 3) translateText(node); else translateAttributes(node);
        }
    }
    function observe() { if (observer && language === 'th') observer.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: attributes }); }
    function apply(root) {
        if (observer) observer.disconnect();
        translateTree(root || document.body);
        observe();
    }
    function refreshHUD() {
        if (!player) return;
        updateHUD(); updateWeaponHUD(); updateCooldownHUD();
        if (typeof syncSisuAmmoHUD === 'function') syncSisuAmmoHUD();
    }
    function setLanguage(next, save) {
        language = next === 'th' ? 'th' : 'en';
        runtime.settings.language = language;
        document.documentElement.lang = language;
        var select = document.getElementById('language-select');
        if (select) select.value = language;
        if (save !== false) runtime.saveSettings();
        apply(); refreshHUD(); apply();
        if (initialized) document.dispatchEvent(new CustomEvent('dk-language-change', { detail: { language: language } }));
        return language;
    }
    function bindLanguageControl() {
        if (document.getElementById('language-select')) return;
        var grid = document.querySelector('#settings-screen .settings-grid');
        if (!grid) return;
        var panel = document.createElement('div'), row = document.createElement('label'), copy = document.createElement('span'),
            heading = document.createElement('strong'), note = document.createElement('span'), select = document.createElement('select');
        panel.className = 'settings-panel settings-panel-wide';
        row.className = 'setting-row language-setting-row'; row.htmlFor = 'language-select';
        heading.textContent = 'LANGUAGE'; note.textContent = 'Choose your language. Changes apply immediately and are saved.';
        copy.appendChild(heading); copy.appendChild(note); select.id = 'language-select'; select.setAttribute('aria-label', 'Language');
        [['en','English'],['th','ไทย']].forEach(function (entry) { var option = document.createElement('option'); option.value = entry[0]; option.textContent = entry[1]; option.setAttribute('data-i18n-ignore',''); select.appendChild(option); });
        select.addEventListener('change', function () { setLanguage(this.value); });
        row.appendChild(copy); row.appendChild(select); panel.appendChild(row); grid.insertBefore(panel, grid.firstChild);
    }
    function wrapRender(original, rootId) {
        return function () { var result = original.apply(this, arguments); apply(document.getElementById(rootId)); return result; };
    }
    function searchable(original, inputId, gridId, countId, rootId) {
        return function () {
            var input = document.getElementById(inputId), query = input && input.value, localized = language === 'th' && /[\u0e00-\u0e7f]/.test(query || '');
            if (localized) input.value = '';
            var result;
            try { result = original.apply(this, arguments); } finally { if (localized) input.value = query; }
            apply(document.getElementById(rootId));
            if (localized) {
                var grid = document.getElementById(typeof gridId === 'function' ? gridId() : gridId), cards = grid ? Array.prototype.slice.call(grid.querySelectorAll('.shop-card,.trial-card')) : [], visible = 0;
                cards.forEach(function (card) { var match = card.textContent.toLowerCase().indexOf(query.trim().toLowerCase()) >= 0; card.hidden = !match; card.style.display = match ? '' : 'none'; if (match) visible++; });
                var count = document.getElementById(countId); if (count) count.textContent = visible + ' / ' + cards.length;
                if (!visible && grid) { var empty = document.createElement('p'); empty.className = 'i18n-search-empty'; empty.textContent = translate('No matching entries.'); grid.appendChild(empty); }
            }
            return result;
        };
    }
    function installCanvasText() {
        if (typeof CanvasRenderingContext2D === 'undefined') return;
        ['fillText','strokeText','measureText'].forEach(function (method) {
            var original = CanvasRenderingContext2D.prototype[method];
            CanvasRenderingContext2D.prototype[method] = function (text) {
                if (language !== 'th') return original.apply(this, arguments);
                var str = text === undefined || text === null ? '' : String(text);
                if (!/[A-Za-z]/.test(str)) return original.apply(this, arguments);
                var output = translate(str);
                if (output === str && !/[\u0e00-\u0e7f]/.test(output)) return original.apply(this, arguments);
                var args = Array.prototype.slice.call(arguments), font = this.font;
                args[0] = output;
                var size = /([\d.]+)px/.exec(font), weight = /bold|[56789]00/.test(font) ? '700' : '400';
                this.font = weight + ' ' + Math.max(12, size ? Number(size[1]) * 1.2 : 12) + 'px "Noto Sans Thai", Tahoma, sans-serif';
                try { return original.apply(this, args); } finally { this.font = font; }
            };
        });
    }
    function selftest() {
        var checks = {}, fragment = document.createElement('div'), label = document.createElement('span'), input = document.createElement('input'), saved = language;
        checks.menuTranslation = translate('SETTINGS','th') === 'ตั้งค่า';
        checks.numericHUD = translate('WAVE 25 · HP 30/30 · MANA 4/200','th').indexOf('25') >= 0 && translate('WAVE 25 · HP 30/30 · MANA 4/200','th').indexOf('30/30') >= 0;
        checks.englishStable = translate('WAVE 25','en') === 'WAVE 25';
        checks.authoredWaveMessage = translate('Wave 5 cleared. Buy weapons, items, and skills before wave 6.','th') === 'ผ่านระลอก 5 แล้ว เตรียมอุปกรณ์ก่อนเริ่มระลอก 6';
        checks.authoredGunFacts = translate('Germany · 1942 · 7.92 × 57 mm · 75-round belt · bonus weapon\n75 ROUNDS · 3.3 S RELOAD\n1200 RPM · SHORT BURSTS KEEP THE BARREL COOL','th').indexOf('ความจุ 75 นัด · รีโหลด 3.3 วินาที') >= 0;
        checks.uniqueSkillNamesPreserved = translate('STORM RELAY','th') === 'STORM RELAY' && translate('ASTRAL BLADES','th') === 'ASTRAL BLADES' && translate('STASIS DIAL','th') === 'STASIS DIAL';
        checks.enemyAndBiomeNamesPreserved = translate('Arc Skimmer','th') === 'Arc Skimmer' && translate('NIGHT WINTER','th') === 'NIGHT WINTER' && translate('BIOME · NIGHT WINTER','th').indexOf('NIGHT WINTER') >= 0;
        checks.statusNamesPreserved = translate('BURN','th') === 'BURN' && translate('POISON','th') === 'POISON';
        label.textContent = 'SETTINGS'; input.id = 'i18n-test-id'; input.value = 'mg42'; input.setAttribute('aria-label','Language'); fragment.appendChild(label); fragment.appendChild(input);
        language = 'th'; translateTree(fragment); checks.domTranslated = label.textContent === 'ตั้งค่า' && input.getAttribute('aria-label') === 'ภาษา';
        language = 'en'; translateTree(fragment); checks.domRestored = label.textContent === 'SETTINGS' && input.getAttribute('aria-label') === 'Language';
        checks.identifiersPreserved = input.id === 'i18n-test-id' && input.value === 'mg42'; language = saved;
        checks.catalogParity = Object.keys(english.content || {}).every(function (kind) { return Object.keys(english.content[kind]).every(function (id) { return thai.content[kind] && thai.content[kind][id] && Object.keys(english.content[kind][id]).every(function (field) { return !!thai.content[kind][id][field]; }); }); });
        return { pass: Object.keys(checks).every(function (key) { return checks[key] === true; }), checks: checks };
    }
    return function initialize() {
        if (initialized) return runtime.i18n181;
        compile(); bindLanguageControl();
        if (!runtime.uiHooks) runtime.uiHooks = { settingsSync: [], hudText: null };
        runtime.uiHooks.hudText = function (id, value, writeRaw) {
            var source = String(value), translated = translate(source), result = writeRaw(id, translated), node = document.getElementById(id);
            if (node && node.childNodes.length === 1 && node.firstChild.nodeType === 3) textRecords.set(node.firstChild, { original: source, translated: translated });
            return result;
        };
        runtime.uiHooks.settingsSync.push(function () {
            var next = runtime.settings.language === 'th' ? 'th' : 'en';
            if (next !== language) setLanguage(next, false);
            else { var select = document.getElementById('language-select'); if (select) select.value = next; apply(document.getElementById('settings-screen')); apply(document.getElementById('run-setup-screen')); }
        });
        renderShop = wrapRender(renderShop, 'shop-room-ui'); renderCache = wrapRender(renderCache, 'cache-screen');
        renderInventory = wrapRender(renderInventory, 'inventory-screen');
        renderWiki = searchable(renderWiki, 'wiki-search', 'wiki-grid', 'wiki-count', 'wiki-screen');
        renderV18Sandbox = searchable(renderV18Sandbox, 'sandbox-v18-search', 'sandbox-v18-grid', 'sandbox-v18-count', 'sandbox-screen');
        renderTrialSelection = searchable(renderTrialSelection, 'trial-search', function () { return trialTab === 'weapon' ? 'trial-weapons' : trialTab === 'item' ? 'trial-items' : trialTab === 'active' ? 'trial-skills' : 'trial-enemies'; }, null, 'trial-screen');
        installCanvasText();
        observer = new MutationObserver(function (records) {
            observer.disconnect();
            records.forEach(function (record) {
                if (record.type === 'characterData') translateText(record.target);
                else if (record.type === 'attributes') translateAttributes(record.target);
                else Array.prototype.forEach.call(record.addedNodes, translateTree);
            });
            observe();
        });
        initialized = true;
        runtime.i18n181 = { version: '1.8.2', setLanguage: setLanguage, getLanguage: function () { return language; }, translate: translate, apply: apply, selftest: selftest, test: selftest,
            coverage: function () { return { sentences: Object.keys(thai.ui || {}).length, tokens: Object.keys(thai.tokens || {}).length, contentEntries: Object.keys(thai.content || {}).reduce(function (n, kind) { return n + Object.keys(thai.content[kind]).length; }, 0), offlineFont: 'Press Start 2P (English), Noto Sans Thai (Thai)' }; } };
        setLanguage(runtime.settings.language, false);
        return runtime.i18n181;
    };
})());
});

