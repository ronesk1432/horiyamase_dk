/* All items, accessories, relics, memories, and synergies */

/* === src/content/items/items.js === */
/* content/items/items.js — Core item definitions. */
'use strict';


DKContentData.define("items", {
  "alarmClock": {
    "icon": "◷",
    "id": "alarmClock",
    "name": "ALARM CLOCK",
    "price": 81,
    "rarity": "rare",
    "unique": true,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Every 7 seconds, a nearby group is stunned by a loud ring.",
          "th": "ทุก 7 วินาที เสียงดังทำให้ศัตรูกลุ่มใกล้ติดสตัน"
        }
      ]
    }
  },
  "alchemist": {
    "id": "alchemist",
    "name": "ALCHEMIST",
    "price": 52,
    "rarity": "uncommon",
    "source": "item",
    "unique": true,
    "visual": "alchemist",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Burn, freeze, shock, and time effects deal 35% more damage.",
          "th": "เอฟเฟกต์เผาไหม้ แช่แข็ง ช็อต และเวลาทำดาเมจเพิ่ม 35%"
        }
      ]
    }
  },
  "armor": {
    "id": "armor",
    "name": "IRON SKIN",
    "price": 36,
    "rarity": "uncommon",
    "source": "item",
    "stackable": true,
    "visual": "armor",
    "bonuses": {
      "armor": 1
    },
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Gain +{value} armor per copy.",
          "th": "ได้รับเกราะเพิ่ม {value} ต่อชิ้น",
          "fields": {
            "value": {
              "path": "bonuses.armor",
              "format": "number",
              "tone": "buff"
            }
          }
        },
        {
          "en": "Each armor point reduces incoming damage.",
          "th": "เกราะแต่ละแต้มช่วยลดความเสียหายที่ได้รับ"
        }
      ]
    }
  },
  "bandageBox": {
    "icon": "",
    "id": "bandageBox",
    "name": "BANDAGE BOX",
    "price": 30,
    "rarity": "common",
    "source": "item",
    "stackable": true,
    "visual": "bandageBox",
    "bonuses": {
      "maxHp": 3,
      "restoreHp": 3
    },
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Gain +{value} maximum HP per copy.",
          "th": "ได้รับพลังชีวิตสูงสุดเพิ่ม {value} ต่อชิ้น",
          "fields": {
            "value": {
              "path": "bonuses.maxHp",
              "format": "number",
              "tone": "buff"
            }
          }
        },
        {
          "en": "Immediately restore {value} HP.",
          "th": "ฟื้นฟูพลังชีวิตทันที {value}",
          "fields": {
            "value": {
              "path": "bonuses.restoreHp",
              "format": "number",
              "tone": "resource"
            }
          }
        }
      ]
    }
  },
  "biomeScholar": {
    "id": "biomeScholar",
    "name": "BIOME SCHOLAR",
    "price": 82,
    "rarity": "rare",
    "source": "item",
    "unique": true,
    "visual": "biomeScholar",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Living room objects grant two Resonance marks instead of one.",
          "th": "ทำลายวัตถุประจำห้องได้พลังประจำเขตสองแต้มแทนหนึ่ง"
        }
      ]
    }
  },
  "bloodLedger": {
    "id": "bloodLedger",
    "name": "BLOOD LEDGER",
    "price": 40,
    "rarity": "rare",
    "source": "item",
    "unique": true,
    "visual": "bloodLedger",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "+35% coins, but enemies gain 18% max HP.",
          "th": "เหรียญ +35% แต่ศัตรูมีพลังชีวิตสูงสุดเพิ่ม 18%"
        }
      ]
    }
  },
  "boots": {
    "id": "boots",
    "name": "DUNGEON BOOTS",
    "price": 22,
    "rarity": "common",
    "source": "item",
    "stackable": true,
    "visual": "boots",
    "bonuses": {
      "speed": 0.07
    },
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Gain +{value}% movement speed per copy.",
          "th": "ได้รับความเร็วเคลื่อนที่เพิ่ม {value}% ต่อชิ้น",
          "fields": {
            "value": {
              "path": "bonuses.speed",
              "format": "percent",
              "tone": "buff"
            }
          }
        }
      ]
    }
  },
  "brickSock": {
    "icon": "▰",
    "id": "brickSock",
    "name": "BRICK IN A SOCK",
    "price": 50,
    "rarity": "uncommon",
    "unique": true,
    "bonuses": {
      "knockback": 0.55
    },
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Gain +{value}% knockback per copy.",
          "th": "ได้รับแรงผลักเพิ่ม {value}% ต่อชิ้น",
          "fields": {
            "value": {
              "path": "bonuses.knockback",
              "format": "percent",
              "tone": "buff"
            }
          }
        },
        {
          "en": "Every sixth direct melee hit briefly stuns its target.",
          "th": "ทุกการโจมตีประชิดที่โดนตรง ๆ ครั้งที่หกจะทำให้เป้าหมายชะงักสั้น ๆ"
        }
      ]
    }
  },
  "bubbleWrap": {
    "icon": "○",
    "id": "bubbleWrap",
    "name": "BUBBLE WRAP",
    "price": 72,
    "rarity": "rare",
    "unique": true,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Every 9 seconds, a hit loses 1 less armor and pops nearby enemies backward.",
          "th": "ทุก 9 วินาที การโจมตีที่รับเสียเกราะน้อยลง 1 และผลักศัตรูใกล้"
        }
      ]
    }
  },
  "calmMind": {
    "id": "calmMind",
    "name": "CALM MIND",
    "price": 36,
    "rarity": "common",
    "source": "item",
    "unique": true,
    "visual": "calmMind",
    "bonuses": {
      "maxMana": 20,
      "restoreMana": 20
    },
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Gain +{value} maximum mana per copy.",
          "th": "ได้รับมานาสูงสุดเพิ่ม {value} ต่อชิ้น",
          "fields": {
            "value": {
              "path": "bonuses.maxMana",
              "format": "number",
              "tone": "buff"
            }
          }
        },
        {
          "en": "Immediately restore {value} mana.",
          "th": "ฟื้นฟูมานาทันที {value}",
          "fields": {
            "value": {
              "path": "bonuses.restoreMana",
              "format": "number",
              "tone": "resource"
            }
          }
        },
        {
          "en": "Passive mana regeneration is also increased by 45%.",
          "th": "การฟื้นฟูมานาตามธรรมชาติเพิ่มขึ้นอีก 45%"
        }
      ]
    }
  },
  "cassettePlayer": {
    "icon": "♫",
    "id": "cassettePlayer",
    "name": "CASSETTE PLAYER",
    "price": 116,
    "rarity": "epic",
    "unique": true,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Floating weapon attack speed +8% per occupied slot; a full set also adds 12% damage.",
          "th": "อาวุธลอยโจมตีเร็วขึ้น 8% ต่อช่องที่ใช้ ครบชุดได้ดาเมจเพิ่ม 12%"
        }
      ]
    }
  },
  "channeling": {
    "id": "channeling",
    "name": "CHANNELING",
    "price": 50,
    "rarity": "rare",
    "source": "item",
    "stackable": true,
    "visual": "channeling",
    "bonuses": {
      "manaRegen": 0.25
    },
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Gain +{value}% mana regeneration per copy.",
          "th": "ได้รับการฟื้นฟูมานาเพิ่ม {value}% ต่อชิ้น",
          "fields": {
            "value": {
              "path": "bonuses.manaRegen",
              "format": "percent",
              "tone": "buff"
            }
          }
        }
      ]
    }
  },
  "closeQuarters": {
    "id": "closeQuarters",
    "name": "CLOSE QUARTERS",
    "price": 56,
    "rarity": "uncommon",
    "source": "item",
    "unique": true,
    "visual": "closeQuarters",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Melee hits shorten armor recovery and restore a small amount of armor.",
          "th": "โจมตีประชิดลดเวลาฟื้นเกราะและฟื้นเกราะเล็กน้อย"
        }
      ]
    }
  },
  "couponBook": {
    "icon": "%",
    "id": "couponBook",
    "name": "CRUMPLED COUPONS",
    "price": 28,
    "rarity": "common",
    "stackable": true,
    "bonuses": {
      "discountPurchaseLimit": 5,
      "purchaseDiscountFactor": 0.95
    },
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Each copy makes Armory prices 5% cheaper, up to 25%. Applies to remaining offers immediately.",
          "th": "แต่ละชิ้นลดราคาสินค้า 5% สูงสุด 25% ใช้กับข้อเสนอที่เหลือทันที"
        }
      ]
    }
  },
  "dashCapacitor": {
    "id": "dashCapacitor",
    "name": "DASH CAPACITOR",
    "price": 48,
    "rarity": "uncommon",
    "source": "item",
    "unique": true,
    "visual": "dashCapacitor",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Dashes leave a damaging lightning trail.",
          "th": "การพุ่งทิ้งแนวสายฟ้าสร้างดาเมจ"
        }
      ]
    }
  },
  "duckToy": {
    "icon": "",
    "id": "duckToy",
    "name": "DUCK TOY",
    "price": 124,
    "rarity": "legendary",
    "source": "item",
    "unique": true,
    "visual": "duckToy",
    "bonuses": {
      "dodge": 0.07,
      "speed": 0.07,
      "luck": 8
    },
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Gain +{value}% dodge chance per copy.",
          "th": "ได้รับโอกาสหลบหลีกเพิ่ม {value}% ต่อชิ้น",
          "fields": {
            "value": {
              "path": "bonuses.dodge",
              "format": "percent",
              "tone": "buff"
            }
          }
        },
        {
          "en": "Gain +{value}% movement speed per copy.",
          "th": "ได้รับความเร็วเคลื่อนที่เพิ่ม {value}% ต่อชิ้น",
          "fields": {
            "value": {
              "path": "bonuses.speed",
              "format": "percent",
              "tone": "buff"
            }
          }
        },
        {
          "en": "Gain +{value} luck per copy.",
          "th": "ได้รับโชคเพิ่ม {value} ต่อชิ้น",
          "fields": {
            "value": {
              "path": "bonuses.luck",
              "format": "number",
              "tone": "buff"
            }
          }
        },
        {
          "en": "When a hit would leave you at {threshold}% HP or lower, cancel its HP damage, clear nearby hostile shots, and push enemies away.",
          "th": "เมื่อการโจมตีจะทำให้พลังชีวิตเหลือไม่เกิน {threshold}% จะยกเลิกความเสียหายต่อพลังชีวิต ลบกระสุนศัตรูใกล้ตัว และผลักศัตรูออกไป",
          "fields": {
            "threshold": {
              "path": "rules.0.threshold",
              "format": "percent",
              "tone": "condition",
              "fallback": 0.35
            }
          }
        },
        {
          "en": "Then gain {speed}% movement speed for {duration} seconds. Emergency Quack has an {cooldown}-second cooldown.",
          "th": "จากนั้นความเร็วเคลื่อนที่เพิ่ม {speed}% เป็นเวลา {duration} วินาที เสียงเป็ดฉุกเฉินมีคูลดาวน์ {cooldown} วินาที",
          "fields": {
            "speed": {
              "path": "rules.0.effects.1.value",
              "format": "percentIncrease",
              "tone": "buff",
              "fallback": 1.35
            },
            "duration": {
              "path": "rules.0.effects.1.durationFrames",
              "format": "secondsFromFrames",
              "tone": "condition",
              "fallback": 150
            },
            "cooldown": {
              "path": "rules.0.cooldownFrames",
              "format": "secondsFromFrames",
              "tone": "condition",
              "fallback": 1080
            }
          }
        }
      ]
    },
    "rules": [
      {
        "id": "emergencyQuack",
        "event": "healthFallsBelow",
        "phase": "beforeHit",
        "threshold": 0.35,
        "cooldownFrames": 1080,
        "cooldownField": "cooldown",
        "effects": [
          {
            "type": "cancelHpDamage"
          },
          {
            "type": "temporaryMultiplier",
            "field": "itemSpeedMultiplier",
            "value": 1.35,
            "durationFrames": 150,
            "durationField": "sprint"
          },
          {
            "type": "invulnerability",
            "frames": 54
          },
          {
            "type": "clearProjectiles",
            "radius": 260
          },
          {
            "type": "pushEnemies",
            "radius": 235,
            "distance": 72,
            "stunFrames": 38
          },
          {
            "type": "duckQuackVisual"
          }
        ]
      }
    ]
  },
  "eliteHunt": {
    "id": "eliteHunt",
    "name": "ELITE HUNT",
    "price": 38,
    "rarity": "rare",
    "source": "item",
    "unique": true,
    "visual": "eliteHunt",
    "bonuses": {
      "luck": 20
    },
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Gain +{value} luck per copy.",
          "th": "ได้รับโชคเพิ่ม {value} ต่อชิ้น",
          "fields": {
            "value": {
              "path": "bonuses.luck",
              "format": "number",
              "tone": "buff"
            }
          }
        },
        {
          "en": "Elite enemies appear much more often.",
          "th": "ศัตรูระดับอีลิทปรากฏบ่อยขึ้นมาก"
        }
      ]
    }
  },
  "energyDrink": {
    "icon": "",
    "id": "energyDrink",
    "name": "ENERGY DRINK",
    "price": 40,
    "rarity": "uncommon",
    "source": "item",
    "stackable": true,
    "visual": "energyDrink",
    "bonuses": {
      "speed": 0.08,
      "attackSpeed": 0.08
    },
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Gain +{value}% movement speed per copy.",
          "th": "ได้รับความเร็วเคลื่อนที่เพิ่ม {value}% ต่อชิ้น",
          "fields": {
            "value": {
              "path": "bonuses.speed",
              "format": "percent",
              "tone": "buff"
            }
          }
        },
        {
          "en": "Gain +{value}% attack speed per copy.",
          "th": "ได้รับความเร็วโจมตีเพิ่ม {value}% ต่อชิ้น",
          "fields": {
            "value": {
              "path": "bonuses.attackSpeed",
              "format": "percent",
              "tone": "buff"
            }
          }
        }
      ]
    }
  },
  "evasion": {
    "id": "evasion",
    "name": "SHADOW STEP",
    "price": 54,
    "rarity": "rare",
    "source": "item",
    "stackable": true,
    "visual": "evasion",
    "bonuses": {
      "dodge": 0.06
    },
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Gain +{value}% dodge chance per copy.",
          "th": "ได้รับโอกาสหลบหลีกเพิ่ม {value}% ต่อชิ้น",
          "fields": {
            "value": {
              "path": "bonuses.dodge",
              "format": "percent",
              "tone": "buff"
            }
          }
        }
      ]
    }
  },
  "executioner": {
    "id": "executioner",
    "name": "EXECUTIONER",
    "price": 72,
    "rarity": "rare",
    "source": "item",
    "unique": true,
    "visual": "executioner",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "+40% damage to enemies below 25% HP.",
          "th": "ดาเมจ +40% ต่อศัตรูที่พลังชีวิตต่ำกว่า 25%"
        }
      ]
    }
  },
  "focus": {
    "id": "focus",
    "name": "FOCUS LENS",
    "price": 34,
    "rarity": "uncommon",
    "source": "item",
    "stackable": true,
    "visual": "focus",
    "bonuses": {
      "crit": 0.07
    },
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Gain +{value}% critical chance per copy.",
          "th": "ได้รับโอกาสคริติคอลเพิ่ม {value}% ต่อชิ้น",
          "fields": {
            "value": {
              "path": "bonuses.crit",
              "format": "percent",
              "tone": "buff"
            }
          }
        }
      ]
    }
  },
  "garlicBread": {
    "icon": "◒",
    "id": "garlicBread",
    "name": "GARLIC BREAD",
    "price": 48,
    "rarity": "uncommon",
    "unique": true,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Every seventh kill heals 1 HP; burn damage also nourishes you a little.",
          "th": "กำจัดศัตรูครบทุก 7 ตัว ฟื้นฟูพลังชีวิต 1 หน่วย ความเสียหายจาก Burn ช่วยฟื้นฟูพลังชีวิตเล็กน้อยด้วย"
        }
      ]
    }
  },
  "glassOath": {
    "id": "glassOath",
    "name": "GLASS OATH",
    "price": 44,
    "rarity": "epic",
    "source": "item",
    "unique": true,
    "visual": "glassOath",
    "bonuses": {
      "minimumMaxHp": 4,
      "maxHpPenalty": 3
    },
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "+32% damage, but lose 3 max HP.",
          "th": "ดาเมจ +32% แต่เสียพลังชีวิตสูงสุด 3"
        }
      ]
    }
  },
  "glitterBomb": {
    "icon": "✦",
    "id": "glitterBomb",
    "name": "GLITTER BOMB",
    "price": 79,
    "rarity": "rare",
    "unique": true,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Every fifth kill bursts into bright shrapnel around the victim.",
          "th": "กำจัดศัตรูครบทุก 5 ตัว จะเกิดระเบิดประกายแสงรอบศัตรูตัวสุดท้าย"
        }
      ]
    }
  },
  "goofyGlasses": {
    "icon": "",
    "id": "goofyGlasses",
    "name": "GOOFY GLASSES",
    "price": 58,
    "rarity": "rare",
    "source": "item",
    "stackable": true,
    "visual": "goofyGlasses",
    "bonuses": {
      "crit": 0.09,
      "luck": 10
    },
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Gain +{value}% critical chance per copy.",
          "th": "ได้รับโอกาสคริติคอลเพิ่ม {value}% ต่อชิ้น",
          "fields": {
            "value": {
              "path": "bonuses.crit",
              "format": "percent",
              "tone": "buff"
            }
          }
        },
        {
          "en": "Gain +{value} luck per copy.",
          "th": "ได้รับโชคเพิ่ม {value} ต่อชิ้น",
          "fields": {
            "value": {
              "path": "bonuses.luck",
              "format": "number",
              "tone": "buff"
            }
          }
        }
      ]
    }
  },
  "gunslinger": {
    "id": "gunslinger",
    "name": "GUNSLINGER SCRIPT",
    "price": 55,
    "rarity": "uncommon",
    "source": "item",
    "unique": true,
    "visual": "gunslinger",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Every fifth Gun trigger adds two free angled rounds.",
          "th": "ยิงปืนครบทุก 5 ครั้ง จะยิงกระสุนเพิ่มอีก 2 นัดในแนวเฉียงโดยไม่เสียกระสุนเพิ่ม"
        }
      ]
    }
  },
  "hasteCovenant": {
    "id": "hasteCovenant",
    "name": "HASTE COVENANT",
    "price": 42,
    "rarity": "epic",
    "source": "item",
    "unique": true,
    "visual": "hasteCovenant",
    "bonuses": {
      "speed": 0.14,
      "attackSpeed": 0.14
    },
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Gain +{value}% movement speed per copy.",
          "th": "ได้รับความเร็วเคลื่อนที่เพิ่ม {value}% ต่อชิ้น",
          "fields": {
            "value": {
              "path": "bonuses.speed",
              "format": "percent",
              "tone": "buff"
            }
          }
        },
        {
          "en": "Gain +{value}% attack speed per copy.",
          "th": "ได้รับความเร็วโจมตีเพิ่ม {value}% ต่อชิ้น",
          "fields": {
            "value": {
              "path": "bonuses.attackSpeed",
              "format": "percent",
              "tone": "buff"
            }
          }
        },
        {
          "en": "Enemy projectiles move 15% faster.",
          "th": "กระสุนของศัตรูเคลื่อนที่เร็วขึ้น 15%",
          "tone": "penalty"
        }
      ]
    }
  },
  "luck": {
    "id": "luck",
    "name": "GILDED DICE",
    "price": 38,
    "rarity": "uncommon",
    "source": "item",
    "stackable": true,
    "visual": "luck",
    "bonuses": {
      "luck": 12
    },
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Gain +{value} luck per copy.",
          "th": "ได้รับโชคเพิ่ม {value} ต่อชิ้น",
          "fields": {
            "value": {
              "path": "bonuses.luck",
              "format": "number",
              "tone": "buff"
            }
          }
        }
      ]
    }
  },
  "lunchbox": {
    "icon": "▣",
    "id": "lunchbox",
    "name": "TIN LUNCHBOX",
    "price": 31,
    "rarity": "common",
    "stackable": true,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Every fifth kill restores 9 mana per copy.",
          "th": "กำจัดศัตรูครบทุก 5 ตัว ฟื้นฟูมานา 9 หน่วยต่อไอเทม 1 ชิ้น"
        }
      ]
    }
  },
  "magnet": {
    "id": "magnet",
    "name": "COIN MAGNET",
    "price": 24,
    "rarity": "common",
    "source": "item",
    "stackable": true,
    "visual": "magnet",
    "bonuses": {
      "coin": 0.08
    },
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Gain +{value}% coins from enemies per copy.",
          "th": "ได้รับเหรียญจากศัตรูเพิ่ม {value}% ต่อชิ้น",
          "fields": {
            "value": {
              "path": "bonuses.coin",
              "format": "percent",
              "tone": "buff"
            }
          }
        },
        {
          "en": "Coins already fly to you automatically; this changes coin income, not pickup range.",
          "th": "เหรียญจะบินเข้าหาคุณอัตโนมัติอยู่แล้ว ผลนี้เพิ่มรายได้เหรียญ ไม่ได้เพิ่มระยะเก็บ"
        }
      ]
    }
  },
  "manaShield": {
    "id": "manaShield",
    "name": "MANA SHIELD",
    "price": 80,
    "rarity": "rare",
    "source": "item",
    "unique": true,
    "visual": "manaShield",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Spend 40 mana to absorb half of an incoming hit, up to 2 damage. Recharges in 6 seconds; the remaining damage hits armor and life normally.",
          "th": "ใช้มานา 40 หน่วยเพื่อลดความเสียหายที่ได้รับครึ่งหนึ่ง สูงสุด 2 หน่วยต่อครั้ง คูลดาวน์ 6 วินาที ความเสียหายที่เหลือจะหักเกราะและพลังชีวิตตามปกติ"
        }
      ]
    }
  },
  "manaWell": {
    "id": "manaWell",
    "name": "MANA WELL",
    "price": 36,
    "rarity": "uncommon",
    "source": "item",
    "stackable": true,
    "visual": "manaWell",
    "bonuses": {
      "maxMana": 20,
      "restoreMana": 20
    },
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Gain +{value} maximum mana per copy.",
          "th": "ได้รับมานาสูงสุดเพิ่ม {value} ต่อชิ้น",
          "fields": {
            "value": {
              "path": "bonuses.maxMana",
              "format": "number",
              "tone": "buff"
            }
          }
        },
        {
          "en": "Immediately restore {value} mana.",
          "th": "ฟื้นฟูมานาทันที {value}",
          "fields": {
            "value": {
              "path": "bonuses.restoreMana",
              "format": "number",
              "tone": "resource"
            }
          }
        }
      ]
    }
  },
  "miniFridge": {
    "icon": "▣",
    "id": "miniFridge",
    "name": "MINI FRIDGE",
    "price": 147,
    "rarity": "legendary",
    "unique": true,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Every 10 seconds while below half HP, dispenses a healing snack and chills the closest foe.",
          "th": "ทุก 10 วินาทีเมื่อพลังชีวิตต่ำกว่าครึ่ง ปล่อยอาหารฟื้นฟูพลังชีวิตและทำให้ศัตรูใกล้สุดหนาวเย็น"
        }
      ]
    }
  },
  "muscle": {
    "id": "muscle",
    "name": "RAW POWER",
    "price": 26,
    "rarity": "common",
    "source": "item",
    "stackable": true,
    "visual": "muscle",
    "bonuses": {
      "damage": 0.1
    },
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Gain +{value}% damage per copy.",
          "th": "ได้รับความเสียหายเพิ่ม {value}% ต่อชิ้น",
          "fields": {
            "value": {
              "path": "bonuses.damage",
              "format": "percent",
              "tone": "buff"
            }
          }
        }
      ]
    }
  },
  "orbitingWard": {
    "id": "orbitingWard",
    "name": "ORBITING WARD",
    "price": 78,
    "rarity": "rare",
    "source": "item",
    "unique": true,
    "visual": "orbitingWard",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A permanent ward circles you, blocking bullets and hurting foes.",
          "th": "ยันต์ถาวรวนรอบตัว ป้องกันกระสุนและทำดาเมจศัตรู"
        }
      ]
    }
  },
  "partyHorn": {
    "icon": "♫",
    "id": "partyHorn",
    "name": "PARTY HORN",
    "price": 76,
    "rarity": "rare",
    "unique": true,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Every sixth kill plays a shock burst through up to three nearby enemies.",
          "th": "กำจัดศัตรูครบทุก 6 ตัว จะเกิดระเบิด Shock ชิ่งผ่านศัตรูใกล้เคียงสูงสุด 3 ตัว"
        }
      ]
    }
  },
  "phoenixSigil": {
    "id": "phoenixSigil",
    "name": "PHOENIX SIGIL",
    "price": 112,
    "rarity": "epic",
    "source": "item",
    "unique": true,
    "visual": "phoenixSigil",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Revive once at 40% HP and burn nearby enemies.",
          "th": "คืนชีพหนึ่งครั้งด้วยเลือด 40% และเผาศัตรูใกล้เคียง"
        }
      ]
    }
  },
  "pizzaParty": {
    "icon": "◴",
    "id": "pizzaParty",
    "name": "PIZZA PARTY",
    "price": 115,
    "rarity": "epic",
    "unique": true,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "At the start of each wave heal 2, then deal 20% extra damage for 5 seconds.",
          "th": "เริ่มแต่ละระลอกฟื้นฟูพลังชีวิต 2 และทำดาเมจเพิ่ม 20% นาน 5 วินาที"
        }
      ]
    }
  },
  "pocketFan": {
    "icon": "❋",
    "id": "pocketFan",
    "name": "POCKET FAN",
    "price": 55,
    "rarity": "uncommon",
    "unique": true,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Every 3 seconds, a gust shoves nearby enemies and clears a few hostile bullets.",
          "th": "ทุก 3 วินาที ลมผลักศัตรูใกล้และล้างกระสุนฝ่ายศัตรูบางส่วน"
        }
      ]
    }
  },
  "printerInk": {
    "icon": "▤",
    "id": "printerInk",
    "name": "PRINTER INK",
    "price": 72,
    "rarity": "rare",
    "unique": true,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Critical hits stain enemies with poison. Its internal timer prevents spam.",
          "th": "การโจมตีคริติคอลทำให้ศัตรูติด Poison มีคูลดาวน์ของเอฟเฟกต์เพื่อจำกัดการเกิดซ้ำ"
        }
      ]
    }
  },
  "redSneakers": {
    "icon": "",
    "id": "redSneakers",
    "name": "RED SNEAKERS",
    "price": 42,
    "rarity": "uncommon",
    "source": "item",
    "stackable": true,
    "visual": "redSneakers",
    "bonuses": {
      "speed": 0.12,
      "dodge": 0.03
    },
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Gain +{value}% movement speed per copy.",
          "th": "ได้รับความเร็วเคลื่อนที่เพิ่ม {value}% ต่อชิ้น",
          "fields": {
            "value": {
              "path": "bonuses.speed",
              "format": "percent",
              "tone": "buff"
            }
          }
        },
        {
          "en": "Gain +{value}% dodge chance per copy.",
          "th": "ได้รับโอกาสหลบหลีกเพิ่ม {value}% ต่อชิ้น",
          "fields": {
            "value": {
              "path": "bonuses.dodge",
              "format": "percent",
              "tone": "buff"
            }
          }
        }
      ]
    }
  },
  "reflex": {
    "id": "reflex",
    "name": "QUICK HANDS",
    "price": 25,
    "rarity": "common",
    "source": "item",
    "stackable": true,
    "visual": "reflex",
    "bonuses": {
      "attackSpeed": 0.09
    },
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Gain +{value}% attack speed per copy.",
          "th": "ได้รับความเร็วโจมตีเพิ่ม {value}% ต่อชิ้น",
          "fields": {
            "value": {
              "path": "bonuses.attackSpeed",
              "format": "percent",
              "tone": "buff"
            }
          }
        }
      ]
    }
  },
  "resonanceFork": {
    "expansion": "1.7.2",
    "icon": "",
    "id": "resonanceFork",
    "inspiration": "Tesla Coil / chain-hit utility",
    "name": "RESONANCE FORK",
    "originalDesign": true,
    "price": 82,
    "rarity": "rare",
    "source": "https://deadcells.wiki.gg/wiki/Tesla_Coil",
    "unique": false,
    "visual": "resonanceFork",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Hit three different enemies within two seconds to ring a resonant chord. The third hit sends a damaging, stunning soundwave through nearby foes. Extra copies widen the wave; 1.5-second cooldown.",
          "th": "โจมตีศัตรูต่างตัวครบสามตัวใน 2 วินาที ครั้งที่สามปล่อยคลื่นเสียงทำดาเมจและสตันศัตรูใกล้ ไอเทมซ้ำเพิ่มขนาดคลื่น คูลดาวน์ 1.5 วินาที"
        }
      ]
    }
  },
  "scavenger": {
    "id": "scavenger",
    "name": "SCAVENGER",
    "price": 34,
    "rarity": "common",
    "source": "item",
    "unique": true,
    "visual": "scavenger",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Armory purchases heal 1 HP; elites drop two extra coins.",
          "th": "ซื้อสินค้าในร้านฟื้นฟูพลังชีวิต 1 ศัตรูชั้นยอดให้เหรียญเพิ่มสองเหรียญ"
        }
      ]
    }
  },
  "shoppingCart": {
    "icon": "▥",
    "id": "shoppingCart",
    "name": "SHOPPING CART",
    "price": 34,
    "rarity": "common",
    "unique": true,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Every eighth kill drops 2 extra flying coins and grants a short speed burst.",
          "th": "กำจัดศัตรูครบทุก 8 ตัว ได้เหรียญเพิ่ม 2 เหรียญ พร้อมเพิ่มความเร็วเคลื่อนที่ชั่วครู่"
        }
      ]
    }
  },
  "spareBattery": {
    "icon": "",
    "id": "spareBattery",
    "name": "SPARE BATTERY",
    "price": 44,
    "rarity": "uncommon",
    "source": "item",
    "stackable": true,
    "visual": "spareBattery",
    "bonuses": {
      "maxMana": 18,
      "restoreMana": 18,
      "manaRegen": 0.12
    },
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Gain +{value} maximum mana per copy.",
          "th": "ได้รับมานาสูงสุดเพิ่ม {value} ต่อชิ้น",
          "fields": {
            "value": {
              "path": "bonuses.maxMana",
              "format": "number",
              "tone": "buff"
            }
          }
        },
        {
          "en": "Gain +{value}% mana regeneration per copy.",
          "th": "ได้รับการฟื้นฟูมานาเพิ่ม {value}% ต่อชิ้น",
          "fields": {
            "value": {
              "path": "bonuses.manaRegen",
              "format": "percent",
              "tone": "buff"
            }
          }
        },
        {
          "en": "Immediately restore {value} mana.",
          "th": "ฟื้นฟูมานาทันที {value}",
          "fields": {
            "value": {
              "path": "bonuses.restoreMana",
              "format": "number",
              "tone": "resource"
            }
          }
        }
      ]
    }
  },
  "spellEcho": {
    "id": "spellEcho",
    "name": "SPELL ECHO",
    "price": 79,
    "rarity": "rare",
    "source": "item",
    "unique": true,
    "visual": "spellEcho",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Every sixth Magic cast repeats at 55% power without paying mana.",
          "th": "ร่ายเวททุกครั้งที่หกซ้ำที่พลัง 55% โดยไม่ใช้มานา"
        }
      ]
    }
  },
  "stick": {
    "icon": "",
    "id": "stick",
    "name": "STICK",
    "price": 30,
    "rarity": "common",
    "source": "item",
    "stackable": true,
    "visual": "stick",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A stubborn stick floats beside you and automatically jabs the nearest enemy once per second. Each copy adds another stick.",
          "th": "กิ่งไม้ลอยข้างตัว แทงศัตรูใกล้สุดอัตโนมัติทุกวินาที แต่ละชิ้นเพิ่มกิ่งไม้อีกหนึ่ง"
        }
      ]
    }
  },
  "stickerPack": {
    "icon": "",
    "id": "stickerPack",
    "name": "STICKER PACK",
    "price": 26,
    "rarity": "common",
    "source": "item",
    "stackable": true,
    "visual": "stickerPack",
    "bonuses": {
      "luck": 8,
      "speed": 0.02
    },
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Gain +{value} luck per copy.",
          "th": "ได้รับโชคเพิ่ม {value} ต่อชิ้น",
          "fields": {
            "value": {
              "path": "bonuses.luck",
              "format": "number",
              "tone": "buff"
            }
          }
        },
        {
          "en": "Gain +{value}% movement speed per copy.",
          "th": "ได้รับความเร็วเคลื่อนที่เพิ่ม {value}% ต่อชิ้น",
          "fields": {
            "value": {
              "path": "bonuses.speed",
              "format": "percent",
              "tone": "buff"
            }
          }
        }
      ]
    }
  },
  "toyRobot": {
    "icon": "▣",
    "id": "toyRobot",
    "name": "TOY ROBOT",
    "price": 155,
    "rarity": "legendary",
    "unique": true,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A tiny helper fires a homing spark at the nearest enemy every 2 seconds.",
          "th": "ผู้ช่วยจิ๋วยิงประกายติดตามใส่ศัตรูใกล้สุดทุก 2 วินาที"
        }
      ]
    }
  },
  "vampirism": {
    "id": "vampirism",
    "name": "VAMPIRISM",
    "price": 58,
    "rarity": "rare",
    "source": "item",
    "stackable": true,
    "visual": "vampirism",
    "bonuses": {
      "lifesteal": 0.015
    },
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Direct hits heal you for {heal}% of damage dealt, with a shared {cooldown}-second healing cooldown. Extra copies increase healing, not trigger frequency.",
          "th": "เมื่อโจมตีโดนโดยตรง จะฟื้นพลังชีวิตเท่ากับ {heal}% ของความเสียหายที่ทำได้ โดยใช้คูลดาวน์การฟื้นร่วมกัน {cooldown} วินาที การมีหลายชิ้นเพิ่มปริมาณฟื้น ไม่ได้ทำให้เกิดถี่ขึ้น",
          "fields": {
            "heal": {
              "path": "bonuses.lifesteal",
              "format": "percent",
              "tone": "resource"
            },
            "cooldown": {
              "path": "data.game.combat.vampirismCooldownMs",
              "format": "secondsFromMs",
              "tone": "condition"
            }
          }
        }
      ]
    }
  },
  "velcroGloves": {
    "icon": "✱",
    "id": "velcroGloves",
    "name": "VELCRO GLOVES",
    "price": 108,
    "rarity": "epic",
    "unique": true,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Each 12th direct hit pulls the victim toward you and slows it.",
          "th": "โจมตีตรงทุกครั้งที่ 12 ดึงเหยื่อเข้าหาและลดความเร็ว"
        }
      ]
    }
  },
  "vitality": {
    "id": "vitality",
    "name": "VITALITY",
    "price": 24,
    "rarity": "common",
    "source": "item",
    "stackable": true,
    "visual": "vitality",
    "bonuses": {
      "maxHp": 2,
      "restoreHp": 2
    },
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Gain +{value} maximum HP per copy.",
          "th": "ได้รับพลังชีวิตสูงสุดเพิ่ม {value} ต่อชิ้น",
          "fields": {
            "value": {
              "path": "bonuses.maxHp",
              "format": "number",
              "tone": "buff"
            }
          }
        },
        {
          "en": "Immediately restore {value} HP.",
          "th": "ฟื้นฟูพลังชีวิตทันที {value}",
          "fields": {
            "value": {
              "path": "bonuses.restoreHp",
              "format": "number",
              "tone": "resource"
            }
          }
        }
      ]
    }
  },
  "wayfarerCompass": {
    "expansion": "1.7.2",
    "icon": "",
    "id": "wayfarerCompass",
    "inspiration": "Potion of Return",
    "name": "WAYFARER’S COMPASS",
    "originalDesign": true,
    "price": 56,
    "rarity": "uncommon",
    "source": "https://terraria.wiki.gg/wiki/Potion_of_Return",
    "unique": false,
    "visual": "wayfarerCompass",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Dashing leaves a glowing return mark for three seconds. Step back onto it after the dash to recover 6 mana and a little life. Extra copies widen the mark and restore more mana; one mark at a time.",
          "th": "พุ่งแล้วทิ้งเครื่องหมายหวนกลับ 3 วินาที เดินกลับเหยียบหลังพุ่งเพื่อฟื้นมานา 6 และเลือดเล็กน้อย ไอเทมซ้ำเพิ่มขนาดและมานาที่ฟื้น มีพร้อมกันหนึ่งรอย"
        }
      ]
    }
  },
  "whoopeeCushion": {
    "icon": "◉",
    "id": "whoopeeCushion",
    "name": "WHOOPIE CUSHION",
    "price": 110,
    "rarity": "epic",
    "unique": true,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Once every 12 seconds, taking damage releases a poisonous knockback blast.",
          "th": "ทุก 12 วินาที การรับดาเมจปล่อยระเบิดพิษผลักศัตรู"
        }
      ]
    }
  },
  "windupKey": {
    "icon": "⌕",
    "id": "windupKey",
    "name": "WIND-UP KEY",
    "price": 50,
    "rarity": "uncommon",
    "stackable": true,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Floating weapons recover 20% faster. Each copy adds another 12%.",
          "th": "อาวุธลอยกลับมาโจมตีได้เร็วขึ้น 20% แต่ละชิ้นที่มีเพิ่มจะช่วยให้เร็วขึ้นอีก 12%"
        }
      ]
    }
  },
  "wrench": {
    "icon": "",
    "id": "wrench",
    "name": "LUCKY WRENCH",
    "price": 60,
    "rarity": "rare",
    "source": "item",
    "stackable": true,
    "visual": "wrench",
    "bonuses": {
      "damage": 0.12,
      "armor": 1
    },
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Gain +{value}% damage per copy.",
          "th": "ได้รับความเสียหายเพิ่ม {value}% ต่อชิ้น",
          "fields": {
            "value": {
              "path": "bonuses.damage",
              "format": "percent",
              "tone": "buff"
            }
          }
        },
        {
          "en": "Gain +{value} armor per copy.",
          "th": "ได้รับเกราะเพิ่ม {value} ต่อชิ้น",
          "fields": {
            "value": {
              "path": "bonuses.armor",
              "format": "number",
              "tone": "buff"
            }
          }
        }
      ]
    }
  }
});

