/* All active skills (core, temporal, and advanced) */

/* --- src/content/skills/temporal-and-advanced.js --- */
/* content/skills/temporal-and-advanced.js — data, mechanics, and static art belong to this content family. */
'use strict';

DKContentData.define("activeSkills", {
  "aegisPulse": {
    "cooldown": 420,
    "desc": "E: face your aim and guard a 140° arc for 1.4 seconds. The first 0.3 seconds reflect shots for at least 6 damage, restore 8 mana and refund 3s cooldown once. Later blocks restore 2 mana per shot.",
    "icon": "◉",
    "name": "AEGIS PULSE",
    "price": 54,
    "rarity": "uncommon",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "E: face your aim and guard a 140° arc for 1.4 seconds. The first 0.3 seconds reflect shots for at least 6 damage. The first reflection restores 8 mana and reduces the cooldown by 3 seconds. Later blocks restore 2 mana per shot.",
          "th": "E: ตั้งรับในทิศที่เล็งเป็นมุม 140° นาน 1.4 วินาที ช่วง 0.3 วินาทีแรกจะสะท้อนกระสุนด้วยความเสียหายอย่างน้อย 6 หน่วย การสะท้อนครั้งแรกฟื้นมานา 8 หน่วยและลดคูลดาวน์ 3 วินาที หลังจากนั้น การบล็อกจะฟื้นมานานัดละ 2 หน่วย"
        },
        {
          "en": "Cooldown: {cooldown} seconds.",
          "th": "คูลดาวน์ {cooldown} วินาที",
          "fields": {
            "cooldown": {
              "path": "cooldown",
              "format": "secondsFromFrames",
              "tone": "condition"
            }
          }
        }
      ]
    }
  },
  "bladeHalo": {
    "cooldown": 720,
    "desc": "E: summon seven blades for 8 seconds. Their orbit blocks shots and deals 65% more damage than before. 12s cooldown.",
    "icon": "✣",
    "name": "BLADE HALO",
    "price": 82,
    "rarity": "rare",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "E: orbit {count} blades for {duration} seconds. They block hostile shots and deal {damage} damage every {interval} seconds to nearby enemies. Blocked shots charge the blades. Press E again, or let time expire, to launch seeking swords for {launch} damage plus {perCharge} per charge.",
          "th": "E: ให้ดาบ {count} เล่มโคจรรอบตัวเป็นเวลา {duration} วินาที ดาบบล็อกกระสุนศัตรูและทำความเสียหาย {damage} แก่ศัตรูใกล้ตัวทุก {interval} วินาที กระสุนที่บล็อกจะชาร์จดาบ กด E อีกครั้งหรือรอหมดเวลาเพื่อปล่อยดาบติดตาม ทำความเสียหาย {launch} บวก {perCharge} ต่อประจุ",
          "fields": {
            "count": {
              "path": "data.skillReworks.bladeHalo.bladeCount",
              "format": "integer",
              "tone": "condition"
            },
            "duration": {
              "path": "data.skillReworks.bladeHalo.durationFrames",
              "format": "secondsFromFrames",
              "tone": "condition"
            },
            "damage": {
              "path": "data.skillReworks.bladeHalo.orbitDamage",
              "format": "number",
              "tone": "damage"
            },
            "interval": {
              "path": "data.skillReworks.bladeHalo.orbitHitCooldownMs",
              "format": "secondsFromMs",
              "tone": "condition"
            },
            "launch": {
              "path": "data.skillReworks.bladeHalo.projectile.damage",
              "format": "number",
              "tone": "damage"
            },
            "perCharge": {
              "path": "data.skillReworks.bladeHalo.projectile.damagePerCharge",
              "format": "number",
              "tone": "damage"
            }
          }
        },
        {
          "en": "Cooldown: {cooldown} seconds.",
          "th": "คูลดาวน์ {cooldown} วินาที",
          "fields": {
            "cooldown": {
              "path": "cooldown",
              "format": "secondsFromFrames",
              "tone": "condition"
            }
          }
        }
      ]
    }
  },
  "overclock": {
    "cooldown": 840,
    "desc": "E: gain 25 mana and 6 seconds of +85% attack speed. Each powered attack costs 1.5 extra mana for +40% damage and piercing shock shots. Press E again to vent stored mana as a burst; it also vents when time runs out. 14s cooldown.",
    "icon": "↯",
    "name": "ARC OVERCLOCK",
    "price": 108,
    "rarity": "epic",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "E: gain 25 mana and 6 seconds of +85% attack speed. Each powered attack costs 1.5 extra mana for +40% damage and piercing shock shots. Press E again to vent stored mana as a burst; it also vents when time runs out.",
          "th": "E: ได้มานา 25 และโจมตีเร็ว +85% นาน 6 วินาที แต่ละการโจมตีใช้มานาเพิ่ม 1.5 แลกดาเมจ +40% และกระสุนช็อตเจาะทะลุ กด E ซ้ำเพื่อระบายมานาสะสมเป็นระเบิด หรือระเบิดเมื่อหมดเวลา"
        },
        {
          "en": "Cooldown: {cooldown} seconds.",
          "th": "คูลดาวน์ {cooldown} วินาที",
          "fields": {
            "cooldown": {
              "path": "cooldown",
              "format": "secondsFromFrames",
              "tone": "condition"
            }
          }
        }
      ]
    }
  },
  "phaseClock": {
    "cooldown": 720,
    "desc": "E: fracture time for 6 seconds, slowing every enemy and hostile shot. A 360-radius clock burst also deals 12 damage. 12s cooldown.",
    "icon": "◷",
    "name": "PHASE CLOCK",
    "price": 104,
    "rarity": "epic",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "E: slow enemies and hostile shots for {duration} seconds and deal {opening} damage nearby. Store {ratio}% of actual damage dealt, up to {cap} per enemy. Press E again, or let time expire, to release stored damage plus {release} and briefly freeze marked enemies.",
          "th": "E: ลดความเร็วศัตรูและกระสุนเป็นเวลา {duration} วินาที พร้อมทำความเสียหาย {opening} รอบตัว เก็บ {ratio}% ของความเสียหายที่ทำจริง สูงสุด {cap} ต่อศัตรู กด E อีกครั้งหรือรอหมดเวลาเพื่อปล่อยความเสียหายสะสมบวก {release} และแช่แข็งศัตรูที่ถูกหมายสั้น ๆ",
          "fields": {
            "duration": {
              "path": "data.skillReworks.phaseClock.durationFrames",
              "format": "secondsFromFrames",
              "tone": "condition"
            },
            "opening": {
              "path": "data.skillReworks.phaseClock.openingDamage",
              "format": "number",
              "tone": "damage"
            },
            "ratio": {
              "path": "data.skillReworks.phaseClock.bankFraction",
              "format": "percent",
              "tone": "damage"
            },
            "cap": {
              "path": "data.skillReworks.phaseClock.bankCapPerTarget",
              "format": "number",
              "tone": "condition"
            },
            "release": {
              "path": "data.skillReworks.phaseClock.releaseDamage",
              "format": "number",
              "tone": "damage"
            }
          }
        },
        {
          "en": "Cooldown: {cooldown} seconds.",
          "th": "คูลดาวน์ {cooldown} วินาที",
          "fields": {
            "cooldown": {
              "path": "cooldown",
              "format": "secondsFromFrames",
              "tone": "condition"
            }
          }
        }
      ]
    }
  },
  "rewindSteps": {
    "cooldown": 480,
    "desc": "E: leave a visible time anchor for 3 seconds. Press E again to return safely, deal 24 damage and slow enemies by 55% for 3 seconds. Leave a 5-hit paper decoy for 3 seconds. 8s cooldown; spent HP, mana and ammunition stay spent.",
    "expansion": "1.8",
    "icon": "↶",
    "id": "rewindSteps",
    "name": "REWIND STEPS",
    "price": 86,
    "rarity": "rare",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "E: leave a visible anchor for 3 seconds. Press E again to return to that anchor, deal 24 damage nearby, and slow enemies by 55% for 3 seconds.",
          "th": "E: วางจุดยึดเวลาที่มองเห็นได้เป็นเวลา 3 วินาที กด E อีกครั้งเพื่อกลับจุดยึด ทำความเสียหาย 24 รอบตัว และลดความเร็วศัตรู 55% เป็นเวลา 3 วินาที"
        },
        {
          "en": "Returning grants 0.75 seconds of protection and leaves a paper decoy at your departure point. The decoy lasts 3 seconds or 5 hits.",
          "th": "เมื่อกลับจะได้รับการป้องกัน 0.75 วินาที และทิ้งร่างกระดาษไว้ตรงจุดที่จากมา ร่างลวงอยู่ได้ 3 วินาทีหรือทนการโจมตี 5 ครั้ง"
        },
        {
          "en": "HP, mana, and ammunition already spent stay spent.",
          "th": "พลังชีวิต มานา และกระสุนที่ใช้ไปแล้วจะไม่ย้อนคืน"
        },
        {
          "en": "Cooldown: {cooldown} seconds.",
          "th": "คูลดาวน์ {cooldown} วินาที",
          "fields": {
            "cooldown": {
              "path": "cooldown",
              "format": "secondsFromFrames",
              "tone": "condition"
            }
          }
        }
      ]
    }
  },
  "riftStep": {
    "cooldown": 480,
    "desc": "E: blink through a 360-length rift, cutting enemies for 24 damage. Crossing a hostile shot grants +85% damage to your next attack and refunds half the cooldown. Dodging through a shot with this skill equipped grants the same reward. 8s cooldown.",
    "icon": "⇥",
    "name": "RIFT STEP",
    "price": 79,
    "rarity": "rare",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "E: blink through a 360-length rift, cutting enemies for 24 damage. Crossing a hostile shot grants +85% damage to your next attack and refunds half the cooldown. Dodging through a shot with this skill equipped grants the same reward.",
          "th": "E: วาร์ปผ่านรอยแยกยาว 360 หน่วย สร้างความเสียหาย 24 หน่วย หากผ่านกระสุนศัตรู การโจมตีถัดไปจะแรงขึ้น 85% และลดคูลดาวน์ลงครึ่งหนึ่ง การพุ่งหลบผ่านกระสุนขณะใส่สกิลนี้ให้ผลเช่นเดียวกัน"
        },
        {
          "en": "Cooldown: {cooldown} seconds.",
          "th": "คูลดาวน์ {cooldown} วินาที",
          "fields": {
            "cooldown": {
              "path": "cooldown",
              "format": "secondsFromFrames",
              "tone": "condition"
            }
          }
        }
      ]
    }
  },
  "singularity": {
    "cooldown": 840,
    "desc": "E: place a gravity seal 300 units along your aim. It gathers and slows enemies for 4 seconds, then detonates for 36 damage. Press E again to detonate early. 14s cooldown.",
    "icon": "●",
    "name": "HANDHELD SINGULARITY",
    "price": 158,
    "rarity": "mythical",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "E: place a gravity seal 300 units along your aim. It gathers and slows enemies for 4 seconds, then detonates for 36 damage. Press E again to detonate early.",
          "th": "E: วางตราแรงโน้มถ่วงห่างออกไป 300 หน่วยในทิศที่เล็ง ดึงศัตรูมารวมกันและลดความเร็ว 4 วินาที ก่อนระเบิดสร้างความเสียหาย 36 หน่วย กด E ซ้ำเพื่อสั่งระเบิดก่อนเวลา"
        },
        {
          "en": "Cooldown: {cooldown} seconds.",
          "th": "คูลดาวน์ {cooldown} วินาที",
          "fields": {
            "cooldown": {
              "path": "cooldown",
              "format": "secondsFromFrames",
              "tone": "condition"
            }
          }
        }
      ]
    }
  },
  "thunderTotem": {
    "cooldown": 720,
    "desc": "E: plant an 8-second storm totem. Every 0.45 seconds it chains 8 damage through up to 5 enemies in a wide area. 12s cooldown.",
    "icon": "ϟ",
    "name": "THUNDER TOTEM",
    "price": 76,
    "rarity": "rare",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "E: place a storm relay for {duration} seconds. Every {interval} seconds, lightning deals {damage} damage and chains through up to {targets} enemies. Connected pulses store charges. Press E again, or let time expire, to burst for {burst} damage plus {perCharge} per stored charge, up to {charges} charges.",
          "th": "E: ตั้งเสาส่งพายุเป็นเวลา {duration} วินาที ทุก {interval} วินาที สายฟ้าสร้างความเสียหาย {damage} และชิ่งผ่านศัตรูได้สูงสุด {targets} ตัว คลื่นที่โดนจะเก็บประจุ กด E อีกครั้งหรือรอหมดเวลาเพื่อระเบิด ทำความเสียหาย {burst} บวก {perCharge} ต่อประจุ เก็บได้สูงสุด {charges} ประจุ",
          "fields": {
            "duration": {
              "path": "data.skillReworks.thunderTotem.durationFrames",
              "format": "secondsFromFrames",
              "tone": "condition"
            },
            "interval": {
              "path": "data.skillReworks.thunderTotem.pulseFrames",
              "format": "secondsFromFrames",
              "tone": "condition"
            },
            "damage": {
              "path": "data.skillReworks.thunderTotem.pulseDamage",
              "format": "number",
              "tone": "damage"
            },
            "targets": {
              "path": "data.skillReworks.thunderTotem.chainTargets",
              "format": "integer",
              "tone": "condition"
            },
            "burst": {
              "path": "data.skillReworks.thunderTotem.detonationDamage",
              "format": "number",
              "tone": "damage"
            },
            "perCharge": {
              "path": "data.skillReworks.thunderTotem.damagePerCharge",
              "format": "number",
              "tone": "damage"
            },
            "charges": {
              "path": "data.skillReworks.thunderTotem.maxCharges",
              "format": "integer",
              "tone": "condition"
            }
          }
        },
        {
          "en": "Cooldown: {cooldown} seconds.",
          "th": "คูลดาวน์ {cooldown} วินาที",
          "fields": {
            "cooldown": {
              "path": "cooldown",
              "format": "secondsFromFrames",
              "tone": "condition"
            }
          }
        }
      ]
    }
  }
});

