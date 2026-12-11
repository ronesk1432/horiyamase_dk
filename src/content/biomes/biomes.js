/* All biomes, living chambers, and shifting depths */

/* === src/content/biomes/biomes.js === */
/* content/biomes/biomes.js — data, mechanics, and static art belong to this content family. */
'use strict';

DKContentData.define("biomes", {
  "ember": {
    "accent": "#ff8842",
    "edge": "#8a593d",
    "enemy": "bomber",
    "enemy2": "cinderling",
    "floor": "#231d1e",
    "grid": "#453229",
    "hazard": "ember",
    "mechanic": "Shoot ember casks to chain fiery room-clearing blasts; ash fumaroles scorch foes caught in the crater.",
    "name": "ASH HALLS",
    "prop": "emberCask",
    "resonance": "ASHFIRE"
  },
  "crucible": {
    "accent": "#e8b95a",
    "edge": "#b88a50",
    "enemy": "slagKnight",
    "enemy2": "bomber",
    "floor": "#2b1f1c",
    "grid": "#5c3f34",
    "hazard": "crucible",
    "mechanic": "Dash through surging molten conduits for Solar Temper (+28% atk spd & burn hits). Shatter Sun-Anvils to trigger friendly surges.",
    "name": "SOLAR CRUCIBLE",
    "prop": "forgeAnvil",
    "resonance": "ASHFIRE"
  },
  "catacomb": {
    "accent": "#ffb35c",
    "edge": "#7d594e",
    "enemy": "boneArcher",
    "enemy2": "cinderling",
    "floor": "#161014",
    "grid": "#302428",
    "hazard": "catacomb",
    "mechanic": "Shoot or dash past Iron Braziers to kindle sanctuary light — pushing back umbral fog, exposing foes (+20% dmg), and slowing enemy shots.",
    "name": "TORCHLIT CATACOMB",
    "prop": "ironBrazier",
    "resonance": "ASHFIRE"
  },
  "frost": {
    "accent": "#ffb85c",
    "edge": "#7c9ab8",
    "enemy": "snowball",
    "enemy2": "fireward",
    "floor": "#152233",
    "grid": "#263a52",
    "hazard": "frost",
    "mechanic": "Shoot or dash past Hearth Braziers for Hearth Warmth (frost immunity & thermal steam bursts against chilled foes). Snowbanks slow pursuits.",
    "name": "PINEHEARTH HOMESTEAD",
    "prop": "hearthBrazier",
    "resonance": "WHITEOUT"
  },
  "glacier": {
    "accent": "#8ef5dc",
    "edge": "#7ad9f5",
    "enemy": "frostshaper",
    "enemy2": "iceBomber",
    "floor": "#0f2536",
    "grid": "#214c69",
    "hazard": "glacier",
    "mechanic": "Skate across Thin-Ice Rinks for +26% Glacier Glide. Shatter Cryo-Prisms or crack rinks into Freezing Geysers to launch piercing Icicle Novas.",
    "name": "AURORA GLACIER VAULT",
    "prop": "cryoPrism",
    "resonance": "WHITEOUT"
  },
  "thorn": {
    "accent": "#7bf097",
    "edge": "#62a372",
    "enemy": "briar",
    "enemy2": "rootweaver",
    "floor": "#183022",
    "grid": "#2c5437",
    "hazard": "thorn",
    "mechanic": "Burst heart-pods to root monsters and restore the knight.",
    "name": "VERDANT ROOTS",
    "prop": "heartPod",
    "resonance": "WILDBLOOM"
  },
  "tide": {
    "accent": "#52e3f2",
    "edge": "#4ea1b3",
    "enemy": "tidecaller",
    "enemy2": "drownedDrummer",
    "floor": "#142e38",
    "grid": "#225363",
    "hazard": "tide",
    "mechanic": "Ring tide bells to turn bullets back. Watch the drummer’s tidal pulse.",
    "name": "SUNKEN CLOISTER",
    "prop": "tideBell",
    "resonance": "UNDERTOW"
  },
  "void": {
    "accent": "#c792ea",
    "edge": "#9a80ba",
    "enemy": "voidlude",
    "enemy2": "voidMaw",
    "floor": "#20192b",
    "grid": "#47385c",
    "hazard": "void",
    "mechanic": "Dash through Distortion Lenses for Phase Slingshot (+35% spd & +22% crit). Shatter Bismuth Cores & Rift Crystals to swallow shots and fire void shards.",
    "name": "VOID FOUNDRY",
    "prop": "gravityCore",
    "resonance": "NULL TIDE"
  },
  "gear": {
    "accent": "#ffdc7d",
    "edge": "#ab9349",
    "enemy": "chronomancer",
    "enemy2": "gearCourier",
    "floor": "#282318",
    "grid": "#524a31",
    "hazard": "gear",
    "mechanic": "Break hourglasses to rewind shots; gear couriers leave spinning mines.",
    "name": "CLOCKWORK CATACOMB",
    "prop": "hourglassEngine",
    "resonance": "SECOND HAND"
  },
  "spore": {
    "accent": "#7ae8ff",
    "edge": "#5586cf",
    "enemy": "sporeHost",
    "enemy2": "rootweaver",
    "expansion": "1.7.1",
    "floor": "#122244",
    "grid": "#26477a",
    "hazard": "spore",
    "inspiration": "Glowing Mushroom biome",
    "mechanic": "Burst blue mushroom lanterns: nearby toxic pools blossom into seven-second mana and healing sanctuaries. Lure the Spore Hosts into their own bloom.",
    "name": "MYCELIUM GROTTO",
    "prop": "sporeLantern",
    "resonance": "MYCELIUM",
    "source": "https://terraria.wiki.gg/wiki/Glowing_Mushroom_biome"
  },
  "mirror": {
    "accent": "#ffb5f6",
    "edge": "#b5a4de",
    "enemy": "prism",
    "enemy2": "glassDuelist",
    "expansion": "1.7.1",
    "floor": "#241c3d",
    "grid": "#453d73",
    "hazard": "mirror",
    "inspiration": "Underground Hallow",
    "mechanic": "Shoot through crystal lenses to refract a shot into two hunting shards. Shatter obelisks to turn nearby lenses friendly and reflect hostile shots for seven seconds.",
    "name": "PRISMATIC SANCTUM",
    "prop": "mirrorObelisk",
    "resonance": "PRISMATIC",
    "source": "https://terraria.wiki.gg/wiki/Underground_Hallow"
  },
  "skycoil": {
    "accent": "#83f5ff",
    "edge": "#5b7898",
    "enemy": "arcSkimmer",
    "enemy2": "coilSentinel",
    "expansion": "1.7.2",
    "floor": "#0a1424",
    "grid": "#233a54",
    "hazard": "skycoil",
    "inspiration": "Martian Conduit Plating; reactive arena scenery",
    "mechanic": "Charge copper conductors with four hits. Their lightning hunts enemies; nearby hostile shots also feed the charge. Watch each pylon refill.",
    "name": "THUNDERHEAD CAUSEWAY",
    "prop": "stormConductor",
    "resonance": "OVERCHARGE",
    "source": "https://terraria.wiki.gg/wiki/Martian_Conduit_Plating"
  },
  "sundrift": {
    "accent": "#ffd39c",
    "edge": "#b47d4f",
    "enemy": "duneStalker",
    "enemy2": "mirageArcher",
    "expansion": "1.7.2",
    "floor": "#241a25",
    "grid": "#674632",
    "hazard": "sundrift",
    "inspiration": "Terraria Sandstorm; spatial escape routes",
    "mechanic": "Dash through a glowing arch to blink to its twin. The drifting sand is harmless; use the paired arches to escape or reposition.",
    "name": "SUNDRIFT VAULT",
    "prop": "sandGate",
    "resonance": "SECOND HAND",
    "source": "https://terraria.wiki.gg/wiki/Sandstorm"
  },
  "moontide": {
    "accent": "#a6f4ea",
    "edge": "#438ca0",
    "enemy": "tideSkater",
    "enemy2": "pearlSentry",
    "expansion": "1.7.2",
    "floor": "#081c30",
    "grid": "#184b64",
    "hazard": "moontide",
    "inspiration": "Terraria Ocean and pearlescent Shimmer",
    "mechanic": "Luminous tide fronts wash hostile shots away. Shelter in the pearl buoys or dash the crest; sheltered water slowly restores mana.",
    "name": "MOONTIDE RESERVOIR",
    "prop": "tideBuoy",
    "resonance": "UNDERTOW",
    "source": "https://terraria.wiki.gg/wiki/Shimmer"
  },
  "emberglass": {
    "accent": "#ffba83",
    "edge": "#8a4965",
    "enemy": "glassMoth",
    "enemy2": "theBubble",
    "expansion": "1.7.2",
    "floor": "#180e1b",
    "grid": "#48233a",
    "hazard": "emberglass",
    "inspiration": "Terraria glowing crystals; Hades regenerating scenery; Dead Cells reactive props",
    "mechanic": "Hit glass blossoms three times to burst them into warm shelters. Petals absorb hostile shots, then scatter burning shards. The buds grow back.",
    "name": "EMBERGLASS ORCHARD",
    "prop": "glassBloom",
    "resonance": "ASHFIRE",
    "source": "https://deadcells.wiki.gg/wiki/Derelict_Distillery"
  }
});

DKContentData.define("biomeArt", {
  "ember": {
    "motif": "crack",
    "seam": "#574847",
    "structure": "ash-draped kiln",
    "tileA": "#2f2728",
    "tileB": "#231d1e",
    "trim": "#e08955",
    "wall": "#3b3132",
    "wallTop": "#6e5c58"
  },
  "crucible": {
    "motif": "lava",
    "seam": "#8a6747",
    "structure": "royal forge block",
    "tileA": "#3e2c27",
    "tileB": "#342521",
    "trim": "#d4a35d",
    "wall": "#573a2b",
    "wallTop": "#ba8d54"
  },
  "catacomb": {
    "motif": "bone",
    "seam": "#523b38",
    "structure": "crypt iron firebox",
    "tileA": "#2a2024",
    "tileB": "#20171b",
    "trim": "#e5924c",
    "wall": "#3d2c2e",
    "wallTop": "#6e4e44"
  },
  "emberglass": {
    "motif": "facet",
    "seam": "#703650",
    "structure": "obsidian glass orchards",
    "tileA": "#271326",
    "tileB": "#3c1b2f",
    "trim": "#ffba83",
    "wall": "#4b263c",
    "wallTop": "#975064"
  },
  "frost": {
    "motif": "ice",
    "seam": "#527394",
    "structure": "snow-capped homestead fence",
    "tileA": "#1b2b3e",
    "tileB": "#213349",
    "trim": "#bcdbf2",
    "wall": "#3b281d",
    "wallTop": "#5e402d"
  },
  "glacier": {
    "motif": "ice",
    "seam": "#58a8c9",
    "structure": "aurora glacier spires",
    "tileA": "#143044",
    "tileB": "#183a50",
    "trim": "#b5f2ff",
    "wall": "#18384e",
    "wallTop": "#2b6785"
  },
  "gear": {
    "motif": "gear",
    "seam": "#6a5f36",
    "structure": "clockwork walls",
    "tileA": "#302b1d",
    "tileB": "#393222",
    "trim": "#f2d279",
    "wall": "#463e29",
    "wallTop": "#8e7b45"
  },
  "glyph": {
    "motif": "rune",
    "seam": "#655127",
    "structure": "archive stacks",
    "tileA": "#2d2414",
    "tileB": "#352a17",
    "trim": "#ffe08a",
    "wall": "#40351f",
    "wallTop": "#8c7641"
  },
  "magma": {
    "motif": "lava",
    "seam": "#733526",
    "structure": "forge blocks",
    "tileA": "#321711",
    "tileB": "#3a1b13",
    "trim": "#ff9a52",
    "wall": "#47221a",
    "wallTop": "#a14b32"
  },
  "mirror": {
    "motif": "facet",
    "seam": "#695887",
    "structure": "pearlstone crystal gardens",
    "tileA": "#241c3c",
    "tileB": "#332751",
    "trim": "#e8b9ff",
    "wall": "#352b4d",
    "wallTop": "#9e8ac1"
  },
  "moon": {
    "motif": "bone",
    "seam": "#444d76",
    "structure": "ossuary pillars",
    "tileA": "#1d223b",
    "tileB": "#222845",
    "trim": "#e7ebff",
    "wall": "#2b3150",
    "wallTop": "#7079a4"
  },
  "moontide": {
    "motif": "wave",
    "seam": "#2a697d",
    "structure": "moonlit reservoir terraces",
    "tileA": "#0b2b43",
    "tileB": "#133e54",
    "trim": "#b7fff2",
    "wall": "#174b5d",
    "wallTop": "#4f91a0"
  },
  "skycoil": {
    "motif": "circuit",
    "seam": "#527087",
    "structure": "copper sky bridges",
    "tileA": "#101e32",
    "tileB": "#183148",
    "trim": "#83f5ff",
    "wall": "#26374b",
    "wallTop": "#607b8f"
  },
  "spore": {
    "motif": "spore",
    "seam": "#31547c",
    "structure": "bioluminescent mushroom caverns",
    "tileA": "#0a1630",
    "tileB": "#10234a",
    "trim": "#71e9ff",
    "wall": "#162842",
    "wallTop": "#486da0"
  },
  "storm": {
    "motif": "circuit",
    "seam": "#493b63",
    "structure": "arc pillars",
    "tileA": "#211c31",
    "tileB": "#28203a",
    "trim": "#bf92ff",
    "wall": "#302542",
    "wallTop": "#745d95"
  },
  "sundrift": {
    "motif": "rune",
    "seam": "#987353",
    "structure": "sandstone arches",
    "tileA": "#352535",
    "tileB": "#604332",
    "trim": "#ffd39c",
    "wall": "#5e4539",
    "wallTop": "#b88557"
  },
  "thorn": {
    "motif": "leaf",
    "seam": "#35533b",
    "structure": "root ruins",
    "tileA": "#18271b",
    "tileB": "#1d3020",
    "trim": "#85bf78",
    "wall": "#243c29",
    "wallTop": "#5e7c54"
  },
  "tide": {
    "motif": "wave",
    "seam": "#316170",
    "structure": "flooded columns",
    "tileA": "#12303a",
    "tileB": "#163946",
    "trim": "#9fe9ee",
    "wall": "#1c4651",
    "wallTop": "#5f8790"
  },
  "void": {
    "motif": "rift",
    "seam": "#8c74ab",
    "structure": "nebula ruin monoliths",
    "tileA": "#31283f",
    "tileB": "#282034",
    "trim": "#d4a6ff",
    "wall": "#3b2f4c",
    "wallTop": "#7a6399"
  }
});

function BiomeProp(x, y, kind) {
        this.id = nextEntityId++;
        this.x = x;
        this.y = y;
        this.kind = kind;
        this.radius =
            kind === 'gravityCore'
                ? 25
                : kind === 'mirrorObelisk' || kind === 'hourglassEngine' || kind === 'ironBrazier' || kind === 'hearthBrazier' || kind === 'cryoPrism'
                  ? 23
                  : kind === 'forgeAnvil'
                    ? 26
                    : kind === 'riftCrystal'
                      ? 22
                      : 21;
        this.hits = 0;
        this.requiredHits = kind === 'arcCapacitor' ? 3 : kind === 'forgeAnvil' ? 2 : 1;
        this.dead = false;
        this.litTimer = 0;
        this.pulse = rand(0, TAU);
        this.color = PROP_COLORS[kind] || '#fff';
    }

function advanceDungeonMemory(kind) {
        if (!player || !DUNGEON_MEMORY_DEFS[kind]) return false;
        player.memoryProgress[kind] = (player.memoryProgress[kind] || 0) + 1;
        if (player.memoryProgress[kind] < 2) return false;
        player.memoryProgress[kind] = 2;
        if (player.memories[kind]) return false;
        player.memories[kind] = true;
        if (!player.primeMemory) player.primeMemory = kind;
        return true;
    }

function gainBiomeResonance() {
        if (!player || !currentBiome) return;
        if (player.resonanceTimer > 0) {
            player.resonanceTimer = Math.min(600, player.resonanceTimer + 45);
            return;
        }
        player.resonance += player.passives.biomeScholar ? 2 : 1;
        player.resonance = Math.min(3, player.resonance);
        addFloat('RESONANCE ' + player.resonance + '/3', player.x, player.y - 50, currentBiome.accent);
        if (player.resonance >= 3) {
            player.resonance = 0;
            player.resonanceKind = currentBiome.resonance;
            player.resonanceTimer = 480;
            player.mana = Math.min(player.maxMana, player.mana + 15);
            player.armor = Math.min(player.maxArmor, player.armor + 1);
            addRing(player.x, player.y, currentBiome.accent, 230, 8);
            var learned = advanceDungeonMemory(currentBiome.resonance);
            showToast(
                learned
                    ? 'DUNGEON MEMORY LEARNED · ' + DUNGEON_MEMORY_DEFS[currentBiome.resonance].name
                    : currentBiome.resonance + ' RESONANCE!',
                currentBiome.accent,
            );
            sfx('skill');
        }
        hudRefreshMs = Math.max(hudRefreshMs, 120);
    }

function triggerBiomeProp(prop, playerTriggered) {
        if (prop && prop.exp172) return triggerNewBiomeProp172(prop, playerTriggered);
        if (!prop || prop.dead) return;
        var special = prop.kind === 'sporeLantern' || prop.kind === 'mirrorObelisk';
        prop.dead = true;
        if (networkRole === 'host') netWorldRevision++;
        var x = prop.x,
            y = prop.y,
            c = prop.color;
        if (playerTriggered !== false) gainBiomeResonance();
        addParticles(x, y, c, 18, 5);
        addRing(x, y, c, 90, 5);
        screenShake = Math.max(screenShake, 5);
        if (playerTriggered !== false && player.primeMemory === 'WILDBLOOM')
            player.hp = Math.min(player.maxHp, player.hp + 0.15);
        if (networkRole === 'guest') {
            if (prop.kind === 'emberCask') sfxAt('caskBlast19', x, y, 560, 125);
            else if (prop.kind === 'iceCrate' || prop.kind === 'cryoPrism') sfxAt('cryoPrismShatter20', x, y, 540, 120);
            else if (prop.kind === 'gravityCore' || prop.kind === 'riftCrystal') sfxAt('voidCoreRupture20', x, y, 540, 120);
            if (prop.kind === 'cryoPrism' && player) player.mana = Math.min(player.maxMana, player.mana + 10);
            else if (prop.kind === 'riftCrystal' && player) player.mana = Math.min(player.maxMana, player.mana + 12);
            else if (prop.kind === 'runeLectern' && player) player.mana = Math.min(player.maxMana, player.mana + 35);
            else if (prop.kind === 'heartPod' && player) {
                player.hp = Math.min(player.maxHp, player.hp + 1);
                player.armor = Math.min(player.maxArmor, player.armor + 1);
            }
            return;
        }
        if (prop.kind === 'emberCask') {
            sfxAt('caskBlast19', x, y, 560, 125);
            explode(x, y, 135, 12, true, c, 'burn', false);
            spawnField(x, y, 78, 'fire', 190);
            biomeProps.forEach(function (other) {
                if (!other.dead && other.kind === 'emberCask' && Math.hypot(other.x - x, other.y - y) < 185)
                    triggerBiomeProp(other, playerTriggered);
            });
        } else if (prop.kind === 'iceCrate') {
            sfxAt('cryoPrismShatter20', x, y, 480, 110);
            explode(x, y, 82, 5, true, c, 'freeze', false);
            spawnField(x, y, 155, 'frostZone', 330);
        } else if (prop.kind === 'cryoPrism') {
            /* AURORA GLACIER VAULT: Resonant Cryo-Prism refracts into a 6-way Piercing Icicle Nova! */
            sfxAt('cryoPrismShatter20', x, y, 560, 125);
            var prismDmg = Math.max(8, 10 * (player && player.damageMultiplier ? player.damageMultiplier() : 1));
            var baseAng = player ? Math.atan2(y - player.y, x - player.x) : rand(0, TAU);
            for (var ci = 0; ci < 6; ci++) {
                var ca = baseAng + (ci * TAU) / 6;
                bullets.push(new Bullet({
                    x: x + Math.cos(ca) * 14,
                    y: y + Math.sin(ca) * 14,
                    angle: ca,
                    speed: 13.4,
                    life: 62,
                    damage: prismDmg,
                    friendly: true,
                    sourceId: 'cryoPrismShard20',
                    color: '#a8f9ff',
                    radius: 6,
                    pierce: 2,
                    status: 'freeze',
                    knockback: 2.0
                }));
            }
            enemies.forEach(function (e) {
                if (!e.dead && Math.hypot(e.x - x, e.y - y) < 185) {
                    damageEnemy(e, prismDmg * 0.75, { direct: false, stun: 34, status: 'freeze' });
                }
            });
            if (player) player.mana = Math.min(player.maxMana, player.mana + 10);
            addRing(x, y, '#8ef5dc', 195, 5);
            addFloat('PRISM REFRACT! · 6 ICICLES', x, y - 34, '#a8f9ff');
        } else if (prop.kind === 'arcCapacitor') {
            var first = closestEnemy(x, y, 720);
            if (first) chainLightning(prop, first, 9 * player.damageMultiplier(), 6, c, true);
            bullets.forEach(function (b) {
                if (!b.friendly && Math.hypot(b.x - x, b.y - y) < 190) b.dead = true;
            });
            addRing(x, y, '#fff', 220, 3);
        } else if (prop.kind === 'gravityCore') {
            sfxAt('voidCoreRupture20', x, y, 560, 125);
            spawnField(x, y, 155, 'singularity', 260, { fieldColor20: '#b98ae6' });
            var swallowed = 0;
            bullets.forEach(function (b) {
                if (!b.friendly && !b.dead && Math.hypot(b.x - x, b.y - y) < 275) {
                    b.dead = true;
                    swallowed++;
                }
            });
            addDarkBloom(x, y, 95);
            var shardCount = Math.min(9, Math.max(4, 3 + swallowed));
            var baseAim = 0;
            var nearFoe = closestEnemy(x, y, 640);
            if (nearFoe) baseAim = Math.atan2(nearFoe.y - y, nearFoe.x - x);
            for (var gs = 0; gs < shardCount; gs++) {
                var sa = nearFoe
                    ? baseAim + ((gs - (shardCount - 1) * 0.5) * 0.24)
                    : (gs * TAU) / shardCount;
                bullets.push(
                    new Bullet({
                        x: x + Math.cos(sa) * 12,
                        y: y + Math.sin(sa) * 12,
                        angle: sa,
                        speed: 12.2,
                        damage: (6.5 + Math.min(5, swallowed * 0.6)) * (player ? player.damageMultiplier() : 1),
                        friendly: true,
                        color: '#d8b4fe',
                        radius: 6,
                        life: 96,
                        pierce: 2,
                        homing: 0.045,
                        type: 'shard',
                        sourceId: 'gravityCoreShard20',
                    }),
                );
            }
            addFloat('BISMUTH CORE RUPTURED!', x, y - 34, '#d8b4fe');
        } else if (prop.kind === 'riftCrystal') {
            sfxAt('voidCoreRupture20', x, y, 540, 120);
            var slowed = 0;
            for (var rbi = 0; rbi < bullets.length; rbi++) {
                var rb = bullets[rbi];
                if (!rb || rb.dead || rb.friendly) continue;
                if (Math.hypot(rb.x - x, rb.y - y) < 360 && !rb._riftSlowed20) {
                    rb._riftSlowed20 = true;
                    rb.vx *= 0.56;
                    rb.vy *= 0.56;
                    if (rb.speed) rb.speed *= 0.56;
                    rb.color = '#e9d5ff';
                    slowed++;
                }
            }
            for (var rei = 0; rei < enemies.length; rei++) {
                var re = enemies[rei];
                if (!re || re.dead) continue;
                if (Math.hypot(re.x - x, re.y - y) < 195) {
                    damageEnemy(re, 9 * (player ? player.damageMultiplier() : 1), { direct: false, stun: 38, status: 'rift' });
                }
            }
            if (player) player.mana = Math.min(player.maxMana, player.mana + 12);
            addRing(x, y, '#e0aaff', 235, 5);
            pushEffect({ type: 'voidRiftBloom20', x: x, y: y, radius: 130, color: '#e0aaff', life: 1 });
            addFloat(slowed > 0 ? 'NULL OVERDRIVE · SHOTS SLOWED!' : 'NULL OVERDRIVE · +12 MANA', x, y - 36, '#e0aaff');
        } else if (prop.kind === 'heartPod') {
            enemies.forEach(function (e) {
                if (!e.dead && Math.hypot(e.x - x, e.y - y) < 185) {
                    damageEnemy(e, 7, { direct: false, stun: 95, status: 'freeze' });
                }
            });
            player.hp = Math.min(player.maxHp, player.hp + 1);
            player.armor = Math.min(player.maxArmor, player.armor + 1);
            spawnField(x, y, 145, 'rootBloom', 230);
            addFloat('+LIFE', player.x, player.y - 38, c);
        } else if (prop.kind === 'tideBell') {
            enemies.forEach(function (e) {
                var d = Math.hypot(e.x - x, e.y - y) || 1;
                if (!e.dead && d < 330) {
                    e.x += ((e.x - x) / d) * 95;
                    e.y += ((e.y - y) / d) * 95;
                    e.stun = Math.max(e.stun, 25);
                }
            });
            bullets.forEach(function (b) {
                var d = Math.hypot(b.x - x, b.y - y);
                if (!b.friendly && d < 330) {
                    b.friendly = true;
                    b.damage = Math.max(2, b.damage * 1.8);
                    b.vx *= -1.25;
                    b.vy *= -1.25;
                    b.color = c;
                }
            });
            addRing(x, y, '#d9fbff', 340, 7);
        } else if (prop.kind === 'runeLectern') {
            player.mana = Math.min(player.maxMana, player.mana + 35);
            coins += 2;
            enemies.forEach(function (e) {
                if (!e.dead && Math.hypot(e.x - x, e.y - y) < 240) e.rift = Math.max(e.rift, 240);
            });
            addFloat('+35 MANA · +2 COINS', x, y - 35, c);
        } else if (prop.kind === 'mirrorObelisk') {
            for (var ms = 0; ms < 10; ms++) {
                var ma = (ms * TAU) / 10;
                bullets.push(
                    new Bullet({
                        x: x,
                        y: y,
                        angle: ma,
                        speed: 11,
                        damage: 5 * player.damageMultiplier(),
                        friendly: true,
                        color: c,
                        radius: 5,
                        life: 100,
                        pierce: 1,
                        bounce: 1,
                        homing: 0.075,
                        type: 'shard',
                        sourceId: 'mirrorObelisk',
                    }),
                );
            }
            addRing(x, y, '#fff', 180, 3);
        } else if (prop.kind === 'forgeAnvil') {
            sfxAt('anvilStrike19', x, y, 540, 125);
            for (var fa = 0; fa < 14; fa++) {
                var fan = (fa * TAU) / 14;
                bullets.push(
                    new Bullet({
                        x: x,
                        y: y,
                        angle: fan,
                        speed: 13,
                        damage: 8 * player.damageMultiplier(),
                        friendly: true,
                        color: '#ffd166',
                        radius: 6,
                        life: 120,
                        pierce: 2,
                        status: 'burn',
                        type: 'emberTooth',
                        sourceId: 'forgeAnvil',
                    }),
                );
            }
            spawnField(x, y, 105, 'fire', 210);
            addRing(x, y, '#fff0c2', 245, 7);
            pickups.push(new Pickup(x - 14, y + 6, 'coin', 2));
            pickups.push(new Pickup(x + 14, y - 6, 'coin', 2));
            if (typeof triggerNearestConduitSurge19 === 'function') triggerNearestConduitSurge19(x, y, true);
            addFloat('SUN-ANVIL SHATTERED!', x, y - 38, '#ffd166');
        } else if (prop.kind === 'hourglassEngine') {
            worldSlowTimer = Math.max(worldSlowTimer, 210);
            for (var hb = 0; hb < bullets.length; hb++) {
                var rewind = bullets[hb];
                if (!rewind.friendly && !rewind.dead) {
                    rewind.friendly = true;
                    rewind.damage = Math.max(4, rewind.damage * 2);
                    rewind.vx *= -1.2;
                    rewind.vy *= -1.2;
                    rewind.color = c;
                    rewind.chrono = true;
                }
            }
            enemies.forEach(function (e) {
                if (!e.dead) e.stun = Math.max(e.stun, 32);
            });
            addRing(x, y, '#fff1b2', 420, 8);
            showToast('SECOND HAND REWINDS THE ROOM', c);
        } else if (prop.kind === 'lunarIdol') {
            for (var lb = 0; lb < 12; lb++) {
                var lba = (lb * TAU) / 12;
                bullets.push(
                    new Bullet({
                        x: x,
                        y: y,
                        angle: lba,
                        speed: 14,
                        damage: 6.5 * player.damageMultiplier(),
                        friendly: true,
                        color: c,
                        radius: 7,
                        life: 130,
                        pierce: 2,
                        homing: 0.095,
                        moonSplit: true,
                        type: 'moonBlade',
                        sourceId: 'lunarIdol',
                    }),
                );
            }
            addRing(x, y, '#fff', 260, 5);
        } else if (prop.kind === 'sporeLantern') {
            spawnField(x, y, 185, 'poisonBloom', 300);
            var firstPoison = closestEnemy(x, y, 720);
            if (firstPoison) chainLightning(prop, firstPoison, 7 * player.damageMultiplier(), 7, c, false);
            enemies.forEach(function (e) {
                if (!e.dead && Math.hypot(e.x - x, e.y - y) < 250) applyStatus(e, 'poison');
            });
            addRing(x, y, '#eaffb6', 270, 7);
        }
        if (!special) return;
        var kind = prop.kind === 'sporeLantern' ? 'spore' : 'mirror',
            charged = 0;
        for (var i = 0; i < hazards.length; i++) {
            var field = hazards[i];
            if (!field.dead && field.kind === kind && withinRadius(field.x, field.y, prop.x, prop.y, 410)) {
                expansionChargeField(field, 420);
                charged++;
            }
        }
        if (!charged) {
            var sanctuary = new Hazard(prop.x, prop.y, kind);
            expansionChargeField(sanctuary, 420);
            hazards.push(sanctuary);
        }
        if (kind === 'mirror') {
            for (var j = 0; j < bullets.length; j++) {
                var b = bullets[j];
                if (!b.dead && !b.friendly && withinRadius(b.x, b.y, prop.x, prop.y, 255)) {
                    b.friendly = true;
                    b.vx *= -1;
                    b.vy *= -1;
                    b.damage = Math.max(3, b.damage * 1.5);
                    b.color = '#ffc8fa';
                    b.sourceId = 'crystalReflection';
                }
            }
        }
        addFloat(
            kind === 'spore' ? 'MUSHROOM SANCTUARY' : 'LENSES AWAKENED',
            prop.x,
            prop.y - 48,
            kind === 'spore' ? '#a1fff0' : '#ffcefa',
        );
    }

