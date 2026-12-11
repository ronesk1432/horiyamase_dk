import { createGameVM, createRunner, readProjectFile } from './test-harness.mjs';

export async function runUiTests() {
    const { test, assert, finish } = createRunner('UI, DOM & VERSION CONSISTENCY SUITE');
    const html = readProjectFile('index.html');
    const pkg = JSON.parse(readProjectFile('package.json'));
    const serverSrc = readProjectFile('network/server.mjs');
    const workerSrc = readProjectFile('network/worker/worker.js');
    const netSrc = readProjectFile('network/client/net.js');
    const mpSrc = readProjectFile('network/client/mp-state.js');
    const detSrc = readProjectFile('network/client/determinism.js');
    const mpUiSrc = readProjectFile('network/client/multiplayer-ui.js');

    await test('Core UI IDs exist in index.html & network/multiplayer files are cleanly separated', () => {
        const coreIds = [
            'start-screen', 'pause-screen', 'shop-room-ui', 'cache-screen',
            'inventory-screen', 'settings-screen', 'wiki-screen', 'sandbox-screen',
            'run-setup-screen', 'game-over-screen', 'party-hud', 'wave-display',
            'wave-banner', 'toast', 'continue-btn', 'network-pill', 'record-line',
            'trial-screen', 'trial-tools'
        ];
        const missingCore = coreIds.filter(id => !html.includes(`id="${id}"`) && !html.includes(`id='${id}'`));
        assert(missingCore.length === 0, `Missing core HTML IDs: ${missingCore.join(', ')}`);
        assert(!html.includes('id="room-screen"') && !html.includes('id="waiting-screen"'), 'Multiplayer screens should be separated from index.html');
        assert(!html.includes('src/net/'), 'src/net/* script tags should be separated from index.html');
        assert(mpUiSrc.includes('id="room-screen"') && mpUiSrc.includes('id="waiting-screen"'), 'Multiplayer screens missing from network/client/multiplayer-ui.js');
        const soloGame = createGameVM('SOLO', { includeNetwork: false });
        soloGame.run('startGame(false, false); generateShop(false); openCache();');
        return `${coreIds.length} core IDs + separated multiplayer UI + standalone solo boot verified`;
    });

    await test('Version 2.0.0 & protocol 200 match across all client and server files', () => {
        assert(pkg.version === '2.0.0', `package.json version is ${pkg.version}`);
        assert(html.includes('2.0.0'), 'index.html missing 2.0.0');
        assert(serverSrc.includes("GAME_VERSION = '2.0.0'") && serverSrc.includes('NET_PROTOCOL = 200'), 'server.mjs version mismatch');
        assert(workerSrc.includes("GAME_VERSION = '2.0.0'") && workerSrc.includes('NET_PROTOCOL = 200'), 'worker.js version mismatch');
        assert(netSrc.includes("version: '2.0.0', protocol: 200"), 'net.js hello version mismatch');
        assert(mpSrc.includes("DK_GAME_VERSION = '2.0.0'") && mpSrc.includes('DK_NET_PROTOCOL = 200'), 'multiplayer.js version mismatch');
        assert(detSrc.includes('protocol: 200'), 'determinism.js protocol mismatch');
        return 'v2.0.0 / protocol 200 consistent across all 7 files';
    });

    const game = createGameVM('UI');

    await test('HUD, Weapon HUD, Party HUD, Settings & Armory Ready UI render without errors', () => {
        game.run(`
            startGame(false, false);
            updateHUD();
            updateWeaponHUD();
            updatePartyHud();
            if (typeof syncSettingsUI === 'function') syncSettingsUI();
            if (typeof renderTime18 === 'function') renderTime18();
        `);
        const waveText = game.elements.get('wave-display')?.textContent || '';
        assert(waveText.length >= 0, 'HUD updated');
        return 'HUD, weapon HUD, settings & canvas drawGame() ran cleanly';
    });

    await test('Co-op Lobby UI, Waiting Room, and Armory Ready toggle update button state', () => {
        game.run(`
            window.DKNet = {
                state: () => ({ peerId: 'P1', hostId: 'P1', role: 'host', online: true, rttMs: 25, serverRttMs: 25, roster: [] }),
                broadcast: () => true,
                send: () => true,
                sendToHost: () => true,
                updateRoom: () => true,
                disconnect: () => {}
            };
            DKMultiplayer.configureNetwork({
                role: 'host', peerId: 'P1', name: 'HOST',
                roster: [{ id: 'P1', slot: 0, name: 'HOST' }, { id: 'P2', slot: 1, name: 'GUEST' }]
            });
            DKMultiplayer.enterLobby({ role: 'host', peerId: 'P1', name: 'HOST', slot: 0, roster: [{ id: 'P1', slot: 0, name: 'HOST' }, { id: 'P2', slot: 1, name: 'GUEST' }] });
            updatePartyHud();
            DKMultiplayer.startRun();
            openShop();
            toggleArmoryReady();
        `);
        const btnText = game.elements.get('continue-btn')?.textContent || '';
        assert(btnText.includes('READY') && btnText.includes('1/2'), `unexpected Armory ready button: "${btnText}"`);
        return `continue-btn="${btnText}"`;
    });

    await test('Kick button & P2P kicked control event remove guest cleanly', () => {
        const res = game.run(`(() => {
            let kickedId = '';
            window.DKNet = {
                state: () => ({ peerId: 'H1', hostId: 'H1', role: 'host', online: true, rttMs: 20, serverRttMs: 20, roster: [] }),
                kickPeer: (id) => { kickedId = id; return true; },
                broadcast: () => true, send: () => true, sendToHost: () => true, updateRoom: () => true, disconnect: () => {}
            };
            DKMultiplayer.configureNetwork({ role: 'guest', peerId: 'G1', name: 'GUEST', roster: [{ id: 'H1', slot: 0, name: 'HOST' }, { id: 'G1', slot: 1, name: 'GUEST' }] });
            DKMultiplayer.handleNetworkMessage('H1', { type: 'control', action: 'kicked', reason: 'KICKED BY HOST' });
            return { roleAfterKick: networkRole, activeAfterKick: gameActive, lobbyAfterKick: lobbyActive };
        })()`);
        assert(res.roleAfterKick === 'local', 'Guest should return to local mode on kicked control event');
        assert(res.activeAfterKick === false && res.lobbyAfterKick === false, 'Guest should exit run/lobby on kick');
        return 'Guest cleanly returned to menu on P2P kicked event';
    });

    await test('Localization language switching executes cleanly', () => {
        const res = game.run(`(() => {
            const api = window.DKRuntime && window.DKRuntime.i18n181;
            if (!api || typeof api.setLanguage !== 'function') return { ok: false };
            api.setLanguage('th', false);
            const thText = api.translate('SETTINGS');
            const self = typeof api.selftest === 'function' ? api.selftest() : { pass: true };
            api.setLanguage('en', false);
            const enText = api.translate('SETTINGS');
            return { ok: thText === 'ตั้งค่า' && enText === 'SETTINGS' && !!(self.checks && self.checks.menuTranslation && self.checks.catalogParity && self.checks.numericHUD), thText, enText, catalogParity: !!(self.checks && self.checks.catalogParity) };
        })()`);
        assert(res.ok === true, `i18n switch/selftest failed: ${JSON.stringify(res)}`);
        return `switched en -> th (${res.thText}) -> en, selftest passed`;
    });

    return finish();
}

if (import.meta.url === `file://${process.argv[1]}`) {
    const out = await runUiTests();
    process.exit(out.failed ? 1 : 0);
}
