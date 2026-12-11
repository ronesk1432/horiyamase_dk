/* Web Audio synthesizer and UI sound effects */

/* --- src/audio/sounds.js --- */
/* audio/sounds.js — data, mechanics, and static art belong to this content family. */
'use strict';

/* Evolution audio remains separate from weapon mechanics and animation. */
DKBoot.add(151,'classic-evolution-sounds',function(){
    Object.assign(REFORGED_SFX,{
        mastery_ready:[[740,.10,'sine',.012,1080],[370,.08,'triangle',.008,740]],
        mastery_breach:[[110,.18,'triangle',.027,42],[380,.07,'sawtooth',.009,95]],
        mastery_rupture:[[82,.15,'triangle',.022,34]],
        mastery_temper:[[520,.13,'triangle',.016,170]],
        mastery_crosscut:[[800,.09,'sawtooth',.010,180],[190,.16,'triangle',.019,65]],
        mastery_kindling:[[430,.13,'sine',.012,920]],
        mastery_sun:[[170,.28,'triangle',.026,46],[780,.22,'sine',.012,190]]
    });
    runtime.masteryAudio=function(kind){if(REFORGED_SFX['mastery_'+kind])sfx('mastery_'+kind);};
});



function ensureAudio(allowWithoutGesture) {
        try {
            if (!allowWithoutGesture && typeof navigator !== 'undefined' && navigator.userActivation && !navigator.userActivation.hasBeenActive) {
                return null;
            }
            var AC = window.AudioContext || window.webkitAudioContext;
            if (!AC) return null;
            if (!audio.ctx || audio.ctx.state === 'closed') audio.ctx = new AC();
            if (!allowWithoutGesture && audio.ctx.state === 'suspended' && audio.ctx.resume) {
                audio.ctx.resume().catch(function () {});
            }
            return audio.ctx;
        } catch (err) {
            return null;
        }
    }

function unlockAudio() {
        if (!audio.muted && audio.volume > 0) ensureAudio();
    }

function setSoundMuted(value, quiet) {
        audio.muted = !!value;
        runtimeSettings.sfxMuted = audio.muted;
        runtime.saveSettings();
        syncSoundUI();
        if (!audio.muted) {
            unlockAudio();
            if (!quiet)
                setTimeout(function () {
                    sfx('coin');
                }, 0);
        } else if (!quiet) showToast('SOUND OFF', '#fff');
    }

function setSoundVolume(value, quiet) {
        audio.volume = clamp(Number(value) || 0, 0, 1);
        runtimeSettings.sfxVolume = audio.volume;
        runtime.saveSettings();
        syncSoundUI();
        if (audio.volume > 0 && !audio.muted) {
            unlockAudio();
            if (!quiet)
                setTimeout(function () {
                    sfx('coin');
                }, 0);
        }
    }

var physicalSfxCache185 = Object.create(null);

