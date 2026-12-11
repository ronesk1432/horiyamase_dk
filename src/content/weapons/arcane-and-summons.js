/* Arcane arsenal, expansion summons, and whips */

/* === src/content/weapons/arcane-arsenal.js === */
/* content/weapons/arcane-arsenal.js — data, mechanics, and static art belong to this content family. */
'use strict';

DKContentData.define("weapons", {
  "beeGun": {
    "category": "MAGIC",
    "color": "#ffdc65",
    "damage": 2.7,
    "expansion": "1.7.1",
    "grip": "pistol",
    "handler": "arsenalBee",
    "icon": "✿",
    "id": "beeGun",
    "inspiration": "Bee Gun",
    "mana": 6,
    "name": "BEE GUN",
    "price": 55,
    "rarity": "uncommon",
    "rate": 650,
    "source": "https://terraria.wiki.gg/wiki/Bee_Gun",
    "speed": 6.5,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Launch three buzzing bees. After a brief wander they chase enemies, ricochet and sting twice; each has tiny moving wings.",
          "th": "ปล่อยผึ้ง 3 ตัว บินวนสั้น ๆ ก่อนตามศัตรู เด้งกำแพง และต่อยได้ตัวละสองครั้ง"
        },
        {
          "en": "Base damage: {damage}.",
          "th": "สร้างความเสียหายพื้นฐาน {damage}",
          "fields": {
            "damage": {
              "path": "damage",
              "format": "number",
              "tone": "damage"
            }
          }
        },
        {
          "en": "Costs {mana} mana per use.",
          "th": "ใช้มานา {mana} ต่อครั้ง",
          "fields": {
            "mana": {
              "path": "mana",
              "format": "number",
              "tone": "resource"
            }
          }
        },
        {
          "en": "Base attack interval: {interval} seconds.",
          "th": "โจมตีทุก {interval} วินาที",
          "fields": {
            "interval": {
              "path": "rate",
              "format": "secondsFromMs",
              "tone": "body"
            }
          }
        }
      ]
    }
  },
  "crystalSerpent": {
    "category": "MAGIC",
    "color": "#ff94e0",
    "damage": 7.2,
    "expansion": "1.7.1",
    "grip": "oneHand",
    "handler": "arsenalSerpent",
    "icon": "◇",
    "id": "crystalSerpent",
    "inspiration": "Crystal Serpent",
    "mana": 7,
    "name": "CRYSTAL SERPENT",
    "price": 86,
    "rarity": "rare",
    "rate": 780,
    "source": "https://terraria.wiki.gg/wiki/Crystal_Serpent",
    "speed": 12,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A pink crystal charge shatters on impact into four bouncing, falling sparks. Splinters make close-range crowds glitter.",
          "th": "กระสุนผลึกสีชมพูแตกเมื่อชนเป็นสะเก็ด 4 ชิ้นที่เด้งและร่วงลง เหมาะกับฝูงศัตรูระยะใกล้"
        },
        {
          "en": "Base damage: {damage}.",
          "th": "สร้างความเสียหายพื้นฐาน {damage}",
          "fields": {
            "damage": {
              "path": "damage",
              "format": "number",
              "tone": "damage"
            }
          }
        },
        {
          "en": "Costs {mana} mana per use.",
          "th": "ใช้มานา {mana} ต่อครั้ง",
          "fields": {
            "mana": {
              "path": "mana",
              "format": "number",
              "tone": "resource"
            }
          }
        },
        {
          "en": "Base attack interval: {interval} seconds.",
          "th": "โจมตีทุก {interval} วินาที",
          "fields": {
            "interval": {
              "path": "rate",
              "format": "secondsFromMs",
              "tone": "body"
            }
          }
        }
      ]
    }
  },
  "crystalVileShard": {
    "category": "MAGIC",
    "color": "#ec95fa",
    "damage": 2.6,
    "expansion": "1.7.1",
    "grip": "oneHand",
    "handler": "arsenalThorn",
    "icon": "↣",
    "id": "crystalVileShard",
    "inspiration": "Crystal Vile Shard",
    "mana": 7,
    "name": "CATHEDRAL SPINE",
    "originalDesign": true,
    "price": 84,
    "rarity": "rare",
    "rate": 820,
    "revision": "Reforged",
    "source": "https://terraria.wiki.gg/wiki/Crystal_Vile_Shard",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Eight stained-glass floor spines erupt in sequence through walls. The final lancet remains a solid, damaging glass obstacle for over two seconds. Nearby foes graze its shards every half second before it shatters.",
          "th": "หนามกระจก 8 ซี่ผุดเป็นแนวทะลุกำแพง ซี่สุดท้ายเป็นสิ่งกีดขวางทำดาเมจนานกว่า 2 วินาที และทำดาเมจศัตรูใกล้ทุกครึ่งวินาทีก่อนแตก"
        },
        {
          "en": "Base damage: {damage}.",
          "th": "สร้างความเสียหายพื้นฐาน {damage}",
          "fields": {
            "damage": {
              "path": "damage",
              "format": "number",
              "tone": "damage"
            }
          }
        },
        {
          "en": "Costs {mana} mana per use.",
          "th": "ใช้มานา {mana} ต่อครั้ง",
          "fields": {
            "mana": {
              "path": "mana",
              "format": "number",
              "tone": "resource"
            }
          }
        },
        {
          "en": "Base attack interval: {interval} seconds.",
          "th": "โจมตีทุก {interval} วินาที",
          "fields": {
            "interval": {
              "path": "rate",
              "format": "secondsFromMs",
              "tone": "body"
            }
          }
        }
      ]
    }
  },
  "demonScythe": {
    "category": "MAGIC",
    "color": "#b777ef",
    "damage": 7.5,
    "expansion": "1.7.1",
    "grip": "book",
    "handler": "arsenalScythe",
    "icon": "☽",
    "id": "demonScythe",
    "inspiration": "Demon Scythe",
    "mana": 7,
    "name": "DEMON SCYTHE",
    "price": 85,
    "rarity": "rare",
    "rate": 720,
    "source": "https://terraria.wiki.gg/wiki/Demon_Scythe",
    "speed": 0.55,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A violet sickle hangs in the air before accelerating across the room. Five piercing hits reward planning a moving enemy’s path.",
          "th": "เคียวสีม่วงค้างกลางอากาศก่อนพุ่งเร็ว เจาะได้ 5 ครั้ง ควรเล็งดักทางศัตรู"
        },
        {
          "en": "Base damage: {damage}.",
          "th": "สร้างความเสียหายพื้นฐาน {damage}",
          "fields": {
            "damage": {
              "path": "damage",
              "format": "number",
              "tone": "damage"
            }
          }
        },
        {
          "en": "Costs {mana} mana per use.",
          "th": "ใช้มานา {mana} ต่อครั้ง",
          "fields": {
            "mana": {
              "path": "mana",
              "format": "number",
              "tone": "resource"
            }
          }
        },
        {
          "en": "Base attack interval: {interval} seconds.",
          "th": "โจมตีทุก {interval} วินาที",
          "fields": {
            "interval": {
              "path": "rate",
              "format": "secondsFromMs",
              "tone": "body"
            }
          }
        }
      ]
    }
  },
  "magnetSphere": {
    "category": "MAGIC",
    "color": "#5af2e8",
    "damage": 3.6,
    "expansion": "1.7.1",
    "grip": "book",
    "handler": "arsenalMagnet",
    "icon": "⊕",
    "id": "magnetSphere",
    "inspiration": "Magnet Sphere",
    "mana": 8,
    "name": "MAGNET SPHERE",
    "price": 88,
    "rarity": "rare",
    "rate": 1000,
    "source": "https://terraria.wiki.gg/wiki/Magnet_Sphere",
    "speed": 1.4,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Cast one slow cyan sphere that drifts through enemies and zaps the nearest foe every fifth of a second. Recasting replaces it.",
          "th": "ร่ายลูกพลังสีฟ้าช้า ลอยผ่านศัตรูและช็อตตัวใกล้สุดทุก 0.2 วินาที ร่ายใหม่แทนลูกเก่า"
        },
        {
          "en": "Base damage: {damage}.",
          "th": "สร้างความเสียหายพื้นฐาน {damage}",
          "fields": {
            "damage": {
              "path": "damage",
              "format": "number",
              "tone": "damage"
            }
          }
        },
        {
          "en": "Costs {mana} mana per use.",
          "th": "ใช้มานา {mana} ต่อครั้ง",
          "fields": {
            "mana": {
              "path": "mana",
              "format": "number",
              "tone": "resource"
            }
          }
        },
        {
          "en": "Base attack interval: {interval} seconds.",
          "th": "โจมตีทุก {interval} วินาที",
          "fields": {
            "interval": {
              "path": "rate",
              "format": "secondsFromMs",
              "tone": "body"
            }
          }
        }
      ]
    }
  },
  "rainbowRod": {
    "aimMode": "straight",
    "blastRadius": 128,
    "category": "MAGIC",
    "color": "#fa8ed4",
    "damage": 24,
    "expansion": "1.7.1",
    "grip": "oneHand",
    "handler": "arsenalRainbow",
    "icon": "✧",
    "id": "rainbowRod",
    "inspiration": "Rainbow Rod",
    "mana": 7,
    "name": "RAINBOW ROD",
    "price": 120,
    "rarity": "epic",
    "rate": 700,
    "revision": "Reforged",
    "source": "https://terraria.wiki.gg/wiki/Rainbow_Rod",
    "speed": 15,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Fire a powerful prism bolt straight ahead. It bursts into a dazzling 128-radius rainbow shockwave on impact; aim once, then let the colors bloom.",
          "th": "ยิงผลึกตรงไป ระเบิดเป็นคลื่นสายรุ้งรัศมี 128 เมื่อชน เล็งครั้งเดียวแล้วให้สีสันเบ่งบาน"
        },
        {
          "en": "Base damage: {damage}.",
          "th": "สร้างความเสียหายพื้นฐาน {damage}",
          "fields": {
            "damage": {
              "path": "damage",
              "format": "number",
              "tone": "damage"
            }
          }
        },
        {
          "en": "Costs {mana} mana per use.",
          "th": "ใช้มานา {mana} ต่อครั้ง",
          "fields": {
            "mana": {
              "path": "mana",
              "format": "number",
              "tone": "resource"
            }
          }
        },
        {
          "en": "Base attack interval: {interval} seconds.",
          "th": "โจมตีทุก {interval} วินาที",
          "fields": {
            "interval": {
              "path": "rate",
              "format": "secondsFromMs",
              "tone": "body"
            }
          }
        }
      ]
    }
  },
  "razorbladeTyphoon": {
    "category": "MAGIC",
    "color": "#75efe0",
    "damage": 8.5,
    "expansion": "1.7.1",
    "grip": "book",
    "handler": "arsenalTyphoon",
    "icon": "🌀",
    "id": "razorbladeTyphoon",
    "inspiration": "Razorblade Typhoon",
    "mana": 10,
    "name": "RIPTIDE SEAL",
    "originalDesign": true,
    "price": 122,
    "rarity": "epic",
    "rate": 900,
    "revision": "Reforged",
    "source": "https://terraria.wiki.gg/wiki/Razorblade_Typhoon",
    "speed": 12,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A traveling water seal follows a curved current through enemies. Its lingering foam wakes push foes along the flow, opening a safe lane.",
          "th": "ตราน้ำเคลื่อนเป็นโค้งผ่านศัตรู รอยโฟมผลักศัตรูตามกระแส เปิดทางปลอดภัย"
        },
        {
          "en": "Base damage: {damage}.",
          "th": "สร้างความเสียหายพื้นฐาน {damage}",
          "fields": {
            "damage": {
              "path": "damage",
              "format": "number",
              "tone": "damage"
            }
          }
        },
        {
          "en": "Costs {mana} mana per use.",
          "th": "ใช้มานา {mana} ต่อครั้ง",
          "fields": {
            "mana": {
              "path": "mana",
              "format": "number",
              "tone": "resource"
            }
          }
        },
        {
          "en": "Base attack interval: {interval} seconds.",
          "th": "โจมตีทุก {interval} วินาที",
          "fields": {
            "interval": {
              "path": "rate",
              "format": "secondsFromMs",
              "tone": "body"
            }
          }
        }
      ]
    }
  },
  "skyFracture": {
    "category": "MAGIC",
    "color": "#91e8ff",
    "damage": 4.6,
    "expansion": "1.7.1",
    "grip": "oneHand",
    "handler": "arsenalSky",
    "icon": "✦",
    "id": "skyFracture",
    "inspiration": "Sky Fracture",
    "mana": 7,
    "name": "OATHBOUND BLADES",
    "originalDesign": true,
    "price": 84,
    "rarity": "rare",
    "rate": 740,
    "revision": "Reforged",
    "source": "https://terraria.wiki.gg/wiki/Sky_Fracture",
    "speed": 15,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Three vowed swords emerge from gold oath seals. Hits mark their targets for six seconds; your next direct melee strike consumes the vow for bonus damage.",
          "th": "ดาบสาบานสามเล่มผุดจากตราทอง ทำเครื่องหมายเป้าหมาย 6 วินาที การโจมตีประชิดตรงครั้งถัดไปใช้เครื่องหมายเพิ่มดาเมจ"
        },
        {
          "en": "Base damage: {damage}.",
          "th": "สร้างความเสียหายพื้นฐาน {damage}",
          "fields": {
            "damage": {
              "path": "damage",
              "format": "number",
              "tone": "damage"
            }
          }
        },
        {
          "en": "Costs {mana} mana per use.",
          "th": "ใช้มานา {mana} ต่อครั้ง",
          "fields": {
            "mana": {
              "path": "mana",
              "format": "number",
              "tone": "resource"
            }
          }
        },
        {
          "en": "Base attack interval: {interval} seconds.",
          "th": "โจมตีทุก {interval} วินาที",
          "fields": {
            "interval": {
              "path": "rate",
              "format": "secondsFromMs",
              "tone": "body"
            }
          }
        }
      ]
    }
  },
  "starfury": {
    "arc": 2.2,
    "category": "MELEE",
    "color": "#e8c178",
    "damage": 8.6,
    "deflect": true,
    "expansion": "1.7.1",
    "grip": "oneHand",
    "handler": "arsenalStarfury",
    "icon": "★",
    "id": "starfury",
    "inspiration": "Starfury",
    "name": "BELLFALL BLADE",
    "originalDesign": true,
    "price": 86,
    "rarity": "rare",
    "rate": 720,
    "reach": 105,
    "revision": "Reforged",
    "source": "https://terraria.wiki.gg/wiki/Starfury",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Swing a brass cathedral sword and call three falling bells. Each landing sends a sonic ring that pushes enemies; foes driven into stone suffer a wall stagger.",
          "th": "ฟันดาบทองเหลืองและเรียกระฆังตกสามใบ แต่ละใบสร้างวงเสียงผลักศัตรู ศัตรูที่ถูกผลักชนหินจะชะงัก"
        },
        {
          "en": "Base damage: {damage}.",
          "th": "สร้างความเสียหายพื้นฐาน {damage}",
          "fields": {
            "damage": {
              "path": "damage",
              "format": "number",
              "tone": "damage"
            }
          }
        },
        {
          "en": "Base attack interval: {interval} seconds.",
          "th": "โจมตีทุก {interval} วินาที",
          "fields": {
            "interval": {
              "path": "rate",
              "format": "secondsFromMs",
              "tone": "body"
            }
          }
        }
      ]
    }
  },
  "waterBolt": {
    "category": "MAGIC",
    "color": "#60bfff",
    "damage": 5.8,
    "expansion": "1.7.1",
    "grip": "book",
    "handler": "arsenalWater",
    "icon": "≈",
    "id": "waterBolt",
    "inspiration": "Water Bolt",
    "mana": 5,
    "name": "WATER BOLT",
    "price": 54,
    "rarity": "uncommon",
    "rate": 650,
    "source": "https://terraria.wiki.gg/wiki/Water_Bolt",
    "speed": 7,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A luminous water ball pierces crowds and rebounds from stone five times. Flood a narrow lane with glowing ripples.",
          "th": "ลูกน้ำเรืองแสงเจาะฝูงศัตรูและเด้งหินได้ห้าครั้ง เติมทางแคบด้วยคลื่นสว่าง"
        },
        {
          "en": "Base damage: {damage}.",
          "th": "สร้างความเสียหายพื้นฐาน {damage}",
          "fields": {
            "damage": {
              "path": "damage",
              "format": "number",
              "tone": "damage"
            }
          }
        },
        {
          "en": "Costs {mana} mana per use.",
          "th": "ใช้มานา {mana} ต่อครั้ง",
          "fields": {
            "mana": {
              "path": "mana",
              "format": "number",
              "tone": "resource"
            }
          }
        },
        {
          "en": "Base attack interval: {interval} seconds.",
          "th": "โจมตีทุก {interval} วินาที",
          "fields": {
            "interval": {
              "path": "rate",
              "format": "secondsFromMs",
              "tone": "body"
            }
          }
        }
      ]
    }
  }
});