GAME_DATA.skillReworks = {
  "thunderTotem": {
    "catalog": {
      "name": "STORM RELAY",
      "icon": "ϟ",
      "cooldown": 720,
      "desc": "E: plant an 8-second relay that chains 9 lightning damage through five enemies every 0.5 seconds. Each connected pulse stores a charge. E again releases a 26–50 damage storm in a 300-radius burst; it also bursts when time runs out. 12s cooldown."
    },
    "durationFrames": 480,
    "placementDistance": 55,
    "pulseFrames": 30,
    "pulseDamage": 9,
    "chainTargets": 5,
    "chainReach": 600,
    "chainLinkRange": 280,
    "chainFalloff": 0.86,
    "pulseStunFrames": 8,
    "detonationDamage": 26,
    "damagePerCharge": 3,
    "maxCharges": 8,
    "detonationRadius": 300,
    "levelDamagePerRank": 0.15,
    "cooldownReductionPerRank": 0.1,
    "minimumCooldownScale": 0.65,
    "visual": {
      "primary": "#91edf4",
      "secondary": "#ffe1a3",
      "dark": "#17334a",
      "ivory": "#fff8de",
      "effectMs": 620,
      "maxEffects": 42,
      "runeRadius": 39,
      "beaconHeight": 42,
      "screenShake": 1.8
    }
  },
  "bladeHalo": {
    "catalog": {
      "name": "ASTRAL BLADES",
      "icon": "✣",
      "cooldown": 720,
      "desc": "E: orbit seven blades for 8 seconds, cutting nearby enemies for 10 damage every 0.25 seconds and blocking hostile shots. Every blocked shot charges the blades. E again launches seven piercing, seeking swords for 18–30 damage each; they launch automatically when time runs out. 12s cooldown."
    },
    "durationFrames": 480,
    "bladeCount": 7,
    "angularSpeed": 0.055,
    "orbitRadius": 76,
    "orbitWobble": 7,
    "orbitWobbleRate": 0.08,
    "orbitDamage": 10,
    "orbitHitCooldownMs": 250,
    "orbitInnerRadius": 36,
    "orbitOuterRadius": 114,
    "blockInnerRadius": 40,
    "blockOuterRadius": 110,
    "maxCharges": 10,
    "levelDamagePerRank": 0.15,
    "cooldownReductionPerRank": 0.1,
    "minimumCooldownScale": 0.65,
    "projectile": {
      "damage": 18,
      "damagePerCharge": 1.2,
      "speed": 14,
      "lifeFrames": 75,
      "pierce": 2,
      "homing": 0.07,
      "spread": 1.1,
      "radius": 5,
      "muzzleDistance": 28,
      "knockback": 2,
      "targetRange": 800
    },
    "visual": {
      "primary": "#d5bcff",
      "secondary": "#ff9cbc",
      "dark": "#312845",
      "ivory": "#fff8de",
      "effectMs": 520,
      "maxEffects": 42,
      "runeRadius": 120,
      "swordLength": 34,
      "screenShake": 1.4
    }
  },
  "phaseClock": {
    "catalog": {
      "name": "STASIS DIAL",
      "icon": "◷",
      "cooldown": 720,
      "desc": "E: slow enemies and hostile shots for 6 seconds and strike nearby foes for 12 damage. The dial stores 40% of actual damage dealt, up to 60 per enemy. E again echoes that stored damage plus 12 to marked enemies within 750 range and briefly freezes them. Time also releases automatically. 12s cooldown."
    },
    "durationFrames": 360,
    "openingDamage": 12,
    "openingRadius": 360,
    "bankFraction": 0.4,
    "bankCapPerTarget": 60,
    "releaseDamage": 12,
    "releaseRadius": 750,
    "releaseFreezeFrames": 45,
    "maxMarkedTargets": 80,
    "levelDamagePerRank": 0.15,
    "cooldownReductionPerRank": 0.1,
    "minimumCooldownScale": 0.65,
    "visual": {
      "primary": "#b6c8ff",
      "secondary": "#ffe1a3",
      "dark": "#242b47",
      "ivory": "#fff8de",
      "effectMs": 740,
      "maxEffects": 42,
      "runeRadius": 56,
      "markRadius": 19,
      "markDrawLimit": 16,
      "screenShake": 1.2
    }
  }
};

function rewindPursuit18(enemy) {
    var h = player && player.rewindHistory18, d = h && h.decoy;
    if (!d || d.dead || d.untilMs <= gameTimeMs || enemy.dead || enemy.hidden) return null;
    var paperDistance = Math.hypot(enemy.x - d.x, enemy.y - d.y), realDistance = Math.hypot(enemy.x - player.x, enemy.y - player.y);
    return paperDistance < 460 && paperDistance < realDistance * 1.25 + 55 ? d : null;
}

function rewindDecoyHit18(decoy, amount) {
    if (!decoy || decoy.dead) return;
    decoy.hitsRemaining -= amount || 1;
    pushEffect({ type: 'rewindPaperBurst18', x: decoy.x, y: decoy.y, color: '#9be8e2', life: 1, small: true });
    if (decoy.hitsRemaining <= 0) { decoy.dead = true; decoy.untilMs = gameTimeMs; }
}