function hitBiomeProp(prop, source) {
        if (prop && prop.exp172) return hitNewBiomeProp172(prop, source);
        if (!prop || prop.dead) return false;
        if (networkRole === 'guest' && prop.id !== undefined && typeof emitGuestPropHit === 'function') {
            emitGuestPropHit(prop.id);
        }
        if (prop.kind === 'ironBrazier') {
            if (typeof kindleIronBrazier20 === 'function') kindleIronBrazier20(prop, true);
            return true;
        }
        if (prop.kind === 'hearthBrazier') {
            if (typeof kindleHearthBrazier20 === 'function') kindleHearthBrazier20(prop, true);
            return true;
        }
        prop.hits++;
        if (prop.kind === 'forgeAnvil' && prop.hits < prop.requiredHits) {
            sfxAt('anvilStrike19', prop.x, prop.y, 520, 115);
            addRing(prop.x, prop.y, '#ffd166', 54, 3);
        }
        addFloat(
            prop.kind === 'arcCapacitor'
                ? 'CHARGE ' + prop.hits + '/3'
                : prop.kind === 'forgeAnvil' && prop.hits < prop.requiredHits
                  ? 'TEMPER ' + prop.hits + '/' + prop.requiredHits
                  : 'TRIGGER!',
            prop.x,
            prop.y - prop.radius - 10,
            prop.color,
        );
        addParticles(prop.x, prop.y, prop.color, 5, 2.5);
        if (prop.hits >= prop.requiredHits) triggerBiomeProp(prop, true);
        return true;
    }

function Hazard(x, y, kind) {
        this.x = x;
        this.y = y;
        this.kind = kind;
        this.radius = rand(52, 78);
        this.timer = rand(0, 120);
        this.pulse = 0;
        this.angle = rand(0, TAU);
    }

DKBoot.add(6, "base", function () {
(BIOME_SEED = [
        {
            name: 'ASH HALLS',
            floor: '#231d1e',
            grid: '#453229',
            edge: '#8a593d',
            accent: '#ff8842',
            hazard: 'ember',
            prop: 'emberCask',
            resonance: 'ASHFIRE',
            enemy: 'bomber',
            enemy2: 'cinderling',
            mechanic: 'Shoot ember casks to chain fiery room-clearing blasts; ash fumaroles scorch foes caught in the crater.',
        },
        {
            name: 'SOLAR CRUCIBLE',
            floor: '#2b1f1c',
            grid: '#5c3f34',
            edge: '#b88a50',
            accent: '#e8b95a',
            hazard: 'crucible',
            prop: 'forgeAnvil',
            resonance: 'ASHFIRE',
            enemy: 'slagKnight',
            enemy2: 'bomber',
            mechanic: 'Dash through surging molten conduits for Solar Temper (+28% atk spd & burn hits). Shatter Sun-Anvils to trigger friendly surges.',
        },
        {
            name: 'TORCHLIT CATACOMB',
            floor: '#161014',
            grid: '#302428',
            edge: '#7d594e',
            accent: '#ffb35c',
            hazard: 'catacomb',
            prop: 'ironBrazier',
            resonance: 'ASHFIRE',
            enemy: 'boneArcher',
            enemy2: 'cinderling',
            mechanic: 'Shoot or dash past Iron Braziers to kindle sanctuary light — pushing back umbral fog, exposing foes (+20% dmg), and slowing enemy shots.',
        },
        {
            name: 'PINEHEARTH HOMESTEAD',
            floor: '#152233',
            grid: '#263a52',
            edge: '#7c9ab8',
            accent: '#ffb85c',
            hazard: 'frost',
            prop: 'hearthBrazier',
            resonance: 'WHITEOUT',
            enemy: 'snowball',
            enemy2: 'fireward',
            mechanic:
                'Shoot or dash past Hearth Braziers for Hearth Warmth (frost immunity & thermal steam bursts against chilled foes). Snowbanks slow pursuits.',
        },
        {
            name: 'AURORA GLACIER VAULT',
            floor: '#0f2536',
            grid: '#214c69',
            edge: '#7ad9f5',
            accent: '#8ef5dc',
            hazard: 'glacier',
            prop: 'cryoPrism',
            resonance: 'WHITEOUT',
            enemy: 'frostshaper',
            enemy2: 'iceBomber',
            mechanic:
                'Skate across Thin-Ice Rinks for +26% Glacier Glide. Shatter Cryo-Prisms or crack rinks into Freezing Geysers to launch piercing Icicle Novas.',
        },
        {
            name: 'VERDANT ROOTS',
            floor: '#183022',
            grid: '#2c5437',
            edge: '#62a372',
            accent: '#7bf097',
            hazard: 'thorn',
            prop: 'heartPod',
            resonance: 'WILDBLOOM',
            enemy: 'briar',
            enemy2: 'rootweaver',
            mechanic: 'Burst heart-pods to root monsters and restore the knight.',
        },
        {
            name: 'SUNKEN CLOISTER',
            floor: '#142e38',
            grid: '#225363',
            edge: '#4ea1b3',
            accent: '#52e3f2',
            hazard: 'tide',
            prop: 'tideBell',
            resonance: 'UNDERTOW',
            enemy: 'tidecaller',
            enemy2: 'drownedDrummer',
            mechanic: 'Ring tide bells to turn bullets back. Watch the drummer’s tidal pulse.',
        },
        {
            name: 'VOID FOUNDRY',
            floor: '#20192b',
            grid: '#47385c',
            edge: '#9a80ba',
            accent: '#c792ea',
            hazard: 'void',
            prop: 'gravityCore',
            resonance: 'NULL TIDE',
            enemy: 'voidlude',
            enemy2: 'voidMaw',
            mechanic: 'Dash through Distortion Lenses for Phase Slingshot (+35% spd & +22% crit). Shatter Bismuth Cores & Rift Crystals to swallow shots and fire void shards.',
        },
        {
            name: 'CLOCKWORK CATACOMB',
            floor: '#282318',
            grid: '#524a31',
            edge: '#ab9349',
            accent: '#ffdc7d',
            hazard: 'gear',
            prop: 'hourglassEngine',
            resonance: 'SECOND HAND',
            enemy: 'chronomancer',
            enemy2: 'gearCourier',
            mechanic: 'Break hourglasses to rewind shots; gear couriers leave spinning mines.',
        },
        {
            name: 'MYCELIUM GROTTO',
            floor: '#122244',
            grid: '#26477a',
            edge: '#5586cf',
            accent: '#7ae8ff',
            hazard: 'spore',
            prop: 'sporeLantern',
            resonance: 'MYCELIUM',
            enemy: 'sporeHost',
            enemy2: 'rootweaver',
            expansion: '1.7.1',
            inspiration: 'Glowing Mushroom biome',
            source: 'https://terraria.wiki.gg/wiki/Glowing_Mushroom_biome',
            mechanic:
                'Burst blue mushroom lanterns: nearby toxic pools blossom into seven-second mana and healing sanctuaries. Lure the Spore Hosts into their own bloom.',
        },
        {
            name: 'PRISMATIC SANCTUM',
            floor: '#241c3d',
            grid: '#453d73',
            edge: '#b5a4de',
            accent: '#ffb5f6',
            hazard: 'mirror',
            prop: 'mirrorObelisk',
            resonance: 'PRISMATIC',
            enemy: 'prism',
            enemy2: 'glassDuelist',
            expansion: '1.7.1',
            inspiration: 'Underground Hallow',
            source: 'https://terraria.wiki.gg/wiki/Underground_Hallow',
            mechanic:
                'Shoot through crystal lenses to refract a shot into two hunting shards. Shatter obelisks to turn nearby lenses friendly and reflect hostile shots for seven seconds.',
        },
    ]);

runtime.bindContent('biomes', BIOME_SEED);

(BIOMES = runtime.content.biomes);

/* art-definitions */
(BIOME_ART = {
        ember: {
            tileA: '#2f2728',
            tileB: '#231d1e',
            seam: '#574847',
            wall: '#3b3132',
            wallTop: '#6e5c58',
            trim: '#e08955',
            structure: 'ash-draped kiln',
            motif: 'crack',
        },
        crucible: {
            tileA: '#3e2c27',
            tileB: '#342521',
            seam: '#8a6747',
            wall: '#573a2b',
            wallTop: '#ba8d54',
            trim: '#d4a35d',
            structure: 'royal forge block',
            motif: 'lava',
        },
        catacomb: {
            tileA: '#2a2024',
            tileB: '#20171b',
            seam: '#523b38',
            wall: '#3d2c2e',
            wallTop: '#6e4e44',
            trim: '#e5924c',
            structure: 'crypt iron firebox',
            motif: 'bone',
        },
        frost: {
            tileA: '#1b2b3e',
            tileB: '#213349',
            seam: '#527394',
            wall: '#3b281d',
            wallTop: '#5e402d',
            trim: '#bcdbf2',
            structure: 'snow-capped homestead fence',
            motif: 'ice',
        },
        glacier: {
            tileA: '#143044',
            tileB: '#183a50',
            seam: '#58a8c9',
            wall: '#18384e',
            wallTop: '#2b6785',
            trim: '#b5f2ff',
            structure: 'aurora glacier spires',
            motif: 'ice',
        },
        storm: {
            tileA: '#2c2542',
            tileB: '#362c50',
            seam: '#5c4b7d',
            wall: '#3d3054',
            wallTop: '#866ca8',
            trim: '#ceb0ff',
            structure: 'arc pillars',
            motif: 'circuit',
        },
        void: {
            tileA: '#31283f',
            tileB: '#282034',
            seam: '#8c74ab',
            wall: '#3b2f4c',
            wallTop: '#7a6399',
            trim: '#d4a6ff',
            structure: 'nebula ruin monoliths',
            motif: 'rift',
        },
        thorn: {
            tileA: '#243d29',
            tileB: '#2c4a32',
            seam: '#487050',
            wall: '#315238',
            wallTop: '#719666',
            trim: '#9ad68b',
            structure: 'root ruins',
            motif: 'leaf',
        },
        tide: {
            tileA: '#1c4554',
            tileB: '#245263',
            seam: '#427e91',
            wall: '#275b69',
            wallTop: '#72a1ab',
            trim: '#b2f4f8',
            structure: 'flooded columns',
            motif: 'wave',
        },
        glyph: {
            tileA: '#2d2414',
            tileB: '#352a17',
            seam: '#655127',
            wall: '#40351f',
            wallTop: '#8c7641',
            trim: '#ffe08a',
            structure: 'archive stacks',
            motif: 'rune',
        },
        mirror: {
            tileA: '#241c3c',
            tileB: '#332751',
            seam: '#695887',
            wall: '#352b4d',
            wallTop: '#9e8ac1',
            trim: '#e8b9ff',
            structure: 'pearlstone crystal gardens',
            motif: 'facet',
        },
        magma: {
            tileA: '#321711',
            tileB: '#3a1b13',
            seam: '#733526',
            wall: '#47221a',
            wallTop: '#a14b32',
            trim: '#ff9a52',
            structure: 'forge blocks',
            motif: 'lava',
        },
        gear: {
            tileA: '#3d3625',
            tileB: '#473f2b',
            seam: '#807242',
            wall: '#574d33',
            wallTop: '#a38e52',
            trim: '#ffe08c',
            structure: 'clockwork walls',
            motif: 'gear',
        },
        moon: {
            tileA: '#282f52',
            tileB: '#303861',
            seam: '#586496',
            wall: '#384066',
            wallTop: '#848fc2',
            trim: '#f0f3ff',
            structure: 'ossuary pillars',
            motif: 'bone',
        },
        spore: {
            tileA: '#162b54',
            tileB: '#1f3b6e',
            seam: '#436fa3',
            wall: '#223b61',
            wallTop: '#5c88c4',
            trim: '#8af0ff',
            structure: 'bioluminescent mushroom caverns',
            motif: 'spore',
        },
    });
});

DKBoot.add(18, "bind-art", function () {
runtime.bindContent('biomeArt', BIOME_ART);
});