function buildPhysicalSfxBuffer185(ac, kind) {
        var sr = ac.sampleRate;
        var key = 'v19:' + kind + ':' + sr;
        if (physicalSfxCache185[key]) return physicalSfxCache185[key];
        var isUi = /^ui(Hover|Click|Back|Open|Upgrade)182$/.test(kind);
        var dur = kind === 'thunderSky19' ? 0.46
            : kind === 'fireDragon19' ? 0.38
            : kind === 'lightningDash' ? 0.36
            : kind === 'brimstoneNova19' ? 0.34
            : kind === 'lightning' ? 0.26
            : kind === 'fireSlash19' ? 0.24
            : kind === 'fireBullet19' ? 0.20
            : kind === 'conduitSurge19' ? 0.44
            : kind === 'caskBlast19' ? 0.36
            : kind === 'brazierKindle20' ? 0.36
            : kind === 'crucibleBell19' ? 0.38
            : kind === 'grateFlare20' ? 0.34
            : kind === 'fumarole19' ? 0.32
            : kind === 'anvilStrike19' ? 0.30
            : kind === 'brazierFade20' ? 0.28
            : kind === 'crucibleErupt19' ? 0.28
            : kind === 'shadowReveal20' ? 0.26
            : kind === 'voidTrinityRelease20' ? 0.44
            : kind === 'voidCoreRupture20' ? 0.38
            : kind === 'voidSwordCharge20' ? 0.32
            : kind === 'voidSwordSlash20' ? 0.30
            : kind === 'voidChargeReady20' ? 0.28
            : kind === 'voidPhaseDash20' || kind === 'voidDevour20' ? 0.24
            : kind === 'voidWaveHit20' ? 0.20
            : kind === 'voidludeSlip20' ? 0.19
            : kind === 'voidludeShot20' ? 0.17
            : kind === 'cryoPrismShatter20' ? 0.36
            : kind === 'hearthKindle20' || kind === 'glacierCrack20' ? 0.34
            : kind === 'thermalSteam20' ? 0.30
            : kind === 'firewardCast20' ? 0.28
            : kind === 'firewardCharge20' || kind === 'firewardImpact20' ? 0.26
            : kind === 'snowballPop20' ? 0.24
            : kind === 'glacierGlide20' ? 0.20
            : kind === 'snowballStick20' ? 0.16
            : kind === 'death' ? 0.42
            : kind === 'clear' ? 0.34
            : kind === 'skill' ? 0.24
            : kind === 'uiUpgrade182' ? 0.24
            : kind === 'dash' || kind === 'cloud' ? 0.21
            : kind === 'buy' ? 0.18
            : kind === 'coin' ? 0.14
            : kind === 'critHit19' ? 0.16
            : kind === 'shoot' ? 0.13
            : kind === 'uiOpen182' ? 0.088
            : kind === 'uiBack182' ? 0.072
            : kind === 'uiClick182' ? 0.056
            : kind === 'uiHover182' ? 0.028
            : 0.12;
        var count = Math.ceil(dur * sr);
        var buf = ac.createBuffer(1, count, sr);
        var data = buf.getChannelData(0);
        var seed = 0x51f2a9 ^ (kind.charCodeAt(0) * 16777619) ^ (kind.length * 65537);
        function rng() {
            seed ^= seed << 13;
            seed ^= seed >>> 17;
            seed ^= seed << 5;
            return (seed >>> 0) / 2147483648 - 1;
        }
        var lp = 0, bp = 0, brown = 0, subPhase = 0;
        var rPhases = [0, 0, 0, 0, 0, 0];
        for (var i = 0; i < count; i++) {
            var t = i / sr, u = i / count, w = rng();
            brown = (brown + w * 0.045) * 0.982;
            var sample = 0;
            if (kind === 'thunderSky19' || kind === 'lightningDash' || kind === 'lightning') {
                var isSky = kind === 'thunderSky19';
                var isDash = kind === 'lightningDash' || isSky;
                /* 1. Initial dielectric breakdown N-wave shock snap (0-9ms) */
                if (t < 0.009) {
                    var snapEnv = Math.exp(-t * (isSky ? 290 : 350));
                    var crackWave = w * 1.9 + Math.cos(t * (isSky ? 1850 : 2300) * TAU) * 0.85;
                    sample += Math.tanh(crackWave * 2.5) * snapEnv * (isSky ? 1.05 : 0.95);
                }
                /* 2. Stochastic high-voltage velvet-noise arc crackles & secondary branches */
                var crackleWindow = isSky ? 0.34 : isDash ? 0.24 : 0.18;
                if (t < crackleWindow) {
                    var cEnv = Math.exp(-t * (isSky ? 6.8 : isDash ? 9.5 : 13));
                    var cut = 0.26 + 0.54 * (1 - t / crackleWindow);
                    lp += (w - lp) * cut;
                    bp += (lp - bp) * 0.18;
                    var highCrack = (w - lp) * 0.88 + (lp - bp) * 1.45;
                    var sparkGate = (Math.sin(t * 1480) * Math.sin(t * 412) > 0.36 || Math.abs(w) > 0.84) ? 1.75 : 0.24;
                    sample += Math.tanh(highCrack * sparkGate * 2.2) * cEnv * 0.76;
                }
                /* 3. Secondary thunderclap & deep acoustic pressure rumble */
                var subFreq = (isSky ? 68 : isDash ? 88 : 104) * Math.pow(0.42, u);
                subPhase += TAU * subFreq / sr;
                var rumbleEnv = Math.min(1, t / 0.0035) * Math.exp(-t * (isSky ? 4.8 : isDash ? 7.2 : 10.5));
                var subShock = Math.sin(subPhase) * Math.exp(-t * (isSky ? 11 : 19));
                var afterBoom = (isSky && t > 0.045) ? Math.sin(subPhase * 0.65) * Math.exp(-(t - 0.045) * 7.5) * 0.55 : 0;
                sample += (brown * 2.8 + subShock * 0.78 + afterBoom) * rumbleEnv * (isSky ? 0.98 : isDash ? 0.88 : 0.72);
            } else if (kind === 'dash' || kind === 'cloud') {
                /* Physical aerodynamic wind-shear rush + heavy cloak snap + boot push sub-thud (zero 8-bit synth) */
                var isCloud = kind === 'cloud';
                subPhase += TAU * ((isCloud ? 92 : 108) * Math.exp(-t * 28)) / sr;
                var bootThud = t < 0.032 ? (Math.sin(subPhase) * 0.85 + brown * 1.9) * Math.exp(-t * 95) : 0;
                var cloakSnap = (t > 0.008 && t < 0.045) ? (w - lp) * Math.exp(-(t - 0.008) * 115) * 0.65 : 0;
                var whooshEnv = Math.pow(Math.sin(Math.pow(u, 0.58) * Math.PI), 1.15) * Math.exp(-u * 1.45);
                var sweepCut = (isCloud ? 0.06 : 0.045) + (isCloud ? 0.22 : 0.18) * Math.sin(Math.pow(u, 0.7) * Math.PI);
                lp += (w - lp) * sweepCut;
                bp += (lp - bp) * (0.022 + 0.065 * (1 - u));
                var airShear = (lp - bp) * 2.6 + brown * 0.9;
                sample = bootThud * 0.72 + cloakSnap * 0.48 + airShear * whooshEnv * 0.92;
            } else if (kind === 'uiHover182') {
                /* Subtle brushed-slate & damped walnut micro-tick (no synth tone) */
                lp += (w - lp) * 0.28;
                bp += (lp - bp) * 0.08;
                var hEnv = Math.exp(-t * 175);
                var woodMode = (Math.sin(TAU * 310 * t) * 0.55 + Math.sin(TAU * 760 * t) * 0.25) * Math.exp(-t * 240);
                sample = ((lp - bp) * 0.9 + woodMode * 0.55) * hEnv;
            } else if (kind === 'uiClick182') {
                /* Crisp mechanical iron-and-slate latch detent click */
                lp += (w - lp) * 0.36;
                bp += (lp - bp) * 0.11;
                var latchSnap = t < 0.006 ? (w * 0.65 + (lp - bp) * 1.2) * Math.exp(-t * 420) : 0;
                var bodyThump = Math.sin(TAU * (162 * Math.exp(-t * 35)) * t) * Math.exp(-t * 95) * 0.65;
                var detent = t > 0.011 ? (Math.sin(TAU * 1420 * (t - 0.011)) * 0.38 + Math.sin(TAU * 2380 * (t - 0.011)) * 0.22 + (lp - bp) * 0.5) * Math.exp(-(t - 0.011) * 190) : 0;
                sample = latchSnap * 0.85 + bodyThump + detent * 0.75;
            } else if (kind === 'uiBack182') {
                /* Grounded two-step mechanical unlatch & heavy oak block settle */
                lp += (w - lp) * 0.26;
                bp += (lp - bp) * 0.07;
                var step1 = t < 0.014 ? (Math.sin(TAU * 220 * t) * 0.55 + (lp - bp) * 0.9) * Math.exp(-t * 165) : 0;
                var step2 = t >= 0.018 ? (Math.sin(TAU * 124 * (t - 0.018)) * 0.75 + brown * 1.2 + (lp - bp) * 0.45) * Math.exp(-(t - 0.018) * 88) : 0;
                sample = step1 * 0.75 + step2 * 0.85;
            } else if (kind === 'uiOpen182') {
                /* Tactile leather folio & stone drawer slide + soft brass clasp */
                var slideCut = 0.07 + 0.14 * Math.sin(u * Math.PI);
                lp += (w - lp) * slideCut;
                bp += (lp - bp) * 0.035;
                var slideEnv = Math.sin(Math.pow(u, 0.7) * Math.PI) * Math.exp(-u * 1.4);
                var clasp = t < 0.012 ? (Math.sin(TAU * 1180 * t) * 0.3 + Math.sin(TAU * 1890 * t) * 0.18) * Math.exp(-t * 180) : 0;
                sample = (lp - bp) * 1.9 * slideEnv + brown * 0.65 * slideEnv + clasp;
            } else if (kind === 'uiUpgrade182') {
                /* Blacksmith forged anvil strike + warm bronze harmonic ring */
                lp += (w - lp) * 0.24;
                bp += (lp - bp) * 0.06;
                var hammer = t < 0.015 ? (brown * 1.8 + (lp - bp) * 1.3) * Math.exp(-t * 140) : 0;
                var uFreqs = [440, 659.25, 880, 1318.5];
                var ring = 0;
                for (var ufi = 0; ufi < uFreqs.length; ufi++) {
                    ring += Math.sin(TAU * uFreqs[ufi] * t) * Math.exp(-t * (11 + ufi * 3.5)) * (0.36 / (1 + ufi * 0.4));
                }
                sample = hammer * 0.75 + ring * Math.min(1, t / 0.003);
            } else if (kind === 'fireSlash19' || kind === 'fireDragon19') {
                /* Physical martial fire-spear whoosh + oil-flame combustion roar + forged crimson steel resonance + ember crackles */
                var isDragon = kind === 'fireDragon19';
                var fCut = (isDragon ? 0.065 : 0.085) + (isDragon ? 0.28 : 0.24) * Math.sin(Math.pow(u, 0.62) * Math.PI);
                lp += (w - lp) * fCut;
                bp += (lp - bp) * (0.025 + 0.06 * (1 - u));
                var igniteSnap = t < 0.014 ? (w * 0.9 + (lp - bp) * 1.45) * Math.exp(-t * (isDragon ? 180 : 230)) : 0;
                var flameWhoosh = ((lp - bp) * 2.45 + brown * (isDragon ? 2.6 : 1.9)) * Math.pow(Math.sin(Math.pow(u, 0.55) * Math.PI), 1.1) * Math.exp(-u * (isDragon ? 1.35 : 1.65));
                subPhase += TAU * ((isDragon ? 96 : 124) * Math.pow(0.42, u)) / sr;
                var subRoar = Math.sin(subPhase) * Math.exp(-t * (isDragon ? 7.5 : 13));
                var steelRing = (Math.sin(TAU * (isDragon ? 340 : 480) * t) * 0.34 + Math.sin(TAU * (isDragon ? 720 : 920) * t) * 0.20) * Math.exp(-t * (isDragon ? 14 : 22));
                var emberGate = (Math.abs(w) > 0.86 || Math.sin(t * 1340) * Math.sin(t * 390) > 0.44) ? 1.55 : 0.18;
                var emberCrackle = (w - lp) * emberGate * Math.exp(-t * (isDragon ? 8.5 : 14)) * 0.42;
                sample = igniteSnap * 0.72 + flameWhoosh * 0.92 + subRoar * (isDragon ? 0.84 : 0.58) + steelRing * 0.52 + emberCrackle;
            } else if (kind === 'fireBullet19' || kind === 'brimstoneNova19') {
                /* High-velocity incendiary rifle crack / brimstone blast + magnesium ember hiss + deep powder shock */
                var isNova = kind === 'brimstoneNova19';
                var bNWave = t < 0.0045 ? (1 - t / 0.0022) * Math.exp(-t * (isNova ? 340 : 460)) * (isNova ? 1.25 : 1.05) : 0;
                var bCut = (isNova ? 0.055 : 0.09) + (isNova ? 0.58 : 0.66) * Math.exp(-t * (isNova ? 18 : 34));
                lp += (w - lp) * Math.min(0.92, bCut);
                bp += (lp - bp) * 0.08;
                subPhase += TAU * ((isNova ? 112 : 152) * Math.pow(isNova ? 0.28 : 0.38, u)) / sr;
                var bSub = Math.sin(subPhase) * Math.exp(-t * (isNova ? 8.5 : 22));
                var sizzleGate = (Math.abs(w) > 0.83 || Math.sin(t * 1620) * Math.sin(t * 470) > 0.40) ? 1.65 : 0.24;
                var fireTail = ((lp - bp) * 1.85 + brown * (isNova ? 2.5 : 1.7) + (w - lp) * 0.52 * sizzleGate) * Math.exp(-t * (isNova ? 7.2 : 14.5));
                var brassPing = (!isNova && t > 0.015 && t < 0.042) ? (Math.sin(TAU * 1840 * t) * 0.34 + Math.sin(TAU * 2920 * t) * 0.20) * Math.exp(-(t - 0.015) * 145) : 0;
                sample = bNWave * 0.88 + bSub * (isNova ? 0.92 : 0.72) + fireTail * 0.86 + brassPing;
            } else if (kind === 'critHit19') {
                /* Crisp crystalline-steel armor cleave + sub-bass punch + harmonic overtone ring */
                lp += (w - lp) * 0.34;
                bp += (lp - bp) * 0.09;
                var cSnap = t < 0.009 ? (w * 0.85 + (lp - bp) * 1.4) * Math.exp(-t * 280) : 0;
                subPhase += TAU * (156 * Math.exp(-t * 22)) / sr;
                var cSub = Math.sin(subPhase) * Math.exp(-t * 30);
                var cRing = (Math.sin(TAU * 1320 * t) * 0.42 + Math.sin(TAU * 1980 * t) * 0.28 + Math.sin(TAU * 2960 * t) * 0.16) * Math.exp(-t * 26);
                sample = cSnap * 0.8 + cSub * 0.85 + cRing * 0.72;
            } else if (kind === 'hit') {
                /* Physical leather/armor/flesh thud + bone transient */
                var impactEnv = Math.exp(-t * 38);
                var transient = t < 0.012 ? (w * 0.7 + lp * 0.8) * Math.exp(-t * 190) : 0;
                lp += (w - lp) * 0.16;
                subPhase += TAU * (138 * Math.exp(-t * 18)) / sr;
                var bodyThud = Math.sin(subPhase) * Math.exp(-t * 42);
                sample = transient * 0.65 + (lp * 0.85 + bodyThud * 0.75) * impactEnv;
            } else if (kind === 'shoot') {
                /* Supersonic N-wave crack + powder blast + breech click */
                var nWave = t < 0.004 ? (1 - t / 0.002) * Math.exp(-t * 450) : 0;
                var gunCut = 0.06 + 0.68 * Math.exp(-t * 45);
                lp += (w - lp) * gunCut;
                subPhase += TAU * (155 * Math.exp(-t * 26)) / sr;
                var punch = Math.sin(subPhase) * Math.exp(-t * 36);
                var mech = (t > 0.018 && t < 0.034) ? Math.sin(2 * Math.PI * 2480 * t) * Math.exp(-(t - 0.018) * 180) * 0.28 : 0;
                sample = nWave * 0.85 + lp * Math.exp(-t * 24) * 0.82 + punch * 0.6 + mech;
            } else if (kind === 'coin' || kind === 'buy') {
                /* Multi-modal struck gold coin & leather pouch acoustics */
                var hits = kind === 'buy' ? [0, 0.028, 0.058] : [0, 0.024];
                for (var hi = 0; hi < hits.length; hi++) {
                    var dt = t - hits[hi];
                    if (dt >= 0) {
                        var cEnv2 = Math.exp(-dt * (kind === 'buy' ? 26 : 32));
                        var f0 = kind === 'buy' ? (1980 + hi * 310) : (2420 + hi * 260);
                        var m1 = Math.sin(2 * Math.PI * f0 * dt);
                        var m2 = Math.sin(2 * Math.PI * f0 * 2.31 * dt) * 0.48;
                        var m3 = Math.sin(2 * Math.PI * f0 * 3.76 * dt) * 0.24;
                        var clink = dt < 0.004 ? w * Math.exp(-dt * 520) * 0.45 : 0;
                        sample += (m1 + m2 + m3 + clink) * cEnv2 * (hi === 0 ? 0.55 : 0.38);
                    }
                }
                if (kind === 'buy' && t < 0.04) sample += brown * Math.exp(-t * 55) * 0.7;
            } else if (kind === 'skill' || kind === 'clear') {
                /* Struck quartz & bronze harmonic chord + turbulent air shimmer */
                var freqs = kind === 'clear' ? [392, 587.33, 783.99, 1174.66] : [528, 792, 1320];
                lp += (w - lp) * 0.14;
                bp += (lp - bp) * 0.04;
                var sEnv = Math.min(1, t / 0.006) * Math.exp(-t * (kind === 'clear' ? 7.5 : 11));
                for (var fi = 0; fi < freqs.length; fi++) {
                    sample += Math.sin(2 * Math.PI * freqs[fi] * t) * Math.exp(-t * (6 + fi * 2.5)) * (0.34 / (1 + fi * 0.35));
                }
                sample += (lp - bp) * 0.55 * sEnv;
            } else if (kind === 'death') {
                /* Heavy plate armor collapse & subterranean cavern impact */
                lp += (w - lp) * (0.04 + 0.25 * Math.exp(-t * 12));
                subPhase += TAU * (96 * Math.pow(0.32, u)) / sr;
                var subDrop = Math.sin(subPhase) * Math.exp(-t * 6.5);
                var clatter = (t > 0.05 && t < 0.16) ? Math.sin(2 * Math.PI * 1180 * t) * Math.exp(-(t - 0.05) * 35) * 0.22 : 0;
                sample = (brown * 1.8 + lp * 0.7 + subDrop * 0.85) * Math.exp(-t * 5.2) + clatter;
            } else if (kind === 'fumarole19' || kind === 'crucibleErupt19') {
                /* Pressurized volcanic ash fumarole / molten-slag crucible eruption + charcoal crackles */
                var isCrucible = kind === 'crucibleErupt19';
                var fVentCut = (isCrucible ? 0.095 : 0.065) + 0.28 * Math.sin(Math.pow(u, 0.52) * Math.PI);
                lp += (w - lp) * fVentCut;
                bp += (lp - bp) * (0.024 + 0.05 * (1 - u));
                subPhase += TAU * ((isCrucible ? 118 : 84) * Math.pow(0.46, u)) / sr;
                var ventSub = Math.sin(subPhase) * Math.exp(-t * (isCrucible ? 12 : 8.5));
                var steamRush = ((lp - bp) * 2.25 + brown * 2.15) * Math.pow(Math.sin(Math.pow(u, 0.56) * Math.PI), 1.05) * Math.exp(-u * 1.45);
                var coalSnap = (Math.abs(w) > 0.87 || Math.sin(t * 1510) * Math.sin(t * 430) > 0.46) ? (w - lp) * 0.95 : 0;
                var brassRim = isCrucible ? (Math.sin(TAU * 468 * t) * 0.34 + Math.sin(TAU * 982 * t) * 0.18) * Math.exp(-t * 16) : 0;
                sample = steamRush * 0.88 + ventSub * 0.76 + coalSnap * Math.exp(-t * 9.5) * 0.55 + brassRim;
            } else if (kind === 'caskBlast19') {
                /* Charred oak stave splinter + oil fireball bloom + warm subterranean thump */
                lp += (w - lp) * (0.07 + 0.52 * Math.exp(-t * 22));
                bp += (lp - bp) * 0.065;
                var staveCrack = t < 0.022 ? (w * 0.85 + Math.sin(TAU * 420 * t) * 0.65 + Math.sin(TAU * 890 * t) * 0.4) * Math.exp(-t * 135) : 0;
                subPhase += TAU * (108 * Math.pow(0.30, u)) / sr;
                var oilBoom = Math.sin(subPhase) * Math.exp(-t * 8.2);
                var fireBloom = ((lp - bp) * 1.9 + brown * 2.6) * Math.min(1, t / 0.008) * Math.exp(-t * 7.8);
                var emberPops = (t > 0.04 && Math.abs(w) > 0.88) ? (w - lp) * Math.exp(-t * 8) * 0.75 : 0;
                sample = staveCrack * 0.82 + oilBoom * 0.92 + fireBloom * 0.85 + emberPops;
            } else if (kind === 'crucibleBell19') {
                /* Resonant cast-bronze foundry warning chime + warm furnace draft */
                lp += (w - lp) * 0.16;
                bp += (lp - bp) * 0.045;
                var bellPartials = [293.66, 440.0, 704.8, 1118.4];
                var bell = 0;
                for (var bi = 0; bi < bellPartials.length; bi++) {
                    bell += Math.sin(TAU * bellPartials[bi] * t) * Math.exp(-t * (6.8 + bi * 3.1)) * (0.42 / (1 + bi * 0.35));
                }
                var mallet = t < 0.01 ? (brown * 1.4 + (lp - bp) * 0.95) * Math.exp(-t * 210) : 0;
                var draft = ((lp - bp) * 0.55 + brown * 0.65) * Math.sin(u * Math.PI) * 0.32;
                sample = mallet * 0.7 + bell * Math.min(1, t / 0.0025) + draft;
            } else if (kind === 'conduitSurge19') {
                /* Roaring forge-bellows molten gold surge + liquid sizzle + deep furnace pressure wave */
                var sCut = 0.06 + 0.34 * Math.sin(Math.pow(u, 0.48) * Math.PI);
                lp += (w - lp) * sCut;
                bp += (lp - bp) * (0.022 + 0.055 * (1 - u));
                subPhase += TAU * (94 * Math.pow(0.42, u)) / sr;
                var bellowsSub = Math.sin(subPhase) * Math.exp(-t * 5.8);
                var surgeRoar = ((lp - bp) * 2.5 + brown * 2.8) * Math.pow(Math.sin(Math.pow(u, 0.5) * Math.PI), 0.95) * Math.exp(-u * 1.15);
                var goldSizzle = (Math.abs(w) > 0.84 || Math.sin(t * 1760) * Math.sin(t * 510) > 0.42) ? (w - lp) * 0.68 : (w - lp) * 0.14;
                var bronzeHum = (Math.sin(TAU * 220 * t) * 0.24 + Math.sin(TAU * 330 * t) * 0.15) * Math.exp(-t * 7.5);
                sample = bellowsSub * 0.86 + surgeRoar * 0.92 + goldSizzle * Math.exp(-t * 6.5) + bronzeHum;
            } else if (kind === 'anvilStrike19') {
                /* Heavy dwarven hammer-on-anvil CLANG + forged steel harmonics + spark shower */
                lp += (w - lp) * 0.32;
                bp += (lp - bp) * 0.08;
                var strikeSnap = t < 0.011 ? (w * 0.95 + (lp - bp) * 1.55) * Math.exp(-t * 240) : 0;
                subPhase += TAU * (132 * Math.exp(-t * 24)) / sr;
                var anvilThud = Math.sin(subPhase) * Math.exp(-t * 26);
                var aModes = [587.33, 1174.66, 1812.0, 2694.0];
                var anvilRing = 0;
                for (var ami = 0; ami < aModes.length; ami++) {
                    anvilRing += Math.sin(TAU * aModes[ami] * t) * Math.exp(-t * (8.5 + ami * 4.2)) * (0.44 / (1 + ami * 0.32));
                }
                var sparkTail = (t > 0.015 && Math.abs(w) > 0.86) ? (w - lp) * Math.exp(-t * 11) * 0.58 : 0;
                sample = strikeSnap * 0.85 + anvilThud * 0.78 + anvilRing * Math.min(1, t / 0.0018) + sparkTail;
            } else if (kind === 'brazierKindle20') {
                /* Torchlit Catacomb: Iron flint-strike spark + dramatic hollow-crypt torch-ignition bloom + resin crackle */
                var kCut = 0.055 + 0.32 * Math.sin(Math.pow(u, 0.45) * Math.PI);
                lp += (w - lp) * kCut;
                bp += (lp - bp) * (0.022 + 0.055 * (1 - u));
                var flintClink = t < 0.016 ? (Math.sin(TAU * 2380 * t) * 0.55 + Math.sin(TAU * 3920 * t) * 0.35 + (w - lp) * 0.95) * Math.exp(-t * 220) : 0;
                subPhase += TAU * (112 * Math.pow(0.48, u)) / sr;
                var cryptThump = Math.sin(subPhase) * Math.min(1, t / 0.012) * Math.exp(-t * 8.5);
                var flareWhoosh = ((lp - bp) * 2.4 + brown * 2.3) * Math.pow(Math.sin(Math.pow(u, 0.52) * Math.PI), 1.0) * Math.exp(-u * 1.15);
                var ironBowlRing = (Math.sin(TAU * 261.6 * t) * 0.28 + Math.sin(TAU * 392.0 * t) * 0.22 + Math.sin(TAU * 523.2 * t) * 0.14) * Math.exp(-t * 9.5);
                var resinPop = (t > 0.025 && (Math.abs(w) > 0.86 || Math.sin(t * 1440) * Math.sin(t * 370) > 0.44)) ? (w - lp) * Math.exp(-t * 7.5) * 0.65 : 0;
                sample = flintClink * 0.85 + cryptThump * 0.78 + flareWhoosh * 0.92 + ironBowlRing * 0.68 + resinPop;
            } else if (kind === 'brazierFade20') {
                /* Dying catacomb coal sizzle + descending hollow crypt wind sigh */
                lp += (w - lp) * (0.09 - 0.06 * u);
                bp += (lp - bp) * 0.028;
                subPhase += TAU * (145 * Math.pow(0.45, u)) / sr;
                var sigh = (Math.sin(subPhase) * 0.36 + (lp - bp) * 1.45 + brown * 1.2) * Math.sin(u * Math.PI) * Math.exp(-u * 1.3);
                var hiss = (w - lp) * 0.42 * Math.exp(-t * 11);
                sample = sigh * 0.85 + hiss;
            } else if (kind === 'grateFlare20') {
                /* Heavy cast-iron floor grate rattle/clank + pressurized subterranean furnace roar from below */
                var gCut = 0.06 + 0.30 * Math.sin(Math.pow(u, 0.5) * Math.PI);
                lp += (w - lp) * gCut;
                bp += (lp - bp) * (0.025 + 0.045 * (1 - u));
                var grateClank = t < 0.026 ? (Math.sin(TAU * 318 * t) * 0.6 + Math.sin(TAU * 712 * t) * 0.45 + Math.sin(TAU * 1390 * t) * 0.28) * Math.exp(-t * 125) : 0;
                subPhase += TAU * (82 * Math.pow(0.44, u)) / sr;
                var pitSub = Math.sin(subPhase) * Math.exp(-t * 7.2);
                var pitRoar = ((lp - bp) * 2.3 + brown * 2.65) * Math.pow(Math.sin(Math.pow(u, 0.52) * Math.PI), 1.0) * Math.exp(-u * 1.35);
                var sootSnap = (Math.abs(w) > 0.88) ? (w - lp) * Math.exp(-t * 8.5) * 0.6 : 0;
                sample = grateClank * 0.82 + pitSub * 0.84 + pitRoar * 0.90 + sootSnap;
            } else if (kind === 'shadowReveal20') {
                /* Eerie subterranean glass-bronze harmonic chime + whispered crypt draft when torch breaks shadow */
                lp += (w - lp) * 0.14;
                bp += (lp - bp) * 0.04;
                var sFreqs = [220.0, 329.63, 493.88, 659.25];
                var chime = 0;
                for (var sfi = 0; sfi < sFreqs.length; sfi++) {
                    chime += Math.sin(TAU * sFreqs[sfi] * t) * Math.exp(-t * (7.5 + sfi * 2.8)) * (0.34 / (1 + sfi * 0.35));
                }
                var whisper = (lp - bp) * 0.95 * Math.sin(u * Math.PI) * Math.exp(-u * 1.2);
                sample = chime * Math.min(1, t / 0.008) + whisper * 0.65;
            } else if (kind === 'voidSwordSlash20') {
                /* Heavy Night's Edge obsidian broadsword cleave + sub-bass dimensional tear + dark demonite steel ring */
                lp += (w - lp) * (0.34 - 0.22 * u);
                bp += (lp - bp) * 0.09;
                subPhase += TAU * (168 * Math.exp(-t * 6.5) + 46) / sr;
                var bladeSub = Math.sin(subPhase) * Math.exp(-t * 8.2);
                var airRip = (lp - bp) * 2.6 * Math.sin(Math.pow(u, 0.55) * Math.PI) * Math.exp(-u * 1.6);
                var darkRing = (Math.sin(TAU * 369.99 * t) * 0.42 + Math.sin(TAU * 554.37 * t) * 0.24) * Math.exp(-t * 11.5);
                sample = bladeSub * 0.78 + airRip * 0.95 + darkRing * 0.62;
            } else if (kind === 'voidSwordCharge20') {
                /* Inward abyssal vacuum draw + rising dark harmonic hum when holding Void Sword */
                lp += (w - lp) * (0.08 + 0.18 * u);
                bp += (lp - bp) * 0.04;
                var cFreq = 78 + 74 * Math.pow(u, 0.85);
                subPhase += TAU * cFreq / sr;
                var hum = (Math.sin(subPhase) * 0.65 + Math.sin(subPhase * 1.5) * 0.35 + Math.sin(subPhase * 2.0) * 0.2) * Math.sin(u * Math.PI);
                var vacuum = (lp - bp) * 1.35 * Math.pow(u, 0.7) * (1 - u * 0.4);
                sample = hum * 0.82 + vacuum * 0.75;
            } else if (kind === 'voidChargeReady20') {
                /* Crisp astral-amethyst resonance lock chime when 3-wave Void Trinity is ready */
                lp += (w - lp) * 0.16;
                var vReadyF = [293.66, 440.0, 659.25, 880.0];
                var rBell = 0;
                for (var vri = 0; vri < vReadyF.length; vri++) {
                    rBell += Math.sin(TAU * vReadyF[vri] * t) * Math.exp(-t * (6.8 + vri * 2.4)) * (0.36 / (1 + vri * 0.28));
                }
                sample = rBell * Math.min(1, t / 0.005) + lp * 0.18 * Math.exp(-t * 16);
            } else if (kind === 'voidTrinityRelease20') {
                /* Cataclysmic 3-Wave Void Trinity unleash: triple staggered dimensional shockwaves + deep abyssal chord */
                lp += (w - lp) * (0.38 - 0.24 * u);
                bp += (lp - bp) * 0.07;
                subPhase += TAU * (132 * Math.exp(-t * 4.4) + 38) / sr;
                var triSub = Math.sin(subPhase) * Math.exp(-t * 5.2);
                var pulse3 = Math.exp(-t * 14) + 0.75 * Math.exp(-Math.max(0, t - 0.055) * 14) * (t > 0.055 ? 1 : 0) + 0.65 * Math.exp(-Math.max(0, t - 0.11) * 14) * (t > 0.11 ? 1 : 0);
                var triWhoosh = ((lp - bp) * 2.5 + brown * 1.8) * Math.min(1.6, pulse3);
                var triChord = (Math.sin(TAU * 220 * t) * 0.45 + Math.sin(TAU * 329.63 * t) * 0.34 + Math.sin(TAU * 493.88 * t) * 0.25) * Math.exp(-t * 6.4);
                sample = triSub * 0.88 + triWhoosh * 0.78 + triChord * 0.68;
            } else if (kind === 'voidWaveHit20') {
                /* Dark rift implosion crunch on enemy impact */
                lp += (w - lp) * 0.26;
                bp += (lp - bp) * 0.08;
                subPhase += TAU * (145 * Math.exp(-t * 12) + 44) / sr;
                sample = Math.sin(subPhase) * Math.exp(-t * 13) * 0.85 + (lp - bp) * 1.9 * Math.exp(-t * 18);
            } else if (kind === 'voidCoreRupture20') {
                /* Singularity vacuum collapse + faceted bismuth crystal shatter */
                lp += (w - lp) * 0.28;
                bp += (lp - bp) * 0.07;
                subPhase += TAU * (160 * Math.exp(-t * 6.8) + 34) / sr;
                var vImplode = Math.sin(subPhase) * Math.exp(-t * 5.8);
                var crystalShards = (Math.sin(TAU * 587.33 * t) * 0.36 + Math.sin(TAU * 880 * t) * 0.26 + Math.sin(TAU * 1174.66 * t) * 0.18) * Math.exp(-t * 10.5);
                var rush = (lp - bp) * 2.1 * Math.sin(Math.pow(u, 0.5) * Math.PI);
                sample = vImplode * 0.88 + crystalShards * 0.72 + rush * 0.74;
            } else if (kind === 'voidPhaseDash20' || kind === 'voidludeSlip20') {
                /* Sleek anti-gravity hover-slip / phase-slingshot warp zip */
                var isSlip = kind === 'voidludeSlip20';
                lp += (w - lp) * 0.24;
                bp += (lp - bp) * 0.08;
                var pFreq = isSlip ? (240 + 280 * u) : (190 + 360 * Math.sin(u * Math.PI));
                subPhase += TAU * pFreq / sr;
                sample = (Math.sin(subPhase) * 0.58 + Math.sin(subPhase * 1.5) * 0.28) * Math.sin(u * Math.PI) * Math.exp(-u * 1.4) + (lp - bp) * 1.2 * Math.exp(-t * 12);
            } else if (kind === 'voidludeShot20') {
                /* Erekir Elude twin curved void-plasma chirp */
                lp += (w - lp) * 0.30;
                var eFreq = 620 * Math.exp(-t * 9.5) + 180;
                subPhase += TAU * eFreq / sr;
                sample = (Math.sin(subPhase) * 0.64 + Math.sin(subPhase * 2.02) * 0.26) * Math.exp(-t * 14) + lp * 0.45 * Math.exp(-t * 22);
            } else if (kind === 'voidDevour20') {
                /* Hollow abyssal gravity gulp when Void Maw swallows a shot */
                lp += (w - lp) * 0.15;
                subPhase += TAU * (185 * Math.exp(-t * 10.5) + 42) / sr;
                sample = Math.sin(subPhase) * Math.exp(-t * 8.5) * 0.92 + brown * 1.4 * Math.exp(-t * 11);
            } else if (kind === 'hearthKindle20') {
                /* Warm cedar-wood fire whoosh + resonant iron hearth lantern chime */
                lp += (w - lp) * (0.34 - 0.18 * u);
                bp += (lp - bp) * 0.08;
                subPhase += TAU * (118 * Math.exp(-t * 5.2) + 48) / sr;
                var hWhoosh = ((lp - bp) * 2.1 + brown * 1.9) * Math.sin(Math.pow(u, 0.55) * Math.PI) * Math.exp(-u * 1.3);
                var crackle = Math.abs(w) > 0.87 ? (w * 0.9) * Math.exp(-t * 7.5) : 0;
                var hChime = (Math.sin(TAU * 392 * t) * 0.36 + Math.sin(TAU * 587.33 * t) * 0.24) * Math.exp(-t * 8.2);
                sample = Math.sin(subPhase) * Math.exp(-t * 7.5) * 0.65 + hWhoosh * 0.82 + crackle * 0.45 + hChime * 0.58;
            } else if (kind === 'thermalSteam20') {
                /* Pressurized hot-steam burst melting frost + crisp vapor hiss */
                lp += (w - lp) * (0.42 - 0.24 * u);
                bp += (lp - bp) * 0.14;
                subPhase += TAU * (150 * Math.exp(-t * 14) + 52) / sr;
                var steamPop = Math.sin(subPhase) * Math.exp(-t * 16) * 0.72;
                var steamHiss = ((w - lp) * 0.75 + (lp - bp) * 2.2) * Math.min(1, t / 0.008) * Math.exp(-t * 7.8);
                sample = steamPop + steamHiss * 0.85;
            } else if (kind === 'cryoPrismShatter20') {
                /* Multi-modal aquamarine crystal prism chord + bright sparkling ice shatter */
                lp += (w - lp) * 0.36;
                var pNotes = [659.25, 987.77, 1318.5, 1975.5];
                var pChord = 0;
                for (var pi = 0; pi < pNotes.length; pi++) {
                    pChord += Math.sin(TAU * pNotes[pi] * t) * Math.exp(-t * (6.2 + pi * 2.8)) * (0.34 / (1 + pi * 0.25));
                }
                var iceSnap = t < 0.024 ? (w - lp) * 1.45 * Math.exp(-t * 110) : 0;
                var sparkle = (Math.abs(w) > 0.88 && t < 0.18) ? Math.sin(TAU * 2640 * t) * 0.35 * Math.exp(-t * 12) : 0;
                sample = pChord * 0.92 + iceSnap * 0.75 + sparkle;
            } else if (kind === 'glacierCrack20') {
                /* Deep sub-glacier ice sheet fracture + freezing geyser eruption */
                lp += (w - lp) * (0.32 - 0.16 * u);
                bp += (lp - bp) * 0.09;
                subPhase += TAU * (142 * Math.exp(-t * 6.5) + 36) / sr;
                var crackSub = Math.sin(subPhase) * Math.exp(-t * 6.2);
                var fracture = (t < 0.045 ? (w - lp) * 1.5 * Math.exp(-t * 55) : 0) + (Math.sin(TAU * 880 * t) * 0.25 + Math.sin(TAU * 1380 * t) * 0.18) * Math.exp(-t * 13);
                var geyser = ((lp - bp) * 2.2 + brown * 1.6) * Math.sin(Math.pow(u, 0.5) * Math.PI);
                sample = crackSub * 0.88 + fracture * 0.76 + geyser * 0.70;
            } else if (kind === 'glacierGlide20') {
                /* Crisp steel-on-ice skate carve whoosh + light frost crystalline glint */
                lp += (w - lp) * (0.46 - 0.25 * u);
                bp += (lp - bp) * 0.16;
                var skateEnv = Math.sin(u * Math.PI) * Math.exp(-u * 1.1);
                var carve = ((w - lp) * 0.7 + (lp - bp) * 2.0) * skateEnv;
                var glint = Math.sin(TAU * (1120 + 480 * u) * t) * 0.24 * skateEnv;
                sample = carve * 0.82 + glint;
            } else if (kind === 'firewardCharge20') {
                /* Rising hearth-ember intake draught + resonant arcane pyromancer hum */
                lp += (w - lp) * (0.14 + 0.28 * u);
                bp += (lp - bp) * 0.08;
                var fRise = 135 + 175 * u * u;
                subPhase += TAU * fRise / sr;
                var cSwell = Math.sin(Math.pow(u, 0.72) * Math.PI);
                var flameDraught = ((lp - bp) * 1.9 + brown * 1.6) * cSwell;
                sample = (Math.sin(subPhase) * 0.56 + Math.sin(subPhase * 1.5) * 0.26) * cSwell + flameDraught * 0.75;
            } else if (kind === 'firewardCast20') {
                /* Heavy blazing fireball launch whoosh + crackling magma flare */
                lp += (w - lp) * (0.40 - 0.22 * u);
                bp += (lp - bp) * 0.09;
                subPhase += TAU * (168 * Math.exp(-t * 7.8) + 46) / sr;
                var fbPunch = Math.sin(subPhase) * Math.exp(-t * 8.2);
                var fbRoar = ((lp - bp) * 2.3 + brown * 2.0) * Math.sin(Math.pow(u, 0.45) * Math.PI) * Math.exp(-u * 1.3);
                var fbSpark = Math.abs(w) > 0.86 ? w * 0.55 * Math.exp(-t * 10) : 0;
                sample = fbPunch * 0.86 + fbRoar * 0.84 + fbSpark;
            } else if (kind === 'firewardImpact20') {
                /* Concussive fireball knockback thud + hot ember scatter */
                var fbSnap = t < 0.012 ? (w * 0.8 + lp * 0.9) * Math.exp(-t * 210) : 0;
                lp += (w - lp) * 0.30;
                bp += (lp - bp) * 0.08;
                subPhase += TAU * (152 * Math.exp(-t * 12) + 40) / sr;
                var fbThud = Math.sin(subPhase) * Math.exp(-t * 11.5);
                var fbSizzle = ((lp - bp) * 1.85 + brown * 1.5) * Math.exp(-t * 10.5);
                sample = fbSnap * 0.72 + fbThud * 0.92 + fbSizzle * 0.74;
            } else if (kind === 'snowballStick20') {
                /* Crisp wooden branch/twig stick melee swing whoosh + bark knock */
                lp += (w - lp) * (0.36 - 0.16 * u);
                bp += (lp - bp) * 0.12;
                var swEnv = Math.sin(Math.pow(u, 0.6) * Math.PI) * Math.exp(-u * 1.2);
                subPhase += TAU * (210 * Math.exp(-t * 14) + 85) / sr;
                var woodKnock = t < 0.035 ? (Math.sin(TAU * 420 * t) * 0.45 + Math.sin(TAU * 695 * t) * 0.28) * Math.exp(-t * 75) : 0;
                sample = ((lp - bp) * 2.15 + Math.sin(subPhase) * 0.38) * swEnv + woodKnock;
            } else if (kind === 'snowballPop20') {
                /* Crunchy packed-snow burst poof + 3 playful mini-snowball pops */
                lp += (w - lp) * 0.38;
                bp += (lp - bp) * 0.11;
                var pops = [0, 0.046, 0.092];
                var popSum = 0;
                for (var spi = 0; spi < pops.length; spi++) {
                    var sdt = t - pops[spi];
                    if (sdt >= 0) {
                        var pFreq2 = (260 + spi * 55) * Math.exp(-sdt * 26) + 90;
                        popSum += Math.sin(TAU * pFreq2 * sdt) * Math.exp(-sdt * 28) * (0.58 - spi * 0.1);
                    }
                }
                var snowCrunch = ((w - lp) * 0.65 + (lp - bp) * 1.85) * Math.exp(-t * 12.5);
                sample = popSum * 0.85 + snowCrunch * 0.78;
            } else {
                /* Reforged / elemental cues: proper phase-integrated modal waveguide + physical air/impact texture */
                var ref = REFORGED_SFX[kind];
                lp += (w - lp) * 0.22;
                bp += (lp - bp) * 0.05;
                if (ref && ref.length) {
                    for (var ri = 0; ri < ref.length; ri++) {
                        var rp = ref[ri], rDur = rp[1] || 0.12;
                        if (t <= rDur * 1.35) {
                            var ru = Math.min(1, t / rDur);
                            var fStart = rp[0], fEnd = Math.max(24, rp[4] || rp[0]);
                            /* Dampen extreme synth pitch sweeps so modal resonances sound physical, never 8-bit */
                            var clampedRatio = clamp(fEnd / fStart, 0.55, 1.45);
                            var rf = fStart * Math.pow(clampedRatio, Math.pow(ru, 0.75));
                            rPhases[ri] = (rPhases[ri] || 0) + TAU * rf / sr;
                            var rEnv = Math.min(1, t / 0.002) * Math.exp(-ru * 4.2);
                            var ph = rPhases[ri];
                            sample += (Math.sin(ph) * 0.62 + Math.sin(ph * 2.14) * 0.24 + Math.sin(ph * 3.41) * 0.11) * rEnv * (rp[3] * 26);
                        }
                    }
                }
                sample += ((lp - bp) * 0.55 + brown * 0.35) * Math.exp(-t * 18);
            }
            data[i] = Math.tanh(sample * 1.15);
        }
        /* Add 2-tap subterranean stone early reflections for physical room depth (subtle on UI) */
        var d1 = Math.round((isUi ? 0.009 : 0.021) * sr), d2 = Math.round((isUi ? 0.019 : 0.047) * sr);
        var eGain1 = isUi ? 0.08 : 0.24, eGain2 = isUi ? 0.04 : 0.12;
        for (var j = count - 1; j >= 0; j--) {
            var echo = (j >= d1 ? data[j - d1] * eGain1 : 0) + (j >= d2 ? data[j - d2] * eGain2 : 0);
            data[j] = clamp(data[j] + echo, -0.98, 0.98);
        }
        var peak = 0;
        for (var k = 0; k < count; k++) peak = Math.max(peak, Math.abs(data[k]));
        var targetLevel = kind === 'thunderSky19' ? 0.26
            : (kind === 'lightningDash' || kind === 'lightning' || kind === 'conduitSurge19' || kind === 'caskBlast19' || kind === 'voidTrinityRelease20' || kind === 'voidCoreRupture20') ? 0.22
            : (kind === 'fireDragon19' || kind === 'brimstoneNova19' || kind === 'brazierKindle20' || kind === 'grateFlare20' || kind === 'voidSwordSlash20' || kind === 'cryoPrismShatter20' || kind === 'hearthKindle20' || kind === 'glacierCrack20' || kind === 'firewardImpact20') ? 0.205
            : (kind === 'anvilStrike19' || kind === 'crucibleBell19' || kind === 'crucibleErupt19' || kind === 'fumarole19' || kind === 'voidChargeReady20' || kind === 'voidPhaseDash20' || kind === 'thermalSteam20' || kind === 'firewardCast20' || kind === 'snowballPop20') ? 0.18
            : (kind === 'fireSlash19' || kind === 'fireBullet19' || kind === 'shadowReveal20' || kind === 'voidSwordCharge20' || kind === 'voidWaveHit20' || kind === 'voidDevour20' || kind === 'firewardCharge20') ? 0.165
            : (kind === 'shoot' || kind === 'dash' || kind === 'cloud' || kind === 'brazierFade20' || kind === 'voidludeShot20' || kind === 'voidludeSlip20' || kind === 'glacierGlide20' || kind === 'snowballStick20') ? 0.145
            : kind === 'uiHover182' ? 0.055
            : isUi ? 0.095
            : 0.12;
        var norm = targetLevel / Math.max(0.15, peak);
        for (var m = 0; m < count; m++) data[m] *= norm;
        physicalSfxCache185[key] = buf;
        return buf;
    }

