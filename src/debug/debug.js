/* Runtime self-checks and content examples */

/* === src/debug/game-checks.js === */
/* debug/game-checks.js — lightweight runtime diagnostic & console hooks (dead QA bloat removed). */
'use strict';

window.DK_DEBUG = window.DK_DEBUG || {};

DKBoot.add(87, "runtime-debug-2", function () {
    Object.assign(window.DK_DEBUG, {
        runtime: runtime,
        catalog: GAME_DATA,
        start: function () { startGame(); return this.state(); },
        state: function () {
            return {
                active: gameActive,
                paused: gamePaused,
                shopMode: shopMode,
                wave: wave,
                coins: coins,
                kills: kills,
                biome: currentBiome && currentBiome.name,
                weapon: player && player.weapon && player.weapon.id,
                enemies: enemies.length,
                bullets: bullets.length
            };
        },
        equip: function (id) {
            if (!gameActive) startGame();
            if (!WEAPON_DEFS[id]) return false;
            var w = weaponCopy(id);
            player.inventory = [w];
            player.weaponIndex = 0;
            player.weapon = w;
            updateWeaponHUD();
            return w.id;
        },
        giveWeapon: function (id, level) {
            if (!player || !WEAPON_DEFS[id]) return false;
            var w = player.getWeapon(id);
            if (!w) { w = weaponCopy(id); player.inventory.push(w); }
            if (level) w.level = Math.max(1, Number(level) || 1);
            player.equipManual(w);
            updateWeaponHUD();
            return w.id;
        },
        giveItem: function (id) {
            return player && ITEM_DEFS[id] ? grantItem(id) : false;
        },
        setCoins: function (amount) {
            coins = Math.max(0, Math.floor(Number(amount) || 0));
            updateHUD();
            return coins;
        },
        clearWave: function () {
            for (var i = 0; i < enemies.length; i++) enemies[i].dead = true;
            enemies = [];
            checkWaveClear(1);
            return wave;
        },
        qaScene: function (weaponId) {
            if (!gameActive) startGame();
            enemies = []; bullets = []; slashes = []; effects = []; particles = []; hazards = []; obstacles = []; biomeProps = []; pendingShots = [];
            enemyGridReady = false;
            player.x = 0; player.y = 0; player.angle = 0; player.mana = player.maxMana = 200;
            if (weaponId && WEAPON_DEFS[weaponId]) {
                var w = weaponCopy(weaponId);
                player.inventory = [w]; player.weaponIndex = 0; player.weapon = w;
            }
            return this.qaSnapshot();
        },
        qaPause: function (paused) {
            gamePaused = !!paused;
            pauseReason = gamePaused ? 'qa' : '';
            return gamePaused;
        },
        qaTargets: function (list) {
            enemies = (list || []).map(function (item) {
                var e = new Enemy(item.x || 120, item.y || 0, item.kind || 'tank', { elite: !!item.elite });
                e.speed = item.speed == null ? 0 : item.speed;
                e.hp = e.maxHp = item.hp || 1000;
                return e;
            });
            enemyGridReady = false;
            return enemies.length;
        },
        qaSnapshot: function () {
            return {
                timeMs: gameTimeMs,
                wave: wave,
                enemies: enemies.length,
                bullets: bullets.length,
                slashes: slashes.length,
                effects: effects.length
            };
        }
    });
});

/* === src/debug/content-examples.js === */
/* Explicit authoring fixtures. These examples never enter loot. */
var ITEM_RULE_EXAMPLES = {
    reactiveCharm: {
        id: 'fixtureReactiveCharm', name: 'RULE EXAMPLE — REACTIVE CHARM', fixtureOnly: true,
        bonuses: { speed: 0.08 },
        rules: [{ id: 'lowHealthBurst', event: 'healthFallsBelow', phase: 'beforeHit', threshold: 0.4, cooldownFrames: 600,
            effects: [{ type: 'explode', radius: 200, damage: 12, scaleDamage: true, color: '#ffe0a0' }] }],
        description: { summary: { en: 'An equippable example for testing item rules; excluded from loot.', th: 'ไอเทมตัวอย่างสำหรับทดสอบกฎ ไม่อยู่ในรายการสุ่มรางวัล' }, rules: [
            { en: '+{speed}% movement speed.', th: 'เพิ่มความเร็วเคลื่อนที่ {speed}%', fields: { speed: { path: 'bonuses.speed', format: 'percent', tone: 'buff' } } },
            { en: 'When a hit would leave you at {health}% HP or lower, deal {damage} damage around you. Cooldown: {cooldown} seconds.', th: 'เมื่อการโจมตีจะทำให้พลังชีวิตเหลือไม่เกิน {health}% สร้างความเสียหาย {damage} รอบตัว คูลดาวน์ {cooldown} วินาที.', fields: {
                health: { path: 'rules.0.threshold', format: 'percent', tone: 'condition' }, damage: { path: 'rules.0.effects.0.damage', format: 'number', tone: 'damage' }, cooldown: { path: 'rules.0.cooldownFrames', format: 'secondsFromFrames', tone: 'condition' }
            } }
        ] }
    }
};
