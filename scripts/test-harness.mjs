import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));

export function readProjectFile(rel) {
    return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

export function createMockElement(id = '') {
    const el = {
        id,
        tagName: 'DIV',
        nodeType: 1,
        style: {
            display: 'none',
            setProperty() {},
            removeProperty() {},
            getPropertyValue() { return ''; }
        },
        classList: {
            _set: new Set(),
            add(...cls) { cls.forEach(c => this._set.add(c)); },
            remove(...cls) { cls.forEach(c => this._set.delete(c)); },
            toggle(c, force) {
                if (force === undefined) {
                    if (this._set.has(c)) { this._set.delete(c); return false; }
                    this._set.add(c); return true;
                }
                if (force) this._set.add(c); else this._set.delete(c);
                return !!force;
            },
            contains(c) { return this._set.has(c); }
        },
        textContent: '',
        innerHTML: '',
        value: '',
        checked: false,
        disabled: false,
        width: 1280,
        height: 720,
        dataset: {},
        children: [],
        childNodes: [], options: [],
        _listeners: Object.create(null),
        addEventListener(type, fn) {
            if (typeof fn !== 'function') return;
            if (!this._listeners[type]) this._listeners[type] = [];
            this._listeners[type].push(fn);
        },
        removeEventListener(type, fn) {
            if (!this._listeners[type]) return;
            this._listeners[type] = this._listeners[type].filter(f => f !== fn);
        },
        dispatchEvent(ev) {
            const type = ev && ev.type;
            if (type && this._listeners[type]) {
                this._listeners[type].slice().forEach(fn => fn.call(this, ev));
            }
            return true;
        },
        appendChild(c) { this.children.push(c); return c; },
        insertBefore(c) { this.children.push(c); return c; },
        removeChild() {},
        remove() {},
        setAttribute() {},
        getAttribute() { return ''; },
        removeAttribute() {},
        focus() {},
        blur() {},
        click() {
            if (this.disabled) return;
            this.dispatchEvent({ type: 'click', target: this, currentTarget: this, preventDefault() {}, stopPropagation() {} });
        },
        contains() { return false; },
        matches() { return false; },
        closest() { return createMockElement('closest'); },
        querySelector() { return createMockElement('q'); },
        querySelectorAll() { return []; },
        getBoundingClientRect() { return { left: 0, top: 0, width: 1280, height: 720 }; },
        getContext() {
            return new Proxy({}, {
                get(target, prop) {
                    if (prop === 'measureText') return () => ({ width: 40 });
                    if (prop === 'createLinearGradient' || prop === 'createRadialGradient') return () => ({ addColorStop() {} });
                    if (prop === 'getImageData') return () => ({ data: new Uint8ClampedArray(4) });
                    return () => {};
                }
            });
        }
    };
    el.parentNode = el;
    el.parentElement = el;
    return el;
}

let cachedJsFiles = null;
export function getOrderedJsFiles() {
    if (cachedJsFiles) return cachedJsFiles;
    const html = readProjectFile('index.html');
    cachedJsFiles = [...html.matchAll(/<script src="(src\/[^"]+)"><\/script>/g)].map(m => m[1]);
    return cachedJsFiles;
}

export const NETWORK_CLIENT_FILES = [
    'network/client/multiplayer-ui.js',
    'network/client/determinism.js',
    'network/client/net.js',
    'network/client/mp-state.js',
    'network/client/mp-sync.js',
    'network/client/mp-snapshots.js',
    'network/client/multiplayer.js',
    'network/client/lobby.js'
];

export function createGameVM(label = 'GAME', options = {}) {
    let simNow = 1000;
    const elements = new Map();
    const getEl = (id) => {
        if (!elements.has(id)) elements.set(id, createMockElement(id));
        return elements.get(id);
    };
    const storage = new Map();
    const ctxObj = {
        console,
        Math, Date, JSON, Object, Array, Number, String, Boolean, RegExp, Map, Set, WeakMap, Error, TypeError, RangeError,
        Float32Array, Float64Array, Int32Array, Uint8Array, Uint32Array, ArrayBuffer, Promise, Symbol, Proxy, Reflect,
        isFinite, isNaN, parseInt, parseFloat, encodeURIComponent, decodeURIComponent,
        setTimeout: () => 0,
        clearTimeout: () => {},
        setInterval: () => 0,
        clearInterval: () => {},
        requestAnimationFrame: () => 0,
        cancelAnimationFrame: () => {},
        innerWidth: 1280,
        innerHeight: 720,
        devicePixelRatio: 1,
        performance: { now: () => simNow },
        localStorage: {
            getItem: (k) => (storage.has(k) ? storage.get(k) : null),
            setItem: (k, v) => storage.set(k, String(v)),
            removeItem: (k) => storage.delete(k)
        },
        location: { protocol: 'http:', host: 'localhost:8080', hostname: 'localhost', search: '' },
        navigator: { userAgent: 'dk-test-harness', maxTouchPoints: 0 },
        matchMedia: () => ({ matches: false, addEventListener() {}, addListener() {} }),
        MutationObserver: class { observe() {} disconnect() {} },
        ResizeObserver: class { observe() {} disconnect() {} },
        getComputedStyle: () => ({ getPropertyValue: () => '' }),
        NodeFilter: { SHOW_ELEMENT: 1, SHOW_TEXT: 4, FILTER_REJECT: 2, FILTER_ACCEPT: 1 },
        CustomEvent: class { constructor(type, opts) { this.type = type; this.detail = opts && opts.detail; } },
        document: {
            hidden: false,
            readyState: 'complete',
            body: createMockElement('body'),
            head: createMockElement('head'),
            documentElement: createMockElement('html'),
            getElementById: getEl,
            createElement: (tag) => createMockElement(tag),
            createDocumentFragment: () => createMockElement('frag'),
            createTreeWalker: () => ({ nextNode: () => null }),
            querySelector: () => createMockElement('q'),
            querySelectorAll: () => [],
            addEventListener() {},
            removeEventListener() {},
            dispatchEvent() {}
        },
        addEventListener() {},
        removeEventListener() {},
        dispatchEvent() {},
        AudioContext: undefined,
        webkitAudioContext: undefined,
        RTCPeerConnection: undefined,
        WebSocket: undefined
    };
    ctxObj.window = ctxObj;
    ctxObj.self = ctxObj;
    ctxObj.globalThis = ctxObj;

    const context = vm.createContext(ctxObj);
    const includeNetwork = options.includeNetwork !== false;
    const ordered = getOrderedJsFiles();
    const startIdx = ordered.indexOf('src/engine/start.js');
    const filesToLoad = includeNetwork
        ? (startIdx >= 0
            ? [...ordered.slice(0, startIdx), ...NETWORK_CLIENT_FILES, ...ordered.slice(startIdx)]
            : [...ordered, ...NETWORK_CLIENT_FILES])
        : ordered;
    for (const rel of filesToLoad) {
        const code = readProjectFile(rel);
        vm.runInContext(code, context, { filename: `${label}:${rel}` });
    }
    return {
        label,
        ctx: context,
        elements,
        run: (code) => vm.runInContext(code, context),
        getNow: () => simNow,
        setNow: (t) => { simNow = t; },
        advanceNow: (dt) => { simNow += dt; }
    };
}

export function createRunner(suiteName) {
    const results = [];
    async function test(name, fn) {
        const t0 = performance.now();
        try {
            const detail = await fn();
            results.push({ name, ok: true, ms: Math.round(performance.now() - t0), detail: detail || '' });
            console.log(`  [PASS] ${name}${detail ? ' — ' + detail : ''}`);
        } catch (err) {
            results.push({ name, ok: false, ms: Math.round(performance.now() - t0), error: err && err.message ? err.message : String(err) });
            console.error(`  [FAIL] ${name} — ${err && err.message ? err.message : err}`);
        }
    }
    function assert(cond, msg) {
        if (!cond) throw new Error(msg || 'Assertion failed');
    }
    function finish() {
        const passed = results.filter(r => r.ok).length;
        const failed = results.length - passed;
        console.log(`\n${suiteName}: ${passed}/${results.length} passed${failed ? ` (${failed} FAILED)` : ''}`);
        return { suiteName, passed, failed, total: results.length, results };
    }
    console.log(`\n=== ${suiteName} ===`);
    return { test, assert, finish };
}
