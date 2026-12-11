
/* ui/shop.js — data, mechanics, and static art belong to this content family. */
'use strict';



function renderSynergies(node) {
        if (!node || !player) return;
        node.textContent = '';
        var list = Object.keys(SYNERGY_DEFS)
            .map(function (id) {
                var def = SYNERGY_DEFS[id];
                return { id: id, def: def, have: synergyProgress(player, def) };
            })
            .filter(function (entry) {
                return entry.have > 0;
            })
            .sort(function (a, b) {
                var ac = a.have === a.def.needs.length ? 1 : 0,
                    bc = b.have === b.def.needs.length ? 1 : 0;
                return bc - ac || b.have / b.def.needs.length - a.have / a.def.needs.length;
            })
            .slice(0, 6);
        if (!list.length) {
            node.textContent = 'Collect gear to discover combos.';
            return;
        }
        list.forEach(function (entry) {
            var row = document.createElement('div'),
                active = entry.have === entry.def.needs.length;
            row.className = 'synergy-entry' + (active ? ' active' : '');
            var title = document.createElement('strong');
            title.textContent = (active ? 'ACTIVE · ' : '') + entry.def.name;
            row.appendChild(title);
            var detail = document.createElement('span');
            detail.textContent = entry.def.desc;
            row.appendChild(detail);
            var count = document.createElement('small');
            count.textContent = entry.have + '/' + entry.def.needs.length + ' PIECES';
            row.appendChild(count);
            node.appendChild(row);
        });
    }

function rollShopCategory() {
        var r = Math.random();
        return r < SHOP_CATEGORY_CHANCE.weapon
            ? 'weapon'
            : r < SHOP_CATEGORY_CHANCE.weapon + SHOP_CATEGORY_CHANCE.item
              ? 'item'
              : 'active';
    }

function rarityWeightsAt(n, luck) {
        var depth = Math.max(0, Math.floor(Math.max(5, n) / 5) - 1),
            mythUnlocked = n >= 18,
            weights;
        /* v1.9 balanced rarity curve: early shops strongly favor Common & Uncommon, ramping higher tiers gradually */
        if (n <= 5)
            weights = { common: 56, uncommon: 32, rare: 9.5, epic: 2.2, legendary: 0.3, mythical: 0 };
        else if (n <= 10)
            weights = { common: 44, uncommon: 35, rare: 14.5, epic: 5.0, legendary: 1.5, mythical: 0 };
        else if (n <= 15)
            weights = { common: 35, uncommon: 33, rare: 19, epic: 9.0, legendary: 4.0, mythical: 0 };
        else
            weights = {
                common: Math.max(12, 28 - (depth - 3) * 3),
                uncommon: Math.max(22, 31 - (depth - 3)),
                rare: Math.min(28, 21 + (depth - 3)),
                epic: Math.min(16, 11 + (depth - 3)),
                legendary: Math.min(11, 5.5 + (depth - 3) * 0.8),
                mythical: Math.min(8, 1.5 + (depth - 3) * 0.75),
            };
        luck = Math.max(0, Number(luck) || 0);
        var earlyScale = clamp(n / 12, 0.35, 1);
        var lowCommon = luck * 0.09 * earlyScale,
            lowUncommon = luck * 0.03 * earlyScale;
        weights.common = Math.max(4, weights.common - lowCommon);
        weights.uncommon = Math.max(4, weights.uncommon - lowUncommon);
        var vMult = player && player.runModifiers185 && Number.isFinite(player.runModifiers185.varietyRatePct)
            ? clamp(player.runModifiers185.varietyRatePct / 100, 0.5, 5)
            : 1;
        if (vMult >= 1.5 && n >= 8) mythUnlocked = true;
        if (mythUnlocked) {
            weights.rare += luck * 0.04 * earlyScale;
            weights.epic += luck * 0.03 * earlyScale;
            weights.legendary += luck * 0.022 * earlyScale;
            weights.mythical = Math.max(weights.mythical || (vMult >= 1.5 ? 1.5 : 0), 0) + luck * 0.025 * earlyScale;
        } else {
            weights.rare += luck * 0.05 * earlyScale;
            weights.epic += luck * 0.032 * earlyScale;
            weights.legendary += luck * 0.018 * earlyScale;
            weights.mythical = 0;
        }
        if (Math.abs(vMult - 1) > 1e-4) {
            weights.common = Math.max(1, weights.common / Math.sqrt(vMult));
            weights.uncommon = Math.max(2, weights.uncommon / Math.pow(vMult, 0.25));
            weights.rare *= Math.pow(vMult, 0.65);
            weights.epic *= Math.pow(vMult, 0.9);
            weights.legendary *= vMult;
            if (mythUnlocked) weights.mythical *= vMult;
        }
        return weights;
    }