function registerAdvancedSkills181() {
    'use strict';
    if (runtime.skills181) return runtime.skills181;
    var definitions = GAME_DATA.skillReworks;
    if (!definitions) throw new Error('Missing GAME_DATA.skillReworks.');

    var REWIND = 'rewindSteps', GUARD = 'aegisPulse', GRAVITY = 'singularity', OVER = 'overclock';
    var HISTORY_MS = 2000, MAX_SAMPLES = 128;
    var IVORY = '#fff4d6', GOLD = '#ffe2a0', TEAL = '#8deff3', WHITE = '#fff7df', PINK = '#ff91bc', ROSE = '#ff839c', BLUE = '#a5b3ff';
    var FRAME_MS = 1000 / 60;

    runtime.register('activeSkills', REWIND, Object.assign({
        id: REWIND,
        name: 'REWIND STEPS',
        expansion: '1.8',
        icon: '↶',
        rarity: 'rare',
        price: 86,
        cooldown: 480,
        desc: 'E: leave a visible time anchor for 3 seconds. Press E again to return safely, deal 24 damage and slow enemies by 55% for 3 seconds. Leave a 5-hit paper decoy for 3 seconds. 8s cooldown; spent HP, mana and ammunition stay spent.'
    }, GAME_DATA.activeSkills[REWIND] || {}));

    var tuning = {
        rewindSteps: { cooldown: 480, desc: 'E: leave a visible time anchor for 3 seconds. Press E again to return safely, deal 24 damage and slow enemies by 55% for 3 seconds. Leave a 5-hit paper decoy for 3 seconds. 8s cooldown; spent HP, mana and ammunition stay spent.' },
        aegisPulse: { cooldown: 420, desc: 'E: face your aim and guard a 140° arc for 1.4 seconds. The first 0.3 seconds reflect shots for at least 6 damage, restore 8 mana and refund 3s cooldown once. Later blocks restore 2 mana per shot.' },
        frostNova: { cooldown: 480, desc: 'E: shatter a 360-radius ice nova for 14 damage, freeze enemies for 3.5 seconds and erase nearby hostile shots. 8s cooldown.' },
        thunderTotem: { cooldown: 720, desc: 'E: plant an 8-second storm totem. Every 0.45 seconds it chains 8 damage through up to 5 enemies in a wide area. 12s cooldown.' },
        riftStep: { cooldown: 480, desc: 'E: blink through a 360-length rift, cutting enemies for 24 damage. Crossing a hostile shot grants +85% damage to your next attack and refunds half the cooldown. Dodging through a shot with this skill equipped grants the same reward. 8s cooldown.' },
        bladeHalo: { cooldown: 720, desc: 'E: summon seven blades for 8 seconds. Their orbit blocks shots and deals 65% more damage than before. 12s cooldown.' },
        phaseClock: { cooldown: 720, desc: 'E: fracture time for 6 seconds, slowing every enemy and hostile shot. A 360-radius clock burst also deals 12 damage. 12s cooldown.' },
        crimsonSurge: { cooldown: 720, desc: 'E: spend 1 HP, never your last, for 8 seconds of +55% damage and +65% attack speed. Gain brief protection, 25 mana and an opening 16-damage burst. 12s cooldown.' },
        overclock: { cooldown: 840, desc: 'E: gain 25 mana and 6 seconds of +85% attack speed. Each powered attack costs 1.5 extra mana for +40% damage and piercing shock shots. Press E again to vent stored mana as a burst; it also vents when time runs out. 14s cooldown.' },
        echoSeal: { cooldown: 720, desc: 'E: for 10 seconds, attacks repeat as spectral copies at 85% damage. Copies cost no extra mana or ammunition. 12s cooldown.' },
        singularity: { cooldown: 840, desc: 'E: place a gravity seal 300 units along your aim. It gathers and slows enemies for 4 seconds, then detonates for 36 damage. Press E again to detonate early. 14s cooldown.' }
    };
    Object.keys(tuning).forEach(function (id) {
        var d = ACTIVE_DEFS[id];
        if (d) { d.cooldown = tuning[id].cooldown; d.desc = tuning[id].desc; }
    });
    var ids = Object.keys(definitions).filter(function (id) { return !!ACTIVE_DEFS[id]; });
    ids.forEach(function (id) { Object.assign(ACTIVE_DEFS[id], definitions[id].catalog); });

    function config(id) { return definitions[id]; }
    function advScale(p, id) { return 1 + Math.max(0, (p.activeSkills[id] || 1) - 1) * config(id).levelDamagePerRank; }
    function levelScale19(p) { return 1 + Math.max(0, (p.activeLevel || 1) - 1) * .15; }

    function clearAdv(p, s) {
        if (!s) return;
        if (s.relay) s.relay.dead = true;
        if (s.halo) p.bladeHaloTimer = 0;
        s.relay = s.halo = s.dial = null;
    }
    function advState(p) {
        var s = p.advancedSkills181;
        if (!s || s.wave !== wave || s.biome !== currentBiome || s.trial !== arsenalTrial || gameTimeMs < s.lastMs) {
            clearAdv(p, s);
            s = p.advancedSkills181 = { wave: wave, biome: currentBiome, trial: arsenalTrial, lastMs: gameTimeMs, relay: null, halo: null, dial: null };
        }
        s.lastMs = gameTimeMs;
        return s;
    }
    function reworkState(p) {
        var s = p.skillRework19;
        if (!s || s.wave !== wave || s.biome !== currentBiome || s.trial !== arsenalTrial || gameTimeMs < s.lastMs - 1) {
            s = p.skillRework19 = { wave: wave, biome: currentBiome, trial: arsenalTrial, lastMs: gameTimeMs, anchor: null, guard: null, gravity: null, over: null, empoweredUntil: 0, dashReward: -1 };
        }
        s.lastMs = gameTimeMs;
        return s;
    }
    function newHistory(p) {
        var h = { samples: [], lastMs: gameTimeMs, wave: wave, biome: currentBiome, trial: arsenalTrial, decoy: null, trail: null };
        p.rewindHistory18 = h;
        return h;
    }
    function ensureHistory(p) {
        var h = p.rewindHistory18;
        if (!h || h.wave !== wave || h.biome !== currentBiome || h.trial !== arsenalTrial || gameTimeMs + 1e-6 < h.lastMs) h = newHistory(p);
        return h;
    }
    function recordHistory(p, h, time) {
        var points = h.samples, last = points[points.length - 1];
        h.lastMs = time;
        if (last && Math.abs(last.timeMs - time) < 1e-6) { last.x = p.x; last.y = p.y; return; }
        if (last && time - last.timeMs < 33.333 - 1e-6) return;
        points.push({ x: p.x, y: p.y, timeMs: time });
        while (points.length > MAX_SAMPLES || (points.length > 2 && points[1].timeMs < time - HISTORY_MS - 300)) points.shift();
    }
    function walkable(p, x, y) {
        if (!Number.isFinite(x) || !Number.isFinite(y) || Math.abs(x) > ARENA_LIMIT - p.radius - 1 || Math.abs(y) > ARENA_LIMIT - p.radius - 1) return false;
        for (var i = 0; i < obstacles.length; i++) {
            var o = obstacles[i];
            if (!o.dead && Math.hypot(x - o.x, y - o.y) < p.radius + (o.radius || 0) + 2) return false;
        }
        return true;
    }
    function safeAnchor(p, a) {
        if (walkable(p, a.x, a.y)) return { x: a.x, y: a.y };
        for (var r = 12; r <= 96; r += 12) for (var n = 0; n < 16; n++) {
            var x = a.x + Math.cos(n * TAU / 16) * r, y = a.y + Math.sin(n * TAU / 16) * r;
            if (walkable(p, x, y)) return { x: x, y: y };
        }
        return null;
    }
    function historyCandidate(p, h) {
        if (!h || !h.samples.length) return null;
        var points = h.samples, target = gameTimeMs - HISTORY_MS, old = points[0];
        for (var i = 0; i < points.length; i++) { if (points[i].timeMs <= target + 1e-6) old = points[i]; else break; }
        if (walkable(p, old.x, old.y)) return { x: old.x, y: old.y, timeMs: old.timeMs, safe: true };
        for (var j = 0; j < points.length; j++) if (points[j].timeMs >= old.timeMs && walkable(p, points[j].x, points[j].y))
            return { x: points[j].x, y: points[j].y, timeMs: points[j].timeMs, safe: true };
        for (var ring = 12; ring <= 96; ring += 12) for (var spoke = 0; spoke < 16; spoke++) {
            var angle = spoke * TAU / 16, x = old.x + Math.cos(angle) * ring, y = old.y + Math.sin(angle) * ring;
            if (walkable(p, x, y)) return { x: x, y: y, timeMs: old.timeMs, safe: true };
        }
        return null;
    }

    function startAdvCooldown(p, id) {
        var d = config(id), level = p.activeSkills[id] || p.activeLevel || 1;
        p.activeCooldown = p.activeCooldowns[id] = ACTIVE_DEFS[id].cooldown * Math.max(d.minimumCooldownScale, 1 - Math.max(0, level - 1) * d.cooldownReductionPerRank);
    }
    function startTunedCooldown(p, id) {
        var cd = ACTIVE_DEFS[id].cooldown * Math.max(.65, 1 - Math.max(0, (p.activeLevel || 1) - 1) * .1);
        p.activeCooldowns[id] = cd;
        p.activeCooldown = cd;
        return cd;
    }
    function flash181(id, x, y, radius, kind) {
        var v = config(id).visual, count = 0;
        for (var i = effects.length - 1; i >= 0; i--) if (effects[i].type === 'advancedSkill181' && effects[i].life > 0) {
            count++; if (count >= v.maxEffects) effects[i].life = 0;
        }
        pushEffect({ type: 'advancedSkill181', skill181: id, x: x, y: y, radius: radius, kind181: kind, life: 1, ageMs181: 0 });
    }
    function bloom19(x, y, color, radius, kind) {
        pushEffect({ type: 'activeBloom19', x: x, y: y, color: color, radius: radius, kind19: kind || 'rune', life: 1, ageMs19: 0 });
    }
    function hit181(p, e, amount, id) {
        return damageEnemy(e, amount, { sourceId: id, direct: false, silent: true, skill181: true });
    }
    function burst19(p, x, y, radius, amount, color, slow) {
        enemies.forEach(function (e) {
            if (e.dead || e.hidden || Math.hypot(e.x - x, e.y - y) > radius + e.radius) return;
            damageEnemy(e, amount * p.damageMultiplier(), { direct: false, sourceId: p.active, knockback: 3, angle: Math.atan2(e.y - y, e.x - x) });
            if (slow && !e.dead) { e.skillSlowUntil19 = gameTimeMs + 3000; e.skillSlowFactor19 = slow; }
        });
        bloom19(x, y, color, radius, slow ? 'clock' : 'rune');
    }

    function relayPulse(t) {
        var d = config('thunderTotem'), p = t.owner181, first = closestEnemy(t.x, t.y, d.chainReach);
        if (!first) return false;
        var seen = {}, points = [{ x: t.x, y: t.y }], e = first;
        for (var i = 0; i < d.chainTargets && e; i++) {
            seen[e.id] = true; points.push({ x: e.x, y: e.y });
            hit181(p, e, d.pulseDamage * t.power181 * Math.pow(d.chainFalloff, i), 'thunderTotem');
            if (!e.dead) e.stun = Math.max(e.stun, d.pulseStunFrames);
            e = closestEnemy(e.x, e.y, d.chainLinkRange, seen);
        }
        addLightning(points, d.visual.primary);
        t.charges181 = Math.min(d.maxCharges, t.charges181 + 1);
        flash181('thunderTotem', t.x, t.y, d.visual.runeRadius, 'pulse');
        return true;
    }
    function releaseRelay(p, s) {
        var t = s.relay, d = config('thunderTotem');
        if (!t || t.dead) return false;
        t.dead = true; s.relay = null;
        var damage = (d.detonationDamage + t.charges181 * d.damagePerCharge) * t.power181;
        enemies.forEach(function (e) { if (!e.dead && !e.hidden && Math.hypot(e.x - t.x, e.y - t.y) < d.detonationRadius + e.radius) hit181(p, e, damage, 'thunderTotem'); });
        bullets.forEach(function (b) { if (!b.dead && !b.friendly && Math.hypot(b.x - t.x, b.y - t.y) < d.detonationRadius) b.dead = true; });
        flash181('thunderTotem', t.x, t.y, d.detonationRadius, 'release');
        screenShake = Math.max(screenShake, d.visual.screenShake);
        return true;
    }
    function releaseHalo(p, s, seek) {
        var h = s.halo, d = config('bladeHalo'), shot = d.projectile;
        if (!h) return false;
        s.halo = null; p.bladeHaloTimer = 0;
        var targets = enemies.filter(function (e) { return !e.dead && !e.hidden && Math.hypot(e.x - p.x, e.y - p.y) < shot.targetRange; });
        targets.sort(function (a, b) { return Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y); });
        for (var i = 0; i < d.bladeCount; i++) {
            var target = seek && targets.length ? targets[i % targets.length] : null;
            var angle = target ? Math.atan2(target.y - p.y, target.x - p.x) : p.angle + (i / Math.max(1, d.bladeCount - 1) - .5) * shot.spread;
            bullets.push(new Bullet({
                type: 'astralSword181', sourceId: 'bladeHalo', friendly: true,
                x: p.x + Math.cos(angle) * shot.muzzleDistance, y: p.y + Math.sin(angle) * shot.muzzleDistance,
                angle: angle, speed: shot.speed, radius: shot.radius, life: shot.lifeFrames,
                damage: (shot.damage + h.charges * shot.damagePerCharge) * h.power,
                pierce: shot.pierce, homing: shot.homing, knockback: shot.knockback, color: d.visual.primary
            }));
        }
        capArray(bullets, 1200);
        flash181('bladeHalo', p.x, p.y, d.visual.runeRadius, 'release');
        screenShake = Math.max(screenShake, d.visual.screenShake);
        return true;
    }
    function releaseDial(p, s) {
        var dial = s.dial, d = config('phaseClock');
        if (!dial) return false;
        s.dial = null;
        Object.keys(dial.marks).forEach(function (key) {
            var mark = dial.marks[key], e = mark.enemy;
            if (!e || e.dead || e.hidden || Math.hypot(e.x - p.x, e.y - p.y) > d.releaseRadius + e.radius) return;
            hit181(p, e, d.releaseDamage * dial.power + mark.stored, 'phaseClock');
            if (!e.dead) e.freeze = Math.max(e.freeze, d.releaseFreezeFrames);
            flash181('phaseClock', e.x, e.y, e.radius + d.visual.markRadius, 'echo');
        });
        flash181('phaseClock', p.x, p.y, d.openingRadius, 'release');
        screenShake = Math.max(screenShake, d.visual.screenShake);
        return true;
    }

    function recallAnchor(p, s) {
        var a = s.anchor, q = a && safeAnchor(p, a);
        if (!q) { showToast('ANCHOR BLOCKED — MOVE THE FIGHT', GOLD); return false; }
        var sx = p.x, sy = p.y, h = ensureHistory(p);
        p.x = q.x; p.y = q.y; p.invuln = Math.max(p.invuln, 45); p.isDashing = false; p.dashTime = 0;
        if (h) {
            h.trail = { points: [{ x: sx, y: sy }, { x: q.x, y: q.y }], startedMs: gameTimeMs, untilMs: gameTimeMs + 520 };
            h.decoy = { x: sx, y: sy, radius: p.radius, startedMs: gameTimeMs, untilMs: gameTimeMs + 3000, hitsRemaining: 5, dead: false };
            h.samples = [{ x: q.x, y: q.y, timeMs: gameTimeMs }];
        }
        s.anchor = null;
        burst19(p, q.x, q.y, 240, 24 * a.scale, TEAL, .45);
        bloom19(sx, sy, GOLD, 85, 'clock');
        showToast('BACK IN A HEARTBEAT', TEAL); sfx('skill'); updateCooldownHUD();
        return true;
    }
    function perfectRift(p, s, serial) {
        if (serial !== undefined && s.dashReward === serial) return;
        if (serial !== undefined) s.dashReward = serial;
        s.empoweredUntil = gameTimeMs + 5000;
        p.activeCooldowns.riftStep = Math.max(0, (p.activeCooldowns.riftStep || 0) - ACTIVE_DEFS.riftStep.cooldown * .5);
        if (p.active === 'riftStep') p.activeCooldown = p.activeCooldowns.riftStep;
        bloom19(p.x, p.y, GOLD, 95, 'perfect');
        addFloat('PERFECT · NEXT ATTACK +85%', p.x, p.y - 38, GOLD);
    }
    function detonateGravity(p, s) {
        var f = s.gravity;
        if (!f || f.detonated19) return false;
        f.detonated19 = true; f.dead = true; s.gravity = null;
        burst19(p, f.x, f.y, 300, 36 * f.scale19, '#c6abff', .55);
        bullets.forEach(function (b) { if (!b.dead && !b.friendly && Math.hypot(b.x - f.x, b.y - f.y) < 300) b.dead = true; });
        bloom19(f.x, f.y, WHITE, 220, 'gravity');
        screenShake = Math.max(screenShake, 2);
        return true;
    }
    function ventOverclock(p, s) {
        var o = s.over;
        if (!o) return false;
        s.over = null; p.overclock = 0;
        burst19(p, p.x, p.y, 260, Math.min(90, 10 + o.spent * 1.8) * o.scale, TEAL, 0);
        bloom19(p.x, p.y, GOLD, 160, 'electric');
        addFloat('VENT · ' + fmt(o.spent) + ' MANA', p.x, p.y - 34, TEAL);
        return true;
    }

    function useAdvancedSkill(p, id) {
        if (!gameActive || p.hp <= 0) return false;
        var s = advState(p), d = config(id);
        if (id === 'thunderTotem' && s.relay && !s.relay.dead) { releaseRelay(p, s); sfx('skill'); updateCooldownHUD(); return true; }
        if (id === 'bladeHalo' && s.halo) { releaseHalo(p, s, true); sfx('skill'); updateCooldownHUD(); return true; }
        if (id === 'phaseClock' && s.dial) { releaseDial(p, s); sfx('skill'); updateCooldownHUD(); return true; }
        if ((p.activeCooldowns[id] || 0) > 0 || p.activeCooldown > 0) return false;
        startAdvCooldown(p, id);
        var power = p.damageMultiplier() * advScale(p, id);
        if (id === 'thunderTotem') {
            var t = new Totem(p.x + Math.cos(p.angle) * d.placementDistance, p.y + Math.sin(p.angle) * d.placementDistance);
            t.skillStorm19 = true; t.relay181 = true; t.owner181 = p; t.power181 = power; t.charges181 = 0;
            t.life = d.durationFrames; t.timer = d.pulseFrames; s.relay = t; totems.push(t);
            flash181(id, t.x, t.y, d.visual.runeRadius, 'cast');
        } else if (id === 'bladeHalo') {
            p.bladeHaloTimer = d.durationFrames; p.bladeHaloAngle = p.angle; p.bladeHaloClock = 0;
            s.halo = { power: power, charges: 0, hitAt: {}, startedMs: gameTimeMs };
            flash181(id, p.x, p.y, d.visual.runeRadius, 'cast');
        } else if (id === 'phaseClock') {
            worldSlowTimer = Math.max(worldSlowTimer, d.durationFrames);
            enemies.forEach(function (e) { if (!e.dead && !e.hidden && Math.hypot(e.x - p.x, e.y - p.y) < d.openingRadius + e.radius) hit181(p, e, d.openingDamage * power, id); });
            s.dial = { power: power, startedMs: gameTimeMs, untilMs: gameTimeMs + d.durationFrames * FRAME_MS, marks: {}, count: 0 };
            flash181(id, p.x, p.y, d.openingRadius, 'cast');
        }
        sfx('skill'); updateCooldownHUD();
        return true;
    }

    function useTunedSkill(p, id) {
        if (!gameActive || p.hp <= 0) return false;
        var s = reworkState(p), scale = levelScale19(p);
        if (id === REWIND && s.anchor && s.anchor.untilMs > gameTimeMs) return recallAnchor(p, s);
        if (id === GRAVITY && s.gravity && !s.gravity.dead) { detonateGravity(p, s); sfx('skill'); updateCooldownHUD(); return true; }
        if (id === OVER && s.over) { ventOverclock(p, s); sfx('skill'); updateCooldownHUD(); return true; }
        if ((p.activeCooldowns[id] || 0) > 0 || p.activeCooldown > 0) return false;
        startTunedCooldown(p, id);
        if (id === REWIND) {
            if (!p.rewindHistory18) newHistory(p);
            s.anchor = { x: p.x, y: p.y, angle: p.angle, startedMs: gameTimeMs, untilMs: gameTimeMs + 3000, scale: scale };
            p.invuln = Math.max(p.invuln, 15);
            bloom19(p.x, p.y, GOLD, 78, 'clock');
            showToast('ANCHOR SET · E TO RETURN', GOLD);
        } else if (id === GUARD) {
            s.guard = { angle: p.angle, startedMs: gameTimeMs, untilMs: gameTimeMs + 1400, rewarded: false };
            bloom19(p.x, p.y, TEAL, 90, 'guard');
        } else if (id === 'frostNova') {
            burst19(p, p.x, p.y, 360, 14 * scale, '#b9ecff', 0);
            for (var fi = 0; fi < enemies.length; fi++) if (!enemies[fi].dead && Math.hypot(enemies[fi].x - p.x, enemies[fi].y - p.y) < 360 + enemies[fi].radius) {
                enemies[fi].freeze = Math.max(enemies[fi].freeze, 210);
                enemies[fi].stun = Math.max(enemies[fi].stun, 24);
            }
            bullets.forEach(function (b) { if (!b.dead && !b.friendly && Math.hypot(b.x - p.x, b.y - p.y) < 380) b.dead = true; });
            bloom19(p.x, p.y, WHITE, 260, 'ice');
        } else if (id === 'riftStep') {
            var sx = p.x, sy = p.y, length = 360;
            while (length > 0 && !walkable(p, sx + Math.cos(p.angle) * length, sy + Math.sin(p.angle) * length)) length -= 12;
            if (length <= 0) { p.activeCooldowns[id] = p.activeCooldown = 0; showToast('NO CLEAR EXIT', GOLD); return false; }
            p.x = sx + Math.cos(p.angle) * length; p.y = sy + Math.sin(p.angle) * length; p.invuln = Math.max(p.invuln, 55);
            var ca = Math.cos(p.angle), sa = Math.sin(p.angle), crossed = false;
            enemies.forEach(function (e) {
                var dx = e.x - sx, dy = e.y - sy, along = dx * ca + dy * sa, side = Math.abs(dx * sa - dy * ca);
                if (!e.dead && along >= -e.radius && along <= length + e.radius && side < e.radius + 32)
                    damageEnemy(e, 24 * scale * p.damageMultiplier(), { sourceId: id, direct: true, knockback: 6, angle: p.angle, status: 'rift' });
            });
            bullets.forEach(function (b) {
                var dx = b.x - sx, dy = b.y - sy, along = dx * ca + dy * sa, side = Math.abs(dx * sa - dy * ca);
                if (!b.dead && !b.friendly && along >= 0 && along <= length && side < (b.radius || 2) + p.radius + 10) { b.dead = true; crossed = true; }
            });
            addBeam(sx, sy, p.x, p.y, PINK, 15); addBeam(sx, sy, p.x, p.y, WHITE, 3);
            bloom19(sx, sy, PINK, 90, 'rift'); bloom19(p.x, p.y, GOLD, 95, 'rift');
            if (crossed) perfectRift(p, s);
        } else if (id === 'crimsonSurge') {
            p.hp = Math.max(1, p.hp - 1); p.berserk = 480; p.invuln = Math.max(p.invuln, 30);
            p.mana = Math.min(p.maxMana, p.mana + 25);
            burst19(p, p.x, p.y, 200, 16 * scale, '#ff778e', 0);
            updateHUD();
        } else if (id === OVER) {
            p.overclock = 360; p.mana = Math.min(p.maxMana, p.mana + 25);
            s.over = { untilMs: gameTimeMs + 6000, startedMs: gameTimeMs, spent: 0, scale: scale };
            bloom19(p.x, p.y, TEAL, 150, 'electric');
            showToast('OVERCLOCK · E TO VENT', TEAL);
        } else if (id === 'echoSeal') {
            p.echoSealTimer = 600;
            bloom19(p.x, p.y, '#f3aaff', 200, 'echo');
        } else if (id === GRAVITY) {
            var gx = clamp(p.x + Math.cos(p.angle) * 300, -ARENA_LIMIT + 50, ARENA_LIMIT - 50),
                gy = clamp(p.y + Math.sin(p.angle) * 300, -ARENA_LIMIT + 50, ARENA_LIMIT - 50);
            var f = spawnField(gx, gy, 210, 'activeGravity19', 240);
            f.scale19 = scale; f.owner19 = p; s.gravity = f;
            bloom19(gx, gy, '#c6abff', 150, 'gravity');
            showToast('GRAVITY SEAL · E TO COLLAPSE', '#c6abff');
        }
        sfx('skill'); updateCooldownHUD();
        return true;
    }

    Player.prototype.useActive = function () {
        if (!this.active) {
            showToast('FIND A SKILL IN THE ARMORY', '#9b59b6');
            return false;
        }
        if (definitions[this.active]) return useAdvancedSkill(this, this.active);
        if (tuning[this.active]) return useTunedSkill(this, this.active);
        return false;
    };

    Player.prototype.updateBladeHalo = function (step) {
        var s = advState(this), h = s.halo, d = config('bladeHalo');
        if (!h) return updateLegacyBladeHalo185(this, step);
        this.bladeHaloAngle += d.angularSpeed * step;
        if (this.bladeHaloTimer <= 0) { releaseHalo(this, s, true); return; }
        for (var i = 0; i < bullets.length; i++) {
            var b = bullets[i];
            if (b.dead || b.friendly) continue;
            var range = Math.hypot(b.x - this.x, b.y - this.y);
            if (range > d.blockInnerRadius && range < d.blockOuterRadius + (b.radius || 0)) {
                b.dead = true;
                h.charges = Math.min(d.maxCharges, h.charges + 1);
                flash181('bladeHalo', b.x, b.y, d.visual.markRadius || d.projectile.radius * 4, 'block');
            }
        }
        for (var j = 0; j < enemies.length; j++) {
            var e = enemies[j];
            if (e.dead || e.hidden || gameTimeMs < (h.hitAt[e.id] || 0)) continue;
            var distance = Math.hypot(e.x - this.x, e.y - this.y);
            if (distance + e.radius > d.orbitInnerRadius && distance - e.radius < d.orbitOuterRadius) {
                h.hitAt[e.id] = gameTimeMs + d.orbitHitCooldownMs;
                hit181(this, e, d.orbitDamage * h.power, 'bladeHalo');
            }
        }
    };

    Totem.prototype.update = function (step) {
        if (this.relay181) {
            var owner = this.owner181, s = owner && advState(owner), d = config('thunderTotem');
            if (!owner || owner.hp <= 0 || !s || s.relay !== this || this.dead) { this.dead = true; return; }
            this.life -= step; this.timer += step;
            if (this.life <= 0) { releaseRelay(owner, s); return; }
            while (this.timer >= d.pulseFrames) { this.timer -= d.pulseFrames; relayPulse(this); }
            return;
        }
        if (this.skillStorm19) {
            this.life -= step; this.timer += step;
            if (this.life <= 0) { this.dead = true; return; }
            if (this.timer >= 27) {
                this.timer %= 27;
                var se = closestEnemy(this.x, this.y, 600);
                var tOwner = this.owner || (this.ownerId && typeof playerByNetId === 'function' && playerByNetId(this.ownerId)) || player;
                if (se && tOwner) { chainLightning(this, se, 8 * (this.scale19 || 1) * tOwner.damageMultiplier(), 5, TEAL, false); bloom19(this.x, this.y, GOLD, 48, 'electric'); }
            }
            return;
        }
        this.life -= step;
        this.timer += step;
        if (this.life <= 0) this.dead = true;
        if (this.timer > 42) {
            this.timer = 0;
            var e = closestEnemy(this.x, this.y, 420);
            var tOwner2 = this.owner || (this.ownerId && typeof playerByNetId === 'function' && playerByNetId(this.ownerId)) || player;
            if (e && tOwner2) chainLightning(this, e, 5 * tOwner2.damageMultiplier(), 3, '#74b9ff', false);
        }
    };

    function diamond181(g, x, y, r, fill) {
        g.beginPath(); g.moveTo(x, y - r); g.lineTo(x + r * .65, y); g.lineTo(x, y + r); g.lineTo(x - r * .65, y); g.closePath(); if (fill) g.fill(); g.stroke();
    }
    function sword181(g, length, v) {
        g.fillStyle = v.ivory; g.strokeStyle = v.primary; g.lineWidth = 1.2;
        g.beginPath(); g.moveTo(length * .55, 0); g.lineTo(-length * .12, -4); g.lineTo(-length * .24, 0); g.lineTo(-length * .12, 4); g.closePath(); g.fill(); g.stroke();
        g.strokeStyle = v.secondary; g.lineWidth = 2; g.beginPath(); g.moveTo(-length * .18, -7); g.lineTo(-length * .08, 7); g.stroke();
        g.strokeStyle = v.dark; g.lineWidth = 3; g.beginPath(); g.moveTo(-length * .19, 0); g.lineTo(-length * .42, 0); g.stroke();
    }
    function star19(g, x, y, r) {
        g.beginPath(); g.moveTo(x - r, y); g.lineTo(x - r * .2, y - r * .2); g.lineTo(x, y - r); g.lineTo(x + r * .2, y - r * .2); g.lineTo(x + r, y); g.lineTo(x + r * .2, y + r * .2); g.lineTo(x, y + r); g.lineTo(x - r * .2, y + r * .2); g.closePath(); g.fill();
    }
    function starColor(g, x, y, r, color) {
        g.fillStyle = color; g.beginPath(); g.moveTo(x - r, y); g.quadraticCurveTo(x, y, x, y - r); g.quadraticCurveTo(x, y, x + r, y); g.quadraticCurveTo(x, y, x, y + r); g.quadraticCurveTo(x, y, x - r, y); g.fill();
    }
    function lineStroke(g, x, y, tx, ty, color, width) {
        g.strokeStyle = color; g.lineWidth = width; g.beginPath(); g.moveTo(x, y); g.lineTo(tx, ty); g.stroke();
    }
    function diamondStroke(g, x, y, r, color) {
        g.strokeStyle = color; g.beginPath(); g.moveTo(x - r, y); g.lineTo(x, y - r); g.lineTo(x + r, y); g.lineTo(x, y + r); g.closePath(); g.stroke();
    }
    function paperFigure(g, x, y, scale, alpha, accent) {
        g.save(); g.translate(x, y); g.scale(scale, scale); g.globalAlpha *= alpha; g.lineJoin = 'round';
        g.fillStyle = IVORY; g.strokeStyle = accent; g.lineWidth = 1.4;
        g.beginPath(); g.moveTo(-8, -5); g.lineTo(7, -7); g.lineTo(9, 6); g.lineTo(-7, 7); g.closePath(); g.fill(); g.stroke();
        g.fillStyle = '#568488'; g.fillRect(-4, -2, 9, 2); lineStroke(g, -7, -4, 7, -6, GOLD, 1);
        g.fillStyle = IVORY; g.beginPath(); g.moveTo(-5, 8); g.lineTo(6, 7); g.lineTo(12, 22); g.lineTo(1, 19); g.lineTo(-9, 23); g.closePath(); g.fill(); g.stroke();
        lineStroke(g, 0, 10, 0, 18, GOLD, 1); lineStroke(g, -5, 11, -12, 16, IVORY, 3); lineStroke(g, 6, 10, 12, 15, IVORY, 3);
        lineStroke(g, -3, 22, -6, 27, accent, 2.5); lineStroke(g, 7, 21, 9, 26, accent, 2.5);
        g.restore();
    }
    function drawRelay(t, g) {
        var d = config('thunderTotem'), v = d.visual, age = (d.durationFrames - t.life) * FRAME_MS / 1000, full = runtimeSettings.graphicsParticles !== 'off';
        g.save(); g.translate(t.x, t.y); g.lineCap = 'round'; g.lineJoin = 'round';
        g.fillStyle = v.dark; g.strokeStyle = v.secondary; g.lineWidth = 1.6;
        g.beginPath(); g.moveTo(-14, 12); g.lineTo(-10, -19); g.lineTo(0, -v.beaconHeight); g.lineTo(10, -19); g.lineTo(14, 12); g.closePath(); g.fill(); g.stroke();
        g.fillStyle = v.primary; diamond181(g, 0, -25, 9 + Math.sin(age * 4) * 1.3, true);
        g.strokeStyle = v.primary; g.globalAlpha = .7; g.lineWidth = 1; g.beginPath(); g.ellipse(0, 12, v.runeRadius, v.runeRadius * .34, 0, 0, TAU); g.stroke();
        for (var i = 0; i < d.maxCharges; i++) { var a = -Math.PI / 2 + i * TAU / d.maxCharges; g.globalAlpha = i < t.charges181 ? .95 : .22; g.fillStyle = v.secondary; g.fillRect(Math.cos(a) * 24 - 1.5, Math.sin(a) * 8 + 12 - 1.5, 3, 3); }
        if (full) { g.globalAlpha = .5; g.save(); g.translate(0, -24); g.rotate(age * .65); g.strokeStyle = v.ivory; diamond181(g, 0, 0, 18, false); g.restore(); }
        g.restore();
    }
    function drawHalo(p, h, g) {
        var d = config('bladeHalo'), v = d.visual, full = runtimeSettings.graphicsParticles !== 'off';
        g.save(); g.translate(p.x, p.y); g.strokeStyle = v.primary; g.lineWidth = 1.1; g.globalAlpha = .38;
        g.beginPath(); g.ellipse(0, 8, d.orbitOuterRadius, d.orbitOuterRadius * .65, 0, 0, TAU); g.stroke();
        if (full) for (var i = 0; i < d.bladeCount; i++) {
            var a = p.bladeHaloAngle + i * TAU / d.bladeCount; g.strokeStyle = i % 2 ? v.secondary : v.primary; g.globalAlpha = .48;
            g.beginPath(); g.arc(0, 0, d.orbitRadius, a - .52, a - .08); g.stroke();
        }
        if (h.charges > 0) { g.globalAlpha = .9; g.strokeStyle = v.secondary; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, 31, -Math.PI / 2, -Math.PI / 2 + TAU * h.charges / d.maxCharges); g.stroke(); }
        g.restore();
    }
    function drawDial(p, dial, g) {
        var d = config('phaseClock'), v = d.visual, full = runtimeSettings.graphicsParticles !== 'off', life = clamp((dial.untilMs - gameTimeMs) / (d.durationFrames * FRAME_MS), 0, 1);
        g.save(); g.translate(p.x, p.y); g.lineCap = 'round'; g.strokeStyle = v.primary; g.lineWidth = 1.4; g.globalAlpha = .7;
        g.beginPath(); g.arc(0, 0, v.runeRadius, -Math.PI / 2, -Math.PI / 2 + life * TAU); g.stroke();
        g.strokeStyle = v.secondary; g.lineWidth = 1;
        for (var i = 0; i < 12; i++) { var a = i * TAU / 12; g.beginPath(); g.moveTo(Math.cos(a) * (v.runeRadius - 6), Math.sin(a) * (v.runeRadius - 6)); g.lineTo(Math.cos(a) * (v.runeRadius - (i % 3 ? 9 : 13)), Math.sin(a) * (v.runeRadius - (i % 3 ? 9 : 13))); g.stroke(); }
        g.restore();
        var marks = Object.keys(dial.marks), drawn = 0;
        for (var j = 0; j < marks.length && drawn < v.markDrawLimit; j++) {
            var mark = dial.marks[marks[j]], e = mark.enemy; if (!e || e.dead || e.hidden) continue; drawn++;
            g.save(); g.translate(e.x, e.y - e.radius - v.markRadius); g.lineWidth = 1.2; g.strokeStyle = v.secondary; g.globalAlpha = .8; diamond181(g, 0, 0, 7, false);
            if (full) { g.strokeStyle = v.primary; g.globalAlpha = .5; g.beginPath(); g.arc(0, 0, 11, -Math.PI / 2, -Math.PI / 2 + TAU * Math.min(1, mark.stored / (d.bankCapPerTarget * advScale(p, 'phaseClock')))); g.stroke(); } g.restore();
        }
    }
    function drawRewind(p, g) {
        var h = p.rewindHistory18; if (!h) return;
        var full = runtimeSettings.graphicsParticles !== 'off'; g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.shadowBlur = 0;
        if (!p.skillRework19 && p.active === REWIND && (p.activeCooldowns[REWIND] || 0) <= 0 && h.samples.length > 5) {
            var dest = historyCandidate(p, h);
            if (dest && Math.hypot(dest.x - p.x, dest.y - p.y) > 24) {
                if (full) {
                    g.globalAlpha = .18; g.strokeStyle = IVORY; g.lineWidth = 1; g.setLineDash([2, 6]); g.beginPath();
                    for (var i = 0; i < h.samples.length; i++) { var s = h.samples[i]; if (i === 0) g.moveTo(s.x, s.y); else g.lineTo(s.x, s.y); }
                    g.stroke(); g.setLineDash([]);
                }
                g.globalAlpha = .7; diamondStroke(g, dest.x, dest.y, 9, GOLD); g.beginPath(); g.strokeStyle = TEAL; g.lineWidth = 1.2; g.arc(dest.x, dest.y, 5, .3, TAU - 1); g.stroke();
                lineStroke(g, dest.x, dest.y, dest.x, dest.y - 3, IVORY, 1); lineStroke(g, dest.x, dest.y, dest.x - 3, dest.y + 1, IVORY, 1);
            }
        }
        var trail = h.trail;
        if (trail && full) {
            var age = gameTimeMs - trail.startedMs, fade = Math.max(0, 1 - age / 520), points = trail.points;
            g.globalAlpha = fade * .7; g.strokeStyle = TEAL; g.lineWidth = 2; g.beginPath();
            points.forEach(function (pt, idx) { if (idx === 0) g.moveTo(pt.x, pt.y); else g.lineTo(pt.x, pt.y); }); g.stroke();
            g.globalAlpha = fade * .8; g.strokeStyle = IVORY; g.lineWidth = .8; g.setLineDash([10, 7]); g.stroke(); g.setLineDash([]);
            for (var n = 0; n < 3; n++) { var pt = points[Math.floor((points.length - 1) * (n + 1) / 4)]; if (pt) paperFigure(g, pt.x, pt.y - 8, .75, fade * .5, n % 2 ? ROSE : BLUE); }
        }
        var d = h.decoy;
        if (d && !d.dead && d.untilMs > gameTimeMs) {
            var elapsed = gameTimeMs - d.startedMs, dfade = Math.min(1, (d.untilMs - gameTimeMs) / 180), pulse = Math.min(1, elapsed / 100);
            g.globalAlpha = dfade; paperFigure(g, d.x, d.y - 6, .8 + pulse * .2, 1, TEAL);
            g.strokeStyle = GOLD; g.lineWidth = 1.2; g.globalAlpha = dfade * .8; g.beginPath(); g.ellipse(d.x, d.y + 21, 19, 6, 0, 0, TAU); g.stroke();
            for (var mark = 0; mark < d.hitsRemaining; mark++) starColor(g, d.x + (mark - (d.hitsRemaining - 1) / 2) * 8, d.y - 28, 2.2, GOLD);
            if (full) { g.globalAlpha = dfade * .65; g.save(); g.translate(d.x, d.y); g.rotate(elapsed * .0009); diamondStroke(g, 0, 0, 32, GOLD); g.restore(); }
        }
        g.restore();
    }

    Totem.prototype.draw = function () {
        if (this.relay181) return drawRelay(this, ctx);
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.strokeStyle = '#74b9ff';
        ctx.lineWidth = 3;
        ctx.strokeRect(-9, -14, 18, 28);
        ctx.rotate(visualTick * 0.03);
        ctx.beginPath();
        ctx.arc(0, 0, 18, 0, TAU);
        ctx.stroke();
        ctx.restore();
    };

    function interceptGuard(b, x, y, p, s) {
        var g = s.guard;
        if (!g || g.untilMs <= gameTimeMs || b.dead || b.friendly || b.noContact || b.launchDelay > 0) return false;
        var t = sisuSegmentHit(x, y, b.x, b.y, p.x, p.y, 74 + (b.radius || 2));
        if (!Number.isFinite(t)) return false;
        var hx = x + (b.x - x) * t, hy = y + (b.y - y) * t;
        if (Math.abs(angleDiff(Math.atan2(hy - p.y, hx - p.x), g.angle)) > 70 * Math.PI / 180) return false;
        if ((hx - p.x) * b.vx + (hy - p.y) * b.vy >= 0) return false;
        if (gameTimeMs - g.startedMs <= 300) {
            var target = closestEnemy(hx, hy, 900), a = target ? Math.atan2(target.y - hy, target.x - hx) : Math.atan2(-b.vy, -b.vx), speed = Math.max(8, Math.hypot(b.vx, b.vy) * 1.35);
            b.x = hx; b.y = hy; b.friendly = true; b.vx = Math.cos(a) * speed; b.vy = Math.sin(a) * speed; b.speed = speed; b.angle = a;
            b.damage = Math.max(6, b.damage * 2); b.color = GOLD; b.reflected = true; b.sourceId = GUARD; b.life = Math.max(b.life, 90);
            if (!g.rewarded) {
                g.rewarded = true;
                p.mana = Math.min(p.maxMana, p.mana + 8);
                p.activeCooldowns[GUARD] = Math.max(0, (p.activeCooldowns[GUARD] || 0) - 180);
                if (p.active === GUARD) p.activeCooldown = p.activeCooldowns[GUARD];
                addFloat('PERFECT GUARD', p.x, p.y - 40, GOLD);
            }
            bloom19(hx, hy, GOLD, 65, 'perfect');
        } else {
            b.dead = true;
            p.mana = Math.min(p.maxMana, p.mana + 2);
            bloom19(hx, hy, TEAL, 35, 'guard');
        }
        return true;
    }

    var executionDepth19 = 0;
    function poweredAttack(p, w, c, perform) {
        if (typeof c === "function" && perform === undefined) { perform = c; c = (w && typeof w === "object" && !w.id) ? w : { power: Number(w) || 1 }; w = p && p.weapon; }
        c = c || {};
        var primary = p === player && !c.echo && !c.floating, s = primary ? reworkState(p) : null;
        var perfectAttack = s && s.empoweredUntil > gameTimeMs, o = s && s.over, surcharge = o && p.mana >= 1.5 ? 1.5 : 0;
        var previous = p.skillAttackScale19, oldUseMs = p.manaLastUseMs, beforeBullets = bullets.length, result;
        if (surcharge) p.spendMana(surcharge);
        p.skillAttackScale19 = (previous || 1) * (perfectAttack ? 1.85 : 1) * (surcharge ? 1.4 : 1);
        try { result = perform(); } finally { p.skillAttackScale19 = previous; }
        if (result === false) {
            if (surcharge) { p.mana = Math.min(p.maxMana, p.mana + surcharge); p.manaLastUseMs = oldUseMs; }
            return result;
        }
        if (surcharge) {
            o.spent += surcharge;
            for (var i = beforeBullets; i < bullets.length; i++) if (bullets[i].friendly) {
                bullets[i].pierce = (bullets[i].pierce || 0) + 1;
                bullets[i].status = 'shock';
                bullets[i].skillCharged19 = true;
            }
            if (gameTimeMs >= (o.lastFxMs || 0) + 100) {
                o.lastFxMs = gameTimeMs;
                bloom19(p.x + Math.cos(p.angle) * 24, p.y + Math.sin(p.angle) * 24, TEAL, 30, 'electric');
            }
        }
        if (perfectAttack) {
            s.empoweredUntil = 0;
            bloom19(p.x, p.y, GOLD, 110, 'perfect');
        }
        return result;
    }

    var oldExecute = runtime.weapons.execute;
    runtime.weapons.execute = function (p, w, c) {
        var owner = this;
        return poweredAttack(p, w, c, function () {
            executionDepth19++;
            try { return oldExecute.call(owner, p, w, c); } finally { executionDepth19--; }
        });
    };
    var oldSisuFire = sisuFire;
    sisuFire = function (p, w, mag, options) {
        var args = arguments; options = options || {};
        if (executionDepth19) return oldSisuFire.apply(this, args);
        return poweredAttack(p, w, options, function () { return oldSisuFire.apply(null, args); });
    };

    runtime.onEnemyDamaged('phaseClockBank19', function (e, appliedAmount, before) {
        var p = player, s = p && advState(p), dial = s && s.dial;
        if (dial && s.dial === dial && e && before > e.hp) {
            var d = config('phaseClock'), key = String(e.id), mark = dial.marks[key];
            if (!mark && dial.count < d.maxMarkedTargets) { mark = dial.marks[key] = { enemy: e, stored: 0 }; dial.count++; }
            if (mark) mark.stored = Math.min(d.bankCapPerTarget * advScale(p, 'phaseClock'), mark.stored + Math.min(before, before - e.hp) * d.bankFraction);
        }
    });

    var originalHUD = updateCooldownHUD;
    updateCooldownHUD = function () {
        if (mainPlayer && player && player !== mainPlayer) return;
        originalHUD.apply(this, arguments);
        var hudOwner = mainPlayer || player;
        if (!hudOwner) return;
        var adv = hudOwner.advancedSkills181, rew = hudOwner.skillRework19, id = hudOwner.active, label = null;
        if (adv) {
            if (id === 'thunderTotem' && adv.relay && !adv.relay.dead) label = 'E\nDISCHARGE';
            if (id === 'bladeHalo' && adv.halo) label = 'E\nLAUNCH';
            if (id === 'phaseClock' && adv.dial) label = 'E\nRELEASE';
        }
        if (rew) {
            if (id === REWIND && rew.anchor && rew.anchor.untilMs > gameTimeMs) label = 'E\nRECALL ' + ((rew.anchor.untilMs - gameTimeMs) / 1000).toFixed(1);
            else if (id === GRAVITY && rew.gravity && !rew.gravity.dead) label = 'E\nCOLLAPSE';
            else if (id === OVER && rew.over) label = 'E\nVENT';
        }
        if (label) {
            hudText('active-label', label);
            hudStyle('active-cd', 'height', '0%');
            hudStyle('mobile-active-cd', 'height', '0%');
        }
        var button = el('btn-ability');
        if (button) button.title = label ? label.replace('\n', ' · ') : hudOwner.active ? ACTIVE_DEFS[hudOwner.active].desc : 'Find an active skill';
    };

    function resetRewind() {
        var list = typeof partyPlayers === 'function' ? partyPlayers() : (player ? [player] : []);
        for (var i = 0; i < list.length; i++) if (list[i]) newHistory(list[i]);
    }
    var prepare = prepareEnvironment;
    prepareEnvironment = function () { var result = prepare.apply(this, arguments); resetRewind(); return result; };
    var start = startWave;
    startWave = function () { var result = start.apply(this, arguments); resetRewind(); return result; };
    var clearTrial = clearTrialArena;
    clearTrialArena = function () { var result = clearTrial.apply(this, arguments); resetRewind(); return result; };
    runtime.trial.clear = clearTrialArena;

    runtime.defineProjectileModel('astralSword181', { defaults: { type: 'astralSword181', friendly: true } });
    runtime.defineProjectileRenderer('astralSword181', {
        draw: function (b, g) {
            var v = config('bladeHalo').visual; g.save(); g.lineCap = 'round';
            if (runtimeSettings.graphicsParticles !== 'off') { g.globalAlpha = .4; g.strokeStyle = v.primary; g.lineWidth = 3; g.beginPath(); g.moveTo(-v.swordLength * 1.4, 0); g.lineTo(0, 0); g.stroke(); }
            g.globalAlpha = 1; sword181(g, v.swordLength, v); g.restore();
        }
    });
    runtime.defineEffectModel('advancedSkill181', {
        update: function (e, step) { e.ageMs181 += step * FRAME_MS; e.life = Math.max(0, 1 - e.ageMs181 / config(e.skill181).visual.effectMs); },
        draw: function (e, g) {
            var d = config(e.skill181), v = d.visual, t = 1 - e.life, r = Math.max(1, e.radius * (1 - Math.pow(1 - t, 3))), full = runtimeSettings.graphicsParticles !== 'off';
            g.save(); g.translate(e.x, e.y); g.globalAlpha = Math.pow(1 - t, 1.3); g.strokeStyle = v.primary; g.lineWidth = 1 + 2 * (1 - t); g.lineCap = 'round';
            g.beginPath(); g.ellipse(0, 0, r, r * .72, -.1, 0, TAU); g.stroke();
            g.strokeStyle = v.secondary; g.lineWidth = 1; g.save(); g.rotate(-t * .6); diamond181(g, 0, 0, r * .72, false); g.restore();
            if (full) {
                var count = runtimeSettings.graphicsParticles === 'reduced' ? 4 : 8;
                for (var i = 0; i < count; i++) {
                    var a = i * TAU / count + t * .4, x = Math.cos(a) * r, y = Math.sin(a) * r * .72;
                    g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = i % 2 ? v.ivory : v.primary; g.strokeStyle = v.secondary;
                    if (e.skill181 === 'bladeHalo') sword181(g, v.swordLength * (1 - t), v);
                    else if (e.skill181 === 'thunderTotem') { g.beginPath(); g.moveTo(-10, 0); g.lineTo(-3, -4); g.lineTo(-3, 4); g.lineTo(7, 0); g.stroke(); }
                    else { g.beginPath(); g.moveTo(-4, -6); g.lineTo(4, -6); g.lineTo(-3, 5); g.lineTo(4, 5); g.stroke(); }
                    g.restore();
                }
            }
            g.restore();
        }
    });
    runtime.defineEffectModel('rewindArrival18', {
        update: function (e, step) { e.life -= step * 1000 / 60 / 480; },
        draw: function (e, g) {
            var t = 1 - clamp(e.life, 0, 1); g.save(); g.translate(e.x, e.y); g.globalAlpha = Math.pow(1 - t, 1.2); g.lineWidth = 1.3;
            g.strokeStyle = GOLD; g.beginPath(); g.ellipse(0, 10, 12 + 48 * t, 5 + 16 * t, 0, 0, TAU); g.stroke();
            g.save(); g.rotate(-t * .8); diamondStroke(g, 0, 0, 15 + 25 * t, IVORY); g.restore();
            if (runtimeSettings.graphicsParticles !== 'off') for (var i = 0; i < 8; i++) { var a = i * TAU / 8 - t * .5, r = 12 + 45 * t; starColor(g, Math.cos(a) * r, Math.sin(a) * r, 3 * (1 - t), i % 2 ? TEAL : GOLD); }
            g.restore();
        }
    });
    runtime.defineEffectModel('rewindPaperBurst18', {
        update: function (e, step) { e.life -= step * 1000 / 60 / 420; },
        draw: function (e, g) {
            if (runtimeSettings.graphicsParticles === 'off') return;
            var t = 1 - clamp(e.life, 0, 1), count = runtimeSettings.graphicsParticles === 'reduced' ? 3 : 6;
            g.save(); g.translate(e.x, e.y); g.globalAlpha = 1 - t;
            for (var i = 0; i < count; i++) {
                var a = i * TAU / count + t * .6, r = 8 + t * (e.small ? 18 : 38);
                g.save(); g.translate(Math.cos(a) * r, Math.sin(a) * r - t * 8); g.rotate(a + t * 1.7);
                g.fillStyle = i % 3 === 0 ? IVORY : i % 3 === 1 ? ROSE : TEAL;
                g.fillRect(-4 * (1 - t), -2, 8 * (1 - t), 4); g.restore();
            }
            g.restore();
        }
    });
    runtime.defineFieldModel('activeGravity19', {
        color: '#c6abff',
        update: function (f, step) {
            enemies.forEach(function (e) {
                if (e.dead || e.hidden) return;
                var dx = f.x - e.x, dy = f.y - e.y, d = Math.hypot(dx, dy);
                if (d > 390 || d < 1) return;
                var pull = Math.min(7, Math.max(.6, d * .045)) * step * (e.boss ? .2 : 1);
                e.x += dx / d * Math.min(d, pull); e.y += dy / d * Math.min(d, pull);
                if (f.timer % 24 < step && d < f.radius) damageEnemy(e, 4 * f.scale19 * f.owner19.damageMultiplier(), { direct: false, sourceId: GRAVITY, silent: true });
            });
            bullets.forEach(function (b) {
                if (!b.dead && !b.friendly && Math.hypot(b.x - f.x, b.y - f.y) < 250) {
                    var a = Math.atan2(f.y - b.y, f.x - b.x);
                    b.vx += Math.cos(a) * .3 * step; b.vy += Math.sin(a) * .3 * step;
                    if (Math.hypot(b.x - f.x, b.y - f.y) < 27) b.dead = true;
                }
            });
        },
        onEnemyInside: function (f, e) { e.fieldSlow = Math.min(e.fieldSlow, .65); },
        onExpire: function (f) {
            if (f.owner19 && !f.detonated19) {
                var s = reworkState(f.owner19);
                if (s.gravity === f) detonateGravity(f.owner19, s);
            }
        },
        draw: function (f, g) {
            var full = runtimeSettings.graphicsParticles !== 'off', t = f.timer / 60, fade = Math.min(1, f.life / 20), radius = f.radius;
            g.save(); g.translate(f.x, f.y); g.globalAlpha = fade;
            var haze = g.createRadialGradient(0, 0, 8, 0, 0, radius); haze.addColorStop(0, 'rgba(8,4,24,.9)'); haze.addColorStop(.45, 'rgba(126,89,205,.18)'); haze.addColorStop(1, 'rgba(162,133,255,0)'); g.fillStyle = haze; g.beginPath(); g.arc(0, 0, radius, 0, TAU); g.fill();
            g.strokeStyle = '#c6abff'; g.lineWidth = 2; g.globalAlpha = fade * .6; g.setLineDash([12, 8]); g.beginPath(); g.arc(0, 0, radius, t * -.25, TAU - t * .25); g.stroke(); g.setLineDash([]);
            g.save(); g.rotate(t * -.8); for (var n = 0; n < (full ? 3 : 1); n++) { g.rotate(TAU / 3); g.strokeStyle = n % 2 ? GOLD : TEAL; g.lineWidth = 2; g.beginPath(); g.ellipse(0, 0, 65 + Math.sin(t * 3) * 6, 20, .5, 0, TAU); g.stroke(); } g.restore();
            g.globalAlpha = fade; g.fillStyle = '#06020e'; g.beginPath(); g.arc(0, 0, 24, 0, TAU); g.fill(); g.strokeStyle = WHITE; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, 28, -Math.PI / 2, -Math.PI / 2 + TAU * f.life / 240); g.stroke();
            if (full) for (var i = 0; i < 9; i++) { var a = i * TAU / 9 - t * 1.5, r = 40 + ((i * 19 + t * 70) % 130); g.globalAlpha = fade * (1 - r / 210); g.fillStyle = i % 2 ? GOLD : '#c6abff'; g.beginPath(); g.ellipse(Math.cos(a) * r, Math.sin(a) * r * .7, 2, 5, a, 0, TAU); g.fill(); }
            g.restore();
        }
    });
    runtime.defineEffectModel('activeBloom19', {
        update: function (e, step) { e.ageMs19 += step * 1000 / 60; e.life = Math.max(0, 1 - e.ageMs19 / 650); },
        draw: function (e, g) {
            var t = 1 - e.life, full = runtimeSettings.graphicsParticles !== 'off', r = Math.max(5, e.radius * (1 - Math.pow(1 - t, 3))), alpha = Math.pow(1 - t, 1.3);
            g.save(); g.translate(e.x, e.y); g.globalAlpha = alpha; g.lineCap = 'round'; g.strokeStyle = e.color; g.lineWidth = 1 + (1 - t) * 3;
            if (runtimeSettings.graphicsGlow && full) {
                var aura = g.createRadialGradient(0, 0, r * .1, 0, 0, r * 1.25);
                aura.addColorStop(0, e.color + '38'); aura.addColorStop(.65, e.color + '18'); aura.addColorStop(1, e.color + '00');
                g.save(); g.scale(1, .76); g.fillStyle = aura; g.fillRect(-r * 1.3, -r * 1.3, r * 2.6, r * 2.6); g.restore();
                g.shadowColor = e.color; g.shadowBlur = 8;
            }
            g.beginPath(); g.ellipse(0, 0, r, r * .72, -.15, 0, TAU); g.stroke();
            g.shadowBlur = 0;
            if (full) {
                g.save(); g.rotate(-t * .8); g.lineWidth = 1; g.strokeStyle = WHITE; g.globalAlpha = alpha * .5;
                for (var arc = 0; arc < 3; arc++) { g.beginPath(); g.ellipse(0, 0, r * .83, r * .6, -.15, arc * TAU / 3, arc * TAU / 3 + 1.35); g.stroke(); }
                g.restore();
            }
            if (e.kind19 === 'perfect' || e.kind19 === 'guard') {
                g.save(); g.rotate(t * .5); g.strokeStyle = GOLD; g.lineWidth = 1.5;
                g.beginPath(); g.moveTo(0, -r * .72); g.lineTo(r * .72, 0); g.lineTo(0, r * .72); g.lineTo(-r * .72, 0); g.closePath(); g.stroke();
                g.fillStyle = WHITE; star19(g, 0, 0, r * .35 * (1 - t)); g.restore();
            }
            if (e.kind19 === 'ice' && full) {
                g.save(); g.strokeStyle = '#e8faff'; g.lineWidth = 1.25; g.globalAlpha = alpha * .65;
                for (var flake = 0; flake < 6; flake++) {
                    g.rotate(TAU / 6); g.beginPath(); g.moveTo(r * .2, 0); g.lineTo(r * .7, 0);
                    g.moveTo(r * .4, -r * .11); g.lineTo(r * .53, 0); g.lineTo(r * .4, r * .11); g.stroke();
                }
                g.restore();
            }
            if (e.kind19 === 'clock') {
                for (var n = 0; n < 12; n++) { var a = n * TAU / 12; g.beginPath(); g.moveTo(Math.cos(a) * r * .78, Math.sin(a) * r * .78); g.lineTo(Math.cos(a) * r * .9, Math.sin(a) * r * .9); g.stroke(); }
                g.strokeStyle = GOLD; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(-t * 3) * r * .5, Math.sin(-t * 3) * r * .5); g.moveTo(0, 0); g.lineTo(Math.cos(t * 1.5 - 1) * r * .7, Math.sin(t * 1.5 - 1) * r * .7); g.stroke();
            }
            if (full) for (var i = 0; i < (runtimeSettings.graphicsParticles === 'reduced' ? 5 : 10); i++) {
                var angle = i * TAU / 10 + t * .45, px = Math.cos(angle) * r * .85, py = Math.sin(angle) * r * .7;
                g.fillStyle = i % 2 ? WHITE : e.color;
                if (e.kind19 === 'ice' || e.kind19 === 'blades') { g.save(); g.translate(px, py); g.rotate(angle); g.beginPath(); g.moveTo(-3, -3); g.lineTo(10 * (1 - t), 0); g.lineTo(-3, 3); g.closePath(); g.fill(); g.restore(); }
                else if (e.kind19 === 'electric') { g.strokeStyle = i % 2 ? GOLD : e.color; g.lineWidth = 1.5; g.beginPath(); g.moveTo(px * .45, py * .45); g.lineTo(px * .7 - py * .14, py * .7 + px * .14); g.lineTo(px * .7 + py * .14, py * .7 - px * .14); g.lineTo(px, py); g.stroke(); }
                else star19(g, px, py, (e.kind19 === 'perfect' ? 6 : 4) * (1 - t));
            }
            g.restore();
        }
    });

    runtime.skills = {
        poweredAttack: poweredAttack,
        beforePlayerUpdate: function (p, step, now) {
            advState(p);
            var s = reworkState(p);
            if (s.anchor && s.anchor.untilMs <= gameTimeMs) { var a = s.anchor; s.anchor = null; bloom19(a.x, a.y, GOLD, 70, 'clock'); }
            if (s.guard && s.guard.untilMs <= gameTimeMs) s.guard = null;
            if (s.over && s.over.untilMs <= gameTimeMs) ventOverclock(p, s);
            if (s.gravity && s.gravity.dead) s.gravity = null;
            if (p.active === 'rewindSteps') {
                var h = ensureHistory(p), ms = Math.max(0, step) * 1000 / 60;
                if (!h.samples.length) recordHistory(p, h, gameTimeMs - ms);
            }
        },
        afterPlayerUpdate: function (p, step, now) {
            var h = ensureHistory(p);
            if (p.active === 'rewindSteps') recordHistory(p, h, gameTimeMs);
            if (h.decoy && (h.decoy.dead || h.decoy.untilMs <= gameTimeMs)) h.decoy = null;
            if (h.trail && h.trail.untilMs <= gameTimeMs) h.trail = null;
            var s = reworkState(p), adv = advState(p);
            if (p.hp <= 0) {
                h.decoy = null; h.trail = null; h.samples.length = 0;
                s.anchor = s.guard = s.over = null;
                if (s.gravity) s.gravity.dead = true;
                s.gravity = null;
                clearAdv(p, adv);
                return;
            }
            if (adv.dial && gameTimeMs >= adv.dial.untilMs) releaseDial(p, adv);
            if (adv.relay && adv.relay.dead) adv.relay = null;
        },
        onPlayerDeath: function (p) {
            if (p) clearAdv(p, p.advancedSkills181);
        },
        afterHostileBulletStep: function (b, x0, y0) {
            if (b.dead || b.friendly || b.noContact || b.launchDelay > 0 || !player) return;
            var h = player.rewindHistory18, d = h && h.decoy;
            if (d && !d.dead && d.untilMs > gameTimeMs) {
                var td = sisuSegmentHit(x0, y0, b.x, b.y, d.x, d.y, d.radius + (b.radius || 2)),
                    real = sisuSegmentHit(x0, y0, b.x, b.y, player.x, player.y, player.radius + (b.radius || 2));
                if (Number.isFinite(td) && td <= real) {
                    b.x = x0 + (b.x - x0) * td;
                    b.y = y0 + (b.y - y0) * td;
                    b.dead = true;
                    rewindDecoyHit18(d, 1);
                    return;
                }
            }
            var rew = reworkState(player);
            if (interceptGuard(b, x0, y0, player, rew)) return;
            if (
                player.isDashing &&
                player.active === 'riftStep' &&
                Number.isFinite(sisuSegmentHit(x0, y0, b.x, b.y, player.x, player.y, player.radius + (b.radius || 2) + 10))
            ) {
                perfectRift(player, rew, player.arsenalDashSerial || 0);
            }
            var adv = player.advancedSkills181, halo = adv && adv.halo, hd = config('bladeHalo');
            if (!halo || b.dead || b.friendly || player.hp <= 0) return;
            var th = sisuSegmentHit(x0, y0, b.x, b.y, player.x, player.y, hd.blockOuterRadius + (b.radius || 0));
            if (!Number.isFinite(th)) return;
            var hx = x0 + (b.x - x0) * th, hy = y0 + (b.y - y0) * th;
            if (Math.hypot(hx - player.x, hy - player.y) < hd.blockInnerRadius) return;
            b.dead = true;
            halo.charges = Math.min(hd.maxCharges, halo.charges + 1);
            flash181('bladeHalo', hx, hy, hd.projectile.radius * 4, 'block');
        },
        drawUnderPlayer: function (p, g) {
            var adv = p.advancedSkills181;
            if (adv) {
                if (adv.halo) drawHalo(p, adv.halo, g);
                if (adv.dial) drawDial(p, adv.dial, g);
            }
            var s = p.skillRework19, full = runtimeSettings.graphicsParticles !== 'off';
            if (s) {
                g.save(); g.lineCap = 'round';
                var a = s.anchor;
                if (a && a.untilMs > gameTimeMs) {
                    var time = (gameTimeMs - a.startedMs) / 1000, remaining = (a.untilMs - gameTimeMs) / 3000;
                    if (full) { g.globalAlpha = .25; g.strokeStyle = TEAL; g.lineWidth = 1; g.setLineDash([4, 8]); g.beginPath(); g.moveTo(p.x, p.y + 10); g.lineTo(a.x, a.y + 10); g.stroke(); g.setLineDash([]); }
                    g.globalAlpha = .25 + Math.sin(time * 4) * .08; g.fillStyle = TEAL; g.beginPath(); g.ellipse(a.x, a.y + 13, 23, 8, 0, 0, TAU); g.fill();
                    g.globalAlpha = .65; g.fillStyle = WHITE; g.strokeStyle = GOLD; g.lineWidth = 1.5;
                    g.beginPath(); g.arc(a.x, a.y - 10, 8, 0, TAU); g.fill(); g.stroke();
                    g.beginPath(); g.moveTo(a.x - 8, a.y); g.lineTo(a.x + 8, a.y); g.lineTo(a.x + 11, a.y + 16); g.lineTo(a.x, a.y + 12); g.lineTo(a.x - 11, a.y + 16); g.closePath(); g.fill(); g.stroke();
                    g.globalAlpha = .9; g.strokeStyle = TEAL; g.lineWidth = 2; g.beginPath(); g.arc(a.x, a.y, 35, -Math.PI / 2, -Math.PI / 2 + TAU * remaining); g.stroke();
                    g.fillStyle = GOLD; star19(g, a.x, a.y - 42, 4);
                    g.font = 'bold 9px monospace'; g.textAlign = 'center'; g.fillStyle = WHITE; g.fillText('E · RECALL', a.x, a.y + 37);
                }
                var guard = s.guard;
                if (guard && guard.untilMs > gameTimeMs) {
                    var perfectWindow = gameTimeMs - guard.startedMs <= 300;
                    g.save(); g.translate(p.x, p.y); g.rotate(guard.angle); g.globalAlpha = .24;
                    g.fillStyle = perfectWindow ? GOLD : TEAL;
                    g.beginPath(); g.moveTo(21, -14); g.lineTo(45, -64); g.lineTo(74, -32); g.lineTo(82, 0); g.lineTo(74, 32); g.lineTo(45, 64); g.lineTo(21, 14); g.closePath(); g.fill();
                    g.globalAlpha = .9; g.strokeStyle = perfectWindow ? WHITE : TEAL; g.lineWidth = perfectWindow ? 3 : 1.5; g.stroke();
                    if (full) { g.globalAlpha = .55; for (var gi = -1; gi <= 1; gi++) { g.beginPath(); g.moveTo(45, -48 + (gi + 1) * 32); g.lineTo(70, -16 + gi * 16); g.stroke(); } }
                    g.restore();
                }
                if (s.over && s.over.untilMs > gameTimeMs) {
                    g.globalAlpha = .8; g.strokeStyle = TEAL; g.lineWidth = 1.6;
                    var ot = gameTimeMs / 700;
                    for (var oi = 0; oi < (full ? 4 : 2); oi++) { var oAngle = ot + oi * TAU / 4, ox = p.x + Math.cos(oAngle) * 32, oy = p.y + Math.sin(oAngle) * 25; g.fillStyle = oi % 2 ? GOLD : TEAL; star19(g, ox, oy, 4); }
                    g.beginPath(); g.arc(p.x, p.y, 31, -.9, 1.1); g.stroke();
                }
                if (s.empoweredUntil > gameTimeMs) { g.globalAlpha = .8; g.fillStyle = GOLD; star19(g, p.x, p.y - 37, 7); }
                g.restore();
            }
            drawRewind(p, g);
        },
    };

    runtime.skills181 = {
        ids: ids,
        activate: function (id, level) {
            if (!player || !definitions[id]) return false;
            player.activeSkills[id] = Math.max(1, level || player.activeSkills[id] || 1);
            player.equipActiveSkill(id);
            return player.useActive();
        },
        reset: function () { if (player) clearAdv(player, player.advancedSkills181); },
        snapshot: function () {
            if (!player) return null;
            var s = advState(player);
            return {
                relay: s.relay ? { x: s.relay.x, y: s.relay.y, life: s.relay.life, charges: s.relay.charges181 } : null,
                halo: s.halo ? { charges: s.halo.charges, life: player.bladeHaloTimer } : null,
                dial: s.dial ? { untilMs: s.dial.untilMs, marks: Object.keys(s.dial.marks).map(function (k) { return { id: k, stored: s.dial.marks[k].stored }; }) } : null
            };
        },
        visuals: { relay: drawRelay, halo: drawHalo, dial: drawDial }
    };

    runtime.activeRework19 = {
        tuning: tuning,
        state: function () {
            if (!player) return null;
            var s = reworkState(player);
            return {
                active: player.active,
                cooldown: player.activeCooldown,
                anchor: s.anchor,
                guard: s.guard,
                gravity: s.gravity ? { x: s.gravity.x, y: s.gravity.y, life: s.gravity.life } : null,
                overcharge: s.over,
                empowered: s.empoweredUntil > gameTimeMs
            };
        },
        activate: function (id, level) {
            if (!player || !ACTIVE_DEFS[id]) return false;
            player.activeSkills[id] = Math.max(1, level || player.activeSkills[id] || 1);
            player.equipActiveSkill(id);
            return player.useActive();
        }
    };

    runtime.rewindSteps18 = {
        reset: resetRewind,
        activate: function (options) {
            options = options || {};
            if (!player) return false;
            if (options.grant) {
                player.activeSkills[REWIND] = Math.max(1, Math.floor(options.level || player.activeSkills[REWIND] || 1));
                player.equipActiveSkill(REWIND);
            }
            return player.active === REWIND ? player.useActive() : false;
        },
        state: function () {
            if (!player) return null;
            var h = player.rewindHistory18, d = h && h.decoy, anchor = reworkState(player).anchor;
            return {
                nowMs: gameTimeMs,
                samples: h ? h.samples.map(function (s) { return { x: s.x, y: s.y, timeMs: s.timeMs }; }) : [],
                cooldownMs: (player.activeCooldowns[REWIND] || 0) * 1000 / 60,
                level: player.activeSkills[REWIND] || 0,
                invulnMs: Math.max(0, player.invuln) * 1000 / 60,
                decoys: d && !d.dead && d.untilMs > gameTimeMs ? [{ x: d.x, y: d.y, lifeMs: d.untilMs - gameTimeMs, hitsRemaining: d.hitsRemaining }] : [],
                position: { x: player.x, y: player.y },
                anchor: anchor,
                returnCandidate: anchor ? safeAnchor(player, anchor) : (h && historyCandidate(player, h))
            };
        }
    };
    return runtime.skills181;
}