/* === src/content/items/accessories-and-relics.js === */
/* Accessories and relics content */

/* --- src/content/items/accessories.js --- */
/* content/items/accessories.js — data, mechanics, and static art belong to this content family. */
'use strict';

DKContentData.define("items", {
  "blizzardBottle": {
    "expansion": "1.7.1",
    "icon": "",
    "id": "blizzardBottle",
    "inspiration": "Blizzard in a Bottle",
    "name": "BLIZZARD IN A BOTTLE",
    "price": 73,
    "rarity": "rare",
    "source": "https://terraria.wiki.gg/wiki/Blizzard_in_a_Bottle",
    "unique": true,
    "visual": "blizzardBottle",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Every dash lays three beautiful snow wakes. They linger for 1.9 seconds, chilling and lightly hurting enemies that chase across them.",
          "th": "ทุกการพุ่งทิ้งรอยหิมะสามแนว อยู่ 1.9 วินาที ทำให้ศัตรูที่ไล่ตามหนาวเย็นและเสียเลือดเล็กน้อย"
        }
      ]
    }
  },
  "celestialMagnet": {
    "expansion": "1.7.1",
    "icon": "",
    "id": "celestialMagnet",
    "inspiration": "Celestial Magnet",
    "name": "CELESTIAL MAGNET",
    "price": 55,
    "rarity": "uncommon",
    "source": "https://terraria.wiki.gg/wiki/Celestial_Magnet",
    "unique": true,
    "visual": "celestialMagnet",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Mana stars fly to you 50% faster. Every third collected star releases a bright pulse that restores 12 extra mana. Pairs well with costly magic.",
          "th": "ดาวมานาบินมาหาเร็วขึ้น 50% เก็บทุกดวงที่สามปล่อยคลื่นฟื้นมานาเพิ่ม 12 เหมาะกับเวทใช้มานาสูง"
        }
      ]
    }
  },
  "cloudBottle": {
    "expansion": "1.7.1",
    "icon": "",
    "id": "cloudBottle",
    "inspiration": "Cloud in a Bottle",
    "name": "CLOUD IN A BOTTLE",
    "price": 52,
    "rarity": "uncommon",
    "source": "https://terraria.wiki.gg/wiki/Cloud_in_a_Bottle",
    "stackable": true,
    "unique": false,
    "visual": "cloudBottle",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Each bottle adds one cloud dash after your normal dash. One bottle: normal + cloud; two: normal + cloud + cloud. Tap again near the end to chain smoothly. The chain resets after the normal 2.5-second recharge.",
          "th": "แต่ละขวดเพิ่มการพุ่งเมฆหนึ่งครั้งต่อจากพุ่งปกติ แตะซ้ำใกล้จบเพื่อต่อเนื่อง ชุดพุ่งรีเซ็ตหลังคูลดาวน์ปกติ 2.5 วินาที"
        }
      ]
    }
  },
  "frogLeg": {
    "expansion": "1.7.1",
    "icon": "",
    "id": "frogLeg",
    "inspiration": "Frog Leg",
    "name": "FROG LEG",
    "price": 48,
    "rarity": "uncommon",
    "source": "https://terraria.wiki.gg/wiki/Frog_Leg",
    "unique": true,
    "visual": "frogLeg",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A springy leap: dashes travel 15% farther and the chain recovers 20% faster. Green landing sparks make the longer hop easy to read.",
          "th": "พุ่งไกลขึ้น 15% และฟื้นชุดพุ่งเร็วขึ้น 20% ประกายเขียวตอนลงพื้นแสดงระยะกระโดด"
        }
      ]
    }
  },
  "honeyComb": {
    "expansion": "1.7.1",
    "icon": "",
    "id": "honeyComb",
    "inspiration": "Honey Comb",
    "name": "HONEY COMB",
    "price": 72,
    "rarity": "rare",
    "source": "https://terraria.wiki.gg/wiki/Honey_Comb",
    "unique": true,
    "visual": "honeyComb",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Taking damage releases three seeking bees and bathes you in golden honey, healing 1 HP over 5 seconds. This protection can trigger every 9 seconds.",
          "th": "รับดาเมจแล้วปล่อยผึ้งติดตามสามตัวและเคลือบน้ำผึ้ง ฟื้นฟูพลังชีวิต 1 ใน 5 วินาที เกิดได้ทุก 9 วินาที"
        }
      ]
    }
  },
  "magiluminescence": {
    "expansion": "1.7.1",
    "icon": "",
    "id": "magiluminescence",
    "inspiration": "Magiluminescence",
    "name": "MAGILUMINESCENCE",
    "price": 54,
    "rarity": "uncommon",
    "source": "https://terraria.wiki.gg/wiki/Magiluminescence",
    "unique": true,
    "visual": "magiluminescence",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Keep moving to build up to 18% extra speed in one second. Stopping gently drains momentum. A warm topaz halo glows brighter as you accelerate.",
          "th": "เดินต่อเนื่อง 1 วินาทีเพื่อสะสมความเร็วสูงสุด 18% หยุดแล้วค่อย ๆ ลด รัศมีโทแพซอุ่นสว่างตามความเร็ว"
        }
      ]
    }
  },
  "manaFlower": {
    "expansion": "1.7.1",
    "icon": "",
    "id": "manaFlower",
    "inspiration": "Mana Flower",
    "name": "MANA FLOWER",
    "price": 75,
    "rarity": "rare",
    "source": "https://terraria.wiki.gg/wiki/Mana_Flower",
    "unique": true,
    "visual": "manaFlower",
    "bonuses": {
      "manaRegen": 0.08
    },
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Gain +{value}% mana regeneration per copy.",
          "th": "ได้รับการฟื้นฟูมานาเพิ่ม {value}% ต่อชิ้น",
          "fields": {
            "value": {
              "path": "bonuses.manaRegen",
              "format": "percent",
              "tone": "buff"
            }
          }
        },
        {
          "en": "When mana falls below 15%, restore 45 mana automatically. This can happen once every 12 seconds.",
          "th": "เมื่อมานาต่ำกว่า 15% จะฟื้นมานา 45 อัตโนมัติ เกิดได้หนึ่งครั้งทุก 12 วินาที"
        }
      ]
    }
  },
  "sandstormBottle": {
    "expansion": "1.7.1",
    "icon": "",
    "id": "sandstormBottle",
    "inspiration": "Sandstorm in a Bottle",
    "name": "SANDSTORM IN A BOTTLE",
    "price": 74,
    "rarity": "rare",
    "source": "https://terraria.wiki.gg/wiki/Sandstorm_in_a_Bottle",
    "unique": true,
    "visual": "sandstormBottle",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Every 4 seconds, your next dash becomes a longer sand spiral that swats bullets and shoves nearby enemies aside.",
          "th": "ทุก 4 วินาที การพุ่งครั้งถัดไปเป็นเกลียวทรายยาวขึ้น ปัดกระสุนและผลักศัตรูข้างทาง"
        }
      ]
    }
  },
  "sharkTooth": {
    "expansion": "1.7.1",
    "icon": "",
    "id": "sharkTooth",
    "inspiration": "Shark Tooth Necklace",
    "name": "SHARK TOOTH NECKLACE",
    "price": 51,
    "rarity": "uncommon",
    "source": "https://terraria.wiki.gg/wiki/Shark_Tooth_Necklace",
    "unique": true,
    "visual": "sharkTooth",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Direct hits against tanks, shield foes, and elites carve an extra 2 damage. The tooth excels with rapid low-damage weapons; each target has a 0.22-second limit.",
          "th": "การโจมตีโดนโดยตรงสร้างความเสียหายเพิ่ม 2 หน่วยต่อศัตรูสายถึก ศัตรูถือโล่ และศัตรูชั้นยอด เกิดผลกับศัตรูแต่ละตัวได้ทุก 0.22 วินาที เหมาะกับอาวุธที่โจมตีเร็วแต่ความเสียหายต่อนัดต่ำ"
        }
      ]
    }
  },
  "shieldCthulhu": {
    "expansion": "1.7.1",
    "icon": "",
    "id": "shieldCthulhu",
    "inspiration": "Shield of Cthulhu",
    "name": "SHIELD OF CTHULHU",
    "price": 78,
    "rarity": "rare",
    "source": "https://terraria.wiki.gg/wiki/Shield_of_Cthulhu",
    "unique": true,
    "visual": "shieldCthulhu",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Dash into an enemy for an 11-damage shield bash. It throws the target back and safely bounces you away. One bash per dash.",
          "th": "พุ่งชนศัตรูด้วยโล่ 11 ดาเมจ ผลักเป้าหมายและเด้งตัวคุณออกอย่างปลอดภัย หนึ่งครั้งต่อการพุ่ง"
        }
      ]
    }
  },
  "sporeSac": {
    "expansion": "1.7.1",
    "icon": "",
    "id": "sporeSac",
    "inspiration": "Spore Sac",
    "name": "SPORE SAC",
    "price": 107,
    "rarity": "epic",
    "source": "https://terraria.wiki.gg/wiki/Spore_Sac",
    "unique": true,
    "visual": "sporeSac",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Grows a slow hunting spore every 2.4 seconds, up to four at once. Each seeks a nearby enemy, then blooms into a short poisonous cloud.",
          "th": "สร้างสปอร์ล่าช้าทุก 2.4 วินาที สูงสุดสี่ตัว สปอร์หาเหยื่อใกล้แล้วบานเป็นเมฆพิษสั้น ๆ"
        }
      ]
    }
  },
  "starVeil": {
    "expansion": "1.7.1",
    "icon": "",
    "id": "starVeil",
    "inspiration": "Star Veil",
    "name": "STAR VEIL",
    "price": 105,
    "rarity": "epic",
    "source": "https://terraria.wiki.gg/wiki/Star_Veil",
    "unique": true,
    "visual": "starVeil",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Taking damage grants longer invulnerability and calls three telegraphed falling stars onto nearby foes. Stars burst after a short drop; 8-second cooldown.",
          "th": "เมื่อได้รับความเสียหาย จะมีช่วงอมตะนานขึ้นและเรียกดาวตก 3 ดวงโจมตีศัตรูใกล้เคียง มีสัญญาณเตือนก่อนดาวตกและระเบิด คูลดาวน์ 8 วินาที"
        }
      ]
    }
  }
});