function rarityCandidates(source, rarity, group) {
        var ids = [];
        for (var id in source) {
            var def = source[id];
            if (def.rarity !== rarity) continue;
            if (group === 'item' && def.unique && itemOwnedCount(id)) continue;
            ids.push(id);
        }
        return ids;
    }

function rollRarityForCategory(source, group) {
        var weights = rarityWeightsAt(wave, player ? player.stats.luck : 0),
            order = ['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythical'],
            total = 0,
            available = {};
        for (var i = 0; i < order.length; i++) {
            var r = order[i],
                ids = rarityCandidates(source, r, group);
            available[r] = ids;
            if (ids.length) total += weights[r] || 0;
        }
        if (total <= 0) {
            for (i = 0; i < order.length; i++)
                if (available[order[i]].length) return { rarity: order[i], ids: available[order[i]] };
            return null;
        }
        var roll = Math.random() * total;
        for (i = 0; i < order.length; i++) {
            r = order[i];
            if (!available[r].length) continue;
            roll -= weights[r] || 0;
            if (roll <= 0) return { rarity: r, ids: available[r] };
        }
        for (i = order.length - 1; i >= 0; i--)
            if (available[order[i]].length) return { rarity: order[i], ids: available[order[i]] };
        return null;
    }

function normalizedRarityOddsForCategory(source, group, n, luck) {
        var weights = rarityWeightsAt(n, luck || 0),
            order = ['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythical'],
            sum = 0,
            out = {};
        for (var i = 0; i < order.length; i++) {
            var r = order[i],
                available = false;
            for (var id in source) {
                var d = source[id];
                if (d.rarity === r) {
                    available = true;
                    break;
                }
            }
            if (available) sum += weights[r] || 0;
            else out[r] = 0;
        }
        for (i = 0; i < order.length; i++) {
            r = order[i];
            if (out[r] === 0) continue;
            out[r] = sum > 0 ? (weights[r] || 0) / sum : 0;
        }
        return out;
    }

function offerPrice(def, rarity, repeat) {
        var depthScale = 1 + Math.floor(wave / 10) * 0.08;
        var base = def.price || 30,
            discount = 1 - Math.min(0.25, ((player && player.items && player.items.couponBook) || 0) * 0.05);
        return Math.max(1, Math.round(((base + (repeat || 0) * 7) * depthScale * 0.8 * discount) / 2) * 2);
    }

function ensurePlayerItemState() {
        if (player) {
            if (!player.items) player.items = {};
            if (!player.itemOrder) player.itemOrder = [];
        }
    }

function grantItem(id) {
        ensurePlayerItemState();
        return runtime.items.acquire(player, id);
    }

function itemOwnedCount(id) {
        ensurePlayerItemState();
        return (player && player.items && player.items[id]) || 0;
    }

function offerTypeLabel(o) {
        if (o.group === 'weapon') return 'WEAPON';
        if (o.group === 'active') return 'SKILL';
        return 'ITEM';
    }

function shopCandidates(source, group) {
        var ids = [];
        for (var id in source) {
            var def = source[id];
            if (group === 'item' && def.unique && itemOwnedCount(id)) continue;
            ids.push(id);
        }
        return ids;
    }