function arsenalWeapon(id, d) {
        d.expansion = '1.7.1';
        d.source = 'https://terraria.wiki.gg/wiki/' + d.inspiration.replace(/ /g, '_');
        runtime.defineWeapon(id, d);
        arsenal171.ids.push(id);
    }

function arsenalEnemy(id) {
        for (var i = 0; i < enemies.length; i++)
            if (enemies[i].id === id && !enemies[i].dead) return enemies[i];
        return null;
    }

function arsenalShot(p, w, c, extra) {
        var a = c.angle == null ? p.angle : c.angle,
            crit = chance(p.stats.crit || 0),
            o = Object.assign(
                {
                    x: p.x + Math.cos(a) * 25,
                    y: p.y + Math.sin(a) * 25,
                    angle: a,
                    speed: w.speed || 10,
                    damage:
                        w.damage *
                        weaponLevelScale(w) *
                        (c.power || 1) *
                        p.damageMultiplier() *
                        (crit ? GAME_DATA.game.combat.criticalMultiplier : 1),
                    friendly: true,
                    color: w.color,
                    sourceId: w.id,
                    radius: 5,
                    life: 90,
                    crit: crit,
                    knockback: 2,
                },
                extra || {},
            );
        p.applyResonanceProjectile(o);
        var b = new Bullet(o);
        if (w.category === 'THROWN') { b.throwFirstX185 = p.x; b.throwFirstY185 = p.y; }
        bullets.push(b);
        capArray(bullets, 1200);
        return b;
    }

function arsenalCast(p, w, c) {
        var a = c.angle == null ? p.angle : c.angle;
        pushEffect({
            type: 'arsenalGate',
            x: p.x + Math.cos(a) * 29,
            y: p.y + Math.sin(a) * 29,
            angle: a,
            color: w.color,
            radius: 18,
        });
        addParticles(p.x + Math.cos(a) * 30, p.y + Math.sin(a) * 30, w.color, 5, 2);
    }

function arsenalLodge(b, e) {
        b.lodged = true;
        b.noContact = true;
        b.ghost = true;
        b.vx = 0;
        b.vy = 0;
        b.stickTimer = 0;
        b.life = 400;
        b.trailCount = 0;
        if (e) {
            b.stickId = e.id;
            b.stickX = b.x - e.x;
            b.stickY = b.y - e.y;
        }
        addRing(b.x, b.y, b.color, 18, 2);
    }

function arsenalRecall(b) {
        if (b.cardReturn) return;
        b.lodged = false;
        b.cardReturn = true;
        b.noContact = false;
        b.ghost = true;
        b.life = 150;
        b.damage *= 1.5;
        b.pierce = 999;
        b.hitIds = {};
        b.trailCount = 0;
        addRing(b.x, b.y, '#ffcbe9', 24, 2);
        arsenalImpact(b.x, b.y, 'oath', '#ffaddc', 31);
        b.recallRibbon = true;
    }

function arsenalShatter(b) {
        if (!b.crystalShattered) arsenalImpact(b.x, b.y, 'glass', '#f4b8f2', 46);
        if (b.crystalShattered) return;
        b.crystalShattered = true;
        var a = Math.atan2(b.vy, b.vx);
        for (var k = 0; k < 4; k++) {
            var sa = a + (k - 1.5) * 0.68;
            bullets.push(
                new Bullet({
                    x: b.x,
                    y: b.y,
                    angle: sa,
                    speed: 6.2,
                    damage: b.damage * 0.48,
                    friendly: true,
                    color: k % 2 ? '#98ecff' : '#ffade7',
                    sourceId: 'crystalSerpentSpark',
                    type: 'arsenalCrystal',
                    radius: 4,
                    life: 40,
                    bounce: 2,
                    pierce: 0,
                    thrown: true,
                    flightTime: 38,
                    lift: 15,
                    spin: 0.16,
                    hitIds: {},
                }),
            );
        }
        capArray(bullets, 1200);
        addParticles(b.x, b.y, '#ffbaf3', 10, 3.4);
        addRing(b.x, b.y, '#fae1ff', 35, 2);
    }

function arsenalLimitFields(kind, max) {
        var live = hazards.filter(function (f) {
            return !f.dead && f.kind === kind;
        });
        while (live.length >= max) {
            var old = live.shift();
            old.dead = true;
            if (old.glassObstacle) {
                var ix = obstacles.indexOf(old.glassObstacle);
                if (ix >= 0) obstacles.splice(ix, 1);
            }
        }
    }