function hasAccessory(p, id) {
        return !!(p.items && p.items[id]);
    }

function accessoryState(p, id) {
        return p.itemState[id] || (p.itemState[id] = {});
    }

function defineAccessory(id, ref, def) {
        def.expansion = '1.7.1';
        def.inspiration = ref;
        def.source = 'https://terraria.wiki.gg/wiki/' + ref.replace(/ /g, '_');
        def.unique = def.stackable ? false : def.unique !== false;
        def.visual = id;
        def.icon = '';
        if (!def.apply) def.apply = function () {};
        runtime.defineItem(id, def);
        accessoryIds.push(id);
    }

function drawAccessoryStatus(g, p, c, ratio, r) {
        g.save();
        g.strokeStyle = c;
        g.lineWidth = 2;
        g.globalAlpha = 0.6;
        g.beginPath();
        g.arc(p.x, p.y, r, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(ratio, 0, 1));
        g.stroke();
        g.restore();
    }

function drawAccessoryStar(g, x, y, r, color) {
        g.fillStyle = color;
        g.beginPath();
        for (var i = 0; i < 10; i++) {
            var a = -Math.PI / 2 + (i * Math.PI) / 5,
                rr = i % 2 ? r * 0.43 : r;
            if (i) g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
            else g.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
        }
        g.closePath();
        g.fill();
    }