var masterAudioBus19 = { ac: null, bus: null, voices: [] };

function getMasterAudioBus19(ac) {
        if (!ac) return null;
        if (masterAudioBus19.ac !== ac) {
            masterAudioBus19.ac = ac;
            masterAudioBus19.voices = [];
            var gain = ac.createGain();
            if (typeof ac.createDynamicsCompressor === 'function') {
                var comp = ac.createDynamicsCompressor();
                comp.threshold.value = -14;
                comp.knee.value = 12;
                comp.ratio.value = 5;
                comp.attack.value = 0.003;
                comp.release.value = 0.085;
                gain.connect(comp);
                comp.connect(ac.destination);
            } else {
                gain.connect(ac.destination);
            }
            masterAudioBus19.bus = gain;
        }
        return masterAudioBus19.bus;
    }

function trackMasterVoice19(src, gain) {
        var list = masterAudioBus19.voices;
        if (list.length >= 24) {
            var oldest = list.shift();
            try { oldest.stop(); } catch (err) {}
        }
        list.push(src);
        src.onended = function () {
            var idx = list.indexOf(src);
            if (idx >= 0) list.splice(idx, 1);
            try { src.disconnect(); } catch (e1) {}
            if (gain) { try { gain.disconnect(); } catch (e2) {} }
        };
    }