function arsenalPointSegment(x, y, x1, y1, x2, y2) {
        var dx = x2 - x1,
            dy = y2 - y1,
            t = clamp(((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy || 1), 0, 1);
        return Math.hypot(x - (x1 + dx * t), y - (y1 + dy * t));
    }

function arsenalImpact(x, y, style, color, radius) {
        pushEffect({
            type: 'arsenalReforgeImpact',
            x: x,
            y: y,
            style: style,
            color: color,
            radius: radius || 35,
            life: 1,
        });
    }

function arsenalPrismDetonate(b) {
        if (b.prismDone) return;
        b.prismDone = true;
        var radius = b.prismRadius || 128;
        pushEffect({ type: 'arsenalPrismBurst', x: b.x, y: b.y, radius: radius });
        for (var i = 0; i < enemies.length; i++) {
            var e = enemies[i],
                d = Math.hypot(e.x - b.x, e.y - b.y);
            if (b.friendly && !e.dead && d < radius + e.radius)
                damageEnemy(e, b.damage * 0.82 * (0.65 + 0.35 * (1 - Math.min(1, d / radius))), {
                    sourceId: b.sourceId,
                    direct: true,
                    knockback: 5,
                    angle: Math.atan2(e.y - b.y, e.x - b.x),
                    silent: true,
                });
        }
        for (var k = 0; k < 6; k++) addParticles(b.x, b.y, 'hsl(' + k * 60 + ',95%,76%)', 2, 3.8);
        screenShake = Math.max(screenShake, 4);
        sfx('prism');
    }

function arsenalBellLand(b) {
        if (b.bellLanded) return;
        b.bellLanded = true;
        arsenalLimitFields('arsenalBellRing', 15);
        spawnField(b.x, b.y, 112, 'arsenalBellRing', 44, {
            damage: b.damage,
            sourceId: b.sourceId,
            hitIds: {},
            currentRadius: 2,
        });
        arsenalImpact(b.x, b.y, 'bell', '#ffe7ad', 50);
        addParticles(b.x, b.y, '#e5c78a', 5, 2.2);
        sfx('bell');
    }

function arsenalMakeGlassWall(b) {
        if (b.glassWallMade) return;
        b.glassWallMade = true;
        arsenalLimitFields('arsenalCathedralWall', 3);
        var wall = new Obstacle(b.x, b.y, 20);
        wall.arsenalGlass = true;
        wall.glassLife = 140;
        obstacles.push(wall);
        spawnField(b.x, b.y, 28, 'arsenalCathedralWall', 140, {
            glassObstacle: wall,
            damage: b.damage * 0.6,
            sourceId: b.sourceId,
            grazeNext: {},
        });
        arsenalImpact(b.x, b.y, 'glass', '#d6abed', 38);
        sfx('glass');
    }

DKBoot.add(64, "arcane-arsenal", function () {
(arsenal171 = { ids: [], serial: 0 });

arsenalWeapon('waterBolt', {
        name: 'WATER BOLT',
        icon: '≈',
        category: 'MAGIC',
        rarity: 'uncommon',
        damage: 5.8,
        rate: 650,
        speed: 7,
        mana: 5,
        color: '#60bfff',
        price: 54,
        handler: 'arsenalWater',
        grip: 'book',
        inspiration: 'Water Bolt',
        desc: 'A luminous water ball pierces crowds and rebounds from stone five times. Flood a narrow lane with glowing ripples.',
    });

arsenalWeapon('crystalSerpent', {
        name: 'CRYSTAL SERPENT',
        icon: '◇',
        category: 'MAGIC',
        rarity: 'rare',
        damage: 7.2,
        rate: 780,
        speed: 12,
        mana: 7,
        color: '#ff94e0',
        price: 86,
        handler: 'arsenalSerpent',
        grip: 'oneHand',
        inspiration: 'Crystal Serpent',
        desc: 'A pink crystal charge shatters on impact into four bouncing, falling sparks. Splinters make close-range crowds glitter.',
    });

arsenalWeapon('rainbowRod', {
        name: 'RAINBOW ROD',
        icon: '✧',
        category: 'MAGIC',
        rarity: 'epic',
        damage: 24,
        rate: 700,
        speed: 15,
        mana: 7,
        color: '#fa8ed4',
        price: 120,
        handler: 'arsenalRainbow',
        grip: 'oneHand',
        inspiration: 'Rainbow Rod',
        desc: 'Fire a powerful prism bolt straight ahead. It bursts into a dazzling 128-radius rainbow shockwave on impact; aim once, then let the colors bloom.',
        revision: 'Reforged',
        aimMode: 'straight',
        blastRadius: 128,
    });

arsenalWeapon('razorbladeTyphoon', {
        name: 'RIPTIDE SEAL',
        icon: '🌀',
        category: 'MAGIC',
        rarity: 'epic',
        damage: 8.5,
        rate: 900,
        speed: 12,
        mana: 10,
        color: '#75efe0',
        price: 122,
        handler: 'arsenalTyphoon',
        grip: 'book',
        inspiration: 'Razorblade Typhoon',
        desc: 'A traveling water seal follows a curved current through enemies. Its lingering foam wakes push foes along the flow, opening a safe lane.',
        originalDesign: true,
        revision: 'Reforged',
    });

arsenalWeapon('magnetSphere', {
        name: 'MAGNET SPHERE',
        icon: '⊕',
        category: 'MAGIC',
        rarity: 'rare',
        damage: 3.6,
        rate: 1000,
        speed: 1.4,
        mana: 8,
        color: '#5af2e8',
        price: 88,
        handler: 'arsenalMagnet',
        grip: 'book',
        inspiration: 'Magnet Sphere',
        desc: 'Cast one slow cyan sphere that drifts through enemies and zaps the nearest foe every fifth of a second. Recasting replaces it.',
    });

arsenalWeapon('demonScythe', {
        name: 'DEMON SCYTHE',
        icon: '☽',
        category: 'MAGIC',
        rarity: 'rare',
        damage: 7.5,
        rate: 720,
        speed: 0.55,
        mana: 7,
        color: '#b777ef',
        price: 85,
        handler: 'arsenalScythe',
        grip: 'book',
        inspiration: 'Demon Scythe',
        desc: 'A violet sickle hangs in the air before accelerating across the room. Five piercing hits reward planning a moving enemy’s path.',
    });

arsenalWeapon('skyFracture', {
        name: 'OATHBOUND BLADES',
        icon: '✦',
        category: 'MAGIC',
        rarity: 'rare',
        damage: 4.6,
        rate: 740,
        speed: 15,
        mana: 7,
        color: '#91e8ff',
        price: 84,
        handler: 'arsenalSky',
        grip: 'oneHand',
        inspiration: 'Sky Fracture',
        desc: 'Three vowed swords emerge from gold oath seals. Hits mark their targets for six seconds; your next direct melee strike consumes the vow for bonus damage.',
        originalDesign: true,
        revision: 'Reforged',
    });

arsenalWeapon('crystalVileShard', {
        name: 'CATHEDRAL SPINE',
        icon: '↣',
        category: 'MAGIC',
        rarity: 'rare',
        damage: 2.6,
        rate: 820,
        mana: 7,
        color: '#ec95fa',
        price: 84,
        handler: 'arsenalThorn',
        grip: 'oneHand',
        inspiration: 'Crystal Vile Shard',
        desc: 'Eight stained-glass floor spines erupt in sequence through walls. The final lancet remains a solid, damaging glass obstacle for over two seconds. Nearby foes graze its shards every half second before it shatters.',
        originalDesign: true,
        revision: 'Reforged',
    });

arsenalWeapon('beeGun', {
        name: 'BEE GUN',
        icon: '✿',
        category: 'MAGIC',
        rarity: 'uncommon',
        damage: 2.7,
        rate: 650,
        speed: 6.5,
        mana: 6,
        color: '#ffdc65',
        price: 55,
        handler: 'arsenalBee',
        grip: 'pistol',
        inspiration: 'Bee Gun',
        desc: 'Launch three buzzing bees. After a brief wander they chase enemies, ricochet and sting twice; each has tiny moving wings.',
    });

arsenalWeapon('starfury', {
        name: 'BELLFALL BLADE',
        icon: '★',
        category: 'MELEE',
        rarity: 'rare',
        damage: 8.6,
        rate: 720,
        reach: 105,
        arc: 2.2,
        color: '#e8c178',
        price: 86,
        handler: 'arsenalStarfury',
        grip: 'oneHand',
        deflect: true,
        inspiration: 'Starfury',
        desc: 'Swing a brass cathedral sword and call three falling bells. Each landing sends a sonic ring that pushes enemies; foes driven into stone suffer a wall stagger.',
        originalDesign: true,
        revision: 'Reforged',
    });
});

DKBoot.add(68, "arsenal-water", function () {
runtime.defineWeaponHandler('arsenalWater', {
        attack: function (p, w, c) {
            arsenalCast(p, w, c);
            arsenalShot(p, w, c, { type: 'arsenalWater', radius: 9, bounce: 5, pierce: 8, life: 170 });
        },
    });

/* arsenal-serpent */
runtime.defineWeaponHandler('arsenalSerpent', {
        attack: function (p, w, c) {
            arsenalCast(p, w, c);
            arsenalShot(p, w, c, { type: 'arsenalSerpent', radius: 7, life: 75 });
        },
    });

/* arsenal-rainbow */
runtime.defineWeaponHandler('arsenalRainbow', {
        attack: function (p, w, c) {
            arsenalCast(p, w, c);
            var b = arsenalShot(p, w, c, {
                type: 'arsenalRainbow',
                radius: 10,
                life: 72,
                controlled: false,
                noContact: false,
                ghost: false,
                pierce: 0,
                homing: 0,
                blast: 0,
                prismRadius: 128,
            });
            b.homing = 0;
        },
    });

/* arsenal-typhoon */
runtime.defineWeaponHandler('arsenalTyphoon', {
        attack: function (p, w, c) {
            arsenalCast(p, w, c);
            arsenalShot(p, w, c, {
                type: 'arsenalTyphoon',
                radius: 14,
                pierce: 12,
                bounce: 8,
                homing: 0,
                life: 100,
                spin: 0,
                riptide: true,
                currentAngle: c.angle == null ? p.angle : c.angle,
                knockback: 6,
            });
        },
    });

/* arsenal-magnet */
runtime.defineWeaponHandler('arsenalMagnet', {
        attack: function (p, w, c) {
            for (var k = 0; k < bullets.length; k++) if (bullets[k].sourceId === w.id) bullets[k].dead = true;
            arsenalCast(p, w, c);
            arsenalShot(p, w, c, {
                type: 'arsenalMagnet',
                radius: 12,
                life: 210,
                bounce: 30,
                noContact: true,
                magnetTick: 0,
            });
        },
    });

/* arsenal-scythe */
runtime.defineWeaponHandler('arsenalScythe', {
        attack: function (p, w, c) {
            arsenalCast(p, w, c);
            arsenalShot(p, w, c, { type: 'arsenalScythe', radius: 11, pierce: 4, life: 110, spin: 0.23 });
        },
    });

/* arsenal-sky */
runtime.defineWeaponHandler('arsenalSky', {
        attack: function (p, w, c) {
            var a = c.angle == null ? p.angle : c.angle,
                tx = p.x + Math.cos(a) * 400,
                ty = p.y + Math.sin(a) * 400;
            for (var k = 0; k < 3; k++) {
                var side = (k - 1) * 43,
                    ox = p.x + Math.cos(a) * 8 - Math.sin(a) * side,
                    oy = p.y + Math.sin(a) * 8 + Math.cos(a) * side;
                pushEffect({ type: 'arsenalGate', x: ox, y: oy, angle: a, color: w.color, radius: 19 });
                arsenalShot(p, w, c, {
                    x: ox,
                    y: oy,
                    angle: Math.atan2(ty - oy, tx - ox),
                    type: 'arsenalSword',
                    radius: 6,
                    life: 70,
                    launchDelay: k * 5,
                    noContact: k > 0,
                    ghost: k > 0,
                });
            }
        },
    });

/* arsenal-thorn */
runtime.defineWeaponHandler('arsenalThorn', {
        attack: function (p, w, c) {
            var a = c.angle == null ? p.angle : c.angle;
            arsenalCast(p, w, c);
            for (var k = 0; k < 8; k++) {
                arsenalShot(p, w, c, {
                    x: p.x + Math.cos(a) * (34 + k * 28),
                    y: p.y + Math.sin(a) * (34 + k * 28),
                    speed: 0,
                    type: 'arsenalThorn',
                    radius: 18,
                    life: 22,
                    launchDelay: k * 3,
                    noContact: k > 0,
                    ghost: true,
                    pierce: 999,
                    damage: w.damage * weaponLevelScale(w) * p.damageMultiplier() * (k === 7 ? 1.35 : 1),
                    thornIndex: k,
                    glassRise: true,
                    spineFinal: k === 7,
                });
            }
        },
    });

/* arsenal-bee */
runtime.defineWeaponHandler('arsenalBee', {
        attack: function (p, w, c) {
            arsenalCast(p, w, c);
            for (var k = 0; k < 3; k++)
                arsenalShot(p, w, c, {
                    angle: (c.angle == null ? p.angle : c.angle) + (k - 1) * 0.42,
                    type: 'arsenalBee',
                    radius: 5,
                    life: 150,
                    bounce: 3,
                    pierce: 1,
                    homing: 0,
                    beeDelay: 22,
                });
        },
    });
});

DKBoot.add(70, "arsenal-starfury", function () {
runtime.defineWeaponHandler('arsenalStarfury', {
        attack: function (p, w, c) {
            p.performMelee(w);
            var a = c.angle == null ? p.angle : c.angle,
                target = closestEnemy(p.x + Math.cos(a) * 200, p.y + Math.sin(a) * 200, 260),
                tx = target ? target.x : p.x + Math.cos(a) * 220,
                ty = target ? target.y : p.y + Math.sin(a) * 220;
            for (var k = 0; k < 3; k++) {
                var side = (k - 1) * 49,
                    bx = tx - Math.sin(a) * side,
                    by = ty + Math.cos(a) * side;
                pushEffect({ type: 'arsenalLanding', x: bx, y: by, color: w.color });
                arsenalShot(p, w, c, {
                    x: bx,
                    y: by,
                    speed: 0,
                    angle: 0,
                    damage: w.damage * weaponLevelScale(w) * p.damageMultiplier() * 0.7,
                    type: 'arsenalBell',
                    radius: 11,
                    life: 28,
                    ghost: true,
                    noContact: true,
                    launchDelay: k * 7,
                    bellDropTime: 28,
                    bellHeight: 225,
                });
            }
        },
    });

/* arcane-arsenal-2 */
runtime.defineProjectileModel('arsenalCard', {
        onHit: function (b, e) {
            if (!b.cardReturn) {
                arsenalLodge(b, e);
                return false;
            }
        },
    });

runtime.defineProjectileModel('arsenalJavelin', {
        onHit: function (b, e) {
            arsenalImpact(e.x, e.y, 'bone', '#d8e5e8', 27);
            sfx('bone');
            var attached = bullets.filter(function (s) {
                return !s.dead && s.type === 'arsenalJavelin' && s.stickId === e.id;
            });
            if (attached.length >= 6) attached[0].dead = true;
            arsenalLodge(b, e);
            b.life = 360;
            b.bleedTick = 0;
            addFloat('IMPALED', e.x, e.y - 26, b.color);
            return false;
        },
    });

runtime.defineProjectileModel('arsenalShadowknife', {
        onHit: function (b, e) {
            runtime.status.apply(e, 'widowSilk');
            arsenalLimitFields('arsenalWidowThread', 16);
            spawnField((b.threadFromX + e.x) / 2, (b.threadFromY + e.y) / 2, 190, 'arsenalWidowThread', 110, {
                fromId: b.threadFromId,
                toId: e.id,
                x1: b.threadFromX,
                y1: b.threadFromY,
                x2: e.x,
                y2: e.y,
            });
            b.threadFromId = e.id;
            b.threadFromX = e.x;
            b.threadFromY = e.y;
            arsenalImpact(e.x, e.y, 'silk', '#c2a2ff', 27);
            if (b.knifeRicochets > 0) {
                var next = closestEnemy(e.x, e.y, 330, b.hitIds);
                if (next) {
                    b.knifeRicochets--;
                    var a = Math.atan2(next.y - e.y, next.x - e.x);
                    b.vx = Math.cos(a) * b.speed;
                    b.vy = Math.sin(a) * b.speed;
                    b.life = Math.max(b.life, 28);
                    b.age = 8;
                }
            }
        },
    });

runtime.defineProjectileModel('arsenalSerpent', {
        onHit: function (b, e) {
            arsenalShatter(b);
        },
    });

runtime.defineProjectileModel('arsenalVampire', {
        onHit: function (b, e) {
            var cast = b.vampireCast || { healed: 0 },
                heal = Math.min(0.12, b.damage * 0.025, Math.max(0, 0.32 - cast.healed));
            cast.healed += heal;
            var shooter = (b.ownerId && typeof playerByNetId === 'function' && playerByNetId(b.ownerId)) || player;
            if (shooter && shooter.hp < shooter.maxHp && heal > 0) {
                shooter.hp = Math.min(shooter.maxHp, shooter.hp + heal);
                pushEffect({ type: 'arsenalLifeRibbon', x: e.x, y: e.y, color: '#f66b86' });
                addParticles(shooter.x, shooter.y, '#ffc3ce', 2, 1);
            }
        },
    });

runtime.defineProjectileModel('arsenalKnife', { type: 'arsenalKnife' });

runtime.defineProjectileModel('arsenalGrenade', { type: 'arsenalGrenade' });

runtime.defineProjectileModel('arsenalChakram', {
        type: 'arsenalChakram',
        onHit: function (b, e) {
            if (b.returningHome && !b.marrowBurst) {
                b.marrowBurst = true;
                for (var m = 0; m < 3; m++) {
                    var ma = Math.atan2(b.vy, b.vx) + (m - 1) * 0.65;
                    bullets.push(
                        new Bullet({
                            x: b.x,
                            y: b.y,
                            angle: ma,
                            speed: 5,
                            damage: b.damage * 0.22,
                            color: '#eee4c9',
                            friendly: true,
                            sourceId: b.sourceId,
                            type: 'arsenalMarrow',
                            radius: 3,
                            life: 27,
                            homing: 0.035,
                            hitIds: Object.assign({}, b.hitIds),
                        }),
                    );
                }
                capArray(bullets, 1200);
                arsenalImpact(e.x, e.y, 'bone', '#efe5c4', 33);
                sfx('bone');
            }
        },
    });

runtime.defineProjectileModel('arsenalWater', { type: 'arsenalWater' });

runtime.defineProjectileModel('arsenalCrystal', { type: 'arsenalCrystal' });

runtime.defineProjectileModel('arsenalRainbow', { type: 'arsenalRainbow' });

runtime.defineProjectileModel('arsenalTyphoon', { type: 'arsenalTyphoon' });

runtime.defineProjectileModel('arsenalMagnet', { type: 'arsenalMagnet' });

runtime.defineProjectileModel('arsenalScythe', { type: 'arsenalScythe' });

runtime.defineProjectileModel('arsenalSword', {
        type: 'arsenalSword',
        onHit: function (b, e) {
            if (!e.dead) {
                runtime.status.apply(e, 'oathVow');
                e.oathBonus = Math.max(e.oathBonus || 0, (6 * b.damage) / WEAPON_DEFS.skyFracture.damage);
                arsenalImpact(e.x, e.y, 'oath', '#f4dca0', 29);
            }
        },
    });

runtime.defineProjectileModel('arsenalThorn', { type: 'arsenalThorn' });

runtime.defineProjectileModel('arsenalBee', {
        type: 'arsenalBee',
        onHit: function (b, e) {
            arsenalImpact(e.x, e.y, 'sting', '#ffe389', 19);
        },
    });

runtime.defineProjectileModel('arsenalStar', { type: 'arsenalStar' });
});

DKBoot.add(72, "arsenal-water", function () {
runtime.defineProjectileRenderer('arsenalWater', {
        draw: function (b, g) {
            g.save();
            var wobble = Math.sin(b.age * 0.18) * 0.075;
            g.scale(1 + wobble, 1 - wobble);
            g.rotate(b.age * 0.04);
            g.fillStyle = 'rgba(43,134,232,.42)';
            g.strokeStyle = '#9eebff';
            g.lineWidth = 2;
            g.beginPath();
            g.arc(0, 0, 9, 0, TAU);
            g.fill();
            g.stroke();
            g.strokeStyle = '#e0fbff';
            g.beginPath();
            g.arc(-2, -1, 5, -2.3, -0.5);
            g.stroke();
            g.strokeStyle = '#68cdff';
            for (var i = 0; i < 3; i++) {
                g.beginPath();
                g.arc(0, 0, 12 + i * 2, i * 2 + b.age * 0.06, i * 2 + b.age * 0.06 + 1);
                g.stroke();
            }
            g.restore();
        },
    });

/* arsenal-serpent */
runtime.defineProjectileRenderer('arsenalSerpent', { draw: arsenalCrystalArt });

/* arsenal-crystal */
runtime.defineProjectileRenderer('arsenalCrystal', { draw: arsenalCrystalArt });

/* arsenal-rainbow */
runtime.defineProjectileRenderer('arsenalRainbow', {
        draw: function (b, g) {
            g.shadowBlur = (runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off') ? (4) : 0;
            for (var k = 0; k < 6; k++) {
                var off = (k - 2.5) * 1.8;
                g.strokeStyle = 'hsl(' + (k * 60 + b.age * 2) + ',95%,76%)';
                g.lineWidth = 1.8;
                g.beginPath();
                g.moveTo(-24, off);
                g.quadraticCurveTo(-8, off + Math.sin(b.age * 0.4 + k) * 2, 7, 0);
                g.stroke();
            }
            arsenalPolygon(
                g,
                [
                    [16, 0],
                    [2, -7],
                    [-6, 0],
                    [2, 7],
                ],
                '#f6f0ff',
                '#ffd9fc',
            );
            g.strokeStyle = '#fff';
            g.lineWidth = 1.5;
            g.beginPath();
            g.moveTo(-4, 0);
            g.lineTo(14, 0);
            g.stroke();
        },
    });

/* arsenal-typhoon */
runtime.defineProjectileRenderer('arsenalTyphoon', {
        draw: function (b, g) {
            g.rotate(-Math.atan2(b.vy, b.vx) + b.age * 0.04);
            g.shadowBlur = (runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off') ? (3) : 0;
            g.strokeStyle = '#a8eee6';
            g.lineWidth = 2;
            g.beginPath();
            g.arc(0, 0, 16, 0, TAU);
            g.stroke();
            g.strokeStyle = '#3f899c';
            g.lineWidth = 4;
            g.beginPath();
            g.arc(0, 0, 12, -1.5, 1.5);
            g.stroke();
            g.strokeStyle = '#d4faf5';
            g.lineWidth = 1.8;
            for (var k = -1; k <= 1; k++) {
                g.beginPath();
                g.moveTo(-22, k * 5);
                g.bezierCurveTo(-4, k * 5 - 6, 7, k * 5 + 6, 21, k * 5);
                g.stroke();
            }
            g.fillStyle = '#d3fff2';
            g.beginPath();
            g.arc(0, 0, 3, 0, TAU);
            g.fill();
        },
    });

/* arsenal-magnet */
runtime.defineProjectileRenderer('arsenalMagnet', {
        draw: function (b, g) {
            g.save();
            g.rotate(-Math.atan2(b.vy, b.vx));
            g.shadowBlur = 0;
            g.strokeStyle = '#bffff7';
            g.lineWidth = 1.4;
            g.globalAlpha = 0.3 + (b.magnetTick || 0) / 18;
            for (var k = 0; k < 5; k++) {
                var a = (k * TAU) / 5 + b.age * 0.04;
                g.beginPath();
                g.arc(0, 0, 21, a, a + 0.18);
                g.stroke();
            }
            g.restore();
            g.fillStyle = '#174c61';
            g.strokeStyle = '#5df8e2';
            g.lineWidth = 2;
            g.beginPath();
            g.arc(0, 0, 10, 0, TAU);
            g.fill();
            g.stroke();
            g.rotate(b.age * 0.1);
            for (var k = 0; k < 3; k++) {
                g.rotate(TAU / 3);
                g.beginPath();
                g.ellipse(0, 0, 16, 5, 0, 0, TAU);
                g.stroke();
                g.fillStyle = '#fff';
                g.beginPath();
                g.arc(16, 0, 2, 0, TAU);
                g.fill();
            }
            g.fillStyle = '#bdfff1';
            g.beginPath();
            g.arc(0, 0, 4, 0, TAU);
            g.fill();
        },
    });

/* arsenal-scythe */
runtime.defineProjectileRenderer('arsenalScythe', {
        draw: function (b, g) {
            g.save();
            g.rotate(-Math.atan2(b.vy, b.vx));
            g.globalAlpha = b.age < 27 ? 0.55 : 0.27;
            g.strokeStyle = '#b893e4';
            g.lineWidth = 1.5;
            g.beginPath();
            g.arc(0, 0, 19, b.age * 0.07, b.age * 0.07 + 3.6);
            g.stroke();
            for (var k = 0; k < 3; k++) {
                var a = (k * TAU) / 3 + b.age * 0.07;
                g.beginPath();
                g.moveTo(Math.cos(a) * 21, Math.sin(a) * 21);
                g.lineTo(Math.cos(a + 0.12) * 26, Math.sin(a + 0.12) * 26);
                g.stroke();
            }
            g.restore();
            g.rotate(b.age * 0.24);
            g.strokeStyle = '#d9b4ff';
            g.lineWidth = 3;
            g.beginPath();
            g.moveTo(-9, 9);
            g.lineTo(4, -5);
            g.stroke();
            arsenalPolygon(
                g,
                [
                    [2, -5],
                    [6, -14],
                    [15, -9],
                    [18, 2],
                    [11, -3],
                    [7, -6],
                ],
                '#b675eb',
                '#eee0ff',
            );
            g.strokeStyle = '#7d40b9';
            g.lineWidth = 2;
            g.beginPath();
            g.arc(0, 0, 17, -2, 1.2);
            g.stroke();
        },
    });

/* arsenal-sword */
runtime.defineProjectileRenderer('arsenalSword', {
        draw: function (b, g) {
            if (b.launchDelay > 0) {
                g.globalAlpha = 0.42;
                g.scale(0.6, 0.6);
            }
            arsenalPolygon(
                g,
                [
                    [24, 0],
                    [10, -4],
                    [-7, -3],
                    [-7, 3],
                    [10, 4],
                ],
                '#e8edf1',
                '#fff3c6',
            );
            g.fillStyle = '#736348';
            g.fillRect(-18, -2, 11, 4);
            g.strokeStyle = '#e4c381';
            g.lineWidth = 3;
            g.beginPath();
            g.moveTo(-5, -7);
            g.lineTo(-5, 7);
            g.stroke();
            g.strokeStyle = '#fff0b8';
            g.lineWidth = 1;
            g.strokeRect(-1, -2, 4, 4);
        },
    });

/* arsenal-thorn */
runtime.defineProjectileRenderer('arsenalThorn', {
        draw: function (b, g) {
            g.rotate(-Math.atan2(b.vy, b.vx));
            g.shadowBlur = 0;
            g.strokeStyle = '#ddb4e8';
            g.globalAlpha = b.launchDelay > 0 ? 0.2 : 0.65;
            g.lineWidth = 1;
            g.beginPath();
            g.ellipse(0, 4, 15, 7, 0, 0, TAU);
            g.stroke();
            if (b.launchDelay > 0) return;
            g.globalAlpha = Math.min(1, b.life / 8);
            var emerge = Math.min(1, b.age / 6);
            g.save();
            g.scale(1, emerge);
            arsenalGlassPanel(g, b.spineFinal ? 28 : 22, '#ecc989');
            g.restore();
        },
    });

/* arsenal-bee */
runtime.defineProjectileRenderer('arsenalBee', {
        draw: function (b, g) {
            g.fillStyle = 'rgba(233,252,255,.8)';
            g.beginPath();
            g.ellipse(-2, -5, 5, 2 + Math.abs(Math.sin(b.age * 1.3)) * 2, -0.4, 0, TAU);
            g.ellipse(-2, 5, 5, 2 + Math.abs(Math.sin(b.age * 1.3)) * 2, 0.4, 0, TAU);
            g.fill();
            g.fillStyle = '#ffdf67';
            g.strokeStyle = '#634c23';
            g.lineWidth = 1.4;
            g.beginPath();
            g.ellipse(0, 0, 7, 4, 0, 0, TAU);
            g.fill();
            g.stroke();
            g.fillStyle = '#493d34';
            g.fillRect(-4, -3, 2, 6);
            g.fillRect(0, -3, 2, 6);
            g.beginPath();
            g.arc(5, -1, 1.4, 0, TAU);
            g.fill();
        },
    });

/* arsenal-star */
runtime.defineProjectileRenderer('arsenalStar', {
        draw: function (b, g) {
            if (runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off') {
                if (runtime.legendaryArt184 && typeof runtime.legendaryArt184.drawGlowStamp === 'function') {
                    runtime.legendaryArt184.drawGlowStamp(g, 0, 0, 26, '#ffbde4', 0.42);
                }
            }
            g.rotate(b.age * 0.13);
            arsenalStar(g, 13, '#fff0b5');
        },
    });

/* arcane-held-art */
(arsenalHeldArt = {
        boneJavelin: function (w, g, s) {
            g.translate(22, 0);
            g.strokeStyle = '#889caa';
            g.lineWidth = 4;
            g.beginPath();
            g.moveTo(-16, 0);
            g.lineTo(22, 0);
            g.stroke();
            g.strokeStyle = '#d3e6ee';
            g.lineWidth = 1.5;
            g.beginPath();
            g.moveTo(-15, -1);
            g.lineTo(20, -1);
            g.stroke();
            arsenalPolygon(
                g,
                [
                    [33, 0],
                    [19, -5],
                    [23, 0],
                    [19, 5],
                ],
                '#dee9ef',
                '#455661',
            );
            g.fillStyle = '#706354';
            g.fillRect(-5, -3, 9, 6);
        },
        thornChakram: function (w, g, s) {
            g.translate(23, 0);
            arsenalHaloArt(g, 12);
        },
        shadowflameKnife: function (w, g, s) {
            g.translate(23, 0);
            g.scale(1.2, 1.2);
            arsenalFangArt(g);
        },
        starfury: function (w, g, s) {
            g.fillStyle = '#5b4a38';
            g.fillRect(6, -3, 17, 6);
            arsenalPolygon(
                g,
                [
                    [22, -5],
                    [55, -7],
                    [68, 0],
                    [55, 7],
                    [22, 5],
                ],
                '#d9c493',
                '#f4e6ba',
            );
            g.strokeStyle = '#8f7646';
            g.lineWidth = 2;
            g.beginPath();
            g.moveTo(26, 0);
            g.lineTo(61, 0);
            g.stroke();
            g.save();
            g.translate(22, 0);
            g.rotate(Math.PI / 2);
            arsenalBellArt(g, 9);
            g.restore();
            g.strokeStyle = '#eacb83';
            g.lineWidth = 3;
            g.beginPath();
            g.moveTo(22, -10);
            g.lineTo(22, 10);
            g.stroke();
        },
        skyFracture: function (w, g, s) {
            g.translate(26, 0);
            arsenalPolygon(
                g,
                [
                    [-12, -10],
                    [4, -10],
                    [10, -4],
                    [10, 11],
                    [-12, 11],
                ],
                '#536579',
                '#d5cba8',
            );
            g.strokeStyle = '#ffe3a1';
            g.lineWidth = 2;
            g.strokeRect(-7, -5, 11, 11);
            g.beginPath();
            g.moveTo(-4, 0);
            g.lineTo(1, 0);
            g.moveTo(-1, -3);
            g.lineTo(-1, 3);
            g.stroke();
            for (var k = 0; k < 3; k++) {
                g.save();
                g.translate(17 + (k % 2) * 6, (k - 1) * 11);
                g.rotate(-0.15 + (k - 1) * 0.2);
                g.strokeStyle = '#e4edf0';
                g.lineWidth = 2;
                g.beginPath();
                g.moveTo(-3, 0);
                g.lineTo(10, 0);
                g.moveTo(0, -3);
                g.lineTo(0, 3);
                g.stroke();
                g.restore();
            }
        },
        crystalVileShard: function (w, g, s) {
            g.strokeStyle = '#67526f';
            g.lineWidth = 6;
            g.beginPath();
            g.moveTo(7, 4);
            g.lineTo(36, -5);
            g.stroke();
            g.strokeStyle = '#d7b37a';
            g.lineWidth = 2;
            g.beginPath();
            g.moveTo(9, 3);
            g.lineTo(34, -4);
            g.stroke();
            g.save();
            g.translate(44, 3);
            g.scale(0.57, 0.57);
            arsenalGlassPanel(g, 30, '#eecf8d');
            g.restore();
        },
        razorbladeTyphoon: function (w, g, s) {
            g.translate(26, 0);
            arsenalPolygon(
                g,
                [
                    [-12, -9],
                    [12, -9],
                    [12, 9],
                    [-12, 9],
                ],
                '#24556a',
                '#b7d6d4',
            );
            g.strokeStyle = '#d1f7e9';
            g.lineWidth = 2;
            for (var k = -1; k <= 1; k++) {
                g.beginPath();
                g.moveTo(-7, k * 4);
                g.bezierCurveTo(-2, k * 4 - 4, 3, k * 4 + 4, 7, k * 4);
                g.stroke();
            }
            g.save();
            g.translate(13, -13);
            g.rotate(s.tick * 0.03);
            g.beginPath();
            g.arc(0, 0, 7, 0, TAU);
            g.stroke();
            g.restore();
        },
    });

(arsenalHeldBounds = {
        throwingKnives: [5, -10, 38, 10],
        boneJavelin: [3, -9, 58, 9],
        bouncyGrenade: [9, -17, 35, 14],
        thornChakram: [1, -22, 45, 22],
        shadowflameKnife: [1, -12, 40, 16],
        killerDeck: [9, -23, 41, 17],
        waterBolt: [9, -24, 45, 16],
        crystalSerpent: [3, -26, 59, 16],
        rainbowRod: [3, -25, 59, 13],
        razorbladeTyphoon: [10, -25, 50, 14],
        magnetSphere: [8, -30, 47, 16],
        demonScythe: [8, -25, 47, 16],
        skyFracture: [10, -18, 63, 16],
        crystalVileShard: [3, -20, 56, 14],
        beeGun: [3, -15, 53, 23],
        vampireKnives: [5, -13, 40, 17],
        starfury: [2, -15, 73, 16],
    });

arsenal171.ids.forEach(function (id) {
        var w = WEAPON_DEFS[id],
            r = arsenalHeldBounds[id],
            custom = arsenalHeldArt[id];
        runtime.defineHeldWeaponRenderer(id, {
            bounds: { minX: r[0], minY: r[1], maxX: r[2], maxY: r[3] },
            draw: function (w, g, state) {
                if (custom) {
                    if (w.category === 'THROWN' && state.active && state.released && !state.displayOnly)
                        return;
                    g.save();
                    g.lineCap = 'round';
                    g.lineJoin = 'round';
                    g.shadowBlur = (runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off') ? (3) : 0;
                    custom(w, g, state);
                    g.restore();
                    return;
                }
                g.save();
                g.lineJoin = 'round';
                g.lineCap = 'round';
                g.shadowColor = w.color;
                g.shadowBlur = (runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off') ? (3) : 0;
                if (w.category === 'THROWN') {
                    if (state.active && state.released && !state.displayOnly) {
                        g.restore();
                        return;
                    }
                    g.translate(22, -1);
                    if (id === 'killerDeck') {
                        for (var k = 0; k < 3; k++) {
                            g.save();
                            g.translate(k * 3, -k * 2);
                            g.rotate((k - 1) * 0.18);
                            arsenalCardArt(g, k);
                            g.restore();
                        }
                    } else if (id === 'boneJavelin') {
                        g.strokeStyle = '#eddfbf';
                        g.lineWidth = 4;
                        g.beginPath();
                        g.moveTo(-17, 0);
                        g.lineTo(23, 0);
                        g.stroke();
                        arsenalPolygon(
                            g,
                            [
                                [31, 0],
                                [19, -5],
                                [22, 0],
                                [19, 5],
                            ],
                            '#fff2d4',
                            '#756452',
                        );
                    } else if (id === 'bouncyGrenade') {
                        g.fillStyle = '#672748';
                        g.strokeStyle = '#ffbde1';
                        g.lineWidth = 2;
                        g.beginPath();
                        g.arc(0, 0, 9, 0, TAU);
                        g.fill();
                        g.stroke();
                        g.fillStyle = '#ff89c5';
                        g.fillRect(-7, -2, 14, 4);
                        g.fillStyle = '#d3d8e0';
                        g.fillRect(-3, -12, 6, 4);
                    } else if (id === 'thornChakram') {
                        g.strokeStyle = '#91e878';
                        g.lineWidth = 5;
                        g.beginPath();
                        g.arc(0, 0, 12, 0, TAU);
                        g.stroke();
                        for (var th = 0; th < 5; th++) {
                            g.rotate(TAU / 5);
                            arsenalPolygon(
                                g,
                                [
                                    [9, 0],
                                    [18, -5],
                                    [14, 4],
                                ],
                                '#a5eb77',
                                '#386844',
                            );
                        }
                    } else {
                        if (id === 'vampireKnives') {
                            g.save();
                            g.translate(0, -4);
                            g.rotate(-0.22);
                            arsenalKnifeArt(g, w.color);
                            g.restore();
                            g.translate(0, 5);
                            g.rotate(0.22);
                        }
                        arsenalKnifeArt(g, w.color);
                    }
                } else if (id === 'starfury') {
                    g.fillStyle = '#8060a2';
                    g.fillRect(7, -3, 16, 6);
                    g.strokeStyle = '#f8d78b';
                    g.lineWidth = 5;
                    g.beginPath();
                    g.moveTo(21, -9);
                    g.lineTo(21, 9);
                    g.stroke();
                    arsenalPolygon(
                        g,
                        [
                            [21, -4],
                            [49, -6],
                            [66, 0],
                            [49, 6],
                            [21, 4],
                        ],
                        '#f7b2dc',
                        '#f1e7ff',
                    );
                    g.strokeStyle = '#fff7cf';
                    g.lineWidth = 2;
                    g.beginPath();
                    g.moveTo(26, 0);
                    g.lineTo(60, 0);
                    g.stroke();
                    g.save();
                    g.translate(24, 0);
                    arsenalStar(g, 7, '#fff0ab');
                    g.restore();
                } else if (w.grip === 'book') arsenalHeldBook(w, g, state);
                else if (id === 'beeGun') {
                    g.fillStyle = '#d9a641';
                    g.strokeStyle = '#53472f';
                    g.lineWidth = 2;
                    g.beginPath();
                    g.ellipse(25, 0, 18, 11, 0, 0, TAU);
                    g.fill();
                    g.stroke();
                    g.fillStyle = '#6a532e';
                    g.fillRect(10, 5, 8, 14);
                    g.fillRect(38, -5, 10, 10);
                    g.fillStyle = '#f8df83';
                    for (var h = 0; h < 4; h++) {
                        g.beginPath();
                        g.arc(17 + h * 6, h % 2 ? 3 : -3, 3, 0, TAU);
                        g.fill();
                    }
                } else arsenalHeldStaff(w, g, state);
                g.restore();
            },
        });
    });
});

DKBoot.add(75, "reforged-3", function () {
runtime.defineFieldModel('arsenalWidowThread', {
        update: function (f, s) {
            var from = arsenalEnemy(f.fromId),
                to = arsenalEnemy(f.toId);
            if (from) {
                f.x1 = from.x;
                f.y1 = from.y;
            }
            if (to) {
                f.x2 = to.x;
                f.y2 = to.y;
            }
            f.x = (f.x1 + f.x2) / 2;
            f.y = (f.y1 + f.y2) / 2;
            f.radius = Math.hypot(f.x2 - f.x1, f.y2 - f.y1) / 2 + 24;
        },
        onEnemyInside: function (f, e) {
            if (arsenalPointSegment(e.x, e.y, f.x1, f.y1, f.x2, f.y2) < e.radius + 12) {
                e.widowTime = Math.max(e.widowTime || 0, 12);
                e.fieldSlow = Math.min(e.fieldSlow, 0.6);
            }
        },
        draw: function (f, g) {
            g.save();
            var dx = f.x2 - f.x1,
                dy = f.y2 - f.y1,
                len = Math.hypot(dx, dy) || 1,
                nx = -dy / len,
                ny = dx / len,
                sag = Math.sin(f.timer * 0.06) * 5;
            g.globalAlpha = Math.min(1, f.life / 30) * 0.75;
            g.strokeStyle = '#b68ef4';
            g.lineWidth = 1.6;
            g.beginPath();
            g.moveTo(f.x1, f.y1);
            g.quadraticCurveTo(f.x + nx * sag, f.y + ny * sag, f.x2, f.y2);
            g.stroke();
            g.strokeStyle = '#62467e';
            g.lineWidth = 4;
            g.globalAlpha *= 0.22;
            g.stroke();
            g.globalAlpha = Math.min(1, f.life / 30);
            for (var k = 0; k < 3; k++) {
                var t = (f.timer * 0.012 + k / 3) % 1;
                g.fillStyle = '#e0c9ff';
                g.beginPath();
                g.arc(
                    f.x1 + dx * t + nx * Math.sin(t * Math.PI) * sag,
                    f.y1 + dy * t + ny * Math.sin(t * Math.PI) * sag,
                    1.7,
                    0,
                    TAU,
                );
                g.fill();
            }
            g.restore();
        },
    });

runtime.defineFieldModel('arsenalCurrent', {
        update: function () {},
        onEnemyInside: function (f, e) {
            var a = f.angle || 0;
            e.kvx = clamp((e.kvx || 0) + Math.cos(a) * 0.75, -8, 8);
            e.kvy = clamp((e.kvy || 0) + Math.sin(a) * 0.75, -8, 8);
            e.fieldSlow = Math.min(e.fieldSlow, 0.87);
        },
        draw: function (f, g) {
            g.save();
            g.translate(f.x, f.y);
            g.rotate(f.angle || 0);
            g.shadowBlur = 0;
            g.lineCap = 'round';
            g.strokeStyle = '#b4eee8';
            g.globalAlpha = Math.min(1, f.life / 35) * 0.26;
            g.lineWidth = 2;
            for (var k = -1; k <= 1; k++) {
                g.beginPath();
                g.moveTo(-28, k * 10);
                g.bezierCurveTo(-10, k * 10 - 7, 12, k * 10 + 7, 29, k * 10);
                g.stroke();
            }
            g.restore();
        },
    });

runtime.defineFieldModel('arsenalBellRing', {
        update: function (f, s) {
            var old = f.currentRadius || 0,
                r = f.radius * Math.min(1, f.timer / 32);
            f.currentRadius = r;
            for (var i = 0; i < enemies.length; i++) {
                var e = enemies[i],
                    d = Math.hypot(e.x - f.x, e.y - f.y);
                if (e.dead || f.hitIds[e.id] || d > r + e.radius || d < old - e.radius - 4) continue;
                f.hitIds[e.id] = true;
                damageEnemy(e, f.damage, {
                    sourceId: f.sourceId,
                    direct: true,
                    oathEligible: false,
                    knockback: 8,
                    angle: Math.atan2(e.y - f.y, e.x - f.x),
                    silent: true,
                });
                e.bellWallTime = Math.max(e.bellWallTime || 0, 38);
                e.stun = Math.max(e.stun, 7);
                arsenalImpact(e.x, e.y, 'bell', '#e9d5a2', 20);
            }
        },
        draw: function (f, g) {
            var r = f.currentRadius || 2;
            g.save();
            g.translate(f.x, f.y);
            g.shadowBlur = 0;
            g.globalAlpha = Math.min(1, f.life / 18) * 0.68;
            for (var k = 0; k < 3; k++) {
                g.strokeStyle = k === 0 ? '#ffe8b5' : k === 1 ? '#c6d9d8' : '#b79b61';
                g.lineWidth = k === 0 ? 2.7 : 1.1;
                g.beginPath();
                g.arc(0, 0, Math.max(1, r - k * 9), 0, TAU);
                g.stroke();
            }
            for (var j = 0; j < 6; j++) {
                var a = (j * TAU) / 6;
                g.beginPath();
                g.moveTo(Math.cos(a) * (r - 4), Math.sin(a) * (r - 4));
                g.lineTo(Math.cos(a) * (r + 5), Math.sin(a) * (r + 5));
                g.stroke();
            }
            g.restore();
        },
    });

/* reforged-walls */
runtime.defineFieldModel('arsenalCathedralWall', {
        update: function (f) {
            f.glassObstacle.glassLife = f.life;
            for (var i = 0; i < enemies.length; i++) {
                var e = enemies[i];
                if (
                    e.dead ||
                    e.hidden ||
                    Math.hypot(e.x - f.x, e.y - f.y) > f.radius + e.radius ||
                    f.timer < (f.grazeNext[e.id] || 0)
                )
                    continue;
                f.grazeNext[e.id] = f.timer + 30;
                damageEnemy(e, f.damage, { sourceId: f.sourceId, direct: false, silent: true });
                arsenalImpact(e.x, e.y, 'glass', '#d8c3f5', 18);
            }
        },
        draw: function (f, g) {
            g.save();
            g.translate(f.x, f.y);
            g.globalAlpha = 0.2 * Math.min(1, f.life / 25);
            g.strokeStyle = '#dfb6f0';
            g.lineWidth = 1.5;
            g.beginPath();
            g.ellipse(0, 4, 31, 13, 0, 0, TAU);
            g.stroke();
            g.restore();
        },
        onExpire: function (f) {
            if (!f.glassObstacle) return;
            var ix = obstacles.indexOf(f.glassObstacle);
            if (ix >= 0) obstacles.splice(ix, 1);
            arsenalImpact(f.x, f.y, 'glass', '#ca97e1', 42);
            addParticles(f.x, f.y, '#b9dcea', 6, 2.4);
            f.glassObstacle = null;
            sfx('glass');
        },
    });

runtime.defineProjectileModel('arsenalMarrow', { type: 'arsenalMarrow' });

runtime.defineProjectileModel('arsenalBell', { type: 'arsenalBell' });

/* arsenal-bell */
runtime.defineProjectileRenderer('arsenalBell', {
        draw: function (b, g) {
            g.rotate(-Math.atan2(b.vy, b.vx));
            g.shadowBlur = 0;
            g.fillStyle = 'rgba(33,22,20,.28)';
            g.beginPath();
            g.ellipse(0, 5, 15 * (1 - b.bellHeight / 380), 6, 0, 0, TAU);
            g.fill();
            g.strokeStyle = '#f4ddb0';
            g.globalAlpha = 0.33;
            g.lineWidth = 1.5;
            g.beginPath();
            g.ellipse(0, 1, 20, 11, 0, 0, TAU);
            g.stroke();
            g.globalAlpha = 1;
            g.translate(Math.sin(b.age * 0.15) * 2, -b.bellHeight);
            g.rotate(Math.sin(b.age * 0.12) * 0.08);
            arsenalBellArt(g, 17);
        },
    });

/* arsenal-marrow */
runtime.defineProjectileRenderer('arsenalMarrow', {
        draw: function (b, g) {
            g.rotate(b.age * 0.15);
            g.fillStyle = '#f5e9c8';
            g.fillRect(-3, -1, 6, 2);
            g.beginPath();
            g.arc(-3, -1, 1.6, 0, TAU);
            g.arc(3, 1, 1.6, 0, TAU);
            g.fill();
        },
    });
});

/* === src/content/weapons/summons-and-whips.js === */
/* content/weapons/summons-and-whips.js — data, mechanics, and static art belong to this content family. */
'use strict';

DKContentData.define("weapons", {
  "bladeStaff": {
    "category": "SUMMON",
    "color": "#bde7ff",
    "damage": 2.05,
    "expansion": "1.7.1",
    "grip": "bladeStaff",
    "handler": "expansionSummon",
    "icon": "†",
    "id": "bladeStaff",
    "inspiration": "Blade Staff",
    "mana": 7,
    "name": "BLADE STAFF",
    "pose": "SUMMON",
    "price": 78,
    "rarity": "rare",
    "rate": 560,
    "source": "https://terraria.wiki.gg/wiki/Blade_Staff",
    "summonKind": "blade",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Enchanted daggers slash from alternating flanks, then cross back with a silver afterimage. Rapid cuts excel at opening Briar Covenant blooms.",
          "th": "มีดเวทฟันสลับจากสองข้างแล้วไขว้กลับพร้อมเงาสีเงิน เหมาะกับการเปิดดอกหนามพันธสัญญา"
        },
        {
          "en": "Base damage: {damage}.",
          "th": "สร้างความเสียหายพื้นฐาน {damage}",
          "fields": {
            "damage": {
              "path": "damage",
              "format": "number",
              "tone": "damage"
            }
          }
        },
        {
          "en": "Costs {mana} mana per use.",
          "th": "ใช้มานา {mana} ต่อครั้ง",
          "fields": {
            "mana": {
              "path": "mana",
              "format": "number",
              "tone": "resource"
            }
          }
        },
        {
          "en": "Base attack interval: {interval} seconds.",
          "th": "โจมตีทุก {interval} วินาที",
          "fields": {
            "interval": {
              "path": "rate",
              "format": "secondsFromMs",
              "tone": "body"
            }
          }
        }
      ]
    }
  },
  "finchStaff": {
    "category": "SUMMON",
    "color": "#ffc999",
    "damage": 3.7,
    "expansion": "1.7.1",
    "grip": "finchStaff",
    "handler": "expansionSummon",
    "icon": "⌁",
    "id": "finchStaff",
    "inspiration": "Finch Staff",
    "mana": 5,
    "name": "FINCH STAFF",
    "pose": "SUMMON",
    "price": 32,
    "rarity": "common",
    "rate": 510,
    "source": "https://terraria.wiki.gg/wiki/Finch_Staff",
    "summonKind": "finch",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Finches tuck their wings, then swoop through moving foes and bank for the next pass. Aim while casting to command the flock; idle birds nest above you.",
          "th": "นกพับปีกพุ่งผ่านศัตรูแล้ววนกลับ เล็งขณะร่ายเพื่อสั่งฝูงนก เมื่อว่างจะเกาะเหนือคุณ"
        },
        {
          "en": "Base damage: {damage}.",
          "th": "สร้างความเสียหายพื้นฐาน {damage}",
          "fields": {
            "damage": {
              "path": "damage",
              "format": "number",
              "tone": "damage"
            }
          }
        },
        {
          "en": "Costs {mana} mana per use.",
          "th": "ใช้มานา {mana} ต่อครั้ง",
          "fields": {
            "mana": {
              "path": "mana",
              "format": "number",
              "tone": "resource"
            }
          }
        },
        {
          "en": "Base attack interval: {interval} seconds.",
          "th": "โจมตีทุก {interval} วินาที",
          "fields": {
            "interval": {
              "path": "rate",
              "format": "secondsFromMs",
              "tone": "body"
            }
          }
        }
      ]
    }
  },
  "firecracker": {
    "category": "WHIP",
    "color": "#ff9458",
    "damage": 5.8,
    "expansion": "1.7.1",
    "grip": "firecracker",
    "handler": "expansionWhip",
    "icon": "⌁",
    "id": "firecracker",
    "inspiration": "Firecracker",
    "mana": 0,
    "name": "FIRECRACKER",
    "pose": "WHIP",
    "price": 86,
    "rarity": "rare",
    "rate": 620,
    "reach": 235,
    "source": "https://terraria.wiki.gg/wiki/Firecracker",
    "tagDamage": 0,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A blazing whip brands one enemy per swing. Your next minion hit detonates the brand once, multiplying that hit and bursting nearby foes.",
          "th": "แส้ไฟทำเครื่องหมายศัตรูหนึ่งตัวต่อครั้ง ผู้ช่วยโจมตีครั้งถัดไปจะระเบิดเครื่องหมาย คูณดาเมจครั้งนั้นและระเบิดศัตรูใกล้เคียง"
        },
        {
          "en": "Base damage: {damage}.",
          "th": "สร้างความเสียหายพื้นฐาน {damage}",
          "fields": {
            "damage": {
              "path": "damage",
              "format": "number",
              "tone": "damage"
            }
          }
        },
        {
          "en": "Base attack interval: {interval} seconds.",
          "th": "โจมตีทุก {interval} วินาที",
          "fields": {
            "interval": {
              "path": "rate",
              "format": "secondsFromMs",
              "tone": "body"
            }
          }
        }
      ]
    }
  },
  "hornetStaff": {
    "category": "SUMMON",
    "color": "#dbea70",
    "damage": 2.9,
    "expansion": "1.7.1",
    "grip": "hornetStaff",
    "handler": "expansionSummon",
    "icon": "⋈",
    "id": "hornetStaff",
    "inspiration": "Hornet Staff",
    "mana": 6,
    "name": "HORNET STAFF",
    "pose": "SUMMON",
    "price": 52,
    "rarity": "uncommon",
    "rate": 530,
    "source": "https://terraria.wiki.gg/wiki/Hornet_Staff",
    "summonKind": "hornet",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Aggressive hornets strafe around foes and lead them with quick paired poison stingers. Companions keep fighting when you switch weapons.",
          "th": "แตนบินล้อมศัตรูและยิงเหล็กในพิษเป็นคู่ ผู้ช่วยต่อสู้ต่อแม้เปลี่ยนอาวุธ"
        },
        {
          "en": "Base damage: {damage}.",
          "th": "สร้างความเสียหายพื้นฐาน {damage}",
          "fields": {
            "damage": {
              "path": "damage",
              "format": "number",
              "tone": "damage"
            }
          }
        },
        {
          "en": "Costs {mana} mana per use.",
          "th": "ใช้มานา {mana} ต่อครั้ง",
          "fields": {
            "mana": {
              "path": "mana",
              "format": "number",
              "tone": "resource"
            }
          }
        },
        {
          "en": "Base attack interval: {interval} seconds.",
          "th": "โจมตีทุก {interval} วินาที",
          "fields": {
            "interval": {
              "path": "rate",
              "format": "secondsFromMs",
              "tone": "body"
            }
          }
        }
      ]
    }
  },
  "impStaff": {
    "category": "SUMMON",
    "color": "#ff996c",
    "damage": 6.2,
    "expansion": "1.7.1",
    "grip": "impStaff",
    "handler": "expansionSummon",
    "icon": "♜",
    "id": "impStaff",
    "inspiration": "Imp Staff",
    "mana": 7,
    "name": "IMP STAFF",
    "pose": "SUMMON",
    "price": 80,
    "rarity": "rare",
    "rate": 560,
    "source": "https://terraria.wiki.gg/wiki/Imp_Staff",
    "summonKind": "imp",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "An imp kindles a bright ember, then spits a fast piercing ignition through the pack. It leads moving targets and dives closer between casts.",
          "th": "อิมป์ชาร์จไฟแล้วพ่นลูกไฟเจาะกลุ่มศัตรู เล็งดักเป้าหมายเคลื่อนที่และบินเข้าใกล้ระหว่างร่าย"
        },
        {
          "en": "Base damage: {damage}.",
          "th": "สร้างความเสียหายพื้นฐาน {damage}",
          "fields": {
            "damage": {
              "path": "damage",
              "format": "number",
              "tone": "damage"
            }
          }
        },
        {
          "en": "Costs {mana} mana per use.",
          "th": "ใช้มานา {mana} ต่อครั้ง",
          "fields": {
            "mana": {
              "path": "mana",
              "format": "number",
              "tone": "resource"
            }
          }
        },
        {
          "en": "Base attack interval: {interval} seconds.",
          "th": "โจมตีทุก {interval} วินาที",
          "fields": {
            "interval": {
              "path": "rate",
              "format": "secondsFromMs",
              "tone": "body"
            }
          }
        }
      ]
    }
  },
  "slimeStaff": {
    "category": "SUMMON",
    "color": "#8bec90",
    "damage": 3.2,
    "expansion": "1.7.1",
    "grip": "slimeStaff",
    "handler": "expansionSummon",
    "icon": "◒",
    "id": "slimeStaff",
    "inspiration": "Slime Staff",
    "mana": 5,
    "name": "SLIME STAFF",
    "pose": "SUMMON",
    "price": 30,
    "rarity": "common",
    "rate": 510,
    "source": "https://terraria.wiki.gg/wiki/Slime_Staff",
    "summonKind": "slime",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Cheerful slimes spring into leading pounces and splashing landings. Cast again to fill your companion slots; recasts refresh their 25 second life.",
          "th": "สไลม์ร่าเริงกระโดดดักศัตรูและกระแทกพื้น ร่ายซ้ำเติมช่องผู้ช่วยและต่ออายุ 25 วินาที"
        },
        {
          "en": "Base damage: {damage}.",
          "th": "สร้างความเสียหายพื้นฐาน {damage}",
          "fields": {
            "damage": {
              "path": "damage",
              "format": "number",
              "tone": "damage"
            }
          }
        },
        {
          "en": "Costs {mana} mana per use.",
          "th": "ใช้มานา {mana} ต่อครั้ง",
          "fields": {
            "mana": {
              "path": "mana",
              "format": "number",
              "tone": "resource"
            }
          }
        },
        {
          "en": "Base attack interval: {interval} seconds.",
          "th": "โจมตีทุก {interval} วินาที",
          "fields": {
            "interval": {
              "path": "rate",
              "format": "secondsFromMs",
              "tone": "body"
            }
          }
        }
      ]
    }
  },
  "snapthorn": {
    "category": "WHIP",
    "color": "#c6e894",
    "damage": 5.2,
    "expansion": "1.7.1",
    "grip": "snapthorn",
    "handler": "expansionWhip",
    "icon": "❀",
    "id": "snapthorn",
    "inspiration": "Snapthorn",
    "mana": 0,
    "name": "BRIAR COVENANT",
    "pose": "WHIP",
    "price": 58,
    "rarity": "uncommon",
    "rate": 480,
    "reach": 225,
    "source": "https://terraria.wiki.gg/wiki/Snapthorn",
    "tagDamage": 2,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A thorn whip plants blooming sigils. Summon hits open them into small poison bursts around the marked foe. Hits also grant 12% whip speed for 3 seconds.",
          "th": "แส้หนามปลูกตราดอกไม้ ผู้ช่วยโจมตีเพื่อเปิดตราเป็นระเบิดพิษรอบเป้าหมาย โดนแล้วเพิ่มความเร็วแส้ 12% นาน 3 วินาที"
        },
        {
          "en": "Base damage: {damage}.",
          "th": "สร้างความเสียหายพื้นฐาน {damage}",
          "fields": {
            "damage": {
              "path": "damage",
              "format": "number",
              "tone": "damage"
            }
          }
        },
        {
          "en": "Base attack interval: {interval} seconds.",
          "th": "โจมตีทุก {interval} วินาที",
          "fields": {
            "interval": {
              "path": "rate",
              "format": "secondsFromMs",
              "tone": "body"
            }
          }
        }
      ]
    }
  },
  "stardustDragonStaff": {
    "category": "SUMMON",
    "color": "#d7c2ff",
    "damage": 5.4,
    "expansion": "1.7.1",
    "grip": "stardustDragonStaff",
    "handler": "expansionSummon",
    "icon": "☠",
    "id": "stardustDragonStaff",
    "inspiration": "Stardust Dragon Staff",
    "mana": 9,
    "name": "OSSUARY WYRM STAFF",
    "pose": "SUMMON",
    "price": 115,
    "rarity": "epic",
    "rate": 610,
    "source": "https://terraria.wiki.gg/wiki/Stardust_Dragon_Staff",
    "summonKind": "dragon",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "One ivory serpent with a violet soul. Recasts add vertebrae and strength; lunging figure-eight passes end in sharp turns that sweep its hooked tail.",
          "th": "อัญเชิญอสรพิษกระดูกสีงาช้างที่เรืองแสงสีม่วง ร่ายซ้ำเพื่อเพิ่มปล้องและพลัง อสรพิษจะพุ่งโจมตีเป็นรูปเลขแปด ก่อนหักเลี้ยวฟาดศัตรูด้วยหางตะขอ"
        },
        {
          "en": "Base damage: {damage}.",
          "th": "สร้างความเสียหายพื้นฐาน {damage}",
          "fields": {
            "damage": {
              "path": "damage",
              "format": "number",
              "tone": "damage"
            }
          }
        },
        {
          "en": "Costs {mana} mana per use.",
          "th": "ใช้มานา {mana} ต่อครั้ง",
          "fields": {
            "mana": {
              "path": "mana",
              "format": "number",
              "tone": "resource"
            }
          }
        },
        {
          "en": "Base attack interval: {interval} seconds.",
          "th": "โจมตีทุก {interval} วินาที",
          "fields": {
            "interval": {
              "path": "rate",
              "format": "secondsFromMs",
              "tone": "body"
            }
          }
        }
      ]
    }
  }
});