function spawnCloudPuff(x, y, color) {
        runtime.effects.spawn({
            type: 'arsenalCloudPuff',
            x: x,
            y: y,
            color: color || '#edf9ff',
            life: 1,
            radius: 62,
        });
    }

function accessoryDashState(p, pendingBottleCount) {
        var bottles =
            pendingBottleCount === undefined
                ? Math.max(0, Math.floor(Number(p.items && p.items.cloudBottle) || 0))
                : Math.max(0, Math.floor(pendingBottleCount));
        var max = bottles + 1;
        if (!p.arsenalDash) {
            var cooldown = Math.max(0, p.dashCooldown || 0);
            p.arsenalDash = {
                chainUsed: cooldown > 0 ? 1 : 0,
                max: 1,
                recharge: cooldown,
                rechargeMax: p.dashCooldownMax || 150,
                readyFlash: 0,
            };
        }
        var s = p.arsenalDash;
        if (s.chainUsed === undefined) s.chainUsed = Math.max(0, (s.max || 1) - (s.charges || 0));
        s.max = max;
        s.chainUsed = Math.min(s.chainUsed, max);
        s.charges = Math.max(0, max - s.chainUsed);
        s.rechargeMax = (p.dashCooldownMax || 150) * (hasAccessory(p, 'frogLeg') ? 0.8 : 1);
        return s;
    }

function recoverAccessoryDash(p, step) {
        var s = accessoryDashState(p);
        s.readyFlash = Math.max(0, (s.readyFlash || 0) - step / 16);
        if (s.chainUsed > 0) {
            var wasRecharging = s.recharge > 0;
            s.recharge = Math.max(0, s.recharge - step);
            if (s.recharge <= 0) {
                s.chainUsed = 0;
                s.charges = s.max;
                if (wasRecharging) s.readyFlash = 1;
            }
        }
        p.dashCooldown = s.charges > 0 ? 0 : s.recharge;
        return s;
    }

function flushAccessoryDashBuffer(p, step) {
        var buffer = p.arsenalDashBuffer;
        if (!buffer) return false;
        if (p.canDash()) {
            p.arsenalDashBuffer = null;
            return p.startDash(buffer.dx, buffer.dy);
        }
        buffer.frames -= step;
        if (buffer.frames <= 0) p.arsenalDashBuffer = null;
        return false;
    }

function accessorySegmentDistance(ex, ey, x1, y1, x2, y2) {
        var dx = x2 - x1,
            dy = y2 - y1,
            l = dx * dx + dy * dy,
            t = l ? clamp(((ex - x1) * dx + (ey - y1) * dy) / l, 0, 1) : 0;
        return Math.hypot(ex - x1 - t * dx, ey - y1 - t * dy);
    }

function finishAccessoryDashEffects(p, x0, y0, wasDash, step) {
        if (p.biome172DashOrigin) {
            x0 = p.biome172DashOrigin.x;
            y0 = p.biome172DashOrigin.y;
            p.biome172DashOrigin = null;
        }
        if (!(wasDash || p.isDashing)) return;
        if (p.arsenalLastDashKind === 'cloud' && intervalElapsed(p, 'arsenalCloudTrail', step, 2.5)) {
            addParticles(
                p.x - Math.cos(Math.atan2(p.dashVector.y, p.dashVector.x)) * 11,
                p.y - Math.sin(Math.atan2(p.dashVector.y, p.dashVector.x)) * 11,
                '#e5f8ff',
                3,
                1.5,
            );
        }
        if (hasAccessory(p, 'blizzardBottle')) {
            var bz = accessoryState(p, 'blizzardBottle');
            bz.nextDrop = (bz.nextDrop || 0) - step;
            if (bz.drops < 3 && bz.nextDrop <= 0) {
                bz.drops++;
                bz.nextDrop = 4;
                spawnField(p.x, p.y, 54, 'arsenalFrostWake', 115, { damage: 1.1 });
                addParticles(p.x, p.y, '#d5faff', 5, 2.4);
            }
        }
        if (hasAccessory(p, 'shieldCthulhu')) {
            var sh = accessoryState(p, 'shieldCthulhu');
            if (sh.bashSerial !== p.arsenalDashSerial) {
                for (var i = 0; i < enemies.length; i++) {
                    var e = enemies[i];
                    if (
                        e.dead ||
                        e.hidden ||
                        accessorySegmentDistance(e.x, e.y, x0, y0, p.x, p.y) > e.radius + p.radius + 9
                    )
                        continue;
                    sh.bashSerial = p.arsenalDashSerial;
                    var a = Math.atan2(p.dashVector.y, p.dashVector.x);
                    damageEnemy(e, 11 * p.damageMultiplier(), {
                        direct: false,
                        sourceId: 'shieldCthulhu',
                        knockback: 8,
                        angle: a,
                        stun: 25,
                    });
                    p.isDashing = false;
                    p.dashTime = 0;
                    p.x -= Math.cos(a) * 18;
                    p.y -= Math.sin(a) * 18;
                    p.invuln = Math.max(p.invuln, 32);
                    addRing(e.x, e.y, '#ff7182', 64, 5);
                    addFloat('SHIELD BASH', e.x, e.y - 37, '#ff96a0');
                    screenShake = Math.max(screenShake, 4);
                    break;
                }
            }
        }
    }

function defineAccessoryArt(id, draw) {
        itemArt[id] = {
            draw: function (g, def, size) {
                g.save();
                g.scale(size / 64, size / 64);
                g.lineCap = 'round';
                g.lineJoin = 'round';
                g.lineWidth = 2;
                g.strokeStyle = '#111d2d';
                draw(g);
                g.restore();
            },
        };
    }

function drawAccessoryBottle(g, color, kind) {
        g.fillStyle = '#81563b';
        g.fillRect(25, 7, 14, 7);
        g.strokeRect(25, 7, 14, 7);
        g.fillStyle = '#d6f6ff';
        g.globalAlpha = 0.85;
        g.beginPath();
        g.moveTo(24, 15);
        g.lineTo(40, 15);
        g.lineTo(40, 23);
        g.quadraticCurveTo(53, 31, 48, 49);
        g.quadraticCurveTo(32, 59, 16, 49);
        g.quadraticCurveTo(11, 31, 24, 23);
        g.closePath();
        g.fill();
        g.globalAlpha = 1;
        g.strokeStyle = '#a9d7ec';
        g.stroke();
        g.fillStyle = color;
        g.beginPath();
        g.ellipse(32, 44, 14, 7, 0, 0, TAU);
        g.fill();
        g.fillStyle = '#fff';
        g.fillRect(20, 30, 3, 12);
        if (kind === 'cloud') {
            g.fillStyle = '#fff';
            g.beginPath();
            g.arc(26, 37, 5, 0, TAU);
            g.arc(33, 34, 7, 0, TAU);
            g.arc(40, 38, 5, 0, TAU);
            g.fill();
        }
        if (kind === 'snow') {
            g.strokeStyle = '#fff';
            g.lineWidth = 2;
            for (var i = 0; i < 3; i++) {
                g.save();
                g.translate(32, 37);
                g.rotate((i * Math.PI) / 3);
                g.beginPath();
                g.moveTo(-9, 0);
                g.lineTo(9, 0);
                g.moveTo(-5, -3);
                g.lineTo(-3, 0);
                g.lineTo(-5, 3);
                g.moveTo(5, -3);
                g.lineTo(3, 0);
                g.lineTo(5, 3);
                g.stroke();
                g.restore();
            }
        }
        if (kind === 'sand') {
            g.strokeStyle = '#aa7035';
            g.lineWidth = 2;
            for (var i = 0; i < 4; i++) {
                g.beginPath();
                g.ellipse(32, 43 - i * 4, 4 + i * 2, 2, 0, 0, TAU);
                g.stroke();
            }
        }
    }

function drawAccessoryChain(g) {
        g.strokeStyle = '#b7b9ca';
        g.lineWidth = 3;
        g.beginPath();
        g.arc(32, 18, 18, 0, Math.PI);
        g.stroke();
        g.strokeStyle = '#f7df91';
        g.lineWidth = 1;
        g.stroke();
    }

DKBoot.add(58, "helpers", function () {
(itemArt = runtime.content.itemRenderers || (runtime.content.itemRenderers = Object.create(null)));

(accessoryIds = []);
});

