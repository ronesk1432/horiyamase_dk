
/* ui/training.js — data, mechanics, and static art belong to this content family. */
'use strict';



function syncSandboxButton() {
        var btn = el('wiki-btn');
        if (!btn) return;
        var mpBlocked = typeof isSandboxAllowed === 'function' && !isSandboxAllowed();
        var active = !!(!mpBlocked && runtimeSettings.sandboxEnabled && gameActive && !shopMode && !inventoryOpen);
        btn.textContent = active ? 'SANDBOX' : 'WIKI';
        btn.title = active ? 'Open Sandbox tools (K opens the Field Guide)' : 'Open Field Guide';
        btn.setAttribute('aria-label', active ? 'Open Sandbox tools' : 'Open Field Guide');
        btn.classList.toggle('sandbox-active', active);
        if (typeof v18SyncHudVisibility === 'function') v18SyncHudVisibility();
    }

function populateSandboxMenus() {
        function fill(id, defs) {
            var node = el(id);
            if (!node) return;
            node.textContent = '';
            Object.keys(defs)
                .sort(function (a, b) {
                    return defs[a].name.localeCompare(defs[b].name);
                })
                .forEach(function (key) {
                    var option = document.createElement('option');
                    option.value = key;
                    option.textContent =
                        defs[key].name + ' · ' + String(defs[key].rarity || '').toUpperCase();
                    node.appendChild(option);
                });
        }
        fill('sandbox-item-select', ITEM_DEFS);
        fill('sandbox-weapon-select', WEAPON_DEFS);
        fill('sandbox-skill-select', ACTIVE_DEFS);
    }

function openSandbox() {
        if (typeof isSandboxAllowed === 'function' && !isSandboxAllowed()) {
            showToast('SANDBOX IS DISABLED IN MULTIPLAYER', '#ff6b6b');
            return;
        }
        if (el('sandbox-screen').style.display === 'flex') return;
        if (!runtimeSettings.sandboxEnabled || !gameActive || shopMode || inventoryOpen) return;
        populateSandboxMenus();
        renderV18Sandbox();
        resetInputState();
        sandboxWasPaused = gamePaused;
        gamePaused = true;
        pauseReason = 'sandbox';
        el('pause-screen').style.display = 'none';
        el('sandbox-wave-label').textContent = 'WAVE ' + wave;
        el('sandbox-screen').style.display = 'flex';
        el('sandbox-v18-status').textContent = 'The dungeon waits while you browse.';
        el('sandbox-v18-status').hidden = true;
        el('sandbox-screen').scrollTop = 0;
    }

function closeSandbox(force) {
        resetInputState();
        var node = el('sandbox-screen');
        if (node) node.style.display = 'none';
        if (!gameActive) return;
        if (pauseReason === 'sandbox') {
            if (force || !sandboxWasPaused) {
                gamePaused = false;
                pauseReason = '';
            } else {
                gamePaused = true;
                pauseReason = 'pause';
                el('pause-screen').style.display = 'flex';
            }
            lastTime = performance.now();
        }
        syncSandboxButton();
    }

function sandboxEndWave() {
        if (!gameActive || shopMode) return;
        for (var i = 0; i < enemies.length; i++) enemies[i].dead = true;
        enemies = [];
        waveTransition = false;
        checkWaveClear(1);
        showToast('WAVE FINISHED', '#f1c40f');
        closeSandbox(false);
    }

function sandboxAddCoins() {
        var input = el('sandbox-coins-input'),
            amount = Math.max(0, Math.floor(Number(input && input.value) || 0));
        coins = Math.min(Number.MAX_SAFE_INTEGER, coins + amount);
        updateHUD();
        showToast('+' + amount + ' COINS', '#f1c40f');
    }

function sandboxRefill() {
        if (!player) return;
        player.hp = player.maxHp;
        player.armor = player.maxArmor;
        player.mana = player.maxMana;
        updateHUD();
        showToast('REFILLED', '#2ecc71');
    }

function sandboxClearShots() {
        var cleared = 0;
        for (var i = 0; i < bullets.length; i++)
            if (!bullets[i].dead && !bullets[i].friendly) {
                bullets[i].dead = true;
                cleared++;
            }
        showToast(cleared + ' SHOTS CLEARED', '#74b9ff');
    }

function sandboxGiveItem() {
        var id = el('sandbox-item-select').value;
        if (!id) return;
        if (grantItem(id)) {
            showToast(ITEM_DEFS[id].name + ' ADDED', rarityColor(ITEM_DEFS[id].rarity));
            renderInventory();
        } else showToast('ALREADY OWNED', '#aaa');
    }

function sandboxGiveWeapon() {
        var id = el('sandbox-weapon-select').value,
            w = player && player.getWeapon(id);
        if (!player || !WEAPON_DEFS[id]) return;
        if (w) {
            w.level++;
            showToast(w.name + ' LV ' + w.level, w.color);
        } else {
            w = weaponCopy(id);
            player.inventory.push(w);
            player.weaponIndex = player.inventory.length - 1;
            player.weapon = w;
            showToast(w.name + ' ADDED', w.color);
        }
        updateWeaponHUD();
    }

function sandboxGiveSkill() {
        var id = el('sandbox-skill-select').value;
        if (!player || !ACTIVE_DEFS[id]) return;
        player.activeSkills[id] = (player.activeSkills[id] || 0) + 1;
        player.equipActiveSkill(id);
        showToast(
            ACTIVE_DEFS[id].name + ' LV ' + player.activeSkills[id],
            rarityColor(ACTIVE_DEFS[id].rarity),
        );
    }

function bindSandbox() {
        populateSandboxMenus();
        el('sandbox-close-btn').addEventListener('click', function () {
            closeSandbox(false);
        });
        el('sandbox-end-wave-btn').addEventListener('click', sandboxEndWave);
        el('sandbox-add-coins-btn').addEventListener('click', sandboxAddCoins);
        el('sandbox-refill-btn').addEventListener('click', sandboxRefill);
        el('sandbox-clear-shots-btn').addEventListener('click', sandboxClearShots);
        el('sandbox-give-item-btn').addEventListener('click', sandboxGiveItem);
        el('sandbox-give-weapon-btn').addEventListener('click', sandboxGiveWeapon);
        el('sandbox-give-skill-btn').addEventListener('click', sandboxGiveSkill);
        syncSandboxButton();
    }

function trialCatalog(group) {
        return group === 'weapon'
            ? WEAPON_DEFS
            : group === 'item'
              ? ITEM_DEFS
              : group === 'active'
                ? ACTIVE_DEFS
                : ENEMY_BASE;
    }

function trialEnemyIds() {
        return Object.keys(ENEMY_BASE).filter(function (id) {
            var def = ENEMY_BASE[id];
            return !def.boss && !def.isBoss && !/boss/i.test(id);
        });
    }