DKBoot.add(154, "rewind-steps", function () {
    registerAdvancedSkills181();
});

/* --- src/content/skills/skills.js --- */
/* content/skills/skills.js — data, mechanics, and static art belong to this content family. */
'use strict';

DKContentData.define("activeSkills", {
  "crimsonSurge": {
    "cooldown": 720,
    "desc": "E: spend 1 HP, never your last, for 8 seconds of +55% damage and +65% attack speed. Gain brief protection, 25 mana and an opening 16-damage burst. 12s cooldown.",
    "icon": "♨",
    "name": "CRIMSON SURGE",
    "price": 102,
    "rarity": "epic",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "E: spend 1 HP, never your last.",
          "th": "E: ใช้พลังชีวิต 1 หน่วย โดยไม่ทำให้ตัวเองตาย",
          "tone": "penalty"
        },
        {
          "en": "For 8 seconds, gain 55% damage and 65% attack speed. Also gain 25 mana, brief protection, and an opening 16-damage burst.",
          "th": "เพิ่มความเสียหาย 55% และความเร็วโจมตี 65% นาน 8 วินาที พร้อมรับมานา 25 หน่วย ได้รับการคุ้มกันชั่วครู่ และปล่อยคลื่นพลังสร้างความเสียหาย 16 หน่วย"
        },
        {
          "en": "Cooldown: {cooldown} seconds.",
          "th": "คูลดาวน์ {cooldown} วินาที",
          "fields": {
            "cooldown": {
              "path": "cooldown",
              "format": "secondsFromFrames",
              "tone": "condition"
            }
          }
        }
      ]
    }
  },
  "echoSeal": {
    "cooldown": 720,
    "desc": "E: for 10 seconds, attacks repeat as spectral copies at 85% damage. Copies cost no extra mana or ammunition. 12s cooldown.",
    "icon": "◎",
    "name": "ECHO SEAL",
    "price": 110,
    "rarity": "epic",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "E: for 10 seconds, attacks repeat as spectral copies at 85% damage. Copies cost no extra mana or ammunition.",
          "th": "E: การโจมตีซ้ำเป็นเงาวิญญาณที่ดาเมจ 85% นาน 10 วินาที เงาไม่ใช้มานาหรือกระสุนเพิ่ม"
        },
        {
          "en": "Cooldown: {cooldown} seconds.",
          "th": "คูลดาวน์ {cooldown} วินาที",
          "fields": {
            "cooldown": {
              "path": "cooldown",
              "format": "secondsFromFrames",
              "tone": "condition"
            }
          }
        }
      ]
    }
  },
  "frostNova": {
    "cooldown": 480,
    "desc": "E: shatter a 360-radius ice nova for 14 damage, freeze enemies for 3.5 seconds and erase nearby hostile shots. 8s cooldown.",
    "icon": "❄",
    "name": "FROST NOVA",
    "price": 58,
    "rarity": "uncommon",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "E: deal 14 damage around you. Freeze enemies for 3.5 seconds, reducing their movement speed by 52%, and briefly stun them. Nearby hostile shots are erased.",
          "th": "E: ปล่อยคลื่นเยือกแข็งสร้างความเสียหาย 14 หน่วยรอบตัว ลดความเร็วเคลื่อนที่ของศัตรู 52% นาน 3.5 วินาที พร้อมทำให้ชะงักชั่วครู่ และลบกระสุนศัตรูใกล้ตัว"
        },
        {
          "en": "Cooldown: {cooldown} seconds.",
          "th": "คูลดาวน์ {cooldown} วินาที",
          "fields": {
            "cooldown": {
              "path": "cooldown",
              "format": "secondsFromFrames",
              "tone": "condition"
            }
          }
        }
      ]
    }
  }
});