DKBoot.add(60, "frost-wake", function () {
runtime.defineFieldModel('arsenalFrostWake', {
        color: '#b8f2ff',
        update: function (f, step) {
            for (var i = 0; i < enemies.length; i++) {
                var e = enemies[i];
                if (!e.dead && withinRadius(f.x, f.y, e.x, e.y, f.radius + e.radius)) {
                    e.freeze = Math.max(e.freeze, 55);
                    if (f.timer % 32 < step) damageEnemy(e, f.damage || 1.1, { direct: false, silent: true });
                }
            }
        },
        draw: function (f, g) {
            g = g || ctx;
            g.save();
            g.translate(f.x, f.y);
            g.globalAlpha = clamp(f.life / 115, 0, 1) * 0.3;
            g.fillStyle = '#5eaec9';
            g.beginPath();
            g.ellipse(0, 0, f.radius, f.radius * 0.65, 0, 0, TAU);
            g.fill();
            g.globalAlpha = 0.65;
            g.strokeStyle = '#ddfaff';
            g.lineWidth = 1.5;
            for (var i = 0; i < 6; i++) {
                var a = (i * TAU) / 6 + f.x * 0.03;
                g.beginPath();
                g.moveTo(0, 0);
                g.lineTo(Math.cos(a) * f.radius * 0.7, Math.sin(a) * f.radius * 0.48);
                g.stroke();
            }
            g.restore();
        },
    });

/* cloud-bottle */
defineAccessory('cloudBottle', 'Cloud in a Bottle', {
        name: 'CLOUD IN A BOTTLE',
        rarity: 'uncommon',
        price: 52,
        stackable: true,
        desc: 'Each bottle adds one cloud dash after your normal dash. One bottle: normal + cloud; two: normal + cloud + cloud. Tap again near the end to chain smoothly. The chain resets after the normal 2.5-second recharge.',
        apply: function (p, newCount) {
            accessoryDashState(p, newCount);
        },
    });

/* blizzard-bottle */
defineAccessory('blizzardBottle', 'Blizzard in a Bottle', {
        name: 'BLIZZARD IN A BOTTLE',
        rarity: 'rare',
        price: 73,
        desc: 'Every dash lays three beautiful snow wakes. They linger for 1.9 seconds, chilling and lightly hurting enemies that chase across them.',
    });

/* sandstorm-bottle */
defineAccessory('sandstormBottle', 'Sandstorm in a Bottle', {
        name: 'SANDSTORM IN A BOTTLE',
        rarity: 'rare',
        price: 74,
        desc: 'Every 4 seconds, your next dash becomes a longer sand spiral that swats bullets and shoves nearby enemies aside.',
        onUpdate: function (p, step, s) {
            s.cooldown = Math.max(0, (s.cooldown || 0) - step);
            s.spinning = Math.max(0, (s.spinning || 0) - step);
            if (s.spinning <= 0) return;
            for (var i = 0; i < bullets.length; i++) {
                var b = bullets[i];
                if (!b.dead && !b.friendly && withinRadius(b.x, b.y, p.x, p.y, 74)) {
                    b.dead = true;
                    addParticles(b.x, b.y, '#ffe2a1', 3, 2);
                }
            }
            for (i = 0; i < enemies.length; i++) {
                var e = enemies[i];
                if (e.dead || !withinRadius(e.x, e.y, p.x, p.y, 85 + e.radius)) continue;
                var a = Math.atan2(e.y - p.y, e.x - p.x);
                e.kvx += Math.cos(a) * 0.6 * step;
                e.kvy += Math.sin(a) * 0.6 * step;
            }
        },
        onDraw: function (p, g, s) {
            if (s.spinning <= 0) return;
            g.save();
            g.translate(p.x, p.y);
            g.rotate(visualTick * 0.19);
            g.strokeStyle = '#ffe2a1';
            g.lineWidth = 3;
            g.globalAlpha = 0.65;
            for (var i = 0; i < 3; i++) {
                g.rotate(TAU / 3);
                g.beginPath();
                g.arc(0, 0, 39 + i * 7, -0.7, 0.6);
                g.stroke();
            }
            g.restore();
        },
    });

/* shield-cthulhu */
defineAccessory('shieldCthulhu', 'Shield of Cthulhu', {
        name: 'SHIELD OF CTHULHU',
        rarity: 'rare',
        price: 78,
        desc: 'Dash into an enemy for an 11-damage shield bash. It throws the target back and safely bounces you away. One bash per dash.',
        onDraw: function (p, g) {
            if (!p.isDashing) return;
            g.save();
            g.translate(p.x, p.y);
            g.rotate(Math.atan2(p.dashVector.y, p.dashVector.x));
            g.fillStyle = '#8e2837';
            g.strokeStyle = '#ffc0b9';
            g.lineWidth = 2;
            g.beginPath();
            g.moveTo(18, -16);
            g.lineTo(29, -11);
            g.lineTo(31, 10);
            g.lineTo(19, 16);
            g.closePath();
            g.fill();
            g.stroke();
            g.fillStyle = '#fff';
            g.beginPath();
            g.ellipse(25, 0, 4, 7, 0, 0, TAU);
            g.fill();
            g.fillStyle = '#ed3d58';
            g.beginPath();
            g.arc(26, 0, 2.5, 0, TAU);
            g.fill();
            g.restore();
        },
    });

/* frog-leg */
defineAccessory('frogLeg', 'Frog Leg', {
        name: 'FROG LEG',
        rarity: 'uncommon',
        price: 48,
        desc: 'A springy leap: dashes travel 15% farther and the chain recovers 20% faster. Green landing sparks make the longer hop easy to read.',
    });

/* magiluminescence */
defineAccessory('magiluminescence', 'Magiluminescence', {
        name: 'MAGILUMINESCENCE',
        rarity: 'uncommon',
        price: 54,
        desc: 'Keep moving to build up to 18% extra speed in one second. Stopping gently drains momentum. A warm topaz halo glows brighter as you accelerate.',
        onUpdate: function (p, step, s) {
            var moving =
                keys.w ||
                keys.a ||
                keys.s ||
                keys.d ||
                (joystick.active && Math.hypot(joystick.x, joystick.y) > 0.1);
            s.momentum = clamp((s.momentum || 0) + (moving ? step / 60 : -step / 24), 0, 1);
            p.itemSpeedMultiplier *= 1 + 0.18 * s.momentum;
        },
        onDraw: function (p, g, s) {
            g.save();
            g.globalCompositeOperation = 'lighter';
            g.globalAlpha = 0.11 + (s.momentum || 0) * 0.14;
            var glow = g.createRadialGradient(p.x, p.y, 5, p.x, p.y, 63);
            glow.addColorStop(0, '#ffe795');
            glow.addColorStop(1, 'rgba(255,207,80,0)');
            g.fillStyle = glow;
            g.beginPath();
            g.arc(p.x, p.y, 63, 0, TAU);
            g.fill();
            g.globalAlpha = 0.65;
            g.fillStyle = '#ffdf6e';
            g.beginPath();
            g.arc(
                p.x + Math.cos(visualTick * 0.024) * 29,
                p.y + Math.sin(visualTick * 0.024) * 22,
                3,
                0,
                TAU,
            );
            g.fill();
            g.restore();
        },
    });

/* shark-tooth */
defineAccessory('sharkTooth', 'Shark Tooth Necklace', {
        name: 'SHARK TOOTH NECKLACE',
        rarity: 'uncommon',
        price: 51,
        desc: 'Direct hits against tanks, shield foes, and elites carve an extra 2 damage. The tooth excels with rapid low-damage weapons; each target has a 0.22-second limit.',
        onAttackHit: function (p, e, d, o, s) {
            if (e.dead || !(e.elite || e.kind === 'tank' || e.kind === 'shield' || e.kind === 'slagKnight'))
                return;
            var clocks = s.targets || (s.targets = {});
            if (clocks[e.id] !== undefined && gameTimeMs - clocks[e.id] < 220) return;
            clocks[e.id] = gameTimeMs;
            damageEnemy(e, 2 * p.damageMultiplier(), { direct: false, silent: true, sourceId: 'sharkTooth' });
            addParticles(e.x, e.y, '#fff1d4', 3, 2);
        },
        onWaveStart: function (p, s) {
            s.targets = {};
        },
    });

/* arsenal-honey-bee */
runtime.defineProjectileRenderer('arsenalHoneyBee', {
        draw: function (b, g) {
            g.save();
            g.fillStyle = '#ffe189';
            g.strokeStyle = '#473727';
            g.lineWidth = 1.5;
            g.beginPath();
            g.ellipse(0, 0, 8, 5, 0, 0, TAU);
            g.fill();
            g.stroke();
            g.strokeStyle = '#7b4d16';
            g.beginPath();
            g.moveTo(-3, -4);
            g.lineTo(-3, 4);
            g.moveTo(2, -4);
            g.lineTo(2, 4);
            g.stroke();
            g.fillStyle = 'rgba(235,255,255,.8)';
            var flap = 3 + Math.sin(b.age * 0.7) * 2;
            g.beginPath();
            g.ellipse(-1, -5, 5, flap, -0.4, 0, TAU);
            g.ellipse(-1, 5, 5, flap, 0.4, 0, TAU);
            g.fill();
            g.fillStyle = '#291e17';
            g.beginPath();
            g.arc(6, -1, 1.5, 0, TAU);
            g.fill();
            g.restore();
        },
    });

/* honey-comb */
defineAccessory('honeyComb', 'Honey Comb', {
        name: 'HONEY COMB',
        rarity: 'rare',
        price: 72,
        desc: 'Taking damage releases three seeking bees and bathes you in golden honey, healing 1 HP over 5 seconds. This protection can trigger every 9 seconds.',
        onUpdate: function (p, step, s) {
            s.cooldown = Math.max(0, (s.cooldown || 0) - step);
            if (s.honey > 0) {
                var amount = Math.min(step, s.honey);
                s.honey -= amount;
                p.hp = Math.min(p.maxHp, p.hp + amount / 300);
            }
        },
        onBeforeHit: function (p, h, s) {
            if (s.cooldown > 0 || h.hpLoss + h.armorLoss <= 0) return;
            s.cooldown = 540;
            s.honey = 300;
            var near = closestEnemy(p.x, p.y, 430),
                a = near ? Math.atan2(near.y - p.y, near.x - p.x) : p.angle;
            for (var i = -1; i <= 1; i++)
                bullets.push(
                    new Bullet({
                        x: p.x,
                        y: p.y,
                        angle: a + i * 0.7,
                        speed: 7.3,
                        damage: 4.5 * p.damageMultiplier(),
                        friendly: true,
                        color: '#ffd15e',
                        type: 'arsenalHoneyBee',
                        sourceId: 'arsenalHoneyBee',
                        radius: 6,
                        homing: 0.065,
                        pierce: 1,
                        life: 150,
                    }),
                );
            addRing(p.x, p.y, '#ffc75b', 58, 4);
            addFloat('HONEY!', p.x, p.y - 42, '#ffe49c');
        },
        onDraw: function (p, g, s) {
            if (!(s.honey > 0)) return;
            g.save();
            g.fillStyle = '#ffdc79';
            g.globalAlpha = 0.13;
            g.beginPath();
            g.ellipse(p.x, p.y + 13, 25, 13, 0, 0, TAU);
            g.fill();
            g.restore();
        },
    });
});