function trialQuantity(value) {
        var count = Math.floor(Number(value));
        return Number.isFinite(count) ? clamp(count, 0, Number.MAX_SAFE_INTEGER) : 0;
    }

function trialSetItems(value) {
        trialItems = {};
        if (Array.isArray(value)) {
            value.forEach(function (id) {
                if (ITEM_DEFS[id])
                    trialItems[id] = ITEM_DEFS[id].unique ? 1 : (trialItems[id] || 0) + 1;
            });
        } else if (value && typeof value === 'object') {
            Object.keys(value).forEach(function (id) {
                if (!ITEM_DEFS[id]) return;
                var count = trialQuantity(value[id]);
                if (count) trialItems[id] = ITEM_DEFS[id].unique ? 1 : count;
            });
        }
    }

function trialIsSelected(group, id) {
        return group === 'weapon'
            ? trialWeapons.indexOf(id) >= 0
            : group === 'item'
              ? (trialItems[id] || 0) > 0
              : group === 'active'
                ? trialSkills.indexOf(id) >= 0
                : trialEnemies.indexOf(id) >= 0;
    }

function trialSelectionList(group) {
        return group === 'weapon' ? trialWeapons : group === 'active' ? trialSkills : trialEnemies;
    }

function trialItemTotal() {
        return Object.keys(trialItems).reduce(function (sum, id) {
            return sum + (trialItems[id] || 0);
        }, 0);
    }

function trialRefreshCards() {
        var grid = el(
            trialTab === 'weapon'
                ? 'trial-weapons'
                : trialTab === 'item'
                  ? 'trial-items'
                  : trialTab === 'active'
                    ? 'trial-skills'
                    : 'trial-enemies',
        );
        Array.prototype.forEach.call(grid.querySelectorAll('.trial-card'), function (button) {
            var id = button.dataset.id,
                group = button.dataset.group,
                def = trialCatalog(group)[id],
                selected = trialIsSelected(group, id),
                tag = button.querySelector('.trial-card-tag');
            button.classList.toggle('selected', selected);
            button.setAttribute('aria-pressed', String(selected));
            tag.textContent =
                group === 'weapon'
                    ? selected
                        ? (trialWeapon === id ? 'IN HAND' : 'IN LOADOUT') + ' · ' + def.category
                        : 'ADD TO LOADOUT · ' + def.category
                    : group === 'item'
                      ? selected
                          ? 'EQUIPPED × ' + trialItems[id]
                          : def.unique
                            ? 'UNIQUE ITEM · CLICK TO EQUIP'
                            : 'STACKABLE · CLICK TO EQUIP'
                      : group === 'active'
                        ? selected
                            ? trialSkills[0] === id
                                ? 'ACTIVE ON E'
                                : 'OWNED · EQUIP IN INVENTORY'
                            : 'ADD SKILL'
                        : selected
                          ? 'IN ENEMY ROSTER'
                          : 'ADD TO ROSTER';
            if (group === 'item' && !def.unique) {
                var controls = button.parentNode.querySelector('.trial-stack-controls');
                if (controls) {
                    controls.querySelector('.trial-stack-minus').disabled = !(trialItems[id] > 0);
                    controls.querySelector('.trial-stack-plus').disabled =
                        trialItems[id] >= Number.MAX_SAFE_INTEGER;
                    var input = controls.querySelector('input');
                    if (document.activeElement !== input) input.value = String(trialItems[id] || 0);
                }
            }
        });
    }

function trialCard(group, id) {
        var def = trialCatalog(group)[id],
            button = document.createElement('button');
        button.className = 'trial-card';
        button.type = 'button';
        button.dataset.id = id;
        button.dataset.group = group;
        button.dataset.rarity = def.rarity || 'common';
        button.appendChild(createWikiArt(group, id, def, 58));
        var name = document.createElement('strong');
        name.textContent = def.name;
        name.style.color = def.color || rarityColor(def.rarity || 'common');
        button.appendChild(name);
        var description = document.createElement('span');
        description.textContent =
            group === 'enemy' ? def.desc || ENEMY_GUIDE[id] || 'A dungeon inhabitant.' : def.desc || '';
        button.appendChild(description);
        var facts = document.createElement('small');
        facts.textContent =
            group === 'weapon'
                ? 'DMG ' +
                  def.damage +
                  ' · ' +
                  (def.rate / 1000).toFixed(2) +
                  'S' +
                  (def.mana ? ' · MANA ' + def.mana : '')
                : group === 'enemy'
                  ? 'HP ' + fmt(def.hp * 1.15) + ' · SPEED ' + fmt(def.speed)
                  : group === 'active'
                    ? 'E TO CAST · ' + String(def.rarity || 'common').toUpperCase()
                    : String(def.rarity || 'common').toUpperCase();
        button.appendChild(facts);
        var tag = document.createElement('small');
        tag.className = 'trial-card-tag';
        button.appendChild(tag);
        button.addEventListener('click', function () {
            if (group === 'item') {
                if (trialItems[id]) delete trialItems[id];
                else trialItems[id] = 1;
            } else {
                var selected = trialSelectionList(group),
                    index = selected.indexOf(id);
                if (index >= 0) selected.splice(index, 1);
                else selected.push(id);
                if (group === 'weapon' && selected.indexOf(trialWeapon) < 0)
                    trialWeapon = selected[0] || '';
            }
            renderTrialSelection(el('trial-selected-only').checked);
        });
        if (group !== 'item' || def.unique) return button;
        var wrap = document.createElement('div');
        wrap.className = 'trial-item-stack';
        wrap.appendChild(button);
        var controls = document.createElement('div');
        controls.className = 'trial-stack-controls';
        var minus = document.createElement('button');
        minus.type = 'button';
        minus.className = 'trial-stack-minus';
        minus.textContent = '−';
        minus.setAttribute('aria-label', 'Remove one ' + def.name);
        var input = document.createElement('input');
        input.type = 'number';
        input.min = '0';
        input.max = String(Number.MAX_SAFE_INTEGER);
        input.step = '1';
        input.inputMode = 'numeric';
        input.setAttribute('aria-label', def.name + ' quantity');
        input.value = String(trialItems[id] || 0);
        var plus = document.createElement('button');
        plus.type = 'button';
        plus.className = 'trial-stack-plus';
        plus.textContent = '+';
        plus.setAttribute('aria-label', 'Add one ' + def.name);
        function setCount(count) {
            count = trialQuantity(count);
            if (count) trialItems[id] = count;
            else delete trialItems[id];
            input.value = String(count);
            renderTrialSelection(el('trial-selected-only').checked);
        }
        minus.addEventListener('click', function () {
            setCount((trialItems[id] || 0) - 1);
        });
        plus.addEventListener('click', function () {
            setCount((trialItems[id] || 0) + 1);
        });
        input.addEventListener('change', function () {
            setCount(this.value);
        });
        controls.appendChild(minus);
        controls.appendChild(input);
        controls.appendChild(plus);
        wrap.appendChild(controls);
        return wrap;
    }