function makeOffer(group, id, rarity) {
        ensurePlayerItemState();
        var source = group === 'weapon' ? WEAPON_DEFS : group === 'active' ? ACTIVE_DEFS : ITEM_DEFS,
            def = source[id],
            ownedLevel = 0,
            owned = false,
            kind = offerTypeLabel({ group: group });
        if (group === 'weapon') {
            var ownedWeapon = player.getWeapon(id);
            owned = !!ownedWeapon;
            ownedLevel = ownedWeapon ? ownedWeapon.level : 0;
        } else if (group === 'active') {
            ownedLevel = player.activeSkills[id] || 0;
            owned = ownedLevel > 0;
        } else {
            ownedLevel = itemOwnedCount(id);
            owned = ownedLevel > 0;
        }
        var price = offerPrice(def, rarity, ownedLevel);
        if (group === 'weapon' && owned) price = Math.round(price * 0.72 + ownedLevel * 9);
        else if (group === 'active' && owned) price = Math.round(price * 0.82 + ownedLevel * 10);
        else if (group === 'item' && owned && def.stackable)
            price = Math.round(price * (1 + Math.min(0.75, ownedLevel * 0.14)));
        return {
            group: group,
            id: id,
            rarity: rarity,
            name: def.name,
            icon: def.icon,
            desc: def.desc,
            kind: kind,
            price: price,
            owned: owned,
            level: ownedLevel,
            bought: false,
            unique: !!def.unique,
            locked: false,
        };
    }

function generateShop(preserveLocks) {
        return (typeof withDeterministicShopRandom === 'function' ? withDeterministicShopRandom : function (_p, _w, _r, fn) { return fn(); })(localPeerId, wave, shopRerolls, function () {
        ensurePlayerItemState();
        var previous = preserveLocks ? shopOffers.slice() : [],
            lockedBySlot = [],
            used = {},
            slot;
        for (slot = 0; slot < 4; slot++) {
            var keep = previous[slot];
            lockedBySlot[slot] = keep && keep.locked && !keep.bought ? keep : null;
            if (lockedBySlot[slot]) used[keep.group + ':' + keep.id] = true;
        }
        shopOffers = new Array(4);
        for (slot = 0; slot < 4; slot++) if (lockedBySlot[slot]) shopOffers[slot] = lockedBySlot[slot];
        for (slot = 0; slot < 4; slot++) {
            if (shopOffers[slot]) continue;
            var made = null,
                oldOffer = previous[slot],
                oldKey =
                    oldOffer && !oldOffer.locked && !oldOffer.bought
                        ? oldOffer.group + ':' + oldOffer.id
                        : '';
            for (var attempt = 0; attempt < 120 && !made; attempt++) {
                var group = rollShopCategory(),
                    source = group === 'weapon' ? WEAPON_DEFS : group === 'active' ? ACTIVE_DEFS : ITEM_DEFS,
                    rolled = rollRarityForCategory(source, group);
                if (!rolled || !rolled.ids.length) continue;
                var choices = rolled.ids.filter(function (id) {
                    var key = group + ':' + id;
                    return !used[key] && key !== oldKey;
                });
                if (!choices.length) {
                    choices = shopCandidates(source, group).filter(function (id) {
                        var key = group + ':' + id;
                        return !used[key] && key !== oldKey;
                    });
                    if (!choices.length) continue;
                }
                var id = pick(choices);
                used[group + ':' + id] = true;
                made = makeOffer(group, id, source[id].rarity);
            }
            if (!made) {
                var fallback = shopCandidates(ITEM_DEFS, 'item').filter(function (id) {
                    return !used['item:' + id] && 'item:' + id !== oldKey;
                });
                if (!fallback.length)
                    fallback = shopCandidates(WEAPON_DEFS, 'weapon').filter(function (id) {
                        return !used['weapon:' + id] && 'weapon:' + id !== oldKey;
                    });
                if (!fallback.length) {
                    var any = shopCandidates(ITEM_DEFS, 'item');
                    fallback = any.length ? any : shopCandidates(WEAPON_DEFS, 'weapon');
                }
                var fid = pick(fallback),
                    fg = ITEM_DEFS[fid] ? 'item' : 'weapon',
                    fs = fg === 'item' ? ITEM_DEFS : WEAPON_DEFS;
                made = makeOffer(fg, fid, fs[fid].rarity);
                used[fg + ':' + fid] = true;
            }
            shopOffers[slot] = made;
        }
        renderShop();
        });
    }

function shopOfferBlocked(o) {
        return !o || o.bought || coins < o.price || (o.group === 'item' && o.unique && o.owned);
    }