DKBoot.add(26, "props", function () {
(PROP_COLORS = {
        emberCask: '#ff7a2f',
        iceCrate: '#8edbff',
        hearthBrazier: '#ffb85c',
        cryoPrism: '#8ef5dc',
        arcCapacitor: '#b477ff',
        gravityCore: '#c792ea',
        riftCrystal: '#e0aaff',
        heartPod: '#6fe38b',
        tideBell: '#3bd5e6',
        runeLectern: '#ffd45a',
        mirrorObelisk: '#efb0ff',
        forgeAnvil: '#ffd166',
        ironBrazier: '#ff9f43',
        hourglassEngine: '#ffd36a',
        lunarIdol: '#c9d1ff',
        sporeLantern: '#6de7ff',
    });

BiomeProp.prototype.update = function (step) {
        this.pulse += 0.045 * step;
        if ((this.kind === 'ironBrazier' || this.kind === 'hearthBrazier') && this.litTimer > 0) {
            var prevLit = this.litTimer;
            this.litTimer = Math.max(0, this.litTimer - step);
            if (prevLit > 0 && this.litTimer <= 0) {
                sfxAt('brazierFade20', this.x, this.y, 420, 90);
                if (isWorldVisible(this.x, this.y, 260)) addParticles(this.x, this.y, '#9c7864', 5, 1.4);
            }
        }
    };

BiomeProp.prototype.draw = function () {
        if (this.kind !== 'sporeLantern' && this.kind !== 'mirrorObelisk') {
            var p = (Math.sin(this.pulse) + 1) / 2,
                c = this.color;
            ctx.save();
            ctx.translate(this.x, this.y);
            var isBrazierProp = this.kind === 'ironBrazier' || this.kind === 'hearthBrazier';
            var glowScale = isBrazierProp ? (this.litTimer > 0 ? 3.2 + p * 0.6 : 1.15) : (2.0 + p * 0.45);
            var glowAlpha = isBrazierProp ? (this.litTimer > 0 ? 0.34 + p * 0.14 : 0.11) : (0.24 + p * 0.12);
            if (runtimeSettings.graphicsGlow && runtime.legendaryArt184 && typeof runtime.legendaryArt184.drawGlowStamp === 'function') {
                runtime.legendaryArt184.drawGlowStamp(ctx, 0, 0, this.radius * glowScale, c, glowAlpha);
            }
            ctx.fillStyle = 'rgba(0,0,0,.48)';
            ctx.beginPath();
            ctx.ellipse(0, this.radius * 0.82, this.radius * 1.15, this.radius * 0.4, 0, 0, TAU);
            ctx.fill();
            ctx.strokeStyle = c;
            ctx.fillStyle = '#202428';
            ctx.lineWidth = 3;
            if (this.kind === 'emberCask') {
                var gildedCask = currentBiome && currentBiome.hazard === 'crucible';
                ctx.fillStyle = gildedCask ? '#5e3224' : '#593326';
                ctx.strokeStyle = gildedCask ? '#d4a35d' : c;
                ctx.fillRect(-15, -19, 30, 38);
                ctx.strokeRect(-15, -19, 30, 38);
                ctx.strokeStyle = gildedCask ? '#e3bc78' : '#e5a05e';
                ctx.beginPath();
                ctx.moveTo(-15, -8);
                ctx.lineTo(15, -8);
                ctx.moveTo(-15, 9);
                ctx.lineTo(15, 9);
                ctx.stroke();
                ctx.fillStyle = gildedCask ? '#f0cc84' : c;
                ctx.beginPath();
                ctx.arc(0, 0, 5 + p * 2, 0, TAU);
                ctx.fill();
            } else if (this.kind === 'hearthBrazier') {
                /* PINEHEARTH HOMESTEAD: Wrought-Iron Round Hearth Lantern Brazier */
                var hLit = this.litTimer > 0;
                var hRatio = hLit ? clamp(this.litTimer / 660, 0, 1) : 0;
                if (hLit) {
                    ctx.save();
                    ctx.strokeStyle = 'rgba(255, 198, 118, ' + (0.24 + p * 0.14).toFixed(3) + ')';
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.arc(0, 0, 74, 0, TAU);
                    ctx.stroke();
                    ctx.restore();
                }
                ctx.fillStyle = '#241c1a';
                ctx.strokeStyle = hLit ? '#c29264' : '#6c5a52';
                ctx.lineWidth = 2.6;
                ctx.beginPath();
                ctx.arc(0, 0, 20, 0, TAU);
                ctx.fill();
                ctx.stroke();
                if (hLit) {
                    ctx.fillStyle = '#ff9f43';
                    ctx.beginPath();
                    ctx.arc(0, 0, 12 + p * 1.6, 0, TAU);
                    ctx.fill();
                    ctx.fillStyle = '#fff0bd';
                    ctx.beginPath();
                    ctx.arc(0, -1, 6 + p * 1.1, 0, TAU);
                    ctx.fill();
                    ctx.strokeStyle = '#ffd580';
                    ctx.lineWidth = 2.4;
                    ctx.beginPath();
                    ctx.arc(0, 0, 24, -Math.PI * 0.5, -Math.PI * 0.5 + TAU * hRatio);
                    ctx.stroke();
                } else {
                    ctx.fillStyle = '#4a2418';
                    ctx.beginPath();
                    ctx.arc(0, 0, 10, 0, TAU);
                    ctx.fill();
                    ctx.fillStyle = 'rgba(255, 152, 68, ' + (0.35 + p * 0.35).toFixed(3) + ')';
                    ctx.beginPath();
                    ctx.arc(-3, 1, 2.6, 0, TAU);
                    ctx.arc(3.5, -1, 2.2, 0, TAU);
                    ctx.fill();
                }
                /* Iron lantern cage crossbars */
                ctx.strokeStyle = '#362822';
                ctx.lineWidth = 2.0;
                ctx.beginPath();
                ctx.moveTo(-16, 0);
                ctx.lineTo(16, 0);
                ctx.moveTo(0, -16);
                ctx.lineTo(0, 16);
                ctx.stroke();
            } else if (this.kind === 'cryoPrism') {
                /* AURORA GLACIER VAULT: Resonant Diamond Cryo-Prism */
                var bobC = Math.sin(this.pulse * 1.4) * 2.5;
                ctx.save();
                ctx.translate(0, bobC);
                ctx.strokeStyle = 'rgba(142, 245, 220, ' + (0.35 + p * 0.25).toFixed(3) + ')';
                ctx.lineWidth = 1.6;
                ctx.beginPath();
                ctx.arc(0, 0, 24 + p * 2.5, 0, TAU);
                ctx.stroke();
                ctx.fillStyle = '#205570';
                ctx.strokeStyle = '#c4f7ff';
                ctx.lineWidth = 2.4;
                ctx.beginPath();
                ctx.moveTo(0, -21);
                ctx.lineTo(17, 0);
                ctx.lineTo(0, 21);
                ctx.lineTo(-17, 0);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
                ctx.fillStyle = 'rgba(142, 245, 220, 0.32)';
                ctx.beginPath();
                ctx.moveTo(0, -19);
                ctx.lineTo(14, 0);
                ctx.lineTo(0, 4);
                ctx.closePath();
                ctx.fill();
                ctx.fillStyle = '#ffffff';
                ctx.beginPath();
                ctx.arc(0, 0, 4.2 + p * 1.0, 0, TAU);
                ctx.fill();
                ctx.restore();
            } else if (this.kind === 'ironBrazier') {
                var lit = this.litTimer > 0;
                var litRatio = lit ? clamp(this.litTimer / 600, 0, 1) : 0;
                if (lit) {
                    /* Warm sanctuary boundary ring (hostile shots slow inside!) */
                    ctx.save();
                    ctx.strokeStyle = 'rgba(255, 198, 108, ' + (0.22 + p * 0.14).toFixed(3) + ')';
                    ctx.lineWidth = 2;
                    ctx.setLineDash([8, 7]);
                    ctx.beginPath();
                    ctx.arc(0, 0, 115, 0, TAU);
                    ctx.stroke();
                    ctx.setLineDash([]);
                    ctx.restore();
                }
                /* Forged wrought-iron tripod & bowl */
                ctx.strokeStyle = '#5c4b4e';
                ctx.lineWidth = 3.2;
                ctx.beginPath();
                ctx.moveTo(-14, 16);
                ctx.lineTo(-8, 4);
                ctx.moveTo(14, 16);
                ctx.lineTo(8, 4);
                ctx.moveTo(0, 18);
                ctx.lineTo(0, 5);
                ctx.stroke();
                ctx.fillStyle = '#241b1e';
                ctx.strokeStyle = lit ? '#e09a52' : '#6c5652';
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.ellipse(0, 2, 18, 10, 0, 0, TAU);
                ctx.fill();
                ctx.stroke();
                if (lit) {
                    /* Blazing flickering sanctuary fire + duration arc */
                    var fl = 1 + Math.sin(this.pulse * 3.1) * 0.18;
                    ctx.fillStyle = '#ff7b24';
                    ctx.beginPath();
                    ctx.moveTo(-12, 0);
                    ctx.quadraticCurveTo(-8, -22 * fl, 0, -28 * fl);
                    ctx.quadraticCurveTo(9, -20 * fl, 12, 0);
                    ctx.closePath();
                    ctx.fill();
                    ctx.fillStyle = '#ffd166';
                    ctx.beginPath();
                    ctx.moveTo(-7, 1);
                    ctx.quadraticCurveTo(-3, -15 * fl, 0, -20 * fl);
                    ctx.quadraticCurveTo(4, -14 * fl, 7, 1);
                    ctx.closePath();
                    ctx.fill();
                    ctx.fillStyle = '#fff9d6';
                    ctx.beginPath();
                    ctx.arc(0, -5, 4 + p * 1.5, 0, TAU);
                    ctx.fill();
                    ctx.strokeStyle = '#ffe082';
                    ctx.lineWidth = 2.6;
                    ctx.beginPath();
                    ctx.arc(0, 2, 23, -Math.PI * 0.5, -Math.PI * 0.5 + TAU * litRatio);
                    ctx.stroke();
                } else {
                    /* Smoldering unlit coals inviting the player to shoot or dash past */
                    ctx.fillStyle = '#5c2618';
                    ctx.beginPath();
                    ctx.ellipse(0, 1, 11, 5.5, 0, 0, TAU);
                    ctx.fill();
                    ctx.fillStyle = 'rgba(255, 118, 44, ' + (0.35 + p * 0.35).toFixed(3) + ')';
                    ctx.beginPath();
                    ctx.arc(-4, 1, 2.5, 0, TAU);
                    ctx.arc(4, 0, 2.2, 0, TAU);
                    ctx.arc(0, 2, 2.0, 0, TAU);
                    ctx.fill();
                }
            } else if (this.kind === 'iceCrate') {
                ctx.fillStyle = '#4e89a8';
                ctx.beginPath();
                ctx.moveTo(-20, -16);
                ctx.lineTo(16, -20);
                ctx.lineTo(21, 15);
                ctx.lineTo(-15, 21);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
                ctx.strokeStyle = '#e9fbff';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(-16, -12);
                ctx.lineTo(16, 14);
                ctx.moveTo(12, -16);
                ctx.lineTo(-11, 17);
                ctx.moveTo(0, -18);
                ctx.lineTo(2, 18);
                ctx.stroke();
            } else if (this.kind === 'arcCapacitor') {
                ctx.fillStyle = '#29213d';
                ctx.fillRect(-13, -21, 26, 42);
                ctx.strokeRect(-13, -21, 26, 42);
                ctx.strokeStyle = '#e9d5ff';
                ctx.beginPath();
                ctx.moveTo(-7, -12);
                ctx.lineTo(4, -3);
                ctx.lineTo(-4, 1);
                ctx.lineTo(8, 12);
                ctx.stroke();
                for (var ac = 0; ac < 3; ac++) {
                    ctx.fillStyle = ac < this.hits ? '#fff' : c;
                    ctx.globalAlpha = ac < this.hits ? 1 : 0.35;
                    ctx.beginPath();
                    ctx.arc(-8 + ac * 8, 17, 2.5, 0, TAU);
                    ctx.fill();
                }
                ctx.globalAlpha = 1;
            } else if (this.kind === 'gravityCore') {
                /* NEBULA RUINS (Option 3): Levitating Faceted Bismuth Octahedron + 4 Orbiting Stone Shards */
                var bob = Math.sin(this.pulse * 1.1) * 3.2;
                ctx.save();
                ctx.translate(0, bob);
                ctx.fillStyle = '#3b2854';
                ctx.strokeStyle = '#d4a6ff';
                ctx.lineWidth = 2.6;
                ctx.beginPath();
                ctx.moveTo(0, -21);
                ctx.lineTo(17, 0);
                ctx.lineTo(0, 21);
                ctx.lineTo(-17, 0);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
                ctx.fillStyle = '#6c4996';
                ctx.beginPath();
                ctx.moveTo(0, -21);
                ctx.lineTo(17, 0);
                ctx.lineTo(0, 0);
                ctx.closePath();
                ctx.fill();
                ctx.fillStyle = '#f3e5ff';
                ctx.beginPath();
                ctx.arc(0, 0, 4.2 + p * 1.8, 0, TAU);
                ctx.fill();
                ctx.restore();
                for (var gc = 0; gc < 4; gc++) {
                    var gca = this.pulse * 0.42 + (gc * TAU) / 4;
                    ctx.fillStyle = gc % 2 === 0 ? '#a984d9' : '#d8b4fe';
                    ctx.save();
                    ctx.translate(Math.cos(gca) * 26, Math.sin(gca) * 12);
                    ctx.rotate(gca);
                    ctx.fillRect(-3, -3, 6, 6);
                    ctx.restore();
                }
            } else if (this.kind === 'riftCrystal') {
                /* Dimensional Rift Crystal: Tall faceted amethyst-cyan shard that slows hostile shots on shatter */
                var rbob = Math.sin(this.pulse * 1.35) * 3.5;
                ctx.strokeStyle = 'rgba(224, 170, 255, ' + (0.28 + p * 0.22).toFixed(3) + ')';
                ctx.lineWidth = 1.6;
                ctx.setLineDash([5, 5]);
                ctx.beginPath();
                ctx.arc(0, 0, 29 + p * 3, 0, TAU);
                ctx.stroke();
                ctx.setLineDash([]);
                ctx.save();
                ctx.translate(0, rbob);
                ctx.fillStyle = '#5b21b6';
                ctx.strokeStyle = '#f5d0fe';
                ctx.lineWidth = 2.2;
                ctx.beginPath();
                ctx.moveTo(0, -24);
                ctx.lineTo(12, -6);
                ctx.lineTo(8, 18);
                ctx.lineTo(0, 23);
                ctx.lineTo(-8, 18);
                ctx.lineTo(-12, -6);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
                ctx.fillStyle = '#c084fc';
                ctx.beginPath();
                ctx.moveTo(0, -24);
                ctx.lineTo(12, -6);
                ctx.lineTo(0, 4);
                ctx.closePath();
                ctx.fill();
                ctx.fillStyle = '#a5f3fc';
                ctx.beginPath();
                ctx.moveTo(0, -13);
                ctx.lineTo(4.5, -2);
                ctx.lineTo(0, 9);
                ctx.lineTo(-4.5, -2);
                ctx.closePath();
                ctx.fill();
                ctx.restore();
            } else if (this.kind === 'heartPod') {
                ctx.fillStyle = '#21472d';
                for (var hp = 0; hp < 5; hp++) {
                    ctx.rotate(TAU / 5);
                    ctx.beginPath();
                    ctx.ellipse(0, -10, 8, 15, 0, 0, TAU);
                    ctx.fill();
                    ctx.stroke();
                }
                ctx.fillStyle = '#d7ffd9';
                ctx.beginPath();
                ctx.arc(0, 0, 6 + p * 3, 0, TAU);
                ctx.fill();
            } else if (this.kind === 'tideBell') {
                ctx.fillStyle = '#225965';
                ctx.beginPath();
                ctx.moveTo(-18, 14);
                ctx.quadraticCurveTo(-12, -19, 0, -22);
                ctx.quadraticCurveTo(12, -19, 18, 14);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
                ctx.fillStyle = '#d9fbff';
                ctx.beginPath();
                ctx.arc(0, 18, 5, 0, TAU);
                ctx.fill();
                ctx.strokeStyle = '#fff';
                ctx.beginPath();
                ctx.arc(0, 0, 8 + p * 3, 0, TAU);
                ctx.stroke();
            } else if (this.kind === 'runeLectern') {
                ctx.fillStyle = '#55431e';
                ctx.fillRect(-18, -16, 36, 31);
                ctx.strokeRect(-18, -16, 36, 31);
                ctx.fillStyle = '#f5e4a8';
                ctx.beginPath();
                ctx.moveTo(-15, -13);
                ctx.lineTo(-2, -9);
                ctx.lineTo(0, 12);
                ctx.lineTo(-15, 9);
                ctx.closePath();
                ctx.fill();
                ctx.beginPath();
                ctx.moveTo(15, -13);
                ctx.lineTo(2, -9);
                ctx.lineTo(0, 12);
                ctx.lineTo(15, 9);
                ctx.closePath();
                ctx.fill();
                ctx.strokeStyle = c;
                ctx.beginPath();
                ctx.arc(0, 0, 5 + p * 2, 0, TAU);
                ctx.stroke();
            } else if (this.kind === 'forgeAnvil') {
                ctx.fillStyle = '#4e2b22';
                ctx.strokeStyle = '#cfa058';
                ctx.lineWidth = 2.8;
                ctx.beginPath();
                ctx.moveTo(-24, -12);
                ctx.lineTo(24, -12);
                ctx.lineTo(15, 2);
                ctx.lineTo(10, 17);
                ctx.lineTo(-10, 17);
                ctx.lineTo(-15, 2);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
                ctx.fillStyle = '#c89248';
                ctx.fillRect(-20, -13, 40, 6);
                ctx.fillStyle = '#f5d996';
                ctx.beginPath();
                ctx.arc(0, -9, 3.2 + p * 1.8, 0, TAU);
                ctx.fill();
                for (var ap = 0; ap < (this.requiredHits || 2); ap++) {
                    ctx.fillStyle = ap < this.hits ? '#f7dfa4' : 'rgba(207, 160, 88, 0.38)';
                    ctx.beginPath();
                    ctx.arc(-5 + ap * 10, 10, 2.8, 0, TAU);
                    ctx.fill();
                }
            } else if (this.kind === 'hourglassEngine') {
                ctx.fillStyle = '#4c4022';
                ctx.fillRect(-17, -21, 34, 5);
                ctx.fillRect(-17, 16, 34, 5);
                ctx.strokeRect(-17, -21, 34, 5);
                ctx.strokeRect(-17, 16, 34, 5);
                ctx.strokeStyle = '#fff1b2';
                ctx.beginPath();
                ctx.moveTo(-12, -16);
                ctx.lineTo(10, 16);
                ctx.moveTo(12, -16);
                ctx.lineTo(-10, 16);
                ctx.stroke();
                ctx.fillStyle = '#ffd36a';
                ctx.beginPath();
                ctx.moveTo(-10, -14);
                ctx.lineTo(10, -14);
                ctx.lineTo(0, 1 + p * 4);
                ctx.closePath();
                ctx.fill();
                ctx.beginPath();
                ctx.moveTo(0, 2);
                ctx.lineTo(-9, 14);
                ctx.lineTo(9, 14);
                ctx.closePath();
                ctx.fill();
            } else if (this.kind === 'lunarIdol') {
                ctx.fillStyle = '#2c315d';
                ctx.beginPath();
                ctx.arc(0, 0, 20, -1.2, 1.2);
                ctx.arc(8, 0, 15, 1.2, -1.2, true);
                ctx.fill();
                ctx.stroke();
                ctx.strokeStyle = '#fff';
                ctx.beginPath();
                ctx.arc(-2, 0, 8 + p * 3, 0, TAU);
                ctx.stroke();
                for (var li = 0; li < 4; li++) {
                    var lia = (li * TAU) / 4 + this.pulse * 0.1;
                    ctx.fillStyle = c;
                    ctx.beginPath();
                    ctx.arc(Math.cos(lia) * 27, Math.sin(lia) * 27, 2.5, 0, TAU);
                    ctx.fill();
                }
            } else if (this.kind === 'sporeLantern') {
                ctx.fillStyle = '#40512a';
                ctx.fillRect(-5, 4, 10, 18);
                ctx.strokeRect(-5, 4, 10, 18);
                ctx.fillStyle = '#9fc95b';
                ctx.beginPath();
                ctx.ellipse(0, -5, 20, 15, 0, 0, TAU);
                ctx.fill();
                ctx.stroke();
                ctx.fillStyle = '#eaffb6';
                for (var sl = 0; sl < 6; sl++) {
                    var sla = (sl * TAU) / 6;
                    ctx.beginPath();
                    ctx.arc(Math.cos(sla) * 11, Math.sin(sla) * 7 - 5, 2 + p, 0, TAU);
                    ctx.fill();
                }
            } else {
                ctx.fillStyle = 'rgba(88,170,200,.42)';
                ctx.beginPath();
                ctx.moveTo(0, -27);
                ctx.lineTo(19, -7);
                ctx.lineTo(11, 24);
                ctx.lineTo(-13, 21);
                ctx.lineTo(-20, -8);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
                ctx.strokeStyle = '#fff';
                ctx.beginPath();
                ctx.moveTo(0, -21);
                ctx.lineTo(7, 17);
                ctx.moveTo(-14, -5);
                ctx.lineTo(14, 7);
                ctx.stroke();
                ctx.rotate(this.pulse * 0.2);
                ctx.beginPath();
                ctx.arc(0, 0, 30 + p * 4, 0, TAU);
                ctx.stroke();
            }
            ctx.restore();
            return;
        }
        var p = 0.5 + 0.5 * Math.sin(this.pulse);
        ctx.save();
        var lamp = ctx.createRadialGradient(this.x, this.y, 1, this.x, this.y, 60);
        lamp.addColorStop(0, this.kind === 'sporeLantern' ? 'rgba(76,201,255,.34)' : 'rgba(218,154,255,.30)');
        lamp.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = lamp;
        ctx.fillRect(this.x - 60, this.y - 60, 120, 120);
        if (this.kind === 'sporeLantern') {
            expansionMushroom(ctx, this.x, this.y, 32, this.pulse * 0.14, 1);
            ctx.strokeStyle = 'rgba(156,249,255,.64)';
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.ellipse(this.x, this.y + 19, 29 + p * 3, 9, 0, 0, TAU);
            ctx.stroke();
        } else {
            ctx.fillStyle = 'rgba(2,3,15,.53)';
            ctx.beginPath();
            ctx.ellipse(this.x, this.y + 22, 30, 10, 0, 0, TAU);
            ctx.fill();
            expansionCrystal(ctx, this.x, this.y, 31, '#aa81db', 0);
            expansionCrystal(ctx, this.x - 16, this.y + 8, 17, '#68cde7', -0.33);
            expansionCrystal(ctx, this.x + 15, this.y + 10, 18, '#ec8cce', 0.38);
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.pulse * 0.23);
            ctx.strokeStyle = 'rgba(253,219,255,.67)';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.ellipse(0, 0, 39 + p * 3, 11, 0.3, 0, TAU);
            ctx.stroke();
            ctx.restore();
        }
        ctx.restore();
    };

/* hazards */
Hazard.prototype.update = function (step) {
        var special = this.kind === 'spore' || this.kind === 'mirror';
        var charged = special && this.expansionBloom > 0;
        if (charged) {
            this.timer += step;
            this.pulse = (Math.sin(this.timer * 0.045) + 1) / 2;
            this.expansionBloom = Math.max(0, this.expansionBloom - step);
            if (this.expansionBloom === 0) {
                this.radius = this.expansionOriginalRadius || this.radius;
                addFloat('BLOOM FADES', this.x, this.y - 35, this.kind === 'spore' ? '#8eb8ff' : '#d7a8ed');
            }
        } else {
            this.timer += step;
            this.pulse = (Math.sin(this.timer * 0.045) + 1) / 2;
            var hzSelf = this;
            var d = player ? dist(this, player) : Infinity;
            if (this.kind === 'ember' && this.timer % 150 < step) {
                sfxAt('fumarole19', this.x, this.y, 430, 95);
                addRing(this.x, this.y, '#ff9852', this.radius, 5);
                addParticles(this.x, this.y, '#ffb878', 6, 2.5);
                forEachLivingPlayer(function (p) {
                    if (dist(hzSelf, p) < hzSelf.radius) p.hit(1, 'ember vent');
                });
                if (networkRole !== 'guest') {
                    for (var fei = 0; fei < enemies.length; fei++) {
                        var fe = enemies[fei];
                        if (!fe.dead && fe.kind !== 'cinderling' && Math.hypot(fe.x - this.x, fe.y - this.y) < this.radius + fe.radius * 0.5) {
                            damageEnemy(fe, 3, { direct: false, silent: true, status: 'burn' });
                        }
                    }
                }
            }
            if (this.kind === 'crucible' && this.timer % 165 < step) {
                sfxAt('crucibleErupt19', this.x, this.y, 440, 100);
                addRing(this.x, this.y, '#ffd166', this.radius + 14, 6);
                addParticles(this.x, this.y, '#ffe082', 8, 3.2);
                forEachLivingPlayer(function (p) {
                    if (dist(hzSelf, p) < hzSelf.radius) p.hit(1, 'solar crucible');
                });
                this.crucibleVolleyParity = ((this.crucibleVolleyParity || 0) + 1) % 2;
                if (networkRole !== 'guest') {
                    var baseAng = this.crucibleVolleyParity ? Math.PI * 0.25 : 0;
                    for (var cv = 0; cv < 4; cv++) {
                        var cAng = baseAng + (cv * TAU) / 4;
                        bullets.push(
                            new Bullet({
                                x: this.x + Math.cos(cAng) * 14,
                                y: this.y + Math.sin(cAng) * 14,
                                angle: cAng,
                                speed: 4.9,
                                damage: 1,
                                friendly: false,
                                color: '#ffb74d',
                                radius: 5.5,
                                life: 78,
                                type: 'emberTooth',
                                sourceId: 'solarCrucibleVent',
                            }),
                        );
                    }
                }
            }
            if (this.kind === 'catacomb') {
                if (this.flareGlow > 0) this.flareGlow = Math.max(0, this.flareGlow - step);
                if (this.timer % 160 < step) {
                    this.flareGlow = 38;
                    sfxAt('grateFlare20', this.x, this.y, 440, 100);
                    addRing(this.x, this.y, '#ff9f43', this.radius + 12, 5);
                    addParticles(this.x, this.y, '#ffd166', 8, 2.8);
                    forEachLivingPlayer(function (p) {
                        if (dist(hzSelf, p) < hzSelf.radius) p.hit(1, 'catacomb grate');
                    });
                    if (networkRole !== 'guest') {
                        for (var cei = 0; cei < enemies.length; cei++) {
                            var ce = enemies[cei];
                            if (!ce.dead && Math.hypot(ce.x - this.x, ce.y - this.y) < this.radius + ce.radius * 0.5) {
                                damageEnemy(ce, 4, { direct: false, silent: true, status: 'burn' });
                            }
                        }
                    }
                }
            }
            if (this.kind === 'frost') {
                forEachLivingPlayer(function (p) {
                    if (dist(hzSelf, p) < hzSelf.radius && !(p.hearthWarmthTimer20 > 0)) {
                        p.terrainSlow = Math.min(p.terrainSlow, 0.72);
                    }
                });
                if (networkRole !== 'guest') {
                    for (var fei = 0; fei < enemies.length; fei++) {
                        var fe = enemies[fei];
                        if (fe && !fe.dead && Math.hypot(fe.x - this.x, fe.y - this.y) < this.radius) {
                            fe.fieldSlow = Math.min(fe.fieldSlow || 1, 0.78);
                        }
                    }
                }
            }
            if (this.kind === 'glacier') {
                /* AURORA GLACIER VAULT: Thin-Ice Skating Rink (+26% Glacier Glide; Dash cracks open Freezing Geyser!) */
                if ((this.refreezeTimer20 || 0) > 0) {
                    this.refreezeTimer20 = Math.max(0, this.refreezeTimer20 - step);
                } else {
                    var rinkCracked = false;
                    forEachLivingPlayer(function (p) {
                        var gd = dist(hzSelf, p);
                        if (gd < hzSelf.radius + 8) {
                            if (!(p.glacierGlideSfxCd20 > 0) && !(p.glacierGlideTimer20 > 60)) {
                                sfxAt('glacierGlide20', p.x, p.y, 440, 100);
                                p.glacierGlideSfxCd20 = 45;
                            }
                            p.glacierGlideTimer20 = Math.max(p.glacierGlideTimer20 || 0, 150);
                            if (p.isDashing || (p.dashConduitGrace19 || 0) > 0) {
                                rinkCracked = true;
                            }
                        }
                    });
                    if (rinkCracked) {
                        this.refreezeTimer20 = 420;
                        sfxAt('glacierCrack20', this.x, this.y, 520, 115);
                        gainBiomeResonance();
                        addRing(this.x, this.y, '#8ef5dc', this.radius + 54, 5);
                        addParticles(this.x, this.y, '#a8f9ff', 16, 4.0);
                        addFloat('GLACIER GEYSER!', this.x, this.y - 34, '#8ef5dc');
                        if (networkRole !== 'guest') {
                            var geyserDmg = Math.max(7, 8 * (player && player.damageMultiplier ? player.damageMultiplier() : 1));
                            for (var gei = 0; gei < enemies.length; gei++) {
                                var ge = enemies[gei];
                                if (ge && !ge.dead && Math.hypot(ge.x - this.x, ge.y - this.y) < this.radius + 88) {
                                    damageEnemy(ge, geyserDmg, { direct: false, stun: 50, status: 'freeze' });
                                }
                            }
                            for (var gs = 0; gs < 4; gs++) {
                                var gsa = (gs * TAU) / 4 + this.timer * 0.02;
                                bullets.push(new Bullet({
                                    x: this.x + Math.cos(gsa) * 14,
                                    y: this.y + Math.sin(gsa) * 14,
                                    angle: gsa,
                                    speed: 12.2,
                                    life: 52,
                                    damage: geyserDmg * 0.85,
                                    friendly: true,
                                    sourceId: 'glacierGeyserShard20',
                                    color: '#b5f7ff',
                                    radius: 5.5,
                                    pierce: 1,
                                    status: 'freeze'
                                }));
                            }
                        }
                    }
                }
            }
            if (this.kind === 'storm' && this.timer % 180 < step) {
                var stormHit = false;
                forEachLivingPlayer(function (p) {
                    if (dist(hzSelf, p) < hzSelf.radius + 12) {
                        p.hit(1, 'storm');
                        stormHit = true;
                    }
                });
                if (stormHit) addRing(this.x, this.y, '#a55eea', this.radius, 5);
            }
            if (this.kind === 'void') {
                forEachLivingPlayer(function (p) {
                    var pd = dist(hzSelf, p);
                    if ((p.isDashing || (p.dashConduitGrace19 || 0) > 0) && pd < hzSelf.radius + 18 && !(p.voidPhaseCooldown20 > 0)) {
                        p.voidPhaseTimer20 = 210;
                        p.voidPhaseCooldown20 = 90;
                        p.mana = Math.min(p.maxMana, p.mana + 10);
                        gainBiomeResonance();
                        sfxAt('voidPhaseDash20', hzSelf.x, hzSelf.y, 480, 115);
                        addRing(p.x, p.y, '#e0aaff', 88, 4);
                        addParticles(p.x, p.y, '#e0aaff', 12, 3.6);
                        addFloat('PHASE SLINGSHOT! +SPD · +CRIT', p.x, p.y - 38, '#e0aaff');
                        return;
                    }
                    if (!p.isDashing && !(p.voidPhaseTimer20 > 0) && pd < hzSelf.radius * 2.0) {
                        var a = Math.atan2(hzSelf.y - p.y, hzSelf.x - p.x);
                        var pull = (1 - pd / (hzSelf.radius * 2.0)) * 0.34;
                        p.x += Math.cos(a) * pull * step;
                        p.y += Math.sin(a) * pull * step;
                    }
                });
                if (networkRole !== 'guest') {
                    for (var vbi = 0; vbi < bullets.length; vbi++) {
                        var vb = bullets[vbi];
                        if (!vb || vb.dead || vb.friendly || vb.type === 'voidWave20') continue;
                        var vbd = Math.hypot(vb.x - this.x, vb.y - this.y);
                        if (vbd > 14 && vbd < this.radius * 1.45) {
                            var vba = Math.atan2(this.y - vb.y, this.x - vb.x);
                            var curSpd = Math.hypot(vb.vx || 0, vb.vy || 0);
                            if (curSpd > 0.4) {
                                var curAng = Math.atan2(vb.vy, vb.vx);
                                var bend = clamp(angleDiff(vba, curAng), -0.022 * step, 0.022 * step);
                                var nextAng = curAng + bend;
                                vb.vx = Math.cos(nextAng) * curSpd;
                                vb.vy = Math.sin(nextAng) * curSpd;
                                vb.angle = nextAng;
                            }
                        }
                    }
                }
            }
            if (this.kind === 'thorn' && this.timer % 180 < step) {
                addRing(this.x, this.y, '#62c370', this.radius + 18, 6);
                forEachLivingPlayer(function (p) {
                    if (dist(hzSelf, p) < hzSelf.radius + p.radius) {
                        p.hit(1, 'thorn bed');
                        p.terrainSlow = Math.min(p.terrainSlow, 0.5);
                    }
                });
                if (networkRole !== 'guest') {
                    enemies.forEach(function (e) {
                        if (!e.dead && Math.hypot(e.x - this.x, e.y - this.y) < this.radius + e.radius) {
                            damageEnemy(e, 3, { direct: false, silent: true });
                            e.stun = Math.max(e.stun, 22);
                        }
                    }, this);
                }
            }
            if (this.kind === 'tide') {
                var strength = (0.18 + 0.22 * this.pulse) * step;
                forEachLivingPlayer(function (p) {
                    if (dist(hzSelf, p) < hzSelf.radius * 1.75) {
                        p.x += Math.cos(hzSelf.angle) * strength;
                        p.y += Math.sin(hzSelf.angle) * strength;
                    }
                });
                if (networkRole !== 'guest') {
                    enemies.forEach(function (e) {
                        if (!e.dead && Math.hypot(e.x - this.x, e.y - this.y) < this.radius * 1.75) {
                            e.x += Math.cos(this.angle) * strength * 0.75;
                            e.y += Math.sin(this.angle) * strength * 0.75;
                        }
                    }, this);
                }
            }
            if (this.kind === 'glyph' && d < this.radius)
                player.mana = Math.min(player.maxMana, player.mana + 0.12 * step);
            if (this.kind === 'mirror' && this.timer % 165 < step) {
                if (networkRole !== 'guest') {
                    for (var m = 0; m < 4; m++)
                        bullets.push(
                            new Bullet({
                                x: this.x,
                                y: this.y,
                                angle: this.angle + (m * TAU) / 4,
                                speed: 6.2,
                                damage: 1,
                                friendly: false,
                                color: '#9ce7ff',
                                radius: 5,
                                bounce: 2,
                                life: 150,
                                sourceId: 'mirrorHazard',
                                type: 'shard',
                            }),
                        );
                }
                addRing(this.x, this.y, '#9ce7ff', this.radius + 26, 3);
            }
            if (this.kind === 'magma' && this.timer % 170 < step) {
                addRing(this.x, this.y, '#ff6a32', this.radius + 35, 7);
                if (d < this.radius + 35) player.hit(1, 'magma pulse');
                if (networkRole !== 'guest') {
                    for (var mg = 0; mg < 6; mg++) {
                        var mga = (mg * TAU) / 6 + this.angle;
                        bullets.push(
                            new Bullet({
                                x: this.x,
                                y: this.y,
                                angle: mga,
                                speed: 4.6,
                                damage: 1,
                                friendly: false,
                                color: '#ff8d4d',
                                radius: 5,
                                life: 85,
                                type: 'emberTooth',
                                sourceId: 'magmaVent',
                            }),
                        );
                    }
                }
            }
            if (this.kind === 'gear') {
                this.angle += 0.018 * step;
                var tangent = this.angle + Math.PI / 2,
                    force = (0.2 + 0.18 * this.pulse) * step;
                forEachLivingPlayer(function (p) {
                    if (dist(hzSelf, p) < hzSelf.radius + 18) {
                        if (!p.isDashing) {
                            p.x = clamp(p.x + Math.cos(tangent) * force, -ARENA_LIMIT + p.radius, ARENA_LIMIT - p.radius);
                            p.y = clamp(p.y + Math.sin(tangent) * force, -ARENA_LIMIT + p.radius, ARENA_LIMIT - p.radius);
                        }
                        p.terrainSlow = Math.min(p.terrainSlow, 0.82);
                    }
                });
            }
            if (this.kind === 'moon' && this.timer % 210 < step) {
                var ma = Math.atan2(player.y - this.y, player.x - this.x);
                for (var moon = -1; moon <= 1; moon++)
                    bullets.push(
                        new Bullet({
                            x: this.x,
                            y: this.y,
                            angle: ma + moon * 0.38,
                            speed: 5.2,
                            damage: 1,
                            friendly: false,
                            color: '#c9d1ff',
                            radius: 6,
                            life: 135,
                            type: 'moonBlade',
                            sourceId: 'moonWell',
                        }),
                    );
                addRing(this.x, this.y, '#c9d1ff', this.radius + 24, 3);
            }
            if (this.kind === 'spore') {
                var sporeTick = this.timer % 120 < step;
                forEachLivingPlayer(function (p) {
                    if (dist(hzSelf, p) < hzSelf.radius + 10) {
                        p.terrainSlow = Math.min(p.terrainSlow, 0.68);
                        if (sporeTick) p.hit(1, 'spore cloud');
                    }
                });
            }
        }
        if (!special) return;
        if (this.kind === 'spore') {
            if (charged) {
                var hzSpore = this;
                var healTick = intervalElapsed(this, 'expansionHealClock', step, 90);
                forEachLivingPlayer(function (p) {
                    if (!withinRadius(hzSpore.x, hzSpore.y, p.x, p.y, hzSpore.radius)) return;
                    p.mana = Math.min(p.maxMana, p.mana + 0.07 * step);
                    if (healTick) {
                        p.hp = Math.min(p.maxHp, p.hp + 0.18);
                        addFloat('+LIFE · +MANA', p.x, p.y - 37, '#a1fff0');
                        addParticles(p.x, p.y, '#72f3dd', 4, 1.7);
                    }
                });
            }
            return;
        }
        if (!intervalElapsed(this, 'expansionLensClock', step, 5)) return;
        var length = bullets.length,
            splitBudget = 2;
        for (var i = 0; i < length; i++) {
            var b = bullets[i];
            if (b.dead || !withinRadius(b.x, b.y, this.x, this.y, this.radius)) continue;
            if (!b.friendly) {
                if (charged) {
                    b.friendly = true;
                    b.vx *= -1;
                    b.vy *= -1;
                    b.damage = Math.max(3, b.damage * 1.4);
                    b.color = '#ffbcea';
                    b.sourceId = 'crystalReflection';
                    b.expansionRefracted = true;
                    addParticles(b.x, b.y, '#ffdcfb', 3, 1.8);
                }
                continue;
            }
            if (
                b.expansionRefracted ||
                b.returning ||
                b.sourceId === 'mirrorObelisk' ||
                b.sourceId === 'crystalReflection' ||
                splitBudget <= 0 ||
                bullets.length > 320
            )
                continue;
            b.expansionRefracted = true;
            splitBudget--;
            var a = Math.atan2(b.vy, b.vx);
            for (var side = -1; side <= 1; side += 2) {
                var shard = new Bullet({
                    x: b.x,
                    y: b.y,
                    angle: a + side * 0.33,
                    speed: Math.max(7, Math.min(14, b.speed || 10)),
                    damage: Math.max(0.5, b.damage * 0.22),
                    friendly: true,
                    color: side < 0 ? '#75ddff' : '#f3a7ec',
                    radius: 3.5,
                    life: 52,
                    pierce: 0,
                    bounce: 1,
                    homing: 0.045,
                    type: 'shard',
                    sourceId: 'crystalRefraction',
                    hitIds: Object.assign({}, b.hitIds),
                });
                shard.expansionRefracted = true;
                bullets.push(shard);
            }
            addRing(b.x, b.y, '#f2dcff', 23, 2);
        }
    };

Hazard.prototype.draw = function () {
        if (this.kind === 'ember' || this.kind === 'crucible' || this.kind === 'catacomb') {
            var rE = this.radius,
                pE = this.pulse,
                periodE = this.kind === 'crucible' ? 165 : this.kind === 'catacomb' ? 160 : 150,
                remE = periodE - (this.timer % periodE),
                windupE = remE <= 34 ? 1 - remE / 34 : 0;
            ctx.save();
            ctx.translate(this.x, this.y);
            if (this.kind === 'crucible') {
                /* Octagonal Burnished-Bronze Sun-Rune Crucible + crisp 4-way volley telegraph (zero blinding glare) */
                ctx.fillStyle = 'rgba(42, 26, 22, 0.78)';
                ctx.strokeStyle = windupE > 0 ? '#e8bd6b' : '#ad7d44';
                ctx.lineWidth = 3.5;
                ctx.beginPath();
                for (var sE = 0; sE < 8; sE++) {
                    var aE = (sE * TAU) / 8 + Math.PI / 8;
                    if (sE === 0) ctx.moveTo(Math.cos(aE) * rE, Math.sin(aE) * rE);
                    else ctx.lineTo(Math.cos(aE) * rE, Math.sin(aE) * rE);
                }
                ctx.closePath();
                ctx.fill();
                ctx.stroke();

                var coreE = ctx.createRadialGradient(0, 0, 3, 0, 0, rE * 0.80);
                coreE.addColorStop(0, windupE > 0 ? 'rgba(248, 210, 126, 0.72)' : 'rgba(235, 174, 88, 0.52)');
                coreE.addColorStop(0.5, 'rgba(205, 98, 38, 0.28)');
                coreE.addColorStop(1, 'rgba(92, 34, 22, 0)');
                ctx.fillStyle = coreE;
                ctx.beginPath();
                ctx.arc(0, 0, rE * 0.80, 0, TAU);
                ctx.fill();

                ctx.strokeStyle = 'rgba(218, 174, 104, 0.42)';
                ctx.lineWidth = 1.6;
                for (var kE = 0; kE < 8; kE++) {
                    var kaE = (kE * TAU) / 8;
                    ctx.beginPath();
                    ctx.moveTo(Math.cos(kaE) * rE * 0.40, Math.sin(kaE) * rE * 0.40);
                    ctx.lineTo(Math.cos(kaE) * rE * 0.80, Math.sin(kaE) * rE * 0.80);
                    ctx.stroke();
                }
                if (windupE > 0) {
                    var nextParity = ((this.crucibleVolleyParity || 0) + 1) % 2;
                    var aimBase = nextParity ? Math.PI * 0.25 : 0;
                    ctx.strokeStyle = 'rgba(245, 206, 120, ' + (0.38 + windupE * 0.48) + ')';
                    ctx.lineWidth = 2.4;
                    for (var tv = 0; tv < 4; tv++) {
                        var ta = aimBase + (tv * TAU) / 4;
                        ctx.beginPath();
                        ctx.moveTo(Math.cos(ta) * (rE * 0.52), Math.sin(ta) * (rE * 0.52));
                        ctx.lineTo(Math.cos(ta) * (rE + 16 + windupE * 14), Math.sin(ta) * (rE + 16 + windupE * 14));
                        ctx.stroke();
                    }
                }
                ctx.strokeStyle = windupE > 0 ? 'rgba(242, 204, 120, 0.72)' : 'rgba(214, 166, 94, 0.48)';
                ctx.lineWidth = 1.8;
                ctx.beginPath();
                ctx.arc(0, 0, rE * (windupE > 0 ? 0.90 - windupE * 0.44 : 0.60 + pE * 0.14), 0, TAU);
                ctx.stroke();
            } else if (this.kind === 'catacomb') {
                /* Riveted Iron Floor-Grate Furnace Vent glowing from underfloor coals */
                var flareBoost = this.flareGlow > 0 ? this.flareGlow / 38 : 0;
                var cGrd = ctx.createRadialGradient(0, 0, 4, 0, 0, rE);
                cGrd.addColorStop(0, windupE > 0 || flareBoost > 0 ? 'rgba(255, 232, 145, 0.92)' : 'rgba(255, 178, 72, 0.68)');
                cGrd.addColorStop(0.62, 'rgba(218, 72, 24, 0.34)');
                cGrd.addColorStop(1, 'rgba(0, 0, 0, 0)');
                ctx.fillStyle = cGrd;
                ctx.beginPath();
                ctx.arc(0, 0, rE, 0, TAU);
                ctx.fill();

                ctx.strokeStyle = '#24191c';
                ctx.lineWidth = 4.6;
                for (var gBar = -2; gBar <= 2; gBar++) {
                    var gOff = gBar * rE * 0.26;
                    var gSpan = Math.sqrt(Math.max(0, (rE * 0.82) * (rE * 0.82) - gOff * gOff));
                    ctx.beginPath();
                    ctx.moveTo(-gSpan, gOff);
                    ctx.lineTo(gSpan, gOff);
                    ctx.stroke();
                }
                ctx.strokeStyle = windupE > 0 ? '#ffd166' : '#a6704e';
                ctx.lineWidth = 3.6;
                ctx.beginPath();
                ctx.arc(0, 0, rE * 0.84, 0, TAU);
                ctx.stroke();
                ctx.strokeStyle = windupE > 0 ? 'rgba(255, 214, 120, 0.88)' : 'rgba(255, 176, 88, 0.52)';
                ctx.lineWidth = windupE > 0 ? 2.8 : 1.8;
                ctx.beginPath();
                ctx.arc(0, 0, rE * (windupE > 0 ? 0.96 - windupE * 0.45 : 0.88 + pE * 0.1), 0, TAU);
                ctx.stroke();
            } else {
                /* ASH HALLS: Scorched Ash-Ring Fumarole Crater + inhale pressure ring */
                ctx.fillStyle = 'rgba(18, 13, 14, 0.62)';
                ctx.beginPath();
                ctx.arc(0, 0, rE * 0.96, 0, TAU);
                ctx.fill();
                ctx.strokeStyle = 'rgba(168, 152, 146, 0.46)';
                ctx.lineWidth = 5;
                ctx.beginPath();
                ctx.arc(0, 0, rE * 0.92, 0, TAU);
                ctx.stroke();
                var fCore = ctx.createRadialGradient(0, 0, 3, 0, 0, rE * 0.80);
                fCore.addColorStop(0, windupE > 0 ? 'rgba(255, 228, 148, 0.95)' : 'rgba(255, 194, 110, 0.82)');
                fCore.addColorStop(0.52, 'rgba(225, 88, 36, 0.42)');
                fCore.addColorStop(1, 'rgba(30, 18, 18, 0)');
                ctx.fillStyle = fCore;
                ctx.beginPath();
                ctx.arc(0, 0, rE * 0.80, 0, TAU);
                ctx.fill();
                ctx.strokeStyle = windupE > 0 ? 'rgba(255, 210, 125, 0.85)' : 'rgba(255, 152, 78, 0.52)';
                ctx.lineWidth = windupE > 0 ? 3 : 2;
                ctx.beginPath();
                ctx.arc(0, 0, rE * (windupE > 0 ? 0.95 - windupE * 0.46 : 0.72 + pE * 0.16), 0, TAU);
                ctx.stroke();
            }
            ctx.restore();
            return;
        }
        if (this.kind === 'frost') {
            /* PINEHEARTH HOMESTEAD: Swirling Snowdrift Frost Pocket */
            var rF = this.radius;
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.fillStyle = 'rgba(130, 192, 240, ' + (0.11 + this.pulse * 0.05).toFixed(3) + ')';
            ctx.beginPath();
            ctx.arc(0, 0, rF, 0, TAU);
            ctx.fill();
            ctx.strokeStyle = 'rgba(182, 224, 255, ' + (0.36 + this.pulse * 0.14).toFixed(3) + ')';
            ctx.lineWidth = 2.2;
            ctx.setLineDash([12, 8]);
            ctx.beginPath();
            ctx.arc(0, 0, rF * 0.88, 0, TAU);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.rotate(this.timer * 0.004);
            for (var fk = 0; fk < 6; fk++) {
                var fa = (fk * TAU) / 6;
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.lineTo(Math.cos(fa) * rF * 0.42, Math.sin(fa) * rF * 0.42);
                ctx.stroke();
            }
            ctx.restore();
            return;
        }
        if (this.kind === 'glacier') {
            /* AURORA GLACIER VAULT: Thin-Ice Skating Rink / Cracked Geyser Pool */
            var rG = this.radius;
            var refreezing = (this.refreezeTimer20 || 0) > 0;
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.fillStyle = refreezing
                ? 'rgba(32, 92, 128, 0.22)'
                : 'rgba(116, 228, 255, ' + (0.12 + this.pulse * 0.05).toFixed(3) + ')';
            ctx.beginPath();
            ctx.arc(0, 0, rG, 0, TAU);
            ctx.fill();
            ctx.strokeStyle = refreezing
                ? 'rgba(122, 198, 228, 0.34)'
                : 'rgba(168, 244, 255, ' + (0.46 + this.pulse * 0.16).toFixed(3) + ')';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.arc(0, 0, rG, 0, TAU);
            ctx.stroke();
            if (refreezing) {
                var refProg = 1 - clamp(this.refreezeTimer20 / 420, 0, 1);
                ctx.strokeStyle = 'rgba(142, 245, 220, 0.52)';
                ctx.lineWidth = 2.6;
                ctx.beginPath();
                ctx.arc(0, 0, rG * 0.72, -Math.PI * 0.5, -Math.PI * 0.5 + TAU * refProg);
                ctx.stroke();
            } else {
                ctx.strokeStyle = 'rgba(210, 250, 255, 0.46)';
                ctx.lineWidth = 1.6;
                for (var gcr = 0; gcr < 5; gcr++) {
                    var gca = gcr * 1.25 + 0.3;
                    ctx.beginPath();
                    ctx.moveTo(0, 0);
                    ctx.lineTo(Math.cos(gca) * rG * 0.55, Math.sin(gca) * rG * 0.55);
                    ctx.lineTo(Math.cos(gca + 0.18) * rG * 0.88, Math.sin(gca + 0.18) * rG * 0.88);
                    ctx.stroke();
                }
            }
            ctx.restore();
            return;
        }
        if (this.kind === 'void') {
            /* NEBULA RUINS (Option 3): Hexagonal Spatial Distortion Lens (Dash across for Phase Slingshot!) */
            var rV = this.radius,
                pV = this.pulse;
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.fillStyle = 'rgba(22, 15, 34, 0.66)';
            ctx.strokeStyle = 'rgba(196, 152, 242, ' + (0.54 + pV * 0.24).toFixed(3) + ')';
            ctx.lineWidth = 3.0;
            ctx.beginPath();
            for (var sV = 0; sV < 6; sV++) {
                var aV = (sV * TAU) / 6 + Math.PI / 6;
                if (sV === 0) ctx.moveTo(Math.cos(aV) * rV, Math.sin(aV) * rV);
                else ctx.lineTo(Math.cos(aV) * rV, Math.sin(aV) * rV);
            }
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            var coreV = ctx.createRadialGradient(0, 0, 3, 0, 0, rV * 0.78);
            coreV.addColorStop(0, 'rgba(224, 178, 255, ' + (0.28 + pV * 0.16).toFixed(3) + ')');
            coreV.addColorStop(0.55, 'rgba(128, 76, 186, 0.18)');
            coreV.addColorStop(1, 'rgba(22, 15, 34, 0)');
            ctx.fillStyle = coreV;
            ctx.beginPath();
            ctx.arc(0, 0, rV * 0.78, 0, TAU);
            ctx.fill();

            ctx.strokeStyle = 'rgba(228, 198, 255, ' + (0.34 + pV * 0.20).toFixed(3) + ')';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.arc(0, 0, rV * (0.52 + pV * 0.12), 0, TAU);
            ctx.stroke();

            ctx.rotate(-this.timer * 0.012);
            ctx.strokeStyle = 'rgba(216, 180, 254, 0.50)';
            ctx.lineWidth = 1.6;
            for (var tV = 0; tV < 6; tV++) {
                var taV = (tV * TAU) / 6;
                ctx.beginPath();
                ctx.moveTo(Math.cos(taV) * rV * 0.30, Math.sin(taV) * rV * 0.30);
                ctx.lineTo(Math.cos(taV) * rV * 0.72, Math.sin(taV) * rV * 0.72);
                ctx.stroke();
            }
            ctx.restore();
            return;
        }
        if (this.kind !== 'spore' && this.kind !== 'mirror') {
            var c =
                this.kind === 'frost'
                    ? '#74b9ff'
                    : this.kind === 'storm'
                      ? '#a55eea'
                      : this.kind === 'void'
                        ? '#ff4d8d'
                        : this.kind === 'thorn'
                          ? '#62c370'
                          : this.kind === 'tide'
                            ? '#35b9c7'
                            : this.kind === 'glyph'
                              ? '#e0b84f'
                              : this.kind === 'mirror'
                                ? '#9ce7ff'
                                : this.kind === 'magma'
                                  ? '#ff6a32'
                                  : this.kind === 'gear'
                                    ? '#ffd36a'
                                    : this.kind === 'moon'
                                      ? '#c9d1ff'
                                      : this.kind === 'spore'
                                        ? '#b6e86b'
                                        : '#e67e22';
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.globalAlpha = 0.13 + this.pulse * 0.12;
            ctx.fillStyle = c;
            ctx.beginPath();
            ctx.arc(0, 0, this.radius, 0, TAU);
            ctx.fill();
            ctx.globalAlpha = 0.35;
            ctx.strokeStyle = c;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(0, 0, this.radius * (0.72 + this.pulse * 0.18), 0, TAU);
            ctx.stroke();
            if (this.kind === 'thorn') {
                ctx.rotate(this.timer * 0.003);
                for (var th = 0; th < 8; th++) {
                    ctx.rotate(TAU / 8);
                    ctx.beginPath();
                    ctx.moveTo(12, 0);
                    ctx.lineTo(this.radius * 0.72, -8);
                    ctx.lineTo(this.radius * 0.58, 8);
                    ctx.stroke();
                }
            } else if (this.kind === 'tide') {
                ctx.rotate(this.angle);
                for (var td = -2; td <= 2; td++) {
                    ctx.beginPath();
                    ctx.moveTo(-this.radius, td * 10);
                    ctx.quadraticCurveTo(
                        0,
                        td * 10 + Math.sin(this.timer * 0.06 + td) * 8,
                        this.radius,
                        td * 10,
                    );
                    ctx.stroke();
                }
            } else if (this.kind === 'glyph') {
                ctx.rotate(this.timer * 0.008);
                ctx.strokeRect(
                    -this.radius * 0.48,
                    -this.radius * 0.48,
                    this.radius * 0.96,
                    this.radius * 0.96,
                );
                ctx.rotate(Math.PI / 4);
                ctx.strokeRect(
                    -this.radius * 0.33,
                    -this.radius * 0.33,
                    this.radius * 0.66,
                    this.radius * 0.66,
                );
                ctx.fillStyle = c;
                ctx.font = '13px "Press Start 2P", monospace';
                ctx.textAlign = 'center';
                ctx.fillText('+M', 0, 5);
            } else if (this.kind === 'mirror') {
                ctx.rotate(this.timer * 0.012);
                ctx.beginPath();
                ctx.moveTo(0, -this.radius * 0.65);
                ctx.lineTo(this.radius * 0.55, this.radius * 0.4);
                ctx.lineTo(-this.radius * 0.55, this.radius * 0.4);
                ctx.closePath();
                ctx.stroke();
                ctx.beginPath();
                ctx.moveTo(0, -this.radius * 0.65);
                ctx.lineTo(0, this.radius * 0.4);
                ctx.moveTo(-this.radius * 0.55, this.radius * 0.4);
                ctx.lineTo(this.radius * 0.28, -this.radius * 0.12);
                ctx.moveTo(this.radius * 0.55, this.radius * 0.4);
                ctx.lineTo(-this.radius * 0.28, -this.radius * 0.12);
                ctx.stroke();
            } else if (this.kind === 'magma') {
                ctx.rotate(this.timer * 0.004);
                for (var mv = 0; mv < 7; mv++) {
                    ctx.rotate(TAU / 7);
                    ctx.beginPath();
                    ctx.moveTo(9, 0);
                    ctx.lineTo(this.radius * 0.48, -6);
                    ctx.lineTo(this.radius * 0.76, 2);
                    ctx.stroke();
                }
                ctx.fillStyle = '#ffb36f';
                ctx.beginPath();
                ctx.arc(0, 0, 7 + this.pulse * 6, 0, TAU);
                ctx.fill();
            } else if (this.kind === 'gear') {
                ctx.rotate(this.angle);
                for (var ge = 0; ge < 12; ge++) {
                    ctx.rotate(TAU / 12);
                    ctx.strokeRect(this.radius * 0.58, -5, 14, 10);
                }
                ctx.lineWidth = 4;
                ctx.beginPath();
                ctx.arc(0, 0, this.radius * 0.58, 0, TAU);
                ctx.stroke();
                ctx.beginPath();
                ctx.arc(0, 0, this.radius * 0.2, 0, TAU);
                ctx.stroke();
            } else if (this.kind === 'moon') {
                ctx.rotate(this.timer * 0.003);
                ctx.lineWidth = 5;
                ctx.beginPath();
                ctx.arc(0, 0, this.radius * 0.62, -1.2, 1.2);
                ctx.stroke();
                ctx.beginPath();
                ctx.arc(this.radius * 0.18, 0, this.radius * 0.48, 1.2, -1.2, true);
                ctx.stroke();
                for (var mw = 0; mw < 5; mw++) {
                    ctx.rotate(TAU / 5);
                    ctx.beginPath();
                    ctx.arc(this.radius * 0.78, 0, 2 + this.pulse * 2, 0, TAU);
                    ctx.stroke();
                }
            } else if (this.kind === 'spore') {
                for (var sp = 0; sp < 9; sp++) {
                    var spa = (sp * TAU) / 9 + this.timer * 0.002,
                        spr = this.radius * (0.25 + (sp % 3) * 0.2);
                    ctx.beginPath();
                    ctx.arc(Math.cos(spa) * spr, Math.sin(spa) * spr, 3 + (sp % 2) * 2, 0, TAU);
                    ctx.stroke();
                }
            } else {
                ctx.rotate(this.timer * 0.005);
                for (var i = 0; i < 4; i++) {
                    ctx.rotate(Math.PI / 2);
                    ctx.beginPath();
                    ctx.moveTo(14, 0);
                    ctx.lineTo(this.radius * 0.62, 0);
                    ctx.stroke();
                }
            }
            ctx.restore();
            return;
        }
        var charged = this.expansionBloom > 0,
            r = this.radius,
            p = this.pulse,
            t = this.timer;
        ctx.save();
        ctx.translate(this.x, this.y);
        var color =
            this.kind === 'spore' ? (charged ? '#73e9d8' : '#588ddd') : charged ? '#efade7' : '#b39ce9';
        var haze = ctx.createRadialGradient(0, 0, 2, 0, 0, r);
        haze.addColorStop(
            0,
            charged
                ? 'rgba(118,219,228,.19)'
                : this.kind === 'spore'
                  ? 'rgba(91,109,219,.18)'
                  : 'rgba(183,135,223,.13)',
        );
        haze.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = haze;
        ctx.fillRect(-r, -r, r * 2, r * 2);
        ctx.globalAlpha = 0.37 + p * 0.11;
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.setLineDash(charged ? [8, 5] : [3, 7]);
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, TAU);
        ctx.stroke();
        ctx.setLineDash([]);
        if (this.kind === 'spore') {
            for (var i = 0; i < 12; i++) {
                var a = (i * TAU) / 12 + t * 0.003,
                    rr = r * (0.26 + (i % 3) * 0.23);
                ctx.globalAlpha = 0.25 + (i % 3) * 0.09;
                ctx.fillStyle = charged ? '#a0f8f0' : i % 3 ? '#80c4ff' : '#b997ef';
                ctx.beginPath();
                ctx.arc(Math.cos(a) * rr, Math.sin(a) * rr, 2 + (i % 3), 0, TAU);
                ctx.fill();
            }
            ctx.globalAlpha = 0.75;
            expansionMushroom(ctx, 0, 8, 24, t * 0.002, charged ? 0.75 : 0.55);
        } else {
            ctx.globalAlpha = 0.61;
            ctx.save();
            ctx.rotate(this.angle + t * 0.008);
            ctx.strokeStyle = color;
            ctx.beginPath();
            ctx.moveTo(0, -r * 0.57);
            ctx.lineTo(r * 0.49, r * 0.29);
            ctx.lineTo(-r * 0.49, r * 0.29);
            ctx.closePath();
            ctx.moveTo(0, -r * 0.57);
            ctx.lineTo(0, r * 0.29);
            ctx.stroke();
            ctx.restore();
            var warning = !charged ? Math.max(0, ((t % 165) - 123) / 42) : 0;
            for (var spoke = 0; spoke < 4; spoke++) {
                var aa = this.angle + (spoke * TAU) / 4;
                ctx.strokeStyle = charged ? '#ffc3f6' : '#ddc7ff';
                ctx.globalAlpha = charged ? 0.47 : 0.12 + warning * 0.56;
                ctx.lineWidth = charged ? 2 : 1 + warning * 2;
                ctx.beginPath();
                ctx.moveTo(Math.cos(aa) * r * 0.64, Math.sin(aa) * r * 0.64);
                ctx.lineTo(Math.cos(aa) * (r + 15), Math.sin(aa) * (r + 15));
                ctx.stroke();
            }
        }
        if (charged) {
            ctx.globalAlpha = 0.82;
            ctx.strokeStyle = this.kind === 'spore' ? '#b4fff0' : '#ffdcfa';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(0, 0, r + 6, -Math.PI / 2, -Math.PI / 2 + (TAU * this.expansionBloom) / 420);
            ctx.stroke();
            ctx.globalAlpha = 0.9;
            ctx.fillStyle = this.kind === 'spore' ? '#bdfff3' : '#ffdcfa';
            ctx.font = '9px monospace';
            ctx.textAlign = 'center';
            ctx.fillText(this.kind === 'spore' ? 'MANA + LIFE' : 'REFRACT + REFLECT', 0, r + 21);
        }
        ctx.restore();
    };
});

