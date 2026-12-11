/* network/client/bootstrap.js — Lazy-loads separated network & multiplayer modules on demand so index.html stays standalone. */
'use strict';

(function () {
    var MODULE_BASE = 'network/client/';
    var MODULES = [
        'multiplayer-ui.js',
        'determinism.js',
        'net.js',
        'mp-state.js',
        'mp-sync.js',
        'mp-snapshots.js',
        'multiplayer.js',
        'lobby.js'
    ];
    var loadPromise = null;
    var loaded = false;

    function loadScript(src) {
        return new Promise(function (resolve, reject) {
            var script = document.createElement('script');
            script.src = src;
            script.async = false;
            script.onload = function () { resolve(src); };
            script.onerror = function () { reject(new Error('Failed to load ' + src)); };
            document.body.appendChild(script);
        });
    }

    function loadNetworkModules() {
        if (loaded) return Promise.resolve(true);
        if (loadPromise) return loadPromise;
        loadPromise = MODULES.reduce(function (chain, file) {
            return chain.then(function () {
                return loadScript(MODULE_BASE + file);
            });
        }, Promise.resolve()).then(function () {
            loaded = true;
            return true;
        }).catch(function (err) {
            loadPromise = null;
            throw err;
        });
        return loadPromise;
    }

    function bindEntry() {
        var mpBtn = document.getElementById('start-multiplayer-btn');
        if (mpBtn && !mpBtn._dkNetBootstrapBound) {
            mpBtn._dkNetBootstrapBound = true;
            mpBtn.addEventListener('click', function onFirstMultiplayerClick(ev) {
                if (loaded && window.DKLobby && typeof window.DKLobby.open === 'function') return;
                if (ev && typeof ev.stopImmediatePropagation === 'function') ev.stopImmediatePropagation();
                mpBtn.disabled = true;
                loadNetworkModules()
                    .then(function () {
                        mpBtn.disabled = false;
                        if (window.DKLobby && typeof window.DKLobby.open === 'function') {
                            window.DKLobby.open();
                        }
                    })
                    .catch(function (err) {
                        mpBtn.disabled = false;
                        if (typeof showToast === 'function') {
                            showToast('MULTIPLAYER FILES UNAVAILABLE', '#ff6b6b');
                        }
                        console.error('[DKNetworkLoader]', err);
                    });
            });
        }

        // Auto-load multiplayer modules when opened with ?room= or ?server= / ?signal= query parameters
        try {
            var params = new URLSearchParams(location.search || '');
            if (params.get('room') || params.get('server') || params.get('signal')) {
                loadNetworkModules().catch(function (err) {
                    console.error('[DKNetworkLoader]', err);
                });
            }
        } catch (e) {}
    }

    if (typeof document !== 'undefined') {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', bindEntry);
        } else {
            bindEntry();
        }
    }

    window.DKNetworkLoader = {
        modules: MODULES.slice(),
        base: MODULE_BASE,
        isLoaded: function () { return loaded; },
        load: loadNetworkModules
    };
}());