function shopActionLabel(o) {
        if (!o) return 'BUY';
        if (o.bought) return 'SOLD';
        if (o.group === 'item' && o.unique && o.owned) return 'OWNED';
        if (coins < o.price) return 'NEED ' + o.price;
        if (o.owned && (o.group === 'weapon' || o.group === 'active')) return 'UPGRADE';
        return o.group === 'item' ? 'BUY & EQUIP' : 'BUY';
    }

function drawShopRoom() {
        drawGame();
    }

function openShop() {
        collectAllPickups();
        resetInputState();
        ensurePlayerItemState();
        shopMode = true;
        pauseReason = 'shop';
        shopVisits++;
        shopRerolls = 0;
        bullets = [];
        slashes = [];
        pendingShots = [];
        player.resetRrharil();
        generateShop(true);
        el('shop-wave-display').textContent = wave;
        el('shop-subtitle').textContent =
            'Wave ' + wave + ' cleared. Buy weapons, items, and skills before wave ' + (wave + 1) + '.';
        if (typeof isOnlineCoop === 'function' && isOnlineCoop()) {
            sceneMode = 'armory';
            armoryReady = Object.create(null);
            partyPlayers().forEach(function (m) { if (m) m.armoryReady = false; });
            syncArmoryReadyButton();
        } else {
            el('continue-btn').textContent = 'GO (WAVE ' + (wave + 1) + ')';
        }
        el('shop-room-ui').style.display = 'block';
        showToast('ARMORY OPEN', '#f1c40f');
        lastTime = performance.now();
        updateCooldownHUD();
    }

function renderOwnedItems() {
        var node = el('shop-owned-items');
        node.textContent = '';
        var ids = player.itemOrder || [];
        if (!ids.length) {
            var empty = document.createElement('div');
            empty.style.gridColumn = '1/-1';
            empty.style.fontSize = '7px';
            empty.style.color = '#aab1bd';
            empty.textContent = 'NO ITEMS YET';
            node.appendChild(empty);
            return;
        }
        ids.forEach(function (id) {
            var def = ITEM_DEFS[id],
                tile = document.createElement('div');
            tile.className = 'shop-owned-tile';
            tile.dataset.rarity = def.rarity;
            tile.title = def.name + ' · ' + def.desc;
            tile.appendChild(createArtCanvas('item', id, def, 42));
            var count = player.items[id] || 0;
            if (count > 1) {
                var c = document.createElement('small');
                c.textContent = 'x' + count;
                tile.appendChild(c);
            }
            node.appendChild(tile);
        });
    }

function renderOwnedWeapons() {
        var node = el('shop-owned-weapons');
        node.textContent = '';
        if (!player.inventory.length) {
            var empty = document.createElement('div');
            empty.style.gridColumn = '1/-1';
            empty.style.fontSize = '7px';
            empty.style.color = '#aab1bd';
            empty.textContent = 'NO WEAPONS';
            node.appendChild(empty);
            return;
        }
        player.inventory.forEach(function (w) {
            var tile = document.createElement('div');
            tile.className = 'shop-owned-tile';
            tile.dataset.rarity = w.rarity;
            tile.title = w.name + ' · LV ' + w.level + ' · ' + w.category;
            tile.appendChild(createArtCanvas('weapon', w.id, w, 42));
            if (w.level > 1) {
                var c = document.createElement('small');
                c.textContent = 'LV' + w.level;
                tile.appendChild(c);
            }
            node.appendChild(tile);
        });
    }