DKBoot.add(62, "star-veil", function () {
defineAccessory('starVeil', 'Star Veil', {
        name: 'STAR VEIL',
        rarity: 'epic',
        price: 105,
        desc: 'Taking damage grants longer invulnerability and calls three telegraphed falling stars onto nearby foes. Stars burst after a short drop; 8-second cooldown.',
        onUpdate: function (p, step, s) {
            s.cooldown = Math.max(0, (s.cooldown || 0) - step);
        },
        onBeforeHit: function (p, h, s) {
            if (h.hpLoss + h.armorLoss <= 0) return;
            p.invuln = Math.max(p.invuln, 58);
            if (s.cooldown > 0) return;
            s.cooldown = 480;
            var living = enemies
                .filter(function (e) {
                    return !e.dead && !e.hidden && withinRadius(e.x, e.y, p.x, p.y, 540);
                })
                .sort(function (a, b) {
                    return dist(a, p) - dist(b, p);
                });
            for (var i = 0; i < 3; i++) {
                var target = living[i % Math.max(1, living.length)],
                    a = p.angle + (i - 1) * 0.6;
                runtime.effects.spawn({
                    type: 'arsenalVeilStar',
                    x: target ? target.x : p.x + Math.cos(a) * 95,
                    y: target ? target.y : p.y + Math.sin(a) * 95,
                    radius: 170,
                    life: 1,
                    age: -i * 5,
                    damageScale: p.damageMultiplier(),
                });
            }
            addFloat('STAR VEIL', p.x, p.y - 46, '#e3d3ff');
        },
        onDraw: function (p, g, s) {
            if (s.cooldown > 0) drawAccessoryStatus(g, p, '#c8b2ff', 1 - s.cooldown / 480, 31);
        },
    });

/* mana-flower */
defineAccessory('manaFlower', 'Mana Flower', {
        name: 'MANA FLOWER',
        rarity: 'rare',
        price: 75,
        desc: 'When mana falls below 15%, an enchanted flower automatically restores 45 mana. Refills once per 12 seconds; also gives 8% mana regeneration.',
        apply: function (p) {
            p.stats.manaRegen += GAME_DATA.items.manaFlower.bonuses.manaRegen;
        },
        onUpdate: function (p, step, s) {
            s.cooldown = Math.max(0, (s.cooldown || 0) - step);
            if (s.cooldown > 0 || p.mana >= p.maxMana * 0.15) return;
            s.cooldown = 720;
            p.mana = Math.min(p.maxMana, p.mana + 45);
            addFloat('+45 MANA', p.x, p.y - 44, '#94cfff');
            addRing(p.x, p.y, '#9cccff', 78, 4);
            addParticles(p.x, p.y, '#a0bfff', 12, 3);
        },
        onDraw: function (p, g, s) {
            if (s.cooldown > 0) drawAccessoryStatus(g, p, '#77c9ff', 1 - s.cooldown / 720, 35);
        },
    });

/* celestial-magnet */
defineAccessory('celestialMagnet', 'Celestial Magnet', {
        name: 'CELESTIAL MAGNET',
        rarity: 'uncommon',
        price: 55,
        desc: 'Mana stars fly to you 50% faster. Every third collected star releases a bright pulse that restores 12 extra mana. Pairs well with costly magic.',
    });

/* spore-sac */
defineAccessory('sporeSac', 'Spore Sac', {
        name: 'SPORE SAC',
        rarity: 'epic',
        price: 107,
        desc: 'Grows a slow hunting spore every 2.4 seconds, up to four at once. Each seeks a nearby enemy, then blooms into a short poisonous cloud.',
        onUpdate: function (p, step, s) {
            s.clock = (s.clock || 0) + step;
            s.spores = s.spores || [];
            for (var i = s.spores.length - 1; i >= 0; i--) {
                var sp = s.spores[i];
                sp.life -= step;
                sp.age += step;
                var target = closestEnemy(sp.x, sp.y, 250);
                if (target && sp.age > 24) {
                    var a = Math.atan2(target.y - sp.y, target.x - sp.x);
                    sp.x += Math.cos(a) * 1.05 * step;
                    sp.y += Math.sin(a) * 1.05 * step;
                    if (withinRadius(sp.x, sp.y, target.x, target.y, target.radius + 11)) {
                        damageEnemy(target, 5.5 * p.damageMultiplier(), {
                            direct: false,
                            status: 'poison',
                            sourceId: 'sporeSac',
                        });
                        spawnField(sp.x, sp.y, 57, 'poisonBloom', 94);
                        spawnCloudPuff(sp.x, sp.y, '#c3f78c');
                        s.spores.splice(i, 1);
                        continue;
                    }
                }
                if (sp.life <= 0) s.spores.splice(i, 1);
            }
            if (s.clock >= 144 && s.spores.length < 4) {
                s.clock %= 144;
                var a = rand(0, TAU),
                    r = rand(35, 75);
                s.spores.push({
                    x: p.x + Math.cos(a) * r,
                    y: p.y + Math.sin(a) * r,
                    age: 0,
                    life: 510,
                    phase: a,
                });
            }
        },
        onDraw: function (p, g, s) {
            if (!s.spores) return;
            for (var i = 0; i < s.spores.length; i++) {
                var sp = s.spores[i],
                    r = 8 + Math.sin(visualTick * 0.09 + sp.phase) * 2;
                g.save();
                g.translate(sp.x, sp.y);
                g.globalAlpha = 0.7;
                g.shadowColor = '#baf778';
                g.shadowBlur = runtimeSettings.graphicsGlow ? (12) : 0;
                g.fillStyle = '#98d96b';
                g.beginPath();
                g.arc(0, 0, r, 0, TAU);
                g.fill();
                g.fillStyle = '#efffb9';
                g.beginPath();
                g.arc(-2, -2, 3, 0, TAU);
                g.fill();
                g.strokeStyle = '#dcffa4';
                g.lineWidth = 1;
                g.beginPath();
                g.arc(0, 0, r + 5, 0, TAU);
                g.stroke();
                g.restore();
            }
        },
    });

/* accessory-art */
defineAccessoryArt('cloudBottle', function (g) {
        drawAccessoryBottle(g, '#8aceeb', 'cloud');
    });

defineAccessoryArt('blizzardBottle', function (g) {
        drawAccessoryBottle(g, '#67b6da', 'snow');
    });

defineAccessoryArt('sandstormBottle', function (g) {
        drawAccessoryBottle(g, '#edcc8a', 'sand');
    });

defineAccessoryArt('shieldCthulhu', function (g) {
        g.fillStyle = '#842937';
        g.strokeStyle = '#eda9a4';
        g.lineWidth = 3;
        g.beginPath();
        g.moveTo(13, 14);
        g.lineTo(32, 8);
        g.lineTo(51, 14);
        g.lineTo(47, 42);
        g.lineTo(32, 57);
        g.lineTo(17, 42);
        g.closePath();
        g.fill();
        g.stroke();
        g.fillStyle = '#ffe7cd';
        g.beginPath();
        g.ellipse(32, 29, 13, 10, 0, 0, TAU);
        g.fill();
        g.fillStyle = '#de354e';
        g.beginPath();
        g.arc(32, 29, 8, 0, TAU);
        g.fill();
        g.fillStyle = '#361422';
        g.beginPath();
        g.arc(32, 29, 4, 0, TAU);
        g.fill();
        g.strokeStyle = '#e79b99';
        for (var i = 0; i < 3; i++) {
            g.beginPath();
            g.moveTo(26 + i * 6, 42);
            g.lineTo(27 + i * 5, 48 - i);
            g.stroke();
        }
    });

defineAccessoryArt('frogLeg', function (g) {
        g.strokeStyle = '#234b36';
        g.lineWidth = 12;
        g.beginPath();
        g.moveTo(30, 13);
        g.quadraticCurveTo(50, 21, 31, 33);
        g.lineTo(23, 46);
        g.stroke();
        g.strokeStyle = '#95dc69';
        g.lineWidth = 8;
        g.beginPath();
        g.moveTo(30, 13);
        g.quadraticCurveTo(50, 21, 31, 33);
        g.lineTo(23, 46);
        g.stroke();
        g.strokeStyle = '#234b36';
        g.lineWidth = 6;
        g.beginPath();
        g.moveTo(23, 46);
        g.lineTo(11, 51);
        g.moveTo(23, 46);
        g.lineTo(26, 54);
        g.moveTo(23, 46);
        g.lineTo(36, 50);
        g.stroke();
        g.strokeStyle = '#b6ef83';
        g.lineWidth = 3;
        g.stroke();
    });

defineAccessoryArt('magiluminescence', function (g) {
        drawAccessoryChain(g);
        g.fillStyle = '#c49734';
        g.strokeStyle = '#fdeb9d';
        g.beginPath();
        g.moveTo(32, 25);
        g.lineTo(45, 35);
        g.lineTo(40, 53);
        g.lineTo(25, 53);
        g.lineTo(19, 35);
        g.closePath();
        g.fill();
        g.stroke();
        g.fillStyle = '#ffe17b';
        g.beginPath();
        g.moveTo(32, 30);
        g.lineTo(40, 37);
        g.lineTo(34, 47);
        g.lineTo(24, 39);
        g.closePath();
        g.fill();
        drawAccessoryStar(g, 48, 19, 5, '#fff5cc');
        drawAccessoryStar(g, 13, 40, 4, '#fff5cc');
    });

defineAccessoryArt('sharkTooth', function (g) {
        drawAccessoryChain(g);
        g.fillStyle = '#f9f0dd';
        g.strokeStyle = '#9e9d98';
        g.beginPath();
        g.moveTo(19, 35);
        g.lineTo(44, 35);
        g.lineTo(32, 57);
        g.closePath();
        g.fill();
        g.stroke();
        g.fillStyle = '#c3b3a2';
        g.fillRect(20, 32, 24, 6);
        g.strokeRect(20, 32, 24, 6);
        g.strokeStyle = '#fff';
        g.beginPath();
        g.moveTo(25, 40);
        g.lineTo(32, 52);
        g.stroke();
    });

defineAccessoryArt('honeyComb', function (g) {
        g.strokeStyle = '#835026';
        g.lineWidth = 2;
        for (var row = 0; row < 3; row++)
            for (var col = 0; col < 3; col++) {
                var x = 19 + col * 13 + (row % 2 ? 6 : 0),
                    y = 18 + row * 13;
                g.fillStyle = (row + col) % 2 ? '#ffc759' : '#f3ad36';
                g.beginPath();
                for (var i = 0; i < 6; i++) {
                    var a = Math.PI / 6 + (i * TAU) / 6;
                    g.lineTo(x + Math.cos(a) * 8, y + Math.sin(a) * 8);
                }
                g.closePath();
                g.fill();
                g.stroke();
            }
        g.fillStyle = '#ffda79';
        g.beginPath();
        g.moveTo(42, 42);
        g.quadraticCurveTo(35, 55, 42, 59);
        g.quadraticCurveTo(49, 55, 42, 42);
        g.fill();
    });

defineAccessoryArt('starVeil', function (g) {
        g.fillStyle = '#695493';
        g.strokeStyle = '#a798dc';
        g.beginPath();
        g.moveTo(25, 10);
        g.lineTo(39, 10);
        g.lineTo(52, 53);
        g.quadraticCurveTo(41, 46, 32, 53);
        g.quadraticCurveTo(22, 47, 12, 53);
        g.closePath();
        g.fill();
        g.stroke();
        g.fillStyle = '#987bbb';
        g.beginPath();
        g.moveTo(25, 14);
        g.lineTo(20, 46);
        g.lineTo(29, 43);
        g.lineTo(30, 15);
        g.fill();
        drawAccessoryStar(g, 36, 30, 9, '#fff1b5');
        drawAccessoryStar(g, 23, 43, 4, '#d9d8ff');
        drawAccessoryStar(g, 43, 43, 4, '#d9d8ff');
    });

defineAccessoryArt('manaFlower', function (g) {
        g.fillStyle = '#293e71';
        g.strokeStyle = '#a9d3f6';
        g.beginPath();
        g.moveTo(21, 31);
        g.lineTo(43, 31);
        g.lineTo(48, 50);
        g.quadraticCurveTo(32, 60, 16, 50);
        g.closePath();
        g.fill();
        g.stroke();
        g.fillStyle = '#4b9de1';
        g.fillRect(22, 41, 21, 9);
        g.strokeStyle = '#72c775';
        g.lineWidth = 3;
        g.beginPath();
        g.moveTo(33, 36);
        g.lineTo(33, 21);
        g.lineTo(43, 16);
        g.stroke();
        g.fillStyle = '#74c67d';
        g.beginPath();
        g.ellipse(22, 26, 9, 4, 0.5, 0, TAU);
        g.fill();
        g.fillStyle = '#b7b7ff';
        for (var i = 0; i < 5; i++) {
            var a = (i * TAU) / 5;
            g.beginPath();
            g.arc(34 + Math.cos(a) * 7, 15 + Math.sin(a) * 7, 5, 0, TAU);
            g.fill();
        }
        g.fillStyle = '#fff5af';
        g.beginPath();
        g.arc(34, 15, 4, 0, TAU);
        g.fill();
    });

defineAccessoryArt('celestialMagnet', function (g) {
        g.save();
        g.translate(32, 34);
        g.rotate(-0.3);
        g.strokeStyle = '#5575a9';
        g.lineWidth = 13;
        g.beginPath();
        g.arc(0, 0, 16, 0.05, Math.PI - 0.05);
        g.stroke();
        g.strokeStyle = '#aaceee';
        g.lineWidth = 8;
        g.stroke();
        g.fillStyle = '#dfdcf5';
        g.fillRect(-21, -16, 10, 18);
        g.fillRect(11, -16, 10, 18);
        g.strokeStyle = '#7789ad';
        g.lineWidth = 2;
        g.strokeRect(-21, -16, 10, 18);
        g.strokeRect(11, -16, 10, 18);
        drawAccessoryStar(g, 1, -8, 8, '#fff5cb');
        g.restore();
        drawAccessoryStar(g, 48, 10, 4, '#b7e4ff');
    });

defineAccessoryArt('sporeSac', function (g) {
        g.fillStyle = '#687b38';
        g.strokeStyle = '#a6cb70';
        g.beginPath();
        g.moveTo(24, 12);
        g.lineTo(40, 12);
        g.quadraticCurveTo(43, 27, 49, 36);
        g.quadraticCurveTo(49, 56, 32, 56);
        g.quadraticCurveTo(14, 56, 15, 36);
        g.quadraticCurveTo(22, 25, 24, 12);
        g.fill();
        g.stroke();
        g.fillStyle = '#d7e49b';
        g.fillRect(23, 11, 18, 5);
        g.fillStyle = '#d8ffad';
        for (var i = 0; i < 6; i++) {
            var a = (i * TAU) / 6;
            g.beginPath();
            g.arc(32 + Math.cos(a) * 11, 36 + Math.sin(a) * 9, 3, 0, TAU);
            g.fill();
        }
        g.fillStyle = '#f1ffca';
        g.beginPath();
        g.arc(32, 35, 5, 0, TAU);
        g.fill();
        drawAccessoryStar(g, 12, 20, 4, '#d5ff91');
    });

/* synergies */
SYNERGY_DEFS.stormCourier = {
        name: 'STORM COURIER',
        needs: ['item:cloudBottle', 'item:blizzardBottle'],
        desc: 'Normal and cloud dashes lay successive freezing paths. Dodge out, then dash through the pursuing pack.',
    };

SYNERGY_DEFS.stingerSwarm = {
        name: 'STINGER SWARM',
        needs: ['item:honeyComb', 'item:sharkTooth'],
        desc: 'Reactive bees and rapid attacks form a strong answer to armored and elite foes.',
    };

SYNERGY_DEFS.starGarden = {
        name: 'STAR GARDEN',
        needs: ['item:manaFlower', 'item:celestialMagnet'],
        desc: 'The automatic flower refill and every third mana-star pulse keep costly spell rotations alive.',
    };

/* public-api */
runtime.accessoryExpansion = {
        ids: accessoryIds,
        stepDash: recoverAccessoryDash,
        flushDashBuffer: flushAccessoryDashBuffer,
        finishDashEffects: finishAccessoryDashEffects,
    };
});

/* --- src/content/items/relics.js --- */
/* content/items/relics.js — data, mechanics, and static art belong to this content family. */
'use strict';

DKContentData.define("items", {
  "bottledLantern": {
    "expansion": "1.7.2",
    "icon": "",
    "id": "bottledLantern",
    "inspiration": "Will-o'-the-wisp / Spore Sac",
    "name": "BOTTLED LANTERN",
    "originalDesign": true,
    "price": 81,
    "rarity": "rare",
    "source": "https://riskofrain2.wiki.gg/wiki/Will-o%27-the-wisp",
    "unique": false,
    "visual": "bottledLantern",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Three kills kindle a bottled lantern. Your next dash releases three seeking fireflies behind you, leaving a luminous escape wake. Copies add fireflies, up to five; only one charged lantern is stored.",
          "th": "สังหารสามตัวชาร์จตะเกียง การพุ่งถัดไปปล่อยหิ่งห้อยติดตามสามตัวด้านหลัง ไอเทมซ้ำเพิ่มหิ่งห้อยสูงสุดห้าตัว เก็บชาร์จได้ครั้งเดียว"
        }
      ]
    }
  },
  "pygmyNecklace": {
    "expansion": "1.7.1",
    "icon": "♧",
    "id": "pygmyNecklace",
    "inspiration": "Pygmy Necklace",
    "name": "PYGMY NECKLACE",
    "price": 78,
    "rarity": "rare",
    "source": "https://terraria.wiki.gg/wiki/Pygmy_Necklace",
    "unique": true,
    "bonuses": {
      "summonSlots": 1
    },
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Gain +{value} companion slots per copy.",
          "th": "ได้รับช่องผู้ช่วยเพิ่ม {value} ต่อชิ้น",
          "fields": {
            "value": {
              "path": "bonuses.summonSlots",
              "format": "integer",
              "tone": "buff"
            }
          }
        },
        {
          "en": "The extra slot works with every summoning staff, including dragon segments.",
          "th": "ช่องที่เพิ่มมาใช้กับคทาอัญเชิญทุกชนิด รวมถึงปล้องมังกร"
        }
      ]
    }
  }
});