function summonCapacity(p) {
        return 4 + Math.min(1, Number(p && p.summonSlotBonus) || 0);
    }

function summonSlots(p) {
        return (p.minions || []).reduce(function (n, m) {
            return n + (m.slots || 1);
        }, 0);
    }

function summonCommand(p, a) {
        var best = null,
            score = Infinity;
        for (var i = 0; i < enemies.length; i++) {
            var e = enemies[i];
            if (e.dead || e.hidden) continue;
            var d = Math.hypot(e.x - p.x, e.y - p.y);
            if (d > 730) continue;
            var offset = Math.abs(angleDiff(Math.atan2(e.y - p.y, e.x - p.x), a));
            if (offset > 0.62) continue;
            var rank = d + offset * 330;
            if (rank < score) {
                score = rank;
                best = e;
            }
        }
        if (best) {
            p.summonCommandId = best.id;
            p.summonCommandTime = 210;
        }
        return best;
    }

function summonTarget(p, m) {
        var selected = null,
            nearest = null,
            nearestScore = Infinity;
        for (var i = 0; i < enemies.length; i++) {
            var e = enemies[i];
            if (e.dead || e.hidden) continue;
            var playerDist = Math.hypot(e.x - p.x, e.y - p.y);
            if (playerDist > 780) continue;
            var dx = e.x - m.x,
                dy = e.y - m.y,
                dist = Math.hypot(dx, dy),
                score = dist + (playerDist < 160 ? -95 : 0);
            if (dist < 650 && score < nearestScore) {
                nearestScore = score;
                nearest = e;
            }
            if (e.summonTagTime > 0) {
                if (!selected || e.id === p.summonCommandId) selected = e;
                if (e.id === p.summonCommandId) return e;
            }
        }
        if (selected) return selected;
        if (p.summonCommandTime > 0)
            for (var ci = 0; ci < enemies.length; ci++) {
                var commanded = enemies[ci];
                if (
                    commanded.id === p.summonCommandId &&
                    !commanded.dead &&
                    !commanded.hidden &&
                    Math.hypot(commanded.x - p.x, commanded.y - p.y) < 780
                )
                    return commanded;
            }
        return nearest;
    }