var activeSpatialVoices20 = [];

function computeSpatialGain20(opts) {
        if (!opts || !player) return 1;
        var innerDist = Number.isFinite(opts.innerDist) ? opts.innerDist : 95;
        var maxDist = Number.isFinite(opts.maxDist) ? opts.maxDist : 440;
        var d = 0;
        if (opts.axis === 'h' && Number.isFinite(opts.coord)) {
            d = Math.abs(player.y - opts.coord);
        } else if (opts.axis === 'v' && Number.isFinite(opts.coord)) {
            d = Math.abs(player.x - opts.coord);
        } else if (Number.isFinite(opts.x) && Number.isFinite(opts.y)) {
            d = Math.hypot(player.x - opts.x, player.y - opts.y);
        } else {
            return 1;
        }
        if (d >= maxDist) return 0;
        if (d <= innerDist) return 1;
        var t = (d - innerDist) / Math.max(1, maxDist - innerDist);
        return Math.pow(Math.max(0, 1 - t), 1.85);
    }

function updateSpatialAudio20() {
        if (!activeSpatialVoices20.length) return;
        for (var i = activeSpatialVoices20.length - 1; i >= 0; i--) {
            var v = activeSpatialVoices20[i];
            if (!v || v.ended || !v.gain || !v.ac) {
                activeSpatialVoices20.splice(i, 1);
                continue;
            }
            var scale = (audio.muted || audio.volume <= 0) ? 0 : computeSpatialGain20(v.opts);
            try {
                v.gain.gain.setTargetAtTime(audio.volume * scale, v.ac.currentTime, 0.02);
            } catch (err) {}
        }
    }

function sfx(kind, opts) {
        if (audio.muted || audio.volume <= 0) return;
        var spatialScale = opts ? computeSpatialGain20(opts) : 1;
        if (spatialScale <= 0.002) return;
        var ac = ensureAudio();
        if (!ac) return;
        try {
            var minGap = (kind === 'lightning' || kind === 'lightningDash') ? 0.042 : 0.032;
            var clockNow = typeof performance !== 'undefined' ? performance.now() * 0.001 : ac.currentTime;
            var prevClock = reforgedSoundClock[kind] === undefined ? -10 : reforgedSoundClock[kind];
            if (clockNow - prevClock < minGap) return;
            reforgedSoundClock[kind] = clockNow;
            var buf = buildPhysicalSfxBuffer185(ac, kind || 'hit');
            var src = ac.createBufferSource();
            var gain = ac.createGain();
            var target = getMasterAudioBus19(ac) || ac.destination;
            src.buffer = buf;
            if (kind === 'hit' || kind === 'shoot' || kind === 'parry' || kind === 'critHit19' || kind === 'fumarole19' || kind === 'crucibleErupt19' || kind === 'anvilStrike19' || kind === 'caskBlast19' || kind === 'brazierKindle20' || kind === 'grateFlare20' || kind === 'voidSwordSlash20' || kind === 'voidWaveHit20' || kind === 'voidludeShot20' || kind === 'voidludeSlip20' || kind === 'voidDevour20' || kind === 'firewardCast20' || kind === 'firewardImpact20' || kind === 'snowballStick20' || kind === 'snowballPop20') {
                src.playbackRate.value = 0.95 + Math.random() * 0.10;
            }
            gain.gain.setValueAtTime(audio.volume * spatialScale, ac.currentTime);
            src.connect(gain);
            gain.connect(target);
            trackMasterVoice19(src, gain);
            if (opts && (Number.isFinite(opts.x) || opts.axis)) {
                var spatialEntry = { gain: gain, ac: ac, opts: opts, ended: false };
                activeSpatialVoices20.push(spatialEntry);
                var prevEnded = src.onended;
                src.onended = function () {
                    spatialEntry.ended = true;
                    if (prevEnded) prevEnded();
                };
            }
            src.start(ac.currentTime);
        } catch (err) {}
    }

function sfxAt(kind, x, y, maxDist, innerDist) {
        return sfx(kind, {
            x: x,
            y: y,
            maxDist: Number.isFinite(maxDist) ? maxDist : 440,
            innerDist: Number.isFinite(innerDist) ? innerDist : 95
        });
    }

function sfxAtLine(kind, axis, coord, maxDist, innerDist) {
        return sfx(kind, {
            axis: axis,
            coord: coord,
            maxDist: Number.isFinite(maxDist) ? maxDist : 440,
            innerDist: Number.isFinite(innerDist) ? innerDist : 95
        });
    }

function syncSoundUI() {
        var volume = el('sfx-volume-select'),
            toggle = el('sound-toggle-btn');
        if (volume) volume.value = String(audio.volume);
        if (toggle) toggle.textContent = audio.muted ? 'SOUND OFF' : 'SOUND ON';
    }