function renderTrialSelection(rebuild) {
        trialWeapons = trialWeapons.filter(function (id) {
            return !!WEAPON_DEFS[id];
        });
        trialSkills = trialSkills.filter(function (id) {
            return !!ACTIVE_DEFS[id];
        });
        var enemyIds = trialEnemyIds();
        trialEnemies = trialEnemies.filter(function (id) {
            return enemyIds.indexOf(id) >= 0;
        });
        Object.keys(trialItems).forEach(function (id) {
            if (!ITEM_DEFS[id] || !trialItems[id]) delete trialItems[id];
        });
        if (trialWeapons.indexOf(trialWeapon) < 0) trialWeapon = trialWeapons[0] || '';
        [['trial-weapon-count',trialWeapons.length,Object.keys(WEAPON_DEFS).length],
         ['trial-item-count',Object.keys(trialItems).length,Object.keys(ITEM_DEFS).length],
         ['trial-enemy-selected-count',trialEnemies.length,enemyIds.length],
         ['trial-skill-count',trialSkills.length,Object.keys(ACTIVE_DEFS).length]].forEach(function(entry){
            var count=el(entry[0]);count.textContent=String(entry[1]);count.title=entry[1]+' / '+entry[2];
        });
        var arena = el('trial-biome');
        if (arena.options.length !== BIOMES.length) {
            arena.textContent = '';
            BIOMES.forEach(function (biome, index) {
                var option = document.createElement('option');
                option.value = index;
                option.textContent = biome.name;
                arena.appendChild(option);
            });
        }
        trialBiome = clamp(trialBiome, 0, BIOMES.length - 1);
        arena.value = String(trialBiome);
        el('trial-arena-description').textContent = BIOMES[trialBiome].mechanic;
        var main = el('trial-main-weapon');
        main.textContent = '';
        trialWeapons.forEach(function (id) {
            var option = document.createElement('option');
            option.value = id;
            option.textContent = WEAPON_DEFS[id].name;
            main.appendChild(option);
        });
        main.value = trialWeapon;
        main.disabled = !trialWeapons.length;
        el('trial-enemy-count').value = String(trialEnemyCount);
        el('trial-enemy-health').value = String(trialEnemyHealth);
        el('trial-respawn').checked = trialAutoRespawn;
        el('trial-dummy').checked = trialDummy;
        var playLabel = trialSelectionFromRun ? 'APPLY & RESTART →' : 'START TRIAL →';
        el('trial-play-btn').disabled = !trialWeapons.length;
        el('trial-play-btn').textContent = playLabel;
        var peaceful = !trialEnemies.length || trialEnemyCount === 0;
        el('trial-selected').textContent =
            (trialWeapon ? WEAPON_DEFS[trialWeapon].name + ' in hand · ' : 'Choose a weapon · ') +
            trialWeapons.length +
            ' weapons · ' +
            Object.keys(trialItems).length +
            ' items (' +
            trialItemTotal().toLocaleString() +
            ' copies) · ' +
            (peaceful
                ? 'Peaceful practice'
                : trialEnemyCount + ' enemies from ' + trialEnemies.length + ' types') +
            (trialDummy ? ' + training dummy' : '') +
            '. Q switches weapons; inventory assigns floating slots.';
        var catalog = trialCatalog(trialTab),
            category = el('trial-category');
        if (category.options.length <= 1) {
            var categories = [];
            Object.keys(WEAPON_DEFS).forEach(function (id) {
                if (categories.indexOf(WEAPON_DEFS[id].category) < 0)
                    categories.push(WEAPON_DEFS[id].category);
            });
            categories.sort().forEach(function (name) {
                var option = document.createElement('option');
                option.value = option.textContent = name;
                category.appendChild(option);
            });
        }
        category.hidden = trialTab !== 'weapon';
        ['weapon', 'item', 'enemy', 'active'].forEach(function (group) {
            el('trial-tab-' + group).classList.toggle('active', trialTab === group);
            el('trial-tab-' + group).setAttribute('aria-pressed', String(trialTab === group));
            el(
                group === 'weapon'
                    ? 'trial-weapons'
                    : group === 'item'
                      ? 'trial-items'
                      : group === 'active'
                        ? 'trial-skills'
                        : 'trial-enemies',
            ).hidden = trialTab !== group;
        });
        el('trial-catalog-hint').textContent =
            trialTab === 'weapon'
                ? 'Add any number of weapons. Choose your starting weapon above; Q cycles the loadout. Assign up to four floating weapons in inventory.'
                : trialTab === 'item'
                  ? 'Equip any number of different items. Stackable items have a quantity field; unique items keep their normal one-copy rule.'
                  : trialTab === 'active'
                    ? 'Add any skills you want. The first selected skill starts on E; switch skills in inventory.'
                    : 'Only selected enemy types enter each pack. Empty the roster for peaceful practice. Creatures keep their natural summoning and splitting abilities.';
        if (rebuild !== false) {
            var grid = el(
                    trialTab === 'weapon'
                        ? 'trial-weapons'
                        : trialTab === 'item'
                          ? 'trial-items'
                          : trialTab === 'active'
                            ? 'trial-skills'
                            : 'trial-enemies',
                ),
                query = el('trial-search').value.trim().toLowerCase(),
                selectedOnly = el('trial-selected-only').checked,
                ids = trialTab === 'enemy' ? enemyIds : Object.keys(catalog),
                fragment = document.createDocumentFragment();
            grid.textContent = '';
            var matches = 0;
            ids.forEach(function (id) {
                var def = catalog[id],
                    text = [
                        id,
                        def.name,
                        def.desc,
                        def.category,
                        trialTab === 'enemy' ? ENEMY_GUIDE[id] : '',
                    ]
                        .join(' ')
                        .toLowerCase();
                if (selectedOnly && !trialIsSelected(trialTab, id)) return;
                if (trialTab === 'weapon' && category.value && def.category !== category.value)
                    return;
                if (query && text.indexOf(query) < 0) return;
                fragment.appendChild(trialCard(trialTab, id));
                matches++;
            });
            if (!matches) {
                var empty = document.createElement('p');
                empty.className = 'trial-empty';
                empty.textContent = selectedOnly
                    ? 'Nothing selected here yet. Turn off “Selected only” to browse.'
                    : 'No matches. Try another name or clear the filters.';
                fragment.appendChild(empty);
            }
            grid.appendChild(fragment);
        }
        trialRefreshCards();
    }