function renderShopStats() {
        var w = player.weapon || {},
            cat = w.category || 'MELEE',
            catType =
                cat === 'MELEE' || cat === 'WHIP'
                    ? 'melee'
                    : cat === 'GUN' || cat === 'THROWN'
                      ? 'gun'
                      : cat === 'MAGIC' || cat === 'SUMMON'
                        ? 'magic'
                        : 'archer',
            catLabel = cat + ' DAMAGE',
            actual = w.damage ? fmt(w.damage * weaponLevelScale(w) * player.damageMultiplier()) : '0';
        var stats = [
            ['wave', 'CURRENT WAVE', wave],
            ['hp', 'MAX HP', fmt(player.maxHp)],
            ['armor', 'ARMOR', fmt(player.stats.armor || 0)],
            ['mana', 'MANA', Math.floor(player.mana) + ' / ' + player.maxMana],
            ['damage', 'ALL DAMAGE', '+' + Math.round((player.damageMultiplier() - 1) * 100) + '%'],
            [catType, catLabel, actual],
            ['speed', 'ATTACK SPEED', '+' + Math.round((player.attackRateMultiplier() - 1) * 100) + '%'],
            ['crit', 'CRIT CHANCE', Math.round((player.stats.crit || 0) * 100) + '%'],
            ['lifesteal', 'LIFESTEAL', fmt((player.stats.lifesteal || 0) * 100) + '%' + (player.stats.lifesteal > 0 ? ' / 3s' : '')],
            ['dodge', 'DODGE', Math.round((player.stats.dodge || 0) * 100) + '%'],
            ['speed', 'MOVE SPEED', '+' + Math.round((player.stats.speed || 0) * 100) + '%'],
            ['luck', 'LUCK', Math.round(player.stats.luck || 0)],
        ];
        var node = el('shop-stats-list');
        node.textContent = '';
        stats.forEach(function (rowData) {
            var row = document.createElement('div');
            row.className = 'shop-stat-row';
            row.appendChild(createStatIcon(rowData[0]));
            var label = document.createElement('span');
            label.className = 'stat-label';
            label.textContent = rowData[1];
            var value = document.createElement('b');
            value.textContent = rowData[2];
            row.appendChild(label);
            row.appendChild(value);
            node.appendChild(row);
        });
    }

function toggleShopLock(index) {
        var o = shopOffers[index];
        if (!o || o.bought) return;
        o.locked = !o.locked;
        renderShop();
    }

function renderShop() {
        ensurePlayerItemState();
        el('shop-coin-display').textContent = coins;
        el('shop-wave-display').textContent = wave;
        var rerollCost = getRerollCost(),
            reroll = el('reroll-btn'),
            rerollable = 0;
        for (var rr = 0; rr < shopOffers.length; rr++)
            if (shopOffers[rr] && !shopOffers[rr].bought && !shopOffers[rr].locked) rerollable++;
        reroll.textContent = '';
        var rrText = document.createElement('span');
        rrText.textContent = 'REROLL - ' + rerollCost;
        reroll.appendChild(rrText);
        reroll.appendChild(makeCoinMark(true));
        reroll.disabled = coins < rerollCost || rerollable === 0;
        reroll.title = rerollable === 0 ? 'Unlock an offer to reroll' : 'Reroll unlocked offers';
        var grid = el('shop-card-grid');
        grid.textContent = '';
        for (var i = 0; i < shopOffers.length; i++)
            (function (index) {
                var o = shopOffers[index],
                    def = (
                        o.group === 'weapon' ? WEAPON_DEFS : o.group === 'active' ? ACTIVE_DEFS : ITEM_DEFS
                    )[o.id],
                    c = rarityColor(o.rarity);
                var wrap = document.createElement('div');
                wrap.className = 'shop-card-wrap';
                var card = document.createElement('div');
                card.className = 'shop-card' + (o.locked ? ' locked' : '');
                card.dataset.rarity = o.rarity;
                card.style.setProperty('--rarity', c);
                var band = document.createElement('div');
                band.className = 'shop-card-rarity-band';
                card.appendChild(band);
                var head = document.createElement('div');
                head.className = 'shop-card-head';
                var art = document.createElement('div');
                art.className = 'shop-card-art';
                art.appendChild(createArtCanvas(o.group, o.id, def, 60));
                head.appendChild(art);
                var title = document.createElement('div');
                title.className = 'shop-card-title';
                var strong = document.createElement('strong');
                strong.style.color = c;
                strong.textContent = o.name;
                var sub = document.createElement('div');
                sub.className = 'shop-card-sub';
                sub.textContent =
                    ((RARITIES[o.rarity] && RARITIES[o.rarity].name) || o.rarity.toUpperCase()) +
                    ' · ' +
                    offerTypeLabel(o) +
                    (o.group === 'weapon' ? ' · ' + def.category : '');
                var type = document.createElement('div');
                type.className = 'shop-card-type';
                type.textContent = o.owned
                    ? o.group === 'item'
                        ? 'OWNED x' + o.level
                        : o.group === 'weapon'
                          ? 'OWNED LV ' + o.level
                          : 'SKILL LV ' + o.level
                    : 'NEW';
                title.appendChild(strong);
                title.appendChild(sub);
                title.appendChild(type);
                head.appendChild(title);
                card.appendChild(head);
                var desc = document.createElement('div');
                desc.className = 'shop-card-desc';
                desc.textContent = o.desc;
                card.appendChild(desc);
                var hint = synergyOfferHint(o.group, o.id);
                if (hint) {
                    var combo = document.createElement('div');
                    combo.className = 'shop-synergy-hint';
                    combo.textContent = hint;
                    card.appendChild(combo);
                }
                var meta = document.createElement('div');
                meta.className = 'shop-card-meta';
                meta.textContent =
                    o.group === 'weapon'
                        ? 'DAMAGE ' +
                          fmt(def.damage * weaponLevelScale({ level: (o.level || 0) + 1 })) +
                          (def.rate ? ' · COOLDOWN ' + Math.round(def.rate) + ' ms' : '')
                        : o.group === 'active'
                          ? 'COOLDOWN ' + Math.ceil(def.cooldown / 60) + ' s'
                          : 'PASSIVE ITEM · APPLIES IMMEDIATELY';
                card.appendChild(meta);
                var actions = document.createElement('div');
                actions.className = 'shop-card-actions';
                var price = document.createElement('div');
                price.className = 'shop-card-price';
                if (o.bought) {
                    price.textContent = 'SOLD';
                } else {
                    var amount = document.createElement('span');
                    amount.textContent = o.price;
                    price.appendChild(amount);
                    price.appendChild(makeCoinMark(true));
                }
                var btn = document.createElement('button');
                btn.className = 'menu-btn shop-buy-card';
                btn.textContent = shopActionLabel(o);
                btn.disabled = shopOfferBlocked(o);
                btn.addEventListener('click', function () {
                    buyOffer(index);
                });
                actions.appendChild(price);
                actions.appendChild(btn);
                card.appendChild(actions);
                wrap.appendChild(card);
                var lock = document.createElement('button');
                lock.className = 'shop-lock-btn' + (o.locked ? ' active' : '');
                lock.textContent = o.locked ? 'LOCKED' : 'LOCK';
                lock.disabled = !!o.bought;
                lock.addEventListener('click', function () {
                    toggleShopLock(index);
                });
                wrap.appendChild(lock);
                grid.appendChild(wrap);
            })(i);
        renderShopStats();
        renderOwnedItems();
        renderOwnedWeapons();
        renderSynergies(el('shop-synergies'));
        el('shop-weapon-count').textContent = player.inventory.length;
        updateHUD();
    }