function Totem(x, y) {
        this.x = x;
        this.y = y;
        this.life = 370;
        this.timer = 0;
        this.dead = false;
    }

function drawSkillShopModel(g, id, def, size) {
        var k = (size || 64) / 64;
        g.save();
        g.scale(k, k);
        g.lineJoin = 'round';
        g.lineCap = 'round';
        g.strokeStyle = '#111';
        g.lineWidth = 2;
        if (id === 'rewindSteps') {
            var ivory = '#fff4d6', gold = '#ffd67d', teal = '#82e7e7', rose = '#ff839c';
            g.fillStyle = '#28414a';
            g.strokeStyle = '#d5b374';
            g.lineWidth = 2;
            g.beginPath();
            g.arc(32, 28, 19, 0, TAU);
            g.fill();
            g.stroke();
            g.strokeStyle = ivory;
            g.lineWidth = 2;
            g.beginPath();
            g.arc(32, 28, 13, 0.3, TAU - 1);
            g.stroke();
            g.beginPath();
            g.moveTo(21, 16);
            g.lineTo(20, 24);
            g.lineTo(28, 22);
            g.stroke();
            g.strokeStyle = gold;
            g.beginPath();
            g.moveTo(32, 28);
            g.lineTo(32, 19);
            g.stroke();
            g.strokeStyle = teal;
            g.beginPath();
            g.moveTo(32, 28);
            g.lineTo(24, 32);
            g.stroke();
            for (var ri = 0; ri < 2; ri++) {
                g.save();
                g.translate(26 + ri * 14, 50 + ri * 2);
                g.rotate(ri ? 0.3 : -0.3);
                g.fillStyle = ri ? teal : rose;
                g.beginPath();
                g.ellipse(0, 0, 3.5, 7, 0, 0, TAU);
                g.fill();
                g.restore();
            }
            g.fillStyle = gold;
            g.beginPath();
            g.moveTo(46, 10);
            g.quadraticCurveTo(50, 10, 50, 6);
            g.quadraticCurveTo(50, 10, 54, 10);
            g.quadraticCurveTo(50, 10, 50, 14);
            g.quadraticCurveTo(50, 10, 46, 10);
            g.fill();
        } else if (id === 'aegisPulse') {
            g.fillStyle = '#6576b5';
            g.beginPath();
            g.moveTo(32, 9);
            g.lineTo(48, 17);
            g.lineTo(44, 42);
            g.lineTo(32, 53);
            g.lineTo(20, 42);
            g.lineTo(16, 17);
            g.closePath();
            g.fill();
            g.stroke();
            g.strokeStyle = '#b9c4ff';
            g.lineWidth = 3;
            g.beginPath();
            g.arc(32, 31, 11, 0, TAU);
            g.stroke();
        } else if (id === 'frostNova') {
            g.strokeStyle = '#bfeeff';
            g.lineWidth = 4;
            for (var i = 0; i < 6; i++) {
                var a = (i * TAU) / 6;
                g.beginPath();
                g.moveTo(32, 32);
                g.lineTo(32 + Math.cos(a) * 22, 32 + Math.sin(a) * 22);
                g.stroke();
            }
        } else if (id === 'thunderTotem') {
            g.fillStyle = '#5e4937';
            g.fillRect(27, 17, 10, 34);
            g.strokeRect(27, 17, 10, 34);
            g.fillStyle = '#6fe6ff';
            g.beginPath();
            g.moveTo(34, 10);
            g.lineTo(25, 28);
            g.lineTo(34, 26);
            g.lineTo(29, 42);
            g.lineTo(43, 22);
            g.lineTo(35, 24);
            g.closePath();
            g.fill();
        } else if (id === 'riftStep') {
            g.strokeStyle = '#ff5f86';
            g.lineWidth = 5;
            g.beginPath();
            g.moveTo(17, 49);
            g.lineTo(47, 15);
            g.stroke();
            g.strokeStyle = '#fff';
            g.lineWidth = 2;
            g.beginPath();
            g.moveTo(22, 45);
            g.lineTo(42, 20);
            g.stroke();
        } else if (id === 'bladeHalo') {
            g.save();
            g.translate(32, 32);
            g.fillStyle = '#e64c58';
            for (var b = 0; b < 7; b++) {
                g.rotate(TAU / 7);
                g.beginPath();
                g.moveTo(12, -3);
                g.lineTo(27, 0);
                g.lineTo(12, 3);
                g.closePath();
                g.fill();
                g.stroke();
            }
            g.restore();
        } else if (id === 'phaseClock') {
            g.fillStyle = '#d8d8d8';
            g.beginPath();
            g.arc(32, 32, 21, 0, TAU);
            g.fill();
            g.stroke();
            g.strokeStyle = '#694b9e';
            g.lineWidth = 4;
            g.beginPath();
            g.moveTo(32, 32);
            g.lineTo(32, 18);
            g.moveTo(32, 32);
            g.lineTo(43, 37);
            g.stroke();
        } else if (id === 'crimsonSurge') {
            g.fillStyle = '#d9414f';
            g.beginPath();
            g.moveTo(32, 9);
            g.quadraticCurveTo(49, 29, 44, 42);
            g.quadraticCurveTo(38, 56, 25, 50);
            g.quadraticCurveTo(12, 43, 20, 29);
            g.closePath();
            g.fill();
            g.stroke();
        } else if (id === 'overclock') {
            g.fillStyle = '#3e515a';
            g.fillRect(17, 13, 30, 38);
            g.strokeRect(17, 13, 30, 38);
            g.fillStyle = '#74e8ff';
            g.beginPath();
            g.moveTo(34, 16);
            g.lineTo(25, 33);
            g.lineTo(34, 31);
            g.lineTo(29, 48);
            g.lineTo(43, 27);
            g.lineTo(34, 29);
            g.closePath();
            g.fill();
        } else if (id === 'echoSeal') {
            g.strokeStyle = '#f1a6e9';
            g.lineWidth = 4;
            for (var r = 0; r < 3; r++) {
                g.beginPath();
                g.arc(32, 32, 9 + r * 8, 0, TAU);
                g.stroke();
            }
        } else {
            g.fillStyle = '#07070a';
            g.beginPath();
            g.arc(32, 32, 15, 0, TAU);
            g.fill();
            g.strokeStyle = '#ad73ff';
            g.lineWidth = 5;
            g.beginPath();
            g.arc(32, 32, 23, 0, TAU);
            g.stroke();
        }
        g.restore();
    }