function openArsenalTrial() {
        if (trialBuildPending) return;
        trialSelectionFromRun = arsenalTrial && gameActive;
        trialSelectionReturn = {
            active: gameActive,
            paused: gamePaused,
            reason: pauseReason,
        };
        resetInputState();
        if (gameActive) {
            gamePaused = true;
            pauseReason = 'trial';
            if (trialSelectionFromRun) {
                trialWeapons = player.inventory.map(function (w) {
                    return w.id;
                });
                trialWeapon = player.weapon.id;
                trialSetItems(player.items);
                trialSkills = Object.keys(player.activeSkills);
                if (player.active && trialSkills.indexOf(player.active) >= 0) {
                    trialSkills.splice(trialSkills.indexOf(player.active), 1);
                    trialSkills.unshift(player.active);
                }
                trialBiome = Math.max(0, BIOMES.indexOf(currentBiome));
            }
        } else el('start-screen').style.display = 'none';
        renderTrialSelection();
        el('trial-screen').style.display = 'flex';
        el('trial-back-btn').textContent = gameActive ? 'RESUME' : 'BACK';
    }

function closeTrialSelection() {
        el('trial-screen').style.display = 'none';
        if (trialSelectionReturn && trialSelectionReturn.active && gameActive) {
            gamePaused = trialSelectionReturn.paused;
            pauseReason = trialSelectionReturn.reason;
            lastTime = performance.now();
        } else el('start-screen').style.display = 'flex';
        trialSelectionReturn = null;
    }

function spawnTrialEnemies(force) {
        if (
            !arsenalTrial ||
            !player ||
            trialBuildPending ||
            (!force && (!trialAutoRespawn || trialSpawningPaused))
        )
            return 0;
        var spawned = 0;
        if (trialDummy) {
            var dummy = new Enemy(
                clamp(player.x + 220, -ARENA_LIMIT + 60, ARENA_LIMIT - 60),
                player.y,
                'tank',
                { elite: false },
            );
            dummy.maxHp = dummy.hp = 80 * trialEnemyHealth;
            dummy.speed = 0;
            dummy.elite = false;
            dummy.trialDummy = true;
            enemies.push(dummy);
            spawned++;
        }
        if (trialEnemies.length && trialEnemyCount > 0) {
            for (var index = 0; index < trialEnemyCount; index++) {
                var a = (index * TAU) / trialEnemyCount + 0.4,
                    distance = 370 + (index % 3) * 58,
                    x = clamp(
                        player.x + Math.cos(a) * distance,
                        -ARENA_LIMIT + 70,
                        ARENA_LIMIT - 70,
                    ),
                    y = clamp(
                        player.y + Math.sin(a) * distance,
                        -ARENA_LIMIT + 70,
                        ARENA_LIMIT - 70,
                    ),
                    kind = trialEnemies[(trialRosterCursor + index) % trialEnemies.length];
                // Prefer a clear lane; do not spawn inside a pillar or on the knight.
                if (
                    Math.hypot(x - player.x, y - player.y) < 160 ||
                    obstacles.some(function (o) {
                        return !o.dead && Math.hypot(x - o.x, y - o.y) < o.radius + 28;
                    })
                ) {
                    var edge = edgeSpawn();
                    x = edge.x;
                    y = edge.y;
                }
                var enemy = new Enemy(x, y, kind, { elite: false });
                enemy.elite = false;
                enemy.maxHp = enemy.hp = Math.max(1, enemy.maxHp * trialEnemyHealth);
                enemies.push(enemy);
                spawned++;
            }
        }
        if (trialEnemies.length && trialEnemyCount > 0)
            trialRosterCursor = (trialRosterCursor + trialEnemyCount) % trialEnemies.length;
        enemyGridReady = false;
        trialWaveClock = 0;
        if (spawned) {
            player.itemOrder.forEach(function (id) {
                var def = ITEM_DEFS[id];
                if (def && typeof def.onWaveStart === 'function')
                    def.onWaveStart(
                        player,
                        player.itemState[id] || (player.itemState[id] = {}),
                        player.items[id] || 0,
                    );
            });
        }
        return spawned;
    }

function trialRefill() {
        if (!player || trialBuildPending) return;
        player.hp = player.maxHp;
        player.mana = player.maxMana;
        player.armor = player.maxArmor;
        if (runtime.sisuArsenal) runtime.sisuArsenal.refill();
        if (runtime.classicArsenal && runtime.classicArsenal.refill) runtime.classicArsenal.refill();
        if (runtime.rework184 && runtime.rework184.refill) runtime.rework184.refill();
        if (typeof ammo185Refill === 'function') ammo185Refill(player);
        updateHUD();
        addRing(player.x, player.y, '#88e5ff', 65, 3);
    }

function clearTrialArena() {
        if (!arsenalTrial || trialBuildPending) return;
        if (typeof ammo185Cancel === 'function') ammo185Cancel(player);
        resetInputState();
        if (runtime.rework184 && runtime.rework184.cancelActions) runtime.rework184.cancelActions();
        bullets.forEach(function (b) { b.dead = true; });
        slashes.forEach(function (s) { s.dead = true; });
        enemies = [];
        dyingEnemies = [];
        bullets = [];
        slashes = [];
        effects = [];
        particles = [];
        pickups = [];
        totems = [];
        pendingShots = [];
        player.minions = [];
        player.whips = [];
        enemyGridReady = false;
        trialSpawningPaused = true;
        trialWaveClock = 0;
        showToast('ARENA CLEARED · SPAWN PACK WHEN READY', '#b9edff');
        updateWeaponHUD();
    }

function finishTrialBuild(generation) {
        if (generation !== trialBuildGeneration || !arsenalTrial || !player) return;
        trialBuildPending = false;
        Array.prototype.forEach.call(
            el('trial-tools').querySelectorAll('button'),
            function (button) {
                button.disabled = false;
            },
        );
        gamePaused = false;
        pauseReason = '';
        lastTime = performance.now();
        trialRefill();
        spawnTrialEnemies(true);
        updateHUD();
        updateWeaponHUD();
        el('trial-pause-btn').textContent = 'PAUSE';
        el('trial-hint').textContent =
            'Q / SWITCH: WEAPONS · INVENTORY: FLOAT SLOTS & SKILLS · ' +
            (!trialEnemies.length || !trialEnemyCount
                ? 'PEACEFUL PRACTICE'
                : trialEnemyCount + ' ENEMIES PER PACK') +
            ' · ' +
            currentBiome.name;
        el('trial-hint').classList.remove('trial-build-progress');
        showToast('TRIAL READY', '#b9edff');
    }