function dismissOldestSummon(p, exclude) {
        var index = -1,
            birth = Infinity;
        for (var i = 0; i < p.minions.length; i++) {
            var m = p.minions[i];
            if (m === exclude) continue;
            if (m.serial < birth) {
                index = i;
                birth = m.serial;
            }
        }
        if (index < 0) return false;
        var old = p.minions[index];
        if ((old.slots || 1) > 1) old.slots--;
        else p.minions.splice(index, 1);
        return true;
    }

function castExpansionSummon(caster, w, c) {
        var proto = caster && Object.getPrototypeOf(caster);
        var p = (c && c.floating && proto && proto.floatingSlots) ? proto : (caster || player),
            a = c.angle == null ? caster.angle : c.angle;
        if (!p.minions) p.minions = [];
        summonCommand(p, a);
        var same = p.minions.filter(function (m) {
                return m.weaponId === w.id;
            }),
            capacity = summonCapacity(p),
            slots = summonSlots(p);
        same.forEach(function (m) {
            m.life = 1500;
            m.level = w.level || 1;
        });
        var dragon = same[0],
            m;
        if (w.summonKind === 'dragon' && dragon) {
            if ((dragon.slots || 1) < capacity) {
                if (slots >= capacity) dismissOldestSummon(p, dragon);
                dragon.slots = Math.min(capacity, (dragon.slots || 1) + 1);
                dragon.life = 1500;
                dragon.cooldown = Math.min(dragon.cooldown, 10);
            }
            m = dragon;
        } else if (slots < capacity || !same.length) {
            if (slots >= capacity) dismissOldestSummon(p, null);
            m = {
                serial: ++summonSerial,
                weaponId: w.id,
                kind: w.summonKind,
                level: w.level || 1,
                slots: 1,
                life: 1500,
                x: p.x + Math.cos(a) * 44,
                y: p.y + Math.sin(a) * 44,
                angle: a,
                age: 0,
                cooldown: 2 + (summonSerial % 4),
                hitCd: {},
                phase: 0,
                trail: [],
                bones: [],
                attackState: 'approach',
            };
            p.minions.push(m);
        } else m = same[0];
        if (!(c && c.quiet)) {
            addRing(caster.x + Math.cos(a) * 37, caster.y + Math.sin(a) * 37, w.color, 46, 3);
            addParticles(m.x, m.y, w.color, 9, 2.3);
            pushEffect({ type: 'rune', x: m.x, y: m.y, color: w.color, spin: a });
        }
        return m;
    }