function getRerollCost() {
        return Math.pow(2, shopRerolls);
    }

function buyOffer(index) {
        ensurePlayerItemState();
        var o = shopOffers[index];
        if (!o || o.bought || coins < o.price) return;
        if (o.group === 'item' && o.unique && o.owned) return;
        coins -= o.price;
        o.bought = true;
        if (o.group === 'weapon') {
            var w = player.getWeapon(o.id);
            if (w) {
                var previousLevel = w.level;
                w.level++;
                if (runtime.weaponMasteryUI) runtime.weaponMasteryUI.upgraded(w, previousLevel);
                showToast(w.name + ' FORGED TO LV ' + w.level, w.color);
            } else {
                w = weaponCopy(o.id);
                player.inventory.push(w);
                player.weaponIndex = player.inventory.length - 1;
                player.weapon = w;
                showToast(w.name + ' ACQUIRED', w.color);
            }
        } else if (o.group === 'active') {
            player.activeSkills[o.id] = (player.activeSkills[o.id] || 0) + 1;
            if (player.active === o.id) player.activeLevel = player.activeSkills[o.id];
            else if (!player.active) player.equipActiveSkill(o.id);
            showToast(o.name + (player.active === o.id ? ' EQUIPPED' : ' STORED'), rarityColor(o.rarity));
        } else if (o.group === 'item') {
            if (grantItem(o.id)) showToast(o.name + ' EQUIPPED', rarityColor(o.rarity));
        }
        if (player.passives.scavenger) player.hp = Math.min(player.maxHp, player.hp + 1);
        if (typeof setWallet === 'function') setWallet(player, coins);
        sfx('buy');
        updateHUD();
        updateWeaponHUD();
        renderShop();
        if (typeof sendLocalBuildUpdate === 'function') sendLocalBuildUpdate();
    }