function launchArsenalTrial() {
        var selectedWeapons = trialWeapons.filter(function (id) {
            return !!WEAPON_DEFS[id];
        });
        if (!selectedWeapons.length) {
            selectedWeapons = ['rustPistol'];
            trialWeapon = 'rustPistol';
        }
        if (selectedWeapons.indexOf(trialWeapon) < 0) trialWeapon = selectedWeapons[0];
        var itemChoices = Object.keys(trialItems)
            .filter(function (id) {
                return !!ITEM_DEFS[id];
            })
            .map(function (id) {
                return {
                    id: id,
                    remaining: ITEM_DEFS[id].unique ? 1 : trialQuantity(trialItems[id]),
                };
            });
        trialBuildGeneration++;
        var generation = trialBuildGeneration;
        startGame();
        arsenalTrial = true;
        trialBuildPending = true;
        el('trial-hint').classList.add('trial-build-progress');
        gamePaused = true;
        pauseReason = 'trialBuild';
        trialSpawningPaused = false;
        trialRosterCursor = 0;
        trialWaveClock = 0;
        waveTransition = false;
        waveVacuum = false;
        transitionTimer = 0;
        enemies = [];
        dyingEnemies = [];
        bullets = [];
        pickups = [];
        particles = [];
        effects = [];
        slashes = [];
        pendingShots = [];
        el('trial-screen').style.display = 'none';
        el('pause-screen').style.display = 'none';
        wave = 1;
        prepareEnvironment(trialBiome);
        player.inventory = selectedWeapons.map(weaponCopy);
        player.weapon = player.inventory[0];
        player.weaponIndex = 0;
        player.equipManual(player.getWeapon(trialWeapon));
        trialSkills.forEach(function (id) {
            if (ACTIVE_DEFS[id]) {
                player.activeSkills[id] = 1;
                player.activeCooldowns[id] = 0;
            }
        });
        if (trialSkills[0] && ACTIVE_DEFS[trialSkills[0]]) player.equipActiveSkill(trialSkills[0]);
        el('trial-tools').style.display = 'flex';
        Array.prototype.forEach.call(
            el('trial-tools').querySelectorAll('button'),
            function (button) {
                button.disabled = button.id !== 'trial-exit-btn';
            },
        );
        el('wave-banner').textContent = 'ARSENAL TRIAL · ' + currentBiome.name;
        var index = 0,
            total = itemChoices.reduce(function (sum, choice) {
                return sum + choice.remaining;
            }, 0),
            acquired = 0;
        function equipChunk() {
            if (generation !== trialBuildGeneration || !arsenalTrial || !player) return;
            var budget = 64, chunkStarted = performance.now();
            while (index < itemChoices.length && budget > 0 && performance.now() - chunkStarted < 8) {
                var choice = itemChoices[index];
                if (choice.remaining <= 0) {
                    index++;
                    continue;
                }
                grantItem(choice.id);
                choice.remaining--;
                acquired++;
                budget--;
            }
            if (index < itemChoices.length) {
                el('trial-hint').textContent =
                    'EQUIPPING LOADOUT · ' +
                    acquired.toLocaleString() +
                    ' / ' +
                    total.toLocaleString() +
                    ' COPIES · EXIT TO CANCEL';
                setTimeout(equipChunk, 0);
            } else finishTrialBuild(generation);
        }
        equipChunk();
        return runtime.trial.settings();
    }

function exitArsenalTrial() {
        trialBuildGeneration++;
        trialBuildPending = false;
        el('trial-hint').classList.remove('trial-build-progress');
        arsenalTrial = false;
        gameActive = false;
        gamePaused = false;
        shopMode = false;
        inventoryOpen = false;
        cacheMode = false;
        pauseReason = '';
        trialSelectionReturn = null;
        resetInputState();
        player = null;
        enemies = [];
        dyingEnemies = [];
        bullets = [];
        effects = [];
        particles = [];
        hazards = [];
        biomeProps = [];
        obstacles = [];
        slashes = [];
        pickups = [];
        totems = [];
        pendingShots = [];
        enemyGridReady = false;
        [
            'trial-screen',
            'trial-tools',
            'pause-screen',
            'inventory-screen',
            'wiki-screen',
            'game-over-screen',
            'shop-room-ui',
            'cache-screen',
            'settings-screen',
        ].forEach(function (id) {
            var node = el(id);
            if (node) node.style.display = 'none';
        });
        el('start-screen').style.display = 'flex';
        updateRecordLine();
    }

function bindArsenalTrial() {
        el('trial-biome').addEventListener('change', function () {
            trialBiome = clamp(Number(this.value) || 0, 0, BIOMES.length - 1);
            renderTrialSelection(false);
        });
        el('trial-main-weapon').addEventListener('change', function () {
            if (trialWeapons.indexOf(this.value) >= 0) trialWeapon = this.value;
            renderTrialSelection(false);
        });
        el('trial-enemy-count').addEventListener('change', function () {
            trialEnemyCount = clamp(trialQuantity(this.value), 0, 80);
            renderTrialSelection(false);
        });
        el('trial-enemy-health').addEventListener('change', function () {
            trialEnemyHealth = clamp(Number(this.value) || 1, 0.25, 10);
            renderTrialSelection(false);
        });
        el('trial-respawn').addEventListener('change', function () {
            trialAutoRespawn = this.checked;
        });
        el('trial-dummy').addEventListener('change', function () {
            trialDummy = this.checked;
            renderTrialSelection(false);
        });
        el('start-trial-btn').addEventListener('click', openArsenalTrial);
        el('trial-gear-btn').addEventListener('click', openArsenalTrial);
        el('trial-back-btn').addEventListener('click', closeTrialSelection);
        el('trial-play-btn').addEventListener('click', launchArsenalTrial);
        el('trial-category').addEventListener('change', function () {
            renderTrialSelection();
        });
        var trialSearchTimer;
        el('trial-search').addEventListener('input', function () {
            clearTimeout(trialSearchTimer);
            trialSearchTimer = setTimeout(function () { renderTrialSelection(); }, 100);
        });
        el('trial-search-clear').addEventListener('click', function () {
            el('trial-search').value = '';
            renderTrialSelection();
            el('trial-search').focus();
        });
        el('trial-selected-only').addEventListener('change', function () {
            renderTrialSelection();
        });
        ['weapon', 'item', 'enemy', 'active'].forEach(function (group) {
            el('trial-tab-' + group).addEventListener('click', function () {
                trialTab = group;
                el('trial-search').value = '';
                renderTrialSelection();
            });
        });
        el('trial-select-all').addEventListener('click', function () {
            var ids = trialTab === 'enemy' ? trialEnemyIds() : Object.keys(trialCatalog(trialTab));
            if (trialTab === 'item')
                ids.forEach(function (id) {
                    if (!trialItems[id]) trialItems[id] = 1;
                });
            else if (trialTab === 'weapon') {
                trialWeapons = ids;
                if (!trialWeapon) trialWeapon = ids[0];
            } else if (trialTab === 'active') trialSkills = ids;
            else trialEnemies = ids;
            renderTrialSelection(el('trial-selected-only').checked);
        });
        el('trial-clear-selection').addEventListener('click', function () {
            if (trialTab === 'item') trialItems = {};
            else if (trialTab === 'weapon') {
                trialWeapons = [];
                trialWeapon = '';
            } else if (trialTab === 'active') trialSkills = [];
            else trialEnemies = [];
            renderTrialSelection(el('trial-selected-only').checked);
        });
        el('trial-exit-btn').addEventListener('click', exitArsenalTrial);
        el('trial-refill-btn').addEventListener('click', trialRefill);
        el('trial-clear-btn').addEventListener('click', clearTrialArena);
        el('trial-spawn-btn').addEventListener('click', function () {
            if (trialBuildPending) return;
            trialSpawningPaused = false;
            var count = spawnTrialEnemies(true);
            showToast(
                count
                    ? 'PACK SPAWNED · ' + count + ' ENEMIES'
                    : 'PEACEFUL PRACTICE · NO ENEMIES SELECTED',
                '#b9edff',
            );
        });
        el('trial-pause-btn').addEventListener('click', function () {
            if (!arsenalTrial || trialBuildPending) return;
            resetInputState();
            gamePaused = !gamePaused;
            pauseReason = gamePaused ? 'trialTools' : '';
            el('pause-screen').style.display = 'none';
            el('trial-pause-btn').textContent = gamePaused ? 'RESUME' : 'PAUSE';
            if (!gamePaused) lastTime = performance.now();
        });
        window.addEventListener(
            'keydown',
            function (e) {
                if (trialBuildPending) {
                    if (e.key === 'Escape') exitArsenalTrial();
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    return;
                }
                if (el('trial-screen').style.display === 'flex') {
                    if (e.key === 'Escape') {
                        closeTrialSelection();
                        e.preventDefault();
                    }
                    e.stopImmediatePropagation();
                }
            },
            true,
        );
    }