/* === src/content/biomes/shifting-depths.js === */
/* Living chambers and shifting depths biomes */

/* --- src/content/biomes/living-chambers.js --- */
/* content/biomes/living-chambers.js — data, mechanics, and static art belong to this content family. */
'use strict';



function expansionCrystal(g, x, y, size, color, turn) {
        g.save();
        g.translate(x, y);
        g.rotate(turn || 0);
        g.fillStyle = color;
        g.strokeStyle = '#f8edff';
        g.lineWidth = 1.2;
        g.beginPath();
        g.moveTo(0, -size);
        g.lineTo(size * 0.36, -size * 0.34);
        g.lineTo(size * 0.22, size * 0.45);
        g.lineTo(-size * 0.24, size * 0.42);
        g.lineTo(-size * 0.38, -size * 0.26);
        g.closePath();
        g.fill();
        g.stroke();
        g.fillStyle = 'rgba(255,255,255,.36)';
        g.beginPath();
        g.moveTo(0, -size);
        g.lineTo(size * 0.06, size * 0.35);
        g.lineTo(-size * 0.24, size * 0.42);
        g.lineTo(-size * 0.38, -size * 0.26);
        g.closePath();
        g.fill();
        g.restore();
    }

function expansionMushroom(g, x, y, size, phase, alpha) {
        g.save();
        g.translate(x, y);
        g.globalAlpha *= alpha === undefined ? 1 : alpha;
        g.fillStyle = 'rgba(2,5,20,.6)';
        g.beginPath();
        g.ellipse(0, size * 0.52, size * 0.92, size * 0.29, 0, 0, TAU);
        g.fill();
        g.fillStyle = '#6091c7';
        g.beginPath();
        g.moveTo(-size * 0.1, -size * 0.08);
        g.lineTo(size * 0.11, -size * 0.08);
        g.quadraticCurveTo(size * 0.01, size * 0.33, size * 0.17, size * 0.56);
        g.lineTo(-size * 0.14, size * 0.56);
        g.quadraticCurveTo(-size * 0.03, size * 0.25, -size * 0.1, -size * 0.08);
        g.fill();
        g.strokeStyle = '#a4f4ff';
        g.lineWidth = Math.max(1, size * 0.022);
        g.beginPath();
        g.moveTo(-size * 0.78, -size * 0.07);
        g.quadraticCurveTo(-size * 0.7, -size * 0.85, 0, -size * 0.83);
        g.quadraticCurveTo(size * 0.69, -size * 0.84, size * 0.78, -size * 0.07);
        g.quadraticCurveTo(0, size * 0.19, -size * 0.78, -size * 0.07);
        g.closePath();
        g.fillStyle = '#275dd0';
        g.fill();
        g.stroke();
        g.fillStyle = '#2b90de';
        g.beginPath();
        g.ellipse(0, -size * 0.12, size * 0.73, size * 0.16, 0, 0, TAU);
        g.fill();
        g.strokeStyle = 'rgba(183,251,255,.55)';
        g.lineWidth = Math.max(1, size * 0.015);
        for (var i = -3; i <= 3; i++) {
            g.beginPath();
            g.moveTo(i * size * 0.17, -size * 0.16);
            g.lineTo(i * size * 0.07, size * 0.03);
            g.stroke();
        }
        g.fillStyle = '#b3fbff';
        for (var s = 0; s < 5; s++) {
            var a = s * 2.17 + phase,
                r = size * (0.22 + (s % 2) * 0.23);
            g.beginPath();
            g.ellipse(
                Math.cos(a) * r,
                -size * 0.38 + Math.sin(a) * size * 0.17,
                size * (s % 2 ? 0.046 : 0.07),
                size * 0.038,
                -0.2,
                0,
                TAU,
            );
            g.fill();
        }
        g.fillStyle = 'rgba(112,241,255,.23)';
        g.beginPath();
        g.ellipse(0, -size * 0.58, size * 0.29, size * 0.09, -0.17, 0, TAU);
        g.fill();
        g.restore();
    }