function tagForSummons(p, e, w, whip) {
        if (w.id === 'firecracker' && whip.branded) {
            applyStatus(e, 'burn');
            return;
        }
        runtime.status.apply(e, 'summonTag');
        e.summonTagKind = w.id;
        e.summonTagDamage = w.tagDamage || 0;
        p.summonCommandId = e.id;
        p.summonCommandTime = 240;
        if (w.id === 'snapthorn') {
            applyStatus(e, 'poison');
            p.jungleFury = 180;
            e.briarBloomPulse = 16;
            pushEffect({
                type: 'briarSeed',
                x: e.x,
                y: e.y,
                color: '#c5e99a',
                radius: e.radius + 8,
                life: 1,
            });
        } else if (!whip.branded) {
            e.firecrackerBrand = true;
            whip.branded = true;
            applyStatus(e, 'burn');
        }
    }

function minionDamage(p, m) {
        var w = WEAPON_DEFS[m.weaponId];
        return (
            w.damage *
            (1 + ((m.level || 1) - 1) * 0.18) *
            p.damageMultiplier() *
            (m.kind === 'dragon' ? 1 + ((m.slots || 1) - 1) * 0.35 : 1)
        );
    }

function minionContact(p, m, e, cooldown, knockback) {
        if (!e || e.dead || (m.hitCd[e.id] || 0) > 0) return false;
        m.hitCd[e.id] = cooldown;
        m.attackCount = (m.attackCount || 0) + 1;
        m.lastAttackAge = m.age;
        damageEnemy(e, minionDamage(p, m), {
            direct: true,
            silent: m.kind === 'dragon' || m.kind === 'blade',
            knockback: knockback || 0,
            angle: Math.atan2(e.y - p.y, e.x - p.x),
            sourceId: m.weaponId,
        });
        if (m.kind === 'blade' || m.kind === 'finch')
            pushEffect({
                type: 'minionCut',
                x: e.x,
                y: e.y,
                angle: m.angle,
                color: WEAPON_DEFS[m.weaponId].color,
                life: 1,
            });
        addParticles(e.x, e.y, WEAPON_DEFS[m.weaponId].color, m.kind === 'dragon' ? 2 : 3, 2);
        return true;
    }

function minionMove(m, tx, ty, speed, step) {
        var d = Math.hypot(tx - m.x, ty - m.y);
        if (d < 0.01) return;
        m.angle = Math.atan2(ty - m.y, tx - m.x);
        var move = Math.min(d, speed * step);
        m.x += Math.cos(m.angle) * move;
        m.y += Math.sin(m.angle) * move;
    }

function minionLead(m, e, frames) {
        return { x: e.x + (m.targetVx || 0) * frames, y: e.y + (m.targetVy || 0) * frames };
    }

function fireMinionProjectile(p, m, target, followup) {
        if (!target || target.dead || target.hidden) return;
        var imp = m.kind === 'imp',
            tuning = SUMMON_TUNING[m.kind],
            lead = minionLead(
                m,
                target,
                Math.min(20, Math.hypot(target.x - m.x, target.y - m.y) / tuning.projectileSpeed),
            ),
            a = Math.atan2(lead.y - m.y, lead.x - m.x) + (imp ? 0 : followup ? 0.035 : -0.035);
        m.attackAim = a;
        m.angle = a;
        m.fireAnim = 12;
        m.attackCount = (m.attackCount || 0) + 1;
        m.lastAttackAge = m.age;
        bullets.push(
            new Bullet({
                x: m.x + Math.cos(a) * 12,
                y: m.y + Math.sin(a) * 12,
                angle: a,
                speed: tuning.projectileSpeed,
                damage: minionDamage(p, m) * (imp ? 1 : followup ? 0.42 : 0.72),
                friendly: true,
                color: imp ? '#ffae69' : '#deed78',
                radius: imp ? 7 : 4,
                life: 100,
                pierce: imp ? 4 : 0,
                status: imp ? 'burn' : 'poison',
                sourceId: m.weaponId,
                type: imp ? 'summonImpFire' : 'summonStinger',
                homing: imp ? 0.022 : 0.04,
            }),
        );
        addParticles(m.x, m.y, imp ? '#ffcf85' : '#edf78c', imp ? 6 : 2, imp ? 2.3 : 1.6);
    }

