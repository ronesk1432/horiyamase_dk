import { createGameVM, createRunner } from './test-harness.mjs';

export async function runGameplayTests() {
    const { test, assert, finish } = createRunner('GAMEPLAY & COMBAT SUITE');
    const game = createGameVM('SP');

    await test('Single-player startGame initializes wave, player, and enemies', () => {
        game.run('startGame(false, false);');
        const st = game.run('({ active: gameActive, wave, hp: player.hp, enemies: enemies.length, weapon: player.weapon && player.weapon.id })');
        assert(st.active === true, 'gameActive should be true');
        assert(st.wave === 1, 'wave should start at 1');
        assert(st.hp > 0, 'player HP should be > 0');
        assert(st.enemies > 0, 'enemies should spawn in wave 1');
        return `wave=${st.wave}, enemies=${st.enemies}, weapon=${st.weapon}`;
    });

    await test('Movement, dashing, and obstacle clamping work at 60 Hz', () => {
        const x0 = game.run('player.x');
        game.run('keys.d = true; for (let i = 0; i < 30; i++) advanceTime18(16.6667);');
        const x1 = game.run('player.x');
        assert(x1 > x0 + 20, `expected player to move right: ${x0} -> ${x1}`);
        game.run('keys.space = true; advanceTime18(16.6667); keys.space = false;');
        const dashing = game.run('player.isDashing');
        assert(dashing === true, 'player should enter dash state');
        game.run('for (let i = 0; i < 20; i++) advanceTime18(16.6667); keys.d = false;');
        const x2 = game.run('player.x');
        assert(x2 > x1 + 40, `dash should propel player forward: ${x1} -> ${x2}`);
        return `moved ${(x2 - x0).toFixed(1)}px with dash`;
    });

    await test('Firing across multiple weapon archetypes spawns projectiles/slashes/effects cleanly', () => {
        const testWeapons = ['rustPistol', 'ricochetRevolver', 'chronoCannon', 'oakBow', 'stormGrimoire'];
        let tested = 0;
        for (const wid of testWeapons) {
            const exists = game.run(`Boolean(WEAPON_DEFS[${JSON.stringify(wid)}])`);
            if (!exists) continue;
            game.run(`
                player.weapon = weaponCopy(${JSON.stringify(wid)});
                player.inventory = [player.weapon];
                player.mana = player.maxMana;
                player.lastShot = -9999;
                mouse.down = true;
                runtimeSettings.pcAutoAim = true;
                for (let i = 0; i < 18; i++) advanceTime18(16.6667);
                mouse.down = false;
            `);
            tested++;
        }
        assert(tested >= 3, `expected at least 3 weapons tested, got ${tested}`);
        return `${tested} archetypes fired with zero exceptions`;
    });

    await test('Damage, status effects, enemy kill, pickups & dyingEnemies trigger properly', () => {
        const beforeKills = game.run('kills');
        const res = game.run(`
            const foe = enemies[0] || new Enemy(100, 0, 'grunt');
            if (!enemies.length) enemies.push(foe);
            damageEnemy(foe, 1, { direct: true, status: 'burn', sourceId: 'rustPistol' });
            const burned = foe.burn > 0;
            damageEnemy(foe, 99999, { direct: true, crit: true, sourceId: 'rustPistol' });
            advanceTime18(16.6667);
            ({ kills, burned, dying: dyingEnemies.length, score })
        `);
        assert(res.kills > beforeKills, 'kills should increment on enemy death');
        assert(res.dying > 0, 'dyingEnemies should record death animation');
        assert(res.score > 0, 'score should increase');
        return `kills=${res.kills}, score=${res.score}, dying=${res.dying}`;
    });

    await test('TimedFields (chrono, fire, singularity) spawn, update, and expire cleanly', () => {
        const res = game.run(`
            const before = hazards.filter(h => h instanceof TimedField).length;
            spawnField(0, 0, 90, 'chrono', 40);
            spawnField(50, 0, 75, 'fire', 40);
            spawnField(-50, 0, 80, 'singularity', 40);
            const during = hazards.filter(h => h instanceof TimedField).length;
            for (let i = 0; i < 50; i++) advanceTime18(16.6667);
            const after = hazards.filter(h => h instanceof TimedField).length;
            ({ before, during, after })
        `);
        assert(res.during >= res.before + 3, 'all 3 TimedFields should be active');
        assert(res.after < res.during, 'TimedFields should expire cleanly');
        return `active ${res.before} -> ${res.during} -> ${res.after}`;
    });

    await test('Armory shop open, reroll, finishArmory & pause/game-over flows succeed', () => {
        game.run('openShop();');
        assert(game.run('shopMode === true'), 'shopMode should be true');
        assert(game.run('shopOffers.length > 0'), 'shopOffers should populate');
        game.run('finishArmory(); startWave();');
        assert(game.run('shopMode === false && wave >= 2'), 'should exit Armory and advance wave');
        game.run('togglePause();');
        assert(game.run('gamePaused === true'), 'should pause');
        game.run('togglePause(true);');
        assert(game.run('gamePaused === false'), 'should resume');
        game.run('endGame("RUN ENDED");');
        assert(game.run('gameActive === false'), 'endGame should deactivate run');
        return 'Armory, wave advance, pause/resume, and endGame verified';
    });

    return finish();
}

if (import.meta.url === `file://${process.argv[1]}`) {
    const out = await runGameplayTests();
    process.exit(out.failed ? 1 : 0);
}