function expansionChargeField(field, frames) {
        field.expansionOriginalRadius = field.expansionOriginalRadius || field.radius;
        field.expansionBloom = frames;
        field.radius = Math.max(field.radius, field.kind === 'spore' ? 112 : 94);
        field.expansionHealClock = 0;
        addRing(field.x, field.y, field.kind === 'spore' ? '#72f3dd' : '#ffbbeb', field.radius + 24, 4);
    }

/* --- src/content/biomes/shifting-depths.js --- */
/* content/biomes/shifting-depths.js — data, mechanics, and static art belong to this content family. */
'use strict';



function isNewBiome172(kind) {
    return !!BIOME_172_ART[kind];
}

function biome172Hash(x, y) {
    var n = Math.sin(x * 127.1 + y * 311.7 + 71.83) * 43758.5453123;
    return n - Math.floor(n);
}

function biome172Glow(x, y, radius, inner) {
    if (!runtimeSettings.graphicsLighting) return;
    var sprite = biome172GlowSprites[inner];
    if (!sprite) {
        sprite = graphicsLightSprite(256, [[0,inner],[1,'rgba(0,0,0,0)']], 1);
        biome172GlowSprites[inner] = sprite;
    }
    ctx.drawImage(sprite, x-radius, y-radius, radius*2, radius*2);
}

function biome172Star(x, y, r, color) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x - r, y);
    ctx.lineTo(x + r, y);
    ctx.moveTo(x, y - r);
    ctx.lineTo(x, y + r);
    ctx.stroke();
}

function biome172GlassFlower(x, y, radius, bloom, phase, opacity) {
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha *= opacity === undefined ? 1 : opacity;
    ctx.fillStyle = '#44223b';
    ctx.strokeStyle = '#934d66';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(0, 20);
    ctx.quadraticCurveTo(-6, 5, 0, -2);
    ctx.stroke();
    for (var petal = 0; petal < 6; petal++) {
        ctx.save();
        ctx.rotate((petal * TAU) / 6 + phase);
        var spread = 0.34 + bloom * 0.66,
            reach = radius * spread;
        ctx.fillStyle = petal % 2 ? 'rgba(255,133,114,.24)' : 'rgba(255,197,132,.31)';
        ctx.strokeStyle = petal % 2 ? '#e88d99' : '#ffc897';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-reach * 0.33, -reach * 0.48);
        ctx.lineTo(0, -reach);
        ctx.lineTo(reach * 0.33, -reach * 0.48);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = 'rgba(255,224,175,.52)';
        ctx.beginPath();
        ctx.moveTo(0, -4);
        ctx.lineTo(0, -reach * 0.85);
        ctx.stroke();
        ctx.restore();
    }
    ctx.fillStyle = '#ffdb9b';
    ctx.beginPath();
    ctx.arc(0, 0, 4 + bloom * 2, 0, TAU);
    ctx.fill();
    ctx.restore();
}

function NewBiomeObstacle172(x, y, radius, kind, variant) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.kind = kind;
    this.variant = variant;
}

function NewBiomeProp172(x, y, kind, index) {
    this.x = x;
    this.y = y;
    this.kind = kind;
    this.exp172 = true;
    this.dead = false;
    this.id = '172-' + ++biome172EntitySerial;
    this.radius = kind === 'stormConductor' ? 26 : 25;
    this.color = kind === 'stormConductor' ? '#83f5ff' : '#ffba83';
    this.index = index;
    this.hits = 0;
    this.requiredHits = kind === 'stormConductor' ? 4 : 3;
    this.cooldown = 0;
    this.cooldownMax = kind === 'stormConductor' ? 180 : 480;
    this.pulse = index * 1.7;
    this.scanClock = 0;
}

function hitNewBiomeProp172(prop, source) {
    if (!prop || prop.dead || prop.cooldown > 0) return false;
    if (networkRole === 'guest' && prop.id !== undefined && typeof emitGuestPropHit === 'function') {
        emitGuestPropHit(prop.id);
    }
    prop.hits++;
    if (newBiomeMechanics) newBiomeMechanics.stats.charges++;
    addParticles(prop.x, prop.y - 8, prop.color, 4, 2.3);
    addFloat(
        prop.kind === 'stormConductor' ? 'CHARGE ' + prop.hits + '/4' : 'BLOOM ' + prop.hits + '/3',
        prop.x,
        prop.y - 53,
        prop.color,
    );
    if (prop.hits >= prop.requiredHits) triggerNewBiomeProp172(prop, true);
    return true;
}

function triggerNewBiomeProp172(prop, playerTriggered) {
    if (!prop || prop.dead || prop.cooldown > 0) return false;
    prop.hits = 0;
    prop.cooldown = prop.cooldownMax;
    if (networkRole === 'host') netWorldRevision++;
    if (playerTriggered !== false) gainBiomeResonance();
    if (networkRole === 'guest') {
        addRing(prop.x, prop.y, prop.kind === 'stormConductor' ? '#c8ffff' : '#ffd4a1', 125, 4);
        screenShake = Math.max(screenShake, 3);
        sfx('skill');
        return true;
    }
    if (prop.kind === 'stormConductor') {
        var target = closestEnemy(prop.x, prop.y, 680);
        if (target) chainLightning(prop, target, 8 * player.damageMultiplier(), 5, '#a8fbff', true);
        addRing(prop.x, prop.y, '#c8ffff', 140, 5);
        addParticles(prop.x, prop.y - 15, '#93f5ff', 16, 4.5);
        addFloat('SKY DISCHARGE', prop.x, prop.y - 60, '#a8fbff');
        for (var i = 0; i < bullets.length; i++)
            if (
                !bullets[i].dead &&
                !bullets[i].friendly &&
                withinRadius(bullets[i].x, bullets[i].y, prop.x, prop.y, 155)
            )
                bullets[i].dead = true;
    } else {
        explode(prop.x, prop.y, 92, 7 * player.damageMultiplier(), true, '#ffbd88', 'burn', false);
        spawnField(prop.x, prop.y, 115, 'emberglassShelter172', 360, {
            petalCharges: 18,
            spent: 0,
            shatter: false,
            bloomPropId: prop.id,
        });
        if (newBiomeMechanics) newBiomeMechanics.stats.shelters++;
        addFloat('PETAL SHELTER', prop.x, prop.y - 54, '#ffd4a1');
    }
    screenShake = Math.max(screenShake, 3);
    sfx('skill');
    return true;
}

function NewBiomeNode172(x, y, kind, index) {
    this.x = x;
    this.y = y;
    this.kind = kind;
    this.index = index;
    this.dead = false;
    this.radius = kind === 'sandGate172' ? 51 : 92;
    this.timer = 0;
    this.cooldown = 0;
}

function biome172SafeExit(x, y, angle) {
    var exit = { x: x, y: y };
    for (var tryExit = 0; tryExit < 16; tryExit++) {
        var turn = angle + (tryExit ? (Math.ceil(tryExit / 2) * (tryExit % 2 ? 1 : -1) * Math.PI) / 4 : 0),
            reach = tryExit < 8 ? 65 : 106;
        exit.x = clamp(x + Math.cos(turn) * reach, -ARENA_LIMIT + 30, ARENA_LIMIT - 30);
        exit.y = clamp(y + Math.sin(turn) * reach, -ARENA_LIMIT + 30, ARENA_LIMIT - 30);
        if (
            obstacles.every(function (o) {
                return !withinRadius(exit.x, exit.y, o.x, o.y, o.radius + 25);
            })
        )
            return exit;
    }
    return exit;
}

function createNewBiomeEncounter(biome, encounterWave) {
    newBiomeMechanics = null;
    if (!biome || !isNewBiome172(biome.hazard)) return false;
    var kind = biome.hazard;
    newBiomeMechanics = {
        kind: kind,
        age: 0,
        cycleAge: 0,
        phase: 'calm',
        front: null,
        gateLock: 0,
        portalTrails: [],
        eventCount: 0,
        washSparkClock: 0,
        resonanceClaims: {
            gatePairs: Object.create(null),
            shelterBuoys: Object.create(null),
        },
        stats: { charges: 0, gatesUsed: 0, waves: 0, enemyShotsWashed: 0, shelters: 0, resonanceGains: 0 },
    };
    // Spawn positions are readable and independent from viewport dimensions.
    var props = [
        [-345, -225],
        [330, 245],
        [-365, 330],
        [375, -360],
    ];
    var obstaclePoints = [
        [-645, -460],
        [650, 470],
        [-670, 525],
        [655, -530],
        [-140, -690],
        [125, 690],
    ];
    for (var ob = 0; ob < obstaclePoints.length; ob++) {
        var ox = obstaclePoints[ob][0],
            oy = obstaclePoints[ob][1],
            obstacleRadius = 40 + (ob % 3) * 7;
        if (!withinRadius(player.x, player.y, ox, oy, obstacleRadius + 45))
            obstacles.push(new NewBiomeObstacle172(ox, oy, obstacleRadius, kind, ob * 1.31));
    }
    if (kind === 'skycoil' || kind === 'emberglass') {
        for (var pr = 0; pr < props.length; pr++)
            biomeProps.push(
                new NewBiomeProp172(
                    props[pr][0],
                    props[pr][1],
                    kind === 'skycoil' ? 'stormConductor' : 'glassBloom',
                    pr,
                ),
            );
    } else if (kind === 'sundrift') {
        var gates = [
                [-340, -120],
                [360, 165],
                [-180, 430],
                [205, -445],
            ],
            nodes = [];
        for (var ga = 0; ga < gates.length; ga++) {
            var node = new NewBiomeNode172(gates[ga][0], gates[ga][1], 'sandGate172', ga);
            nodes.push(node);
            hazards.push(node);
        }
        nodes[0].twin = nodes[1];
        nodes[1].twin = nodes[0];
        nodes[2].twin = nodes[3];
        nodes[3].twin = nodes[2];
    } else {
        var buoys = [
            [-280, -185],
            [285, 200],
            [0, 435],
            [40, -450],
        ];
        for (var bu = 0; bu < buoys.length; bu++)
            hazards.push(new NewBiomeNode172(buoys[bu][0], buoys[bu][1], 'tideBuoy172', bu));
    }
    // Late waves do not make the scenery a bullet hose: enemy variety supplies pressure.
    return true;
}

function biome172Sheltered(x, y) {
    for (var i = 0; i < hazards.length; i++) {
        var h = hazards[i];
        if (!h.dead && h.kind === 'tideBuoy172' && withinRadius(x, y, h.x, h.y, h.radius - 7)) return true;
    }
    return false;
}

function biome172AwardResonance(label, x, y) {
    if (!newBiomeMechanics || !player) return;
    newBiomeMechanics.stats.resonanceGains++;
    gainBiomeResonance();
    addFloat(label, x, y - 58, currentBiome.accent);
    addRing(x, y, currentBiome.accent, 105, 3);
}

function biome172WitnessBuoys(front) {
    var s = newBiomeMechanics;
    if (!s || s.kind !== 'moontide') return;
    var witnesses = front.buoyWitnesses || (front.buoyWitnesses = Object.create(null));
    for (var i = 0; i < hazards.length; i++) {
        var buoy = hazards[i];
        if (buoy.kind !== 'tideBuoy172' || buoy.dead || s.resonanceClaims.shelterBuoys[buoy.index]) continue;
        var center = buoy.x * front.nx + buoy.y * front.ny,
            leadingEdge = center - buoy.radius - front.width,
            trailingEdge = center + buoy.radius + front.width,
            witness = witnesses[buoy.index];
        var anyInBuoy = false;
        forEachLivingPlayer(function (p) {
            if (withinRadius(p.x, p.y, buoy.x, buoy.y, buoy.radius - 7)) anyInBuoy = true;
        });
        if (front.position >= leadingEdge && front.position <= trailingEdge) {
            if (!witness) {
                witness = witnesses[buoy.index] = {
                    kept: front.lastPosition < leadingEdge && anyInBuoy,
                    finished: false,
                };
            } else if (!anyInBuoy)
                witness.kept = false;
        } else if (witness && !witness.finished && front.position > trailingEdge) {
            witness.finished = true;
            if (witness.kept && anyInBuoy) {
                s.resonanceClaims.shelterBuoys[buoy.index] = true;
                biome172AwardResonance('PEARL HARBOR', buoy.x, buoy.y);
            }
        }
    }
}

function updateNewBiomeMechanics(step, now) {
    var s = newBiomeMechanics;
    if (!s || !currentBiome || currentBiome.hazard !== s.kind || !player) return;
    s.age += step;
    s.cycleAge += step;
    s.gateLock = Math.max(0, s.gateLock - step);
    for (var pt = s.portalTrails.length - 1; pt >= 0; pt--) {
        s.portalTrails[pt].life -= step;
        if (s.portalTrails[pt].life <= 0) s.portalTrails.splice(pt, 1);
    }
    if (s.kind !== 'moontide') return;
    var interval = 540;
    if (s.phase === 'calm') {
        if (s.cycleAge < interval) return;
        s.cycleAge %= interval;
        s.phase = 'warning';
        var direction = s.eventCount % 2 ? -1 : 1,
            angle = -0.16;
        s.front = {
            phaseAge: 0,
            nx: Math.cos(angle) * direction,
            ny: Math.sin(angle) * direction,
            position: -1430,
            lastPosition: -1430,
            hitPlayer: false,
            hitEnemies: Object.create(null),
            width: 63,
        };
        addFloat('RISING TIDE', player.x, player.y - 70, currentBiome.accent);
        return;
    }
    var f = s.front;
    if (!f) {
        s.phase = 'calm';
        return;
    }
    f.phaseAge += step;
    if (s.phase === 'warning') {
        if (f.phaseAge < 66) return;
        s.phase = 'sweep';
        f.phaseAge = 0;
        s.eventCount++;
        s.stats.waves++;
    }
    f.lastPosition = f.position;
    f.position += 10.4 * step;
    if (!f.hitPlayers) f.hitPlayers = Object.create(null);
    forEachLivingPlayer(function (p) {
        var pid = p.netId || (p === mainPlayer ? 'local' : String(p.slot || 0));
        if (f.hitPlayers[pid]) return;
        var playerD = p.x * f.nx + p.y * f.ny - f.position;
        if (Math.abs(playerD) < f.width + p.radius) {
            f.hitPlayers[pid] = true;
            if (!p.isDashing && !biome172Sheltered(p.x, p.y)) {
                p.hit(1, 'moontide crest');
                p.x = clamp(p.x + f.nx * 22, -ARENA_LIMIT + p.radius, ARENA_LIMIT - p.radius);
                p.y = clamp(p.y + f.ny * 22, -ARENA_LIMIT + p.radius, ARENA_LIMIT - p.radius);
                if (typeof p.resolveObstacles === 'function') p.resolveObstacles();
            } else {
                addParticles(p.x, p.y, currentBiome.accent, 5, 2.4);
            }
        }
    });
    if (networkRole !== 'guest') {
        for (var ei = 0; ei < enemies.length; ei++) {
            var e = enemies[ei];
            if (e.dead || f.hitEnemies[e.id]) continue;
            var ed = e.x * f.nx + e.y * f.ny - f.position;
            if (Math.abs(ed) < f.width + e.radius) {
                f.hitEnemies[e.id] = true;
                damageEnemy(e, 2.5, {
                    direct: false,
                    silent: true,
                    knockback: 3,
                    angle: Math.atan2(f.ny, f.nx),
                });
                e.stun = Math.max(e.stun, 9);
            }
        }
    }
    biome172WitnessBuoys(f);
    if (networkRole !== 'guest') {
        var splashes = 0;
        for (var bi = 0; bi < bullets.length; bi++) {
            var b = bullets[bi];
            if (b.dead || b.friendly) continue;
            var bd = b.x * f.nx + b.y * f.ny - f.position;
            if (Math.abs(bd) < f.width + b.radius) {
                b.dead = true;
                s.stats.enemyShotsWashed++;
                if (splashes < 3) {
                    addParticles(b.x, b.y, '#a1fff0', 2, 1.7);
                    splashes++;
                }
            }
        }
    }
    if (f.position > 1500) {
        s.phase = 'calm';
        s.front = null;
        s.cycleAge = 0;
    }
}

function biome172PetalShatter(f) {
    if (f.shatter) return;
    f.shatter = true;
    addRing(f.x, f.y, '#ffe1b0', f.radius + 23, 4);
    addParticles(f.x, f.y, '#ffbd88', 13, 4.2);
    for (var shard = 0; shard < 10; shard++) {
        // Emission starts inside its own flower. Do not let the emitter swallow every shard.
        var visitedProps = {};
        if (f.bloomPropId) visitedProps['p' + f.bloomPropId] = true;
        bullets.push(
            new Bullet({
                x: f.x,
                y: f.y,
                angle: (shard * TAU) / 10 + 0.18,
                speed: 7.5,
                damage: 3.2 * player.damageMultiplier(),
                friendly: true,
                color: shard % 2 ? '#ffcfa0' : '#ff9d98',
                radius: 4,
                life: 62,
                pierce: 0,
                status: 'burn',
                type: 'shard',
                sourceId: 'emberglassGarden172',
                hitIds: visitedProps,
            }),
        );
    }
}

function drawNewBiomeFloor() {
    var kind = currentBiome && currentBiome.hazard;
    if (!isNewBiome172(kind)) return false;
    var art = BIOME_172_ART[kind],
        left = camera.x - 170,
        top = camera.y - 170,
        w = viewportWidth / currentZoom + 340,
        h = viewportHeight / currentZoom + 340,
        t = 0;
    ctx.save();
    var ground = ctx.createLinearGradient(left, top, left + w * 0.75, top + h);
    ground.addColorStop(0, art.tileB);
    ground.addColorStop(0.58, art.tileA);
    ground.addColorStop(1, currentBiome.floor);
    ctx.fillStyle = ground;
    ctx.fillRect(left, top, w, h);
    if (kind === 'skycoil') drawSkycoilFloor172(left, top, w, h, t);
    else if (kind === 'sundrift') drawSundriftFloor172(left, top, w, h, t);
    else if (kind === 'moontide') drawMoontideFloor172(left, top, w, h, t);
    else drawEmberglassFloor172(left, top, w, h, t);
    drawDungeonWalls(art);
    ctx.restore();
    return true;
}

