/* content/weapons/core-arsenal-defs.js — Core weapon & ammunition data definitions. */
'use strict';

var stormCasting = null;

DKContentData.define("weapons", {
  "astralChoir": {
    "category": "MAGIC",
    "color": "#ff416c",
    "count": 12,
    "damage": 18,
    "handler": "choir",
    "icon": "✦",
    "id": "astralChoir",
    "mana": 18,
    "name": "ASTRAL CHOIR: TWELFTH HYMN",
    "price": 172,
    "rarity": "mythical",
    "rate": 420,
    "speed": 13.5,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "{mana} mana releases twelve piercing hunter-notes. Every third cast performs a bullet-converting room-wide superchord.",
          "th": "ใช้ {mana} มานา ปล่อยตัวโน้ตเวท 12 ตัวที่ติดตามและเจาะทะลุศัตรู ทุกการร่ายครั้งที่ 3 จะบรรเลงคอร์ดเวททั่วห้อง เปลี่ยนกระสุนศัตรูให้เป็นพลังฝ่ายเรา",
          "fields": {
            "mana": {
              "path": "mana",
              "format": "number",
              "tone": "resource"
            }
          }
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
  "auroraHarpoon": {
    "category": "GUN",
    "color": "#7efff5",
    "damage": 15,
    "handler": "harpoon",
    "icon": "↠",
    "id": "auroraHarpoon",
    "name": "AURORA HARPOON",
    "price": 120,
    "rarity": "epic",
    "rate": 900,
    "speed": 16,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Its crystal barb latches to a survivor and leaves a damaging aurora tether for three seconds.",
          "th": "ฉมวกผลึกจะปักติดกับศัตรูที่ยังมีชีวิต เกิดสายแสงออโรราสร้างความเสียหายต่อเนื่อง 3 วินาที"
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
  "blender": {
    "category": "GUN",
    "color": "#8df1d6",
    "damage": 12,
    "handler": "blender",
    "icon": "✳",
    "id": "blender",
    "name": "POCKET BLENDER",
    "price": 118,
    "rarity": "epic",
    "rate": 560,
    "speed": 9,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A whirling blade ball pierces and drags crowds inward.",
          "th": "ลูกใบมีดหมุนเจาะศัตรูและดึงฝูงศัตรูเข้าด้านใน"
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
  "bloodMoonKatana": {
    "arc": 1.9,
    "category": "MELEE",
    "color": "#ff4757",
    "damage": 20,
    "deflect": true,
    "handler": "katana",
    "icon": "☾",
    "id": "bloodMoonKatana",
    "name": "BLOOD MOON KATANA",
    "price": 108,
    "rarity": "epic",
    "rate": 390,
    "reach": 125,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Alternating left-right blood arcs; every third slash launches a crescent and dash kills heal.",
          "th": "ฟันคลื่นเลือดสลับซ้ายขวา ทุกครั้งที่สามปล่อยเสี้ยวจันทร์ และสังหารขณะพุ่งเพื่อฟื้นฟูพลังชีวิต"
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
  "burstCarbine": {
    "burst": 0,
    "burstGap": 66,
    "category": "GUN",
    "color": "#aeb7bc",
    "damage": 3,
    "grip": "rework184_burstCarbine",
    "handler": "gun184_burstCarbine",
    "heldRenderer": "rework184_burstCarbine",
    "icon": "⁝",
    "id": "burstCarbine",
    "name": "BURST CARBINE",
    "pose": "rework184_gun",
    "price": 42,
    "rarity": "uncommon",
    "rate": 480,
    "reworkedIn": "1.8.4",
    "speed": 34,
    "spread": 0.08,
    "magazine": 18,
    "reloadMs": 1250,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A compact steel-and-wood carbine with {magazine} rounds and fast yellow ammunition. Three rounds fire 66 ms apart; the last has +22% critical chance. R swaps the magazine.",
          "th": "แม็กกาซีน {magazine} นัด ยิงครั้งละ 3 นัดห่างกัน 66 มิลลิวินาที นัดสุดท้ายมีโอกาสคริติคอลเพิ่ม 22% กด R เปลี่ยนแม็กกาซีน",
          "fields": {
            "magazine": {
              "path": "magazine",
              "format": "integer",
              "tone": "resource"
            }
          }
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
          "en": "Reload time: {reload} seconds.",
          "th": "บรรจุกระสุน {reload} วินาที",
          "fields": {
            "reload": {
              "path": "reloadMs",
              "format": "secondsFromMs",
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
  "candlefork": {
    "category": "MAGIC",
    "color": "#ffb45c",
    "count": 3,
    "damage": 2.2,
    "handler": "candlefork",
    "icon": "♨",
    "id": "candlefork",
    "mana": 2,
    "name": "CANDLEFORK",
    "price": 28,
    "rarity": "common",
    "rate": 520,
    "speed": 9,
    "spread": 0.55,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "{mana} mana lights three crooked candle flames in a short burning fork.",
          "th": "ใช้ {mana} มานาจุดเปลวเทียนสามสาย เผาศัตรูระยะใกล้",
          "fields": {
            "mana": {
              "path": "mana",
              "format": "number",
              "tone": "resource"
            }
          }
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
  "cathedralBreacher": {
    "category": "GUN",
    "color": "#d6a0fa",
    "damage": 3.4,
    "expansion": "1.7.2",
    "grip": "gun",
    "handler": "ammo185_cathedralBreacher",
    "icon": "◆",
    "id": "cathedralBreacher",
    "inspiration": "Onyx Blaster",
    "magazine": 4,
    "name": "CATHEDRAL BREACHER",
    "originalDesign": true,
    "price": 91,
    "rarity": "rare",
    "rate": 980,
    "reloadMs": 1450,
    "source": "https://terraria.wiki.gg/wiki/Onyx_Blaster",
    "speed": 14,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Four iron pellets flank a heavy stained-glass core. The core ruptures on impact or after a short flight, blasting a wide lane with violet facets and strong knockback. {magazine} rounds per facet shells; R reloads. Empty clips refill automatically.",
          "th": "ยิงแกนกระจกสีพร้อมลูกปรายเหล็ก 4 เม็ด แกนจะแตกเมื่อกระทบเป้าหมายหรือบินไปได้ระยะหนึ่ง กระจายเศษกระจกสีม่วงและผลักศัตรูอย่างรุนแรง ความจุ {magazine} นัด กด R เพื่อรีโหลด หรือรีโหลดอัตโนมัติเมื่อกระสุนหมด",
          "fields": {
            "magazine": {
              "path": "magazine",
              "format": "integer",
              "tone": "resource"
            }
          }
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
          "en": "Reload time: {reload} seconds.",
          "th": "บรรจุกระสุน {reload} วินาที",
          "fields": {
            "reload": {
              "path": "reloadMs",
              "format": "secondsFromMs",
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
  "cathedralOrgan": {
    "category": "MAGIC",
    "color": "#c56cf0",
    "damage": 30,
    "handler": "organ",
    "icon": "♬",
    "id": "cathedralOrgan",
    "mana": 14,
    "name": "CATHEDRAL ORGAN",
    "price": 118,
    "rarity": "epic",
    "rate": 820,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "{mana} mana plays three powerful widening stained-glass waves through the aim cone.",
          "th": "ใช้ {mana} มานาปล่อยคลื่นกระจกสีทรงกรวยที่ขยายออก 3 ระลอก",
          "fields": {
            "mana": {
              "path": "mana",
              "format": "number",
              "tone": "resource"
            }
          }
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
  "chainFlail": {
    "arc": 4.7,
    "category": "MELEE",
    "color": "#95a5a6",
    "damage": 12,
    "deflect": true,
    "grip": "rework184_chainFlail",
    "handler": "linkedFlail184",
    "heldRenderer": "rework184_chainFlail",
    "icon": "●",
    "id": "chainFlail",
    "name": "CHAIN FLAIL",
    "pose": "rework184_chain",
    "price": 44,
    "rarity": "uncommon",
    "rate": 610,
    "reach": 128,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Whip a linked iron head through a broad arc. The head and energized chain strike close or distant foes once per swing, then reel home. The taut chain reflects hostile shots.",
          "th": "เหวี่ยงหัวเหล็กและโซ่เป็นวงกว้าง ทำดาเมจครั้งเดียวต่อการเหวี่ยงแล้วดึงกลับ โซ่ตึงสะท้อนกระสุนศัตรูได้"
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
  "chalkBlaster": {
    "bounce": 1,
    "category": "GUN",
    "color": "#e8e2d5",
    "damage": 4,
    "grip": "ammo185Tool_chalkBlaster",
    "handler": "ammo185_chalkBlaster",
    "heldRenderer": "ammo185Tool_chalkBlaster",
    "icon": "▰",
    "id": "chalkBlaster",
    "magazine": 8,
    "name": "CHALK BLASTER",
    "pose": "ammo185Tool_chalkBlaster",
    "price": 25,
    "rarity": "common",
    "rate": 350,
    "reloadMs": 1100,
    "reworkedIn": "1.8.5",
    "speed": 12,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Chalk shots ricochet {bounces} time. Direct hits slow the enemy by 15% for 2 seconds; later hits refresh the duration. A powder burst briefly staggers nearby foes.",
          "th": "กระสุนชอล์กเด้งได้ {bounces} ครั้ง เมื่อโดนตรง ๆ จะลดความเร็วศัตรู 15% เป็นเวลา 2 วินาที การยิงซ้ำต่ออายุผล และผงชอล์กทำให้ศัตรูใกล้เคียงชะงักสั้น ๆ",
          "fields": {
            "bounces": {
              "path": "bounce",
              "format": "integer",
              "tone": "condition"
            }
          }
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
          "en": "Reload time: {reload} seconds.",
          "th": "บรรจุกระสุน {reload} วินาที",
          "fields": {
            "reload": {
              "path": "reloadMs",
              "format": "secondsFromMs",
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
  "chronoCannon": {
    "blast": 150,
    "category": "MAGIC",
    "color": "#5f27cd",
    "damage": 22,
    "handler": "chrono",
    "icon": "◷",
    "id": "chronoCannon",
    "mana": 15,
    "name": "CHRONO CANNON",
    "price": 116,
    "rarity": "epic",
    "rate": 760,
    "speed": 8,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "{mana} mana bursts into a large time field that slows enemies and hostile shots.",
          "th": "ใช้ {mana} มานาสร้างเขตเวลาขนาดใหญ่ ลดความเร็วศัตรูและกระสุนฝ่ายศัตรู",
          "fields": {
            "mana": {
              "path": "mana",
              "format": "number",
              "tone": "resource"
            }
          }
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
  "coffeeMachine": {
    "category": "MAGIC",
    "color": "#d8a177",
    "count": 5,
    "damage": 16,
    "desc": "Spits five scalding espresso droplets; every fifth brew refills mana and sprays twice as many.",
    "handler": "coffee",
    "icon": "▣",
    "id": "coffeeMachine",
    "mana": 5,
    "name": "COFFEE MACHINE 9000",
    "price": 154,
    "rarity": "legendary",
    "rate": 360,
    "speed": 17,
    "spread": 0.5,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Spits four scalding coffee droplets; every fifth brew refills mana and sprays twice as many.",
          "th": "พ่นกาแฟร้อน 4 หยด ทุกการชงครั้งที่ห้าฟื้นมานาและพ่นสองเท่า"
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
  "coilCarbine": {
    "category": "GUN",
    "color": "#62d8ff",
    "damage": 6.2,
    "handler": "ammo185_coilCarbine",
    "icon": "⌁",
    "id": "coilCarbine",
    "magazine": 8,
    "name": "COIL CARBINE",
    "pierce": 2,
    "price": 51,
    "rarity": "uncommon",
    "rate": 410,
    "reloadMs": 1250,
    "speed": 20,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A magnetic slug accelerates across the room, gaining damage with travel distance and piercing two bodies. {magazine} rounds per slug clip; R reloads. Empty clips refill automatically.",
          "th": "ยิงกระสุนแม่เหล็กที่ยิ่งเดินทางไกลยิ่งเร็วและแรงขึ้น เจาะศัตรูได้ 2 ตัว ความจุ {magazine} นัด กด R เพื่อรีโหลด หรือรีโหลดอัตโนมัติเมื่อกระสุนหมด",
          "fields": {
            "magazine": {
              "path": "magazine",
              "format": "integer",
              "tone": "resource"
            }
          }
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
          "en": "Reload time: {reload} seconds.",
          "th": "บรรจุกระสุน {reload} วินาที",
          "fields": {
            "reload": {
              "path": "reloadMs",
              "format": "secondsFromMs",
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
  "cometLongbow": {
    "blast": 75,
    "category": "ARCHER",
    "charge": 900,
    "color": "#ff9f43",
    "damage": 18,
    "handler": "cometBow",
    "icon": "☄",
    "id": "cometLongbow",
    "name": "COMET LONGBOW",
    "price": 110,
    "rarity": "epic",
    "rate": 720,
    "speed": 19,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Full draws become explosive comets and leave a burning impact field.",
          "th": "ชาร์จเต็มเพื่อยิงดาวหางระเบิดและทิ้งพื้นที่เผาไหม้"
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
  "constellationBow": {
    "category": "ARCHER",
    "charge": 640,
    "color": "#6c8cff",
    "damage": 9,
    "grip": "vintageConstellation18",
    "handler": "starBow",
    "heldRenderer": "vintageConstellation18",
    "icon": "⁂",
    "id": "constellationBow",
    "name": "CONSTELLATION BOW",
    "pose": "vintageConstellation18",
    "price": 78,
    "rarity": "rare",
    "rate": 520,
    "speed": 15,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Draw a star-strung bow. Arrows plant a visible three-point constellation in prey; the third star collapses with the original shock burst. Full draws still pierce two extra enemies.",
          "th": "ลูกธนูฝังดาวในเป้าหมาย เมื่อครบสามดาวจะยุบตัวเป็นระเบิดช็อต ชาร์จเต็มเจาะศัตรูเพิ่มสองตัว"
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
  "copperBellows": {
    "category": "GUN",
    "color": "#c98b50",
    "damage": 5.2,
    "handler": "bellows",
    "icon": "≈",
    "id": "copperBellows",
    "name": "COPPER BELLOWS",
    "price": 22,
    "rarity": "common",
    "rate": 470,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A stubby forge-tool that exhales one broad short gust with an enormous shove.",
          "th": "เครื่องมือโรงตีเหล็กพ่นลมกว้างระยะสั้น ผลักศัตรูรุนแรง"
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
  "crowncrusher": {
    "arc": 6.28,
    "category": "MELEE",
    "color": "#ff3b30",
    "damage": 42,
    "deflect": true,
    "handler": "crown",
    "icon": "✹",
    "id": "crowncrusher",
    "name": "CROWNCRUSHER: SOVEREIGN",
    "price": 164,
    "rarity": "mythical",
    "rate": 650,
    "reach": 230,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A room-sized royal spin reflects every nearby shot and follows with two expanding execution rings.",
          "th": "หมุนโจมตีทั่วห้อง สะท้อนกระสุนใกล้ตัวทั้งหมด ตามด้วยวงประหารขยายออกสองวง"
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
  "dewScepter": {
    "blast": 44,
    "category": "MAGIC",
    "color": "#6dd5ed",
    "damage": 4.3,
    "handler": "dew",
    "icon": "♢",
    "id": "dewScepter",
    "mana": 2,
    "name": "DEW SCEPTER",
    "price": 27,
    "rarity": "common",
    "rate": 470,
    "speed": 8,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A two-mana bubble bursts into a cooling splash, chilling a small cluster.",
          "th": "ใช้ {mana} มานาปล่อยฟองน้ำ แตกเป็นละอองเย็นทำให้ศัตรูกลุ่มเล็กหนาวเย็น",
          "fields": {
            "mana": {
              "path": "mana",
              "format": "number",
              "tone": "resource"
            }
          }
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
  "diceCannon": {
    "category": "GUN",
    "color": "#f4f1df",
    "damage": 2.3,
    "handler": "ammo185_diceCannon",
    "icon": "⚄",
    "id": "diceCannon",
    "magazine": 12,
    "name": "DICE CANNON",
    "price": 53,
    "rarity": "uncommon",
    "rate": 520,
    "reloadMs": 1300,
    "speed": 13,
    "spread": 0.62,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Cycles predictably from one to six pellets. The six-face volley is guaranteed to critically strike. {magazine} rounds per dice hopper; R reloads. Empty clips refill automatically.",
          "th": "ยิงลูกปรายวนตามลำดับ 1–6 เม็ด ชุดที่ยิงครบ 6 เม็ดจะคริติคอลแน่นอน ความจุ {magazine} นัด กด R เพื่อรีโหลด หรือรีโหลดอัตโนมัติเมื่อกระสุนหมด",
          "fields": {
            "magazine": {
              "path": "magazine",
              "format": "integer",
              "tone": "resource"
            }
          }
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
          "en": "Reload time: {reload} seconds.",
          "th": "บรรจุกระสุน {reload} วินาที",
          "fields": {
            "reload": {
              "path": "reloadMs",
              "format": "secondsFromMs",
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
  "discoBall": {
    "category": "GUN",
    "color": "#f4a9ff",
    "count": 8,
    "damage": 6,
    "handler": "disco",
    "icon": "✧",
    "id": "discoBall",
    "name": "DISCO BALL",
    "price": 118,
    "rarity": "epic",
    "rate": 610,
    "speed": 12,
    "spread": 6.28,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Every attack fires eight bouncing lights in all directions.",
          "th": "ทุกการโจมตียิงแสงเด้ง 8 ดวงทุกทิศทาง"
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
  "dragonMaw": {
    "category": "GUN",
    "color": "#ff5d38",
    "count": 9,
    "damage": 5.5,
    "handler": "dragonMaw",
    "icon": "≋",
    "id": "dragonMaw",
    "name": "DRAGON MAW",
    "price": 123,
    "rarity": "epic",
    "rate": 520,
    "speed": 12,
    "spread": 1.08,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "The sculpted muzzle bites open and exhales nine explosive ember teeth across a huge close cone.",
          "th": "ปากกระบอกมังกรอ้าและพ่นเขี้ยวไฟระเบิด 9 ซี่เป็นกรวยกว้างระยะใกล้"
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
  "echoMaul": {
    "arc": 1.6,
    "category": "MELEE",
    "color": "#78a7ff",
    "damage": 20,
    "deflect": true,
    "handler": "echoMaul",
    "icon": "◫",
    "id": "echoMaul",
    "name": "ECHO MAUL",
    "price": 79,
    "rarity": "rare",
    "rate": 680,
    "reach": 130,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "An overhead impact leaves a delayed near-circular after-swing at half damage.",
          "th": "ทุบจากเหนือศีรษะ แล้วปล่อยเงาการโจมตีตามมาเป็นวงเกือบรอบตัว สร้างความเสียหายครึ่งหนึ่งของการโจมตีแรก"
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
  "eclipseBow": {
    "blast": 210,
    "category": "ARCHER",
    "charge": 650,
    "color": "#ff244f",
    "damage": 34,
    "handler": "eclipse",
    "icon": "◐",
    "id": "eclipseBow",
    "name": "ECLIPSE BOW: BLACK ZENITH",
    "price": 170,
    "rarity": "mythical",
    "rate": 560,
    "speed": 20,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Quick shots pierce. A perfect draw fires three seeking crescents that become enormous bullet-eating black suns.",
          "th": "ยิงเร็วเพื่อเจาะทะลุศัตรู หากปล่อยสายตรงจังหวะ จะยิงเสี้ยวจันทร์ติดตาม 3 ลูกที่กลายเป็นดวงอาทิตย์ดำขนาดใหญ่และดูดกลืนกระสุน"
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
  "emberWand": {
    "category": "MAGIC",
    "color": "#ff6b35",
    "damage": 4,
    "grip": "oneHand",
    "handler": "ember",
    "heldRenderer": "heritageEmber18",
    "icon": "✧",
    "id": "emberWand",
    "mana": 2,
    "name": "EMBER WAND",
    "price": 26,
    "rarity": "common",
    "rate": 440,
    "reworkedIn": "1.8",
    "speed": 10.5,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "{mana} mana fires a bright burning spark. Every third cast carries a hotter ember through one extra enemy; base damage stays the same.",
          "th": "ใช้ {mana} มานาปล่อยประกายเผาไหม้ ทุกการร่ายครั้งที่สามเจาะศัตรูเพิ่มหนึ่งตัว ดาเมจพื้นฐานเท่าเดิม",
          "fields": {
            "mana": {
              "path": "mana",
              "format": "number",
              "tone": "resource"
            }
          }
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
  "falconRepeater": {
    "category": "ARCHER",
    "color": "#c8d6e5",
    "damage": 4,
    "handler": "markArrow",
    "icon": "»",
    "id": "falconRepeater",
    "name": "FALCON REPEATER",
    "price": 70,
    "rarity": "rare",
    "rate": 165,
    "speed": 17,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Rapid arrows mark prey. Every fifth mark detonates for a hunting burst.",
          "th": "ลูกธนูเร็วทำเครื่องหมายเป้าหมาย ทุกเครื่องหมายที่ห้าระเบิดเป็นคลื่นล่า"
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
  "flarePistol": {
    "blast": 38,
    "category": "GUN",
    "color": "#ff794d",
    "damage": 5.2,
    "handler": "ammo185_flarePistol",
    "icon": "¤",
    "id": "flarePistol",
    "magazine": 3,
    "name": "FLARE PISTOL",
    "price": 29,
    "rarity": "common",
    "rate": 480,
    "reloadMs": 1100,
    "speed": 11,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A bright signal round bursts on impact and leaves a short burning pool. {magazine} rounds per flare rack; R reloads. Empty clips refill automatically.",
          "th": "พลุสว่างระเบิดเมื่อชนและทิ้งแอ่งไฟสั้น ๆ บรรจุ {magazine} นัด กด R เติม หรือเติมอัตโนมัติเมื่อหมด",
          "fields": {
            "magazine": {
              "path": "magazine",
              "format": "integer",
              "tone": "resource"
            }
          }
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
          "en": "Reload time: {reload} seconds.",
          "th": "บรรจุกระสุน {reload} วินาที",
          "fields": {
            "reload": {
              "path": "reloadMs",
              "format": "secondsFromMs",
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
  "foamLauncher": {
    "blast": 56,
    "category": "GUN",
    "color": "#99e5ff",
    "damage": 7.1,
    "handler": "foam",
    "icon": "○",
    "id": "foamLauncher",
    "name": "FOAM LAUNCHER",
    "price": 50,
    "rarity": "uncommon",
    "rate": 600,
    "speed": 9,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A slow bubble bursts into a wider chilling cushion. Good for freezing a packed lane.",
          "th": "ยิงฟองน้ำที่เคลื่อนที่ช้า เมื่อแตกจะกระจายความเย็นเป็นบริเวณกว้าง เหมาะกับการแช่แข็งศัตรูที่รวมกลุ่มกัน"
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
  "frostbrand": {
    "arc": 4.15,
    "category": "MELEE",
    "color": "#74b9ff",
    "damage": 16,
    "deflect": true,
    "grip": "twoHand",
    "handler": "melee",
    "heldRenderer": "heritageFrost18",
    "icon": "❄",
    "id": "frostbrand",
    "name": "FROSTBRAND",
    "price": 68,
    "rarity": "rare",
    "rate": 500,
    "reach": 122,
    "reworkedIn": "1.8",
    "status": "freeze",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A broad freeze sweep reflects hostile shots with frost on them. Every third swing sends a piercing ice crescent; Rime makes its path easy to read.",
          "th": "ฟันแช่แข็งกว้างและสะท้อนกระสุนพร้อมความเย็น ทุกการฟันครั้งที่สามปล่อยเสี้ยวน้ำแข็งเจาะทะลุ"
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
  "fryingPan": {
    "arc": 2.3,
    "category": "MELEE",
    "color": "#b4c2c7",
    "damage": 8,
    "deflect": true,
    "handler": "melee",
    "icon": "◯",
    "id": "fryingPan",
    "name": "FRYING PAN",
    "price": 29,
    "rarity": "common",
    "rate": 490,
    "reach": 103,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A wide clang that reflects incoming shots.",
          "th": "ฟาดกว้างพร้อมสะท้อนกระสุนที่พุ่งมา"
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
  "fusewright": {
    "category": "GUN",
    "color": "#ffb982",
    "damage": 3.7,
    "expansion": "1.7.2",
    "grip": "gun",
    "handler": "ammo185_fusewright",
    "icon": "⌁",
    "id": "fusewright",
    "inspiration": "Sticky Crossbow",
    "magazine": 12,
    "name": "FUSEWRIGHT",
    "originalDesign": true,
    "price": 65,
    "rarity": "uncommon",
    "rate": 300,
    "reloadMs": 1250,
    "source": "https://enterthegungeon.wiki.gg/wiki/Sticky_Crossbow",
    "speed": 12.5,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Plant three blinking rivets, then the fourth trigger sends a rolling detonation through them. Embedded rivets follow their victims; forgotten fuses explode after two seconds. {magazine} rounds per rivet strip; R reloads. Empty clips refill automatically.",
          "th": "ปักหมุดระเบิดสามตัว นัดที่สี่จุดชนวนต่อกัน หมุดติดตามศัตรูและระเบิดเองหลัง 2 วินาที บรรจุ {magazine} นัด กด R เติม หรือเติมอัตโนมัติเมื่อหมด",
          "fields": {
            "magazine": {
              "path": "magazine",
              "format": "integer",
              "tone": "resource"
            }
          }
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
          "en": "Reload time: {reload} seconds.",
          "th": "บรรจุกระสุน {reload} วินาที",
          "fields": {
            "reload": {
              "path": "reloadMs",
              "format": "secondsFromMs",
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
  "gearspikePike": {
    "arc": 0.38,
    "category": "MELEE",
    "color": "#d6a84b",
    "damage": 14,
    "deflect": true,
    "handler": "pike",
    "icon": "‡",
    "id": "gearspikePike",
    "name": "GEARSPIKE PIKE",
    "price": 49,
    "rarity": "uncommon",
    "rate": 480,
    "reach": 170,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A long lunging thrust. Every fourth strike ejects a piercing gear-tooth.",
          "th": "แทงพุ่งระยะไกล ทุกครั้งที่สี่ยิงฟันเฟืองเจาะทะลุ"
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
  "glassNeedler": {
    "category": "GUN",
    "color": "#7ed6df",
    "damage": 2.4,
    "grip": "fantasy185_glassNeedler",
    "handler": "ammo185_glassNeedler",
    "heldRenderer": "fantasy185_glassNeedler",
    "icon": "⋮",
    "id": "glassNeedler",
    "magazine": 24,
    "name": "GLASS NEEDLER",
    "pose": "fantasy185_glassNeedler",
    "price": 48,
    "rarity": "rare",
    "rate": 130,
    "reloadMs": 1150,
    "speed": 17,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "{magazine} crystal needles per magazine; R reloads. Every third embedded needle shatters nearby foes. Needle and shatter damage both grow with upgrades.",
          "th": "แม็กกาซีนเข็มผลึก {magazine} นัด กด R บรรจุ เข็มฝังครบสามเล่มแตกทำดาเมจรอบเป้าหมาย ดาเมจเข็มและการแตกเพิ่มตามอัปเกรด",
          "fields": {
            "magazine": {
              "path": "magazine",
              "format": "integer",
              "tone": "resource"
            }
          }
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
          "en": "Reload time: {reload} seconds.",
          "th": "บรรจุกระสุน {reload} วินาที",
          "fields": {
            "reload": {
              "path": "reloadMs",
              "format": "secondsFromMs",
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
  "graveBell": {
    "category": "MAGIC",
    "color": "#a29bfe",
    "damage": 15,
    "grip": "fantasy185_graveBell",
    "handler": "bell",
    "heldRenderer": "fantasy185_graveBell",
    "icon": "♩",
    "id": "graveBell",
    "mana": 9,
    "name": "GRAVE BELL",
    "pose": "fantasy185_graveBell",
    "price": 74,
    "rarity": "rare",
    "rate": 690,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "{mana} mana releases two spectral tolls. Their shared damage and shock pass through walls in a wide circle.",
          "th": "ใช้ {mana} มานา ลั่นระฆังวิญญาณ 2 ครั้งในวงกว้าง ความเสียหายจะแบ่งระหว่างเสียงระฆังทั้งสองครั้ง และสร้าง Shock ทะลุกำแพง",
          "fields": {
            "mana": {
              "path": "mana",
              "format": "number",
              "tone": "resource"
            }
          }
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
  "gravitySaw": {
    "category": "MELEE",
    "color": "#9c6cff",
    "damage": 14,
    "handler": "gravitySaw",
    "icon": "✺",
    "id": "gravitySaw",
    "name": "GRAVITY SAW",
    "price": 121,
    "rarity": "epic",
    "rate": 640,
    "speed": 10,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Throws a returning saw-disc whose miniature gravity field drags enemies across both passes.",
          "th": "ขว้างจานเลื่อยหวนกลับ สนามแรงโน้มถ่วงเล็กดึงศัตรูทั้งขาไปและขากลับ"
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
  "guillotineYoyo": {
    "category": "MELEE",
    "color": "#ff6b81",
    "damage": 13,
    "handler": "yoyo",
    "icon": "◍",
    "id": "guillotineYoyo",
    "name": "GUILLOTINE YO-YO",
    "price": 112,
    "rarity": "epic",
    "rate": 520,
    "speed": 11,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A chained execution disc carves outward, clears bullets, and returns for another cut.",
          "th": "จานประหารล่ามโซ่ตัดออกไป ล้างกระสุน แล้วตัดอีกครั้งเมื่อกลับ"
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
  "hairDryer": {
    "category": "GUN",
    "color": "#ff9db1",
    "damage": 4.4,
    "handler": "dryer",
    "icon": "≋",
    "id": "hairDryer",
    "name": "HAIR DRYER",
    "price": 48,
    "rarity": "uncommon",
    "rate": 245,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A continuous-looking warm gust hits once in a short cone, pushes enemies and deflects shots.",
          "th": "ลมอุ่นทรงกรวยสั้นทำดาเมจหนึ่งครั้ง ผลักศัตรูและปัดกระสุน"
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
  "hecklingMouth": {
    "category": "MAGIC",
    "color": "#ff83ba",
    "count": 3,
    "damage": 9,
    "handler": "heckle",
    "icon": "▣",
    "id": "hecklingMouth",
    "mana": 3,
    "name": "HECKLING MOUTH",
    "price": 114,
    "rarity": "epic",
    "rate": 360,
    "speed": 13,
    "spread": 0.32,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A floating mouth spits nonsense symbols like ?!#@. Each burst can rattle or jinx its victims.",
          "th": "ปากลอยพ่นสัญลักษณ์ไร้สาระ เช่น ?!#@ ทำให้เหยื่อหวั่นไหวหรือโชคร้าย"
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
  "hiveLauncher": {
    "blast": 0,
    "category": "GUN",
    "color": "#f6b93b",
    "damage": 12,
    "grip": "rework184_hiveLauncher",
    "handler": "reworkHive184",
    "heldRenderer": "rework184_hiveLauncher",
    "icon": "⬡",
    "id": "hiveLauncher",
    "name": "HIVE LAUNCHER",
    "pose": "rework184_hive",
    "price": 80,
    "rarity": "rare",
    "rate": 950,
    "speed": 7,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A breathing wax chamber launches a hive pod. Its shell splits once into five hunter-wasps that spread across nearby prey.",
          "th": "ยิงฝักรังแตน เมื่อแตกจะปล่อยแตนติดตาม 5 ตัว กระจายโจมตีศัตรูใกล้เคียง"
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
  "hotSauceBottle": {
    "category": "GUN",
    "color": "#ff7050",
    "damage": 11,
    "handler": "sauce",
    "icon": "♨",
    "id": "hotSauceBottle",
    "name": "HOT SAUCE BOTTLE",
    "price": 79,
    "rarity": "rare",
    "rate": 690,
    "speed": 10,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Throw the whole glass bottle in an arc. It shatters into a spicy burning puddle.",
          "th": "ขว้างขวดซอสเป็นวิถีโค้ง เมื่อแตกจะทิ้งแอ่งไฟไว้บนพื้น"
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
  "ironCleaver": {
    "arc": 1.55,
    "category": "MELEE",
    "color": "#bdc3c7",
    "damage": 8,
    "deflect": true,
    "handler": "melee",
    "icon": "◢",
    "id": "ironCleaver",
    "name": "IRON CLEAVER",
    "price": 24,
    "rarity": "common",
    "rate": 560,
    "reach": 82,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A broad close swing that destroys hostile projectiles caught in its arc.",
          "th": "ฟันกว้างระยะใกล้ ทำลายกระสุนศัตรูในแนวฟัน"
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
  "kestrelLauncher": {
    "category": "GUN",
    "color": "#b9e8ff",
    "damage": 11,
    "expansion": "1.7.2",
    "grip": "gun",
    "handler": "ammo185_kestrelLauncher",
    "icon": "⋈",
    "id": "kestrelLauncher",
    "inspiration": "Snowman Cannon",
    "magazine": 3,
    "name": "KESTREL LAUNCHER",
    "originalDesign": true,
    "price": 117,
    "rarity": "epic",
    "rate": 820,
    "reloadMs": 1600,
    "source": "https://terraria.wiki.gg/wiki/Snowman_Cannon",
    "speed": 11.7,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Winged rockets fly straight for a moment, then bank toward nearby prey. Their windburst damages crowds and leaves a brief spiral that pushes enemies and hostile shots away. {magazine} rounds per rocket rack; R reloads. Empty clips refill automatically.",
          "th": "ยิงจรวดบินตรงระยะสั้นก่อนเลี้ยวตามศัตรู ระเบิดลมสร้างความเสียหายและผลักศัตรูพร้อมกระสุนรอบตัว ความจุ {magazine} นัด กด R เพื่อรีโหลด หรือรีโหลดอัตโนมัติเมื่อกระสุนหมด",
          "fields": {
            "magazine": {
              "path": "magazine",
              "format": "integer",
              "tone": "resource"
            }
          }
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
          "en": "Reload time: {reload} seconds.",
          "th": "บรรจุกระสุน {reload} วินาที",
          "fields": {
            "reload": {
              "path": "reloadMs",
              "format": "secondsFromMs",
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
  "keyboardGun": {
    "category": "GUN",
    "color": "#c2b7ff",
    "count": 2,
    "damage": 5.2,
    "handler": "keys",
    "icon": "⌨",
    "id": "keyboardGun",
    "name": "KEYBOARD CANNON",
    "price": 76,
    "rarity": "rare",
    "rate": 325,
    "speed": 14,
    "spread": 0.23,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Fires punctuation keys. Critical hits shock the target.",
          "th": "ยิงปุ่มเครื่องหมายวรรคตอน คริติคอลทำให้เป้าหมายช็อต"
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
  "leafBlower": {
    "category": "GUN",
    "color": "#b3e86c",
    "damage": 5.3,
    "handler": "blower",
    "icon": "≋",
    "id": "leafBlower",
    "name": "LEAF BLOWER",
    "price": 70,
    "rarity": "rare",
    "rate": 320,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A wide gust scatters leaves, hurls a crowd and sweeps away hostile shots.",
          "th": "ลมกว้างกระจายใบไม้ เหวี่ยงฝูงศัตรูและกวาดกระสุนออก"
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
  "microwaveWand": {
    "category": "MAGIC",
    "color": "#ffbd6d",
    "damage": 13,
    "handler": "microwave",
    "icon": "▤",
    "id": "microwaveWand",
    "mana": 9,
    "name": "MICROWAVE WAND",
    "price": 120,
    "rarity": "epic",
    "rate": 650,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A short microwave field heats everything in its beam and sears the floor at the far end.",
          "th": "สนามไมโครเวฟสั้นให้ความร้อนทุกสิ่งในลำแสงและเผาพื้นปลายทาง"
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
  "minersPick": {
    "arc": 0.62,
    "category": "MELEE",
    "color": "#aeb6bf",
    "damage": 14,
    "handler": "pick",
    "icon": "⌁",
    "id": "minersPick",
    "name": "MINER'S PICK",
    "price": 24,
    "rarity": "common",
    "rate": 610,
    "reach": 105,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A lunging overhead strike. Every third hit cracks a damaging fault around its impact.",
          "th": "ฟาดเหนือหัวพร้อมพุ่ง ทุกครั้งที่สามทำให้เกิดรอยแยกสร้างดาเมจรอบจุดกระแทก"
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
  "mirrorLance": {
    "arc": 0.4,
    "category": "MELEE",
    "color": "#81ecec",
    "damage": 19,
    "deflect": true,
    "grip": "twoHand",
    "handler": "lance",
    "heldRenderer": "vintageMirrorLance18",
    "icon": "◇",
    "id": "mirrorLance",
    "name": "MIRROR LANCE",
    "price": 76,
    "rarity": "rare",
    "rate": 540,
    "reach": 190,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A long cyan thrust pierces a narrow line and returns incoming shots. Mirrored ribbons trace its real reach; ivory facets mark actual hits and reflections.",
          "th": "แทงลำแสงสีฟ้าเป็นแนวแคบระยะไกล พร้อมสะท้อนกระสุน ริบบิ้นแสงแสดงระยะโจมตี และประกายแก้วแสดงจุดที่โจมตีโดนหรือสะท้อนสำเร็จ"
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
  "moonhook": {
    "arc": 1.5,
    "category": "MELEE",
    "color": "#57d3c3",
    "damage": 12,
    "deflect": true,
    "handler": "hook",
    "icon": "☽",
    "id": "moonhook",
    "name": "MOONHOOK",
    "price": 47,
    "rarity": "uncommon",
    "rate": 520,
    "reach": 138,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Alternating side-hooks catch bullets and drag struck enemies toward the red knight.",
          "th": "เหวี่ยงตะขอสลับข้าง รับกระสุนและดึงศัตรูเข้าหาอัศวิน"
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
  "mothwingBow": {
    "category": "ARCHER",
    "charge": 620,
    "color": "#b8e986",
    "damage": 6,
    "handler": "mothBow",
    "icon": "⋈",
    "id": "mothwingBow",
    "name": "MOTHWING BOW",
    "price": 52,
    "rarity": "uncommon",
    "rate": 590,
    "speed": 13,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Its arrow cocoon opens on impact into four pale moths seeking nearby prey.",
          "th": "ลูกธนูรังไหมแตกเมื่อชน ปล่อยผีเสื้อสีซีดสี่ตัวตามล่าเหยื่อใกล้เคียง"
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
  "oakBow": {
    "category": "ARCHER",
    "charge": 660,
    "color": "#d4a15a",
    "damage": 7,
    "grip": "oakBow18",
    "handler": "oakBow18",
    "heldRenderer": "oakBow18",
    "icon": "➶",
    "id": "oakBow",
    "name": "OAK SHORTBOW",
    "pose": "oakBow18",
    "price": 26,
    "rarity": "common",
    "rate": 500,
    "speed": 15,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Hold to draw the oak limbs and release an arrow. Full draws hit harder and pierce two more enemies.",
          "th": "กดค้างเพื่อดึงสายแล้วปล่อยยิง ชาร์จเต็มแรงขึ้นและเจาะศัตรูเพิ่มสองตัว"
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
  "officeChair": {
    "arc": 3.2,
    "category": "MELEE",
    "color": "#839ca7",
    "damage": 13,
    "handler": "melee",
    "icon": "♧",
    "id": "officeChair",
    "name": "OFFICE CHAIR",
    "price": 52,
    "rarity": "uncommon",
    "rate": 680,
    "reach": 137,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Spin an office chair into the whole front row.",
          "th": "หมุนเก้าอี้ฟาดศัตรูทั้งแถวหน้า"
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
  "phaseSmg": {
    "category": "GUN",
    "color": "#8f8cff",
    "damage": 3.8,
    "handler": "ammo185_phaseSmg",
    "icon": "⋙",
    "id": "phaseSmg",
    "magazine": 30,
    "name": "PHASE SMG",
    "price": 84,
    "rarity": "rare",
    "rate": 92,
    "reloadMs": 1400,
    "speed": 19,
    "spread": 0.15,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Ghost rounds ignore stone. Every tenth shot becomes a wide five-body phase lance. {magazine} rounds per phase clip; R reloads. Empty clips refill automatically.",
          "th": "กระสุนผีผ่านหิน ทุกนัดที่สิบกลายเป็นหอกมิติกว้างเจาะห้าตัว บรรจุ {magazine} นัด กด R เติม หรือเติมอัตโนมัติเมื่อหมด",
          "fields": {
            "magazine": {
              "path": "magazine",
              "format": "integer",
              "tone": "resource"
            }
          }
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
          "en": "Reload time: {reload} seconds.",
          "th": "บรรจุกระสุน {reload} วินาที",
          "fields": {
            "reload": {
              "path": "reloadMs",
              "format": "secondsFromMs",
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
  "phoenixFan": {
    "category": "ARCHER",
    "charge": 820,
    "color": "#ff7043",
    "count": 7,
    "damage": 7.5,
    "handler": "phoenixFan",
    "icon": "♧",
    "id": "phoenixFan",
    "name": "PHOENIX FAN",
    "price": 119,
    "rarity": "epic",
    "rate": 720,
    "speed": 16,
    "spread": 1.05,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A full draw opens seven burning feather-arrows; perfect releases leave fire beneath every impact.",
          "th": "ชาร์จเต็มปล่อยลูกธนูขนนกไฟเจ็ดดอก ปล่อยพอดีทิ้งไฟใต้ทุกจุดกระแทก"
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
  "pizzaCutter": {
    "category": "GUN",
    "color": "#c8d1d6",
    "damage": 8,
    "handler": "pizza",
    "icon": "◉",
    "id": "pizzaCutter",
    "name": "PIZZA CUTTER",
    "price": 74,
    "rarity": "rare",
    "rate": 650,
    "speed": 11,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A spinning steel cutter wheel rolls outward and returns through the crowd.",
          "th": "ใบตัดเหล็กหมุนออกไปแล้วกลับผ่านฝูงศัตรู"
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
  "pocketMortar": {
    "blast": 72,
    "category": "GUN",
    "color": "#f39c12",
    "damage": 9,
    "grip": "classic_pocketMortar",
    "handler": "ammo185_pocketMortar",
    "heldRenderer": "classic_pocketMortar",
    "icon": "◉",
    "id": "pocketMortar",
    "magazine": 3,
    "name": "POCKET MORTAR",
    "pose": "classicGun",
    "price": 50,
    "rarity": "uncommon",
    "rate": 900,
    "reloadMs": 1450,
    "reworkedIn": "1.8.3",
    "speed": 7,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Lobs a visible shell over cover into a marked landing zone. The growing floor shadow shows when the blast will land. {magazine} rounds per shell rack; R reloads. Empty clips refill automatically.",
          "th": "ยิงลูกระเบิดข้ามที่กำบังลงจุดหมาย เงาพื้นที่ขยายบอกเวลาตก บรรจุ {magazine} นัด กด R เติม หรือเติมอัตโนมัติเมื่อหมด",
          "fields": {
            "magazine": {
              "path": "magazine",
              "format": "integer",
              "tone": "resource"
            }
          }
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
          "en": "Reload time: {reload} seconds.",
          "th": "บรรจุกระสุน {reload} วินาที",
          "fields": {
            "reload": {
              "path": "reloadMs",
              "format": "secondsFromMs",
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
  "pollenCodex": {
    "category": "MAGIC",
    "color": "#d7e35b",
    "count": 3,
    "damage": 4.5,
    "handler": "pollen",
    "icon": "❋",
    "id": "pollenCodex",
    "mana": 6,
    "name": "POLLEN CODEX",
    "price": 50,
    "rarity": "uncommon",
    "rate": 520,
    "speed": 8,
    "spread": 0.5,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "{mana} mana releases three seeking seed-lights that bud once after tasting an enemy.",
          "th": "ใช้ {mana} มานาปล่อยเมล็ดแสงติดตามสามเมล็ด แต่ละเมล็ดแตกหน่อหนึ่งครั้งหลังโดนศัตรู",
          "fields": {
            "mana": {
              "path": "mana",
              "format": "number",
              "tone": "resource"
            }
          }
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
  "portalRepeater": {
    "category": "GUN",
    "color": "#b875ff",
    "count": 2,
    "damage": 11,
    "handler": "portalGun",
    "icon": "∞",
    "id": "portalRepeater",
    "name": "PORTAL REPEATER",
    "price": 126,
    "rarity": "epic",
    "rate": 390,
    "speed": 18,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Paired rounds emerge from moving side-portals, cross the aim line, then seek separate targets.",
          "th": "กระสุนคู่ผุดจากประตูด้านข้าง ไขว้แนวเล็งแล้วตามเป้าหมายแยกกัน"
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
  "prismRifle": {
    "category": "GUN",
    "color": "#00d2d3",
    "damage": 7,
    "handler": "ammo185_prismRifle",
    "icon": "◇",
    "id": "prismRifle",
    "magazine": 8,
    "name": "PRISM RIFLE",
    "pierce": 3,
    "price": 76,
    "rarity": "rare",
    "rate": 460,
    "reloadMs": 1200,
    "speed": 19,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A piercing shard gains damage after every enemy it passes through. {magazine} rounds per prism clip; R reloads. Empty clips refill automatically.",
          "th": "ผลึกเจาะทะลุแรงขึ้นทุกครั้งที่ผ่านศัตรู บรรจุ {magazine} นัด กด R เติม หรือเติมอัตโนมัติเมื่อหมด",
          "fields": {
            "magazine": {
              "path": "magazine",
              "format": "integer",
              "tone": "resource"
            }
          }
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
          "en": "Reload time: {reload} seconds.",
          "th": "บรรจุกระสุน {reload} วินาที",
          "fields": {
            "reload": {
              "path": "reloadMs",
              "format": "secondsFromMs",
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
  "rainmaker": {
    "category": "MAGIC",
    "color": "#55c7e8",
    "damage": 6,
    "grip": "fantasy185_rainmaker",
    "handler": "rain",
    "heldRenderer": "fantasy185_rainmaker",
    "icon": "☂",
    "id": "rainmaker",
    "mana": 9,
    "name": "RAINMAKER",
    "pose": "fantasy185_rainmaker",
    "price": 82,
    "rarity": "rare",
    "rate": 710,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "{mana} mana gathers two bright stormclouds. Six freezing splashes cover the aim point and nearby foes.",
          "th": "ใช้ {mana} มานาสร้างเมฆพายุสว่างสองก้อน ปล่อยละอองเยือกแข็งหกครั้งที่จุดเล็งและศัตรูใกล้เคียง",
          "fields": {
            "mana": {
              "path": "mana",
              "format": "number",
              "tone": "resource"
            }
          }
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
  "reedCrossbow": {
    "category": "ARCHER",
    "charge": 420,
    "color": "#b98b54",
    "damage": 8,
    "grip": "rework184_reedCrossbow",
    "handler": "reedCycle184",
    "heldRenderer": "rework184_reedCrossbow",
    "icon": "〉",
    "id": "reedCrossbow",
    "name": "REED CROSSBOW",
    "pierce": 1,
    "pose": "rework184_crossbow",
    "price": 29,
    "rarity": "common",
    "rate": 660,
    "speed": 18,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Hold to draw its reed limbs; release a loaded bolt. A full draw hits harder and pierces two extra foes. The string rewinds and a fresh bolt seats during recovery.",
          "th": "กดค้างดึงคันแล้วปล่อยลูกดอก ชาร์จเต็มแรงขึ้นและเจาะศัตรูเพิ่มสองตัว สายกรอกลับและใส่ลูกดอกใหม่ระหว่างพัก"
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
  "ricochetRevolver": {
    "bounce": 3,
    "burst": 0,
    "category": "GUN",
    "color": "#16a085",
    "damage": 7,
    "grip": "rework184_ricochetRevolver",
    "handler": "gun184_ricochetRevolver",
    "heldRenderer": "rework184_ricochetRevolver",
    "icon": "↗",
    "id": "ricochetRevolver",
    "name": "RICOCHET SIX",
    "pose": "rework184_gun",
    "price": 46,
    "rarity": "uncommon",
    "rate": 420,
    "reloadMs": 1200,
    "reworkedIn": "1.8.4",
    "speed": 14,
    "magazine": 6,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Six rounds; R reloads in 1.2 seconds. Stone banks add 12% damage per bounce. Reliable contact at any range.",
          "th": "กระสุน {magazine} นัด กด R บรรจุใน 1.2 วินาที เด้งหินเพิ่มดาเมจครั้งละ 12% โดนได้เชื่อถือได้ทุกระยะ",
          "fields": {
            "magazine": {
              "path": "magazine",
              "format": "integer",
              "tone": "resource"
            }
          }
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
          "en": "Reload time: {reload} seconds.",
          "th": "บรรจุกระสุน {reload} วินาที",
          "fields": {
            "reload": {
              "path": "reloadMs",
              "format": "secondsFromMs",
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
  "riftRail": {
    "category": "GUN",
    "color": "#ff2f45",
    "damage": 44,
    "handler": "rail",
    "icon": "━",
    "id": "riftRail",
    "name": "RIFT RAIL: WORLDSEAM",
    "price": 168,
    "rarity": "mythical",
    "rate": 650,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Rapidly tears the entire room, deletes bullets along its path, then repeats as two delayed parallel world-seams.",
          "th": "ฉีกทั้งห้องอย่างรวดเร็ว ลบกระสุนบนแนว แล้วเกิดรอยแยกขนานอีกสองแนวตามหลัง"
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
  "rubberMallet": {
    "arc": 1.8,
    "category": "MELEE",
    "color": "#e9b15a",
    "damage": 9,
    "handler": "melee",
    "icon": "▰",
    "id": "rubberMallet",
    "name": "RUBBER MALLET",
    "price": 28,
    "rarity": "common",
    "rate": 590,
    "reach": 106,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A toy hammer with an embarrassingly serious shove.",
          "th": "ค้อนของเล่นที่ผลักแรงเกินหน้าตา"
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
  "rustPistol": {
    "category": "GUN",
    "color": "#f1c40f",
    "damage": 4,
    "grip": "classic_rustPistol",
    "handler": "classic_rustPistol",
    "heldRenderer": "classic_rustPistol",
    "icon": "•",
    "id": "rustPistol",
    "name": "RUST PISTOL",
    "pose": "classicGun",
    "price": 0,
    "rarity": "common",
    "rate": 255,
    "reloadMs": 800,
    "reworkedIn": "1.8.3",
    "speed": 30,
    "magazine": 8,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "An easy-to-handle pistol. At weapon level 3, every fifth trigger fires a piercing double round. Press R to reload.",
          "th": "ปืนพกที่ใช้งานคล่อง เมื่ออาวุธถึงเลเวล 3 ทุกการยิงครั้งที่ห้าจะปล่อยกระสุนคู่เจาะทะลุ กด R เพื่อบรรจุกระสุน"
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
          "en": "Reload time: {reload} seconds.",
          "th": "บรรจุกระสุน {reload} วินาที",
          "fields": {
            "reload": {
              "path": "reloadMs",
              "format": "secondsFromMs",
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
  "scattergun": {
    "category": "GUN",
    "color": "#e67e22",
    "count": 6,
    "damage": 2.25,
    "grip": "classic_scattergun",
    "handler": "classic_scattergun",
    "heldRenderer": "classic_scattergun",
    "icon": "≋",
    "id": "scattergun",
    "name": "SCATTERGUN",
    "pose": "classicGun",
    "price": 28,
    "rarity": "common",
    "rate": 610,
    "reworkedIn": "1.8.3",
    "speed": 22,
    "spread": 0.52,
    "magazine": 5,
    "reloadMs": 510,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Fires {pellets} pellets per shot. Pellets deal 1.75× damage at close range and lose damage over distance. Press R to load shells; firing interrupts a partial reload.",
          "th": "ยิงกระสุนลูกปราย {pellets} เม็ดต่อครั้ง ทำความเสียหาย 1.75 เท่าในระยะใกล้ และเบาลงเมื่อระยะไกล กด R เพื่อใส่กระสุนทีละนัด และยิงแทรกระหว่างบรรจุได้",
          "fields": {
            "pellets": {
              "path": "count",
              "format": "integer",
              "tone": "damage"
            }
          }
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
          "en": "Reloads one shell in {reload} seconds.",
          "th": "บรรจุหนึ่งนัดใช้เวลา {reload} วินาที",
          "fields": {
            "reload": {
              "path": "reloadMs",
              "format": "secondsFromMs",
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
  "scrapNailer": {
    "category": "GUN",
    "color": "#b8b0a2",
    "damage": 2.8,
    "grip": "ammo185Tool_scrapNailer",
    "handler": "ammo185_scrapNailer",
    "heldRenderer": "ammo185Tool_scrapNailer",
    "icon": "▹",
    "id": "scrapNailer",
    "magazine": 16,
    "name": "SCRAP NAILER",
    "pose": "ammo185Tool_scrapNailer",
    "price": 27,
    "rarity": "common",
    "rate": 190,
    "reloadMs": 1050,
    "reworkedIn": "1.8.5",
    "speed": 16,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A compact strip-fed nail tool with {magazine} nails. Four lodged nails rip outward in a small shatter; visible nails show the count. R replaces its moving nail strip.",
          "th": "ปืนตะปูขนาดเล็ก {magazine} นัด ตะปูฝังครบสี่ตัวจะแตกออกทำดาเมจรอบ ๆ มองเห็นตะปูบอกจำนวน กด R เปลี่ยนแถบตะปู",
          "fields": {
            "magazine": {
              "path": "magazine",
              "format": "integer",
              "tone": "resource"
            }
          }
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
          "en": "Reload time: {reload} seconds.",
          "th": "บรรจุกระสุน {reload} วินาที",
          "fields": {
            "reload": {
              "path": "reloadMs",
              "format": "secondsFromMs",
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
  "soupLadle": {
    "arc": 2.5,
    "category": "MELEE",
    "color": "#ffd9a3",
    "damage": 10,
    "handler": "soup",
    "icon": "◡",
    "id": "soupLadle",
    "name": "SOUP LADLE",
    "price": 44,
    "rarity": "uncommon",
    "rate": 495,
    "reach": 108,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Every fourth scoop spills a burning broth puddle.",
          "th": "ทุกครั้งที่สี่สาดแอ่งน้ำซุปเผาไหม้"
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
  "sparkStaff": {
    "category": "MAGIC",
    "color": "#45aaf2",
    "damage": 6.5,
    "handler": "chain",
    "icon": "ϟ",
    "id": "sparkStaff",
    "mana": 6,
    "name": "SPARK STAFF",
    "price": 48,
    "rarity": "uncommon",
    "rate": 540,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "{mana} mana calls instant lightning through three nearby foes. Loves crowded waves.",
          "th": "ใช้ {mana} มานาเรียกสายฟ้าทันทีผ่านศัตรูใกล้สามตัว เหมาะกับระลอกหนาแน่น",
          "fields": {
            "mana": {
              "path": "mana",
              "format": "number",
              "tone": "resource"
            }
          }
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
  "splitvineBow": {
    "category": "ARCHER",
    "charge": 580,
    "color": "#26de81",
    "damage": 6,
    "handler": "splitBow",
    "icon": "Y",
    "id": "splitvineBow",
    "name": "SPLITVINE BOW",
    "price": 45,
    "rarity": "uncommon",
    "rate": 560,
    "speed": 14,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "The first hit buds into two seeking thorns. Full draws grow a third thorn.",
          "th": "โดนครั้งแรกแตกเป็นหนามติดตามสองชิ้น ชาร์จเต็มเพิ่มหนามชิ้นที่สาม"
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
  "staplerGun": {
    "category": "GUN",
    "color": "#b1aaa5",
    "damage": 3.2,
    "handler": "ammo185_staplerGun",
    "icon": "⌐",
    "id": "staplerGun",
    "magazine": 16,
    "name": "DESK STAPLER",
    "price": 27,
    "rarity": "common",
    "rate": 350,
    "reloadMs": 1050,
    "speed": 15,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Office supplies stick in monsters. Every fourth staple pops. {magazine} rounds per staple strip; R reloads. Empty clips refill automatically.",
          "th": "ยิงลวดเย็บปักศัตรู ทุกตัวที่สี่ระเบิด บรรจุ {magazine} นัด กด R เติม หรือเติมอัตโนมัติเมื่อหมด",
          "fields": {
            "magazine": {
              "path": "magazine",
              "format": "integer",
              "tone": "resource"
            }
          }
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
          "en": "Reload time: {reload} seconds.",
          "th": "บรรจุกระสุน {reload} วินาที",
          "fields": {
            "reload": {
              "path": "reloadMs",
              "format": "secondsFromMs",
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
  "starforgeMinigun": {
    "category": "GUN",
    "color": "#a55eea",
    "damage": 5,
    "grip": "classic_starforgeMinigun",
    "handler": "classic_starforgeMinigun",
    "heldRenderer": "classic_starforgeMinigun",
    "icon": "✺",
    "id": "starforgeMinigun",
    "mana": 0.5,
    "name": "STARFORGE MINIGUN",
    "pose": "classicGun",
    "price": 112,
    "rarity": "epic",
    "rate": 68,
    "reworkedIn": "1.8.3",
    "speed": 17,
    "spread": 0.2,
    "movement": {
      "firing": 0.3
    },
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Hold fire to spin up the barrels and reach full firing speed. This mana-fed gun never overheats.",
          "th": "กดยิงค้างเพื่อเร่งการหมุนของลำกล้องจนยิงได้เต็มความเร็ว ปืนนี้ใช้มานาและไม่มีอาการร้อนเกิน"
        },
        {
          "en": "While firing, your movement speed is reduced by {slow}%.",
          "th": "ขณะยิง เคลื่อนที่ช้าลง {slow}%",
          "fields": {
            "slow": {
              "path": "movement.firing",
              "format": "percentReduction",
              "tone": "penalty",
              "fallback": 0.3
            }
          },
          "tone": "penalty"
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
  "stormGrimoire": {
    "category": "MAGIC",
    "color": "#54a0ff",
    "damage": 10.5,
    "grip": "book",
    "handler": "storm",
    "heldRenderer": "vintageStormBook18",
    "icon": "☇",
    "id": "stormGrimoire",
    "mana": 7,
    "name": "STORM GRIMOIRE",
    "price": 74,
    "rarity": "rare",
    "rate": 650,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "{mana} mana writes a five-target chain in conductive blue ink. Lightning weakens by 18% each jump; illuminated seals reveal the exact path. Shock and brief stuns remain native.",
          "th": "ใช้ {mana} มานา สร้างสายฟ้าชิ่งผ่านศัตรูสูงสุด 5 ตัว ความเสียหายลดลง 18% ทุกครั้งที่ชิ่ง ตราเรืองแสงแสดงเส้นทางสายฟ้า พร้อมสร้าง Shock และ Stun ชั่วครู่",
          "fields": {
            "mana": {
              "path": "mana",
              "format": "number",
              "tone": "resource"
            }
          }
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
  "teslaRifle": {
    "category": "GUN",
    "color": "#70e6ff",
    "damage": 7.5,
    "handler": "tesla",
    "icon": "ϟ",
    "id": "teslaRifle",
    "name": "TESLA RIFLE",
    "price": 81,
    "rarity": "rare",
    "rate": 360,
    "speed": 18,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Every impact forks electricity into up to three nearby targets and briefly shocks the first.",
          "th": "เมื่อโดนแตกสายฟ้าหาศัตรูใกล้สูงสุดสามตัว และช็อตเป้าหมายแรกสั้น ๆ"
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
  "toyBlaster": {
    "category": "GUN",
    "color": "#ff7dbe",
    "damage": 2.4,
    "handler": "ammo185_toyBlaster",
    "icon": "✶",
    "id": "toyBlaster",
    "magazine": 12,
    "name": "TOY BLASTER",
    "price": 26,
    "rarity": "common",
    "rate": 245,
    "reloadMs": 1000,
    "speed": 13,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Foam stars bounce once and push enemies around. {magazine} rounds per star clip; R reloads. Empty clips refill automatically.",
          "th": "ดาวโฟมเด้งครั้งเดียวและผลักศัตรู บรรจุ {magazine} นัด กด R เติม หรือเติมอัตโนมัติเมื่อหมด",
          "fields": {
            "magazine": {
              "path": "magazine",
              "format": "integer",
              "tone": "resource"
            }
          }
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
          "en": "Reload time: {reload} seconds.",
          "th": "บรรจุกระสุน {reload} วินาที",
          "fields": {
            "reload": {
              "path": "reloadMs",
              "format": "secondsFromMs",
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
  "trafficCone": {
    "arc": 3.1,
    "category": "MELEE",
    "color": "#ff814a",
    "damage": 19,
    "handler": "melee",
    "icon": "▲",
    "id": "trafficCone",
    "name": "TRAFFIC CONE",
    "price": 112,
    "rarity": "epic",
    "rate": 630,
    "reach": 168,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A huge orange sweep with absurd launch power.",
          "th": "ฟาดสีส้มวงใหญ่พร้อมแรงเหวี่ยงมหาศาล"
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
  "vacuumCleaner": {
    "category": "GUN",
    "color": "#c7a6e8",
    "damage": 8.5,
    "handler": "vacuum",
    "icon": "◎",
    "id": "vacuumCleaner",
    "name": "VACUUM CLEANER",
    "price": 82,
    "rarity": "rare",
    "rate": 650,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Sucks enemies toward its nozzle, eats hostile projectiles, and recovers a little mana.",
          "th": "ดูดศัตรูเข้าหาหัวดูด กินกระสุนศัตรู และฟื้นมานาเล็กน้อย"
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
  "voidLantern": {
    "blast": 125,
    "category": "MAGIC",
    "color": "#8e44ad",
    "damage": 14,
    "handler": "vortex",
    "icon": "◌",
    "id": "voidLantern",
    "mana": 14,
    "name": "VOID LANTERN",
    "price": 78,
    "rarity": "rare",
    "rate": 850,
    "speed": 5,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "{mana} mana creates a crawling gravity orb that drags enemies inward before collapsing.",
          "th": "ใช้ {mana} มานาสร้างลูกแรงโน้มถ่วงคืบคลาน ดึงศัตรูเข้าก่อนยุบตัว",
          "fields": {
            "mana": {
              "path": "mana",
              "format": "number",
              "tone": "resource"
            }
          }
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
  "wifiRouter": {
    "category": "MAGIC",
    "color": "#74d5ff",
    "damage": 6.5,
    "handler": "router",
    "icon": "⌁",
    "id": "wifiRouter",
    "mana": 5,
    "name": "WI-FI ROUTER",
    "price": 80,
    "rarity": "rare",
    "rate": 590,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Connects up to four enemies with crackling lightning.",
          "th": "เชื่อมศัตรูสูงสุดสี่ตัวด้วยสายฟ้า"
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

DKContentData.define("ammunition", {
  "scrapNailer": {
    "capacity": 16,
    "reload": 1050,
    "label": "NAIL STRIP"
  }
});

DKContentData.define("ammunition", {
  "chalkBlaster": {
    "capacity": 8,
    "reload": 1100,
    "label": "CHALK PACK"
  }
});

DKContentData.define("ammunition", {
  "flarePistol": {
    "capacity": 3,
    "reload": 1100,
    "label": "FLARE RACK"
  }
});

DKContentData.define("ammunition", {
  "coilCarbine": {
    "capacity": 8,
    "reload": 1250,
    "label": "SLUG CLIP"
  }
});

DKContentData.define("ammunition", {
  "glassNeedler": {
    "capacity": 24,
    "reload": 1150,
    "label": "CRYSTAL CLIP"
  }
});

DKContentData.define("ammunition", {
  "prismRifle": {
    "capacity": 8,
    "reload": 1200,
    "label": "PRISM CLIP"
  }
});

DKContentData.define("ammunition", {
  "diceCannon": {
    "capacity": 12,
    "reload": 1300,
    "label": "DICE HOPPER"
  }
});

DKContentData.define("ammunition", {
  "phaseSmg": {
    "capacity": 30,
    "reload": 1400,
    "label": "PHASE CLIP"
  }
});

DKContentData.define("ammunition", {
  "pocketMortar": {
    "capacity": 3,
    "reload": 1450,
    "label": "SHELL RACK"
  }
});

DKContentData.define("ammunition", {
  "staplerGun": {
    "capacity": 16,
    "reload": 1050,
    "label": "STAPLE STRIP"
  }
});

DKContentData.define("ammunition", {
  "toyBlaster": {
    "capacity": 12,
    "reload": 1000,
    "label": "STAR CLIP"
  }
});

DKContentData.define("ammunition", {
  "cathedralBreacher": {
    "capacity": 4,
    "reload": 1450,
    "label": "FACET SHELLS"
  }
});

DKContentData.define("ammunition", {
  "fusewright": {
    "capacity": 12,
    "reload": 1250,
    "label": "RIVET STRIP"
  }
});

DKContentData.define("ammunition", {
  "kestrelLauncher": {
    "capacity": 3,
    "reload": 1600,
    "label": "ROCKET RACK"
  }
});