function rerollShop() {
        if (!shopMode) return false;
        var rerollable = 0;
        for (var i = 0; i < shopOffers.length; i++)
            if (shopOffers[i] && !shopOffers[i].bought && !shopOffers[i].locked) rerollable++;
        if (!rerollable) {
            showToast('ALL OFFERS LOCKED', '#f1c40f');
            return false;
        }
        var cost = getRerollCost();
        if (coins < cost) {
            showToast('NOT ENOUGH COINS', '#f1c40f');
            return false;
        }
        coins -= cost;
        if (typeof setWallet === 'function') setWallet(player, coins);
        shopRerolls++;
        generateShop(true);
        sfx('buy');
        showToast('NEW STOCK', '#f1c40f');
        if (typeof sendLocalBuildUpdate === 'function') sendLocalBuildUpdate();
        return true;
    }

function leaveShop() {
        if (!shopMode) return;
        if (typeof isOnlineCoop === 'function' && isOnlineCoop()) {
            toggleArmoryReady();
            return;
        }
        resetInputState();
        el('shop-room-ui').style.display = 'none';
        shopMode = false;
        gamePaused = false;
        pauseReason = '';
        waveTransition = false;
        startWave();
        applyControlLayout();
        updateCooldownHUD();
        lastTime = performance.now();
    }

function rollCacheItem(excluded) {
        var vMult = player && player.runModifiers185 && Number.isFinite(player.runModifiers185.varietyRatePct)
            ? clamp(player.runModifiers185.varietyRatePct / 100, 0.5, 5)
            : 1;
        var ids = Object.keys(ITEM_DEFS).filter(function (id) {
            var def = ITEM_DEFS[id];
            return (
                !excluded[id] &&
                (!def.unique || !itemOwnedCount(id)) &&
                (def.rarity === 'common' ||
                    def.rarity === 'uncommon' ||
                    def.rarity === 'rare' ||
                    ((wave >= 12 || vMult >= 1.35) && def.rarity === 'epic') ||
                    (vMult >= 2.0 && def.rarity === 'legendary'))
            );
        });
        var matching = ids.filter(function (id) {
            return synergyOfferHint('item', id).indexOf('COMPLETES') === 0;
        });
        if (matching.length && chance(0.48)) return pick(matching);
        var weighted = ids.filter(function (id) {
            var r = ITEM_DEFS[id].rarity;
            return (
                r === 'common' ||
                (wave >= 4 && r === 'uncommon') ||
                (wave >= 10 && r === 'rare') ||
                (wave >= 16 && r === 'epic')
            );
        });
        return pick(weighted.length ? weighted : ids);
    }

function openCache() {
        resetInputState();
        cacheMode = true;
        gamePaused = true;
        pauseReason = 'cache';
        waveTransition = false;
        cacheOffers = [];
        if (typeof isOnlineCoop === 'function' && isOnlineCoop()) {
            cacheReady = Object.create(null);
            partyPlayers().forEach(function (m) { if (m) m.cacheReady = false; });
        }
        var seen = {};
        (typeof withDeterministicShopRandom === 'function' ? withDeterministicShopRandom : function (_p, _w, _r, fn) { return fn(); })(localPeerId, wave, 999, function () {
            for (var i = 0; i < 2; i++) {
                var id = rollCacheItem(seen);
                if (id) {
                    seen[id] = true;
                    cacheOffers.push({ type: 'item', id: id });
                }
            }
        });
        cacheOffers.push({ type: 'supply' });
        var shopPeriod = (player && player.runModifiers185 && Number(player.runModifiers185.shopEvery)) || GAME_DATA.game.progression.shopEvery || 5;
        var posInCycle = ((wave - 1) % shopPeriod) + 1;
        var cacheRoman = posInCycle <= Math.ceil(shopPeriod * 0.5) ? 'I' : 'II';
        el('cache-wave').textContent = 'WAVE ' + wave + ' CLEARED';
        el('cache-chapter').textContent = currentBiome.name + ' · CACHE ' + cacheRoman;
        renderCache();
        el('cache-screen').style.display = 'flex';
        showToast('CAMP CACHE · CHOOSE ONE', '#a9e7ff');
    }

