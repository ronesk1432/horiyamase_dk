/* net/determinism.js — deterministic PRNG streams, stable hashing, and state digests for v1.9.2 multiplayer. */
'use strict';

(function () {
    function hash(value) {
        var text = String(value === undefined ? '' : value),
            result = 2166136261;
        for (var i = 0; i < text.length; i++) {
            result ^= text.charCodeAt(i);
            result = Math.imul(result, 16777619);
        }
        return result >>> 0;
    }

    function stable(value) {
        if (value === null || typeof value !== 'object') return JSON.stringify(value);
        if (Array.isArray(value)) return '[' + value.map(stable).join(',') + ']';
        return (
            '{' +
            Object.keys(value)
                .sort()
                .map(function (key) {
                    return JSON.stringify(key) + ':' + stable(value[key]);
                })
                .join(',') +
            '}'
        );
    }

    function seedFrom() {
        var seed = 0x9e3779b9;
        for (var i = 0; i < arguments.length; i++) {
            seed ^= hash(arguments[i]);
            seed = Math.imul(seed ^ (seed >>> 16), 0x21f0aaad);
            seed = Math.imul(seed ^ (seed >>> 15), 0x735a2d97);
            seed ^= seed >>> 15;
        }
        return (seed >>> 0) || 0x6d2b79f5;
    }

    function Stream(seed, label) {
        this.seed = seedFrom(seed, label || '');
        this.state = this.seed;
        this.draws = 0;
        this.label = String(label || 'stream');
    }

    Stream.prototype.nextUint = function () {
        var t = (this.state += 0x6d2b79f5);
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        this.draws++;
        return (t ^ (t >>> 14)) >>> 0;
    };

    Stream.prototype.next = function () {
        return this.nextUint() / 4294967296;
    };

    Stream.prototype.range = function (min, max) {
        return Number(min) + (Number(max) - Number(min)) * this.next();
    };

    Stream.prototype.int = function (min, max) {
        min = Math.ceil(Number(min) || 0);
        max = Math.floor(Number(max) || 0);
        return min + Math.floor(this.next() * Math.max(1, max - min + 1));
    };

    Stream.prototype.chance = function (probability) {
        return this.next() < Math.max(0, Math.min(1, Number(probability) || 0));
    };

    Stream.prototype.pick = function (list) {
        return list && list.length ? list[Math.floor(this.next() * list.length)] : undefined;
    };

    Stream.prototype.weighted = function (list, weight) {
        if (!list || !list.length) return undefined;
        var weights = [],
            total = 0;
        for (var i = 0; i < list.length; i++) {
            var w = Math.max(0, Number(weight(list[i], i)) || 0);
            weights.push(w);
            total += w;
        }
        if (total <= 0) return this.pick(list);
        var roll = this.next() * total;
        for (var j = 0; j < list.length; j++) {
            roll -= weights[j];
            if (roll <= 0) return list[j];
        }
        return list[list.length - 1];
    };

    Stream.prototype.fork = function (label) {
        return new Stream(seedFrom(this.seed, label), this.label + '/' + label);
    };

    Stream.prototype.snapshot = function () {
        return {
            seed: this.seed >>> 0,
            state: this.state >>> 0,
            draws: this.draws >>> 0,
            label: this.label
        };
    };

    Stream.prototype.restore = function (snapshot) {
        if (!snapshot || !isFinite(snapshot.state)) return false;
        this.seed = (Number(snapshot.seed) || this.seed) >>> 0;
        this.state = Number(snapshot.state) >>> 0;
        this.draws = Math.max(0, Number(snapshot.draws) || 0);
        return true;
    };

    window.DKDeterminism = {
        protocol: 200,
        hash: hash,
        seedFrom: seedFrom,
        stableStringify: stable,
        digest: function (value) {
            return ('00000000' + hash(stable(value)).toString(16)).slice(-8);
        },
        Stream: Stream
    };
}());