function drawSkycoilFloor172(left, top, w, h, t) {
    var cell = 240;
    for (var gx = Math.floor(left / cell) * cell; gx < left + w + cell; gx += cell) {
        for (var gy = Math.floor(top / cell) * cell; gy < top + h + cell; gy += cell) {
            var seed = biome172Hash(gx / cell, gy / cell);
            ctx.fillStyle = 'rgba(27,52,70,.67)';
            ctx.strokeStyle = 'rgba(81,111,132,.30)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(gx + 10, gy + 40);
            ctx.lineTo(gx + 54, gy + 12);
            ctx.lineTo(gx + cell - 17, gy + 22);
            ctx.lineTo(gx + cell - 7, gy + cell - 34);
            ctx.lineTo(gx + cell - 61, gy + cell - 13);
            ctx.lineTo(gx + 19, gy + cell - 25);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.strokeStyle = 'rgba(185,135,91,.29)';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(gx + 21, gy + 83);
            ctx.lineTo(gx + 84, gy + 83);
            ctx.lineTo(gx + 84, gy + 129);
            ctx.lineTo(gx + 158, gy + 129);
            ctx.lineTo(gx + 158, gy + cell - 20);
            ctx.stroke();
            ctx.strokeStyle = 'rgba(109,222,234,.12)';
            ctx.lineWidth = 1;
            ctx.stroke();
            ctx.fillStyle = 'rgba(206,166,115,.32)';
            for (var rivet = 0; rivet < 3; rivet++) {
                ctx.beginPath();
                ctx.arc(gx + 31 + rivet * 68, gy + 31, 2.5, 0, TAU);
                ctx.fill();
            }
            if (seed > 0.59) {
                ctx.fillStyle = 'rgba(6,14,24,.56)';
                ctx.beginPath();
                ctx.ellipse(gx + 122, gy + 194, 55, 18, 0.2, 0, TAU);
                ctx.fill();
                ctx.strokeStyle = 'rgba(171,207,219,.21)';
                ctx.lineWidth = 2;
                for (var grate = 0; grate < 4; grate++) {
                    ctx.beginPath();
                    ctx.moveTo(gx + 83 + grate * 22, gy + 183);
                    ctx.lineTo(gx + 79 + grate * 22, gy + 204);
                    ctx.stroke();
                }
            }
        }
    }

}

function drawSundriftFloor172(left, top, w, h, t) {
    for (var dune = Math.floor((top - 260) / 255) * 255; dune < top + h + 260; dune += 255) {
        ctx.beginPath();
        ctx.moveTo(left - 100, dune);
        for (var x = left - 100; x <= left + w + 110; x += 50)
            ctx.lineTo(x, dune + Math.sin(x * 0.004 + dune * 0.0047) * 49);
        for (x = left + w + 110; x >= left - 100; x -= 50)
            ctx.lineTo(x, dune + 132 + Math.sin(x * 0.0041 + dune * 0.0047) * 37);
        ctx.closePath();
        ctx.fillStyle = 'rgba(145,96,52,.25)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(232,168,107,.25)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(left - 100, dune);
        for (x = left - 100; x <= left + w + 110; x += 50)
            ctx.lineTo(x, dune + Math.sin(x * 0.004 + dune * 0.0047) * 49);
        ctx.stroke();
        for (var ripple = 1; ripple < 4; ripple++) {
            ctx.strokeStyle = 'rgba(230,176,128,.09)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(left - 100, dune + ripple * 15);
            for (x = left - 100; x <= left + w + 110; x += 60)
                ctx.lineTo(x, dune + ripple * 15 + Math.sin(x * 0.004 + dune * 0.0047 + ripple * 0.11) * 48);
            ctx.stroke();
        }
    }
    var cell = 360;
    for (var gx = Math.floor((left - cell) / cell) * cell; gx < left + w + cell; gx += cell)
        for (var gy = Math.floor((top - cell) / cell) * cell; gy < top + h + cell; gy += cell) {
            var seed = biome172Hash(gx / cell, gy / cell),
                cx = gx + 90 + seed * 160,
                cy = gy + 90 + biome172Hash(gy / cell, gx / cell) * 145;
            if (!isWorldVisible(cx, cy, 145)) continue;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate((seed - 0.5) * 0.3);
            ctx.fillStyle = '#6e4c3f';
            ctx.strokeStyle = 'rgba(202,149,103,.35)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(-63, 24);
            ctx.lineTo(-53, -28);
            ctx.lineTo(43, -31);
            ctx.lineTo(66, 23);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#966946';
            ctx.beginPath();
            ctx.moveTo(-53, -28);
            ctx.lineTo(-37, -42);
            ctx.lineTo(33, -47);
            ctx.lineTo(43, -31);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = 'rgba(255,201,133,.46)';
            ctx.lineWidth = 1.3;
            for (var glyph = -1; glyph <= 1; glyph++) {
                ctx.beginPath();
                ctx.moveTo(glyph * 27 - 4, -14);
                ctx.lineTo(glyph * 27 + 5, -5);
                ctx.lineTo(glyph * 27 - 4, 3);
                ctx.stroke();
            }
            ctx.fillStyle = 'rgba(245,204,146,.14)';
            ctx.beginPath();
            ctx.ellipse(5, 29, 83, 17, 0, 0, TAU);
            ctx.fill();
            if (seed > 0.7) {
                ctx.strokeStyle = 'rgba(229,208,177,.22)';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(0, -7, 12, 0.3, Math.PI * 1.2);
                ctx.stroke();
            }
            ctx.restore();
        }
}

function drawMoontideFloor172(left, top, w, h, t) {
    for (var band = Math.floor((top - 190) / 240) * 240; band < top + h + 220; band += 240) {
        ctx.fillStyle = 'rgba(7,52,71,.41)';
        ctx.beginPath();
        ctx.moveTo(left - 80, band);
        for (var x = left - 80; x <= left + w + 90; x += 55)
            ctx.lineTo(x, band + Math.sin(x * 0.006 + band * 0.002) * 28);
        for (x = left + w + 90; x >= left - 80; x -= 55)
            ctx.lineTo(x, band + 140 + Math.sin(x * 0.0053 + band * 0.002) * 30);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(159,235,222,.14)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(left - 80, band);
        for (x = left - 80; x <= left + w + 90; x += 55)
            ctx.lineTo(x, band + Math.sin(x * 0.006 + band * 0.002) * 25);
        ctx.stroke();
    }
    var cell = 370;
    for (var gx = Math.floor((left - cell) / cell) * cell; gx < left + w + cell; gx += cell)
        for (var gy = Math.floor((top - cell) / cell) * cell; gy < top + h + cell; gy += cell) {
            var seed = biome172Hash(gx / cell, gy / cell),
                cx = gx + 94 + seed * 140,
                cy = gy + 80 + biome172Hash(gy / cell, gx / cell) * 163;
            if (!isWorldVisible(cx, cy, 150)) continue;
            ctx.fillStyle = 'rgba(68,106,117,.35)';
            ctx.strokeStyle = 'rgba(106,170,171,.32)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.ellipse(cx, cy, 84, 33, -0.23, 0, TAU);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = 'rgba(165,220,183,.23)';
            for (var lily = 0; lily < 3; lily++) {
                var lx = cx - 47 + lily * 39,
                    ly = cy - 4 + Math.sin(lily + seed) * 14;
                ctx.beginPath();
                ctx.arc(lx, ly, 12 + lily * 3, 0.2, TAU - 0.4);
                ctx.lineTo(lx, ly);
                ctx.fill();
            }
            if (seed > 0.5) {
                ctx.strokeStyle = 'rgba(170,214,204,.35)';
                ctx.lineWidth = 2;
                for (var reed = 0; reed < 4; reed++) {
                    ctx.beginPath();
                    ctx.moveTo(cx + 50 + reed * 6, cy + 5);
                    ctx.quadraticCurveTo(
                        cx + 33 + reed * 8,
                        cy - 24,
                        cx + 49 + reed * 8 + Math.sin(t * 0.012 + reed) * 3,
                        cy - 49 - reed * 3,
                    );
                    ctx.stroke();
                }
            }

        }
}

function drawEmberglassFloor172(left, top, w, h, t) {
    for (var root = Math.floor((top - 200) / 280) * 280; root < top + h + 240; root += 280) {
        ctx.strokeStyle = 'rgba(10,5,17,.41)';
        ctx.lineWidth = 42;
        ctx.beginPath();
        ctx.moveTo(left - 100, root);
        for (var x = left - 100; x <= left + w + 110; x += 80)
            ctx.lineTo(x, root + Math.sin(x * 0.006 + root * 0.003) * 49);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(165,78,101,.17)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(left - 100, root - 9);
        for (x = left - 100; x <= left + w + 110; x += 80)
            ctx.lineTo(x, root - 9 + Math.sin(x * 0.006 + root * 0.003) * 49);
        ctx.stroke();
    }
    var cell = 300;
    for (var gx = Math.floor((left - cell) / cell) * cell; gx < left + w + cell; gx += cell)
        for (var gy = Math.floor((top - cell) / cell) * cell; gy < top + h + cell; gy += cell) {
            var seed = biome172Hash(gx / cell, gy / cell),
                cx = gx + 70 + seed * 160,
                cy = gy + 83 + biome172Hash(gy / cell, gx / cell) * 141;
            if (!isWorldVisible(cx, cy, 145)) continue;
            ctx.fillStyle = 'rgba(89,40,65,.27)';
            ctx.strokeStyle = 'rgba(155,80,107,.23)';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.moveTo(cx - 80, cy);
            ctx.lineTo(cx - 27, cy - 42);
            ctx.lineTo(cx + 69, cy - 22);
            ctx.lineTo(cx + 89, cy + 20);
            ctx.lineTo(cx - 15, cy + 43);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            biome172Glow(cx, cy - 20, 87, 'rgba(251,136,87,.065)');
            if (seed < 0.68) {
                biome172GlassFlower(cx - 11, cy - 5, 29 + seed * 28, 0.62, seed * 6, 0.62);
                biome172GlassFlower(cx + 39, cy + 14, 17 + seed * 12, 0.4, seed * 6 + 1, 0.43);
            } else {
                ctx.strokeStyle = 'rgba(218,150,133,.22)';
                ctx.lineWidth = 1.4;
                for (var shard = 0; shard < 4; shard++) {
                    var sx = cx - 42 + shard * 25,
                        sy = cy + Math.sin(shard * 2 + seed) * 17;
                    ctx.beginPath();
                    ctx.moveTo(sx, sy - 9);
                    ctx.lineTo(sx + 7, sy);
                    ctx.lineTo(sx, sy + 11);
                    ctx.lineTo(sx - 5, sy);
                    ctx.closePath();
                    ctx.stroke();
                }
            }
        }
}

function drawBiome172Front() {
    var s = newBiomeMechanics;
    if (!s || s.kind !== 'moontide' || !s.front || currentBiome.hazard !== s.kind) return;
    var f = s.front,
        nx = f.nx,
        ny = f.ny,
        tangentX = -ny,
        tangentY = nx;
    ctx.save();
    if (s.phase === 'warning') {
        // Edge chevrons and a quiet arena wash announce the moving curtain before contact.
        ctx.globalAlpha = 0.04 + Math.sin(f.phaseAge * 0.15) * 0.014;
        ctx.fillStyle = '#8de7e0';
        ctx.fillRect(-ARENA_LIMIT, -ARENA_LIMIT, ARENA_LIMIT * 2, ARENA_LIMIT * 2);
        ctx.globalAlpha = 0.4;
        ctx.strokeStyle = '#b0ffec';
        ctx.lineWidth = 2;
        for (var arrow = -4; arrow <= 4; arrow++) {
            var ax = -nx * 880 + tangentX * arrow * 170,
                ay = -ny * 880 + tangentY * arrow * 170;
            ctx.beginPath();
            ctx.moveTo(ax - tangentX * 10 - nx * 10, ay - tangentY * 10 - ny * 10);
            ctx.lineTo(ax, ay);
            ctx.lineTo(ax + tangentX * 10 - nx * 10, ay + tangentY * 10 - ny * 10);
            ctx.stroke();
        }
    } else {
        var cx = nx * f.position,
            cy = ny * f.position,
            spread = ARENA_LIMIT * 1.7;
        ctx.translate(cx, cy);
        ctx.rotate(Math.atan2(ny, nx));
        var curtain = ctx.createLinearGradient(-f.width, 0, f.width, 0);
        curtain.addColorStop(0, 'rgba(93,212,214,0)');
        curtain.addColorStop(0.62, 'rgba(80,211,209,.16)');
        curtain.addColorStop(0.88, 'rgba(174,251,230,.24)');
        curtain.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = curtain;
        ctx.fillRect(-f.width, -spread, f.width * 2, spread * 2);
        for (var ribbon = 0; ribbon < 3; ribbon++) {
            ctx.strokeStyle = 'rgba(181,255,238,' + (0.15 + ribbon * 0.1) + ')';
            ctx.lineWidth = ribbon === 2 ? 2.3 : 1.3;
            ctx.beginPath();
            for (var y = -spread; y <= spread; y += 26) {
                var waveX =
                    (ribbon - 1) * 17 +
                    Math.sin(y * 0.021 + f.phaseAge * 0.075 + ribbon) * 10;
                if (y === -spread) ctx.moveTo(waveX, y);
                else ctx.lineTo(waveX, y);
            }
            ctx.stroke();
        }
        ctx.fillStyle = '#c2ffee';
        ctx.globalAlpha = 0.47;
        for (var droplet = 0; droplet < 30; droplet++) {
            var dy = -spread + (droplet * spread * 2) / 30 + Math.sin(droplet * 3.1 + f.phaseAge * 0.07) * 6,
                dx = Math.sin(droplet * 1.7 + f.phaseAge * 0.08) * 25;
            ctx.beginPath();
            ctx.ellipse(dx, dy, 4, 1.6, 0, 0, TAU);
            ctx.fill();
        }
    }
    ctx.restore();
}

function drawNewBiomeWeather(front) {
    var kind = currentBiome && currentBiome.hazard;
    if (!isNewBiome172(kind)) return false;
    var w = viewportWidth / currentZoom,
        h = viewportHeight / currentZoom,
        t = visualTick;
    var count = front ? (kind === 'skycoil' ? 35 : 24) : 14;
    ctx.save();
    ctx.lineCap = 'round';
    for (var i = 0; i < count; i++) {
        var salt = i * 97.71 + (front ? 181 : 0),
            speedX = kind === 'sundrift' ? 1.15 : kind === 'skycoil' ? 0.52 : 0.18,
            speedY = kind === 'skycoil' ? 2.7 : kind === 'emberglass' ? -0.39 : -0.12,
            x = camera.x + ((((salt * 2.37 + t * speedX) % (w + 120)) + w + 120) % (w + 120)) - 60,
            y = camera.y + ((((salt * 3.59 + t * speedY) % (h + 120)) + h + 120) % (h + 120)) - 60;
        ctx.globalAlpha = (front ? 0.25 : 0.09) + (i % 4) * 0.043;
        ctx.strokeStyle =
            kind === 'skycoil'
                ? '#bad9ed'
                : kind === 'sundrift'
                  ? '#f4c894'
                  : kind === 'moontide'
                    ? '#adfbe8'
                    : '#ffbd93';
        ctx.fillStyle = ctx.strokeStyle;
        ctx.lineWidth = 1;
        if (kind === 'skycoil' || kind === 'sundrift') {
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x - (kind === 'skycoil' ? 4 : 8), y + (kind === 'skycoil' ? 12 : 2));
            ctx.stroke();
        } else if (kind === 'moontide' && i % 4 === 0) biome172Star(x, y, front ? 2.7 : 1.8, ctx.strokeStyle);
        else {
            ctx.beginPath();
            ctx.arc(x + Math.sin(t * 0.014 + i) * 5, y, 1.1 + (i % 3) * 0.5, 0, TAU);
            ctx.fill();
        }
    }
    ctx.restore();
    return true;
}