function v18SandboxCatalog() {
        return v18SandboxTab === 'weapon' ? WEAPON_DEFS : v18SandboxTab === 'item' ? ITEM_DEFS : ACTIVE_DEFS;
    }

function v18SandboxFacts(def) {
        if (v18SandboxTab === 'weapon') {
            var facts = def.category + ' · DMG ' + fmt(def.damage) + ' · ' + Math.round(def.rate) + ' MS';
            var magazine = def.firearm ? def.firearm.magazine : def.magSize || def.magazineSize || def.magazine || def.capacity;
            if (typeof magazine === 'number') facts += ' · ' + magazine + ' ROUNDS';
            return facts;
        }
        if (v18SandboxTab === 'active') return 'COOLDOWN ' + (def.cooldown ? Math.round(def.cooldown / 60) + ' S' : 'VARIES') + (def.mana ? ' · ' + def.mana + ' MANA' : '');
        return (def.stackable ? 'STACKABLE' : 'UNIQUE') + ' · ' + (def.price || 0) + ' COINS';
    }

function v18SandboxOwnership(id) {
        if (!player) return '';
        if (v18SandboxTab === 'weapon') {
            var owned = player.getWeapon(id);
            return owned ? (player.weapon === owned ? 'EQUIPPED' : 'OWNED') + ' · LV ' + owned.level : '';
        }
        if (v18SandboxTab === 'active') {
            var level = player.activeSkills[id];
            return level ? (player.active === id ? 'EQUIPPED' : 'OWNED') + ' · LV ' + level : '';
        }
        return player.items[id] ? 'OWNED · ' + player.items[id] : '';
    }

function v18SandboxStatus(message) {
        var status=el('sandbox-v18-status');status.hidden=false;status.textContent = message;
        updateHUD();
        updateWeaponHUD();
    }

function v18SandboxGive(id, upgrade) {
        var catalog = v18SandboxCatalog(), def = catalog[id];
        if (!player || !gameActive || !def || el('sandbox-screen').style.display !== 'flex') return;
        resetInputState();
        if (v18SandboxTab === 'weapon') {
            var weapon = player.getWeapon(id);
            if (!weapon) {
                weapon = weaponCopy(id);
                player.inventory.push(weapon);
            } else if (upgrade) {var previousLevel=weapon.level;weapon.level++;if(runtime.weaponMasteryUI)runtime.weaponMasteryUI.upgraded(weapon,previousLevel);}
            player.equipManual(weapon);
            v18SandboxStatus(def.name + ' equipped · level ' + weapon.level + '.');
        } else if (v18SandboxTab === 'item') {
            var granted = grantItem(id);
            v18SandboxStatus(granted ? def.name + ' added to this run.' : def.name + ' is already owned.');
        } else {
            player.activeSkills[id] = (player.activeSkills[id] || 0) + 1;
            player.equipActiveSkill(id);
            v18SandboxStatus(def.name + ' equipped · level ' + player.activeSkills[id] + '.');
        }
        refreshV18SandboxOwnership(id, def);
    }

function refreshV18SandboxOwnership(id, def) {
        var grid=el('sandbox-v18-grid'),i18n=runtime.i18n181;
        Array.from(grid.children).forEach(function(card){
            var badge=card.querySelector('.v18-card-owned');if(!badge)return;
            var value=v18SandboxOwnership(card.dataset.id);
            if(badge.dataset.ownershipValue!==value){badge.dataset.ownershipValue=value;badge.textContent=value;if(i18n)i18n.apply(badge);}
            if(card.dataset.id===id&&v18SandboxTab==='weapon'){
                var art=card.querySelector('.shop-card-art'),weapon=player.getWeapon(id);
                if(art&&weapon){art.textContent='';art.appendChild(createArtCanvas('weapon',id,weapon,62));}
            }
        });
        selectV18SandboxEntry(id,def);
        var detail=el('sandbox-v18-detail');
        if(runtime.descriptions)runtime.descriptions.hydrate(detail);
        if(i18n){i18n.apply(detail);i18n.apply(el('sandbox-v18-status'));}
    }

function selectV18SandboxEntry(id, def) {
        v18SandboxSelected = id;
        var detail = el('sandbox-v18-detail');
        detail.textContent = '';
        var artwork=v18SandboxTab==='weapon'&&player.getWeapon(id)||def;
        detail.appendChild(createArtCanvas(v18SandboxTab, id, artwork, 100));
        var title = document.createElement('strong');
        title.textContent = def.name;
        detail.appendChild(title);
        var facts = document.createElement('small');
        facts.textContent = v18SandboxFacts(def);
        detail.appendChild(facts);
        var description = document.createElement('p');
        description.textContent = def.desc || 'Dungeon equipment.';
        detail.appendChild(description);
        if (typeof v18AppendGunFacts === 'function') v18AppendGunFacts(detail, def);
        var owned = document.createElement('small');
        owned.textContent = v18SandboxOwnership(id) || 'NOT OWNED · FREE TO TEST';
        detail.appendChild(owned);
        var actions = document.createElement('div');
        actions.className = 'v18-sandbox-detail-actions';
        var give = document.createElement('button');
        give.className = 'menu-btn';
        give.textContent = v18SandboxTab === 'weapon' ? (player.getWeapon(id) ? 'EQUIP WEAPON' : 'GIVE & EQUIP') : v18SandboxTab === 'item' ? 'ADD RELIC' : 'ADD & EQUIP SKILL';
        give.addEventListener('click', function () { v18SandboxGive(id, false); });
        actions.appendChild(give);
        if (v18SandboxTab === 'weapon' && player.getWeapon(id)) {
            var upgrade = document.createElement('button');
            upgrade.className = 'menu-btn dark';
            upgrade.textContent = 'UPGRADE +1 LEVEL';
            upgrade.addEventListener('click', function () { v18SandboxGive(id, true); });
            actions.appendChild(upgrade);
        }
        if (v18SandboxTab === 'item' && player.items[id] && !def.stackable) give.disabled = true;
        detail.appendChild(actions);
        Array.from(el('sandbox-v18-grid').children).forEach(function (card) {
            var selected = card.dataset.id === id;
            if(card.classList.contains('v18-card-selected')!==selected)card.classList.toggle('v18-card-selected', selected);
            if(card.getAttribute('aria-pressed')!==String(selected))card.setAttribute('aria-pressed', String(selected));
        });
    }