function renderCache() {
        var node = el('cache-options');
        node.textContent = '';
        cacheOffers.forEach(function (offer, index) {
            var card = document.createElement('button');
            card.type = 'button';
            card.className = 'cache-choice';
            var title = document.createElement('strong'),
                detail = document.createElement('span'),
                tag = document.createElement('em');
            if (offer.type === 'item') {
                var def = ITEM_DEFS[offer.id];
                card.appendChild(createArtCanvas('item', offer.id, def, 72));
                title.textContent = def.name;
                detail.textContent = def.desc;
                tag.textContent =
                    synergyOfferHint('item', offer.id) || def.rarity.toUpperCase() + ' · FREE ITEM';
                card.style.borderColor = rarityColor(def.rarity);
            } else {
                card.appendChild(createArtCanvas('item', 'bandageBox', ITEM_DEFS.bandageBox, 72));
                title.textContent = 'CAMP SUPPLIES';
                detail.textContent =
                    'Restore 2 HP, 2 armor, and all mana. Gain 8 coins for the coming waves.';
                tag.textContent = 'REST AND RESUPPLY';
            }
            card.appendChild(title);
            card.appendChild(detail);
            card.appendChild(tag);
            card.addEventListener('click', function () {
                claimCache(index);
            });
            node.appendChild(card);
        });
    }

function renderCacheWaiting() {
        var node = el('cache-options');
        if (!node) return;
        var req = typeof requiredPartyIds === 'function' ? requiredPartyIds() : [localPeerId];
        var readyCount = req.filter(function (id) { return !!(typeof cacheReady !== 'undefined' && cacheReady[id]); }).length;
        node.textContent = '';
        var box = document.createElement('div');
        box.className = 'cache-choice';
        box.style.cursor = 'default';
        box.style.gridColumn = '1 / -1';
        var title = document.createElement('strong');
        title.textContent = 'CACHE CLAIMED ✓ (' + readyCount + '/' + req.length + ')';
        var detail = document.createElement('span');
        detail.textContent = 'Waiting for all party members to choose their camp cache item before starting Wave ' + (wave + 1) + '…';
        box.appendChild(title);
        box.appendChild(detail);
        node.appendChild(box);
    }

function claimCache(index) {
        if (!cacheMode || !cacheOffers[index]) return;
        var isCoop = typeof isOnlineCoop === 'function' && isOnlineCoop();
        if (isCoop && player && player.cacheReady) return;
        var offer = cacheOffers[index];
        cacheOffers = [];
        if (offer.type === 'item') {
            grantItem(offer.id);
            showToast(ITEM_DEFS[offer.id].name + ' FOUND', rarityColor(ITEM_DEFS[offer.id].rarity));
        } else {
            player.hp = Math.min(player.maxHp, player.hp + 2);
            player.armor = Math.min(player.maxArmor, player.armor + 2);
            player.mana = player.maxMana;
            coins += 8;
            showToast('RESTED · +8 COINS', '#d7f4ff');
        }
        if (typeof setWallet === 'function') setWallet(player, coins);
        sfx('buy');
        if (isCoop) {
            // Keep cacheMode = true and gamePaused = true until ALL party members claim!
            player.cacheReady = true;
            cacheReady[localPeerId] = true;
            renderCacheWaiting();
            if (networkRole === 'guest' && window.DKNet) {
                window.DKNet.sendToHost(
                    { type: 'cache_ready', build: serializeBuild(player) },
                    { droppable: false }
                );
                showToast('CACHE CLAIMED · WAITING FOR PARTY', '#a9e7ff');
            } else if (networkRole === 'host') {
                if (!maybeFinishCache()) {
                    showToast('CACHE CLAIMED · WAITING FOR PARTY', '#a9e7ff');
                }
            }
            return;
        }
        cacheMode = false;
        el('cache-screen').style.display = 'none';
        gamePaused = false;
        pauseReason = '';
        startWave();
        applyControlLayout();
        lastTime = performance.now();
    }

DKBoot.add(50, "offers", function () {
(SHOP_CATEGORY_CHANCE = { weapon: 0.4, item: 0.4, active: 0.2 });
});