function wyrmBoneCount(m) {
        return 9 + ((m.slots || 1) - 1) * 4;
    }

function updateWyrmBones(m) {
        if (!m.bones) m.bones = [];
        var count = wyrmBoneCount(m),
            spacing = SUMMON_TUNING.dragon.boneSpacing;
        while (m.bones.length < count) {
            var tail = m.bones[m.bones.length - 1] || m;
            m.bones.push({
                x: tail.x - Math.cos(m.angle) * spacing,
                y: tail.y - Math.sin(m.angle) * spacing,
            });
        }
        if (m.bones.length > count) m.bones.length = count;
        var prev = m;
        for (var i = 0; i < m.bones.length; i++) {
            var bone = m.bones[i],
                dx = prev.x - bone.x,
                dy = prev.y - bone.y,
                d = Math.hypot(dx, dy);
            if (d > spacing) {
                var pull = (d - spacing) / d;
                bone.x += dx * pull;
                bone.y += dy * pull;
            }
            prev = bone;
        }
    }

function sweepWyrmTail(p, m, turn) {
        if (!m.bones || m.bones.length < 6) return;
        var pivot = m.bones[Math.max(0, m.bones.length - 7)],
            end = m.bones[m.bones.length - 1],
            a = Math.atan2(end.y - pivot.y, end.x - pivot.x) + Math.sign(turn || 1) * 0.35,
            radius = 76;
        m.tailSweepCooldown = SUMMON_TUNING.dragon.tailSweepFrames;
        m.tailSweepTime = 12;
        m.tailSweepCount = (m.tailSweepCount || 0) + 1;
        m.tailSweepSide = Math.sign(turn || 1);
        for (var ei = 0; ei < enemies.length; ei++) {
            var e = enemies[ei];
            if (e.dead || e.hidden) continue;
            var d = Math.hypot(e.x - pivot.x, e.y - pivot.y),
                off = Math.abs(angleDiff(Math.atan2(e.y - pivot.y, e.x - pivot.x), a));
            if (d < e.radius + radius && off < 1.15) {
                damageEnemy(e, minionDamage(p, m) * 0.5, {
                    direct: true,
                    silent: true,
                    sourceId: m.weaponId,
                    knockback: 0.7,
                    angle: a,
                });
                m.tailSweepHits = (m.tailSweepHits || 0) + 1;
            }
        }
        pushEffect({
            type: 'ossuarySweep',
            x: pivot.x,
            y: pivot.y,
            angle: a,
            color: '#d8c4f4',
            radius: radius,
            life: 1,
        });
        addParticles(end.x, end.y, '#e5d4bf', 5, 2.3);
        sfx('bone');
    }

function updateExpansionMinions(p, step) {
        if (!p.minions) return;
        p.summonCommandTime = Math.max(0, (p.summonCommandTime || 0) - step);
        p.jungleFury = Math.max(0, (p.jungleFury || 0) - step);
        for (var i = p.minions.length - 1; i >= 0; i--) {
            var m = p.minions[i];
            m.life -= step;
            m.age += step;
            m.cooldown = Math.max(0, m.cooldown - step);
            Object.keys(m.hitCd).forEach(function (id) {
                m.hitCd[id] -= step;
                if (m.hitCd[id] <= 0) delete m.hitCd[id];
            });
            if (m.life <= 0) {
                addParticles(m.x, m.y, WEAPON_DEFS[m.weaponId].color, 6, 1.5);
                p.minions.splice(i, 1);
                continue;
            }
            if (Math.hypot(m.x - p.x, m.y - p.y) > 850) {
                m.x = p.x;
                m.y = p.y - 35;
                m.trail.length = 0;
                if (m.bones) m.bones.length = 0;
                addRing(m.x, m.y, WEAPON_DEFS[m.weaponId].color, 32, 2);
            }
            var target = summonTarget(p, m),
                tuning = SUMMON_TUNING[m.kind],
                slot = i,
                idleAngle = m.age * 0.014 + (slot * TAU) / Math.max(1, p.minions.length),
                tx = p.x + Math.cos(idleAngle) * 65,
                ty = p.y + Math.sin(idleAngle) * 45 - 15;
            if (target) {
                if (m.targetId !== target.id) {
                    m.targetVx = 0;
                    m.targetVy = 0;
                    m.targetPrevX = target.x;
                    m.targetPrevY = target.y;
                    m.cooldown = Math.min(m.cooldown, 5);
                    m.swoopHit = false;
                    m.wyrmClock = 0;
                    m.wyrmPassAngle = Math.atan2(target.y - m.y, target.x - m.x);
                } else {
                    m.targetVx =
                        (m.targetVx || 0) * 0.55 +
                        clamp((target.x - m.targetPrevX) / Math.max(0.01, step), -4.5, 4.5) * 0.45;
                    m.targetVy =
                        (m.targetVy || 0) * 0.55 +
                        clamp((target.y - m.targetPrevY) / Math.max(0.01, step), -4.5, 4.5) * 0.45;
                }
                m.targetPrevX = target.x;
                m.targetPrevY = target.y;
            }
            m.targetId = target ? target.id : 0;
            if (m.kind === 'slime') {
                var hopAge = (m.age + m.serial * 5) % tuning.hopFrames;
                m.hop = hopAge / tuning.hopFrames;
                m.lift = Math.sin(m.hop * Math.PI) * 25;
                m.attackState = m.hop < 0.14 ? 'squash' : 'pounce';
                if (target) {
                    var landing = minionLead(m, target, 6);
                    tx = landing.x;
                    ty = landing.y;
                }
                if (m.hop > 0.12 && m.hop < 0.91)
                    minionMove(m, tx, ty, target ? tuning.approachSpeed : 5, step);
                if (target && Math.hypot(m.x - target.x, m.y - target.y) < target.radius + 15)
                    minionContact(p, m, target, tuning.attackFrames, 1.05);
                if (hopAge < step) {
                    addParticles(m.x, m.y, '#8bec90', 3, 1.3);
                    if (target) addRing(m.x, m.y, '#95da88', 21, 1.2);
                }
            } else if (m.kind === 'finch') {
                if (!target) {
                    minionMove(m, p.x + (slot - 1.5) * 11, p.y - 31 - Math.abs(slot - 1.5) * 3, 7.5, step);
                    m.swoop = 0;
                    m.perched = Math.hypot(m.x - p.x, m.y - (p.y - 35)) < 35;
                } else {
                    m.perched = false;
                    if (m.cooldown <= 0) {
                        m.swoop = 26;
                        m.cooldown = tuning.attackFrames;
                        m.swoopWindup = tuning.windupFrames;
                        m.swoopHit = false;
                    }
                    if (m.swoop > 0) {
                        m.swoop -= step;
                        if (m.swoopWindup > 0) {
                            m.swoopWindup -= step;
                            m.attackState = 'tuck';
                            m.angle = Math.atan2(target.y - m.y, target.x - m.x);
                        } else {
                            m.attackState = 'swoop';
                            if (!m.swoopHit) {
                                var intercept = minionLead(
                                        m,
                                        target,
                                        Math.min(
                                            7,
                                            Math.hypot(target.x - m.x, target.y - m.y) / tuning.approachSpeed,
                                        ),
                                    ),
                                    direction = Math.atan2(intercept.y - m.y, intercept.x - m.x);
                                m.swoopX = intercept.x + Math.cos(direction) * 55;
                                m.swoopY = intercept.y + Math.sin(direction) * 55;
                            }
                            minionMove(m, m.swoopX, m.swoopY, tuning.approachSpeed, step);
                            if (
                                Math.hypot(m.x - target.x, m.y - target.y) < target.radius + 14 &&
                                minionContact(p, m, target, 30, 0.85)
                            )
                                m.swoopHit = true;
                        }
                    } else {
                        m.attackState = 'bank';
                        minionMove(
                            m,
                            target.x + Math.cos(idleAngle) * 73,
                            target.y - 47 + Math.sin(idleAngle) * 25,
                            7.2,
                            step,
                        );
                    }
                }
            } else if (m.kind === 'hornet' || m.kind === 'imp') {
                var imp = m.kind === 'imp';
                if (target) {
                    var side = slot % 2 ? -1 : 1,
                        flank = imp ? 98 : 86;
                    tx = target.x + side * flank + Math.sin(m.age * 0.08 + m.serial) * 16;
                    ty = target.y - 59 - (slot % 3) * 12 + Math.sin(m.age * 0.07 + slot) * 18;
                }
                minionMove(m, tx, ty, tuning.approachSpeed, step);
                m.attackState = 'strafe';
                if (target && m.stingerFollowup > 0) {
                    m.stingerFollowup -= step;
                    if (m.stingerFollowup <= 0) {
                        fireMinionProjectile(p, m, target, true);
                        m.attackState = 'volley';
                    }
                }
                if (target && m.impWindup > 0) {
                    m.impWindup -= step;
                    m.attackState = 'kindle';
                    m.attackAim = Math.atan2(target.y - m.y, target.x - m.x);
                    if (m.impWindup <= 0) {
                        fireMinionProjectile(p, m, target, false);
                        m.attackState = 'ignition';
                    }
                }
                if (target && m.cooldown <= 0) {
                    m.cooldown = tuning.attackFrames;
                    m.volleyCount = (m.volleyCount || 0) + 1;
                    if (imp) {
                        m.impWindup = tuning.windupFrames;
                        m.fireAnim = 20;
                        m.attackState = 'kindle';
                        addParticles(m.x, m.y, '#ffd38c', 3, 0.9);
                    } else {
                        fireMinionProjectile(p, m, target, false);
                        m.stingerFollowup = tuning.followupFrames;
                        m.attackState = 'volley';
                    }
                }
                m.fireAnim = Math.max(0, (m.fireAnim || 0) - step);
            } else if (m.kind === 'blade') {
                if (target) {
                    m.diveSide = m.diveSide || (slot % 2 ? -1 : 1);
                    var flankLead = minionLead(m, target, 3);
                    tx = flankLead.x + m.diveSide * (target.radius + 40);
                    ty = flankLead.y + Math.sin(m.age * 0.15 + m.serial) * 11;
                    var reachedFlank =
                        m.flankCombos > 0 &&
                        m.cooldown <= tuning.flankFrames - 6 &&
                        Math.hypot(m.x - tx, m.y - ty) < 18;
                    if (m.cooldown <= 0 || reachedFlank) {
                        m.cooldown = tuning.flankFrames;
                        m.diveSide *= -1;
                        m.flankCombos = (m.flankCombos || 0) + 1;
                        tx = flankLead.x + m.diveSide * (target.radius + 40);
                    }
                    minionMove(
                        m,
                        tx,
                        ty,
                        tuning.approachSpeed + (Math.hypot(target.x - m.x, target.y - m.y) > 130 ? 3 : 0),
                        step,
                    );
                    m.attackState = m.diveSide > 0 ? 'rightCut' : 'leftCut';
                    if (Math.hypot(m.x - target.x, m.y - target.y) < target.radius + 17)
                        minionContact(p, m, target, tuning.attackFrames, 0);
                } else {
                    tx = p.x + Math.cos(idleAngle) * 48;
                    ty = p.y - 45 + Math.sin(idleAngle) * 13;
                    minionMove(m, tx, ty, 8, step);
                    m.angle = idleAngle + Math.PI * 0.5;
                }
            } else if (m.kind === 'dragon') {
                m.tailSweepCooldown = Math.max(0, (m.tailSweepCooldown || 0) - step);
                m.tailSweepTime = Math.max(0, (m.tailSweepTime || 0) - step);
                var priorAngle = m.angle,
                    turnEvent = false;
                if (target) {
                    var before = (m.wyrmClock || 0) % 56;
                    m.wyrmClock = (m.wyrmClock || 0) + step;
                    var phase = m.wyrmClock % 56,
                        side = m.serial % 2 ? 1 : -1,
                        pass = m.wyrmPassAngle || 0,
                        lead = minionLead(m, target, 4);
                    turnEvent = (before < 28 && phase >= 28) || phase < before;
                    if (phase < 20) {
                        var out = 30 + phase * 2.2;
                        tx = lead.x + Math.cos(pass) * out;
                        ty = lead.y + Math.sin(pass) * out;
                    } else if (phase < 28) {
                        var curl = pass + ((side * (phase - 20)) / 8) * 0.9;
                        tx = lead.x + Math.cos(curl) * 74;
                        ty = lead.y + Math.sin(curl) * 74;
                    } else {
                        var back = 30 + (phase - 28) * 2.2;
                        tx = lead.x - Math.cos(pass) * back;
                        ty = lead.y - Math.sin(pass) * back;
                    }
                    minionMove(
                        m,
                        tx,
                        ty,
                        Math.hypot(m.x - target.x, m.y - target.y) > 140 ? tuning.approachSpeed : 13.2,
                        step,
                    );
                    m.attackState = phase < 28 ? 'lunge' : 'reverse';
                } else {
                    minionMove(m, tx, ty, 9.2, step);
                    m.attackState = 'guard';
                }
                updateWyrmBones(m);
                var turn = angleDiff(m.angle, priorAngle);
                if (target && m.tailSweepCooldown <= 0 && (turnEvent || Math.abs(turn) > 0.6))
                    sweepWyrmTail(p, m, turn || 1);
                for (var si = -1; si < m.bones.length; si++) {
                    var segment = si < 0 ? m : m.bones[si];
                    for (var ei = 0; ei < enemies.length; ei++) {
                        var foe = enemies[ei];
                        if (
                            !foe.dead &&
                            !foe.hidden &&
                            Math.hypot(foe.x - segment.x, foe.y - segment.y) < foe.radius + (si < 0 ? 14 : 10)
                        )
                            minionContact(p, m, foe, tuning.attackFrames, 0);
                    }
                }
                if (m.age % 7 < step) addParticles(m.x, m.y, '#c4a2e5', 1, 1.1);
            }
            if (m.kind === 'blade' || m.kind === 'finch') {
                m.trail.unshift({ x: m.x, y: m.y });
                if (m.trail.length > 7) m.trail.pop();
            }
        }
    }

function whipPoints(p, whip, age) {
        var progress = clamp(age / whip.duration, 0, 1),
            extension = Math.sin(Math.PI * progress),
            sweep = (progress - 0.5) * 1.34 * whip.side,
            points = [],
            a = whip.angle + sweep,
            reach = whip.reach * extension,
            ox = p.x + (whip.originOffsetX || 0),
            oy = p.y + (whip.originOffsetY || 0);
        for (var i = 0; i <= 15; i++) {
            var t = i / 15,
                curve = Math.sin(t * Math.PI) * whip.side * reach * 0.22 * Math.cos(progress * Math.PI),
                tipCurl = Math.sin(t * Math.PI * 1.7) * reach * 0.075 * (1 - extension),
                x = (whip.floating ? 12 : 37) + extension * 6 + t * reach,
                y = -2 - extension * 3 + curve + tipCurl;
            points.push({
                x: ox + Math.cos(a) * x - Math.sin(a) * y,
                y: oy + Math.sin(a) * x + Math.cos(a) * y,
            });
        }
        return points;
    }