function sisuGunSound(kind, w) {
        if (audio.muted || audio.volume <= 0) return;
        var ac = ensureAudio();
        if (!ac) return;
        try {
            var wid = (w && w.id) || 'suomiKP31',
                clockKey = 'sisu:' + wid + ':' + kind,
                clockNow = typeof performance !== 'undefined' ? performance.now() * 0.001 : ac.currentTime,
                minGap = kind === 'shot' ? 0.028 : 0.045;
            if (clockNow - (reforgedSoundClock[clockKey] === undefined ? -10 : reforgedSoundClock[clockKey]) < minGap) return;
            reforgedSoundClock[clockKey] = clockNow;
            var rifle = !!(w && w.firearm && w.firearm.kind === 'bolt') || wid === 'finnishMosin',
                smg = wid === 'suomiKP31',
                lmg = wid === 'salorantaM26',
                mg = wid === 'mg42',
                sr = ac.sampleRate,
                duration = kind === 'shot' ? (rifle ? 0.24 : smg ? 0.12 : mg ? 0.105 : 0.15)
                    : (kind === 'reload_clip' || kind === 'reload_feed') ? 0.19
                    : (kind === 'reload_insert' || kind === 'reload_remove') ? 0.15
                    : 0.12,
                cacheKey = 'sisu19:' + wid + ':' + kind + ':' + sr,
                buffer = sisuNoiseBuffers[cacheKey];
            if (!buffer) {
                var frames = Math.ceil(sr * duration);
                buffer = ac.createBuffer(1, frames, sr);
                var samples = buffer.getChannelData(0);
                var seed = 0x7a31c9 ^ (wid.charCodeAt(0) * 99991) ^ (kind.charCodeAt(kind.length - 1) * 131071);
                var rng = function () { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return (seed >>> 0) / 2147483648 - 1; };
                var lp = 0, bp = 0, brown = 0;
                for (var n = 0; n < frames; n++) {
                    var t = n / sr, u = n / frames, raw = rng();
                    brown = (brown + raw * 0.05) * 0.98;
                    if (kind === 'shot') {
                        /* 1. Supersonic muzzle shockwave N-wave (0-3.5ms) */
                        var nWave = t < 0.0035 ? (1 - t / 0.0017) * Math.exp(-t * 520) * (rifle ? 1.35 : 1.05) : 0;
                        /* 2. Expanding powder gas blast */
                        var cut = (rifle ? 0.08 : 0.12) + 0.74 * Math.exp(-t * (rifle ? 32 : 48));
                        lp += (raw - lp) * Math.min(0.95, cut);
                        bp += (lp - bp) * 0.14;
                        var blastEnv = Math.min(1, t / 0.0008) * Math.exp(-t * (rifle ? 14 : 24));
                        /* 3. Physical chamber/barrel chest thump & steel bolt clack */
                        var chamberFreq = (rifle ? 108 : smg ? 168 : 138) * Math.exp(-t * 28);
                        var chamber = Math.sin(2 * Math.PI * chamberFreq * t) * Math.exp(-t * (rifle ? 18 : 28));
                        var boltClack = (t > 0.014 && t < 0.036)
                            ? (Math.sin(2 * Math.PI * 2340 * t) * 0.5 + Math.sin(2 * Math.PI * 4120 * t) * 0.35 + (raw - lp) * 0.4) * Math.exp(-(t - 0.014) * 140)
                            : 0;
                        samples[n] = Math.tanh((nWave * 0.9 + (lp * 0.78 + (lp - bp) * 0.55 + brown * 0.65) * blastEnv + chamber * (rifle ? 0.82 : 0.54) + boltClack * 0.42) * 1.35);
                    } else if (smg) {
                        /* SUOMI KP/-31: 71-round heavy steel drum release, rock-and-lock thud, or rear charging handle rack */
                        lp += (raw - lp) * 0.32;
                        bp += (lp - bp) * 0.09;
                        var sVal = 0;
                        if (kind === 'reload_remove' || kind === 'reload') {
                            /* Latch lever release click (0ms) + heavy round steel drum unseat & spring rattle (24ms) */
                            var latch = t < 0.014 ? (Math.sin(TAU * 1840 * t) * 0.45 + (raw - lp) * 0.95) * Math.exp(-t * 220) : 0;
                            var drumSlide = (t > 0.020 && t < 0.125) ? (Math.sin(TAU * 172 * (t - 0.020)) * 0.72 + brown * 1.6 + (lp - bp) * 0.85) * Math.exp(-(t - 0.020) * 34) : 0;
                            sVal = latch + drumSlide;
                        } else if (kind === 'reload_insert') {
                            /* Front lug hook (0ms) + heavy 71-round drum rock-in thump (32ms) + rear catch snap (78ms) */
                            var lug = t < 0.018 ? (Math.sin(TAU * 620 * t) * 0.5 + (lp - bp) * 0.9) * Math.exp(-t * 160) : 0;
                            var drumThud = t >= 0.028 ? (Math.sin(TAU * (136 * Math.exp(-(t - 0.028) * 18)) * (t - 0.028)) * 0.95 + brown * 1.8) * Math.exp(-(t - 0.028) * 44) : 0;
                            var catchSnap = t >= 0.074 ? (Math.sin(TAU * 2460 * (t - 0.074)) * 0.52 + Math.sin(TAU * 3820 * (t - 0.074)) * 0.28 + (raw - lp) * 0.8) * Math.exp(-(t - 0.074) * 240) : 0;
                            sVal = lug * 0.75 + drumThud * 0.95 + catchSnap * 0.85;
                        } else {
                            /* Rear knurled charging handle pull & recoil spring return clack */
                            var pull = t < 0.038 ? ((lp - bp) * 1.15 + Math.sin(TAU * 940 * t) * 0.35) * Math.exp(-t * 75) : 0;
                            var lock = t >= 0.042 ? (Math.sin(TAU * 1980 * (t - 0.042)) * 0.55 + Math.sin(TAU * 285 * (t - 0.042)) * 0.65 + (raw - lp) * 0.9) * Math.exp(-(t - 0.042) * 155) : 0;
                            sVal = pull + lock;
                        }
                        samples[n] = Math.tanh(sVal * 1.55);
                    } else if (lmg) {
                        /* LAHTI-SALORANTA M/26: Curved box magazine swap & crisp side bolt carrier */
                        lp += (raw - lp) * 0.36;
                        bp += (lp - bp) * 0.11;
                        var mVal = 0;
                        if (kind === 'reload_remove' || kind === 'reload') {
                            var magRel = t < 0.015 ? (Math.sin(TAU * 2120 * t) * 0.5 + (raw - lp) * 0.85) * Math.exp(-t * 210) : 0;
                            var boxOut = t >= 0.018 ? ((lp - bp) * 1.1 + Math.sin(TAU * 265 * (t - 0.018)) * 0.55) * Math.exp(-(t - 0.018) * 38) : 0;
                            mVal = magRel + boxOut;
                        } else if (kind === 'reload_insert') {
                            var boxIn = t < 0.055 ? (Math.sin(TAU * 195 * t) * 0.8 + brown * 1.4 + (lp - bp) * 0.7) * Math.exp(-t * 48) : 0;
                            var boxLock = t >= 0.052 ? (Math.sin(TAU * 2280 * (t - 0.052)) * 0.58 + (raw - lp) * 0.85) * Math.exp(-(t - 0.052) * 210) : 0;
                            mVal = boxIn + boxLock;
                        } else {
                            var carrier = t < 0.032 ? ((lp - bp) * 1.05 + Math.sin(TAU * 1340 * t) * 0.4) * Math.exp(-t * 85) : 0;
                            var slam = t >= 0.036 ? (Math.sin(TAU * 2140 * (t - 0.036)) * 0.55 + Math.sin(TAU * 245 * (t - 0.036)) * 0.7 + (raw - lp) * 0.85) * Math.exp(-(t - 0.036) * 165) : 0;
                            mVal = carrier + slam;
                        }
                        samples[n] = Math.tanh(mVal * 1.5);
                    } else if (rifle) {
                        /* FINNISH MOSIN M/28-30: Heavy steel bolt cam lift/slide, 5-round brass stripper clip press, bolt slam */
                        lp += (raw - lp) * 0.38;
                        bp += (lp - bp) * 0.10;
                        var rVal = 0;
                        if (kind === 'reload_open' || kind === 'reload') {
                            var camLift = t < 0.022 ? (Math.sin(TAU * 1580 * t) * 0.52 + Math.sin(TAU * 310 * t) * 0.6) * Math.exp(-t * 140) : 0;
                            var boltSlide = t >= 0.024 ? ((lp - bp) * 1.25 + Math.sin(TAU * 780 * (t - 0.024)) * 0.35) * Math.exp(-(t - 0.024) * 36) : 0;
                            rVal = camLift + boltSlide;
                        } else if (kind === 'reload_clip') {
                            /* 5 sequential brass cartridge thumb-press clicks + stripper clip rim ping */
                            for (var ci = 0; ci < 5; ci++) {
                                var ct = t - (0.012 + ci * 0.028);
                                if (ct >= 0 && ct < 0.032) {
                                    var cFreq = 1820 + ci * 145;
                                    rVal += (Math.sin(TAU * cFreq * ct) * 0.52 + Math.sin(TAU * (320 + ci * 20) * ct) * 0.45 + (raw - lp) * 0.75) * Math.exp(-ct * 165);
                                }
                            }
                        } else {
                            /* Forward bolt slide + heavy locking-lug cam down into birch stock */
                            var fwdSlide = t < 0.034 ? ((lp - bp) * 1.15 + Math.sin(TAU * 860 * t) * 0.35) * Math.exp(-t * 72) : 0;
                            var lugLock = t >= 0.036 ? (Math.sin(TAU * 185 * (t - 0.036)) * 0.88 + Math.sin(TAU * 1760 * (t - 0.036)) * 0.52 + brown * 1.4) * Math.exp(-(t - 0.036) * 125) : 0;
                            rVal = fwdSlide + lugLock;
                        }
                        samples[n] = Math.tanh(rVal * 1.55);
                    } else {
                        /* MG42: Stamped steel top feed cover flip, 75-round disintegrating brass belt clatter, cover slam & bolt rack */
                        lp += (raw - lp) * 0.40;
                        bp += (lp - bp) * 0.12;
                        var gVal = 0;
                        if (kind === 'reload_open' || kind === 'reload') {
                            var pawl = t < 0.016 ? (Math.sin(TAU * 2340 * t) * 0.55 + (raw - lp) * 0.9) * Math.exp(-t * 190) : 0;
                            var coverOpen = t >= 0.020 ? (Math.sin(TAU * 340 * (t - 0.020)) * 0.68 + Math.sin(TAU * 1120 * (t - 0.020)) * 0.38 + (lp - bp) * 0.85) * Math.exp(-(t - 0.020) * 42) : 0;
                            gVal = pawl + coverOpen;
                        } else if (kind === 'reload_feed') {
                            for (var li = 0; li < 4; li++) {
                                var lt = t - (0.010 + li * 0.036);
                                if (lt >= 0 && lt < 0.040) {
                                    gVal += (Math.sin(TAU * (2180 + li * 190) * lt) * 0.48 + Math.sin(TAU * 3640 * lt) * 0.28 + (raw - lp) * 0.85) * Math.exp(-lt * 145);
                                }
                            }
                        } else {
                            var coverSlam = t < 0.042 ? (Math.sin(TAU * 158 * t) * 0.92 + Math.sin(TAU * 1890 * t) * 0.5 + brown * 1.6) * Math.exp(-t * 95) : 0;
                            var beltRack = t >= 0.046 ? (Math.sin(TAU * 2420 * (t - 0.046)) * 0.58 + (raw - lp) * 0.95) * Math.exp(-(t - 0.046) * 160) : 0;
                            gVal = coverSlam + beltRack;
                        }
                        samples[n] = Math.tanh(gVal * 1.55);
                    }
                }
                /* Subterranean stone corridor early reflections */
                var tap1 = Math.round(0.019 * sr), tap2 = Math.round(0.044 * sr);
                for (var r = frames - 1; r >= 0; r--) {
                    var refl = (r >= tap1 ? samples[r - tap1] * 0.22 : 0) + (r >= tap2 ? samples[r - tap2] * 0.11 : 0);
                    samples[r] = clamp(samples[r] + refl, -0.98, 0.98);
                }
                sisuNoiseBuffers[cacheKey] = buffer;
            }
            var source = ac.createBufferSource(), gain = ac.createGain(), now = ac.currentTime, target = getMasterAudioBus19(ac) || ac.destination;
            source.buffer = buffer;
            if (kind === 'shot') source.playbackRate.value = 0.96 + Math.random() * 0.08;
            gain.gain.setValueAtTime((kind === 'shot' ? (rifle ? 0.24 : 0.16) : 0.13) * audio.volume, now);
            source.connect(gain); gain.connect(target);
            trackMasterVoice19(source, gain);
            source.start(now);
        } catch (err) { sfx(kind === 'shot' ? 'shoot' : 'hit'); }
    }

function classicActionSound(p,w,kind) {
    if (runtime.weaponAudio && runtime.weaponAudio.action) return runtime.weaponAudio.action(w.id,kind);
    if (kind === 'shot') sfx('shoot');
    else if (kind === 'catch') sfx('coin');
    else sfx('hit');
}

DKBoot.add(22, "base", function () {
(ORIGINAL_SFX = {
        shoot: [150, 0.025, 'square'],
        hit: [72, 0.035, 'square'],
        coin: [720, 0.04, 'sine'],
        buy: [420, 0.08, 'triangle'],
        dash: [230, 0.06, 'sawtooth'],
        clear: [360, 0.12, 'triangle'],
        skill: [520, 0.12, 'sine'],
        death: [48, 0.35, 'sawtooth'],
    });

(REFORGED_SFX = {
        bell: [
            [330, 0.24, 'sine', 0.018, 329],
            [891, 0.18, 'sine', 0.008, 887],
            [1327, 0.1, 'sine', 0.004, 1325],
        ],
        prism: [
            [620, 0.16, 'sine', 0.015, 1240],
            [930, 0.13, 'triangle', 0.008, 1860],
        ],
        oath: [[420, 0.11, 'triangle', 0.018, 720]],
        glass: [
            [1420, 0.085, 'sine', 0.016, 950],
            [1980, 0.055, 'sine', 0.006, 1450],
        ],
        water: [[330, 0.075, 'sine', 0.021, 145]],
        bone: [[140, 0.08, 'triangle', 0.022, 65]],
        briar: [[530, 0.065, 'sawtooth', 0.012, 180]],
        cloud: [[220, 0.075, 'triangle', 0.016, 570]],
        parry: [
            [1180, 0.095, 'triangle', 0.024, 1740],
            [1860, 0.065, 'sine', 0.016, 2480],
        ],
        magic: [
            [560, 0.11, 'sine', 0.019, 880],
            [1120, 0.085, 'triangle', 0.012, 1480],
        ],
        thunderForgeReady: [
            [440, 0.14, 'triangle', 0.022, 920],
            [880, 0.11, 'sine', 0.016, 1520],
        ],
        thunderForgeBurst: [
            [180, 0.18, 'sawtooth', 0.026, 62],
            [740, 0.11, 'triangle', 0.020, 220],
            [1480, 0.075, 'sine', 0.012, 540],
        ],
        thunderForgeFork: [
            [920, 0.09, 'sawtooth', 0.018, 340],
            [1640, 0.065, 'triangle', 0.014, 720],
        ],
    });

(reforgedSoundClock = Object.create(null));
});