function drawNewBiomeAtmosphere() {
    var kind = currentBiome && currentBiome.hazard;
    if (!isNewBiome172(kind)) return false;
    var w = viewportWidth,
        h = viewportHeight,
        px = player ? (player.x - camera.x) * currentZoom : w * 0.5,
        py = player ? (player.y - camera.y) * currentZoom : h * 0.5;
    ctx.save();
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    var haze = ctx.createLinearGradient(0, 0, w, h);
    haze.addColorStop(
        0,
        kind === 'skycoil'
            ? 'rgba(83,131,176,.09)'
            : kind === 'sundrift'
              ? 'rgba(225,155,100,.075)'
              : kind === 'moontide'
                ? 'rgba(48,151,170,.09)'
                : 'rgba(169,63,116,.095)',
    );
    haze.addColorStop(1, 'rgba(8,3,20,.08)');
    ctx.fillStyle = haze;
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'screen';
    var lightScale172 = clamp(currentZoom / 0.75, 0.45, 1.25) * (w < 640 ? 0.76 : 1),
        lampR172 = Math.round(260 * lightScale172),
        propR172 = Math.round(145 * lightScale172);
    var lamp = ctx.createRadialGradient(px, py, 6, px, py, lampR172);
    lamp.addColorStop(
        0,
        kind === 'moontide'
            ? 'rgba(192,242,220,.13)'
            : kind === 'skycoil'
              ? 'rgba(132,207,232,.11)'
              : 'rgba(255,196,143,.13)',
    );
    lamp.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = lamp;
    ctx.fillRect(px - lampR172, py - lampR172, lampR172 * 2, lampR172 * 2);
    var lamps = kind === 'moontide' ? hazards : biomeProps;
    for (var i = 0; i < lamps.length; i++) {
        var prop = lamps[i];
        if (prop.dead || prop.cooldown > 0) continue;
        var lx = (prop.x - camera.x) * currentZoom,
            ly = (prop.y - camera.y) * currentZoom;
        if (lx < -propR172 || ly < -propR172 || lx > w + propR172 || ly > h + propR172) continue;
        biome172Glow(
            lx,
            ly - 8,
            propR172,
            kind === 'skycoil'
                ? 'rgba(92,206,245,.15)'
                : kind === 'moontide'
                  ? 'rgba(135,234,204,.17)'
                  : 'rgba(255,163,102,.15)',
        );
    }
    ctx.globalCompositeOperation = 'source-over';
    var vignette = ctx.createRadialGradient(
        w * 0.5,
        h * 0.48,
        Math.min(w, h) * 0.17,
        w * 0.5,
        h * 0.48,
        Math.max(w, h) * 0.77,
    );
    vignette.addColorStop(0, 'rgba(0,0,0,0)');
    vignette.addColorStop(1, 'rgba(2,3,16,.33)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
    return true;
}

function newBiomeMechanicSnapshot172() {
    var s = newBiomeMechanics;
    return s && currentBiome.hazard === s.kind
        ? {
              biome: s.kind,
              age: s.age,
              phase: s.phase,
              eventCount: s.eventCount,
              frontPosition: s.front ? s.front.position : null,
              gateLock: s.gateLock,
              resonanceClaims: {
                  gatePairs: Object.keys(s.resonanceClaims.gatePairs).length,
                  shelterBuoys: Object.keys(s.resonanceClaims.shelterBuoys).length,
              },
              props: biomeProps
                  .filter(function (p) {
                      return p.exp172;
                  })
                  .map(function (p) {
                      return { kind: p.kind, x: p.x, y: p.y, hits: p.hits, cooldown: p.cooldown };
                  }),
              nodes: hazards
                  .filter(function (h) {
                      return h instanceof NewBiomeNode172;
                  })
                  .map(function (h) {
                      return { kind: h.kind, x: h.x, y: h.y, cooldown: h.cooldown, radius: h.radius };
                  }),
              stats: Object.assign({}, s.stats),
          }
        : null;
}

function drawWayfarerPearl(b) {
    ctx.fillStyle = '#fbf7ff';
    ctx.beginPath();
    ctx.arc(0, 0, b.radius, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = b.color;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, b.radius + 3, b.age * 0.04, b.age * 0.04 + Math.PI * 1.4);
    ctx.stroke();
    ctx.globalAlpha *= 0.62;
    ctx.fillStyle = b.color;
    ctx.beginPath();
    ctx.arc(-8, -2, 2, 0, TAU);
    ctx.arc(-12, 2, 1.4, 0, TAU);
    ctx.fill();
}

function drawBiome172Telegraphs() {
    var kind = currentBiome && currentBiome.hazard;
    if (!isNewBiome172(kind)) return;
    {
        if (kind === 'sundrift' || kind === 'moontide') drawBiome172Front();
        if (runtimeSettings.graphicsAmbient && kind === 'sundrift' && newBiomeMechanics) {
            for (var pt = 0; pt < newBiomeMechanics.portalTrails.length; pt++) {
                var trail = newBiomeMechanics.portalTrails[pt];
                ctx.save();
                ctx.globalAlpha = (trail.life / 24) * 0.33;
                ctx.strokeStyle = '#ffdfb0';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(trail.x, trail.y);
                ctx.quadraticCurveTo(
                    (trail.x + trail.tx) / 2,
                    (trail.y + trail.ty) / 2 - 80,
                    trail.tx,
                    trail.ty,
                );
                ctx.stroke();
                ctx.restore();
            }
        }
    }

}

function drawNewBiomeFloorAmbient183() {
    var kind=currentBiome && currentBiome.hazard;
    if (!runtimeSettings.graphicsAmbient || !isNewBiome172(kind)) return;
    var left=camera.x-170,top=camera.y-170,w=viewportWidth/currentZoom+340,h=viewportHeight/currentZoom+340,t=visualTick;
    ctx.save();
    if (kind==='skycoil') {
        var cell=240;
        ctx.lineWidth=1;
        for(var gx=Math.floor(left/cell)*cell;gx<left+w+cell;gx+=cell)
            for(var gy=Math.floor(top/cell)*cell;gy<top+h+cell;gy+=cell) {
                var seed=biome172Hash(gx/cell,gy/cell);
                ctx.strokeStyle='rgba(109,222,234,'+(.08+.07*Math.sin(t*.018+seed*12))+')';
                ctx.beginPath();ctx.moveTo(gx+21,gy+83);ctx.lineTo(gx+84,gy+83);ctx.lineTo(gx+84,gy+129);ctx.lineTo(gx+158,gy+129);ctx.lineTo(gx+158,gy+cell-20);ctx.stroke();
            }
        if(runtimeSettings.graphicsLighting)for(var cloud=0;cloud<3;cloud++) {
            var cy=top+h*(cloud+.5)/3,cx=left+((t*.27+cloud*349)%(w+220))-70;
            biome172Glow(cx,cy,220,'rgba(94,140,173,.05)');
        }
    } else if(kind==='moontide') {
        for(var band=Math.floor((top-190)/240)*240;band<top+h+220;band+=240) {
            ctx.lineWidth=1;
            for(var ripple=0;ripple<3;ripple++) {
                ctx.strokeStyle=ripple?'rgba(117,209,212,.08)':'rgba(159,235,222,.14)';
                ctx.beginPath();ctx.moveTo(left-80,band+ripple*24);
                for(var x=left-80;x<=left+w+90;x+=55)ctx.lineTo(x,band+ripple*24+Math.sin(x*.006+band*.002+t*.009+ripple*.5)*25);
                ctx.stroke();
            }
        }
        var cell=370;
        for(var gx=Math.floor((left-cell)/cell)*cell;gx<left+w+cell;gx+=cell)
            for(var gy=Math.floor((top-cell)/cell)*cell;gy<top+h+cell;gy+=cell) {
                var seed=biome172Hash(gx/cell,gy/cell),cx=gx+94+seed*140,cy=gy+80+biome172Hash(gy/cell,gx/cell)*163;
                if(!isWorldVisible(cx,cy,150))continue;
                ctx.globalAlpha=.18+Math.sin(t*.026+seed*8)*.1;
                biome172Star(cx-66,cy-32,3,'#b8f9ec');
            }
    }
    ctx.restore();
}

function biome183LightingPalette(kind) {
    if(kind==='skycoil')return {lamp:'rgba(132,207,232,.11)',prop:'rgba(92,206,245,.15)',haze:'rgba(83,131,176,.09)'};
    if(kind==='sundrift')return {lamp:'rgba(255,196,143,.13)',prop:'rgba(255,163,102,.15)',haze:'rgba(225,155,100,.075)'};
    if(kind==='moontide')return {lamp:'rgba(192,242,220,.13)',prop:'rgba(135,234,204,.17)',haze:'rgba(48,151,170,.09)'};
    if(kind==='emberglass')return {lamp:'rgba(255,196,143,.13)',prop:'rgba(255,163,102,.15)',haze:'rgba(169,63,116,.095)'};
    return null;
}

DKBoot.add(99, "shifting-depths", function () {
(BIOME_172_DEFS = [
    {
        name: 'THUNDERHEAD CAUSEWAY',
        floor: '#162944',
        grid: '#2f4d6e',
        edge: '#7092b8',
        accent: '#96f7ff',
        hazard: 'skycoil',
        prop: 'stormConductor',
        resonance: 'OVERCHARGE',
        enemy: 'arcSkimmer',
        enemy2: 'coilSentinel',
        expansion: '1.7.2',
        inspiration: 'Martian Conduit Plating; reactive arena scenery',
        source: 'https://terraria.wiki.gg/wiki/Martian_Conduit_Plating',
        mechanic:
            'Charge copper conductors with four hits. Their lightning hunts enemies; nearby hostile shots also feed the charge. Watch each pylon refill.',
    },
    {
        name: 'SUNDRIFT VAULT',
        floor: '#241a25',
        grid: '#674632',
        edge: '#b47d4f',
        accent: '#ffd39c',
        hazard: 'sundrift',
        prop: 'sandGate',
        resonance: 'SECOND HAND',
        enemy: 'duneStalker',
        enemy2: 'mirageArcher',
        expansion: '1.7.2',
        inspiration: 'Terraria Sandstorm; spatial escape routes',
        source: 'https://terraria.wiki.gg/wiki/Sandstorm',
        mechanic:
            'Dash through a glowing arch to blink to its twin. The drifting sand is harmless; use the paired arches to escape or reposition.',
    },
    {
        name: 'MOONTIDE RESERVOIR',
        floor: '#133452',
        grid: '#246282',
        edge: '#56acc4',
        accent: '#b8fff6',
        hazard: 'moontide',
        prop: 'tideBuoy',
        resonance: 'UNDERTOW',
        enemy: 'tideSkater',
        enemy2: 'pearlSentry',
        expansion: '1.7.2',
        inspiration: 'Terraria Ocean and pearlescent Shimmer',
        source: 'https://terraria.wiki.gg/wiki/Shimmer',
        mechanic:
            'Luminous tide fronts wash hostile shots away. Shelter in the pearl buoys or dash the crest; sheltered water slowly restores mana.',
    },
    {
        name: 'EMBERGLASS ORCHARD',
        floor: '#28182e',
        grid: '#5e2f4c',
        edge: '#a35878',
        accent: '#ffc999',
        hazard: 'emberglass',
        prop: 'glassBloom',
        resonance: 'ASHFIRE',
        enemy: 'glassMoth',
        enemy2: 'theBubble',
        expansion: '1.7.2',
        inspiration: 'Terraria glowing crystals; Hades regenerating scenery; Dead Cells reactive props',
        source: 'https://deadcells.wiki.gg/wiki/Derelict_Distillery',
        mechanic:
            'Hit glass blossoms three times to burst them into warm shelters. Petals absorb hostile shots, then scatter burning shards. The buds grow back.',
    },
]);

for ((biome172Index = 0); biome172Index < BIOME_172_DEFS.length; biome172Index++) {
    (biome172Def = BIOME_172_DEFS[biome172Index]);
    if (
        !BIOMES.some(function (b) {
            return b.hazard === biome172Def.hazard;
        })
    )
        BIOMES.push(biome172Def);
}

(BIOME_172_ART = {
    skycoil: {
        tileA: '#1d3352',
        tileB: '#264466',
        seam: '#668aa6',
        wall: '#324861',
        wallTop: '#7493ab',
        trim: '#96f7ff',
        structure: 'copper sky bridges',
        motif: 'circuit',
    },
    sundrift: {
        tileA: '#453145',
        tileB: '#73513d',
        seam: '#ad8460',
        wall: '#6e5244',
        wallTop: '#c99463',
        trim: '#ffe0b2',
        structure: 'sandstone arches',
        motif: 'rune',
    },
    moontide: {
        tileA: '#174060',
        tileB: '#20526e',
        seam: '#3b8299',
        wall: '#225e73',
        wallTop: '#62abbd',
        trim: '#c8fff6',
        structure: 'moonlit reservoir terraces',
        motif: 'wave',
    },
    emberglass: {
        tileA: '#381d36',
        tileB: '#4c243d',
        seam: '#874362',
        wall: '#5c304a',
        wallTop: '#ad5e74',
        trim: '#ffc999',
        structure: 'obsidian glass orchards',
        motif: 'facet',
    },
});

Object.keys(BIOME_172_ART).forEach(function (kind) {
    BIOME_ART[kind] = BIOME_172_ART[kind];
});

(newBiomeMechanics = null);

(biome172EntitySerial = 0);

(biome172GlowSprites = Object.create(null));

NewBiomeObstacle172.prototype.draw = function () {
    var r = this.radius,
        k = this.kind,
        t = visualTick;
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.fillStyle = 'rgba(0,0,0,.36)';
    ctx.beginPath();
    ctx.ellipse(0, r * 0.56, r * 1.16, r * 0.42, 0, 0, TAU);
    ctx.fill();
    if (k === 'skycoil') {
        ctx.fillStyle = '#263b52';
        ctx.strokeStyle = '#7793a1';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-r, 0);
        ctx.lineTo(-r * 0.55, -r * 0.76);
        ctx.lineTo(r * 0.55, -r * 0.7);
        ctx.lineTo(r, r * 0.22);
        ctx.lineTo(r * 0.51, r * 0.7);
        ctx.lineTo(-r * 0.63, r * 0.68);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = '#b78b68';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(-r * 0.71, 3);
        ctx.lineTo(-r * 0.25, -r * 0.3);
        ctx.lineTo(r * 0.65, r * 0.32);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(114,245,255,.72)';
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        ctx.moveTo(-r * 0.7, 3);
        ctx.lineTo(-r * 0.25, -r * 0.3);
        ctx.lineTo(r * 0.65, r * 0.32);
        ctx.stroke();
        for (var rivet = -1; rivet <= 1; rivet += 2) {
            ctx.fillStyle = '#c7a079';
            ctx.beginPath();
            ctx.arc(rivet * r * 0.58, r * 0.42, 3.5, 0, TAU);
            ctx.fill();
        }
    } else if (k === 'sundrift') {
        ctx.fillStyle = '#775144';
        ctx.strokeStyle = '#c7976b';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-r * 0.9, r * 0.55);
        ctx.lineTo(-r * 0.77, -r * 0.35);
        ctx.lineTo(-r * 0.15, -r);
        ctx.lineTo(r * 0.68, -r * 0.47);
        ctx.lineTo(r * 0.9, r * 0.4);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ad7953';
        ctx.beginPath();
        ctx.moveTo(-r * 0.15, -r);
        ctx.lineTo(r * 0.68, -r * 0.47);
        ctx.lineTo(r * 0.38, -r * 0.27);
        ctx.lineTo(-r * 0.4, -r * 0.58);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(242,177,112,.44)';
        ctx.lineWidth = 2;
        for (var seam = 0; seam < 3; seam++) {
            ctx.beginPath();
            ctx.moveTo(-r * 0.7, -r * 0.23 + seam * r * 0.24);
            ctx.lineTo(r * 0.73, -r * 0.11 + seam * r * 0.19);
            ctx.stroke();
        }
    } else if (k === 'moontide') {
        ctx.fillStyle = '#275663';
        ctx.strokeStyle = '#75a9ac';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(0, 6, r, r * 0.72, 0.14, 0, TAU);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#396e77';
        ctx.beginPath();
        ctx.ellipse(-r * 0.1, -r * 0.19, r * 0.76, r * 0.47, 0.14, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = '#b7f6df';
        ctx.lineWidth = 2;
        for (var reed = 0; reed < 4; reed++) {
            var rx = (reed - 1.5) * r * 0.22;
            ctx.beginPath();
            ctx.moveTo(rx, 3);
            ctx.quadraticCurveTo(rx - 11, -r * 0.47, rx + Math.sin(t * 0.014 + reed) * 4, -r * 0.78);
            ctx.stroke();
        }
        biome172Glow(0, -r * 0.47, r * 0.62, 'rgba(109,242,226,.16)');
    } else {
        ctx.fillStyle = '#331b35';
        ctx.strokeStyle = '#a3647a';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(-r, r * 0.42);
        ctx.lineTo(-r * 0.44, -r * 0.75);
        ctx.lineTo(r * 0.04, -r * 0.27);
        ctx.lineTo(r * 0.33, -r);
        ctx.lineTo(r * 0.91, r * 0.37);
        ctx.lineTo(r * 0.26, r * 0.68);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = 'rgba(249,125,120,.16)';
        ctx.beginPath();
        ctx.moveTo(-r * 0.44, -r * 0.75);
        ctx.lineTo(-r * 0.02, r * 0.31);
        ctx.lineTo(r * 0.04, -r * 0.27);
        ctx.closePath();
        ctx.fill();
        biome172GlassFlower(-r * 0.13, -r * 0.31, r * 0.42, 0.45, this.variant, 0.82);
    }
    ctx.restore();
};

NewBiomeProp172.prototype.update = function (step) {
    this.pulse += 0.025 * step;
    this.cooldown = Math.max(0, this.cooldown - step);
    this.radius = this.cooldown > 0 ? 12 : this.kind === 'stormConductor' ? 26 : 25;
    if (this.kind !== 'stormConductor' || this.cooldown > 0) return;
    this.scanClock += step;
    if (this.scanClock < 3) return;
    this.scanClock %= 3;
    for (var i = 0; i < bullets.length; i++) {
        var b = bullets[i];
        if (!b.dead && !b.friendly && withinRadius(b.x, b.y, this.x, this.y, 58)) {
            b.dead = true;
            hitNewBiomeProp172(this, b);
            if (this.cooldown > 0) break;
        }
    }
};

NewBiomeProp172.prototype.draw = function () {
    var p = 0.5 + 0.5 * Math.sin(this.pulse),
        t = visualTick,
        ready = this.cooldown <= 0;
    ctx.save();
    ctx.translate(this.x, this.y);
    if (ready)
        biome172Glow(
            0,
            -10,
            76,
            this.kind === 'stormConductor' ? 'rgba(83,215,244,.22)' : 'rgba(255,157,99,.19)',
        );
    ctx.fillStyle = 'rgba(0,0,0,.38)';
    ctx.beginPath();
    ctx.ellipse(0, 26, 31, 10, 0, 0, TAU);
    ctx.fill();
    if (this.kind === 'stormConductor') {
        ctx.fillStyle = '#3d4d5a';
        ctx.strokeStyle = '#9bb1b6';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(-18, 25);
        ctx.lineTo(-14, -27);
        ctx.lineTo(14, -27);
        ctx.lineTo(18, 25);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = '#d5a773';
        ctx.lineWidth = 4;
        for (var ring = 0; ring < 4; ring++) {
            ctx.beginPath();
            ctx.ellipse(0, -19 + ring * 9, 18 - ring, 5, -0.12, 0, TAU);
            ctx.stroke();
        }
        ctx.strokeStyle = ready ? '#b4ffff' : '#6e8a92';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-10, -31);
        ctx.lineTo(-3, -41);
        ctx.lineTo(3, -34);
        ctx.lineTo(12, -46);
        ctx.stroke();
        for (var cell = 0; cell < 4; cell++) {
            ctx.fillStyle = cell < this.hits ? '#d7ffff' : ready ? '#2d7180' : '#3e4f5b';
            ctx.beginPath();
            ctx.arc(-12 + cell * 8, 19, 2.8, 0, TAU);
            ctx.fill();
        }
        if (ready && this.hits > 0) {
            ctx.strokeStyle = 'rgba(155,251,255,.65)';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(-22, -7);
            ctx.lineTo(-31, -16 + Math.sin(t * 0.08) * 5);
            ctx.lineTo(-25, -23);
            ctx.stroke();
        }
    } else {
        ctx.strokeStyle = '#95556d';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, 27);
        ctx.quadraticCurveTo(-11, 6, 0, -9);
        ctx.stroke();
        var regrowth = ready
            ? 0.72 + this.hits * 0.09
            : Math.max(0.13, (1 - this.cooldown / this.cooldownMax) * 0.54);
        biome172GlassFlower(0, -9, 39, regrowth, 0.2 + Math.sin(this.pulse * 0.35) * 0.035, ready ? 1 : 0.56);
        if (ready)
            for (var mote = 0; mote < 3; mote++) {
                var a = this.pulse * 0.24 + (mote * TAU) / 3;
                biome172Star(Math.cos(a) * 32, -9 + Math.sin(a) * 21, 2 + p, '#ffd4a1');
            }
    }
    if (!ready) {
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 2;
        ctx.globalAlpha = 0.55;
        ctx.beginPath();
        ctx.arc(0, 0, 36, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - this.cooldown / this.cooldownMax));
        ctx.stroke();
    }
    ctx.restore();
};

/* shifting-depths-2 */
NewBiomeNode172.prototype.update = function (step) {
    this.timer += step;
    this.cooldown = Math.max(0, this.cooldown - step);
    var nodeSelf = this;
    if (this.kind === 'tideBuoy172') {
        forEachLivingPlayer(function (p) {
            if (withinRadius(p.x, p.y, nodeSelf.x, nodeSelf.y, nodeSelf.radius - 7))
                p.mana = Math.min(p.maxMana, p.mana + 0.045 * step);
        });
        return;
    }
    if (!newBiomeMechanics || this.cooldown > 0 || newBiomeMechanics.gateLock > 0)
        return;
    var twin = this.twin;
    if (!twin) return;
    var traveler = null;
    forEachLivingPlayer(function (p) {
        if (traveler || !p.isDashing) return;
        if (withinRadius(p.x, p.y, nodeSelf.x, nodeSelf.y, 48 + p.radius)) traveler = p;
    });
    if (!traveler) return;
    var dashAngle = traveler.dashVector ? Math.atan2(traveler.dashVector.y, traveler.dashVector.x) : traveler.angle;
    var exit = biome172SafeExit(twin.x, twin.y, dashAngle);
    var px = traveler.x,
        py = traveler.y;
    traveler.x = exit.x;
    traveler.y = exit.y;
    // A blink is not a physical dash through everything between the two arches.
    // The native dash-effect helper consumes this origin for segment-based shield bashes.
    traveler.biome172DashOrigin = { x: exit.x, y: exit.y };
    newBiomeMechanics.gateLock = 72;
    this.cooldown = 72;
    twin.cooldown = 72;
    newBiomeMechanics.stats.gatesUsed++;
    var pairId = Math.floor(this.index / 2);
    if (!newBiomeMechanics.resonanceClaims.gatePairs[pairId]) {
        newBiomeMechanics.resonanceClaims.gatePairs[pairId] = true;
        biome172AwardResonance('MIRAGE ATTUNED', exit.x, exit.y);
    }
    traveler.invuln = Math.max(traveler.invuln || 0, 15);
    addRing(this.x, this.y, '#ffe0ac', 77, 4);
    addRing(twin.x, twin.y, '#fff1d2', 89, 5);
    addParticles(px, py, '#f7ca88', 10, 3.5);
    addParticles(exit.x, exit.y, '#ffe5b0', 14, 4);
    addFloat('MIRAGE STEP', exit.x, exit.y - 46, '#ffdda7');
    newBiomeMechanics.portalTrails.push({ x: this.x, y: this.y, tx: twin.x, ty: twin.y, life: 24 });
    if (newBiomeMechanics.portalTrails.length > 4) newBiomeMechanics.portalTrails.shift();
    sfx('dash');
};

NewBiomeNode172.prototype.draw = function () {
    var t = this.timer,
        ready = this.cooldown <= 0;
    ctx.save();
    ctx.translate(this.x, this.y);
    if (this.kind === 'sandGate172') {
        biome172Glow(0, -8, 108, ready ? 'rgba(255,191,115,.16)' : 'rgba(174,133,185,.12)');
        ctx.fillStyle = '#483549';
        ctx.strokeStyle = '#bb8868';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-41, 27);
        ctx.lineTo(-41, -17);
        ctx.quadraticCurveTo(-37, -54, 0, -56);
        ctx.quadraticCurveTo(37, -54, 41, -17);
        ctx.lineTo(41, 27);
        ctx.lineTo(27, 27);
        ctx.lineTo(27, -14);
        ctx.quadraticCurveTo(23, -40, 0, -40);
        ctx.quadraticCurveTo(-23, -40, -27, -14);
        ctx.lineTo(-27, 27);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = '#dbab78';
        ctx.lineWidth = 2;
        for (var seam = 0; seam < 3; seam++) {
            ctx.beginPath();
            ctx.moveTo(-40, -4 + seam * 13);
            ctx.lineTo(-28, -4 + seam * 13);
            ctx.moveTo(28, -4 + seam * 13);
            ctx.lineTo(40, -4 + seam * 13);
            ctx.stroke();
        }
        var portal = ctx.createLinearGradient(0, -42, 0, 22);
        portal.addColorStop(0, 'rgba(247,169,113,.27)');
        portal.addColorStop(0.6, 'rgba(171,101,194,.22)');
        portal.addColorStop(1, 'rgba(247,216,167,.33)');
        ctx.fillStyle = portal;
        ctx.beginPath();
        ctx.ellipse(0, -7, 26, 34, 0, 0, TAU);
        ctx.fill();
        ctx.globalAlpha = ready ? 0.6 : 0.23;
        ctx.strokeStyle = '#ffe5bb';
        ctx.lineWidth = 1.7;
        for (var swirl = 0; swirl < 3; swirl++) {
            ctx.beginPath();
            ctx.ellipse(0, -5, 14 + swirl * 4, 8 + swirl * 5, t * 0.012 + swirl * 0.8, 0, TAU);
            ctx.stroke();
        }
        ctx.globalAlpha = 1;
        ctx.fillStyle = ready ? '#fff0c1' : '#8d6b8b';
        ctx.font = 'bold 11px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(ready ? 'DASH' : '· · ·', 0, 41);
    } else {
        biome172Glow(0, 0, 125, 'rgba(87,234,211,.11)');
        ctx.fillStyle = 'rgba(68,170,175,.13)';
        ctx.strokeStyle = 'rgba(155,251,221,.53)';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(0, 0, this.radius, 0, TAU);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = 'rgba(151,234,224,.22)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(0, 0, this.radius - 12 + Math.sin(t * 0.034) * 2, 0, TAU);
        ctx.stroke();
        ctx.fillStyle = '#406573';
        ctx.strokeStyle = '#b5e8df';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(0, 0, 21, 13, 0, 0, TAU);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#d2eede';
        ctx.fillRect(-3, -27, 6, 24);
        ctx.fillStyle = '#fbffdd';
        ctx.beginPath();
        ctx.arc(0, -27 + Math.sin(t * 0.025) * 2, 7, 0, TAU);
        ctx.fill();
        for (var dot = 0; dot < 8; dot++) {
            var a = (dot * TAU) / 8 + t * 0.003;
            ctx.fillStyle = dot % 2 ? '#8ff0d8' : '#c6ecf5';
            ctx.beginPath();
            ctx.arc(Math.cos(a) * 85, Math.sin(a) * 85, 2, 0, TAU);
            ctx.fill();
        }
        ctx.fillStyle = 'rgba(204,255,238,.7)';
        ctx.font = 'bold 11px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('SHELTER', 0, 45);
    }
    ctx.restore();
};

runtime.defineFieldModel('emberglassShelter172', {
    color: '#ffcf9c',
    update: function (f, step) {
        f.petalCharges = f.petalCharges === undefined ? 18 : f.petalCharges;
        f.scanClock = (f.scanClock || 0) + step;
        forEachLivingPlayer(function (p) {
            if (withinRadius(p.x, p.y, f.x, f.y, f.radius - 12))
                p.mana = Math.min(p.maxMana, p.mana + 0.065 * step);
        });
        if (f.scanClock < 2) return;
        f.scanClock %= 2;
        for (var i = 0; i < bullets.length; i++) {
            var b = bullets[i];
            if (b.dead || b.friendly || !withinRadius(b.x, b.y, f.x, f.y, f.radius)) continue;
            b.dead = true;
            f.petalCharges--;
            f.spent = (f.spent || 0) + 1;
            addParticles(b.x, b.y, '#ffddb0', 2, 2);
            if (f.petalCharges <= 0) {
                biome172PetalShatter(f);
                f.dead = true;
                break;
            }
        }
    },
    onExpire: function (f) {
        biome172PetalShatter(f);
    },
    draw: function (f) {
        var fade = Math.min(1, f.life / 25),
            t = f.timer,
            r = f.radius;
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.globalAlpha = fade;
        biome172Glow(0, 0, r + 24, 'rgba(255,161,104,.13)');
        ctx.fillStyle = 'rgba(243,154,113,.07)';
        ctx.strokeStyle = 'rgba(255,210,169,.62)';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, TAU);
        ctx.fill();
        ctx.stroke();
        var petals = Math.max(1, Math.ceil((f.petalCharges || 0) / 3));
        for (var i = 0; i < petals; i++) {
            var a = (i * TAU) / 6 + t * 0.003;
            ctx.save();
            ctx.rotate(a);
            ctx.translate(r * 0.78, 0);
            ctx.rotate(Math.PI / 2);
            ctx.fillStyle = 'rgba(255,176,135,.13)';
            ctx.strokeStyle = '#ecc0a5';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(0, -24);
            ctx.lineTo(17, 0);
            ctx.lineTo(0, 26);
            ctx.lineTo(-17, 0);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        }
        biome172GlassFlower(0, 0, 28, 0.5, -t * 0.005, 0.7);
        ctx.restore();
    },
});
});

DKBoot.add(103, "shifting-depths-api", function () {
runtime.shiftingDepths183 = {
    ids:function(){return BIOME_172_DEFS.map(function(b){return b.hazard;});},
    enemies:function(){return Object.keys(WAYFARER_ENEMIES);},
    snapshot:newBiomeMechanicSnapshot172,
    progression:function(){return {chapter:runBiomeChapter,remaining:biomeBag.slice(),biome:currentBiome.hazard};},
    scene:function(kind) {
        if(!gameActive)startGame();
        var index=BIOMES.findIndex(function(b){return b.hazard===kind;});
        if(index<0)return false;
        gamePaused=true;shopMode=false;inventoryOpen=false;wave=1;waveTransition=false;
        enemies=[];bullets=[];effects=[];particles=[];dyingEnemies=[];pickups=[];pendingShots=[];
        player.x=0;player.y=0;player.invuln=9999;player.mana=player.maxMana;player.isDashing=false;
        prepareEnvironment(index);rebuildEnemyGrid();
        camera={x:-viewportWidth/currentZoom/2,y:-viewportHeight/currentZoom/2};
        if(runtime.graphics)runtime.graphics.invalidate();
        return this.snapshot();
    },
    step:function(count) {
        for(var tick=0;tick<(count||1);tick++) {
            gameTimeMs+=16.6667;visualTick++;syncFrameRates(1);
            hazards.forEach(function(h){if(!h.dead&&h.update)h.update(1);});
            biomeProps.forEach(function(p){if(!p.dead&&p.update)p.update(1);});
            updateNewBiomeMechanics(1,gameTimeMs);
            for(var i=0;i<enemies.length;i++)enemies[i].update(1);
            rebuildEnemyGrid();updateBullets(1);updateEffects(1);handleCollisions();cleanArrays();
        }
        return this.snapshot();
    },
    forceFront:function() {
        if(!newBiomeMechanics||newBiomeMechanics.kind!=='moontide')return false;
        newBiomeMechanics.cycleAge=999;newBiomeMechanics.phase='calm';
        updateNewBiomeMechanics(1,gameTimeMs);
        return this.snapshot();
    },
    charge:function(index,count) {
        var prop=biomeProps[index||0];if(!prop||!prop.exp172)return false;
        for(var i=0;i<(count||1);i++)hitBiomeProp(prop,{friendly:true});
        return this.snapshot();
    },
    spawn:function(id,x,y) {
        if(!WAYFARER_ENEMIES[id])return false;
        var enemy=new Enemy(x===undefined?360:x,y===undefined?0:y,id);enemy.elite=false;enemy.timer=999;
        enemies.push(enemy);rebuildEnemyGrid();return {id:enemy.id,kind:id};
    }
};

window.DK_DEBUG.shiftingDepths=runtime.shiftingDepths183;
});

/* === v2.0 Standalone Biomes: ASH HALLS (Ashfall), SOLAR CRUCIBLE (Foundry), TORCHLIT CATACOMB (Shadow Crypt) === */
var EMBER_CONDUIT_COORDS19 = [-780, -330, 120, 570];

function initSolarCrucible20() {
    if (!currentBiome || currentBiome.hazard !== 'crucible') {
        emberCrucibleState19 = null;
        return;
    }
    emberCrucibleState19 = {
        phase: 'calm',
        timer: 210,
        duration: 210,
        axis: 'h',
        coord: 120,
        friendlyOnly: false,
        enemyBurnClock: 0,
        temperCooldown: 0,
        surges: 0,
        tempers: 0,
    };
}

function pickNearestConduitCoord19(val) {
    var best = EMBER_CONDUIT_COORDS19[0],
        bestD = Math.abs(val - best);
    for (var i = 1; i < EMBER_CONDUIT_COORDS19.length; i++) {
        var d = Math.abs(val - EMBER_CONDUIT_COORDS19[i]);
        if (d < bestD) {
            bestD = d;
            best = EMBER_CONDUIT_COORDS19[i];
        }
    }
    return best;
}

function triggerNearestConduitSurge19(x, y, friendlyOnly) {
    if (!currentBiome || currentBiome.hazard !== 'crucible') return false;
    if (!emberCrucibleState19) initSolarCrucible20();
    var s = emberCrucibleState19;
    if (!s) return false;
    var bestH = pickNearestConduitCoord19(y),
        bestV = pickNearestConduitCoord19(x);
    if (Math.abs(y - bestH) <= Math.abs(x - bestV)) {
        s.axis = 'h';
        s.coord = bestH;
    } else {
        s.axis = 'v';
        s.coord = bestV;
    }
    s.friendlyOnly = !!friendlyOnly;
    if (friendlyOnly) {
        s.phase = 'surge';
        s.duration = 62;
        s.timer = 62;
        s.enemyBurnClock = 16;
        s.surges++;
        screenShake = Math.max(screenShake, 4);
        sfxAtLine('conduitSurge19', s.axis, s.coord, 460, 105);
    } else {
        s.phase = 'telegraph';
        s.duration = 75;
        s.timer = 75;
        sfxAtLine('crucibleBell19', s.axis, s.coord, 440, 95);
    }
    return true;
}