function pointSegmentDistance(x, y, a, b) {
        var dx = b.x - a.x,
            dy = b.y - a.y,
            ratio = clamp(((x - a.x) * dx + (y - a.y) * dy) / (dx * dx + dy * dy || 1), 0, 1);
        return Math.hypot(x - a.x - dx * ratio, y - a.y - dy * ratio);
    }

function castExpansionWhip(caster, w, c) {
        var proto = caster && Object.getPrototypeOf(caster);
        var owner = (c && c.floating && proto && proto.floatingSlots) ? proto : (caster || player);
        if (!owner.whips) owner.whips = [];
        var whip = {
            weaponId: w.id,
            angle: c.angle == null ? caster.angle : c.angle,
            side: owner.attackSide || 1,
            age: 0,
            duration: 23,
            reach: w.reach || 215,
            damage: w.damage * weaponLevelScale(w) * owner.damageMultiplier() * (c.power || 1),
            hitIds: {},
            hitCount: 0,
            branded: false,
            floating: !!(c && c.floating),
            originOffsetX: c && c.floating && caster ? caster.x - owner.x : 0,
            originOffsetY: c && c.floating && caster ? caster.y - owner.y : 0,
        };
        owner.whips.push(whip);
        return whip;
    }

function updateExpansionWhips(p, step) {
        if (!p.whips) return;
        for (var i = p.whips.length - 1; i >= 0; i--) {
            var whip = p.whips[i];
            whip.age += step;
            if (whip.age >= whip.duration) {
                p.whips.splice(i, 1);
                continue;
            }
            var progress = whip.age / whip.duration;
            whip.points = whipPoints(p, whip, whip.age);
            if (progress < 0.18 || progress > 0.87) continue;
            var w = WEAPON_DEFS[whip.weaponId],
                points = whip.points;
            for (var ei = 0; ei < enemies.length; ei++) {
                var e = enemies[ei];
                if (e.dead || e.hidden || whip.hitIds[e.id]) continue;
                var hit = false;
                for (var k = 1; k < points.length; k++)
                    if (pointSegmentDistance(e.x, e.y, points[k - 1], points[k]) < e.radius + 7) {
                        hit = true;
                        break;
                    }
                if (!hit) continue;
                whip.hitIds[e.id] = true;
                tagForSummons(p, e, w, whip);
                damageEnemy(e, whip.damage * Math.pow(0.8, whip.hitCount), {
                    direct: true,
                    knockback: 2.5,
                    angle: whip.angle,
                    sourceId: w.id,
                    status: w.id === 'snapthorn' ? 'poison' : 'burn',
                });
                whip.hitCount++;
                addRing(e.x, e.y, w.color, 30, 2);
                addParticles(e.x, e.y, w.color, 6, 2.3);
            }
            if (!whip.cracked && progress >= 0.48) {
                whip.cracked = true;
                var tip = points[15];
                addParticles(tip.x, tip.y, w.id === 'snapthorn' ? '#deffb5' : '#fff1ae', 7, 2.4);
                addRing(tip.x, tip.y, w.color, 24, 2);
                sfx('hit');
            }
        }
    }

DKBoot.add(77, "summons", function () {
(SUMMON_REFERENCES = {
        slimeStaff: 'Slime_Staff',
        finchStaff: 'Finch_Staff',
        hornetStaff: 'Hornet_Staff',
        bladeStaff: 'Blade_Staff',
        impStaff: 'Imp_Staff',
        stardustDragonStaff: 'Stardust_Dragon_Staff',
        snapthorn: 'Snapthorn',
        firecracker: 'Firecracker',
    });

(SUMMON_DEFS = {
        slimeStaff: {
            name: 'SLIME STAFF',
            icon: '◒',
            category: 'SUMMON',
            rarity: 'common',
            damage: 3.2,
            rate: 510,
            mana: 5,
            color: '#8bec90',
            price: 30,
            summonKind: 'slime',
            desc: 'Cheerful slimes spring into leading pounces and splashing landings. Cast again to fill your companion slots; recasts refresh their 25 second life.',
        },
        finchStaff: {
            name: 'FINCH STAFF',
            icon: '⌁',
            category: 'SUMMON',
            rarity: 'common',
            damage: 3.7,
            rate: 510,
            mana: 5,
            color: '#ffc999',
            price: 32,
            summonKind: 'finch',
            desc: 'Finches tuck their wings, then swoop through moving foes and bank for the next pass. Aim while casting to command the flock; idle birds nest above you.',
        },
        hornetStaff: {
            name: 'HORNET STAFF',
            icon: '⋈',
            category: 'SUMMON',
            rarity: 'uncommon',
            damage: 2.9,
            rate: 530,
            mana: 6,
            color: '#dbea70',
            price: 52,
            summonKind: 'hornet',
            desc: 'Aggressive hornets strafe around foes and lead them with quick paired poison stingers. Companions keep fighting when you switch weapons.',
        },
        bladeStaff: {
            name: 'BLADE STAFF',
            icon: '†',
            category: 'SUMMON',
            rarity: 'rare',
            damage: 2.05,
            rate: 560,
            mana: 7,
            color: '#bde7ff',
            price: 78,
            summonKind: 'blade',
            desc: 'Enchanted daggers slash from alternating flanks, then cross back with a silver afterimage. Rapid cuts excel at opening Briar Covenant blooms.',
        },
        impStaff: {
            name: 'IMP STAFF',
            icon: '♜',
            category: 'SUMMON',
            rarity: 'rare',
            damage: 6.2,
            rate: 560,
            mana: 7,
            color: '#ff996c',
            price: 80,
            summonKind: 'imp',
            desc: 'An imp kindles a bright ember, then spits a fast piercing ignition through the pack. It leads moving targets and dives closer between casts.',
        },
        stardustDragonStaff: {
            name: 'OSSUARY WYRM STAFF',
            icon: '☠',
            category: 'SUMMON',
            rarity: 'epic',
            damage: 5.4,
            rate: 610,
            mana: 9,
            color: '#d7c2ff',
            price: 115,
            summonKind: 'dragon',
            desc: 'One ivory serpent with a violet soul. Recasts add vertebrae and strength; lunging figure-eight passes end in sharp turns that sweep its hooked tail.',
        },
        snapthorn: {
            name: 'BRIAR COVENANT',
            icon: '❀',
            category: 'WHIP',
            rarity: 'uncommon',
            damage: 5.2,
            rate: 480,
            mana: 0,
            color: '#c6e894',
            price: 58,
            reach: 225,
            tagDamage: 2,
            desc: 'A thorn whip plants blooming sigils. Summon hits open them into small poison bursts around the marked foe. Hits also grant 12% whip speed for 3 seconds.',
        },
        firecracker: {
            name: 'FIRECRACKER',
            icon: '⌁',
            category: 'WHIP',
            rarity: 'rare',
            damage: 5.8,
            rate: 620,
            mana: 0,
            color: '#ff9458',
            price: 86,
            reach: 235,
            tagDamage: 0,
            desc: 'A blazing whip brands one enemy per swing. Your next minion hit detonates the brand once, multiplying that hit and bursting nearby foes.',
        },
    });

Object.keys(SUMMON_DEFS).forEach(function (id) {
        var def = SUMMON_DEFS[id];
        def.expansion = '1.7.1';
        def.source = 'https://terraria.wiki.gg/wiki/' + SUMMON_REFERENCES[id];
        def.inspiration = SUMMON_REFERENCES[id].replace(/_/g, ' ');
        def.handler = def.category === 'WHIP' ? 'expansionWhip' : 'expansionSummon';
        def.grip = id;
        def.pose = def.category;
        runtime.defineWeapon(id, def);
    });

(SUMMON_TUNING = {
        slime: { attackFrames: 28, approachSpeed: 6.3, hopFrames: 31 },
        finch: { attackFrames: 34, approachSpeed: 12.8, windupFrames: 3 },
        hornet: { attackFrames: 40, approachSpeed: 7.4, projectileSpeed: 12.8, followupFrames: 5 },
        blade: { attackFrames: 12, approachSpeed: 15.4, flankFrames: 20 },
        imp: { attackFrames: 58, approachSpeed: 6.7, projectileSpeed: 10.3, windupFrames: 8 },
        dragon: { attackFrames: 21, approachSpeed: 17.4, boneSpacing: 12.5, tailSweepFrames: 42 },
    });

(summonSerial = 0);

/* expansion-summon */
runtime.defineWeaponHandler('expansionSummon', { attack: castExpansionSummon });
});

DKBoot.add(80, "expansion-whip", function () {
runtime.defineWeaponHandler('expansionWhip', { attack: castExpansionWhip });

/* summon-projectile-defaults */
runtime.defineProjectileModel('summonStinger', { type: 'summonStinger' });

runtime.defineProjectileModel('summonImpFire', { type: 'summonImpFire' });

/* summon-stinger */
runtime.defineProjectileRenderer('summonStinger', {
        draw: function (b, g) {
            g.fillStyle = '#adba46';
            g.strokeStyle = '#f2ffa2';
            g.lineWidth = 1.5;
            g.beginPath();
            g.moveTo(10, 0);
            g.lineTo(-7, -3);
            g.lineTo(-3, 0);
            g.lineTo(-7, 3);
            g.closePath();
            g.fill();
            g.stroke();
        },
    });

/* summon-imp-fire */
runtime.defineProjectileRenderer('summonImpFire', {
        draw: function (b, g) {
            g.fillStyle = '#f07443';
            g.beginPath();
            g.moveTo(10, 0);
            g.bezierCurveTo(6, -9, -7, -8, -14, -2);
            g.lineTo(-24, 0);
            g.lineTo(-14, 4);
            g.bezierCurveTo(-7, 9, 6, 9, 10, 0);
            g.fill();
            g.fillStyle = '#ffe998';
            g.beginPath();
            g.ellipse(0, 0, 7, 4, 0, 0, TAU);
            g.fill();
            g.fillStyle = '#fffbd1';
            g.beginPath();
            g.arc(3, 0, 2.4, 0, TAU);
            g.fill();
        },
    });

/* summon-held-art */
Object.keys(SUMMON_DEFS).forEach(function (id) {
        if (typeof runtime.defineWeaponGrip === 'function')
            runtime.defineWeaponGrip(id, {
                hands:
                    SUMMON_DEFS[id].category === 'WHIP'
                        ? [{ x: 18, y: 3, radius: 4 }]
                        : [
                              { x: 18, y: 3, radius: 4 },
                              { x: 27, y: -1, radius: 3.5, layer: 'back' },
                          ],
            });
        if (typeof runtime.defineHeldWeaponRenderer === 'function')
            runtime.defineHeldWeaponRenderer(id, {
                bounds:
                    SUMMON_DEFS[id].category === 'WHIP'
                        ? { minX: 12, maxX: 68, minY: -37, maxY: 8 }
                        : { minX: 12, maxX: id === 'impStaff' ? 70 : 69, minY: -25, maxY: 22 },
                draw: function (w, g, state) {
                    var whip = w.category === 'WHIP';
                    g.lineCap = 'round';
                    g.lineJoin = 'round';
                    g.lineWidth = 4;
                    g.strokeStyle = whip ? '#675144' : '#605789';
                    g.beginPath();
                    g.moveTo(15, 3);
                    g.lineTo(whip ? 37 : 48, whip ? -2 : 0);
                    g.stroke();
                    g.strokeStyle = w.color;
                    g.lineWidth = 2;
                    g.beginPath();
                    g.moveTo(15, 3);
                    g.lineTo(whip ? 37 : 48, whip ? -2 : 0);
                    g.stroke();
                    if (whip) {
                        if (!state || !state.active || (state.displayOnly && !state.player)) {
                            g.strokeStyle = w.color;
                            g.lineWidth = 2.5;
                            g.beginPath();
                            g.moveTo(35, -2);
                            g.bezierCurveTo(52, -17, 25, -20, 44, -30);
                            g.bezierCurveTo(61, -38, 47, -14, 63, -12);
                            g.stroke();
                            if (id === 'snapthorn') {
                                g.fillStyle = '#b3d586';
                                g.beginPath();
                                g.moveTo(42, -23);
                                g.lineTo(36, -33);
                                g.lineTo(47, -28);
                                g.closePath();
                                g.fill();
                                g.fillStyle = '#f0cedb';
                                for (var flower = 0; flower < 5; flower++) {
                                    var fa = (flower * TAU) / 5;
                                    g.beginPath();
                                    g.ellipse(
                                        61 + Math.cos(fa) * 3.7,
                                        -12 + Math.sin(fa) * 3.7,
                                        3,
                                        2,
                                        fa,
                                        0,
                                        TAU,
                                    );
                                    g.fill();
                                }
                                g.fillStyle = '#fff5da';
                                g.beginPath();
                                g.arc(61, -12, 2, 0, TAU);
                                g.fill();
                            } else {
                                g.fillStyle = '#ffd895';
                                g.beginPath();
                                g.arc(62, -12, 3, 0, TAU);
                                g.fill();
                            }
                        }
                    } else {
                        g.save();
                        g.translate(49, 0);
                        g.rotate(0.4);
                        drawMinion(
                            {
                                kind: w.summonKind,
                                age: (state && state.tick) || 0,
                                angle: 0,
                                hop: 0.5,
                                perched: true,
                            },
                            g,
                            w.summonKind === 'dragon' ? 0.62 : 0.58,
                        );
                        g.restore();
                        g.strokeStyle = w.color;
                        g.lineWidth = 1.5;
                        g.beginPath();
                        g.arc(49, 0, 15, -1.5, 1.5);
                        g.stroke();
                    }
                },
            });
    });

if (typeof runtime.defineHandPose === 'function') {
    }
});

DKBoot.add(82, "summon-api", function () {
runtime.summonExpansion = { version: 'Reforged', balance: {} };

Object.keys(SUMMON_DEFS).forEach(function (id) {
        var def = SUMMON_DEFS[id];
        if (def.summonKind)
            runtime.summonExpansion.balance[id] = Object.assign(
                { damage: def.damage, castRate: def.rate },
                SUMMON_TUNING[def.summonKind],
            );
    });

runtime.summonState = function (p) {
        p = p || player;
        return {
            capacity: summonCapacity(p),
            slots: p ? summonSlots(p) : 0,
            count: p && p.minions ? p.minions.length : 0,
            commandId: (p && p.summonCommandId) || 0,
            minions: p
                ? (p.minions || []).map(function (m) {
                      return {
                          id: m.weaponId,
                          kind: m.kind,
                          slots: m.slots,
                          life: m.life,
                          targetId: m.targetId || 0,
                          attackState: m.attackState,
                          attacks: m.attackCount || 0,
                          tailSweeps: m.tailSweepCount || 0,
                          tailSweepHits: m.tailSweepHits || 0,
                          vertebrae: m.bones ? m.bones.length : 0,
                      };
                  })
                : [],
        };
    };
});