function updateLegacyBladeHalo185(p, step) {
        p.bladeHaloAngle += 0.055 * step;
        if (!intervalElapsed(p, 'bladeHaloClock', step, 3)) return;
        for (var bi = 0; bi < bullets.length; bi++) {
            var hostile = bullets[bi];
            if (!hostile.dead && !hostile.friendly) {
                var bd = Math.hypot(hostile.x - p.x, hostile.y - p.y);
                if (bd > 48 && bd < 104) {
                    hostile.dead = true;
                    addParticles(hostile.x, hostile.y, '#ff6b6b', 2, 2);
                }
            }
        }
        for (var ei = 0; ei < enemies.length; ei++) {
            var foe = enemies[ei];
            if (foe.dead) continue;
            var ed = Math.hypot(foe.x - p.x, foe.y - p.y);
            if (ed > 45 && ed < 112)
                damageEnemy(foe, 1.35 * 1.65 * p.damageMultiplier(), {
                    status: 'rift',
                    direct: false,
                    silent: true,
                    knockback: 1,
                    angle: Math.atan2(foe.y - p.y, foe.x - p.x),
                });
        }
    }

DKBoot.add(17, "catalog-seed", function () {
(ACTIVE_SEED = {});

/* aegis-pulse */
ACTIVE_SEED["aegisPulse"] = Object.assign({}, GAME_DATA.activeSkills["aegisPulse"], {});

/* frost-nova */
ACTIVE_SEED["frostNova"] = Object.assign({}, GAME_DATA.activeSkills["frostNova"], {});

/* thunder-totem */
ACTIVE_SEED["thunderTotem"] = Object.assign({}, GAME_DATA.activeSkills["thunderTotem"], {});

/* rift-step */
ACTIVE_SEED["riftStep"] = Object.assign({}, GAME_DATA.activeSkills["riftStep"], {});

/* blade-halo */
ACTIVE_SEED["bladeHalo"] = Object.assign({}, GAME_DATA.activeSkills["bladeHalo"], {});

/* phase-clock */
ACTIVE_SEED["phaseClock"] = Object.assign({}, GAME_DATA.activeSkills["phaseClock"], {});

/* crimson-surge */
ACTIVE_SEED["crimsonSurge"] = Object.assign({}, GAME_DATA.activeSkills["crimsonSurge"], {});

/* overclock */
ACTIVE_SEED["overclock"] = Object.assign({}, GAME_DATA.activeSkills["overclock"], {});

/* echo-seal */
ACTIVE_SEED["echoSeal"] = Object.assign({}, GAME_DATA.activeSkills["echoSeal"], {});

/* singularity */
ACTIVE_SEED["singularity"] = Object.assign({}, GAME_DATA.activeSkills["singularity"], {});
});

DKBoot.add(20, "catalog", function () {
runtime.bindContent('activeSkills', ACTIVE_SEED);

(ACTIVE_DEFS = runtime.content.activeSkills);
});

DKBoot.add(41, "legacy", function () {
Player.prototype.updateWard = function (step) {
        if (!this.passives.orbitingWard) return;
        var dt = step === undefined ? 1 : step;
        this.wardAngle = (this.wardAngle || 0) + 0.065 * dt;
        var wx = this.x + Math.cos(this.wardAngle) * 46,
            wy = this.y + Math.sin(this.wardAngle) * 46;
        bullets.forEach(function (b) {
            if (!b.friendly && !b.dead && Math.hypot(b.x - wx, b.y - wy) < b.radius + 9) {
                b.dead = true;
                addParticles(wx, wy, '#00d2d3', 4, 2);
            }
        });
        if (intervalElapsed(this, 'wardDamageClock', dt, 15)) {
            var self = this;
            enemies.forEach(function (e) {
                if (!e.dead && Math.hypot(e.x - wx, e.y - wy) < e.radius + 9)
                    damageEnemy(e, 1.5 * self.damageMultiplier(), { direct: false });
            });
        }
    };
});