function nf172Item(id, definition, draw) {
    definition.expansion = '1.7.2';
    definition.originalDesign = true;
    definition.visual = id;
    definition.icon = '';
    definition.unique = false;
    if (!definition.apply) definition.apply = function () {};
    runtime.defineItem(id, definition);
    defineAccessoryArt(id, draw);
    nightfallArms172.items.push(id);
}

DKBoot.add(81, "pygmy-necklace", function () {
runtime.defineItem('pygmyNecklace', {
        name: 'PYGMY NECKLACE',
        icon: '♧',
        rarity: 'rare',
        price: 78,
        expansion: '1.7.1',
        source: 'https://terraria.wiki.gg/wiki/Pygmy_Necklace',
        inspiration: 'Pygmy Necklace',
        unique: true,
        desc: 'One extra companion slot: your summon limit grows from four to five. Works with every staff, including dragon segments.',
        apply: function (p) {
            p.summonSlotBonus = GAME_DATA.items.pygmyNecklace.bonuses.summonSlots;
        },
    });

/* pygmy-necklace */
if (!runtime.content.itemRenderers) runtime.content.itemRenderers = {};

runtime.content.itemRenderers.pygmyNecklace = {
        draw: function (g, def, s) {
            g.save();
            g.translate(s * 0.5, s * 0.5);
            g.scale(s / 56, s / 56);
            g.strokeStyle = '#d5b272';
            g.lineWidth = 3;
            g.beginPath();
            g.ellipse(0, -7, 16, 18, 0, 0, TAU);
            g.stroke();
            g.fillStyle = '#70cecc';
            g.strokeStyle = '#e3ffcf';
            g.beginPath();
            g.moveTo(0, 4);
            g.lineTo(10, 13);
            g.lineTo(7, 26);
            g.lineTo(-7, 26);
            g.lineTo(-10, 13);
            g.closePath();
            g.fill();
            g.stroke();
            g.fillStyle = '#214d56';
            g.fillRect(-5, 12, 3, 3);
            g.fillRect(3, 12, 3, 3);
            g.fillRect(-2, 20, 4, 3);
            g.restore();
        },
    };
});

DKBoot.add(113, "nightfall-relics", function () {
nf172Item(
    'wayfarerCompass',
    {
        name: 'WAYFARER’S COMPASS',
        rarity: 'uncommon',
        price: 56,
        inspiration: 'Potion of Return',
        source: 'https://terraria.wiki.gg/wiki/Potion_of_Return',
        desc: 'Dashing leaves a glowing return mark for three seconds. Step back onto it after the dash to recover 6 mana and a little life. Extra copies widen the mark and restore more mana; one mark at a time.',
        onUpdate: function (p, step, s, count) {
            s.cooldown = Math.max(0, (s.cooldown || 0) - step);
            s.time = Math.max(0, (s.time || 0) - step);
            var serial = p.arsenalDashSerial || 0;
            if (s.seenDash !== serial) {
                var hadSeen = s.seenDash != null;
                s.seenDash = serial;
                if (hadSeen && p.isDashing && s.cooldown <= 0) {
                    s.x = p.x;
                    s.y = p.y;
                    s.time = 180;
                    s.cooldown = 270;
                    s.left = false;
                }
            }
            if (!(s.time > 0)) return;
            var radius = 32 + Math.min(3, Math.max(0, count - 1)) * 8,
                distance = Math.hypot(p.x - s.x, p.y - s.y);
            if (distance > radius + 24) s.left = true;
            if (s.left && !p.isDashing && distance < radius) {
                p.mana = Math.min(p.maxMana, p.mana + 6 + Math.min(4, Math.max(0, count - 1)) * 2);
                p.hp = Math.min(p.maxHp, p.hp + 0.35);
                s.time = 0;
                nf172Bloom(s.x, s.y, '#b6f6d3', 50, 'thread', 0);
                addParticles(s.x, s.y, '#e7ffda', 6, 1.8);
                sfx('magic');
            }
        },
        onDraw: function (p, g, s, count) {
            if (!(s.time > 0)) return;
            var radius = 32 + Math.min(3, Math.max(0, count - 1)) * 8;
            g.save();
            g.translate(s.x, s.y);
            g.globalAlpha = Math.min(0.7, s.time / 30);
            g.strokeStyle = '#a5e2bc';
            g.lineWidth = 1.5;
            g.beginPath();
            g.arc(0, 0, radius, -Math.PI / 2, -Math.PI / 2 + (TAU * s.time) / 180);
            g.stroke();
            g.rotate(visualTick * 0.016);
            g.beginPath();
            g.moveTo(0, -10);
            g.lineTo(5, 0);
            g.lineTo(0, 10);
            g.lineTo(-5, 0);
            g.closePath();
            g.stroke();
            g.restore();
        },
    },
    function (g) {
        g.fillStyle = '#5d835f';
        g.beginPath();
        g.arc(32, 33, 20, 0, TAU);
        g.fill();
        g.strokeStyle = '#e8d7a2';
        g.lineWidth = 4;
        g.stroke();
        g.strokeStyle = '#b8d9a9';
        g.lineWidth = 1.4;
        for (var i = 0; i < 8; i++) {
            var a = (i * TAU) / 8;
            g.beginPath();
            g.moveTo(32 + Math.cos(a) * 14, 33 + Math.sin(a) * 14);
            g.lineTo(32 + Math.cos(a) * 18, 33 + Math.sin(a) * 18);
            g.stroke();
        }
        arsenalPolygon(
            g,
            [
                [32, 16],
                [39, 36],
                [32, 31],
            ],
            '#e5f0c4',
            '#344c39',
        );
        arsenalPolygon(
            g,
            [
                [32, 50],
                [25, 30],
                [32, 35],
            ],
            '#a1d3b0',
            '#344c39',
        );
        g.fillStyle = '#d7c189';
        g.fillRect(28, 7, 8, 8);
    },
);

nf172Item(
    'resonanceFork',
    {
        name: 'RESONANCE FORK',
        rarity: 'rare',
        price: 82,
        inspiration: 'Tesla Coil / chain-hit utility',
        source: 'https://deadcells.wiki.gg/wiki/Tesla_Coil',
        desc: 'Hit three different enemies within two seconds to ring a resonant chord. The third hit sends a damaging, stunning soundwave through nearby foes. Extra copies widen the wave; 1.5-second cooldown.',
        onUpdate: function (p, step, s) {
            s.cooldown = Math.max(0, (s.cooldown || 0) - step);
            s.time = Math.max(0, (s.time || 0) - step);
            if (s.time <= 0) s.ids = [];
        },
        onAttackHit: function (p, e, damage, opts, s, count) {
            if (s.cooldown > 0 || !e) return;
            if (!s.ids) s.ids = [];
            if (s.ids.indexOf(e.id) >= 0) return;
            s.ids.push(e.id);
            s.time = 120;
            if (s.ids.length < 3) return;
            s.ids = [];
            s.cooldown = 90;
            s.time = 0;
            var radius = 104 + Math.min(4, Math.max(0, count - 1)) * 10;
            nf172Area(
                e.x,
                e.y,
                radius,
                4.2 * p.damageMultiplier() * (1 + Math.min(5, Math.max(0, count - 1)) * 0.08),
                'resonanceFork',
                'shock',
                1.1,
            );
            nf172Bloom(e.x, e.y, '#ead8ff', radius, 'signal', 0);
            addRing(e.x, e.y, '#f5e8ff', radius, 2);
            sfx('magic');
        },
    },
    function (g) {
        g.strokeStyle = '#d8c9fa';
        g.lineWidth = 7;
        g.beginPath();
        g.moveTo(32, 55);
        g.lineTo(32, 34);
        g.moveTo(21, 10);
        g.lineTo(21, 30);
        g.quadraticCurveTo(32, 42, 43, 30);
        g.lineTo(43, 10);
        g.stroke();
        g.strokeStyle = '#8468ad';
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(32, 53);
        g.lineTo(32, 38);
        g.stroke();
        g.strokeStyle = '#e8d0f4';
        g.lineWidth = 1.8;
        g.beginPath();
        g.arc(32, 19, 23, -0.5, 0.5);
        g.arc(32, 19, 23, Math.PI - 0.5, Math.PI + 0.5);
        g.stroke();
    },
);

/* bottled-lantern */
nf172Item(
    'bottledLantern',
    {
        name: 'BOTTLED LANTERN',
        rarity: 'rare',
        price: 81,
        inspiration: "Will-o'-the-wisp / Spore Sac",
        source: 'https://riskofrain2.wiki.gg/wiki/Will-o%27-the-wisp',
        desc: 'Three kills kindle a bottled lantern. Your next dash releases three seeking fireflies behind you, leaving a luminous escape wake. Copies add fireflies, up to five; only one charged lantern is stored.',
        onKill: function (p, e, s) {
            s.charge = Math.min(3, (s.charge || 0) + 1);
        },
        onUpdate: function (p, step, s, count) {
            var serial = p.arsenalDashSerial || 0;
            if (s.seenDash === serial) return;
            var known = s.seenDash != null;
            s.seenDash = serial;
            if (!known || !p.isDashing || s.charge < 3) return;
            s.charge = 0;
            var a = Math.atan2(p.dashVector.y, p.dashVector.x) + Math.PI,
                shots = 3 + Math.min(2, Math.max(0, count - 1));
            for (var i = 0; i < shots; i++)
                bullets.push(
                    new Bullet({
                        x: p.x,
                        y: p.y,
                        angle: a + (i - (shots - 1) / 2) * 0.3,
                        speed: 6.3,
                        damage: 5.4 * p.damageMultiplier(),
                        friendly: true,
                        sourceId: 'bottledLantern',
                        type: 'nf172LanternMote',
                        radius: 4.2,
                        life: 100,
                        homing: 0.09,
                        color: '#f2e79c',
                        status: 'burn',
                        knockback: 1.2,
                    }),
                );
            capArray(bullets, 1200);
            nf172Bloom(p.x, p.y, '#eee7a8', 44, 'sun', a);
        },
        onDraw: function (p, g, s) {
            var charge = s.charge || 0;
            if (!charge) return;
            g.save();
            g.globalAlpha = 0.8;
            g.strokeStyle = '#dccc84';
            g.lineWidth = 1.4;
            var x = p.x - 24,
                y = p.y - 22;
            g.strokeRect(x - 5, y - 6, 10, 12);
            for (var i = 0; i < charge; i++) {
                g.fillStyle = i === 2 ? '#fff4b1' : '#d7cc8a';
                g.beginPath();
                g.arc(x + (i - 1) * 3, y, 1.4, 0, TAU);
                g.fill();
            }
            g.restore();
        },
    },
    function (g) {
        g.strokeStyle = '#a88c51';
        g.lineWidth = 3;
        g.beginPath();
        g.arc(32, 17, 10, Math.PI, TAU);
        g.stroke();
        g.fillStyle = '#475047';
        g.fillRect(18, 19, 28, 29);
        g.strokeStyle = '#d2b86b';
        g.strokeRect(18, 19, 28, 29);
        g.fillStyle = '#c5d990';
        g.globalAlpha = 0.55;
        g.fillRect(23, 24, 18, 19);
        g.globalAlpha = 1;
        g.fillStyle = '#fff0a4';
        g.beginPath();
        g.ellipse(32, 33, 5, 9, 0, 0, TAU);
        g.fill();
        g.fillStyle = '#d2b76c';
        g.fillRect(15, 17, 34, 5);
        g.fillRect(15, 47, 34, 6);
    },
);

runtime.defineProjectileModel('nf172LanternMote', {});

/* nf172lantern-mote */
runtime.defineProjectileRenderer('nf172LanternMote', {
    draw: function (b, g) {
        g.fillStyle = '#fff3b1';
        g.beginPath();
        g.arc(0, 0, 3.3, 0, TAU);
        g.fill();
        g.globalAlpha = 0.45;
        g.fillStyle = '#ebf4d3';
        var wing = 3 + Math.sin(b.age * 0.6) * 1.4;
        g.beginPath();
        g.ellipse(-1, -4, wing, 1.4, -0.5, 0, TAU);
        g.ellipse(-1, 4, wing, 1.4, 0.5, 0, TAU);
        g.fill();
    },
});
});

/* === src/content/items/memories-and-synergies.js === */
/* content/items/memories-and-synergies.js — data, mechanics, and static art belong to this content family. */
'use strict';

DKContentData.define("memories", {
  "ASHFIRE": {
    "color": "#ff7a2f",
    "name": "EMBER MEMORY"
  },
  "GOLD SCRIPT": {
    "color": "#ffd45a",
    "desc": "Every fifth attack is gilded; enemies drop 8% more coins.",
    "name": "ARCHIVE MEMORY"
  },
  "MOONFALL": {
    "color": "#c9d1ff",
    "name": "MOON MEMORY"
  },
  "MYCELIUM": {
    "color": "#6de7ff",
    "name": "SPORE MEMORY"
  },
  "NULL TIDE": {
    "color": "#ff4da6",
    "desc": "Every fifth attack gains pierce and a gentle inward pull.",
    "name": "VOID MEMORY"
  },
  "OVERCHARGE": {
    "color": "#b477ff",
    "name": "ARC MEMORY"
  },
  "OVERFORGE": {
    "color": "#ff6a32",
    "name": "FORGE MEMORY"
  },
  "PRISMATIC": {
    "color": "#efb0ff",
    "name": "GLASS MEMORY"
  },
  "SECOND HAND": {
    "color": "#ffd36a",
    "desc": "Attack and active-skill clocks run 8% faster.",
    "name": "CLOCK MEMORY"
  },
  "UNDERTOW": {
    "color": "#3bd5e6",
    "name": "TIDE MEMORY"
  },
  "WHITEOUT": {
    "color": "#8edbff",
    "name": "ICE MEMORY"
  },
  "WILDBLOOM": {
    "color": "#6fe38b",
    "name": "ROOT MEMORY"
  }
});