DKBoot.add(124, "weapon-sounds", function () {
(weaponAudio183 = (function () {
        var profiles = Object.create(null), buffers = Object.create(null), bufferOrder = [],
            clocks = Object.create(null), voices = [], audioContext = null, bus = null,
            currentWeapon = null, suppressLegacy = false,
            stats = { played: 0, muted: 0, throttled: 0, nodes: 0, cacheBuilds: 0, maxVoices: 0 };
        function hash(value) {
            var h = 2166136261;
            for (var i = 0; i < value.length; i++) h = Math.imul(h ^ value.charCodeAt(i), 16777619);
            return h >>> 0;
        }
        // n = filtered noise, t = pitched resonator. Start times and decay are part of each texture.
        function n(duration, amp, filter, start, brightness) {
            return { mode: 'noise', duration: duration, amp: amp, filter: filter, start: start || 0, brightness: brightness || 0.45 };
        }
        function t(frequency, end, duration, amp, shape, start) {
            return { mode: shape || 'sine', frequency: frequency, end: end, duration: duration, amp: amp, start: start || 0 };
        }
        var textures = {
            pistol: [n(.075,.74,'high',0,.66), t(146,48,.11,.42,'triangle'), n(.02,.18,'band',.018,.28)],
            shotgun: [n(.16,.88,'low',0,.68),t(98,32,.22,.64,'triangle'),n(.065,.25,'high',.015,.7)],
            mortar: [t(102,26,.24,.86,'triangle'),n(.17,.74,'low',0,.31),n(.025,.21,'high',0,.68)],
            automatic: [n(.056,.77,'high',0,.72),t(185,56,.075,.34,'triangle'),t(2050,640,.026,.12,'square')],
            revolver: [n(.12,.75,'high',0,.76),t(118,42,.17,.62,'triangle'),t(870,510,.09,.13,'sine',.011)],
            coil: [t(390,1350,.06,.43,'triangle'),n(.032,.56,'high',.02,.8),t(170,62,.1,.42,'triangle',.033)],
            star: [n(.035,.58,'high',0,.76),t(1550,660,.067,.27,'triangle'),t(120,52,.063,.32,'triangle')],
            bow: [t(330,98,.15,.45,'triangle'),t(615,210,.12,.2,'sine'),n(.045,.33,'band',0,.18)],
            crossbow: [n(.028,.6,'high',0,.46),t(242,128,.08,.49,'triangle'),n(.095,.19,'low',.008,.14)],
            blade: [n(.14,.56,'band',0,.25),n(.04,.18,'high',.072,.7),t(840,540,.085,.16,'sine',.045)],
            blunt: [n(.11,.7,'low',0,.25),t(117,45,.13,.59,'triangle')],
            chain: [n(.09,.43,'high',0,.58),t(580,310,.1,.25,'sine',.035),t(913,870,.15,.22,'sine',.025)],
            whip: [n(.12,.3,'band',0,.2),n(.027,.92,'high',.052,.88),t(280,85,.056,.27,'triangle',.052)],
            throw: [n(.105,.59,'band',0,.2),t(530,260,.08,.18,'triangle')],
            cog: [n(.2,.28,'band',0,.24),t(880,320,.18,.24,'triangle'),t(1270,460,.16,.11,'sine')],
            paper: [n(.09,.58,'high',0,.45),n(.047,.26,'band',.047,.2)],
            fire: [n(.19,.76,'low',0,.55),n(.09,.3,'high',.027,.67),t(174,55,.16,.2,'triangle')],
            ember18: [n(.12,.52,'low',0,.48),t(390,150,.11,.22,'triangle'),n(.04,.24,'high',.025,.7)],
            frost18: [n(.12,.34,'band',0,.24),t(1180,1110,.17,.31,'sine',.024),t(1880,1710,.12,.18,'sine',.045)],
            air: [n(.16,.74,'band',0,.14),n(.06,.26,'high',0,.3)],
            water: [t(570,120,.075,.44,'sine'),t(320,770,.09,.25,'sine',.036),n(.09,.33,'band',.008,.11)],
            glass: [t(1740,1635,.17,.43,'sine'),t(2717,2580,.12,.25,'sine'),n(.032,.32,'high',0,.82)],
            lightning: [n(.07,.56,'high',0,.82),t(970,210,.13,.46,'saw'),t(1940,420,.07,.15,'sine')],
            void: [t(72,38,.29,.5,'sine'),n(.29,.37,'band',0,.09),t(227,91,.26,.22,'triangle')],
            chime: [t(590,590,.26,.4,'sine'),t(884,881,.21,.24,'sine'),t(1427,1423,.15,.16,'sine')],
            bell: [t(241,240,.48,.54,'sine'),t(657,654,.38,.24,'sine'),t(991,988,.3,.13,'sine'),n(.017,.24,'high',0,.57)],
            organ: [t(196,196,.4,.33,'triangle'),t(247,247,.37,.26,'triangle'),t(294,294,.35,.2,'triangle')],
            insect: [t(190,145,.17,.23,'buzz'),t(420,180,.09,.22,'triangle'),n(.04,.3,'band',0,.13)],
            organic: [t(218,85,.1,.5,'sine'),n(.09,.32,'low',0,.16),t(455,230,.09,.16,'triangle',.025)],
            chirp: [t(1350,2470,.07,.3,'sine'),t(1800,970,.09,.25,'sine',.07)],
            squeak: [t(615,1190,.072,.36,'sine'),t(420,230,.06,.22,'triangle',.06)],
            metal: [n(.03,.38,'high',0,.67),t(455,451,.17,.4,'sine'),t(1015,1004,.12,.24,'sine')],
            keyboard: [n(.014,.6,'high',0,.55),t(340,110,.035,.28,'triangle'),n(.012,.4,'high',.045,.5)],
            toy: [t(910,240,.16,.47,'square'),t(245,120,.11,.22,'triangle')],
            machine: [t(115,118,.16,.34,'buzz'),n(.14,.5,'band',0,.16),n(.025,.27,'high',0,.5)],
            bubble: [t(240,670,.06,.44,'sine'),t(420,145,.11,.35,'sine',.026),n(.02,.17,'band',.03,.08)],
            fuse: [n(.021,.69,'high',0,.7),t(560,140,.04,.42,'triangle'),t(930,860,.07,.19,'sine',.025)],
            rocket: [t(115,54,.13,.5,'triangle'),n(.22,.71,'band',.015,.17)],
            beetle: [n(.024,.6,'high',0,.4),t(740,330,.045,.22,'square'),t(183,135,.14,.21,'buzz',.018)],
            geometry: [t(1180,540,.07,.4,'square'),t(790,395,.1,.26,'triangle',.02),n(.02,.15,'high',0,.5)],
            ribbon: [t(360,860,.19,.4,'sine'),t(540,1290,.15,.26,'sine',.04),n(.12,.16,'band',0,.1)],
        };
        // Original, synthesized layers: transient, body, mechanical texture, and short tail.
        // These use the existing cached-buffer mixer, mute/volume controls and voice limit.
        Object.assign(textures, {
            heritagePistol:[n(.045,.77,'high',0,.72),t(168,53,.105,.53,'triangle'),t(970,760,.065,.12,'sine',.006),n(.082,.16,'low',.016,.33)],
            heritageScatter:[n(.135,.91,'low',0,.55),t(93,27,.21,.73,'triangle'),n(.028,.34,'high',0,.77),n(.145,.24,'band',.025,.19)],
            heritageCleaver:[n(.165,.57,'band',0,.20),n(.026,.29,'high',.072,.7),t(710,515,.14,.23,'sine',.052),t(1320,1110,.11,.12,'sine',.065)],
            heritageEmber:[n(.115,.53,'low',0,.43),t(245,410,.075,.26,'triangle'),t(620,330,.19,.21,'sine',.025),n(.052,.18,'high',.026,.75)]
        });
        var heritageActions={
            rustPistol:{
                reload:[n(.026,.46,'high',0,.53),t(390,180,.055,.22,'triangle'),n(.018,.32,'band',.065,.28),t(1100,920,.045,.1,'sine',.073)],
                impact:[n(.018,.52,'high',0,.72),t(290,115,.042,.25,'triangle')],
                focusReady:[t(660,665,.13,.25,'sine'),t(990,995,.1,.13,'sine',.025)],
                oathFocus:[n(.017,.32,'high',0,.6),t(960,680,.13,.29,'sine'),t(1440,1020,.1,.13,'sine',.012)],
                lastWord:[t(128,39,.15,.52,'triangle'),n(.065,.55,'high',0,.63),t(780,520,.18,.18,'sine',.016)]
            },
            scattergun:{
                reload:[n(.052,.53,'band',0,.22),t(180,82,.09,.38,'triangle'),n(.024,.39,'high',.055,.58)],
                pump:[n(.065,.52,'band',0,.19),n(.027,.53,'high',.07,.67),t(210,95,.07,.21,'triangle',.05)],
                impact:[n(.028,.46,'band',0,.31),t(170,65,.055,.27,'triangle')],
                furnaceBurst:[n(.13,.7,'low',0,.37),t(110,31,.22,.58,'triangle'),n(.05,.22,'high',.018,.7)],
                faultline:[t(78,30,.16,.35,'triangle'),n(.1,.39,'low',0,.24)]
            },
            ironCleaver:{
                impact:[n(.027,.4,'high',0,.62),t(430,370,.12,.31,'sine'),t(1080,940,.075,.12,'sine',.012)],
                stormReady:[t(523,524,.14,.24,'sine'),t(784,787,.16,.17,'sine',.04)],
                stormBurst:[n(.057,.65,'high',0,.84),t(121,36,.19,.52,'triangle'),t(890,175,.13,.25,'saw',.012)],
                stormFork:[n(.029,.48,'high',0,.84),t(1160,270,.085,.24,'saw'),t(260,70,.1,.22,'triangle')]
            },
            emberWand:{
                impact:[n(.075,.46,'low',0,.43),t(330,170,.065,.22,'triangle')],
                phoenixRelease:[n(.19,.36,'band',0,.13),t(390,780,.19,.27,'sine'),t(585,1170,.17,.15,'sine',.025)],
                phoenixIgnite:[n(.19,.65,'low',0,.38),t(135,42,.23,.38,'triangle'),t(880,587,.18,.15,'sine',.025)]
            }
        }, heritageSerial=Object.create(null);

        function profile(id, family, tune, stretch, accent) {
            var layers = textures[family] || textures.chime;
            var p = { id: id, family: family, tune: tune || 1, stretch: stretch || 1, accent: accent || 0,
                minGap: family === 'star' || family === 'automatic' ? .04 : .026, layers: layers };
            profiles[id] = p; return p;
        }
        var explicit = {
            rustPistol:['heritagePistol'],scattergun:['heritageScatter'],pocketMortar:['mortar'],starforgeMinigun:['star'],boomerangCog:['cog'],
            burstCarbine:['automatic',.91,.83],ricochetRevolver:['revolver',1.1,.86],copperBellows:['air',.74,1.2],
            chalkBlaster:['air',1.4,.7],scrapNailer:['keyboard',.62,.88],flarePistol:['fire',.79,.87],
            glassNeedler:['glass',1.24,.55],coilCarbine:['coil'],diceCannon:['blunt',.8,.95],prismRifle:['glass',.78,1.14],
            hiveLauncher:['insect',.82,1.1],teslaRifle:['lightning',.88,.7],phaseSmg:['coil',1.42,.48],
            auroraHarpoon:['ribbon',.7,.9],dragonMaw:['fire',.6,1.38],portalRepeater:['void',1.45,.56],riftRail:['coil',.65,1.85],
            oakBow:['bow'],reedCrossbow:['crossbow'],splitvineBow:['bow',.84,1.15],mothwingBow:['insect',1.35,.75],
            falconRepeater:['crossbow',1.23,.75],constellationBow:['chime',1.28,.85],cometLongbow:['bow',.63,1.5],
            phoenixFan:['fire',1.3,.64],eclipseBow:['void',1.14,.9],
            ironCleaver:['heritageCleaver',1,1],minersPick:['metal',1.24,.65],chainFlail:['chain'],moonhook:['blade',1.04,1.2],
            gearspikePike:['metal',1.38,.6],frostbrand:['frost18',.9,.8],mirrorLance:['glass',1.37,.65],echoMaul:['blunt',.6,1.8],
            bloodMoonKatana:['blade',1.38,.68],guillotineYoyo:['cog',1.3,.8],gravitySaw:['machine',.84,1.15],crowncrusher:['blunt',.7,2],
            starfury:['chime',.89,.8],rubberMallet:['squeak',.9,.9],fryingPan:['metal',.75,1.3],soupLadle:['water',.7,.75],
            officeChair:['chain',.5,1.5],trafficCone:['air',.62,1.55],
            emberWand:['heritageEmber'],dewScepter:['water'],candlefork:['fire',1.32,.62],sparkStaff:['lightning',1.12,.9],
            pollenCodex:['organic',1.2,1.3],stormGrimoire:['lightning',.67,1.65],voidLantern:['void'],graveBell:['bell'],
            rainmaker:['water',1.3,1.55],chronoCannon:['bell',.8,.7],cathedralOrgan:['organ'],oracleDeck:['paper',.8,1.3],
            astralChoir:['organ',1.5,1.3],rrharil:['void',.63,1.4],
            toyBlaster:['toy'],staplerGun:['keyboard',.8,1.3],hairDryer:['machine',1.3,.8],foamLauncher:['bubble',.9,.9],
            leafBlower:['air',.64,1.6],pizzaCutter:['cog',1.7,.55],keyboardGun:['keyboard'],wifiRouter:['lightning',1.5,.6],
            vacuumCleaner:['machine',.55,1.3],hotSauceBottle:['water',.6,.8],hecklingMouth:['toy',.55,1.45],
            blender:['machine',1.5,1.1],microwaveWand:['chime',1.15,.6],discoBall:['chime',1.7,.8],coffeeMachine:['water',.63,1.6],
            throwingKnives:['throw',1.4,.6],boneJavelin:['throw',.7,1.45],bouncyGrenade:['metal',.45,.55],thornChakram:['cog',.8,1.2],
            shadowflameKnife:['throw',.9,1.1],killerDeck:['paper',1.2,.8],vampireKnives:['throw',1.1,.8],
            waterBolt:['water',.8,1.2],crystalSerpent:['glass',.67,1.5],rainbowRod:['chime',1.34,1.4],
            razorbladeTyphoon:['air',.74,1.8],magnetSphere:['coil',.72,1.45],demonScythe:['void',.8,.8],
            skyFracture:['glass',1.1,.85],crystalVileShard:['glass',1.6,.9],beeGun:['insect',1.1,.8],
            yesterdaysCamera:['keyboard',1.4,.65],unfinishedLetter:['paper',1.15,.88],rewindSteps:['chime',.72,1.2],slimeStaff:['bubble',.6,1.7],finchStaff:['chirp'],hornetStaff:['insect'],bladeStaff:['metal',1.5,1.1],
            impStaff:['fire',.8,1.3],stardustDragonStaff:['organ',.75,1.5],snapthorn:['whip',.86,1.2],firecracker:['whip',1.24,.86],
            mistglassRepeater:['bubble',1.18,.8],cathedralBreacher:['shotgun',.82,1.23],fusewright:['fuse'],
            kestrelLauncher:['rocket'],graftspikeRifle:['beetle'],tessellator:['geometry'],stormweaveCodex:['lightning',1.25,1.4],
            sunspool:['ribbon'],
        };
        // Authored transient/body/tail layers for the Returned Legends & Borrowed Hour.
        Object.assign(textures, {
            dawn184:[n(.11,.82,'low',0,.38),t(126,34,.24,.65,'triangle'),t(740,370,.2,.23,'sine',.025),n(.05,.25,'high',.012,.74)],
            seraph184:[t(523,522,.25,.43,'sine'),t(784,782,.24,.3,'sine',.025),t(1047,1043,.21,.18,'sine',.05),n(.06,.18,'band',0,.17)],
            eye184:[t(82,65,.28,.48,'sine'),t(164,130,.27,.24,'triangle',.018),n(.18,.25,'band',0,.12),t(392,294,.19,.17,'sine',.06)],
            heaven184:[n(.075,.61,'band',0,.25),t(294,110,.15,.44,'triangle'),t(1568,1176,.22,.25,'sine',.027),t(2093,1568,.15,.14,'sine',.048)],
            garden184:[t(392,523,.22,.34,'sine'),t(587,784,.25,.23,'sine',.035),t(880,1047,.27,.2,'sine',.07),n(.11,.22,'band',0,.09)],
            chrono185:[t(587,440,.21,.36,'triangle'),t(880,1175,.24,.26,'sine',.02),t(1319,1760,.19,.16,'sine',.05),n(.05,.22,'high',0,.18)],
            crimsonLaser185:[t(330,360,.16,.34,'saw'),t(660,720,.15,.22,'sine',.015),n(.05,.18,'band',0,.24)],
            cobaltLaser185:[t(240,390,.18,.36,'triangle'),t(480,780,.16,.24,'sine',.018),n(.06,.18,'band',0,.22)]
        });
        Object.assign(textures, {
            billhook185:[n(.16,.76,'low',0,.52),n(.11,.58,'band',.015,.38),t(520,210,.15,.38,'triangle',.01),t(1360,940,.13,.28,'sine',.024),n(.045,.42,'high',.035,.84)],
            rook185:[n(.13,.94,'low',0,.64),t(134,38,.19,.74,'triangle'),n(.036,.62,'high',0,.86),t(1520,1140,.085,.22,'sine',.018)],
            voidSword20:[n(.18,.78,'low',0,.48),t(164,54,.24,.62,'triangle'),t(370,220,.20,.32,'sine',.016),n(.06,.34,'band',.02,.46)]
        });
        Object.assign(explicit, {
            dawnstarCannon:['dawn184',1,1],seraphOrrery:['seraph184',1,1],
            rrharall:['eye184',1,1],heavenfallBallista:['heaven184',1,1],moonGardenReliquary:['garden184',1,1],
            chronoPendulum:['chrono185',1,1],crimsonLaser:['crimsonLaser185',1,1],cobaltLaser:['cobaltLaser185',1,1],
            watchmansBillhook:['billhook185',1,1],
            rookCarbine:['rook185',1,1],
            voidSword:['voidSword20',1,1]
        });
        Object.assign(heritageActions, {
            dawnstarCannon:{
                sunBloom:[n(.23,.74,'low',0,.35),t(91,28,.32,.62,'triangle'),t(1047,784,.24,.23,'sine',.04),t(1568,1176,.2,.12,'sine',.07)]
            },
            seraphOrrery:{
                haloReturn:[t(1047,784,.16,.36,'sine'),t(1568,1176,.18,.22,'sine',.025),n(.055,.18,'band',0,.2)]
            },
            rrharil:{
                channelStart:[t(68,102,.26,.52,'sine'),t(204,306,.24,.24,'triangle',.015),n(.16,.28,'band',0,.14)],
                channelPulse:[t(110,78,.17,.46,'sine'),t(330,234,.15,.26,'triangle'),n(.045,.22,'high',0,.58)],
                channelFinish:[t(82,29,.38,.72,'triangle'),n(.26,.68,'low',0,.34),t(440,880,.28,.32,'sine',.025),t(660,1320,.24,.22,'sine',.05),n(.06,.38,'high',0,.82)],
                channelStop:[n(.08,.25,'band',0,.12),t(136,68,.1,.2,'sine')]
            },
            rrharall:{
                channelStart:[t(74,112,.27,.52,'sine'),t(222,336,.25,.24,'triangle',.015),n(.18,.26,'band',0,.12)],
                channelPulse:[t(104,76,.18,.46,'sine'),t(312,228,.16,.27,'triangle'),t(624,456,.13,.15,'sine',.02)],
                channelFinish:[t(76,28,.38,.74,'triangle'),n(.26,.66,'low',0,.32),t(392,784,.28,.3,'sine',.03),t(587,1174,.24,.22,'sine',.055),n(.055,.36,'high',0,.78)],
                channelStop:[n(.085,.27,'band',0,.12),t(147,73.5,.1,.21,'sine')]
            },
            heavenfallBallista:{
                skyDraw:[n(.19,.35,'band',0,.18),t(196,392,.26,.23,'triangle')],
                skyReady:[t(784,784,.15,.3,'sine'),t(1176,1176,.13,.18,'sine',.025)],
                skyStrike:[n(.055,.4,'high',0,.65),t(1568,784,.22,.4,'sine'),t(2093,1047,.19,.22,'sine',.02),t(131,65,.2,.3,'triangle',.035)]
            },
            moonGardenReliquary:{
                moonBloom:[t(523,523,.28,.35,'sine'),t(659,659,.26,.22,'sine',.025),t(784,784,.23,.18,'sine',.05),n(.12,.12,'band',0,.1)]
            },
            chronoPendulum:{
                chronoChime:[t(880,880,.26,.34,'sine'),t(1319,1319,.24,.22,'sine',.028),t(1760,1175,.22,.18,'triangle',.055),n(.07,.16,'high',0,.14)]
            },
            crimsonLaser:{
                channelStart:[t(280,520,.16,.38,'saw'),t(560,1040,.14,.22,'sine',.015),n(.06,.18,'high',0,.35)],
                channelPulse:[t(440,460,.11,.26,'saw'),t(880,920,.1,.16,'sine')],
                channelStop:[t(420,160,.11,.24,'triangle'),n(.05,.15,'band',0,.18)]
            },
            cobaltLaser:{
                channelStart:[t(220,440,.18,.38,'triangle'),t(440,880,.16,.24,'sine',.018),n(.07,.18,'band',0,.28)],
                channelPulse:[t(360,540,.13,.28,'triangle'),t(720,1080,.11,.18,'sine')],
                channelStop:[t(480,180,.12,.25,'sine'),n(.06,.16,'band',0,.16)]
            }
        });
        function getProfile(id) {
            if (profiles[id]) return profiles[id];
            var w = WEAPON_DEFS[id] || ACTIVE_DEFS[id]; if (!w) return null;
            if (w.handler === 'sisuFirearm') return { id: id, family: 'sisu', native: true };
            var entry = explicit[id];
            if (entry) return profile(id,entry[0],entry[1],entry[2],hash(id)%7);
            var family = {GUN:'pistol',ARCHER:'bow',MELEE:'blade',THROWN:'throw',MAGIC:'chime',SUMMON:'organic',WHIP:'whip'}[w.category] || 'chime';
            var h = hash(id); return profile(id,family,.88+(h%19)/70,.8+((h>>>7)%19)/45,h%7);
        }
        function bufferFor(ac, p, kind, variant) {
            var key = p.id + ':' + kind + ':' + ac.sampleRate + (heritageActions[p.id] ? ':v' + (variant || 0) : '');
            if (buffers[key]) return buffers[key];
            var layers = p.layers, tune = p.tune * (heritageActions[p.id] ? [1,.985,1.015][variant || 0] : 1), stretch = p.stretch;
            if (kind !== 'shot') {
                // Mechanical actions remain small, and enchanted releases retain their voices.
                if (heritageActions[p.id] && heritageActions[p.id][kind]) layers = heritageActions[p.id][kind];
                else if (kind === 'cylinderOpen') layers = [n(.025,.43,'high',0,.53),t(410,180,.065,.27,'triangle'),t(820,780,.06,.11,'sine',.02)];
                else if (kind === 'cylinderEject') layers = [n(.03,.27,'high',0,.68),t(1450,1210,.08,.16,'sine'),t(1930,1880,.09,.12,'sine',.023),t(910,760,.1,.13,'sine',.041)];
                else if (kind === 'cylinderSeat') layers = [n(.023,.4,'high',0,.62),t(790,510,.055,.23,'sine'),n(.012,.3,'high',.036,.73)];
                else if (kind === 'cylinderClose') layers = [n(.018,.56,'high',0,.7),t(290,120,.061,.27,'triangle')];
                else if (kind === 'hammer') layers = [n(.012,.42,'high',0,.66),t(1040,710,.025,.17,'sine')];
                else if (kind === 'magazineOut') {
                    if (/rookCarbine|flarePistol|cathedralBreacher|pocketMortar/.test(p.id))
                        layers = [n(.022,.56,'high',0,.68),t(310,140,.065,.42,'triangle'),n(.055,.38,'low',.018,.24)];
                    else if (/coilCarbine|glassNeedler|prismRifle|phaseSmg/.test(p.id))
                        layers = [n(.045,.48,'high',0,.78),t(1480,620,.075,.34,'sine'),n(.035,.32,'band',.022,.45)];
                    else if (/scrapNailer|staplerGun|fusewright/.test(p.id))
                        layers = [n(.028,.54,'high',0,.72),t(820,410,.048,.32,'triangle'),n(.024,.42,'high',.032,.66)];
                    else
                        layers = [n(.032,.52,'high',0,.62),t(280,135,.058,.36,'triangle'),n(.048,.42,'band',.014,.28)];
                }
                else if (kind === 'magazineIn') {
                    if (/rookCarbine|flarePistol|cathedralBreacher|pocketMortar/.test(p.id))
                        layers = [t(185,92,.065,.52,'triangle'),n(.028,.46,'band',0,.34),t(225,110,.058,.48,'triangle',.048),n(.022,.44,'high',.052,.62)];
                    else if (/coilCarbine|glassNeedler|prismRifle|phaseSmg/.test(p.id))
                        layers = [n(.024,.48,'high',0,.74),t(520,1040,.068,.38,'sine'),t(1560,1560,.055,.24,'sine',.028)];
                    else if (/scrapNailer|staplerGun|fusewright/.test(p.id))
                        layers = [n(.018,.52,'high',0,.75),n(.018,.48,'high',.022,.75),n(.022,.56,'high',.044,.82),t(340,180,.05,.34,'triangle',.042)];
                    else
                        layers = [n(.028,.58,'band',0,.36),t(195,88,.058,.48,'triangle'),n(.018,.52,'high',.034,.74),t(1680,1420,.032,.22,'sine',.036)];
                }
                else if (kind === 'bolt') {
                    if (/rookCarbine|flarePistol|cathedralBreacher|pocketMortar/.test(p.id))
                        layers = [t(165,68,.072,.58,'triangle'),n(.024,.62,'high',.012,.76),t(1420,1180,.042,.26,'sine',.015)];
                    else if (/coilCarbine|glassNeedler|prismRifle|phaseSmg/.test(p.id))
                        layers = [t(660,1320,.075,.36,'sine'),t(990,1980,.065,.22,'sine',.018),n(.022,.44,'high',.035,.82)];
                    else
                        layers = [n(.032,.48,'band',0,.32),t(310,145,.048,.34,'triangle'),n(.022,.64,'high',.038,.82),t(1920,1480,.038,.26,'sine',.040)];
                }
                else if (kind === 'wind') layers = p.family==='chain' ? [n(.16,.22,'band',0,.16),t(590,420,.12,.12,'sine',.025),t(970,910,.1,.1,'sine',.06)] : [n(.13,.23,'band',0,.12),t(154,273,.12,.18,'triangle')];
                else if (kind === 'sweep') layers = [n(.18,.5,'band',0,.16),t(716,500,.07,.14,'sine',.02),t(1080,950,.1,.14,'sine',.053)];
                else if (kind === 'seat') layers = [n(.02,.43,'high',0,.38),t(205,95,.05,.24,'triangle')];
                else if (kind === 'chamber') layers = [t(140,205,.13,.28,'buzz'),n(.085,.22,'low',0,.13)];
                else if (kind === 'hatch') layers = [n(.045,.38,'high',0,.47),t(264,95,.073,.31,'sine'),t(310,193,.15,.22,'buzz',.035)];
                else if (kind === 'draw') layers = [n(.1,.35,'high',0,.34),n(.027,.31,'band',.039,.15)];
                else if (kind === 'fatePierce' || kind === 'fateSun' || kind === 'Ember') layers = [t(550,1100,.11,.25,'sine'),n(.04,.22,'high',0,.59)];
                else if (kind === 'fateSlow' || kind === 'fateMoon' || kind === 'Frost') layers = [t(430,215,.16,.25,'sine'),t(645,322,.14,.13,'sine')];
                else if (kind === 'fateBurst' || kind === 'fateStar' || kind === 'Storm') layers = [t(990,660,.16,.25,'sine'),t(1320,880,.13,.15,'sine'),n(.03,.15,'high',0,.52)];
                else if (kind === 'fateVoid' || kind === 'fateThorn' || kind === 'Void') layers = [t(160,80,.19,.25,'triangle'),t(480,160,.12,.13,'sine')];

                else if (kind === 'reload') layers = [n(.025,.47,'high',0,.4),t(255,130,.06,.32,'triangle'),n(.03,.44,'high',.09,.56)];
                else if (kind === 'pump') layers = [n(.065,.56,'band',0,.21),n(.028,.49,'high',.065,.65),t(190,100,.075,.18,'triangle')];
                else if (kind === 'rainSplash') layers = [t(990,270,.07,.2,'sine'),n(.08,.28,'high',0,.31),t(460,310,.08,.11,'sine',.02)];
                else if (kind === 'bellEcho') layers = [t(784,781,.27,.25,'sine'),t(1176,1172,.22,.15,'sine',.015),t(1568,1564,.18,.1,'sine',.027)];
                else if (kind === 'crystalShatter') layers = [t(1440,1000,.12,.23,'sine'),t(2110,1650,.09,.17,'sine',.018),n(.042,.25,'high',0,.76)];
                else if (kind === 'catch') layers = [n(.025,.45,'high',0,.58),t(840,420,.11,.32,'sine'),t(420,420,.13,.12,'sine',.025)];
                else if (kind === 'rewind') layers = [n(.014,.14,'high',0,.8),t(260,1080,.11,.16,'triangle'),t(660,330,.16,.12,'sine',.04),t(1320,660,.11,.07,'sine',.1)];
                else if (kind === 'spin') layers = [t(65,185,.26,.25,'buzz'),n(.23,.2,'band',0,.16)];
                else if (kind === 'pop') layers = textures.bubble;
                else if (kind === 'explosion') layers = [n(.32,.89,'low',0,.33),t(94,26,.37,.65,'triangle'),n(.08,.23,'high',0,.7)];
                else if (kind === 'impact') {
                    var bladeImp = /blade|heritageCleaver|billhook185/.test(p.family);
                    var bluntImp = /blunt|chain/.test(p.family);
                    var whipImp = /whip/.test(p.family);
                    var hard = /pistol|shotgun|automatic|revolver|metal|coil|star|geometry|beetle/.test(p.family);
                    var wet = /water|bubble|organic/.test(p.family);
                    layers = bladeImp ? [n(.024,.68,'high',0,.78),t(520,145,.052,.36,'triangle'),n(.038,.48,'band',.004,.38)] :
                        bluntImp ? [n(.042,.78,'low',0,.24),t(138,44,.085,.54,'triangle'),n(.022,.44,'band',0,.52)] :
                        whipImp ? [n(.018,.72,'high',0,.86),t(760,210,.038,.32,'triangle')] :
                        hard ? [n(.028,.6,'high',0,.72),t(205,72,.055,.28,'triangle')] :
                        wet ? [t(470,140,.042,.44,'sine'),n(.045,.33,'low',0,.13)] :
                        /glass|chime|bell|ribbon/.test(p.family) ? [t(1390,1280,.085,.3,'sine'),n(.013,.18,'high',0,.74)] :
                        [n(.033,.47,'band',0,.27),t(129,54,.06,.24,'triangle')];
                } else layers = [n(.03,.45,'high',0,.52),t(290,115,.07,.26,'triangle')];
                stretch = kind === 'impact' ? 1 : .9; tune = Math.sqrt(tune);
            }
            var duration = .012;
            layers.forEach(function(l){ duration = Math.max(duration,(l.start+l.duration)*stretch); });
            var count = Math.ceil(Math.min(.8,duration)*ac.sampleRate), out = ac.createBuffer(1,count,ac.sampleRate), data = out.getChannelData(0);
            var seed = hash(key) || 1;
            function random(){seed ^= seed<<13;seed ^= seed>>>17;seed ^= seed<<5;return (seed>>>0)/2147483648-1;}
            var isGunFam = /pistol|shotgun|mortar|automatic|revolver|crossbow|heritagePistol|heritageScatter|rook185|dawn184|heaven184|fuse|rocket|beetle/.test(p.family);
            var isElectricFam = /lightning|coil|crimsonLaser185|cobaltLaser185/.test(p.family);
            var isMeleeFam = /blade|blunt|chain|whip|throw|heritageCleaver|billhook185|metal|cog/.test(p.family);
            layers.forEach(function(l,part) {
                var start = Math.round(l.start*stretch*ac.sampleRate), len = Math.max(1,Math.round(l.duration*stretch*ac.sampleRate)), phase = 0, low = 0, band = 0, brown = 0;
                var decay = 4.2 + (p.accent + part) % 3 * .65, brightness = Math.min(.94,Math.max(.035,l.brightness*(.93 + (p.accent%4)*.07)));
                for (var i=0;i<len && start+i<count;i++) {
                    var u=i/len, tSec=i/ac.sampleRate, envelope=Math.min(1,i/Math.max(1,ac.sampleRate*.0012))*Math.exp(-u*decay)*(1-u), value;
                    var raw=random();
                    brown = (brown + raw * 0.048) * 0.982;
                    if (l.mode === 'noise') {
                        var dynBright = isGunFam ? Math.min(0.96, brightness * (0.35 + 1.45 * Math.exp(-u * 5.5))) : brightness;
                        low += (raw-low)*dynBright; band += (low-band)*Math.max(.02,dynBright*.22);
                        value=l.filter==='low'?(low*0.75 + brown*0.95):l.filter==='band'?(low-band)*2.05:(raw-low)*.85;
                        if (isElectricFam) {
                            /* Real dielectric velvet-noise crackle spikes */
                            var spark = (Math.abs(raw) > 0.84 || Math.sin(tSec * 1680) * Math.sin(tSec * 430) > 0.42) ? 1.85 : 0.28;
                            value = Math.tanh(value * spark * 1.9);
                        } else if (isGunFam && part === 0 && tSec < 0.0038) {
                            /* Supersonic N-wave muzzle shock transient */
                            value += (1 - tSec / 0.0019) * Math.exp(-tSec * 480) * 1.35;
                        }
                    } else {
                        var frequency=l.frequency*Math.pow(l.end/l.frequency,u)*tune; phase += TAU*frequency/ac.sampleRate;
                        var sine=Math.sin(phase);
                        if (isElectricFam && (l.mode === 'saw' || l.mode === 'triangle')) {
                            /* Replace synthetic laser saw sweep with crackling plasma arc & thunder body */
                            low += (raw - low) * 0.42;
                            var arcGate = (Math.abs(raw) > 0.78 || Math.sin(phase * 0.37) > 0.55) ? 1.5 : 0.35;
                            value = Math.tanh(((raw - low) * 1.15 * arcGate + Math.sin(phase * 0.5) * 0.48 + brown * 1.35) * 1.4);
                        } else if (isGunFam && (l.mode === 'square' || l.mode === 'triangle')) {
                            /* Physical gun chamber thump & inharmonic steel mechanism partial instead of synth tone */
                            low += (raw - low) * (0.12 + 0.55 * Math.exp(-u * 7));
                            var dampEnv = Math.exp(-u * 3.2);
                            var modal = (sine * 0.68 + Math.sin(phase * 2.76) * 0.24 + Math.sin(phase * 4.18) * 0.12) * dampEnv;
                            value = modal * 0.62 + (low + brown * 1.1) * 0.58;
                        } else if (isMeleeFam) {
                            /* Forged steel inharmonic modal waveguide partials + air shear */
                            low += (raw - low) * 0.22;
                            value = sine * 0.62 + Math.sin(phase * 2.38) * 0.25 + Math.sin(phase * 3.92) * 0.13 + (low - brown) * 0.22;
                        } else {
                            /* Natural acoustic harmonic partials with warm saturation */
                            var overtone = Math.sin(phase * 2.0) * 0.22 + Math.sin(phase * 3.01) * 0.09;
                            value=l.mode==='triangle'?(Math.asin(sine)*2/Math.PI * 0.78 + overtone):l.mode==='square'?Math.tanh((sine + overtone)*2.6):
                                l.mode==='saw'?Math.tanh((sine*0.65 + overtone*1.2 + raw*0.18)*1.8):
                                l.mode==='buzz'?(sine*.62+Math.sin(phase*2.75)*.24+Math.sin(phase*5.4)*.14):
                                (sine * 0.84 + overtone * 0.65);
                        }
                    }
                    data[start+i] += value*l.amp*envelope;
                }
            });
            /* Add 2-tap subterranean stone early reflections for physical room acoustics */
            var rTap1 = Math.round(0.018 * ac.sampleRate), rTap2 = Math.round(0.041 * ac.sampleRate);
            for (var ri = count - 1; ri >= 0; ri--) {
                var rEcho = (ri >= rTap1 ? data[ri - rTap1] * 0.21 : 0) + (ri >= rTap2 ? data[ri - rTap2] * 0.10 : 0);
                data[ri] = Math.tanh((data[ri] + rEcho) * 1.12);
            }
            var peak=0;for(var i=0;i<count;i++)peak=Math.max(peak,Math.abs(data[i]));
            var level=kind==='impact'?.145:kind==='shot'?.175:kind==='explosion'?.21:.095, scale=level/Math.max(.22,peak);
            for(var i=0;i<count;i++)data[i]*=scale;
            buffers[key]=out;bufferOrder.push(key);stats.cacheBuilds++;
            if(bufferOrder.length>192)delete buffers[bufferOrder.shift()];
            return out;
        }
        function output(ac) {
            if (audioContext !== ac) {
                buffers=Object.create(null);bufferOrder=[];voices=[];clocks=Object.create(null);
                audioContext=ac;bus=ac.createGain();
                var compressor=ac.createDynamicsCompressor();compressor.threshold.value=-16;compressor.knee.value=12;
                compressor.ratio.value=4;compressor.attack.value=.004;compressor.release.value=.09;
                bus.connect(compressor);compressor.connect(ac.destination);
            }
            bus.gain.setValueAtTime(audio.volume,ac.currentTime);return bus;
        }
        function action(id, kind, weight) {
            kind=kind||'shot';var p=getProfile(id);if(!p || p.native)return false;
            if(audio.muted || audio.volume<=0){stats.muted++;return true;}
            var ac=ensureAudio();if(!ac)return true;
            try {
                var target=output(ac),now=ac.currentTime,clockNow=typeof performance!=='undefined'?performance.now()*0.001:now,key=id+':'+kind,minGap=kind==='shot'?p.minGap:kind==='impact'?.075:.045;
                if(clockNow-(clocks[key]===undefined?-10:clocks[key])<minGap){stats.throttled++;return true;}
                clocks[key]=clockNow;
                var source=ac.createBufferSource();source.buffer=bufferFor(ac,p,kind,heritageActions[id] && kind==='shot' ? ((heritageSerial[key]=(heritageSerial[key]||0)+1)-1)%3 : 0);
                if (kind === 'shot' || kind === 'impact') source.playbackRate.value = 0.95 + Math.random() * 0.10;
                if(weight && weight!==1){var gain=ac.createGain();gain.gain.value=weight;source.connect(gain);gain.connect(target);stats.nodes++;}
                else source.connect(target);
                if(voices.length>=16){var oldest=voices.shift();try{oldest.stop();}catch(err){}}
                voices.push(source);stats.maxVoices=Math.max(stats.maxVoices,voices.length);stats.nodes++;stats.played++;
                source.onended=function(){var i=voices.indexOf(source);if(i>=0)voices.splice(i,1);source.disconnect();if(gain)gain.disconnect();};
                source.start(now);return true;
            } catch(err){return true;}
        }
        var originalExecute=runtime.weapons.execute, originalSfx=sfx;
        var classicIds={rustPistol:1,scattergun:1,pocketMortar:1,starforgeMinigun:1,boomerangCog:1,ricochetRevolver:1,burstCarbine:1,chainFlail:1,reedCrossbow:1,hiveLauncher:1,oracleDeck:1};
        runtime.weapons.execute=function(p,w,c) {
            var old=currentWeapon,oldSuppress=suppressLegacy,result;
            currentWeapon=w;suppressLegacy=w&&w.handler!=='sisuFirearm';
            try {result=originalExecute.call(this,p,w,c);} finally {currentWeapon=old;suppressLegacy=oldSuppress;}
            if(w && w.handler!=='sisuFirearm' && !classicIds[w.id] && result!==false)
                action(w.id,'shot',c && c.echo ? .48 : c && c.floating ? .6 : 1);
            return result;
        };
        // Burst rounds and debug/direct attacks also use the catalog report via direct lifecycle hooks.
        function onDirectFire(w,result) {
            if(!currentWeapon && w && !classicIds[w.id] && w.handler!=='sisuFirearm' && result!==false)action(w.id,'shot',.8);
        }
        function onRrharilStep(p,step) {
            if(p.rrActive && intervalElapsed(p,'rrAudioClock183',step,20))action('rrharil','shot',.55);
        }
        function withWeapon(sourceId,fn) {
            var old=currentWeapon;currentWeapon=WEAPON_DEFS[sourceId] || old;
            try {return fn();} finally {currentWeapon=old;}
        }
        ['nf172MistBubble','nf172BreachCore','nf172FuseRivet','nf172KestrelRocket','nf172Sunspool'].forEach(function(type){
            var model=runtime.content.projectileModels[type];if(!model || !model.onExpire)return;
            var expire=model.onExpire;
            model.onExpire=function(b) {
                var old=currentWeapon;currentWeapon=WEAPON_DEFS[b.sourceId] || old;
                try {expire.call(this,b);} finally {currentWeapon=old;}
                if(type==='nf172MistBubble')action(b.sourceId,'pop',.45);
                else if(type==='nf172Sunspool')action(b.sourceId,'impact',.55);
            };
        });
        var originalExplode183=explode, blastClock183=-1000;
        window.resetBlastClock183 = function () { blastClock183 = -1000; };
        explode=function(x,y,radius,damage,friendly,color,status,chrono) {
            var result=originalExplode183(x,y,radius,damage,friendly,color,status,chrono);
            if (gameTimeMs < blastClock183) blastClock183 = -1000;
            if(radius>=50 && isWorldVisible(x,y,radius) && gameTimeMs-blastClock183>=90) {
                blastClock183=gameTimeMs;
                var id=currentWeapon&&currentWeapon.id || 'pocketMortar';
                if(!action(id,'explosion',.6))action('pocketMortar','explosion',.6);
            }
            return result;
        };
        // Existing bespoke spell cast calls are folded into their new report, rather than doubled.
        sfx=function(kind) {
            if(suppressLegacy && /^(shoot|hit|bone|bell|prism|glass|water|briar|cloud)$/.test(kind))return;
            if(kind==='explosion') {var id=currentWeapon&&currentWeapon.id || player&&player.weapon&&player.weapon.id || 'pocketMortar';if(action(id,'explosion',.7) || action('pocketMortar','explosion',.7))return;}
            return originalSfx(kind);
        };
        return {
            action:action,
            onDirectFire:onDirectFire,
            onRrharilStep:onRrharilStep,
            withWeapon:withWeapon,
            profile:function(id){var p=getProfile(id);return p?{id:p.id,family:p.family,native:!!p.native,tune:p.tune,stretch:p.stretch,layers:p.layers&&p.layers.map(function(l){return l.mode+':'+l.duration+':'+(l.filter||l.frequency);})}:null;},
            catalog:function(){return Object.keys(WEAPON_DEFS).map(function(id){return weaponAudio183.profile(id);});},
            stats:function(){return Object.assign({},stats,{voices:voices.length,cached:bufferOrder.length,muted:audio.muted,volume:audio.volume});},
            setSound:function(muted,volume){setSoundMuted(muted,true);setSoundVolume(volume,true);},
            render:function(id,kind,variant){var p=getProfile(id),ac=ensureAudio(true);if(!p||p.native||!ac)return null;var b=bufferFor(ac,p,kind||'shot',variant||0),d=b.getChannelData(0),energy=0,peak=0,checksum=0;for(var i=0;i<d.length;i++){energy+=d[i]*d[i];peak=Math.max(peak,Math.abs(d[i]));if(i%37===0)checksum+=d[i];}return {samples:d.length,duration:b.duration,energy:energy,peak:peak,checksum:checksum};},
        };
    })());

/* weapon-audio-api */
runtime.weaponAudio = weaponAudio183;

window.DK_DEBUG.weaponAudio = weaponAudio183;
});

/* --- src/audio/ui-sounds.js --- */
/* Soft UI cues share the existing mute/volume controls and native audio unlock. */
'use strict';
DKBoot.add(153,'interface-sounds-182',function(){
    Object.assign(REFORGED_SFX,{
        uiHover182:[[560,.035,'sine',.004,660]],
        uiClick182:[[480,.065,'sine',.008,720],[240,.04,'triangle',.003,360]],
        uiBack182:[[520,.085,'sine',.007,300]],
        uiOpen182:[[380,.10,'sine',.006,650]],
        uiUpgrade182:[[440,.18,'sine',.009,880],[660,.24,'triangle',.004,1320]]
    });
    var counts={hover:0,click:0,back:0,open:0,upgrade:0},last=Object.create(null);
    runtime.uiAudio={play:function(kind){
        if(!Object.prototype.hasOwnProperty.call(counts,kind)||audio.muted||audio.volume<=0)return false;
        var now=performance.now();if(now-(last[kind]||-1000)<(kind==='hover'?90:45))return false;
        last[kind]=now;counts[kind]++;sfx('ui'+kind.charAt(0).toUpperCase()+kind.slice(1)+'182');return true;
    },counts:counts};
});