function renderV18Sandbox() {
        if (!player) return;
        var tabs = el('sandbox-v18-tabs');
        tabs.textContent = '';
        [['weapon', 'WEAPONS'], ['item', 'RELICS'], ['active', 'SKILLS']].forEach(function (pair) {
            var button = document.createElement('button');
            button.className = 'wiki-tab' + (v18SandboxTab === pair[0] ? ' active' : '');
            button.textContent = pair[1];
            button.setAttribute('role', 'tab');
            button.setAttribute('aria-selected', String(v18SandboxTab === pair[0]));
            button.addEventListener('click', function () {
                v18SandboxTab = pair[0];
                v18SandboxSelected = '';
                el('sandbox-v18-category').value = '';
                renderV18Sandbox();
            });
            tabs.appendChild(button);
        });
        var category = el('sandbox-v18-category');
        category.disabled = v18SandboxTab !== 'weapon';
        var query = el('sandbox-v18-search').value.trim().toLowerCase();
        var filter = category.value;
        var newOnly = el('sandbox-v18-new').checked;
        var catalog = v18SandboxCatalog();
        var grid = el('sandbox-v18-grid');
        grid.textContent = '';
        var fragment = document.createDocumentFragment();
        var matches = Object.keys(catalog).filter(function (id) {
            var def = catalog[id];
            return (!newOnly || def.expansion === '1.8') && (!filter || v18SandboxTab !== 'weapon' || def.category === filter) && (!query || (id + ' ' + def.name + ' ' + (def.desc || '') + ' ' + (def.category || '')).toLowerCase().indexOf(query) >= 0);
        }).sort(function (a, b) {
            var aNew = catalog[a].expansion === '1.8' ? 1 : 0;
            var bNew = catalog[b].expansion === '1.8' ? 1 : 0;
            return bNew - aNew || catalog[a].name.localeCompare(catalog[b].name);
        });
        matches.forEach(function (id) {
            var def = catalog[id];
            var card = document.createElement('button');
            card.className = 'shop-card';
            card.dataset.id = id;
            card.dataset.rarity = def.rarity || 'common';
            card.setAttribute('aria-label', 'Select ' + def.name);
            var band = document.createElement('span');
            band.className = 'shop-card-rarity-band';
            card.appendChild(band);
            var head = document.createElement('span');
            head.className = 'shop-card-head';
            var art = document.createElement('span');
            art.className = 'shop-card-art';
            art.appendChild(createArtCanvas(v18SandboxTab, id, def, 62));
            head.appendChild(art);
            var title = document.createElement('span');
            title.className = 'shop-card-title';
            var strong = document.createElement('strong');
            strong.textContent = def.name;
            title.appendChild(strong);
            var subtitle = document.createElement('span');
            subtitle.className = 'shop-card-sub';
            subtitle.textContent = (def.expansion === '1.8' ? 'NEW · ' : '') + (def.rarity || 'common').toUpperCase() + (v18SandboxTab === 'weapon' ? ' · ' + def.category : '');
            title.appendChild(subtitle);
            head.appendChild(title);
            card.appendChild(head);
            var desc = document.createElement('span');
            desc.className = 'shop-card-desc';
            desc.textContent = def.desc || 'Dungeon equipment.';
            card.appendChild(desc);
            var meta = document.createElement('small');
            meta.className = 'shop-card-meta';
            meta.textContent = v18SandboxFacts(def);
            card.appendChild(meta);
            var owned = document.createElement('span');
            owned.className = 'v18-card-owned';
            owned.textContent = v18SandboxOwnership(id);
            owned.dataset.ownershipValue = owned.textContent;
            card.appendChild(owned);
            card.addEventListener('click', function () { selectV18SandboxEntry(id, def); });
            fragment.appendChild(card);
        });
        grid.appendChild(fragment);
        el('sandbox-v18-count').textContent = matches.length + ' / ' + Object.keys(catalog).length;
        el('sandbox-wave-label').textContent = 'WAVE ' + wave;
        if (!matches.length) {
            var empty = document.createElement('p');
            empty.className = 'v18-sandbox-empty';
            empty.textContent = 'No matching equipment. Try another name or filter.';
            grid.appendChild(empty);
            el('sandbox-v18-detail').textContent = 'No matching equipment.';
        } else {
            if (matches.indexOf(v18SandboxSelected) < 0) v18SandboxSelected = matches[0];
            selectV18SandboxEntry(v18SandboxSelected, catalog[v18SandboxSelected]);
        }
    }

function v18SyncHudVisibility() {
        document.body.classList.toggle('v18-menu-mode', !gameActive);
    }

function v185SyncTrialDock() {
    var active = v185TrialDock.style.display !== 'none' && arsenalTrial && gameActive;
    var changed = document.body.classList.contains('v185-trial-dock') !== active;
    document.body.classList.toggle('v185-trial-dock', active);
    if (active) {
        var height = Math.ceil(v185TrialDock.getBoundingClientRect().height);
        if (height > 0) document.body.style.setProperty('--v185-trial-dock-space', height + 'px');
    } else document.body.style.removeProperty('--v185-trial-dock-space');
    if (changed && typeof applyControlLayout === 'function') applyControlLayout();
}

DKBoot.add(57, "sandbox", function () {
(sandboxWasPaused = false);
});

DKBoot.add(84, "trial-selection", function () {
(arsenalTrial = false, trialWeapon = 'suomiKP31', trialWeapons = ['suomiKP31'], trialItems = { cloudBottle: 1 }, trialSkills = [], trialEnemies = ['chaser', 'shooter', 'tank', 'bomber'], trialBiome = 6, trialEnemyCount = 6, trialEnemyHealth = 1, trialAutoRespawn = true, trialDummy = false, trialSpawningPaused = false, trialRosterCursor = 0, trialWaveClock = 0, trialSelectionFromRun = false, trialSelectionReturn = null, trialTab = 'weapon', trialBuildGeneration = 0, trialBuildPending = false);
});