DKContentData.define("synergies", {
  "bubbleBonk": {
    "name": "BUBBLE BONK",
    "needs": [
      "item:bubbleWrap",
      "item:brickSock"
    ]
  },
  "clockworkBuddy": {
    "name": "CHARGED COMPANION",
    "needs": [
      "item:spareBattery",
      "item:toyRobot"
    ]
  },
  "dragonCourt": {
    "expansion": "1.7.1",
    "name": "OSSUARY COURT",
    "needs": [
      "weapon:stardustDragonStaff",
      "item:pygmyNecklace"
    ]
  },
  "duckSticks": {
    "name": "DUCK STICK PARADE",
    "needs": [
      "item:duckToy",
      "item:stick"
    ]
  },
  "firecrackerCourt": {
    "expansion": "1.7.1",
    "name": "FIRECRACKER COURT",
    "needs": [
      "weapon:impStaff",
      "weapon:firecracker"
    ]
  },
  "gadgetBench": {
    "name": "GADGET BENCH",
    "needs": [
      "item:toyRobot",
      "item:spareBattery",
      "item:cassettePlayer"
    ]
  },
  "galeEngine": {
    "name": "GALE ENGINE",
    "needs": [
      "item:pocketFan",
      "weapon:leafBlower"
    ]
  },
  "jungleSwarm": {
    "expansion": "1.7.1",
    "name": "BRIAR SWARM",
    "needs": [
      "weapon:hornetStaff",
      "weapon:snapthorn"
    ]
  },
  "lunchRun": {
    "name": "LUNCH RUN",
    "needs": [
      "item:lunchbox",
      "item:shoppingCart"
    ]
  },
  "partyLoop": {
    "name": "DISCO FEEDBACK",
    "needs": [
      "item:cassettePlayer",
      "weapon:discoBall"
    ]
  },
  "soupService": {
    "name": "SOUP SERVICE",
    "needs": [
      "item:garlicBread",
      "weapon:soupLadle"
    ]
  },
  "starGarden": {
    "expansion": "1.7.1",
    "name": "STAR GARDEN",
    "needs": [
      "item:manaFlower",
      "item:celestialMagnet"
    ]
  },
  "stingerSwarm": {
    "expansion": "1.7.1",
    "name": "STINGER SWARM",
    "needs": [
      "item:honeyComb",
      "item:sharkTooth"
    ]
  },
  "stormCourier": {
    "expansion": "1.7.1",
    "name": "STORM COURIER",
    "needs": [
      "item:cloudBottle",
      "item:blizzardBottle"
    ]
  },
  "thermalShock": {
    "name": "THERMAL SHOCK",
    "needs": [
      "item:miniFridge",
      "weapon:hotSauceBottle"
    ]
  }
});

function hasBuildPiece(p, piece) {
        var parts = piece.split(':'),
            id = parts[1];
        return parts[0] === 'item'
            ? !!(p.items && p.items[id])
            : parts[0] === 'weapon'
              ? !!p.getWeapon(id)
              : !!(p.activeSkills && p.activeSkills[id]);
    }

function synergyProgress(p, def) {
        var count = 0;
        for (var i = 0; i < def.needs.length; i++) if (hasBuildPiece(p, def.needs[i])) count++;
        return count;
    }

function synergyActive(p, id) {
        var def = SYNERGY_DEFS[id];
        return !!(p && def && synergyProgress(p, def) === def.needs.length);
    }

function synergyOfferHint(group, id) {
        if (!player) return '';
        var piece = group + ':' + id,
            result = '';
        for (var key in SYNERGY_DEFS) {
            var def = SYNERGY_DEFS[key];
            if (def.needs.indexOf(piece) < 0 || hasBuildPiece(player, piece)) continue;
            var have = synergyProgress(player, def);
            if (have === def.needs.length - 1) return 'COMPLETES ' + def.name;
            if (have > 0 && !result) result = 'BUILDS ' + def.name;
        }
        return result;
    }

DKBoot.add(7, "catalog", function () {
(DUNGEON_MEMORY_DEFS = {
        ASHFIRE: {
            name: 'EMBER MEMORY',
            color: '#ff7a2f',
            desc: 'Every fifth attack carries a small burning blast.',
        },
        WHITEOUT: {
            name: 'ICE MEMORY',
            color: '#8edbff',
            desc: 'Every fifth attack chills; armor recovers one second sooner.',
        },
        OVERCHARGE: {
            name: 'ARC MEMORY',
            color: '#b477ff',
            desc: 'Every fifth attack becomes seeking shock.',
        },
        'NULL TIDE': {
            name: 'VOID MEMORY',
            color: '#ff4da6',
            desc: 'Every fifth attack gains pierce and a gentle inward pull.',
        },
        WILDBLOOM: {
            name: 'ROOT MEMORY',
            color: '#6fe38b',
            desc: 'Every fifth attack seeks prey; prop breaks restore a little life.',
        },
        UNDERTOW: {
            name: 'TIDE MEMORY',
            color: '#3bd5e6',
            desc: 'Every fifth attack ricochets and pushes harder.',
        },
        'GOLD SCRIPT': {
            name: 'ARCHIVE MEMORY',
            color: '#ffd45a',
            desc: 'Every fifth attack is gilded; enemies drop 8% more coins.',
        },
        PRISMATIC: {
            name: 'GLASS MEMORY',
            color: '#efb0ff',
            desc: 'Every fifth attack refracts and bounces.',
        },
        OVERFORGE: {
            name: 'FORGE MEMORY',
            color: '#ff6a32',
            desc: 'Every fifth attack erupts in a burning impact.',
        },
        'SECOND HAND': {
            name: 'CLOCK MEMORY',
            color: '#ffd36a',
            desc: 'Attack and active-skill clocks run 8% faster.',
        },
        MOONFALL: {
            name: 'MOON MEMORY',
            color: '#c9d1ff',
            desc: 'Every fifth attack splits into pale hunting crescents.',
        },
        MYCELIUM: {
            name: 'SPORE MEMORY',
            color: '#6de7ff',
            desc: 'Every fifth attack spreads poison; poisoned deaths bloom.',
        },
    });
});

DKBoot.add(16, "synergies", function () {
(SYNERGY_DEFS = {
        thermalShock: {
            name: 'THERMAL SHOCK',
            needs: ['item:miniFridge', 'weapon:hotSauceBottle'],
            desc: 'Burning a chilled enemy creates a short steam blast.',
        },
        galeEngine: {
            name: 'GALE ENGINE',
            needs: ['item:pocketFan', 'weapon:leafBlower'],
            desc: 'Leaf Blower reaches farther and launches a stronger gust.',
        },
        lunchRun: {
            name: 'LUNCH RUN',
            needs: ['item:lunchbox', 'item:shoppingCart'],
            desc: 'Every Shopping Cart delivery also restores HP and armor.',
        },
        clockworkBuddy: {
            name: 'CHARGED COMPANION',
            needs: ['item:spareBattery', 'item:toyRobot'],
            desc: 'The robot fires faster and alternates in a shocking second bolt.',
        },
        bubbleBonk: {
            name: 'BUBBLE BONK',
            needs: ['item:bubbleWrap', 'item:brickSock'],
            desc: 'A defensive pop stuns and damages the enemies it shoves.',
        },
        duckSticks: {
            name: 'DUCK STICK PARADE',
            needs: ['item:duckToy', 'item:stick'],
            desc: 'Every third stick jab quacks out a small shockwave.',
        },
        partyLoop: {
            name: 'DISCO FEEDBACK',
            needs: ['item:cassettePlayer', 'weapon:discoBall'],
            desc: 'Every third disco volley adds four dancing lights and restores mana.',
        },
        soupService: {
            name: 'SOUP SERVICE',
            needs: ['item:garlicBread', 'weapon:soupLadle'],
            desc: 'The ladle’s fourth scoop makes a larger, hotter broth puddle and heals the knight.',
        },
        gadgetBench: {
            name: 'GADGET BENCH',
            needs: ['item:toyRobot', 'item:spareBattery', 'item:cassettePlayer'],
            desc: 'The companion sparks chain to an extra enemy when the full gadget set is assembled.',
        },
    });

runtime.bindContent('synergies', SYNERGY_DEFS);
});

DKBoot.add(19, "bind", function () {
runtime.bindContent('memories', DUNGEON_MEMORY_DEFS);
});

DKBoot.add(35, "memories", function () {
Player.prototype.beginMemoryAttack = function () {
        this.memoryAttackCount++;
        this.memoryPrimed = !!this.primeMemory && this.memoryAttackCount % 5 === 0;
    };

Player.prototype.applyMemoryProjectile = function (opts) {
        if (!this.memoryPrimed || !this.primeMemory) return opts;
        var kind = this.primeMemory;
        this.memoryPrimed = false;
        opts.memory = kind;
        if (kind === 'ASHFIRE') {
            opts.status = 'burn';
            opts.blast = Math.max(opts.blast || 0, 16);
        } else if (kind === 'WHITEOUT') opts.status = 'freeze';
        else if (kind === 'OVERCHARGE') {
            opts.status = 'shock';
            opts.homing = Math.max(opts.homing || 0, 0.035);
            opts.damage *= 1.07;
        } else if (kind === 'NULL TIDE') {
            opts.vortex = Math.max(opts.vortex || 0, 55);
            opts.pierce = (opts.pierce || 0) + 1;
        } else if (kind === 'WILDBLOOM') opts.homing = Math.max(opts.homing || 0, 0.04);
        else if (kind === 'UNDERTOW') {
            opts.knockback = (opts.knockback || 0) + 4;
            opts.bounce = (opts.bounce || 0) + 1;
        } else if (kind === 'GOLD SCRIPT') {
            opts.damage *= 1.12;
            if (!opts.crit) opts.damage *= 3;
            opts.crit = true;
        } else if (kind === 'PRISMATIC') {
            opts.prism = true;
            opts.bounce = (opts.bounce || 0) + 1;
        } else if (kind === 'OVERFORGE') {
            opts.damage *= 1.1;
            opts.status = 'burn';
            opts.blast = Math.max(opts.blast || 0, 22);
        } else if (kind === 'SECOND HAND') {
            opts.chrono = true;
            opts.speed *= 1.15;
        } else if (kind === 'MOONFALL') {
            opts.homing = Math.max(opts.homing || 0, 0.045);
            opts.moonSplit = true;
        } else if (kind === 'MYCELIUM') {
            opts.status = 'poison';
            opts.homing = Math.max(opts.homing || 0, 0.035);
        }
        return opts;
    };

Player.prototype.releasePrimedMemory = function () {
        if (!this.memoryPrimed || !this.primeMemory) return;
        var kind = this.primeMemory,
            def = DUNGEON_MEMORY_DEFS[kind],
            target = closestEnemy(this.x, this.y, 620);
        this.memoryPrimed = false;
        if (!target) {
            var tx = this.x + Math.cos(this.angle) * 110,
                ty = this.y + Math.sin(this.angle) * 110;
            addRing(tx, ty, def.color, 34, 2);
            return;
        }
        if (kind === 'ASHFIRE' || kind === 'OVERFORGE')
            explode(
                target.x,
                target.y,
                kind === 'OVERFORGE' ? 56 : 42,
                4 * this.damageMultiplier(),
                true,
                def.color,
                'burn',
                false,
            );
        else if (kind === 'MOONFALL') {
            for (var m = -1; m <= 1; m += 2)
                bullets.push(
                    new Bullet({
                        x: this.x,
                        y: this.y,
                        angle: this.angle + m * 0.28,
                        speed: 12,
                        damage: 4 * this.damageMultiplier(),
                        friendly: true,
                        color: def.color,
                        radius: 6,
                        pierce: 1,
                        homing: 0.07,
                        moonSplit: true,
                        sourceId: 'moonMemory',
                    }),
                );
        } else {
            var status =
                kind === 'WHITEOUT'
                    ? 'freeze'
                    : kind === 'OVERCHARGE'
                      ? 'shock'
                      : kind === 'MYCELIUM'
                        ? 'poison'
                        : kind === 'NULL TIDE'
                          ? 'rift'
                          : '';
            damageEnemy(target, 4 * this.damageMultiplier(), {
                status: status,
                direct: true,
                knockback: kind === 'UNDERTOW' ? 6 : 0,
                angle: this.angle,
            });
        }
        addRing(target.x, target.y, def.color, 52, 3);
    };

Player.prototype.applyResonanceProjectile = function (opts) {
        var kind = this.resonanceKind;
        if (this.resonanceTimer > 0) {
            opts.resonance = kind;
            if (kind === 'ASHFIRE') {
                opts.status = 'burn';
                opts.blast = Math.max(opts.blast || 0, 26);
            } else if (kind === 'WHITEOUT') {
                opts.status = 'freeze';
                opts.blast = Math.max(opts.blast || 0, 18);
            } else if (kind === 'OVERCHARGE') {
                opts.status = 'shock';
                opts.homing = Math.max(opts.homing || 0, 0.045);
                opts.damage *= 1.12;
            } else if (kind === 'NULL TIDE') {
                opts.vortex = Math.max(opts.vortex || 0, 90);
                opts.pierce = (opts.pierce || 0) + 1;
            } else if (kind === 'WILDBLOOM') {
                opts.homing = Math.max(opts.homing || 0, 0.055);
            } else if (kind === 'UNDERTOW') {
                opts.knockback = (opts.knockback || 0) + 7;
                opts.bounce = (opts.bounce || 0) + 1;
            } else if (kind === 'GOLD SCRIPT') {
                opts.damage *= 1.2;
                if (!opts.crit) opts.damage *= 3;
                opts.crit = true;
            } else if (kind === 'PRISMATIC') {
                opts.prism = true;
                opts.bounce = (opts.bounce || 0) + 1;
            } else if (kind === 'OVERFORGE') {
                opts.damage *= 1.2;
                opts.status = 'burn';
                opts.blast = Math.max(opts.blast || 0, 32);
            } else if (kind === 'SECOND HAND') {
                opts.chrono = true;
                opts.speed *= 1.25;
                opts.damage *= 1.1;
            } else if (kind === 'MOONFALL') {
                opts.homing = Math.max(opts.homing || 0, 0.07);
                opts.pierce = (opts.pierce || 0) + 1;
                opts.moonSplit = true;
            } else if (kind === 'MYCELIUM') {
                opts.status = 'poison';
                opts.homing = Math.max(opts.homing || 0, 0.055);
            }
        }
        return this.applyMemoryProjectile(opts);
    };
});

DKBoot.add(85, "summon-synergies", function () {
SYNERGY_DEFS.jungleSwarm = {
        name: 'BRIAR SWARM',
        needs: ['weapon:hornetStaff', 'weapon:snapthorn'],
        desc: 'Briar Covenant focuses the hornets; their stingers open its blooming sigils into poison bursts.',
    };

SYNERGY_DEFS.firecrackerCourt = {
        name: 'FIRECRACKER COURT',
        needs: ['weapon:impStaff', 'weapon:firecracker'],
        desc: 'Brand the lead enemy, then let a piercing imp fireball consume the mark for a fiery explosion through the crowd.',
    };

SYNERGY_DEFS.dragonCourt = {
        name: 'OSSUARY COURT',
        needs: ['weapon:stardustDragonStaff', 'item:pygmyNecklace'],
        desc: 'A fifth invested companion slot grows another length of the Ossuary Wyrm, strengthening its body and sweeping tail.',
    };

[
        'stormCourier',
        'stingerSwarm',
        'starGarden',
        'jungleSwarm',
        'firecrackerCourt',
        'dragonCourt',
    ].forEach(function (id) {
        SYNERGY_DEFS[id].expansion = '1.7.1';
    });
});