function updateSolarCrucible20(step) {
    if (!currentBiome || currentBiome.hazard !== 'crucible') {
        emberCrucibleState19 = null;
        return;
    }
    if (!emberCrucibleState19) initSolarCrucible20();
    var s = emberCrucibleState19;
    if (!s) return;
    if (s.temperCooldown > 0) s.temperCooldown = Math.max(0, s.temperCooldown - step);
    if (networkRole === 'guest') {
        if (s.timer > 0) s.timer = Math.max(0, s.timer - step);
        if (s.phase === 'surge') {
            var gHalfW = 24;
            var me = mainPlayer || player;
            if (me && !me.downed) {
                var gDist = s.axis === 'h' ? Math.abs(me.y - s.coord) : Math.abs(me.x - s.coord);
                if (gDist <= gHalfW + me.radius * 0.75) {
                    if (me.isDashing || (me.dashConduitGrace19 || 0) > 0) {
                        if (s.temperCooldown <= 0) {
                            s.temperCooldown = 70;
                            s.tempers++;
                            me.solarTemperTimer = 240;
                            me.mana = Math.min(me.maxMana, me.mana + 10);
                            gainBiomeResonance();
                            sfxAt('anvilStrike19', me.x, me.y, 500, 120);
                            addRing(me.x, me.y, '#ffe082', 88, 5);
                            addParticles(me.x, me.y, '#fff3b0', 10, 3.4);
                            addFloat('SOLAR TEMPER · +28% ATK SPD!', me.x, me.y - 42, '#ffe082');
                        }
                    } else if (!s.friendlyOnly) {
                        me.hit(1, 'molten conduit');
                    }
                }
            }
        }
        return;
    }
    s.timer -= step;

    if (s.phase === 'calm') {
        if (s.timer <= 0) {
            s.axis = s.surges % 2 === 0 ? 'h' : 'v';
            var refP = player || { x: 0, y: 0 };
            s.coord = pickNearestConduitCoord19(s.axis === 'h' ? refP.y : refP.x);
            s.friendlyOnly = false;
            s.phase = 'telegraph';
            s.duration = 75;
            s.timer = 75;
            sfxAtLine('crucibleBell19', s.axis, s.coord, 440, 95);
        }
        return;
    }

    if (s.phase === 'telegraph') {
        if (s.timer <= 0) {
            s.phase = 'surge';
            s.duration = 56;
            s.timer = 56;
            s.enemyBurnClock = 16;
            s.surges++;
            screenShake = Math.max(screenShake, 3.8);
            sfxAtLine('conduitSurge19', s.axis, s.coord, 460, 105);
        }
        return;
    }

    if (s.phase === 'surge') {
        var halfW = 24;
        s.enemyBurnClock += step;
        if (s.enemyBurnClock >= 16) {
            s.enemyBurnClock %= 16;
            var burnDmg = 8.5 + Math.max(0, wave) * 0.35;
            for (var ei = 0; ei < enemies.length; ei++) {
                var e = enemies[ei];
                if (!e || e.dead || e.hidden) continue;
                var distE = s.axis === 'h' ? Math.abs(e.y - s.coord) : Math.abs(e.x - s.coord);
                if (distE <= halfW + e.radius) {
                    damageEnemy(e, burnDmg, {
                        direct: false,
                        silent: true,
                        status: 'burn',
                        knockback: 2.2,
                        angle: s.axis === 'h' ? (e.y >= s.coord ? Math.PI * 0.5 : -Math.PI * 0.5) : (e.x >= s.coord ? 0 : Math.PI),
                    });
                    if (isWorldVisible(e.x, e.y, 80)) addParticles(e.x, e.y, '#ffe082', 3, 2.4);
                }
            }
        }
        forEachLivingPlayer(function (p) {
            var distP = s.axis === 'h' ? Math.abs(p.y - s.coord) : Math.abs(p.x - s.coord);
            if (distP > halfW + p.radius * 0.75) return;
            if (p.isDashing || (p.dashConduitGrace19 || 0) > 0) {
                if (s.temperCooldown <= 0) {
                    s.temperCooldown = 70;
                    s.tempers++;
                    p.solarTemperTimer = 240;
                    p.mana = Math.min(p.maxMana, p.mana + 10);
                    gainBiomeResonance();
                    sfxAt('anvilStrike19', p.x, p.y, 500, 120);
                    addRing(p.x, p.y, '#ffe082', 88, 5);
                    addParticles(p.x, p.y, '#fff3b0', 10, 3.4);
                    addFloat('SOLAR TEMPER · +28% ATK SPD!', p.x, p.y - 42, '#ffe082');
                }
            } else if (!s.friendlyOnly) {
                p.hit(1, 'molten conduit');
            }
        });
        if (s.timer <= 0) {
            s.phase = 'calm';
            s.friendlyOnly = false;
            s.duration = 330;
            s.timer = 330;
        }
    }
}

function kindleIronBrazier20(prop, grantRewards) {
    if (!prop || prop.dead || prop.kind !== 'ironBrazier') return false;
    var wasDim = !(prop.litTimer > 0);
    var low = prop.litTimer < 420;
    prop.litTimer = 600;
    if (networkRole === 'host' && (wasDim || low)) netWorldRevision++;
    if (!wasDim && !low) {
        addParticles(prop.x, prop.y - 6, '#ffd166', 4, 2.0);
        return true;
    }
    sfxAt('brazierKindle20', prop.x, prop.y, 500, 120);
    addRing(prop.x, prop.y, '#ffb35c', 120, 5);
    addParticles(prop.x, prop.y - 8, '#ffe082', 14, 3.4);
    screenShake = Math.max(screenShake, 2.5);
    if (wasDim && grantRewards !== false) {
        if (player) player.mana = Math.min(player.maxMana, player.mana + 14);
        gainBiomeResonance();
        addFloat('BRAZIER KINDLED · +14 MANA', prop.x, prop.y - 36, '#ffd166');
    } else if (grantRewards !== false) {
        addFloat('FLAME STOKED', prop.x, prop.y - 34, '#ffb35c');
    }
    var exposedAny = false;
    for (var ei = 0; ei < enemies.length; ei++) {
        var e = enemies[ei];
        if (!e || e.dead || e.hidden) continue;
        if (Math.hypot(e.x - prop.x, e.y - prop.y) <= 240) {
            if (!e.catacombLit20) exposedAny = true;
            e.catacombLit20 = true;
        }
    }
    if (exposedAny) {
        sfxAt('shadowReveal20', prop.x, prop.y, 500, 120);
        addRing(prop.x, prop.y, '#ffe699', 235, 3);
    }
    return true;
}

function updateCatacombBiome20(step) {
    if (!currentBiome || currentBiome.hazard !== 'catacomb') {
        catacombState20 = null;
        return;
    }
    if (!catacombState20) {
        catacombState20 = { kindledCount: 0, exposedCount: 0, slowedShots: 0 };
    }
    var litBraziers = [];
    for (var pi = 0; pi < biomeProps.length; pi++) {
        var bp = biomeProps[pi];
        if (!bp || bp.dead || bp.kind !== 'ironBrazier') continue;
        if (bp.litTimer > 0) {
            litBraziers.push(bp);
        } else {
            /* Dashing past an unlit brazier kindles it immediately! */
            forEachLivingPlayer(function (p) {
                if ((p.isDashing || (p.dashConduitGrace19 || 0) > 0) && Math.hypot(p.x - bp.x, p.y - bp.y) <= 98) {
                    kindleIronBrazier20(bp, true);
                    if (networkRole === 'guest' && p === (mainPlayer || player) && bp.id !== undefined && typeof emitGuestPropHit === 'function') {
                        emitGuestPropHit(bp.id);
                    }
                }
            });
            if (bp.litTimer > 0) litBraziers.push(bp);
        }
    }
    catacombState20.kindledCount = litBraziers.length;

    /* Evaluate Light vs. Shadow illumination on enemies (Knight torch 225px, Kindled Brazier 240px, Flaring Grate 160px) */
    var exposed = 0;
    for (var ei = 0; ei < enemies.length; ei++) {
        var e = enemies[ei];
        if (!e || e.dead || e.hidden) continue;
        var lit = false;
        forEachLivingPlayer(function (p) {
            if (!lit && Math.hypot(e.x - p.x, e.y - p.y) <= 225) lit = true;
        });
        for (var lb = 0; !lit && lb < litBraziers.length; lb++) {
            if (Math.hypot(e.x - litBraziers[lb].x, e.y - litBraziers[lb].y) <= 240) lit = true;
        }
        for (var hi = 0; !lit && hi < hazards.length; hi++) {
            var hz = hazards[hi];
            if (hz && !hz.dead && hz.kind === 'catacomb' && hz.flareGlow > 0 && Math.hypot(e.x - hz.x, e.y - hz.y) <= 165) {
                lit = true;
            }
        }
        e.catacombLit20 = lit;
        if (lit) exposed++;
    }
    catacombState20.exposedCount = exposed;

    /* Sanctuary Slow: Hostile bullets entering a Kindled Brazier's 115px sanctuary get singed & slowed by 30% */
    if (litBraziers.length) {
        for (var bi = 0; bi < bullets.length; bi++) {
            var b = bullets[bi];
            if (!b || b.dead || b.friendly || b.catacombSlowed20) continue;
            for (var lb2 = 0; lb2 < litBraziers.length; lb2++) {
                if (Math.hypot(b.x - litBraziers[lb2].x, b.y - litBraziers[lb2].y) <= 115) {
                    b.catacombSlowed20 = true;
                    b.vx *= 0.7;
                    b.vy *= 0.7;
                    catacombState20.slowedShots++;
                    if (isWorldVisible(b.x, b.y, 60)) addParticles(b.x, b.y, '#ffd166', 2, 1.8);
                    break;
                }
            }
        }
    }
}

function drawEmberCrucibleOverlay19() {
    if (!currentBiome) return;
    var kind = currentBiome.hazard;
    if (kind !== 'ember' && kind !== 'crucible') return;
    var limit = ARENA_LIMIT,
        t = visualTick;
    if (kind === 'ember') {
        /* ASH HALLS: Subtle live breathing glow on smoldering coal seams under ash dunes */
        if (!runtimeSettings.graphicsAmbient) return;
        var left = Math.max(-limit, camera.x - 80),
            right = Math.min(limit, camera.x + viewportWidth / currentZoom + 80),
            top = Math.max(-limit, camera.y - 80),
            bottom = Math.min(limit, camera.y + viewportHeight / currentZoom + 80);
        ctx.save();
        ctx.beginPath();
        ctx.rect(-limit, -limit, limit * 2, limit * 2);
        ctx.clip();
        var breathAlpha = 0.22 + 0.16 * Math.sin(t * 0.045);
        ctx.strokeStyle = 'rgba(255, 138, 62, ' + breathAlpha.toFixed(3) + ')';
        ctx.lineWidth = 3.5;
        for (var band = Math.floor((top - 260) / 350) * 350; band < bottom + 260; band += 350) {
            ctx.beginPath();
            var started = false;
            for (var xx = left - 40; xx <= right + 40; xx += 55) {
                var cy2 = band + 188 + Math.sin(xx * 0.0038 + band * 0.0017 + 1.2) * 36;
                if (!started) { ctx.moveTo(xx, cy2); started = true; }
                else ctx.lineTo(xx, cy2);
            }
            ctx.stroke();
        }
        ctx.restore();
        return;
    }

    /* SOLAR CRUCIBLE: Live Molten Conduit Telegraph & Solar Surge Rendering */
    var s = emberCrucibleState19;
    if (!s || s.phase === 'calm') return;
    ctx.save();
    ctx.beginPath();
    ctx.rect(-limit, -limit, limit * 2, limit * 2);
    ctx.clip();

    var vLeft = Math.max(-limit, camera.x - 100),
        vRight = Math.min(limit, camera.x + viewportWidth / currentZoom + 100),
        vTop = Math.max(-limit, camera.y - 100),
        vBottom = Math.min(limit, camera.y + viewportHeight / currentZoom + 100);

    if (s.phase === 'telegraph') {
        var prog = 1 - clamp(s.timer / Math.max(1, s.duration), 0, 1);
        var pulse = 0.5 + 0.5 * Math.sin(t * 0.26);
        ctx.fillStyle = 'rgba(232, 166, 72, ' + (0.12 + prog * 0.16 + pulse * 0.05).toFixed(3) + ')';
        if (s.axis === 'h') ctx.fillRect(vLeft, s.coord - 22, vRight - vLeft, 44);
        else ctx.fillRect(s.coord - 22, vTop, 44, vBottom - vTop);

        ctx.strokeStyle = 'rgba(246, 210, 128, ' + (0.42 + prog * 0.36).toFixed(3) + ')';
        ctx.lineWidth = 2.2;
        if (s.axis === 'h') {
            ctx.strokeRect(vLeft, s.coord - 20, vRight - vLeft, 40);
            var driftH = (t * 2.6) % 64;
            ctx.beginPath();
            for (var cx = Math.floor(vLeft / 64) * 64 + driftH; cx < vRight; cx += 64) {
                ctx.moveTo(cx - 8, s.coord - 10);
                ctx.lineTo(cx + 6, s.coord);
                ctx.lineTo(cx - 8, s.coord + 10);
            }
            ctx.stroke();
        } else {
            ctx.strokeRect(s.coord - 20, vTop, 40, vBottom - vTop);
            var driftV = (t * 2.6) % 64;
            ctx.beginPath();
            for (var cy = Math.floor(vTop / 64) * 64 + driftV; cy < vBottom; cy += 64) {
                ctx.moveTo(s.coord - 10, cy - 8);
                ctx.lineTo(s.coord, cy + 6);
                ctx.lineTo(s.coord + 10, cy - 8);
            }
            ctx.stroke();
        }
    } else if (s.phase === 'surge') {
        var fade = Math.min(1, s.timer / 12);
        var outerCol = s.friendlyOnly ? 'rgba(110, 215, 235, ' + (0.24 * fade).toFixed(3) + ')' : 'rgba(224, 118, 40, ' + (0.28 * fade).toFixed(3) + ')';
        ctx.fillStyle = outerCol;
        if (s.axis === 'h') {
            ctx.fillRect(vLeft, s.coord - 32, vRight - vLeft, 64);
            ctx.fillStyle = 'rgba(238, 162, 62, ' + (0.78 * fade).toFixed(3) + ')';
            ctx.fillRect(vLeft, s.coord - 18, vRight - vLeft, 36);
            ctx.fillStyle = 'rgba(255, 236, 186, ' + (0.86 * fade).toFixed(3) + ')';
            ctx.fillRect(vLeft, s.coord - 6, vRight - vLeft, 12);
        } else {
            ctx.fillRect(s.coord - 32, vTop, 64, vBottom - vTop);
            ctx.fillStyle = 'rgba(238, 162, 62, ' + (0.78 * fade).toFixed(3) + ')';
            ctx.fillRect(s.coord - 18, vTop, 36, vBottom - vTop);
            ctx.fillStyle = 'rgba(255, 236, 186, ' + (0.86 * fade).toFixed(3) + ')';
            ctx.fillRect(s.coord - 6, vTop, 12, vBottom - vTop);
        }
    }
    ctx.restore();
}

window.triggerNearestConduitSurge19 = triggerNearestConduitSurge19;
window.kindleIronBrazier20 = kindleIronBrazier20;

var voidBiomeState20 = null;

function spawnVoidRiftCrystal20(silent) {
    var rx = 0,
        ry = 0,
        valid = false;
    for (var tries = 0; tries < 45 && !valid; tries++) {
        rx = rand(-840, 840);
        ry = rand(-840, 840);
        valid =
            clearOfParty(rx, ry, 175) &&
            biomeProps.every(function (p) {
                return p.dead || Math.hypot(p.x - rx, p.y - ry) > 140;
            }) &&
            obstacles.every(function (o) {
                return Math.hypot(o.x - rx, o.y - ry) > o.radius + 72;
            }) &&
            hazards.every(function (z) {
                return z.dead || Math.hypot(z.x - rx, z.y - ry) > z.radius + 68;
            });
    }
    if (!valid) return null;
    var crystal = new BiomeProp(rx, ry, 'riftCrystal');
    biomeProps.push(crystal);
    if (networkRole === 'host') netWorldRevision++;
    if (!silent) {
        sfxAt('voidPhaseDash20', rx, ry, 440, 105);
        addRing(rx, ry, '#e0aaff', 56, 3);
        if (isWorldVisible(rx, ry, 240)) addParticles(rx, ry, '#e0aaff', 8, 2.2);
    }
    return crystal;
}

function initVoidBiome20() {
    if (!currentBiome || currentBiome.hazard !== 'void') {
        voidBiomeState20 = null;
        return;
    }
    voidBiomeState20 = { crystalTimer: 380, spawnedCrystals: 0 };
    var count = 0;
    for (var i = 0; i < biomeProps.length; i++) {
        if (biomeProps[i] && !biomeProps[i].dead && biomeProps[i].kind === 'riftCrystal') count++;
    }
    while (count < 2) {
        if (!spawnVoidRiftCrystal20(true)) break;
        count++;
    }
}

function updateVoidBiome20(step) {
    if (!gameActive || shopMode || cacheMode || !currentBiome || currentBiome.hazard !== 'void') {
        if (!currentBiome || currentBiome.hazard !== 'void') voidBiomeState20 = null;
        return;
    }
    if (!voidBiomeState20) voidBiomeState20 = { crystalTimer: 380, spawnedCrystals: 0 };
    if (networkRole === 'guest') return;
    var activeCrystals = 0;
    for (var i = 0; i < biomeProps.length; i++) {
        if (biomeProps[i] && !biomeProps[i].dead && biomeProps[i].kind === 'riftCrystal') activeCrystals++;
    }
    if (activeCrystals < 2 && enemies.length > 0) {
        voidBiomeState20.crystalTimer -= step;
        if (voidBiomeState20.crystalTimer <= 0) {
            voidBiomeState20.crystalTimer = 420;
            if (spawnVoidRiftCrystal20(false)) voidBiomeState20.spawnedCrystals++;
        }
    }
}

window.initVoidBiome20 = initVoidBiome20;
window.updateVoidBiome20 = updateVoidBiome20;

/* =========================================================================
 * PINEHEARTH HOMESTEAD (frost) — Hearth Braziers, Warmth Immunity & Steam Bursts
 * ========================================================================= */
function kindleHearthBrazier20(prop, grantRewards) {
    if (!prop || prop.dead || prop.kind !== 'hearthBrazier') return false;
    var wasLit = prop.litTimer > 0;
    var wasLow = prop.litTimer < 540;
    prop.litTimer = 660;
    if (networkRole === 'host' && (!wasLit || wasLow)) netWorldRevision++;
    sfxAt('hearthKindle20', prop.x, prop.y, 520, 115);
    addRing(prop.x, prop.y, '#ffb85c', 165, 5);
    if (isWorldVisible(prop.x, prop.y, 260)) addParticles(prop.x, prop.y, '#ffd166', 14, 3.6);
    if (grantRewards !== false) {
        if (!wasLit) gainBiomeResonance();
        forEachLivingPlayer(function (p) {
            if (Math.hypot(p.x - prop.x, p.y - prop.y) <= 230 || p === player) {
                p.hearthWarmthTimer20 = Math.max(p.hearthWarmthTimer20 || 0, 270);
            }
        });
    }
    /* Thermal Steam Burst — deals double damage to chilled/frozen foes! */
    var steamHits = 0;
    var baseDmg = Math.max(7, 8 * (player && player.damageMultiplier ? player.damageMultiplier() : 1));
    for (var i = 0; i < enemies.length; i++) {
        var e = enemies[i];
        if (!e || e.dead || e.hidden) continue;
        if (Math.hypot(e.x - prop.x, e.y - prop.y) <= 170) {
            var isChilled = (e.freeze || 0) > 0 || (e.fieldSlow || 1) < 0.9;
            if (networkRole !== 'guest') {
                damageEnemy(e, isChilled ? baseDmg * 2.0 : baseDmg, { direct: false, status: 'burn' });
            }
            steamHits++;
        }
    }
    if (steamHits > 0) {
        sfxAt('thermalSteam20', prop.x, prop.y, 500, 115);
        addRing(prop.x, prop.y, '#e6f7ff', 175, 4);
        addFloat('THERMAL STEAM!', prop.x, prop.y - 40, '#ffe3a8');
    } else if (!wasLit) {
        addFloat('HEARTH WARMTH · +SPD', prop.x, prop.y - 36, '#ffd089');
    }
    return true;
}

function initFrostBiome20() {
    if (!currentBiome || currentBiome.hazard !== 'frost') {
        frostBiomeState20 = null;
        return;
    }
    frostBiomeState20 = { litHearths: 0 };
}

function updateFrostBiome20(step) {
    if (!gameActive || shopMode || cacheMode || !currentBiome || currentBiome.hazard !== 'frost') {
        if (!currentBiome || currentBiome.hazard !== 'frost') frostBiomeState20 = null;
        return;
    }
    if (!frostBiomeState20) frostBiomeState20 = { litHearths: 0 };
    var litHearths = [];
    for (var i = 0; i < biomeProps.length; i++) {
        var bp = biomeProps[i];
        if (!bp || bp.dead || bp.kind !== 'hearthBrazier') continue;
        forEachLivingPlayer(function (p) {
            var d = Math.hypot(p.x - bp.x, p.y - bp.y);
            if ((p.isDashing || (p.dashConduitGrace19 || 0) > 0) && d < bp.radius + 36) {
                if (bp.litTimer < 540) {
                    kindleHearthBrazier20(bp, true);
                    if (networkRole === 'guest' && p === (mainPlayer || player) && bp.id !== undefined && typeof emitGuestPropHit === 'function') {
                        emitGuestPropHit(bp.id);
                    }
                }
            }
            if (bp.litTimer > 0 && d <= 155) {
                p.hearthWarmthTimer20 = Math.max(p.hearthWarmthTimer20 || 0, 75);
            }
        });
        if (bp.litTimer > 0) litHearths.push(bp);
    }
    frostBiomeState20.litHearths = litHearths.length;
}

/* =========================================================================
 * AURORA GLACIER VAULT (glacier) — Respawning Cryo-Prisms
 * ========================================================================= */
function spawnGlacierPrism20(silent) {
    var rx = 0,
        ry = 0,
        valid = false;
    for (var tries = 0; tries < 45 && !valid; tries++) {
        rx = rand(-840, 840);
        ry = rand(-840, 840);
        valid =
            clearOfParty(rx, ry, 185) &&
            biomeProps.every(function (p) {
                return p.dead || Math.hypot(p.x - rx, p.y - ry) > 140;
            }) &&
            obstacles.every(function (o) {
                return Math.hypot(o.x - rx, o.y - ry) > o.radius + 72;
            }) &&
            hazards.every(function (z) {
                return z.dead || Math.hypot(z.x - rx, z.y - ry) > z.radius + 68;
            });
    }
    if (!valid) return null;
    var prism = new BiomeProp(rx, ry, 'cryoPrism');
    biomeProps.push(prism);
    if (networkRole === 'host') netWorldRevision++;
    if (!silent) {
        sfxAt('glacierGlide20', rx, ry, 440, 105);
        addRing(rx, ry, '#8ef5dc', 58, 3);
        if (isWorldVisible(rx, ry, 240)) addParticles(rx, ry, '#a8f9ff', 8, 2.2);
    }
    return prism;
}

function initGlacierBiome20() {
    if (!currentBiome || currentBiome.hazard !== 'glacier') {
        glacierBiomeState20 = null;
        return;
    }
    glacierBiomeState20 = { prismTimer: 390, spawnedPrisms: 0 };
    var count = 0;
    for (var i = 0; i < biomeProps.length; i++) {
        if (biomeProps[i] && !biomeProps[i].dead && biomeProps[i].kind === 'cryoPrism') count++;
    }
    while (count < 2) {
        if (!spawnGlacierPrism20(true)) break;
        count++;
    }
}

function updateGlacierBiome20(step) {
    if (!gameActive || shopMode || cacheMode || !currentBiome || currentBiome.hazard !== 'glacier') {
        if (!currentBiome || currentBiome.hazard !== 'glacier') glacierBiomeState20 = null;
        return;
    }
    if (!glacierBiomeState20) glacierBiomeState20 = { prismTimer: 390, spawnedPrisms: 0 };
    if (networkRole === 'guest') return;
    var activePrisms = 0;
    for (var i = 0; i < biomeProps.length; i++) {
        if (biomeProps[i] && !biomeProps[i].dead && biomeProps[i].kind === 'cryoPrism') activePrisms++;
    }
    if (activePrisms < 2 && enemies.length > 0) {
        glacierBiomeState20.prismTimer -= step;
        if (glacierBiomeState20.prismTimer <= 0) {
            glacierBiomeState20.prismTimer = 420;
            if (spawnGlacierPrism20(false)) glacierBiomeState20.spawnedPrisms++;
        }
    }
}

window.kindleHearthBrazier20 = kindleHearthBrazier20;
window.initFrostBiome20 = initFrostBiome20;
window.updateFrostBiome20 = updateFrostBiome20;
window.initGlacierBiome20 = initGlacierBiome20;
window.updateGlacierBiome20 = updateGlacierBiome20;