DKBoot.add(86, "trial-api", function () {
runtime.trial = {
        open: openArsenalTrial,
        launch: launchArsenalTrial,
        exit: exitArsenalTrial,
        clear: clearTrialArena,
        refill: trialRefill,
        spawn: function () {
            trialSpawningPaused = false;
            return spawnTrialEnemies(true);
        },
        select: function (id, items, options) {
            var config = id && typeof id === 'object' && !Array.isArray(id) ? id : options || {};
            var weapons = Array.isArray(id)
                ? id
                : config.weapons || (WEAPON_DEFS[id] ? [id] : null);
            if (weapons) {
                trialWeapons = weapons.filter(function (weaponId, index) {
                    return !!WEAPON_DEFS[weaponId] && weapons.indexOf(weaponId) === index;
                });
                trialWeapon =
                    WEAPON_DEFS[config.weapon] && trialWeapons.indexOf(config.weapon) >= 0
                        ? config.weapon
                        : trialWeapons[0] || '';
            } else if (WEAPON_DEFS[config.weapon]) {
                trialWeapons = [config.weapon];
                trialWeapon = config.weapon;
            }
            if (items !== undefined) trialSetItems(items);
            else if (config.items !== undefined) trialSetItems(config.items);
            if (config.skills)
                trialSkills = config.skills.filter(function (skillId, index) {
                    return !!ACTIVE_DEFS[skillId] && config.skills.indexOf(skillId) === index;
                });
            if (config.enemies)
                trialEnemies = config.enemies.filter(function (enemyId, index) {
                    return (
                        trialEnemyIds().indexOf(enemyId) >= 0 &&
                        config.enemies.indexOf(enemyId) === index
                    );
                });
            if (config.biome !== undefined)
                trialBiome = clamp(trialQuantity(config.biome), 0, BIOMES.length - 1);
            if (config.enemyCount !== undefined)
                trialEnemyCount = clamp(trialQuantity(config.enemyCount), 0, 80);
            if (config.enemyHealth !== undefined)
                trialEnemyHealth = clamp(Number(config.enemyHealth) || 1, 0.25, 10);
            if (config.respawn !== undefined) trialAutoRespawn = !!config.respawn;
            if (config.dummy !== undefined) trialDummy = !!config.dummy;
            return this.settings();
        },
        settings: function () {
            return {
                weapons: trialWeapons.slice(),
                weapon: trialWeapon,
                items: Object.assign({}, trialItems),
                skills: trialSkills.slice(),
                enemies: trialEnemies.slice(),
                biome: trialBiome,
                enemyCount: trialEnemyCount,
                enemyHealth: trialEnemyHealth,
                respawn: trialAutoRespawn,
                dummy: trialDummy,
                loading: trialBuildPending,
            };
        },
        snapshot: function () {
            return {
                active: arsenalTrial,
                paused: gamePaused,
                loading: trialBuildPending,
                spawningPaused: trialSpawningPaused,
                biome: currentBiome.name,
                settings: this.settings(),
                loadout: player ? {
                    weapons: player.inventory.map(function (w) { return w.id; }),
                    weapon: player.weapon.id,
                    items: Object.assign({}, player.items),
                    skills: Object.keys(player.activeSkills),
                    active: player.active,
                } : null,
                targets: enemies.filter(function (enemy) { return !enemy.dead; }).map(function (enemy) {
                    return { kind: enemy.kind, hp: enemy.hp, maxHp: enemy.maxHp, dummy: !!enemy.trialDummy, elite: !!enemy.elite };
                }),
                minions: player && player.minions ? player.minions.length : 0,
                pending: pendingShots.length,
            };
        },
        catalog: function () {
            return {
                weapons: Object.keys(WEAPON_DEFS),
                items: Object.keys(ITEM_DEFS),
                skills: Object.keys(ACTIVE_DEFS),
                enemies: trialEnemyIds(),
                biomes: BIOMES.map(function (biome) {
                    return biome.name;
                }),
            };
        },
        active: function () {
            return arsenalTrial;
        },
    };
});

DKBoot.add(93, "firearm-trial-defaults", function () {
trialWeapon = 'suomiKP31';

(sisuWinterIndex = BIOMES.findIndex(function (biome) { return biome.hazard === 'frost'; }));

if (sisuWinterIndex >= 0) trialBiome = sisuWinterIndex;
});

DKBoot.add(97, "sandbox-state", function () {
    v18SandboxTab = 'weapon';
    v18SandboxSelected = '';
    v18MenuMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    v18MenuFrame = 0;
    v18MenuLastFrame = 0;
    window.addEventListener('keydown', function (event) {
        if (el('sandbox-screen').style.display !== 'flex') return;
        if (event.key === 'Escape') {
            closeSandbox(false);
            event.preventDefault();
        }
        event.stopImmediatePropagation();
    }, true);
});

DKBoot.add(122, "trial-classic-refill", function () {
    document.addEventListener('click', function (e) {
        var button = e.target && e.target.closest && e.target.closest('button');
        if (button && (button.id === 'trial-refill-btn' || button.id === 'sandbox-refill-btn')) {
            if (runtime.classicArsenal && runtime.classicArsenal.refill) runtime.classicArsenal.refill();
            if (button.id === 'sandbox-refill-btn' && runtime.rework184 && runtime.rework184.refill) runtime.rework184.refill();
        }
    }, true);
    window.DK_DEBUG.rework184 = runtime.rework184;
});


DKBoot.add(149, "trial-dock", function () {
(v185TrialDock = el('trial-tools'));

(v185BaseControlClamp = clampControlOffset);

clampControlOffset = function(node,x,y) {
    var offset = v185BaseControlClamp(node,x,y);
    if (document.body.classList.contains('v185-trial-dock') &&
        window.matchMedia('(pointer:coarse)').matches &&
        !document.body.classList.contains('customizing-controls')) {
        var old = node.style.translate;
        node.style.translate = '0px 0px';
        var rect = node.getBoundingClientRect();
        node.style.translate = old;
        var edge = v185TrialDock.getBoundingClientRect().top;
        offset.y = Math.round(Math.max(8 - rect.top, Math.min(offset.y,edge - 8 - rect.bottom)));
    }
    return offset;
};

new MutationObserver(v185SyncTrialDock).observe(v185TrialDock,{attributes:true,attributeFilter:['style']});

if (window.ResizeObserver) new ResizeObserver(function() {
    v185SyncTrialDock();
    if (document.body.classList.contains('v185-trial-dock')) applyControlLayout();
}).observe(v185TrialDock);

window.addEventListener('resize',function(){v185SyncTrialDock();applyControlLayout();});

v185TrialDock.setAttribute('role','toolbar');

v185TrialDock.setAttribute('aria-label','Arsenal Trial actions');

v185SyncTrialDock();

runtime.trialDock185 = {sync:v185SyncTrialDock,bounds:function(){
    var r=v185TrialDock.getBoundingClientRect();
    return {active:document.body.classList.contains('v185-trial-dock'),x:r.x,y:r.y,width:r.width,height:r.height,bottom:r.bottom};
}};
});

