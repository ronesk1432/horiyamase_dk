/* Thrown weapons, historical firearms, nightfall arsenal, and signature weapons */

/* === src/content/weapons/thrown.js === */
/* content/weapons/thrown.js — data, mechanics, and static art belong to this content family. */
'use strict';

DKContentData.define("weapons", {
  "boneJavelin": {
    "category": "THROWN",
    "color": "#c8dce7",
    "damage": 7,
    "expansion": "1.7.1",
    "grip": "thrown",
    "handler": "arsenalJavelin",
    "icon": "↟",
    "id": "boneJavelin",
    "inspiration": "Bone Javelin",
    "name": "IRON JAVELIN",
    "originalDesign": true,
    "price": 50,
    "rarity": "uncommon",
    "rate": 650,
    "revision": "Reforged",
    "source": "https://terraria.wiki.gg/wiki/Bone_Javelin",
    "speed": 16,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Throw a spear that embeds in the first enemy it hits; it does not pierce through that enemy.",
          "th": "ขว้างหอกให้ปักติดกับศัตรูตัวแรกที่โดน โดยไม่ทะลุผ่านศัตรูตัวนั้น"
        },
        {
          "en": "Each embedded spear deals {ratio}% of its impact damage every {tick} second for {duration} seconds. Up to {cap} spears can remain in one enemy.",
          "th": "หอกแต่ละเล่มที่ปักอยู่สร้างความเสียหาย {ratio}% ของแรงปะทะทุก {tick} วินาที เป็นเวลา {duration} วินาที ปักซ้อนในศัตรูหนึ่งตัวได้สูงสุด {cap} เล่ม",
          "fields": {
            "ratio": {
              "path": "runtime.thrownContent181.weapons.boneJavelin.config.periodicDamage.ratio",
              "format": "percent",
              "tone": "damage"
            },
            "tick": {
              "path": "runtime.thrownContent181.weapons.boneJavelin.config.periodicDamage.intervalFrames",
              "format": "secondsFromFrames",
              "tone": "condition"
            },
            "duration": {
              "path": "runtime.thrownContent181.weapons.boneJavelin.config.attachToTarget.durationFrames",
              "format": "secondsFromFrames",
              "tone": "condition"
            },
            "cap": {
              "path": "runtime.thrownContent181.weapons.boneJavelin.config.attachToTarget.maxPerTarget",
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
  "boomerangCog": {
    "category": "THROWN",
    "color": "#e0a93b",
    "damage": 7,
    "grip": "classic_boomerangCog",
    "handler": "classicCog",
    "heldRenderer": "classic_boomerangCog",
    "icon": "✣",
    "id": "boomerangCog",
    "name": "RETURNING COG",
    "pose": "THROWN",
    "price": 45,
    "rarity": "uncommon",
    "rate": 720,
    "releasePoint": 0.38,
    "reworkedIn": "1.8.3",
    "speed": 13,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Throw a clockwork cog, then catch its return. It cuts on both passes; a clean catch brings the next throw ready sooner.",
          "th": "ขว้างเฟืองโจมตีทั้งขาไปและขากลับ หากรับเฟืองได้พอดีจังหวะ จะขว้างครั้งถัดไปได้เร็วขึ้น"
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
  "bouncyGrenade": {
    "category": "THROWN",
    "color": "#ff91cc",
    "damage": 10,
    "expansion": "1.7.1",
    "grip": "thrown",
    "handler": "arsenalGrenade",
    "icon": "◉",
    "id": "bouncyGrenade",
    "inspiration": "Bouncy Grenade",
    "name": "BOUNCY GRENADE",
    "price": 53,
    "rarity": "uncommon",
    "rate": 750,
    "source": "https://terraria.wiki.gg/wiki/Bouncy_Grenade",
    "speed": 10.5,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Lob a pink-gel bomb over the floor. It rebounds from stone and explodes on contact or when its blinking fuse runs out.",
          "th": "ขว้างระเบิดเจลสีชมพู เด้งหินและระเบิดเมื่อชนศัตรูหรือชนวนหมด"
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
  "killerDeck": {
    "category": "THROWN",
    "color": "#ff73d4",
    "damage": 4.8,
    "expansion": "1.7.1",
    "grip": "thrown",
    "handler": "arsenalDeck",
    "icon": "♠",
    "id": "killerDeck",
    "inspiration": "Killing Deck",
    "mana": 4,
    "name": "KILLER DECK",
    "price": 88,
    "rarity": "rare",
    "rate": 540,
    "source": "https://terraria.wiki.gg/wiki/Killing_Deck",
    "speed": 14,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A real four-beat trick: one card → front/back pair → six-card fan → recall. Cards stick, then slice home for 150% damage through walls. Inspired by Terraria’s Killing Deck.",
          "th": "สี่จังหวะ: ไพ่เดี่ยว → คู่หน้าหลัง → พัดหกใบ → เรียกกลับ ไพ่ปักแล้วตัดกลับผ่านกำแพงด้วยดาเมจ 150% ได้แรงบันดาลใจจาก Killing Deck ใน Terraria"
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
  "oracleDeck": {
    "attackDuration": 18,
    "category": "THROWN",
    "color": "#ff73d4",
    "damage": 14,
    "grip": "oracleDeck18",
    "handler": "reworkOracle184",
    "heldRenderer": "rework184_oracleDeck",
    "icon": "▱",
    "id": "oracleDeck",
    "mana": 0,
    "name": "ORACLE DECK",
    "pose": "oracleDeck18",
    "price": 118,
    "rarity": "epic",
    "rate": 540,
    "releasePoint": 0.46,
    "speed": 12,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Throw enchanted cards by hand. Draw from the supporting hand, flick the selected fate outward, then show an empty throwing hand. Every shuffled pack includes Ember, Frost, Storm and Void. No mana cost.",
          "th": "ขว้างไพ่เวทด้วยมือ จั่วด้วยมือประคองแล้วสะบัดออก สำรับที่สับแต่ละชุดมีไฟ น้ำแข็ง พายุ และความว่าง ไม่ใช้มานา"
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
  "shadowflameKnife": {
    "category": "THROWN",
    "color": "#b878ff",
    "damage": 7,
    "expansion": "1.7.1",
    "grip": "thrown",
    "handler": "arsenalShadowknife",
    "icon": "†",
    "id": "shadowflameKnife",
    "inspiration": "Shadowflame Knife",
    "name": "WIDOW’S FANG",
    "originalDesign": true,
    "price": 82,
    "rarity": "rare",
    "rate": 520,
    "revision": "Reforged",
    "source": "https://terraria.wiki.gg/wiki/Shadowflame_Knife",
    "speed": 15,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A curved fang ricochets between three enemies. Each strike stitches a violet silk thread that follows its victims and slows enemies crossing it.",
          "th": "เขี้ยวโค้งเด้งระหว่างศัตรูสามตัว แต่ละครั้งสร้างใยสีม่วงตามตัวเหยื่อและทำให้ศัตรูที่ผ่านช้าลง"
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
  "sunspool": {
    "category": "THROWN",
    "color": "#ffd49a",
    "damage": 7.6,
    "expansion": "1.7.2",
    "grip": "thrown",
    "handler": "nf172Sunspool",
    "icon": "❂",
    "id": "sunspool",
    "inspiration": "Dynamite / Celebration Mk2",
    "name": "SUNSPOOL",
    "originalDesign": true,
    "price": 84,
    "rarity": "rare",
    "rate": 880,
    "releasePoint": 0.34,
    "source": "https://terraria.wiki.gg/wiki/Celebration_Mk2",
    "speed": 7.5,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Lob a weighted golden spool with a high arc and a floor shadow. On landing, it unfurls a sunburst ribbon that lashes nearby enemies three times. Three blooming ribbons can coexist.",
          "th": "ขว้างหลอดทองวิถีสูงพร้อมเงาพื้น เมื่อตกคลี่ริบบิ้นตะวันฟาดศัตรูใกล้สามครั้ง มีพร้อมกันได้สามเส้น"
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
  "thornChakram": {
    "category": "THROWN",
    "color": "#e8ddbc",
    "damage": 7,
    "expansion": "1.7.1",
    "grip": "thrown",
    "handler": "arsenalChakram",
    "icon": "✺",
    "id": "thornChakram",
    "inspiration": "Thorn Chakram",
    "name": "OSSUARY HALO",
    "originalDesign": true,
    "price": 52,
    "rarity": "uncommon",
    "rate": 600,
    "revision": "Reforged",
    "source": "https://terraria.wiki.gg/wiki/Thorn_Chakram",
    "speed": 13,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Fling an ivory ossuary ring. It rebounds from stone, cuts again on return, and ruptures three marrow motes when a return cut lands.",
          "th": "ขว้างวงกระดูกงาช้าง เด้งหินและตัดซ้ำเมื่อกลับ การตัดขากลับปล่อยเม็ดไขกระดูกระเบิดสามเม็ด"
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
  "throwingKnives": {
    "category": "THROWN",
    "color": "#e2e9f3",
    "damage": 3.2,
    "expansion": "1.7.1",
    "grip": "thrown",
    "handler": "arsenalKnives",
    "icon": "†",
    "id": "throwingKnives",
    "inspiration": "Throwing Knife",
    "name": "THROWING KNIVES",
    "price": 28,
    "rarity": "common",
    "rate": 430,
    "source": "https://terraria.wiki.gg/wiki/Throwing_Knife",
    "speed": 14.5,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Wind up and flick two spinning blades in a visible arc. They pierce one body; their shadows follow below.",
          "th": "ง้างแล้วสะบัดมีดหมุนสองเล่มเป็นแนวโค้ง เจาะได้หนึ่งตัว มีเงาตามพื้น"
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
  "vampireKnives": {
    "category": "THROWN",
    "color": "#ff5574",
    "damage": 4,
    "expansion": "1.7.1",
    "grip": "thrown",
    "handler": "arsenalVampire",
    "icon": "❖",
    "id": "vampireKnives",
    "inspiration": "Vampire Knives",
    "name": "VAMPIRE KNIVES",
    "price": 118,
    "rarity": "epic",
    "rate": 500,
    "source": "https://terraria.wiki.gg/wiki/Vampire_Knives",
    "speed": 15,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Fan four blood-red daggers. Hits return curved life ribbons: up to .12 HP per hit and .32 HP per cast. Their strength fades with distance.",
          "th": "ขว้างมีดเลือด 4 เล่มเป็นรูปพัด เมื่อโจมตีโดนจะส่งสายพลังกลับมาฟื้นฟูพลังชีวิต สูงสุด 0.12 หน่วยต่อครั้ง และรวมไม่เกิน 0.32 หน่วยต่อการร่าย ประสิทธิภาพลดลงตามระยะทาง"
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
  }
});

function thrownLeadAngle185(owner,w,target,angle) {
    if (!w || w.category!=='THROWN' || !target) return angle;
    var dx=target.x-owner.x,dy=target.y-owner.y,distance=Math.hypot(dx,dy),speed=w.speed||12,
        vx=target.throwVelocityX185||0,vy=target.throwVelocityY185||0;
    var leadOwner = owner || player;
    if(w.id==='oracleDeck'&&runtime.fantasy184&&leadOwner){
        var fate=runtime.fantasy184.state(leadOwner,w,{floating:owner!==player}).nextFate;
        if(fate==='Void')speed=9;
    }
    var time=Math.max(0,distance-22)/speed,a=vx*vx+vy*vy-speed*speed,b=2*(dx*vx+dy*vy),
        discriminant=b*b-4*a*distance*distance;
    if(a<-.01&&discriminant>=0){
        var intercept=(-b-Math.sqrt(discriminant))/(2*a);
        if(intercept>=0)time=Math.max(0,intercept-22/speed);
    }
    time=w.id==='sunspool'?38:Math.min(42,time);
    var lead=Math.atan2(target.y+vy*time-owner.y,target.x+vx*time-owner.x);
    // Modest predictive aim travels through the established smooth aim update.
    // Abruptly teleporting or charging targets cannot snap the player's facing.
    return angle+clamp(angleDiff(lead,angle),-.24,.24);
}

function releaseThrown185(owner,s) {
    var angle=owner.angle;
    if (!joystick.active && !isTouchDevice()) {
        var tx=mouse.x/currentZoom+camera.x,ty=mouse.y/currentZoom+camera.y;
        if (Math.hypot(tx-owner.x,ty-owner.y)>2) angle=Math.atan2(ty-owner.y,tx-owner.x);
    }
    s.angle=angle;
    pendingShots.forEach(function(echo){
        if(echo.kind==='attackEcho'&&echo.throwSerial185===s.throwSerial185&&echo.weaponId===s.weapon.id)echo.angle=angle;
    });
    runtime.weapons.execute(owner,s.weapon,{angle:angle,power:1,burstIndex:0});
}

DKBoot.add(9, "boomerang-cog", function () {
WEAPON_SEED["boomerangCog"] = Object.assign({}, GAME_DATA.weapons["boomerangCog"], {
handler:"boomerang",
category:"GUN",

});
});

DKBoot.add(11, "oracle-deck", function () {
WEAPON_SEED["oracleDeck"] = Object.assign({}, GAME_DATA.weapons["oracleDeck"], {
handler:"oracle",
category:"MAGIC",

});
});

DKBoot.add(65, "arcane-arsenal", function () {
arsenalWeapon('throwingKnives', {
        name: 'THROWING KNIVES',
        icon: '†',
        category: 'THROWN',
        rarity: 'common',
        damage: 3.2,
        rate: 430,
        speed: 10.5,
        color: '#e2e9f3',
        price: 28,
        handler: 'arsenalKnives',
        grip: 'thrown',
        inspiration: 'Throwing Knife',
        desc: 'Wind up and flick two spinning blades in a visible arc. They pierce one body; their shadows follow below.',
    });

arsenalWeapon('boneJavelin', {
        name: 'IRON JAVELIN',
        icon: '↟',
        category: 'THROWN',
        rarity: 'uncommon',
        damage: 7,
        rate: 650,
        speed: 11.2,
        color: '#c8dce7',
        price: 50,
        handler: 'arsenalJavelin',
        grip: 'thrown',
        inspiration: 'Bone Javelin',
        desc: 'A forged iron spear sticks in its target, dealing damage for six seconds. Stack up to six embedded spears.',
        originalDesign: true,
        revision: 'Reforged',
    });

arsenalWeapon('bouncyGrenade', {
        name: 'BOUNCY GRENADE',
        icon: '◉',
        category: 'THROWN',
        rarity: 'uncommon',
        damage: 10,
        rate: 750,
        speed: 7.2,
        color: '#ff91cc',
        price: 53,
        handler: 'arsenalGrenade',
        grip: 'thrown',
        inspiration: 'Bouncy Grenade',
        desc: 'Lob a pink-gel bomb over the floor. It rebounds from stone and explodes on contact or when its blinking fuse runs out.',
    });

arsenalWeapon('thornChakram', {
        name: 'OSSUARY HALO',
        icon: '✺',
        category: 'THROWN',
        rarity: 'uncommon',
        damage: 7,
        rate: 600,
        speed: 10.8,
        color: '#e8ddbc',
        price: 52,
        handler: 'arsenalChakram',
        grip: 'thrown',
        inspiration: 'Thorn Chakram',
        desc: 'Fling an ivory ossuary ring. It rebounds from stone, cuts again on return, and ruptures three marrow motes when a return cut lands.',
        originalDesign: true,
        revision: 'Reforged',
    });

arsenalWeapon('shadowflameKnife', {
        name: 'WIDOW’S FANG',
        icon: '†',
        category: 'THROWN',
        rarity: 'rare',
        damage: 7,
        rate: 520,
        speed: 11.5,
        color: '#b878ff',
        price: 82,
        handler: 'arsenalShadowknife',
        grip: 'thrown',
        inspiration: 'Shadowflame Knife',
        desc: 'A curved fang ricochets between three enemies. Each strike stitches a violet silk thread that follows its victims and slows enemies crossing it.',
        originalDesign: true,
        revision: 'Reforged',
    });

arsenalWeapon('killerDeck', {
        name: 'KILLER DECK',
        icon: '♠',
        category: 'THROWN',
        rarity: 'rare',
        damage: 4.8,
        rate: 540,
        speed: 12,
        mana: 4,
        color: '#f883ce',
        price: 88,
        handler: 'arsenalDeck',
        grip: 'thrown',
        inspiration: 'Killing Deck',
        desc: 'A real four-beat trick: one card → front/back pair → six-card fan → recall. Cards stick, then slice home for 150% damage through walls. Inspired by Terraria’s Killing Deck.',
    });

arsenalWeapon('vampireKnives', {
        name: 'VAMPIRE KNIVES',
        icon: '❖',
        category: 'THROWN',
        rarity: 'epic',
        damage: 4,
        rate: 500,
        speed: 12.5,
        color: '#ff5574',
        price: 118,
        handler: 'arsenalVampire',
        grip: 'thrown',
        inspiration: 'Vampire Knives',
        desc: 'Fan four blood-red daggers. Hits return curved life ribbons: up to .12 HP per hit and .32 HP per cast. Their strength fades with distance.',
    });
});

DKBoot.add(67, "arsenal-knives", function () {
runtime.defineWeaponHandler('arsenalKnives', {
        attack: function (p, w, c) {
            for (var i = 0; i < 2; i++)
                arsenalShot(p, w, c, {
                    angle: (c.angle == null ? p.angle : c.angle) + (i - 0.5) * 0.08,
                    type: 'arsenalKnife',
                    thrown: true,
                    flightTime: 40,
                    lift: 21,
                    spin: 0.32,
                    pierce: 1,
                    life: 45,
                });
        },
    });

/* arsenal-javelin */
runtime.defineWeaponHandler('arsenalJavelin', {
        attack: function (p, w, c) {
            arsenalShot(p, w, c, {
                type: 'arsenalJavelin',
                thrown: true,
                flightTime: 42,
                lift: 25,
                radius: 6,
                life: 48,
                knockback: 4,
            });
        },
    });

/* arsenal-grenade */
runtime.defineWeaponHandler('arsenalGrenade', {
        attack: function (p, w, c) {
            arsenalShot(p, w, c, {
                type: 'arsenalGrenade',
                thrown: true,
                flightTime: 37,
                lift: 46,
                spin: 0.13,
                radius: 8,
                life: 82,
                bounce: 7,
                blast: 87,
                knockback: 6,
            });
        },
    });

/* arsenal-chakram */
runtime.defineWeaponHandler('arsenalChakram', {
        attack: function (p, w, c) {
            arsenalShot(p, w, c, {
                type: 'arsenalChakram',
                thrown: true,
                flightTime: 32,
                lift: 15,
                spin: 0.28,
                radius: 10,
                life: 140,
                returning: true,
                returnAge: 32,
                bounce: 2,
                status: '',
            });
        },
    });

/* arsenal-shadowknife */
runtime.defineWeaponHandler('arsenalShadowknife', {
        attack: function (p, w, c) {
            arsenalShot(p, w, c, {
                type: 'arsenalShadowknife',
                thrown: true,
                flightTime: 45,
                lift: 23,
                spin: 0.2,
                radius: 6,
                life: 70,
                pierce: 2,
                status: '',
                knifeRicochets: 2,
                threadFromX: p.x,
                threadFromY: p.y,
                threadFromId: 0,
            });
        },
    });

/* arsenal-deck */
runtime.defineWeaponHandler('arsenalDeck', {
        attack: function (p, w, c) {
            var stage = w.deckStage || 0,
                a = c.angle == null ? p.angle : c.angle,
                live = bullets.filter(function (b) {
                    return !b.dead && b.sourceId === w.id;
                });
            if (stage === 3 && live.length) {
                live.forEach(arsenalRecall);
                w.deckStage = 0;
                addRing(p.x, p.y, '#ffc8eb', 90, 3);
                addFloat('RECALL · 150%', p.x, p.y - 39, '#ffd1eb');
                return;
            }
            if (stage === 3) stage = 0;
            var count = stage === 2 ? 6 : stage === 1 ? 2 : 1;
            for (var k = 0; k < count; k++) {
                var ca = stage === 1 ? a + k * Math.PI : stage === 2 ? a + [-0.38, -0.19, -0.025, 0.025, 0.19, 0.38][k] : a;
                arsenalShot(p, w, c, {
                    angle: ca,
                    type: 'arsenalCard',
                    thrown: true,
                    flightTime: 44,
                    lift: 22,
                    spin: 0.15,
                    radius: 6,
                    life: 66,
                    pierce: 999,
                    cardBaseAngle: ca,
                    cardSuit: ++arsenal171.serial % 4,
                });
            }
            w.deckStage = stage + 1;
        },
    });
});

DKBoot.add(69, "arsenal-vampire", function () {
runtime.defineWeaponHandler('arsenalVampire', {
        attack: function (p, w, c) {
            var cast = { healed: 0 };
            for (var k = 0; k < 4; k++)
                arsenalShot(p, w, c, {
                    angle: (c.angle == null ? p.angle : c.angle) + [-0.18, -0.035, 0.035, 0.18][k],
                    type: 'arsenalVampire',
                    thrown: true,
                    flightTime: 36,
                    lift: 12,
                    spin: 0.18,
                    radius: 5,
                    life: 49,
                    vampireCast: cast,
                });
        },
    });
});

DKBoot.add(71, "arsenal-knife", function () {
runtime.defineProjectileRenderer('arsenalKnife', {
        draw: function (b, g) {
            arsenalLift(b, g);
            arsenalKnifeArt(g, '#d9f0fa');
        },
    });

/* arsenal-shadowknife */
runtime.defineProjectileRenderer('arsenalShadowknife', {
        draw: function (b, g) {
            arsenalLift(b, g);
            g.shadowBlur = (runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off') ? (5) : 0;
            arsenalFangArt(g);
        },
    });

/* arsenal-vampire */
runtime.defineProjectileRenderer('arsenalVampire', {
        draw: function (b, g) {
            arsenalLift(b, g);
            arsenalKnifeArt(g, '#ff6782');
        },
    });

/* arsenal-javelin */
runtime.defineProjectileRenderer('arsenalJavelin', {
        draw: function (b, g) {
            arsenalLift(b, g);
            g.strokeStyle = '#899dab';
            g.lineWidth = 4;
            g.beginPath();
            g.moveTo(-22, 0);
            g.lineTo(14, 0);
            g.stroke();
            g.strokeStyle = '#d9eaf2';
            g.lineWidth = 1.4;
            g.beginPath();
            g.moveTo(-20, -1);
            g.lineTo(13, -1);
            g.stroke();
            arsenalPolygon(
                g,
                [
                    [23, 0],
                    [9, -5],
                    [12, 0],
                    [9, 5],
                ],
                '#e5edf0',
                '#435563',
            );
            g.strokeStyle = '#706354';
            g.lineWidth = 3;
            g.beginPath();
            g.moveTo(-12, -3);
            g.lineTo(-12, 3);
            g.moveTo(-7, -3);
            g.lineTo(-7, 3);
            g.stroke();
        },
    });

/* arsenal-card */
runtime.defineProjectileRenderer('arsenalCard', {
        draw: function (b, g) {
            if (b.cardReturn) {
                g.save();
                g.shadowBlur = 0;
                g.globalAlpha = 0.6;
                g.strokeStyle = '#ffd5ef';
                g.lineWidth = 1.5;
                for (var ribbon = -1; ribbon <= 1; ribbon += 2) {
                    g.beginPath();
                    g.moveTo(-7, ribbon * 3);
                    g.bezierCurveTo(
                        -15,
                        ribbon * 8 + Math.sin(b.age * 0.22) * 3,
                        -26,
                        ribbon * 2,
                        -37,
                        ribbon * 5,
                    );
                    g.stroke();
                }
                g.restore();
            }
            arsenalLift(b, g);
            arsenalCardArt(g, b.cardSuit);
        },
    });

/* arsenal-grenade */
runtime.defineProjectileRenderer('arsenalGrenade', {
        draw: function (b, g) {
            arsenalLift(b, g);
            g.fillStyle = '#672748';
            g.strokeStyle = '#ffc0e2';
            g.lineWidth = 2;
            g.beginPath();
            g.arc(0, 0, 8, 0, TAU);
            g.fill();
            g.stroke();
            g.fillStyle = '#ff8acd';
            g.fillRect(-6, -2, 12, 4);
            g.fillStyle = '#c9d3df';
            g.fillRect(-3, -11, 6, 4);
            g.strokeStyle = b.age % 10 < 5 ? '#fff6ab' : '#ff914d';
            g.lineWidth = 2;
            g.beginPath();
            g.moveTo(0, -10);
            g.quadraticCurveTo(8, -15, 9, -10);
            g.stroke();
            if (b.life < 24) {
                g.strokeStyle = '#ffeffa';
                g.beginPath();
                g.arc(0, 0, 10 + Math.sin(b.age) * 2, 0, TAU);
                g.stroke();
            }
        },
    });

/* arsenal-chakram */
runtime.defineProjectileRenderer('arsenalChakram', {
        draw: function (b, g) {
            arsenalLift(b, g);
            arsenalHaloArt(g, 10);
        },
    });
});

DKBoot.add(136, "thrown", function () {
(function(){
    var speeds={throwingKnives:14.5,boneJavelin:16,bouncyGrenade:10.5,thornChakram:13,shadowflameKnife:15,killerDeck:14,vampireKnives:15,boomerangCog:13};
    Object.keys(speeds).forEach(function(id){WEAPON_DEFS[id].speed=speeds[id];});
    WEAPON_DEFS.chainFlail.color='#8bcbd0';
    function isThrown(b){var w=WEAPON_DEFS[b.sourceId];return !!(b.friendly&&!b.ballistic&&w&&w.category==='THROWN');}
    var throwCandidates=[];
    function firstContact(b,x0,y0,x1,y1){
        var best=null,t=Infinity,r=b.radius||4;
        function consider(kind,e,key){
            var hit=sisuSegmentHit(x0,y0,x1,y1,e.x,e.y,r+e.radius);
            if(hit<t){t=hit;best={kind:kind,target:e,key:key,t:hit};}
        }
        // Cover wins an exact tie so a projectile cannot damage a foe behind it.
        if(!b.ghost)for(var oi=0;oi<obstacles.length;oi++){var o=obstacles[oi];if(!o.dead)consider('wall',o,'wall'+oi);}
        for(var pi=0;pi<biomeProps.length;pi++){var prop=biomeProps[pi],key='p'+prop.id;if(!prop.dead&&!b.hitIds[key])consider('prop',prop,key);}
        var cx=(x0+x1)/2,cy=(y0+y1)/2,range=Math.hypot(x1-x0,y1-y0)/2+r+50;
        fillEnemyCandidates(cx,cy,range,throwCandidates);
        perfStats.collisionCandidates+=throwCandidates.length;
        for(var ei=0;ei<throwCandidates.length;ei++){var e=throwCandidates[ei];
            perfStats.collisionChecks++;if(!e.dead&&!e.hidden&&!b.hitIds[e.id])consider('enemy',e,e.id);}
        return best;
    }
    function wallContact(b,o){
        var dx=b.x-o.x,dy=b.y-o.y,d=Math.hypot(dx,dy)||1,nx=dx/d,ny=dy/d;
        if(b.bounce>0){
            var dot=b.vx*nx+b.vy*ny;b.vx-=2*dot*nx;b.vy-=2*dot*ny;b.bounce--;b.damage*=1.12;
            b.x=o.x+nx*(o.radius+b.radius+1);b.y=o.y+ny*(o.radius+b.radius+1);
            addParticles(b.x,b.y,b.color,3,2);
            if(b.type==='arsenalGrenade')arsenalImpact(b.x,b.y,'bounce','#ffc2dd',22);
            if(b.sourceId==='ricochetRevolver'){b.bankBounces=(b.bankBounces||0)+1;pushEffect({type:'gun184BankSpark',x:b.x,y:b.y,angle:Math.atan2(b.vy,b.vx),color:b.color,life:1});classicActionSound(player,WEAPON_DEFS.ricochetRevolver,'impact');}
        }else if(b.returning){
            b.returningHome=true;b.hitIds={};b.vx*=-.7;b.vy*=-.7;
            b.x=o.x+nx*(o.radius+b.radius+1);b.y=o.y+ny*(o.radius+b.radius+1);
        }else b.expire();
    }
    function travelContact(b,x0,y0,x1,y1){
        for(var hitCount=0;hitCount<24&&!b.dead&&!b.noContact;hitCount++){
            var hit=firstContact(b,x0,y0,x1,y1);
            if(!hit){b.x=x1;b.y=y1;return;}
            var t=hit.kind==='wall'?hit.t:Math.min(1,hit.t+.0005/Math.max(.001,Math.hypot(x1-x0,y1-y0)));
            b.x=x0+(x1-x0)*t;b.y=y0+(y1-y0)*t;
            if(hit.kind==='wall'){wallContact(b,hit.target);return;}
            var returning=b.returningHome,vx=b.vx,vy=b.vy;
            handleBulletCollision185(b);
            if(b.dead||b.noContact||!b.friendly||b.returningHome!==returning)return;
            if(Math.abs(b.vx-vx)+Math.abs(b.vy-vy)>.0001)return;
            // A shield or content-specific onHit callback can consume the contact
            // without entering hitIds. Stop safely rather than repeating it.
            if(!b.hitIds[hit.key])return;
            x0=b.x;y0=b.y;
        }
    }
    runtime.combat185={leadAngle:thrownLeadAngle185,firstContact:firstContact,travelContact:travelContact,
        release:releaseThrown185,isThrown:isThrown,
        snapshot:function(){return {weapons:Object.keys(speeds),swept:true};},
        qaMotion:function(options){
            var e=enemies[options.index||0];if(!e)return;
            if(isFinite(options.orbit))e.orbit=options.orbit;
            if(isFinite(options.timer))e.timer=options.timer;
            // QA normalizes a previously elite spawn without changing its AI.
            if(options.plain&&ENEMY_BASE[e.kind])e.radius=ENEMY_BASE[e.kind].radius;
            return {orbit:e.orbit,timer:e.timer,radius:e.radius};
        }};
})();
});
/* Related thrown weapons live together. Data, recipe selection and their render
 * callbacks belong here; sound and attack-animation implementation stay in the
 * shared sound/pose libraries and are selected by reference below.
 */
var THROWN_CONTENT181 = {
    mechanics: {
        'embedded-javelin': {
            extends:'throw',
            projectile:{type:'arsenalJavelin',thrown:true,flightTime:42,lift:25,radius:6,life:48,knockback:4},
            attachToTarget:{durationFrames:360,maxPerTarget:6},
            periodicDamage:{intervalFrames:60,ratio:.18,minimum:1,options:{direct:false,silent:true}}
        }
    },
    weapons: {
        boneJavelin: {
            definition:GAME_DATA.weapons.boneJavelin,
            mechanic:'embedded-javelin',
            presentation:{impactSound:'bone',attackAnimation:'THROWN',projectileRenderer:'arsenalJavelin',
                impactStyle:'bone',impactColor:'#d8e5e8',impactRadius:27,
                bleedColor:'#edb477',bleedParticles:3,bleedSpeed:1.4,
                attachmentLabel:'IMPALED',labelOffset:26},
            render:{
                projectile:function (b,g) {
                    arsenalLift(b,g);
                    g.strokeStyle='#899dab';g.lineWidth=4;g.beginPath();g.moveTo(-22,0);g.lineTo(14,0);g.stroke();
                    g.strokeStyle='#d9eaf2';g.lineWidth=1.4;g.beginPath();g.moveTo(-20,-1);g.lineTo(13,-1);g.stroke();
                    arsenalPolygon(g,[[23,0],[9,-5],[12,0],[9,5]],'#e5edf0','#435563');
                    g.strokeStyle='#706354';g.lineWidth=3;g.beginPath();g.moveTo(-12,-3);g.lineTo(-12,3);g.moveTo(-7,-3);g.lineTo(-7,3);g.stroke();
                },
                held:function (w,g,state) {
                    if (w.category==='THROWN' && state.active && state.released && !state.displayOnly) return;
                    g.save();g.lineCap='round';g.lineJoin='round';g.shadowBlur=(runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off')?3:0;
                    g.translate(22,0);g.strokeStyle='#889caa';g.lineWidth=4;g.beginPath();g.moveTo(-16,0);g.lineTo(22,0);g.stroke();
                    g.strokeStyle='#d3e6ee';g.lineWidth=1.5;g.beginPath();g.moveTo(-15,-1);g.lineTo(20,-1);g.stroke();
                    arsenalPolygon(g,[[33,0],[19,-5],[23,0],[19,5]],'#dee9ef','#455661');
                    g.fillStyle='#706354';g.fillRect(-5,-3,9,6);g.restore();
                },
                bounds:{minX:3,minY:-9,maxX:58,maxY:9}
            }
        }
    }
};

// Recipes register while this ordinary content file loads, so variants below
// can inherit and resolve them immediately without a build or initialization hook.
defineMechanic('throw', {projectile:{thrown:true}});
Object.keys(THROWN_CONTENT181.mechanics).forEach(function(id) {
    defineMechanic(id, THROWN_CONTENT181.mechanics[id]);
});

var thrownContentInstalled181 = false;
function registerThrownContent181() {
    if (thrownContentInstalled181) return runtime.thrownContent181;
    var engine = registerMechanicRecipes181();
    engine.defineMechanic('throw',{projectile:{thrown:true}});
    Object.keys(THROWN_CONTENT181.mechanics).forEach(function (id) {
        engine.defineMechanic(id,THROWN_CONTENT181.mechanics[id]);
    });
    var installed = Object.create(null);
    Object.keys(THROWN_CONTENT181.weapons).forEach(function (id) {
        var entry=THROWN_CONTENT181.weapons[id],presentation=entry.presentation;
        runtime.defineWeapon(id,Object.assign({},entry.definition,{mechanic:entry.mechanic}));
        var mechanic=engine.useMechanic(entry.mechanic,{hooks:{
            beforeAttach:function (event) {
                arsenalImpact(event.target.x,event.target.y,presentation.impactStyle,presentation.impactColor,presentation.impactRadius);
                sfx(presentation.impactSound);
            },
            afterAttach:function (event) {
                addFloat(presentation.attachmentLabel,event.target.x,event.target.y-presentation.labelOffset,event.projectile.color);
            },
            afterPeriodicDamage:function (event) {
                addParticles(event.target.x,event.target.y,presentation.bleedColor,presentation.bleedParticles,presentation.bleedSpeed);
            }
        }});
        var handlerId=entry.definition.handler,type=mechanic.config.projectile.type;
        var nativeModel=Object.assign({},runtime.content.projectileModels[type] || {});
        runtime.defineWeaponHandler(handlerId,{
            attack:function (p,w,c) { return mechanic.throw(p,w,c || {}); }
        });
        runtime.defineProjectileModel(type,Object.assign({},nativeModel,{
            beforeUpdate:function (projectile,step) {
                if (nativeModel.beforeUpdate && nativeModel.beforeUpdate(projectile,step)===false) return false;
                if (!engine.owns(projectile)) return;
                if (mechanic.update(projectile,step)===false) {
                    // Returning false prevents the legacy lodged-Javelin branch
                    // from advancing life/bleed a second time. Preserve any
                    // existing model afterUpdate callback for a living spear.
                    if (!projectile.dead && nativeModel.afterUpdate) nativeModel.afterUpdate(projectile,step);
                    return false;
                }
            },
            onHit:function (projectile,target) {
                if (engine.owns(projectile)) return mechanic.onHit(projectile,target);
                if (nativeModel.onHit) return nativeModel.onHit(projectile,target);
            }
        }));
        runtime.defineProjectileRenderer(presentation.projectileRenderer,{draw:entry.render.projectile});
        runtime.defineHeldWeaponRenderer(id,{bounds:entry.render.bounds,draw:entry.render.held});
        installed[id]=mechanic;
    });
    thrownContentInstalled181=true;
    runtime.thrownContent181={definitions:THROWN_CONTENT181,weapons:installed,
        snapshot:function (projectile) { return engine.snapshot(projectile); }};
    return runtime.thrownContent181;
}

/* === src/content/weapons/historical-firearms.js === */
/* content/weapons/historical-firearms.js — data, mechanics, and static art belong to this content family. */
'use strict';

DKContentData.define("weapons", {
  "finnishMosin": {
    "category": "GUN",
    "color": "#cdb89a",
    "damage": 58,
    "expansion": "1.8",
    "firearm": {
      "aimMs": 950,
      "baseSpread": 0.024,
      "boltMs": 790,
      "coolPerSecond": 0.28,
      "ejectionX": 19.8,
      "heatPerShot": 0.055,
      "heatSpread": 0.13,
      "kind": "bolt",
      "magazine": 5,
      "muzzleX": 44,
      "penetration": 2,
      "quickBoltMs": 255,
      "quickSpread": 0.72,
      "recoilKick": 8.4,
      "reloadMs": 2600
    },
    "grip": "finnishMosin",
    "handler": "sisuFirearm",
    "heldRenderer": "finnishMosin",
    "history": "Finland · 1933 · 7.62 × 53R mm · five-round internal magazine",
    "icon": "⌁",
    "id": "finnishMosin",
    "mana": 0,
    "name": "FINNISH MOSIN M/28–30",
    "newIn": "1.8",
    "pose": "sisuFirearm",
    "price": 82,
    "rarity": "rare",
    "rate": 790,
    "reference": {
      "credit": "RedXIV, public domain; reference photograph only.",
      "details": "Straight wood stock and long fore-end, two barrel bands, iron sights and a straight bolt handle. Reload uses a five-round stripper clip, not a detachable magazine.",
      "image": "https://upload.wikimedia.org/wikipedia/commons/0/04/Mosin_Nagant_M28-30.jpg",
      "title": "M/28–30 · Military Museum of Finland",
      "url": "https://commons.wikimedia.org/wiki/File:Mosin_Nagant_M28-30.jpg"
    },
    "referenceUrl": "https://commons.wikimedia.org/wiki/File:Mosin_Nagant_M28-30.jpg",
    "speed": 45,
    "spread": 0.024,
    "update": "1.8",
    "movement": {
      "aiming": 0.4
    },
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Hold to steady the sights, then release to fire. Full aim gives maximum damage and accuracy; quick taps sacrifice both.",
          "th": "กดค้างเพื่อเล็งให้นิ่ง แล้วปล่อยเพื่อยิง การเล็งเต็มให้ความเสียหายและความแม่นยำสูงสุด ส่วนการกดเร็วจะลดทั้งสองอย่าง"
        },
        {
          "en": "While aiming, your movement speed is reduced by {slow}%.",
          "th": "ขณะเล็ง ความเร็วเคลื่อนที่ของคุณลดลง {slow}%",
          "fields": {
            "slow": {
              "path": "movement.aiming",
              "format": "percentReduction",
              "tone": "penalty",
              "fallback": 0.4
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
          "en": "Reload time: {reload} seconds.",
          "th": "บรรจุกระสุน {reload} วินาที",
          "fields": {
            "reload": {
              "path": "firearm.reloadMs",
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
  "mg42": {
    "category": "GUN",
    "color": "#b8bfc9",
    "damage": 4.5,
    "expansion": "1.8",
    "firearm": {
      "baseSpread": 0.13,
      "coolPerSecond": 0.26,
      "ejectionX": 19.8,
      "heatPerShot": 0.018,
      "heatSpread": 0.56,
      "kind": "belt",
      "magazine": 75,
      "muzzleX": 45,
      "penetration": 0,
      "recoilKick": 4.2,
      "reloadMs": 3300
    },
    "grip": "mg42",
    "handler": "sisuFirearm",
    "heldRenderer": "mg42",
    "history": "Germany · 1942 · 7.92 × 57 mm · 75-round belt · bonus weapon",
    "icon": "≋",
    "id": "mg42",
    "mana": 0,
    "name": "MG42",
    "newIn": "1.8",
    "pose": "sisuFirearm",
    "price": 116,
    "rarity": "epic",
    "rate": 50,
    "reference": {
      "credit": "MG42 museum photograph by WerWil, CC BY 2.5; Royal Armouries collection article. Reference photographs only.",
      "details": "1942 German bonus weapon. Stamped steel receiver, rectangular jacket vents, muzzle booster, folding bipod and a belt feed with a hinged top cover.",
      "image": "https://upload.wikimedia.org/wikipedia/commons/f/f5/MG42_Munster.JPG",
      "title": "MG42 (PR.13309) · Royal Armouries",
      "url": "https://royalarmouries.org/objects-and-stories/up-close-online-exhibition/mg42-machine-gun"
    },
    "referenceUrl": "https://royalarmouries.org/objects-and-stories/up-close-online-exhibition/mg42-machine-gun",
    "speed": 42,
    "spread": 0.13,
    "update": "1.8",
    "movement": {
      "firing": 0.4
    },
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Hold fire for a sustained belt-fed burst. Long bursts heat the barrel and widen bullet spread.",
          "th": "กดยิงค้างเพื่อยิงต่อเนื่องจากสายกระสุน การยิงนานทำให้ลำกล้องร้อนและกระสุนกระจายมากขึ้น"
        },
        {
          "en": "While firing, your movement speed is reduced by {slow}%.",
          "th": "ขณะยิง เคลื่อนที่ช้าลง {slow}%",
          "fields": {
            "slow": {
              "path": "movement.firing",
              "format": "percentReduction",
              "tone": "penalty",
              "fallback": 0.4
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
          "en": "Reload time: {reload} seconds.",
          "th": "บรรจุกระสุน {reload} วินาที",
          "fields": {
            "reload": {
              "path": "firearm.reloadMs",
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
  "salorantaM26": {
    "category": "GUN",
    "color": "#abc3b8",
    "damage": 7.4,
    "expansion": "1.8",
    "firearm": {
      "baseSpread": 0.076,
      "coolPerSecond": 0.28,
      "ejectionX": 21.6,
      "heatPerShot": 0.021,
      "heatSpread": 0.35,
      "kind": "lmg",
      "magazine": 20,
      "muzzleX": 43,
      "penetration": 1,
      "recoilKick": 4.8,
      "reloadMs": 2200
    },
    "grip": "salorantaM26",
    "handler": "sisuFirearm",
    "heldRenderer": "salorantaM26",
    "history": "Finland · 1926 · 7.62 × 53R mm · 20-round box magazine",
    "icon": "≋",
    "id": "salorantaM26",
    "mana": 0,
    "name": "LAHTI–SALORANTA M/26",
    "newIn": "1.8",
    "pose": "sisuFirearm",
    "price": 102,
    "rarity": "epic",
    "rate": 110,
    "reference": {
      "credit": "MKFI, public domain; reference photograph only.",
      "details": "Box-shaped receiver, separate wood pistol grip, curved bottom magazine, vented barrel jacket and folded bipod.",
      "image": "https://upload.wikimedia.org/wikipedia/commons/3/3e/Lahti-Saloranta_m26_Mikkeli_1.JPG",
      "title": "Lahti–Saloranta M/26 · Mikkeli Infantry Museum",
      "url": "https://commons.wikimedia.org/wiki/File:Lahti-Saloranta_m26_Mikkeli_1.JPG"
    },
    "referenceUrl": "https://commons.wikimedia.org/wiki/File:Lahti-Saloranta_m26_Mikkeli_1.JPG",
    "speed": 39,
    "spread": 0.076,
    "update": "1.8",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Finnish light machine gun with a {magazine}-round box magazine. Hold for deliberate automatic fire. R or RELOAD swaps the magazine and works the charging handle. Short bursts preserve its fixed accuracy; a hot barrel spreads shots.",
          "th": "ปืนกลเบาฟินแลนด์ ความจุ {magazine} นัด กดค้างเพื่อยิงอัตโนมัติ กด R หรือปุ่มรีโหลดเพื่อเปลี่ยนแม็กกาซีนและขึ้นลำ การยิงเป็นชุดสั้น ๆ ช่วยรักษาความแม่นยำ เมื่อปืนร้อนกระสุนจะกระจายมากขึ้น",
          "fields": {
            "magazine": {
              "path": "firearm.magazine",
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
              "path": "firearm.reloadMs",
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
  "suomiKP31": {
    "category": "GUN",
    "color": "#b4d5df",
    "damage": 4.8,
    "expansion": "1.8",
    "firearm": {
      "baseSpread": 0.095,
      "coolPerSecond": 0.28,
      "ejectionX": 22.5,
      "heatPerShot": 0.015,
      "heatSpread": 0.4,
      "kind": "smg",
      "magazine": 71,
      "muzzleX": 42,
      "penetration": 0,
      "recoilKick": 3.8,
      "reloadMs": 2700
    },
    "grip": "suomiKP31",
    "handler": "sisuFirearm",
    "heldRenderer": "suomiKP31",
    "history": "Finland · 1931 · 9 × 19 mm · 71-round drum",
    "icon": "≋",
    "id": "suomiKP31",
    "mana": 0,
    "name": "SUOMI KP/-31",
    "newIn": "1.8",
    "pose": "sisuFirearm",
    "price": 108,
    "rarity": "epic",
    "rate": 85,
    "reference": {
      "credit": "Mbeesb, CC BY-SA 3.0; reference photograph only.",
      "details": "Finnish wood stock, cylindrical steel receiver, slotted barrel jacket and drum magazine.",
      "image": "https://upload.wikimedia.org/wikipedia/commons/2/28/Suomi_submachine_gun_M31_1_%281%29.jpg",
      "title": "Suomi M31 photograph · Mbeesb / Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:Suomi_submachine_gun_M31_1_(1).jpg"
    },
    "referenceUrl": "https://commons.wikimedia.org/wiki/File:Suomi_submachine_gun_M31_1_(1).jpg",
    "speed": 34,
    "spread": 0.095,
    "update": "1.8",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Finnish 9 mm submachine gun. A {magazine}-round drum gives a long, steady burst. Hold to fire; R or RELOAD changes the drum. Sustained fire heats the barrel and widens the spread.",
          "th": "ปืนกลมือฟินแลนด์ขนาด 9 มม. ใช้แม็กกาซีนแบบดรัม {magazine} นัด กดค้างเพื่อยิงต่อเนื่อง กด R หรือปุ่มรีโหลดเพื่อเปลี่ยนแม็กกาซีน การยิงนานจะทำให้ลำกล้องร้อนและกระสุนกระจายมากขึ้น",
          "fields": {
            "magazine": {
              "path": "firearm.magazine",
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
              "path": "firearm.reloadMs",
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
  }
});

function isSisuFirearm(w) { return !!(w && w.firearm && w.handler === 'sisuFirearm'); }

function sisuCreateState(p, w) {
        return {
                weapon: w, ammo: w.firearm.magazine, capacity: w.firearm.magazine,
                heat: 0, recoil: 0, recoilKick: 0, recoilAngle: 0, aim: 0, aiming: false,
                holdMs: 0, wasHeld: false, cooldownMs: 0, sinceShotMs: 10000,
                reloadRemaining: 0, reloadTotal: 0, reloadProgress: 0, reloadStage: 'none',
                boltRemaining: 0, boltTotal: 0, boltProgress: 0, boltStage: 'none',
                spentCase: false, ejected: false, muzzleMs: 0, lastSpread: w.firearm.baseSpread,
                lastPower: 1, reloadSoundStage: '', lastX: p.x, lastY: p.y, lastAngle: p.angle,
                shots: 0, reloads: 0, casings: 0, floatingActive: false,
            };
    }

function sisuState(p, w) {
        if (!p || !isSisuFirearm(w)) return null;
        if (!Object.prototype.hasOwnProperty.call(p, 'firearmStates')) {
            p.firearmStates = new WeakMap();
            p.firearmStateList = [];
        }
        var s = p.firearmStates.get(w);
        if (!s) {
            s = sisuCreateState(p, w);
            p.firearmStates.set(w, s);
            p.firearmStateList.push(s);
        }
        return s;
    }

function firearmDrawState(w, p, displayOnly, floating) {
        if (!isSisuFirearm(w) || !p || (displayOnly && !floating)) return null;
        return sisuState(p, w);
    }

function sisuSpread(w, s, aim) {
        var f = w.firearm,
            heatPenalty = Math.pow(clamp((s.heat - 0.45) / 0.55, 0, 1), 2) * f.heatSpread;
        return (f.kind === 'bolt'
            ? f.baseSpread + (f.quickSpread - f.baseSpread) * Math.pow(1 - clamp(aim || 0, 0, 1), 2)
            : f.baseSpread) + heatPenalty;
    }

function sisuReload(p, w, silent) {
        w = w || p.weapon;
        var s = sisuState(p, w);
        if (!s || s.reloadRemaining > 0 || s.ammo >= s.capacity) return false;
        s.reloadTotal = w.firearm.reloadMs;
        s.reloadRemaining = s.reloadTotal;
        s.reloadProgress = 0;
        s.reloadStage = sisuReloadStage(w, 0);
        s.reloadSoundStage = s.reloadStage;
        s.holdMs = 0;
        s.aim = 0;
        s.aiming = false;
        s.wasHeld = false;
        s.reloads++;
        // A rifle finishes ejecting its last case before the clip enters the open action.
        if (s.spentCase && !s.ejected) sisuEjectBrass(s, w);
        s.boltRemaining = 0;
        s.boltStage = 'none';
        sisuGunSound('reload_' + s.reloadStage, w);
        if (!silent && p === player) updateWeaponHUD();
        return true;
    }

function sisuEjectBrass(s, w) {
        var angle = s.lastAngle || 0, side = angle + Math.PI / 2,
            offset = w.firearm.ejectionX * (s.lastFloating ? 0.82 : 1),
            x = s.lastX + Math.cos(angle) * offset + Math.sin(angle) * 1.8,
            y = s.lastY + Math.sin(angle) * offset - Math.cos(angle) * 1.8;
        s.ejected = true; s.spentCase = false; s.casings++;
        if (isPartyVisible(x, y, 80)) pushEffect({
            type: 'sisuBrass', x: x, y: y, age: 0, life: 1, height: 4, lift: 2.4,
            vx: Math.cos(side) * rand(1.9, 3.5) + Math.cos(angle) * rand(-0.8, 0.5),
            vy: Math.sin(side) * rand(1.9, 3.5) + Math.sin(angle) * rand(-0.8, 0.5),
            angle: angle, spin: rand(-0.55, 0.55), long: w.firearm.kind !== 'smg',
        });
    }

function sisuAdvanceState(p, s, ms) {
        var w = s.weapon;
        s.sinceShotMs += ms;
        s.cooldownMs = Math.max(s.wasHeld || s.floatingActive ? -80 : 0, s.cooldownMs - ms);
        s.muzzleMs = Math.max(0, s.muzzleMs - ms);
        s.recoil *= Math.exp(-ms / 82);
        s.recoilKick = s.recoil * w.firearm.recoilKick;
        s.recoilAngle = -s.recoil * (w.firearm.kind === 'bolt' ? 0.075 : 0.04);
        if (s.sinceShotMs > 145) s.heat = Math.max(0, s.heat - w.firearm.coolPerSecond * ms / 1000);
        if (s.reloadRemaining > 0) {
            s.reloadRemaining = Math.max(0, s.reloadRemaining - ms);
            s.reloadProgress = 1 - s.reloadRemaining / s.reloadTotal;
            var stage = sisuReloadStage(w, s.reloadProgress);
            if (stage !== s.reloadSoundStage) { s.reloadSoundStage = stage; sisuGunSound('reload_' + stage, w); }
            s.reloadStage = stage;
            if (s.reloadRemaining === 0) {
                s.ammo = s.capacity; s.reloadStage = 'none'; s.reloadProgress = 1;
                s.cooldownMs = Math.max(s.cooldownMs, 65); sisuGunSound('reload_chamber', w);
            }
        }
        if (s.boltRemaining > 0) {
            s.boltRemaining = Math.max(0, s.boltRemaining - ms);
            s.boltProgress = 1 - s.boltRemaining / s.boltTotal;
            s.boltStage = sisuBoltStage(s.boltProgress);
            if (s.boltProgress >= 0.28 && s.spentCase && !s.ejected) {
                sisuEjectBrass(s, w); sisuGunSound('bolt', w);
            }
            if (s.boltRemaining === 0) {
                s.boltStage = 'none'; sisuGunSound('bolt', w);
                if (s.ammo === 0) sisuReload(p, w, true);
            }
        }
    }

function sisuAdvancePlayer(p, step) {
        var list = p.firearmStateList || [], ms = Math.max(0, step) * 1000 / 60;
        for (var i = 0; i < list.length; i++) {
            if (!p.floatingSlots.some(function (slot) { return slot && slot.id === list[i].weapon.id; })) list[i].floatingActive = false;
            sisuAdvanceState(p, list[i], ms);
        }
        if (p._sisuLastEquipped !== p.weapon) {
            if (p._sisuLastEquipped && isSisuFirearm(p._sisuLastEquipped)) {
                var old = sisuState(p, p._sisuLastEquipped);
                old.aiming = false; old.aim = 0; old.holdMs = 0; old.wasHeld = false; old.cooldownMs = Math.max(0, old.cooldownMs);
            }
            p._sisuLastEquipped = p.weapon;
        }
        p.firearm = isSisuFirearm(p.weapon) ? sisuState(p, p.weapon) : null;
        if (p.firearm) { p.firearm.lastX = p.x; p.firearm.lastY = p.y; p.firearm.lastAngle = p.angle; }
    }

function sisuFire(p, w, s, options) {
        options = options || {};
        if (s.reloadRemaining > 0 || s.boltRemaining > 0 || s.cooldownMs > 0.001) return false;
        if (s.ammo <= 0) { sisuReload(p, w, true); return false; }
        var f = w.firearm, aim = f.kind === 'bolt' ? clamp(options.aim || 0, 0, 1) : 0,
            power = options.powerOverride == null ? (f.kind === 'bolt' ? 0.13 + 0.87 * Math.pow(aim, 1.65) : 1) : options.powerOverride,
            spread = sisuSpread(w, s, aim),
            facing = options.angle == null ? p.angle : options.angle,
            shotAngle = facing + rand(-spread / 2, spread / 2),
            originX = options.x == null ? p.x : options.x,
            originY = options.y == null ? p.y : options.y,
            crit = chance(clamp(p.stats.crit, 0, 1)),
            muzzle = f.muzzleX * (options.floating ? 0.82 : 1),
            mx = originX + Math.cos(facing) * muzzle, my = originY + Math.sin(facing) * muzzle;
        s.lastX = originX; s.lastY = originY; s.lastAngle = facing; s.lastFloating = !!options.floating;
        s.lastSpread = spread; s.lastPower = power;
        s.ammo--; s.shots++; w.shots++;
        s.cooldownMs = f.kind === 'bolt' ? 60 : Math.min(0, s.cooldownMs) + w.rate / p.attackRateMultiplier();
        s.sinceShotMs = 0; s.heat = Math.min(1, s.heat + f.heatPerShot);
        s.recoil = Math.min(1.2, s.recoil * 0.3 + 1); s.recoilKick = s.recoil * f.recoilKick;
        s.recoilAngle = -s.recoil * (f.kind === 'bolt' ? 0.075 : 0.04); s.muzzleMs = 60;
        var opts = {
            x: mx, y: my, angle: shotAngle, speed: w.speed,
            damage: w.damage * weaponLevelScale(w) * power * p.damageMultiplier() * (crit ? GAME_DATA.game.combat.criticalMultiplier : 1),
            friendly: true, color: '#ffda50', radius: 1.5, life: 48,
            type: 'sisuBullet', ballistic: true, sourceId: w.id, crit: crit,
            knockback: f.kind === 'bolt' ? 1.9 * Math.max(0.35, aim) : 0.5,
            pierce: f.kind === 'bolt' ? (aim >= 0.85 ? f.penetration : 0) : f.penetration,
            sisuPrevX: originX + Math.cos(facing) * 18,
            sisuPrevY: originY + Math.sin(facing) * 18,
            sisuFirstX: originX,
            sisuFirstY: originY,
            sisuTravelReady: true,
        };
        // Existing relics and memories still affect gameplay, while conventional rounds retain their art.
        if (!options.floating) p.applyResonanceProjectile(opts);
        opts.type = 'sisuBullet'; opts.ballistic = true; opts.color = '#ffda50'; opts.radius = 1.5;
        bullets.push(new Bullet(opts)); capArray(bullets, 1200);
        if (f.kind === 'bolt') {
            s.boltTotal = aim >= 0.65 ? f.boltMs : f.quickBoltMs + aim * 180;
            s.boltRemaining = s.boltTotal; s.boltProgress = 0; s.boltStage = 'lift';
            s.spentCase = true; s.ejected = false;
        } else { sisuEjectBrass(s, w); if (s.ammo === 0) sisuReload(p, w, true); }
        sisuGunSound('shot', w);
        screenShake = Math.max(screenShake, f.kind === 'bolt' ? 2 : w.id === 'mg42' ? 0.55 : 0.8);
        return true;
    }

function sisuSegmentHit(x0, y0, x1, y1, cx, cy, radius) {
        var dx = x1 - x0, dy = y1 - y0, ox = x0 - cx, oy = y0 - cy,
            c = ox * ox + oy * oy - radius * radius;
        if (c <= 0) return 0;
        var a = dx * dx + dy * dy;
        if (a < 1e-9) return Infinity;
        var b = 2 * (ox * dx + oy * dy), discriminant = b * b - 4 * a * c;
        if (discriminant < 0) return Infinity;
        var t = (-b - Math.sqrt(discriminant)) / (2 * a);
        return t >= 0 && t <= 1 ? t : Infinity;
    }

function sisuReflect(b, normalX, normalY) {
        var dot = b.vx * normalX + b.vy * normalY;
        b.vx -= 2 * dot * normalX; b.vy -= 2 * dot * normalY;
        b.angle = Math.atan2(b.vy, b.vx);
        b.x += normalX * 2; b.y += normalY * 2;
        b.sisuPrevX = b.x; b.sisuPrevY = b.y; b.sisuTravelReady = false;
    }

function sisuCollideBullet(b) {
        if (!b.sisuTravelReady || b.dead) return;
        var x0 = b.sisuPrevX == null ? b.x : b.sisuPrevX,
            y0 = b.sisuPrevY == null ? b.y : b.sisuPrevY,
            x1 = b.x, y1 = b.y, hits = sisuCollisionHits, candidates = sisuCollisionCandidates;
        hits.length=0;candidates.length=0;
        function queue(kind, object, radius) {
            var t = sisuSegmentHit(x0, y0, x1, y1, object.x, object.y, radius + b.radius);
            if (t !== Infinity) hits.push({ kind: kind, object: object, t: t });
        }
        if (!b.ghost) for (var oi = 0; oi < obstacles.length; oi++) queue('obstacle', obstacles[oi], obstacles[oi].radius);
        if (b.friendly) {
            for (var pi = 0; pi < biomeProps.length; pi++) {
                var prop = biomeProps[pi];
                if (!prop.dead && !b.hitIds['p' + prop.id]) queue('prop', prop, prop.radius);
            }
            fillEnemyCandidates((x0 + x1) / 2, (y0 + y1) / 2, Math.hypot(x1 - x0, y1 - y0) / 2 + b.radius + 72, candidates);
            perfStats.collisionCandidates += candidates.length;
            for (var ei = 0; ei < candidates.length; ei++) {
                var enemy = candidates[ei];
                perfStats.collisionChecks++;
                if (!enemy.dead && !enemy.hidden && !b.hitIds[enemy.id]) queue('enemy', enemy, enemy.radius);
            }
        } else {
            forEachLivingPlayer(function (targetPlayer) {
                var playerHitRadius185 = Math.max(1, targetPlayer.radius - (typeof GRAZE_MARGIN_PX === 'number' ? GRAZE_MARGIN_PX : 2));
                queue('player', targetPlayer, playerHitRadius185);
                if (!targetPlayer.isDashing && !b.grazed) {
                    var grazeT185 = sisuSegmentHit(x0, y0, x1, y1, targetPlayer.x, targetPlayer.y, targetPlayer.radius + b.radius),
                        hitT185 = sisuSegmentHit(x0, y0, x1, y1, targetPlayer.x, targetPlayer.y, playerHitRadius185 + b.radius);
                    if (grazeT185 !== Infinity && hitT185 === Infinity && typeof triggerBulletGraze185 === 'function') {
                        triggerBulletGraze185(b, targetPlayer, x0 + (x1 - x0) * grazeT185, y0 + (y1 - y0) * grazeT185);
                    }
                }
            });
        }
        hits.sort(function (a, c) { return a.t - c.t; });
        for (var hi = 0; hi < hits.length; hi++) {
            var hit = hits[hi], object = hit.object;
            b.x = x0 + (x1 - x0) * hit.t; b.y = y0 + (y1 - y0) * hit.t;
            var angle = Math.atan2(b.vy, b.vx);
            if (hit.kind === 'obstacle') {
                addImpactFlash(b, b.x, b.y);
                if (b.bounce > 0) {
                    var nx = b.x - object.x, ny = b.y - object.y, length = Math.hypot(nx, ny) || 1;
                    b.bounce--; b.damage *= 1.12; sisuReflect(b, nx / length, ny / length); return;
                }
                b.expire(); return;
            }
            if (hit.kind === 'player') {
                if (object && !object.isDashing) {
                    var kbDir20 = (Math.abs(b.vx || 0) + Math.abs(b.vy || 0) > 0.1)
                        ? angle
                        : Math.atan2(object.y - b.y, object.x - b.x);
                    if (b.blast > 0 || b.sourceId === 'iceBomber') {
                        var wasInv20 = object.invuln > 0;
                        withActivePlayer(object, function () { b.expire(); });
                        if (!wasInv20 && b.knockback > 0 && typeof object.applyKnockback20 === 'function') {
                            object.applyKnockback20(kbDir20, b.knockback);
                        }
                    } else {
                        var landedSweep20 = false;
                        withActivePlayer(object, function () {
                            landedSweep20 = !!object.hit(b.damage, b.sourceId || 'projectile');
                        });
                        if (landedSweep20 && b.knockback > 0 && typeof object.applyKnockback20 === 'function') {
                            object.applyKnockback20(kbDir20, b.knockback);
                        }
                        var pmSweep20 = runtime.content && runtime.content.projectileModels && runtime.content.projectileModels[b.type];
                        if (pmSweep20 && typeof pmSweep20.onPlayerHit === 'function') {
                            pmSweep20.onPlayerHit(b, object, landedSweep20);
                        }
                        b.dead = true;
                    }
                }
                break;
            }
            if (hit.kind === 'prop') {
                b.hitIds['p' + object.id] = true; hitBiomeProp(object, b); addImpactFlash(b, b.x, b.y);
            } else {
                if (object.dead || object.hidden || b.hitIds[object.id]) continue;
                if (object.blocks(b)) {
                    addImpactFlash(b, b.x, b.y);
                    if (object.kind === 'prism') {
                        b.friendly = false; b.damage = Math.min(3, b.damage || 1); b.vx *= -1; b.vy *= -1; b.angle = Math.atan2(b.vy, b.vx);
                        b.x += Math.cos(b.angle) * 2; b.y += Math.sin(b.angle) * 2;
                        b.sisuPrevX = b.x; b.sisuPrevY = b.y; b.sisuTravelReady = false;
                        b.sisuExpiring = false; b.life = Math.max(15, b.life);
                        addFloat('REFLECT', object.x, object.y - 28, '#e9fbff'); return;
                    }
                    object.shieldHp = Math.max(0, object.shieldHp - b.damage);
                    var sisuShieldOwner = (b.ownerId && typeof playerByNetId === 'function' && playerByNetId(b.ownerId)) || player;
                    var prevSisuPlayer = player;
                    if (sisuShieldOwner) player = sisuShieldOwner;
                    try { b.expire(); } finally { player = prevSisuPlayer; }
                    addFloat(object.shieldHp > 0 ? 'SHIELD ' + Math.ceil(object.shieldHp) : 'SHIELD BREAK', object.x, object.y - 32, object.shieldHp > 0 ? '#bdc3c7' : '#f1c40f');
                    if (object.shieldHp <= 0) object.stun = Math.max(object.stun, 45);
                    return;
                }
                b.hitIds[object.id] = true;
                damageEnemy(object, b.damage, { projectile:b, weaponEffect:!!b.weaponEffect, status: b.status, knockback: b.knockback, angle: angle,
                    direct: true, crit: b.crit, chrono: b.chrono, sourceId: b.sourceId,
                    ballistic: true, hitX: b.x, hitY: b.y });
                var definition=WEAPON_DEFS[b.sourceId], model=runtime.content.projectileModels[b.type];
                if(definition&&typeof definition.onProjectileHit==='function')definition.onProjectileHit(b,object);
                if(model&&typeof model.onHit==='function'&&model.onHit(b,object)===false){
                    addImpactFlash(b,b.x,b.y);b.sisuTravelReady=false;return;
                }
                if (b.resonance === 'WILDBLOOM') player.hp = Math.min(player.maxHp, player.hp + 0.04);
                addImpactFlash(b, b.x, b.y);
            }
            if (b.pierce > 0) {
                b.pierce--;
                if (b.blast > 0) explode(b.x, b.y, b.blast, b.damage * 0.75, b.friendly, b.color, b.status, b.chrono);
            } else { b.expire(); return; }
        }
        b.x = x1; b.y = y1; b.sisuPrevX = x1; b.sisuPrevY = y1; b.sisuTravelReady = false;
        if (b.sisuExpiring) b.expire();
    }

function sisuSnapshot(p) {
        p = p || player;
        if (!p) return { version: '1.8', equipped: '', weapons: [] };
        return { version: '1.8', equipped: p.weapon && p.weapon.id,
            weapons: (p.firearmStateList || []).map(function (s) {
                return { id: s.weapon.id, ammo: s.ammo, capacity: s.capacity, heat: s.heat, aiming: s.aiming, aim: s.aim,
                    reloadRemaining: s.reloadRemaining, reloadProgress: s.reloadProgress, reloadStage: s.reloadStage,
                    boltRemaining: s.boltRemaining, boltProgress: s.boltProgress, boltStage: s.boltStage,
                    recoil: s.recoil, shots: s.shots, casings: s.casings, lastPower: s.lastPower, lastSpread: s.lastSpread };
            }),
        };
    }

DKBoot.add(88, "firearms", function () {
(SISU_FIREARM_IDS = ['suomiKP31', 'finnishMosin', 'salorantaM26', 'mg42']);

(SISU_FIREARM_DEFS = {
        suomiKP31: {
            name: 'SUOMI KP/-31', category: 'GUN', rarity: 'epic', icon: '≋',
            damage: 4.8, rate: 85, speed: 34, spread: 0.095, color: '#b4d5df', price: 108,
            desc: 'Finnish 9 mm submachine gun. A 71-round drum gives a long, steady burst. Hold to fire; R or RELOAD changes the drum. Sustained fire heats the barrel and widens the spread.',
            history: 'Finland · 1931 · 9 × 19 mm · 71-round drum',
            referenceUrl: 'https://commons.wikimedia.org/wiki/File:Suomi_submachine_gun_M31_1_(1).jpg',
            firearm: { kind: 'smg', magazine: 71, reloadMs: 2700, baseSpread: 0.095, heatSpread: 0.40, heatPerShot: 0.015, coolPerSecond: 0.28, recoilKick: 3.8, muzzleX: 44, ejectionX: 22.5, penetration: 0 },
        },
        finnishMosin: {
            name: 'FINNISH MOSIN M/28–30', category: 'GUN', rarity: 'rare', icon: '⌁',
            damage: 58, rate: 790, speed: 45, spread: 0.024, color: '#cdb89a', price: 82,
            desc: 'Finnish bolt-action rifle with five rounds. HOLD to steady the sights, then RELEASE for a powerful precise shot. Quick taps rush the bolt, with weak damage and very poor accuracy. R or RELOAD feeds a five-round clip. Move at 40% speed while aiming.',
            history: 'Finland · 1933 · 7.62 × 53R mm · five-round internal magazine',
            referenceUrl: 'https://commons.wikimedia.org/wiki/File:Mosin_Nagant_M28-30.jpg',
            firearm: { kind: 'bolt', magazine: 5, reloadMs: 2600, aimMs: 950, boltMs: 790, quickBoltMs: 255, baseSpread: 0.024, quickSpread: 0.72, heatSpread: 0.13, heatPerShot: 0.055, coolPerSecond: 0.28, recoilKick: 8.4, muzzleX: 55, ejectionX: 19.8, penetration: 2 },
        },
        salorantaM26: {
            name: 'LAHTI–SALORANTA M/26', category: 'GUN', rarity: 'epic', icon: '≋',
            damage: 7.4, rate: 110, speed: 39, spread: 0.076, color: '#abc3b8', price: 102,
            desc: 'Finnish light machine gun with a 20-round box magazine. Hold for deliberate automatic fire. R or RELOAD swaps the magazine and works the charging handle. Short bursts preserve its fixed accuracy; a hot barrel spreads shots.',
            history: 'Finland · 1926 · 7.62 × 53R mm · 20-round box magazine',
            referenceUrl: 'https://commons.wikimedia.org/wiki/File:Lahti-Saloranta_m26_Mikkeli_1.JPG',
            firearm: { kind: 'lmg', magazine: 20, reloadMs: 2200, baseSpread: 0.076, heatSpread: 0.35, heatPerShot: 0.021, coolPerSecond: 0.28, recoilKick: 4.8, muzzleX: 53, ejectionX: 21.6, penetration: 1 },
        },
        mg42: {
            name: 'MG42', category: 'GUN', rarity: 'epic', icon: '≋',
            damage: 3.8, rate: 50, speed: 42, spread: 0.13, color: '#b8bfc9', price: 116,
            desc: 'Bonus German machine gun, introduced in 1942. A 75-round belt fires at 1,200 RPM. R or RELOAD opens the feed cover, seats a new belt, then charges the action. Long bursts redden the barrel and sharply reduce accuracy. Move at 30% speed while firing.',
            history: 'Germany · 1942 · 7.92 × 57 mm · 75-round belt · bonus weapon',
            referenceUrl: 'https://royalarmouries.org/objects-and-stories/up-close-online-exhibition/mg42-machine-gun',
            firearm: { kind: 'belt', magazine: 75, reloadMs: 3300, baseSpread: 0.13, heatSpread: 0.56, heatPerShot: 0.018, coolPerSecond: 0.26, recoilKick: 4.2, muzzleX: 56, ejectionX: 19.8, penetration: 0 },
        },
    });

SISU_FIREARM_IDS.forEach(function (id) {
        runtime.defineWeapon(id, Object.assign({ handler: 'sisuFirearm', expansion: '1.8', update: '1.8', newIn: '1.8', mana: 0 }, SISU_FIREARM_DEFS[id]));
    });

/* Player.prototype.reloadFirearm unified in weapon-controller.js */

(sisuNoiseBuffers = Object.create(null));
});

DKBoot.add(90, "sisu-firearm", function () {
runtime.defineWeaponHandler('sisuFirearm', {
        shake: 0.8,
        attack: function (p, w, c) {
            var s = c.echo ? sisuCreateState(p, w) : sisuState(p, w),
                aim = c.aim == null ? (w.firearm.kind === 'bolt' ? 1 : 0) : c.aim;
            if (c.echo && w.firearm.kind === 'bolt') aim = Math.pow(clamp(((c.power || 1) - 0.13) / 0.87, 0, 1), 1 / 1.65);
            return sisuFire(p, w, s, { angle: c.angle, aim: aim, powerOverride: c.echo ? (c.power || 1) : null, floating: !!c.floating });
        },
    });

/* firearms-3 */
window.sisuTryAttack = function (p, w, now) {
        var s = sisuState(p, w);
        if (s.reloadRemaining > 0 || s.boltRemaining > 0 || s.cooldownMs > 0.001) return false;
        if (s.ammo <= 0) { sisuReload(p, w, true); return false; }
        p.beginMemoryAttack();
        var fired = sisuFire(p, w, s, { aim: w.firearm.kind === 'bolt' ? s.aim : 0 });
        if (fired) {
            p.lastShot = now; p.beginAttackAnimation(w, 1);
            p.releasePrimedMemory(); p.queueAttackEchoes(w, p.angle, s.lastPower);
            if (p.passives.gunslinger && ++p.gunTriggers % 5 === 0) {
                for (var side = -1; side <= 1; side += 2) {
                    var a = p.angle + side * 0.24, critical = chance(p.stats.crit);
                    bullets.push(new Bullet({ x: p.x + Math.cos(a) * 18, y: p.y + Math.sin(a) * 18,
                        angle: a, speed: w.speed, damage: w.damage * weaponLevelScale(w) * p.damageMultiplier() * s.lastPower * 0.65 * (critical ? GAME_DATA.game.combat.criticalMultiplier : 1),
                        friendly: true, color: '#ffda50', sourceId: w.id, type: 'sisuBullet', ballistic: true, crit: critical,
                        radius: 1.5, pierce: 1, life: 48, sisuPrevX: p.x, sisuPrevY: p.y, sisuFirstX: p.x, sisuFirstY: p.y, sisuTravelReady: true }));
                }
            }
            if (p === player) updateWeaponHUD();
        }
        return fired;
    };

Player.prototype.updateFirearmInput = function (firing, step, now) {
        var w = this.weapon, s = sisuState(this, w);
        this.firearm = s; s.lastX = this.x; s.lastY = this.y; s.lastAngle = this.angle;
        if (this.isDashing || s.reloadRemaining > 0) {
            s.aiming = false; s.holdMs = 0; s.aim = 0; s.wasHeld = false; return;
        }
        if (w.firearm.kind === 'bolt') {
            if (firing && s.boltRemaining === 0 && s.cooldownMs <= 0.001) {
                s.holdMs = Math.min(w.firearm.aimMs, s.holdMs + step * 1000 / 60);
                s.aim = s.holdMs / w.firearm.aimMs; s.aiming = true;
            } else if (!firing && s.wasHeld && s.aiming) {
                this.tryAttack(now); s.holdMs = 0; s.aim = 0; s.aiming = false;
            }
        } else if (firing) {
            // Preserve automatic cadence at 30 FPS and during short frame-time spikes.
            for (var burst = 0; burst < 4 && s.cooldownMs <= 0.001 && !s.reloadRemaining; burst++)
                if (!this.tryAttack(now)) break;
        }
        s.wasHeld = !!firing;
        if (!firing) s.cooldownMs = Math.max(0, s.cooldownMs);
    };

(sisuOriginalResetInputs = resetInputState);

resetInputState = function () {
        sisuOriginalResetInputs();
        if (player && player.firearmStateList) player.firearmStateList.forEach(function (s) {
            s.wasHeld = false; s.aiming = false; s.aim = 0; s.holdMs = 0; s.cooldownMs = Math.max(0, s.cooldownMs);
        });
    };

window.sisuUpdateFloatingSlots = function (p, step, sisuSlots, anchors) {
        var hiddenTargets = Object.create(null);
        for (var he = 0; he < enemies.length; he++) if (enemies[he].hidden) hiddenTargets[enemies[he].id] = true;
        for (var idx = 0; idx < sisuSlots.length; idx++) {
            var entry = sisuSlots[idx], i = entry.index, slot = entry.slot, w = entry.weapon;
            var s = sisuState(p, w);
            s.floatingActive = true;
            slot.firearm = s; slot.x = p.x + anchors[i][0]; slot.y = p.y + anchors[i][1];
            slot.lunge = 0; slot.recoil = s.recoilKick * 0.7;
            var target = closestEnemy(slot.x, slot.y, 700, hiddenTargets);
            if (!target) { slot.phase = 'idle'; s.floatingActive = false; s.cooldownMs = Math.max(0, s.cooldownMs); s.aiming = false; s.holdMs = 0; s.aim = 0; continue; }
            slot.targetId = target.id;
            var desired = Math.atan2(target.y - slot.y, target.x - slot.x);
            slot.angle += angleDiff(desired, slot.angle) * (1 - Math.exp(-0.18 * step));
            s.lastX = slot.x; s.lastY = slot.y; s.lastAngle = slot.angle;
            if (s.reloadRemaining > 0) { slot.phase = 'reloading'; continue; }
            if (s.boltRemaining > 0 || s.cooldownMs > 0) { slot.phase = 'recovery'; continue; }
            if (Math.abs(angleDiff(desired, slot.angle)) > 0.26) { slot.phase = 'windup'; continue; }
            if (w.firearm.kind === 'bolt') {
                s.aiming = true; s.holdMs += step * 1000 / 60; s.aim = clamp(s.holdMs / w.firearm.aimMs, 0, 1);
                slot.phase = 'windup';
                if (s.aim < 1) continue;
            }
            for (var fb = 0; fb < 4 && s.cooldownMs <= 0.001 && !s.reloadRemaining && !s.boltRemaining; fb++) {
                var fired = sisuFire(p, w, s, { x: slot.x, y: slot.y, angle: slot.angle, aim: s.aim, floating: true });
                if (!fired) break;
                slot.shots++; slot.phase = 'recovery'; s.aiming = false; s.holdMs = 0; s.aim = 0;
            }
        }
    };

window.sisuUpdateBallisticBullet = function (b, step) {
        b.sisuPrevX = b.sisuFirstX == null ? b.x : b.sisuFirstX;
        b.sisuPrevY = b.sisuFirstY == null ? b.y : b.sisuFirstY;
        b.sisuFirstX = null; b.sisuFirstY = null;
        b.age += step; b.life -= step; b.sisuTravelReady = true;
        if (b.trailX && b.trailY) {
            var isLowFpsTrail = runtimeSettings && runtimeSettings.graphicsTrails === 'lowfps';
            var trailSamplePeriod = isLowFpsTrail ? 2.4 : 1.0;
            if (intervalElapsed(b, 'trailClock', step, trailSamplePeriod)) {
                var trailMax = isLowFpsTrail ? (b.friendly ? 6 : 3) : (b.friendly ? 10 : 5);
                b.trailX[b.trailHead] = b.x;
                b.trailY[b.trailHead] = b.y;
                b.trailHead = (b.trailHead + 1) % 12;
                b.trailCount = Math.min(trailMax, b.trailCount + 1);
            }
        }
        if (b.homing && b.friendly) {
            var target = closestEnemy(b.x, b.y, 430, b.hitIds);
            if (target) {
                var a = Math.atan2(b.vy, b.vx), desired = Math.atan2(target.y - b.y, target.x - b.x);
                a += angleDiff(desired, a) * (1 - Math.exp(-b.homing * step));
                b.vx = Math.cos(a) * b.speed; b.vy = Math.sin(a) * b.speed;
            }
        }
        var slow = !b.friendly && worldSlowTimer > 0 ? 0.45 : 1;
        b.x += b.vx * step * slow; b.y += b.vy * step * slow;
        b.sisuExpiring = b.life <= 0 || Math.abs(b.x) > WORLD_LIMIT + 500 || Math.abs(b.y) > WORLD_LIMIT + 500;
    };

runtime.defineProjectileModel('sisuBullet', { defaults: { type: 'sisuBullet', radius: 1.5, ballistic: true, color: '#ffda50' } });

/* sisu-bullet */
runtime.defineProjectileRenderer('sisuBullet', {
        draw: function (b, g) {
            g.shadowBlur = 0; g.lineCap = 'butt'; g.strokeStyle = '#ffdc57'; g.lineWidth = 1.6;
            g.beginPath(); g.moveTo(-7, 0); g.lineTo(2, 0); g.stroke();
            g.fillStyle = '#fff3a2'; g.fillRect(0, -0.6, 2.2, 1.2);
        },
    });

/* firearm-collisions */
(sisuCollisionHits = [], sisuCollisionCandidates = []);
});

DKBoot.add(92, "firearm-api", function () {
runtime.sisuArsenal = {
        version: '1.8', ids: SISU_FIREARM_IDS.slice(), snapshot: sisuSnapshot,
        state: function (id) { return player && sisuState(player, player.getWeapon(id || player.weapon.id)); },
        reload: function () { return player && player.reloadFirearm(); },
        hold: function (value) { buttons.fire = !!value; },
        testFire: function (id, aim) {
            if (!player || !WEAPON_DEFS[id]) return false;
            var w = player.getWeapon(id) || weaponCopy(id), s = sisuState(player, w);
            return sisuFire(player, w, s, { aim: aim == null ? 1 : aim });
        },
        spread: function (id, heat, aim) { return sisuSpread(WEAPON_DEFS[id], { heat: heat || 0 }, aim == null ? 1 : aim); },
        segmentHit: sisuSegmentHit,
    };

runtime.sisuArsenal.refill = function () {
        if (!player) return false;
        player.inventory.forEach(function (w) {
            if (!isSisuFirearm(w)) return;
            var s = sisuState(player, w);
            s.ammo = s.capacity; s.heat = 0; s.cooldownMs = 0; s.recoil = 0; s.recoilKick = 0;
            s.reloadRemaining = 0; s.reloadStage = 'none'; s.reloadProgress = 0;
            s.boltRemaining = 0; s.boltStage = 'none'; s.boltProgress = 0;
            s.aim = 0; s.aiming = false; s.wasHeld = false; s.holdMs = 0; s.spentCase = false;
        });
        syncSisuAmmoHUD(); return true;
    };

document.addEventListener('click', function (e) {
        var button = e.target && e.target.closest && e.target.closest('button');
        if (button && (button.id === 'trial-refill-btn' || button.id === 'sandbox-refill-btn')) runtime.sisuArsenal.refill();
    }, true);
});

DKBoot.add(95, "firearms", function () {
(function () {
    'use strict';
    var artRuntime = window.DKRuntime;
    var ART_SCALE = 0.90;
    var TAU_ART = Math.PI * 2;
    var IDS = ['suomiKP31', 'finnishMosin', 'salorantaM26', 'mg42'];
    var BASE = {
        suomiKP31: { muzzle:47, support:[31,4], main:[14,7], magazine:[23,5], bounds:[2,-9,48,22] },
        finnishMosin: { muzzle:49, support:[31,4], main:[14,6], bounds:[2,-11,50,11] },
        salorantaM26: { muzzle:48, support:[32,4], main:[15,8], magazine:[24,4], bounds:[2,-9,49,23] },
        mg42: { muzzle:50, support:[34,4], main:[15,8], bounds:[2,-10,51,23] }
    };
    var SOURCES = {
        suomiKP31: {
            url:'https://commons.wikimedia.org/wiki/File:Suomi_submachine_gun_M31_1_(1).jpg',
            title:'Suomi M31 photograph · Mbeesb / Wikimedia Commons',
            image:'https://upload.wikimedia.org/wikipedia/commons/2/28/Suomi_submachine_gun_M31_1_%281%29.jpg',
            credit:'Mbeesb, CC BY-SA 3.0; reference photograph only.',
            details:'Finnish wood stock, cylindrical steel receiver, slotted barrel jacket and drum magazine.'
        },
        finnishMosin: {
            url:'https://commons.wikimedia.org/wiki/File:Mosin_Nagant_M28-30.jpg',
            title:'M/28–30 · Military Museum of Finland',
            image:'https://upload.wikimedia.org/wikipedia/commons/0/04/Mosin_Nagant_M28-30.jpg',
            credit:'RedXIV, public domain; reference photograph only.',
            details:'Straight wood stock and long fore-end, two barrel bands, iron sights and a straight bolt handle. Reload uses a five-round stripper clip, not a detachable magazine.'
        },
        salorantaM26: {
            url:'https://commons.wikimedia.org/wiki/File:Lahti-Saloranta_m26_Mikkeli_1.JPG',
            title:'Lahti–Saloranta M/26 · Mikkeli Infantry Museum',
            image:'https://upload.wikimedia.org/wikipedia/commons/3/3e/Lahti-Saloranta_m26_Mikkeli_1.JPG',
            credit:'MKFI, public domain; reference photograph only.',
            details:'Box-shaped receiver, separate wood pistol grip, curved bottom magazine, vented barrel jacket and folded bipod.'
        },
        mg42: {
            url:'https://royalarmouries.org/objects-and-stories/up-close-online-exhibition/mg42-machine-gun',
            title:'MG42 (PR.13309) · Royal Armouries',
            image:'https://upload.wikimedia.org/wikipedia/commons/f/f5/MG42_Munster.JPG',
            credit:'MG42 museum photograph by WerWil, CC BY 2.5; Royal Armouries collection article. Reference photographs only.',
            details:'1942 German bonus weapon. Stamped steel receiver, rectangular jacket vents, muzzle booster, folding bipod and a belt feed with a hinged top cover.'
        }
    };
    function limit(v,a,b) { return Math.max(a,Math.min(b,v)); }
    function smooth(v) { v=limit(v,0,1); return v*v*(3-2*v); }
    function blend(a,b,v) { return a+(b-a)*smooth(v); }
    function between(u,a,b) { return limit((u-a)/(b-a),0,1); }
    function point(a,b,v) { return [blend(a[0],b[0],v),blend(a[1],b[1],v)]; }
    function poly(g,p,fill,stroke,width) {
        g.beginPath(); g.moveTo(p[0][0],p[0][1]);
        for(var i=1;i<p.length;i++) g.lineTo(p[i][0],p[i][1]);
        g.closePath(); if(fill){g.fillStyle=fill;g.fill();}
        if(stroke){g.strokeStyle=stroke;g.lineWidth=width||1;g.stroke();}
    }
    function line(g,x1,y1,x2,y2,color,width) {
        g.strokeStyle=color;g.lineWidth=width||1;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();
    }
    function rounded(g,x,y,w,h,r,fill,stroke) {
        r=Math.min(r,w/2,h/2);
        g.beginPath();g.moveTo(x+r,y);g.lineTo(x+w-r,y);g.quadraticCurveTo(x+w,y,x+w,y+r);
        g.lineTo(x+w,y+h-r);g.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
        g.lineTo(x+r,y+h);g.quadraticCurveTo(x,y+h,x,y+h-r);
        g.lineTo(x,y+r);g.quadraticCurveTo(x,y,x+r,y);g.closePath();
        g.fillStyle=fill;g.fill();if(stroke){g.strokeStyle=stroke;g.lineWidth=1;g.stroke();}
    }
    function ellipse(g,x,y,rx,ry,fill,stroke) {
        g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU_ART);g.fillStyle=fill;g.fill();
        if(stroke){g.strokeStyle=stroke;g.lineWidth=1;g.stroke();}
    }
    function metal(g,x,y,w,h,color) {
        rounded(g,x,y,w,h,1.2,color||'#38454a','#121a1e');
        line(g,x+1,y+0.8,x+w-1,y+0.8,'#81918d',0.65);
        line(g,x+1,y+h-0.7,x+w-1,y+h-0.7,'#1a2529',0.75);
    }
    function woodStock(g,p,light) {
        poly(g,p,light?'#855735':'#71492d','#251d18',1.15);
        g.save();g.clip();
        for(var n=0;n<5;n++){
            g.strokeStyle=n%2?'rgba(198,140,76,.28)':'rgba(40,21,12,.28)';g.lineWidth=.7;
            g.beginPath();g.moveTo(-6,2+n*2);g.bezierCurveTo(5,5+n,9,n*1.2,35,1+n*.8);g.stroke();
        }
        g.restore();
    }
    function reloadActive(f) { return f.reloadRemaining>0 || (f.reloadStage && f.reloadStage!=='none'); }
    function boltActive(f) { return f.boltRemaining>0 || (f.boltStage && f.boltStage!=='none'); }
    function boltMotion(f) {
        var u=limit(Number(f.boltProgress)||0,0,1), lift=0, pull=0;
        if(boltActive(f)){
            lift=u<.2?smooth(u/.2):u>.8?1-smooth((u-.8)/.2):1;
            pull=u<.48?smooth((u-.2)/.28):1-smooth((u-.48)/.32);
        }
        return { lift:lift,pull:pull,x:20-7*pull,y:-1-6*lift };
    }
    function snapEase(v) {
        v=limit(v,0,1);
        return 1-Math.pow(1-v,3.4)+Math.sin(v*Math.PI)*0.14*(1-v);
    }
    function clipMotion(f) {
        var u=limit(Number(f.reloadProgress)||0,0,1), active=reloadActive(f);
        if(!active) return { visible:false,x:21,y:-18,press:0,open:0 };
        var rawPress=between(u,.38,.69);
        /* 5 crisp stepped thumb-press detents for the 5 rounds in the stripper clip */
        var steppedPress=rawPress<=0?0:rawPress>=1?1:clamp((Math.floor(rawPress*5)+snapEase((rawPress*5)%1))/5,0,1);
        var openSnap=u<.16?snapEase(u/.16):u>.82?1-snapEase((u-.82)/.18):1;
        return {
            visible:u>.25&&u<.81,
            x:21+(u>.71?snapEase(between(u,.71,.81))*-6:0),
            y:u<.38?(-21+11*snapEase(between(u,.25,.38))):u<.71?-10+steppedPress*6.5:(-3.5-19*snapEase(between(u,.71,.81))),
            press:steppedPress,
            open:openSnap
        };
    }
    function magazineMotion(w,f) {
        var base=BASE[w.id].magazine, u=limit(Number(f.reloadProgress)||0,0,1), isSuomi=w.id==='suomiKP31';
        if(!base || !reloadActive(f)) return {x:base?base[0]:0,y:base?base[1]:0,angle:0,visible:true,lockJolt:0,rack:0};
        var rack=u>.76?Math.sin(snapEase(between(u,.76,.96))*Math.PI):0;
        if(u<.08) return {x:base[0],y:base[1],angle:isSuomi?-.08*snapEase(u/.08):0,visible:true,lockJolt:0,rack:0};
        if(u<.31){
            var out=snapEase(between(u,.08,.31));
            return {x:base[0]+(isSuomi?2.5:-4)*out,y:base[1]+(isSuomi?17:16)*out,angle:(isSuomi?.48:-.45)*out,visible:true,lockJolt:0,rack:0};
        }
        if(u<.42) return {x:base[0]-4,y:base[1]+21,angle:.2,visible:false,lockJolt:0,rack:0};
        if(u<.71){
            var into=snapEase(between(u,.42,.67));
            var lockImpulse=u>.62?Math.sin(between(u,.62,.71)*Math.PI):0;
            return {
                x:base[0]+(isSuomi?-5:-7)*(1-into),
                y:base[1]+(isSuomi?19:20)*(1-into)-lockImpulse*1.8,
                angle:(isSuomi?-.38:.34)*(1-into),
                visible:true,
                lockJolt:lockImpulse,
                rack:0
            };
        }
        return {x:base[0],y:base[1],angle:0,visible:true,lockJolt:0,rack:rack};
    }
    function handsFor(w,s) {
        var b=BASE[w.id], f=s.firearm||{}, main=b.main.slice(), support=b.support.slice(),u;
        if(w.id==='finnishMosin'){
            if(boltActive(f)){
                var bolt=boltMotion(f),take=smooth(between(f.boltProgress||0,0,.12)),release=smooth(between(f.boltProgress||0,.91,1));
                main=point(main,[bolt.x+1,bolt.y-1],take*(1-release));
            }
            if(reloadActive(f)){
                u=limit(f.reloadProgress||0,0,1);var clip=clipMotion(f);
                if(u<.2) main=point(b.main,[14,-8],between(u,0,.15));
                else if(u<.29) main=point([14,-8],[8,17],between(u,.2,.29));
                else if(u<.8) main=[clip.x+3,clip.y-2];
                else main=point([15,-8],b.main,between(u,.84,1));
            }
        } else if(reloadActive(f)){
            u=limit(f.reloadProgress||0,0,1);
            if(w.id==='mg42'){
                if(u<.22) support=point(b.support,[24,-12],between(u,0,.22));
                else if(u<.7) support=[23+Math.sin(between(u,.22,.7)*Math.PI)*4,-12+smooth(between(u,.22,.7))*5];
                else support=point([26,-8],b.support,between(u,.72,1));
            } else {
                var mag=magazineMotion(w,f),held=[mag.x+2,mag.y+(w.id==='suomiKP31'?7:8)];
                if(u<.12) support=point(b.support,held,between(u,0,.12));
                else if(u<.75) support=held;
                else if(u<.86) support=point(held,[w.id==='suomiKP31'?9:18,-5],between(u,.75,.86));
                else support=point([w.id==='suomiKP31'?9:18,-5],b.support,between(u,.88,1));
            }
        }
        return [
            {x:main[0],y:main[1],radius:3.8,fingers:2,angle:1.1,layer:'front'},
            {x:support[0],y:support[1],radius:3.6,fingers:2,angle:-.25,layer:'front'}
        ];
    }
    function sleeveArms(g,w,s) {
        if(s.displayOnly || s.floating || !s.player) return;
        var hands=handsFor(w,s), color=s.player.color||'#e74c3c';
        // Arms follow the same hand positions as the engine rig, including the bolt hand.
        for(var i=1;i>=0;i--){
            var h=hands[i],start=[i?4:3,i?-7:7],elbow=[(h.x+start[0])*.48,i?-2:10];
            g.strokeStyle='#241b1e';g.lineWidth=5.4;g.beginPath();g.moveTo(start[0],start[1]);g.quadraticCurveTo(elbow[0],elbow[1],h.x,h.y);g.stroke();
            g.strokeStyle=color;g.lineWidth=3.8;g.stroke();
            line(g,h.x-2,h.y+1,h.x,h.y+1,'#b7c4bc',1.1);
        }
    }
    function ventedJacket(g,x,y,length,height,heat,style) {
        heat=limit(Number(heat)||0,0,1);
        var hot=limit((heat-.45)/.55,0,1), steel=hot>.45?'#633934':'#354247';
        metal(g,x,y,length,height,steel);
        if(hot>0){g.fillStyle='rgba(217,68,35,'+(hot*.38)+')';g.fillRect(x+1,y+1,length-2,height-2);}
        var vents=style==='square'?6:4,space=(length-5)/vents;
        for(var n=0;n<vents;n++){
            var vx=x+2+n*space,vw=space-1.5;
            rounded(g,vx,y+1.2,vw,Math.max(1.2,height-2.4),style==='square'?.4:.9,hot>.6?'#7b251f':'#121c20');
            line(g,vx+.4,y+1.3,vx+vw-.4,y+1.3,hot>.4?'#af5341':'#73847f',.5);
        }
        if(heat>.8){
            g.save();g.globalAlpha*=.15+hot*.15;g.strokeStyle='#c7c5b6';g.lineWidth=.6;
            for(var h=0;h<2;h++){var t=(Number(g._dkArtTick)||0)*.018+h*2;
                g.beginPath();g.moveTo(x+length*.45+h*5,y-1);g.bezierCurveTo(x+length*.45+h*5+Math.sin(t)*2,y-5,x+length*.45+h*5-1,y-8,x+length*.45+h*5+Math.cos(t)*2,y-12);g.stroke();}
            g.restore();
        }
    }
    function sights(g,rear,front,y) {
        metal(g,rear,y-2.3,6,2.1,'#4c5755');
        line(g,front,y,front,y-3,'#111a1d',1.7);
        line(g,front-1.3,y-2,front+1.4,y-2,'#84918a',.65);
    }
    function trigger(g,x,y) {
        g.strokeStyle='#151e22';g.lineWidth=1.3;g.beginPath();g.ellipse(x,y,3.5,2.8,0,0,TAU_ART);g.stroke();
        line(g,x,y-2,x-.5,y+.3,'#828b7e',.9);
    }
    function bipod(g,start,end,y) {
        // Folded toward the muzzle while the knight carries the weapon.
        line(g,start,y,end,y-.8,'#151e22',2.8);line(g,start,y-.5,end,y-1.3,'#798784',.8);
        line(g,start,y,start-1.5,y+2,'#1a262a',2);line(g,end,y-2,end,y+1,'#171f23',2);
    }
    // Flat colors, short stocks, chunky geometry and the same dark two-pixel edge
    // used by the Scattergun and Rust Pistol. Hands remain the classic round gloves.
    function block(g,x,y,w,h,color) {
        g.fillStyle=color;g.fillRect(x,y,w,h);
        g.strokeStyle='#111';g.lineWidth=2;g.strokeRect(x,y,w,h);
    }
    function classicStock(g,points) { poly(g,points,'#8b5a2b','#111',2); }
    function barrelColor(f,cold) {
        var heat=limit(((Number(f.heat)||0)-.45)/.55,0,1);
        return heat>.65?'#df6249':heat>.25?'#a77563':cold;
    }
    function drum(g,mag) {
        if(!mag.visible) return;
        g.save();g.translate(mag.x,mag.y);g.rotate(mag.angle);
        block(g,-2,0,4,4,'#555');ellipse(g,0,9,6.5,7,'#666','#111');
        g.strokeStyle='#111';g.lineWidth=2;g.stroke();
        ellipse(g,0,9,2.2,2.2,'#aaa');g.restore();
    }
    function drawSuomi(w,g,s) {
        var f=s.firearm||{},mag=magazineMotion(w,f),rack=mag.rack||0;
        classicStock(g,[[3,0],[16,-2],[21,2],[15,7],[4,10]]);
        block(g,13,-6,16,11,'#666');
        block(g,28,-4,19,7,barrelColor(f,w.color));
        g.fillStyle='#222';for(var i=0;i<3;i++)g.fillRect(31+i*5,-2,2.5,3);
        block(g,44,-4,3,7,'#333');g.fillStyle='#bbb';g.fillRect(16-rack*5,-5,9,2);
        /* Rear knurled charging knob that snaps back during chamber stage */
        block(g,11-rack*5,-4,3,3,'#9aa6ab');
        drum(g,mag);
        g.fillStyle='#222';g.fillRect(24,-2,3,3);g.fillRect(17,-9,4,3);
    }
    function drawMosin(w,g,s) {
        var f=s.firearm||{},bolt=boltMotion(f),clip=clipMotion(f),open=clip.open;
        classicStock(g,[[3,1],[15,-1],[19,0],[34,1],[34,5],[18,6],[13,9],[4,9]]);
        block(g,15,-5,14,7,'#777');block(g,28,-3,21,4,barrelColor(f,w.color));
        g.fillStyle='#333';g.fillRect(36,-3,2,8);g.fillRect(45,-3,2,8);g.fillRect(47,-6,2,3);
        block(g,19,4,6,4,'#555');g.fillStyle='#ccc';g.fillRect(16,-5,8,1.5);
        var pull=Math.max(bolt.pull,open),lift=Math.max(bolt.lift,open),bx=20-7.5*pull;
        block(g,15-6.5*pull,-5,11,3,'#aaa');
        line(g,bx,-2,bx,-1-6.5*lift,'#ddd',2);
        ellipse(g,bx,-1-6.5*lift,2.2,2.2,'#777','#111');
        if(clip.visible){g.save();g.translate(clip.x,clip.y);
            block(g,-4,-1,8,2.2,'#555');
            g.fillStyle='#d6ae54';for(var n=0;n<5;n++)g.fillRect(-3.8+n*1.8,0,1.3,5.4*(1-clip.press*.82));
            g.restore();}
    }
    function drawSaloranta(w,g,s) {
        var f=s.firearm||{},mag=magazineMotion(w,f),rack=mag.rack||0;
        classicStock(g,[[3,1],[14,-1],[17,3],[12,8],[4,11]]);
        block(g,14,-6,17,11,'#666');block(g,30,-4,18,8,barrelColor(f,w.color));
        g.fillStyle='#222';for(var i=0;i<3;i++)g.fillRect(33+i*5,-2,3,4);
        block(g,45,-4,3,8,'#333');g.fillStyle='#bbb';g.fillRect(17-rack*5,-5,10,2);
        /* Side reciprocating bolt handle */
        block(g,23-rack*6,-2,3.5,2.5,'#c7d0d4');
        if(mag.visible){g.save();g.translate(mag.x,mag.y);g.rotate(mag.angle);
            poly(g,[[-3,0],[4,0],[6,13],[1,16],[-2,8]],'#555','#111',2);
            g.fillStyle='#999';g.fillRect(0,2,2,9);g.restore();}
        line(g,35,7,45,7,'#333',2);g.fillStyle='#222';g.fillRect(17,-9,4,3);
    }
    function drawMG42(w,g,s) {
        var f=s.firearm||{},u=limit(Number(f.reloadProgress)||0,0,1),open=0,rack=0;
        if(reloadActive(f)){
            open=u<.18?snapEase(u/.18):u>.72?1-snapEase(between(u,.72,.84)):1;
            rack=u>.84?Math.sin(snapEase(between(u,.84,.98))*Math.PI):0;
        }
        classicStock(g,[[3,0],[13,-1],[18,3],[13,8],[4,11]]);
        block(g,14,-6,18,12,'#555');block(g,31,-5,16,9,barrelColor(f,w.color));
        g.fillStyle='#222';for(var i=0;i<3;i++)g.fillRect(33+i*4.5,-3,2.5,5);
        block(g,46,-4,4,7,'#333');g.fillStyle='#aaa';g.fillRect(17-rack*5,-5,10,2);
        var feeding=reloadActive(f)&&u>.24&&u<.74;
        var feedSlide=feeding?snapEase(between(u,.24,.68))*5:0;
        var count=feeding?5:Math.min(4,Math.max(0,Math.ceil((f.ammo===undefined?50:f.ammo)/13)));
        for(var j=0;j<count;j++){var y=6+j*3.8-(feeding?7-feedSlide:0),x=20-j*.7;
            g.fillStyle='#d3ab50';g.fillRect(x,y,6,3);
            g.strokeStyle='#111';g.lineWidth=1;g.strokeRect(x,y,6,3);}
        g.save();g.translate(30,-6);g.rotate(-open*1.18);block(g,-13,-2,14,3,'#777');g.restore();
        block(g,24-rack*6,0,3.5,2.5,'#c4cdd4');
        line(g,35,7,46,7,'#333',2);
    }
    function muzzleFlash(w,g,s) {
        var f=s.firearm||{};
        if(!(f.muzzleMs>0) || (s.displayOnly&&!s.floating)) return;
        var x=BASE[w.id].muzzle, life=limit(f.muzzleMs/32,0,1);
        g.save();g.globalAlpha*=life;g.shadowBlur=0;
        poly(g,[[x,-1.8],[x+5,-2.6],[x+3,-.4],[x+8,.1],[x+3,1],[x+4,2.5],[x,1.4]],'#edc34a');
        poly(g,[[x,-.8],[x+4,.1],[x,.9]],'#fff4b5');g.restore();
    }
    var DRAW={suomiKP31:drawSuomi,finnishMosin:drawMosin,salorantaM26:drawSaloranta,mg42:drawMG42};
    function pose(g,w,s) {
        var f=s.firearm||{};
        if(s.displayOnly&&!s.floating) return;
        g.scale(ART_SCALE,ART_SCALE);
        var kick=limit(Number(f.recoilKick)||0,0,10),recoil=limit(Number(f.recoil)||0,0,1);
        g.translate(-kick,0);
        g.rotate(-recoil*(w.id==='finnishMosin'?.065:.032));
        if(reloadActive(f)){
            var u=limit(Number(f.reloadProgress)||0,0,1);
            if(w.id==='suomiKP31'){
                /* KP/-31: Upward cant to unhook heavy drum -> downward rock-in lock jolt -> rear charging knob yank */
                var cant=u<.30?-0.22*snapEase(u/.30):u<.42?-0.22*(1-between(u,.30,.42)):u<.72?0.19*Math.sin(between(u,.42,.72)*Math.PI):-0.14*Math.sin(between(u,.74,.96)*Math.PI);
                var lockJolt=u>.60&&u<.72?-3.2*Math.sin(between(u,.60,.72)*Math.PI):0;
                var rackKick=u>.76?4.2*Math.sin(snapEase(between(u,.76,.96))*Math.PI):0;
                g.translate(-rackKick,lockJolt);
                g.rotate(cant);
            } else if(w.id==='salorantaM26'){
                /* M/26: Side tilt for curved box drop -> sharp upward slap-in lock -> brisk side bolt rack */
                var tilt=u<.28?0.24*snapEase(u/.28):u<.68?0.24-0.42*snapEase(between(u,.28,.65)):-0.18*(1-snapEase(between(u,.68,.96)));
                var slapY=u>.56&&u<.69?-3.5*Math.sin(between(u,.56,.69)*Math.PI):0;
                var boltX=u>.74?3.8*Math.sin(snapEase(between(u,.74,.95))*Math.PI):0;
                g.translate(-boltX,slapY);
                g.rotate(tilt);
            } else if(w.id==='finnishMosin'){
                /* Mosin M/28-30: Bolt cam open kick -> 5 stepped thumb-press dips -> forward bolt slam */
                var openKick=u<.22?2.8*Math.sin(snapEase(u/.22)*Math.PI):0;
                var clipDip=(u>.38&&u<.70)?1.8*Math.abs(Math.sin(between(u,.38,.70)*Math.PI*5)):0;
                var closeSlam=u>.78?3.4*Math.sin(snapEase(between(u,.78,.97))*Math.PI):0;
                g.translate(-openKick+closeSlam,clipDip);
                g.rotate(u<.23?-0.11*snapEase(u/.23):u<.75?0.09*Math.sin(between(u,.23,.75)*Math.PI):-0.08*Math.sin(between(u,.76,.98)*Math.PI));
            } else {
                /* MG42: Cover flip jolt -> belt sweep rock -> heavy top cover slam -> charging handle pull */
                var coverSlamY=(u>.72&&u<.84)?3.6*Math.sin(between(u,.72,.84)*Math.PI):0;
                var rackX=u>.84?4.5*Math.sin(snapEase(between(u,.84,.98))*Math.PI):0;
                var mgRot=u<.22?-0.16*snapEase(u/.22):u<.72?0.12*Math.sin(between(u,.22,.72)*Math.PI*2):0.18*Math.sin(between(u,.72,.85)*Math.PI);
                g.translate(-rackX,coverSlamY);
                g.rotate(mgRot);
            }
        } else if(boltActive(f)){
            var bu=limit(Number(f.boltProgress)||0,0,1);
            var bKick=bu<.48?-2.6*Math.sin(bu/.48*Math.PI):2.2*Math.sin((bu-.48)/.52*Math.PI);
            g.translate(bKick,0);
            g.rotate(-0.07*Math.sin(bu*Math.PI));
        } else if(f.aiming) g.rotate(-.015*limit(Number(f.aim)||0,0,1));
    }
    artRuntime.defineHandPose('sisuFirearm',{duration:10,trails:false,apply:pose});
    IDS.forEach(function(id){
        var b=BASE[id],w=artRuntime.content.weapons[id];
        artRuntime.defineWeaponGrip(id,{hands:function(s,weapon){return handsFor(weapon,s);}});
        artRuntime.defineHeldWeaponRenderer(id,{
            bounds:{minX:b.bounds[0],minY:b.bounds[1],maxX:b.bounds[2],maxY:b.bounds[3]},
            draw:function(weapon,g,s){
                s=s||{};g.save();g.shadowBlur=0;g.lineJoin='round';g.lineCap='round';g._dkArtTick=Number(s.tick)||0;
                DRAW[id](weapon,g,s);muzzleFlash(weapon,g,s);g.restore();
            }
        });
        if(w){
            w.heldRenderer=id;w.grip=id;w.pose='sisuFirearm';w.reference=SOURCES[id];
            if(w.firearm) w.firearm.muzzleX=Math.round(b.muzzle*ART_SCALE);
        }
    });
    artRuntime.sisuWeaponArt={
        version:'1.8',scale:ART_SCALE,ids:IDS.slice(),sources:SOURCES,
        hands:handsFor,boltMotion:boltMotion,magazineMotion:magazineMotion,clipMotion:clipMotion,
        drawPreview:function(g,id,firearm,tick){
            var weapon=artRuntime.content.weapons[id]||{id:id,firearm:{}};
            var s={firearm:firearm||{},player:{color:'#b54e4a'},displayOnly:false,floating:false,tick:tick||0};
            g.save();pose(g,weapon,s);artRuntime.content.heldWeaponRenderers[id].draw(weapon,g,s);
            handsFor(weapon,s).forEach(function(h){
                g.save();g.translate(h.x,h.y);g.rotate(h.angle);ellipse(g,0,0,h.radius,h.radius*.87,'#b54e4a','#241b1e');
                line(g,0,-.7,2,-.7,'#743834',.65);line(g,0,1.1,2,1.1,'#743834',.65);g.restore();
            });g.restore();
        }
    };
})();
});

/* === src/content/weapons/nightfall-arsenal.js === */
/* content/weapons/nightfall-arsenal.js — data, mechanics, and static art belong to this content family. */
'use strict';

DKContentData.define("weapons", {
  "graftspikeRifle": {
    "category": "GUN",
    "color": "#c6e78a",
    "damage": 5.9,
    "expansion": "1.7.2",
    "grip": "gun",
    "handler": "nf172Graftspike",
    "icon": "♧",
    "id": "graftspikeRifle",
    "inspiration": "Piranha Gun",
    "name": "GRAFTSPIKE RIFLE",
    "originalDesign": true,
    "price": 90,
    "rarity": "rare",
    "rate": 820,
    "source": "https://terraria.wiki.gg/wiki/Piranha_Gun",
    "speed": 13,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "A clockwork beetle bites, grips its target for four quick pulses, then hops to fresh prey. Each beetle gets two hops; at most six can hunt together.",
          "th": "ปล่อยด้วงกลไกเกาะเป้าหมายและสร้างความเสียหายอย่างรวดเร็ว 4 ครั้ง ก่อนกระโดดหาเป้าหมายใหม่ ด้วงแต่ละตัวกระโดดได้ 2 ครั้ง และมีด้วงพร้อมกันได้สูงสุด 6 ตัว"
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
  "mistglassRepeater": {
    "category": "GUN",
    "color": "#91e6e0",
    "damage": 4.8,
    "expansion": "1.7.2",
    "grip": "gun",
    "handler": "nf172Mistglass",
    "icon": "◌",
    "id": "mistglassRepeater",
    "inspiration": "Xenopopper",
    "name": "MISTGLASS REPEATER",
    "originalDesign": true,
    "price": 86,
    "rarity": "rare",
    "rate": 680,
    "source": "https://terraria.wiki.gg/wiki/Xenopopper",
    "speed": 4.4,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Four harmless glass bubbles fan out, drift, then pop after 0.42 seconds into silver needles. Their aim is locked when fired: build a delayed crossfire while you dodge.",
          "th": "ฟองแก้วไม่ทำดาเมจสี่ลูกกระจายแล้วแตกเป็นเข็มเงินหลัง 0.42 วินาที ทิศเล็งล็อกตั้งแต่ยิง ใช้สร้างแนวยิงดักขณะหลบ"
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
  "stormweaveCodex": {
    "category": "MAGIC",
    "color": "#92e2f8",
    "damage": 11.2,
    "expansion": "1.7.2",
    "grip": "book",
    "handler": "nf172Stormweave",
    "icon": "≋",
    "id": "stormweaveCodex",
    "inspiration": "Electrosphere Launcher / Tesla Coil",
    "mana": 9,
    "name": "STORMWEAVE CODEX",
    "originalDesign": true,
    "price": 115,
    "rarity": "epic",
    "rate": 1140,
    "source": "https://terraria.wiki.gg/wiki/Electrosphere_Launcher",
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Weave two lightning anchors into a 270-unit lane. Six traveling pulses bite foes crossing the luminous thread; the weave also snips nearby hostile shots. Two lanes can coexist.",
          "th": "สร้างจุดยึดสายฟ้า 2 จุด เชื่อมเป็นแนวยาว 270 หน่วย คลื่นพลัง 6 ชุดจะโจมตีศัตรูที่ข้ามแนวและตัดกระสุนศัตรูใกล้เคียง สร้างพร้อมกันได้ 2 แนว"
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
  "tessellator": {
    "category": "GUN",
    "color": "#91d8f4",
    "damage": 4.5,
    "expansion": "1.7.2",
    "grip": "gun",
    "handler": "nf172Tessellator",
    "icon": "▱",
    "id": "tessellator",
    "inspiration": "Tangler",
    "name": "TESSELLATOR",
    "originalDesign": true,
    "price": 61,
    "rarity": "uncommon",
    "rate": 660,
    "source": "https://enterthegungeon.wiki.gg/wiki/Tangler",
    "speed": 9,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Three broad rectangular rounds rebound twice from stone. Hits draw a moving geometric cage around the victim, slowing it for 1.3 seconds. Each rebound sharpens the round.",
          "th": "กระสุนสี่เหลี่ยมกว้างสามนัดเด้งหินสองครั้ง เมื่อโดนสร้างกรงเรขาคณิตติดตัว ลดความเร็ว 1.3 วินาที เด้งแต่ละครั้งคมขึ้น"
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
  }
});

function nf172Weapon(id, definition) {
    definition.expansion = '1.7.2';
    definition.originalDesign = true;
    runtime.defineWeapon(id, definition);
    nightfallArms172.weapons.push(id);
}

function nf172Target(id) {
    for (var i = 0; i < enemies.length; i++) {
        var e = enemies[i];
        if (e.id === id && !e.dead && !e.hidden) return e;
    }
    return null;
}

function nf172LimitProjectiles(type, maximum) {
    var count = 0;
    for (var i = bullets.length - 1; i >= 0; i--) {
        var b = bullets[i];
        if (!b.dead && b.friendly && b.type === type && ++count > maximum) b.dead = true;
    }
}

function nf172LimitFields(kind, maximum) {
    var count = 0;
    for (var i = hazards.length - 1; i >= 0; i--) {
        var h = hazards[i];
        if (!h.dead && h.kind === kind && ++count > maximum) h.dead = true;
    }
}

function nf172Flash(p, w, angle, kind) {
    var x = p.x + Math.cos(angle) * 36,
        y = p.y + Math.sin(angle) * 36;
    pushEffect({
        type: 'nf172Bloom',
        x: x,
        y: y,
        angle: angle,
        color: w.color,
        kind: kind || 'muzzle',
        radius: 32,
        duration: 16,
    });
    screenShake = Math.max(screenShake, w.category === 'GUN' ? 1.8 : 1.1);
}

function nf172Bloom(x, y, color, radius, kind, angle) {
    pushEffect({
        type: 'nf172Bloom',
        x: x,
        y: y,
        color: color,
        radius: radius,
        kind: kind || 'burst',
        angle: angle || 0,
        duration: kind === 'geometry' ? 33 : 27,
    });
}

function nf172Area(x, y, radius, damage, sourceId, status, force) {
    for (var i = 0; i < enemies.length; i++) {
        var e = enemies[i];
        if (e.dead || e.hidden) continue;
        var distance = Math.hypot(e.x - x, e.y - y);
        if (distance > radius + e.radius) continue;
        damageEnemy(e, damage * (1 - Math.min(0.36, (distance / Math.max(1, radius)) * 0.28)), {
            direct: false,
            silent: true,
            sourceId: sourceId,
            status: status || '',
            knockback: force || 0,
            angle: Math.atan2(e.y - y, e.x - x),
        });
    }
}

function nf172GraftHop(b) {
    if (b.graftHops > 0) {
        var next = closestEnemy(b.x, b.y, 360, b.hitIds);
        if (next && !next.hidden) {
            b.graftHops--;
            b.graftTarget = 0;
            b.noContact = false;
            b.ghost = false;
            b.homing = 0.15;
            b.life = Math.max(b.life, 74);
            b.graftPulses = 0;
            var angle = Math.atan2(next.y - b.y, next.x - b.x);
            b.vx = Math.cos(angle) * b.speed;
            b.vy = Math.sin(angle) * b.speed;
            nf172Bloom(b.x, b.y, '#ddf5b2', 23, 'leaf', angle);
            return true;
        }
    }
    b.expire();
    return false;
}

function nf172Facet(g, fill, outline, length, width) {
    arsenalPolygon(
        g,
        [
            [length, 0],
            [2, -width],
            [-length * 0.65, 0],
            [2, width],
        ],
        fill,
        outline || '#edf5ff',
    );
}

function nf172GunBody(g, color, length, stock) {
    arsenalPolygon(
        g,
        [
            [3, -5],
            [16, -8],
            [length, -6],
            [length, 5],
            [18, 7],
            [5, 5],
        ],
        stock || '#324352',
        '#142431',
    );
    g.fillStyle = '#222e39';
    g.fillRect(12, 5, 7, 10);
    g.strokeStyle = '#718a9b';
    g.lineWidth = 1.4;
    g.strokeRect(12, 5, 7, 10);
    g.fillStyle = color;
    g.fillRect(22, -4, length - 22, 3);
    g.fillStyle = '#e3c59e';
    g.fillRect(length - 2, -7, 5, 14);
}

DKBoot.add(108, "nightfall", function () {
(nightfallArms172 = { weapons: [], items: [], windSerial: 0 });

/* nightfall-world */
nf172Weapon('mistglassRepeater', {
    name: 'MISTGLASS REPEATER',
    icon: '◌',
    category: 'GUN',
    rarity: 'rare',
    damage: 4.8,
    rate: 680,
    speed: 4.4,
    color: '#91e6e0',
    price: 86,
    handler: 'nf172Mistglass',
    grip: 'gun',
    inspiration: 'Xenopopper',
    source: 'https://terraria.wiki.gg/wiki/Xenopopper',
    desc: 'Four harmless glass bubbles fan out, drift, then pop after 0.42 seconds into silver needles. Their aim is locked when fired: build a delayed crossfire while you dodge.',
});

nf172Weapon('cathedralBreacher', {
    name: 'CATHEDRAL BREACHER',
    icon: '◆',
    category: 'GUN',
    rarity: 'rare',
    damage: 3.4,
    rate: 980,
    speed: 14,
    color: '#d6a0fa',
    price: 91,
    handler: 'nf172Breacher',
    grip: 'gun',
    inspiration: 'Onyx Blaster',
    source: 'https://terraria.wiki.gg/wiki/Onyx_Blaster',
    desc: 'Four iron pellets flank a heavy stained-glass core. The core ruptures on impact or after a short flight, blasting a wide lane with violet facets and strong knockback.',
});

nf172Weapon('fusewright', {
    name: 'FUSEWRIGHT',
    icon: '⌁',
    category: 'GUN',
    rarity: 'uncommon',
    damage: 3.7,
    rate: 300,
    speed: 12.5,
    color: '#ffb982',
    price: 65,
    handler: 'nf172Fusewright',
    grip: 'gun',
    inspiration: 'Sticky Crossbow',
    source: 'https://enterthegungeon.wiki.gg/wiki/Sticky_Crossbow',
    desc: 'Plant three blinking rivets, then the fourth trigger sends a rolling detonation through them. Embedded rivets follow their victims; forgotten fuses explode after two seconds.',
});

nf172Weapon('kestrelLauncher', {
    name: 'KESTREL LAUNCHER',
    icon: '⋈',
    category: 'GUN',
    rarity: 'epic',
    damage: 11,
    rate: 820,
    speed: 11.7,
    color: '#b9e8ff',
    price: 117,
    handler: 'nf172Kestrel',
    grip: 'gun',
    inspiration: 'Snowman Cannon',
    source: 'https://terraria.wiki.gg/wiki/Snowman_Cannon',
    desc: 'Winged rockets fly straight for a moment, then bank toward nearby prey. Their windburst damages crowds and leaves a brief spiral that pushes enemies and hostile shots away.',
});

nf172Weapon('graftspikeRifle', {
    name: 'GRAFTSPIKE RIFLE',
    icon: '♧',
    category: 'GUN',
    rarity: 'rare',
    damage: 5.9,
    rate: 820,
    speed: 13,
    color: '#c6e78a',
    price: 90,
    handler: 'nf172Graftspike',
    grip: 'gun',
    inspiration: 'Piranha Gun',
    source: 'https://terraria.wiki.gg/wiki/Piranha_Gun',
    desc: 'A clockwork beetle bites, grips its target for four quick pulses, then hops to fresh prey. Each beetle gets two hops; at most six can hunt together.',
});

nf172Weapon('tessellator', {
    name: 'TESSELLATOR',
    icon: '▱',
    category: 'GUN',
    rarity: 'uncommon',
    damage: 4.5,
    rate: 660,
    speed: 9,
    color: '#91d8f4',
    price: 61,
    handler: 'nf172Tessellator',
    grip: 'gun',
    inspiration: 'Tangler',
    source: 'https://enterthegungeon.wiki.gg/wiki/Tangler',
    desc: 'Three broad rectangular rounds rebound twice from stone. Hits draw a moving geometric cage around the victim, slowing it for 1.3 seconds. Each rebound sharpens the round.',
});

nf172Weapon('stormweaveCodex', {
    name: 'STORMWEAVE CODEX',
    icon: '≋',
    category: 'MAGIC',
    rarity: 'epic',
    damage: 11.2,
    rate: 1140,
    mana: 9,
    color: '#92e2f8',
    price: 115,
    handler: 'nf172Stormweave',
    grip: 'book',
    inspiration: 'Electrosphere Launcher / Tesla Coil',
    source: 'https://terraria.wiki.gg/wiki/Electrosphere_Launcher',
    desc: 'Weave two lightning anchors into a 270-unit lane. Six traveling pulses bite foes crossing the luminous thread; the weave also snips nearby hostile shots. Two lanes can coexist.',
});

nf172Weapon('sunspool', {
    name: 'SUNSPOOL',
    icon: '❂',
    category: 'THROWN',
    rarity: 'rare',
    damage: 7.6,
    rate: 880,
    speed: 7.5,
    color: '#ffd49a',
    price: 84,
    handler: 'nf172Sunspool',
    grip: 'thrown',
    releasePoint: 0.34,
    inspiration: 'Dynamite / Celebration Mk2',
    source: 'https://terraria.wiki.gg/wiki/Celebration_Mk2',
    desc: 'Lob a weighted golden spool with a high arc and a floor shadow. On landing, it unfurls a sunburst ribbon that lashes nearby enemies three times. Three blooming ribbons can coexist.',
});

/* nf172mistglass */
runtime.defineWeaponHandler('nf172Mistglass', {
    attack: function (p, w, c) {
        var angle = c.angle == null ? p.angle : c.angle;
        for (var i = 0; i < 4; i++) {
            var side = (i - 1.5) * 0.27;
            arsenalShot(p, w, c, {
                angle: angle + side,
                speed: 4.4 + Math.abs(side),
                type: 'nf172MistBubble',
                radius: 7,
                life: 25.2,
                noContact: true,
                lockedAngle: angle + side * 0.16,
                bubblePhase: i * 1.7,
                knockback: 1.9,
                bounce: 2,
            });
        }
        nf172LimitProjectiles('nf172MistBubble', 32);
        nf172Flash(p, w, angle, 'bubble');
        return 4;
    },
});

/* nf172breacher */
runtime.defineWeaponHandler('nf172Breacher', {
    attack: function (p, w, c) {
        var angle = c.angle == null ? p.angle : c.angle;
        for (var i = 0; i < 4; i++) {
            arsenalShot(p, w, c, {
                angle: angle + (i - 1.5) * 0.11,
                type: 'nf172IronPellet',
                radius: 3.5,
                life: 42,
                speed: 14.5 - Math.abs(i - 1.5),
                knockback: 3.2,
            });
        }
        var core = arsenalShot(p, w, c, {
            angle: angle,
            type: 'nf172BreachCore',
            radius: 8,
            life: 22,
            speed: 10.2,
            knockback: 5,
        });
        core.damage *= 2.4;
        nf172Flash(p, w, angle, 'crystal');
        screenShake = Math.max(screenShake, 3.4);
        return 5;
    },
});

/* nf172fusewright */
runtime.defineWeaponHandler('nf172Fusewright', {
    attack: function (p, w, c) {
        var angle = c.angle == null ? p.angle : c.angle,
            beat = ((Math.max(1, w.shots) - 1) % 4) + 1;
        if (beat === 4) {
            var order = 0;
            for (var i = 0; i < bullets.length; i++) {
                var existing = bullets[i];
                if (
                    !existing.dead &&
                    existing.friendly &&
                    existing.type === 'nf172FuseRivet' &&
                    existing.fuseLodged
                )
                    existing.life = Math.min(existing.life, 5 + order++ * 3);
            }
            nf172Bloom(
                p.x + Math.cos(angle) * 35,
                p.y + Math.sin(angle) * 35,
                '#ffe4b8',
                45,
                'signal',
                angle,
            );
        }
        var rivet = arsenalShot(p, w, c, {
            angle: angle,
            type: 'nf172FuseRivet',
            radius: 4.6,
            life: 83,
            speed: 12.5,
            knockback: 1.5,
            fuseLodged: false,
        });
        if (beat === 4) rivet.damage *= 1.25;
        nf172LimitProjectiles('nf172FuseRivet', 18);
        nf172Flash(p, w, angle, 'muzzle');
        return 1;
    },
});

/* nf172kestrel */
runtime.defineWeaponHandler('nf172Kestrel', {
    attack: function (p, w, c) {
        var angle = c.angle == null ? p.angle : c.angle;
        arsenalShot(p, w, c, {
            angle: angle,
            type: 'nf172KestrelRocket',
            radius: 7,
            life: 115,
            speed: 11.7,
            homing: 0,
            knockback: 4.6,
            seekerReady: false,
        });
        nf172Flash(p, w, angle, 'wind');
        return 1;
    },
});

/* nf172graftspike */
runtime.defineWeaponHandler('nf172Graftspike', {
    attack: function (p, w, c) {
        var angle = c.angle == null ? p.angle : c.angle;
        arsenalShot(p, w, c, {
            angle: angle,
            type: 'nf172GraftBeetle',
            radius: 6.5,
            life: 110,
            speed: 13,
            knockback: 1,
            graftBudget: 240,
            graftHops: 2,
            graftPulses: 0,
        });
        nf172LimitProjectiles('nf172GraftBeetle', 6);
        nf172Flash(p, w, angle, 'leaf');
        return 1;
    },
});

/* nf172tessellator */
runtime.defineWeaponHandler('nf172Tessellator', {
    attack: function (p, w, c) {
        var angle = c.angle == null ? p.angle : c.angle;
        for (var i = 0; i < 3; i++) {
            arsenalShot(p, w, c, {
                angle: angle + (i - 1) * 0.16,
                type: 'nf172Rectangle',
                radius: 6,
                life: 93,
                speed: 9,
                bounce: 2,
                pierce: 1,
                rectangleTilt: (i - 1) * 0.22,
                knockback: 3.3,
            });
        }
        nf172Flash(p, w, angle, 'geometry');
        return 3;
    },
});

/* nf172stormweave */
runtime.defineWeaponHandler('nf172Stormweave', {
    attack: function (p, w, c) {
        var angle = c.angle == null ? p.angle : c.angle,
            x1 = clamp(p.x + Math.cos(angle) * 42, -ARENA_LIMIT + 20, ARENA_LIMIT - 20),
            y1 = clamp(p.y + Math.sin(angle) * 42, -ARENA_LIMIT + 20, ARENA_LIMIT - 20),
            x2 = clamp(p.x + Math.cos(angle) * 312, -ARENA_LIMIT + 20, ARENA_LIMIT - 20),
            y2 = clamp(p.y + Math.sin(angle) * 312, -ARENA_LIMIT + 20, ARENA_LIMIT - 20);
        spawnField(
            (x1 + x2) * 0.5,
            (y1 + y2) * 0.5,
            Math.hypot(x2 - x1, y2 - y1) * 0.5 + 24,
            'nf172StormThread',
            91,
            {
                x1: x1,
                y1: y1,
                x2: x2,
                y2: y2,
                damage:
                    w.damage * weaponLevelScale(w) * (c.power || 1) * p.damageMultiplier() * 0.34,
                sourceId: w.id,
                pulseClock: 14,
            },
        );
        nf172LimitFields('nf172StormThread', 2);
        nf172Bloom(x1, y1, '#b1ebff', 30, 'thread', angle);
        nf172Bloom(x2, y2, '#b1ebff', 30, 'thread', angle);
        return 1;
    },
});

/* nf172sunspool */
runtime.defineWeaponHandler('nf172Sunspool', {
    attack: function (p, w, c) {
        var angle = c.angle == null ? p.angle : c.angle;
        arsenalShot(p, w, c, {
            angle: angle,
            type: 'nf172Sunspool',
            radius: 7,
            life: 38,
            speed: 7.5,
            thrown: true,
            flightTime: 38,
            lift: 64,
            spin: 0.23,
            noContact: true,
            ghost: true,
            knockback: 0,
        });
        nf172LimitProjectiles('nf172Sunspool', 12);
        return 1;
    },
});

/* nightfall-2 */
runtime.defineProjectileModel('nf172MistBubble', {
    afterUpdate: function (b, step) {
        b.vx *= Math.pow(0.973, step);
        b.vy *= Math.pow(0.973, step);
    },
    onExpire: function (b) {
        if (!b.friendly) return;
        var child = new Bullet({
            x: b.x,
            y: b.y,
            angle: b.lockedAngle,
            speed: 16,
            damage: b.damage,
            friendly: true,
            sourceId: b.sourceId,
            type: 'nf172MistNeedle',
            color: '#c9fff3',
            radius: 4,
            life: 61,
            pierce: 1,
            crit: b.crit,
            status: b.status || '',
            resonance: b.resonance || '',
            knockback: b.knockback || 1.9,
        });
        bullets.push(child);
        capArray(bullets, 1200);
        nf172Bloom(b.x, b.y, b.color, 22, 'bubble', b.lockedAngle);
        addParticles(b.x, b.y, '#d4fff8', 3, 1.2);
    },
});

runtime.defineProjectileModel('nf172MistNeedle', {
    onHit: function (b, e) {
        nf172Bloom(e.x, e.y, '#adf6e2', 24, 'thread', b.angle);
    },
});

runtime.defineProjectileModel('nf172IronPellet', {});

runtime.defineProjectileModel('nf172BreachCore', {
    onExpire: function (b) {
        if (!b.friendly) return;
        nf172Area(b.x, b.y, 91, b.damage * 1.2, b.sourceId, '', 5);
        nf172Bloom(b.x, b.y, b.color, 99, 'crystal', b.angle);
        addParticles(b.x, b.y, '#dfbcff', 13, 4.1);
        screenShake = Math.max(screenShake, 4);
        sfx('explosion');
    },
});

runtime.defineProjectileModel('nf172FuseRivet', {
    beforeUpdate: function (b, step) {
        if (!b.fuseLodged) return;
        b.age += step;
        b.life -= step;
        b.trailCount = 0;
        var target = nf172Target(b.fuseTarget);
        if (target) {
            b.x = target.x + b.fuseX;
            b.y = target.y + b.fuseY;
        }
        if (b.life <= 0) b.expire();
        return false;
    },
    onHit: function (b, e) {
        b.fuseLodged = true;
        b.fuseTarget = e.id;
        b.fuseX = b.x - e.x;
        b.fuseY = b.y - e.y;
        b.fuseAngle = Math.atan2(b.vy, b.vx);
        b.vx = 0;
        b.vy = 0;
        b.noContact = true;
        b.ghost = true;
        b.life = 120;
        b.trailCount = 0;
        nf172Bloom(b.x, b.y, '#ffd9a9', 18, 'signal', b.fuseAngle);
        return false;
    },
    onExpire: function (b) {
        if (!b.friendly) return;
        nf172Area(
            b.x,
            b.y,
            b.fuseLodged ? 63 : 44,
            b.damage * (b.fuseLodged ? 2.1 : 0.8),
            b.sourceId,
            '',
            2.5,
        );
        nf172Bloom(b.x, b.y, '#ffbb7d', b.fuseLodged ? 69 : 46, 'burst', b.fuseAngle || b.angle);
        addParticles(b.x, b.y, '#ffe7b2', 7, 2.5);
        sfx('explosion');
    },
});

runtime.defineProjectileModel('nf172KestrelRocket', {
    afterUpdate: function (b, step) {
        if (!b.seekerReady && b.age >= 12) {
            b.seekerReady = true;
            b.homing = 0.09;
            nf172Bloom(b.x, b.y, '#e6faff', 23, 'wind', Math.atan2(b.vy, b.vx));
        }
    },
    onExpire: function (b) {
        if (!b.friendly) return;
        nf172Area(b.x, b.y, 87, b.damage * 0.85, b.sourceId, '', 5.3);
        spawnField(b.x, b.y, 93, 'nf172KestrelWind', 96, {
            windSerial: ++nightfallArms172.windSerial,
            pulseClock: 11,
        });
        nf172LimitFields('nf172KestrelWind', 4);
        nf172Bloom(b.x, b.y, '#c3edff', 106, 'wind', b.angle);
        addParticles(b.x, b.y, '#e6f7ff', 10, 3.6);
        sfx('explosion');
    },
});

runtime.defineProjectileModel('nf172GraftBeetle', {
    beforeUpdate: function (b, step) {
        b.graftBudget -= step;
        if (b.graftBudget <= 0) {
            b.expire();
            return false;
        }
        if (!b.graftTarget) return;
        b.age += step;
        b.life -= step;
        b.trailCount = 0;
        var target = nf172Target(b.graftTarget);
        if (!target) {
            nf172GraftHop(b);
            return false;
        }
        b.x = target.x + b.graftX;
        b.y = target.y + b.graftY;
        b.graftPulseClock += step;
        while (b.graftPulseClock >= 15 && b.graftPulses < 4) {
            b.graftPulseClock -= 15;
            b.graftPulses++;
            damageEnemy(target, b.damage * 0.4, {
                direct: false,
                silent: true,
                sourceId: b.sourceId,
            });
            nf172Bloom(b.x, b.y, '#deedac', 17, 'leaf', b.graftAngle);
        }
        if (target.dead || b.graftPulses >= 4 || b.life <= 0) nf172GraftHop(b);
        return false;
    },
    onHit: function (b, e) {
        if (e.dead) {
            nf172GraftHop(b);
            return false;
        }
        b.graftTarget = e.id;
        b.graftX = b.x - e.x;
        b.graftY = b.y - e.y;
        b.graftAngle = Math.atan2(b.vy, b.vx);
        b.graftPulseClock = 0;
        b.graftPulses = 0;
        b.life = 70;
        b.noContact = true;
        b.ghost = true;
        b.vx = 0;
        b.vy = 0;
        b.trailCount = 0;
        return false;
    },
    onExpire: function (b) {
        if (b.friendly) nf172Bloom(b.x, b.y, '#dcebaa', 27, 'leaf', b.graftAngle || b.angle);
    },
});
});

DKBoot.add(110, "nightfall-3", function () {
runtime.defineProjectileModel('nf172Rectangle', {
    onHit: function (b, e) {
        runtime.status.apply(e, 'nf172Tessellated');
        if (!(e.nf172CageFxUntil > gameTimeMs)) {
            e.nf172CageFxUntil = gameTimeMs + 1100;
            pushEffect({
                type: 'nf172Cage',
                x: e.x,
                y: e.y,
                targetId: e.id,
                radius: e.radius + 13,
                duration: 82,
                color: '#b2edff',
            });
        }
        nf172Bloom(b.x, b.y, '#b3eaff', 35, 'geometry', b.angle);
    },
});

runtime.defineProjectileModel('nf172Sunspool', {
    onExpire: function (b) {
        if (!b.friendly) return;
        spawnField(b.x, b.y, 82, 'nf172SunRibbon', 96, {
            damage: b.damage * 0.72,
            sourceId: b.sourceId,
            pulseClock: 31,
        });
        nf172LimitFields('nf172SunRibbon', 3);
        nf172Bloom(b.x, b.y, '#ffe0a0', 85, 'sun', b.angle);
        addParticles(b.x, b.y, '#ffdfa5', 8, 2.5);
    },
});

runtime.defineFieldModel('nf172KestrelWind', {
    color: '#bceaff',
    update: function (f, step) {
        f.pulseClock += step;
        if (f.pulseClock < 12) return;
        f.pulseClock -= 12;
        for (var i = 0; i < enemies.length; i++) {
            var e = enemies[i];
            if (e.dead || e.hidden || !withinRadius(f.x, f.y, e.x, e.y, f.radius + e.radius))
                continue;
            var angle = Math.atan2(e.y - f.y, e.x - f.x),
                distance = Math.hypot(e.x - f.x, e.y - f.y);
            var push = (1 - Math.min(1, distance / f.radius)) * 5.5;
            e.kvx = clamp((e.kvx || 0) + Math.cos(angle) * push, -29, 29);
            e.kvy = clamp((e.kvy || 0) + Math.sin(angle) * push, -29, 29);
        }
        for (var j = 0; j < bullets.length; j++) {
            var b = bullets[j];
            if (
                b.dead ||
                b.friendly ||
                b.nf172WindTouch === f.windSerial ||
                !withinRadius(f.x, f.y, b.x, b.y, f.radius)
            )
                continue;
            b.nf172WindTouch = f.windSerial;
            var ba = Math.atan2(b.y - f.y, b.x - f.x);
            b.vx += Math.cos(ba) * 2.8;
            b.vy += Math.sin(ba) * 2.8;
        }
    },
    draw: function (f, g) {
        g.save();
        g.translate(f.x, f.y);
        var fade = Math.min(1, f.life / 24),
            turn = f.timer * 0.032;
        g.strokeStyle = '#c4eafa';
        g.lineWidth = 1.6;
        g.shadowColor = '#ace4fb';
        g.shadowBlur = (runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off') ? (4) : 0;
        for (var i = 0; i < 4; i++) {
            var radius = f.radius * (0.34 + i * 0.17);
            g.globalAlpha = (0.42 - i * 0.06) * fade;
            g.beginPath();
            g.arc(0, 0, radius, turn + i * 1.4, turn + i * 1.4 + Math.PI * 1.15);
            g.stroke();
        }
        g.globalAlpha = 0.65 * fade;
        for (var k = 0; k < 5; k++) {
            var a = turn + (k * TAU) / 5,
                r = f.radius * (0.28 + ((f.timer * 0.015 + k * 0.22) % 0.6));
            g.beginPath();
            g.moveTo(Math.cos(a) * r, Math.sin(a) * r);
            g.lineTo(Math.cos(a - 0.12) * (r + 12), Math.sin(a - 0.12) * (r + 12));
            g.stroke();
        }
        g.restore();
    },
});

runtime.defineFieldModel('nf172StormThread', {
    color: '#a2e7fa',
    update: function (f, step) {
        f.pulseClock += step;
        while (f.pulseClock >= 15) {
            f.pulseClock -= 15;
            for (var i = 0; i < enemies.length; i++) {
                var e = enemies[i];
                if (
                    !e.dead &&
                    !e.hidden &&
                    accessorySegmentDistance(e.x, e.y, f.x1, f.y1, f.x2, f.y2) < e.radius + 13
                )
                    damageEnemy(e, f.damage, {
                        sourceId: f.sourceId,
                        direct: false,
                        silent: true,
                        stun: 4,
                    });
            }
            var cut = 0;
            for (var j = 0; j < bullets.length && cut < 6; j++) {
                var b = bullets[j];
                if (
                    !b.dead &&
                    !b.friendly &&
                    accessorySegmentDistance(b.x, b.y, f.x1, f.y1, f.x2, f.y2) < b.radius + 11
                ) {
                    b.dead = true;
                    cut++;
                    nf172Bloom(b.x, b.y, '#d9f8ff', 16, 'thread', 0);
                }
            }
        }
    },
    draw: function (f, g) {
        var dx = f.x2 - f.x1,
            dy = f.y2 - f.y1,
            length = Math.hypot(dx, dy),
            a = Math.atan2(dy, dx);
        var fade = Math.min(1, f.life / 17),
            intensity = 0.55 + 0.25 * Math.sin((f.timer * TAU) / 15);
        g.save();
        g.translate(f.x1, f.y1);
        g.rotate(a);
        g.globalAlpha = fade * 0.13;
        g.strokeStyle = '#8be5ff';
        g.lineWidth = 16;
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(length, 0);
        g.stroke();
        for (var strand = 0; strand < 2; strand++) {
            g.globalAlpha = fade * intensity;
            g.strokeStyle = strand ? '#fff5cd' : '#b4efff';
            g.lineWidth = strand ? 1.1 : 2.2;
            g.beginPath();
            for (var i = 0; i <= 26; i++) {
                var t = i / 26,
                    x = length * t;
                var y =
                    Math.sin(t * TAU * 3 - f.timer * 0.14 + strand * Math.PI) *
                    7 *
                    Math.sin(t * Math.PI);
                if (i) g.lineTo(x, y);
                else g.moveTo(x, y);
            }
            g.stroke();
        }
        g.globalAlpha = fade;
        for (var end = 0; end < 2; end++) {
            g.save();
            g.translate(end * length, 0);
            g.rotate(f.timer * (end ? -0.035 : 0.035));
            g.strokeStyle = '#d8f8ff';
            g.lineWidth = 2;
            g.strokeRect(-8, -8, 16, 16);
            g.fillStyle = '#fffde0';
            g.fillRect(-3, -3, 6, 6);
            g.restore();
        }
        var px = ((f.timer % 15) / 15) * length;
        g.fillStyle = '#fffbe9';
        g.shadowColor = '#b3efff';
        g.shadowBlur = (runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off') ? (7) : 0;
        g.beginPath();
        g.arc(px, 0, 3.2, 0, TAU);
        g.fill();
        g.restore();
    },
});

runtime.defineFieldModel('nf172SunRibbon', {
    color: '#ffdfa3',
    update: function (f, step) {
        f.pulseClock += step;
        while (f.pulseClock >= 32) {
            f.pulseClock -= 32;
            nf172Area(f.x, f.y, f.radius, f.damage, f.sourceId, '', 1.4);
            nf172Bloom(f.x, f.y, '#ffe7b3', f.radius * 0.9, 'sun', f.timer * 0.025);
        }
    },
    draw: function (f, g) {
        var fade = Math.min(1, f.life / 22),
            grow = Math.min(1, f.timer / 18),
            radius = f.radius * grow;
        g.save();
        g.translate(f.x, f.y);
        g.rotate(f.timer * 0.012);
        g.strokeStyle = '#ffd48a';
        g.shadowColor = '#eab271';
        g.shadowBlur = (runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off') ? (3) : 0;
        g.lineWidth = 2;
        g.globalAlpha = 0.63 * fade;
        g.beginPath();
        for (var i = 0; i <= 72; i++) {
            var angle = (i / 72) * TAU,
                r = radius * (0.63 + 0.23 * Math.sin(angle * 6 + f.timer * 0.045));
            var x = Math.cos(angle) * r,
                y = Math.sin(angle) * r;
            if (i) g.lineTo(x, y);
            else g.moveTo(x, y);
        }
        g.closePath();
        g.stroke();
        g.globalAlpha = 0.28 * fade;
        g.strokeStyle = '#fff3cd';
        g.lineWidth = 1;
        g.beginPath();
        g.arc(0, 0, radius * 0.86, 0, TAU);
        g.stroke();
        for (var k = 0; k < 6; k++) {
            var a = (k * TAU) / 6;
            g.beginPath();
            g.moveTo(Math.cos(a) * radius * 0.25, Math.sin(a) * radius * 0.25);
            g.lineTo(Math.cos(a) * radius * 0.8, Math.sin(a) * radius * 0.8);
            g.stroke();
        }
        g.globalAlpha = fade;
        g.fillStyle = '#fff0bc';
        g.beginPath();
        g.arc(0, 0, 6 + Math.sin(f.timer * 0.17), 0, TAU);
        g.fill();
        g.restore();
    },
});
});

DKBoot.add(112, "nf172mist-bubble", function () {
runtime.defineProjectileRenderer('nf172MistBubble', {
    draw: function (b, g) {
        var pulse = 1 + Math.sin(b.age * 0.22 + b.bubblePhase) * 0.07;
        g.scale(pulse, pulse);
        g.shadowBlur = (runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off') ? (4) : 0;
        g.fillStyle = 'rgba(82,180,179,.20)';
        g.beginPath();
        g.arc(0, 0, 8.6, 0, TAU);
        g.fill();
        g.strokeStyle = '#b7fbec';
        g.lineWidth = 1.7;
        g.stroke();
        g.strokeStyle = '#fffdec';
        g.lineWidth = 2.2;
        g.beginPath();
        g.arc(-1, -1, 5.7, -2.5, -1);
        g.stroke();
        g.fillStyle = '#eaffde';
        g.beginPath();
        g.arc(2, 3, 1.3, 0, TAU);
        g.fill();
    },
});

/* nf172mist-needle */
runtime.defineProjectileRenderer('nf172MistNeedle', {
    draw: function (b, g) {
        g.shadowBlur = (runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off') ? (2) : 0;
        nf172Facet(g, '#efffee', '#87d8c8', 13, 2.3);
        g.strokeStyle = '#d2ffea';
        g.lineWidth = 1;
        g.beginPath();
        g.moveTo(-15, 0);
        g.lineTo(8, 0);
        g.stroke();
    },
});

/* nf172iron-pellet */
runtime.defineProjectileRenderer('nf172IronPellet', {
    draw: function (b, g) {
        g.shadowBlur = 0;
        g.fillStyle = '#efe0ee';
        g.fillRect(-5, -1.7, 10, 3.4);
        g.fillStyle = '#8c748b';
        g.fillRect(-5, -1.7, 3, 3.4);
    },
});

/* nf172breach-core */
runtime.defineProjectileRenderer('nf172BreachCore', {
    draw: function (b, g) {
        g.rotate(Math.sin(b.age * 0.17) * 0.16);
        nf172Facet(g, '#81589b', '#eac8ff', 12, 7);
        g.strokeStyle = '#fff0cf';
        g.lineWidth = 1;
        g.beginPath();
        g.moveTo(9, 0);
        g.lineTo(-4, -3);
        g.lineTo(1, 4);
        g.closePath();
        g.stroke();
        g.globalAlpha = 0.35;
        g.strokeStyle = '#ddabff';
        g.beginPath();
        g.ellipse(0, 0, 18, 10, 0, 0, TAU);
        g.stroke();
    },
});

/* nf172fuse-rivet */
runtime.defineProjectileRenderer('nf172FuseRivet', {
    draw: function (b, g) {
        if (b.fuseLodged) g.rotate(b.fuseAngle || 0);
        g.shadowBlur = 0;
        g.fillStyle = '#6f7176';
        g.fillRect(-9, -2.2, 16, 4.4);
        g.fillStyle = '#e7c394';
        g.fillRect(-7, -3.4, 4, 6.8);
        g.fillStyle = '#dddbe1';
        g.beginPath();
        g.moveTo(11, 0);
        g.lineTo(5, -3);
        g.lineTo(5, 3);
        g.closePath();
        g.fill();
        var blink = b.fuseLodged && Math.sin(b.age * (b.life < 22 ? 0.9 : 0.28)) > 0;
        g.fillStyle = blink ? '#fff3b8' : '#ef855c';
        g.shadowColor = '#ffa676';
        g.shadowBlur = (runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off') ? (blink ? 6 : 1) : 0;
        g.beginPath();
        g.arc(-6, 0, 2.5, 0, TAU);
        g.fill();
        if (b.fuseLodged) {
            g.globalAlpha = 0.4;
            g.strokeStyle = '#f5b379';
            g.lineWidth = 1;
            g.beginPath();
            g.arc(0, 0, 13, -Math.PI / 2, -Math.PI / 2 + TAU * Math.min(1, b.life / 120));
            g.stroke();
        }
    },
});

/* nf172kestrel-rocket */
runtime.defineProjectileRenderer('nf172KestrelRocket', {
    draw: function (b, g) {
        g.shadowBlur = (runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off') ? (3) : 0;
        arsenalPolygon(
            g,
            [
                [14, 0],
                [2, -5],
                [-9, -4],
                [-13, 0],
                [-9, 4],
                [2, 5],
            ],
            '#d8eaf5',
            '#578298',
        );
        arsenalPolygon(
            g,
            [
                [0, -3],
                [-11, -11],
                [-7, -2],
            ],
            '#89d3ed',
            '#d0f3ff',
        );
        arsenalPolygon(
            g,
            [
                [0, 3],
                [-11, 11],
                [-7, 2],
            ],
            '#89d3ed',
            '#d0f3ff',
        );
        g.fillStyle = '#fff9da';
        g.beginPath();
        g.moveTo(-11, -2);
        g.lineTo(-24 - Math.sin(b.age * 0.8) * 3, 0);
        g.lineTo(-11, 2);
        g.fill();
        g.strokeStyle = '#92d5f0';
        g.lineWidth = 1;
        g.beginPath();
        g.moveTo(1, -2);
        g.lineTo(8, 0);
        g.lineTo(1, 2);
        g.stroke();
    },
});

/* nf172graft-beetle */
runtime.defineProjectileRenderer('nf172GraftBeetle', {
    draw: function (b, g) {
        if (b.graftTarget) g.rotate(b.graftAngle || 0);
        g.shadowBlur = (runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off') ? (1) : 0;
        g.strokeStyle = '#d9e7a4';
        g.lineWidth = 1.6;
        for (var side = -1; side <= 1; side += 2) {
            for (var k = 0; k < 3; k++) {
                var wobble = Math.sin(b.age * 0.24 + k * 1.7) * (b.graftTarget ? 2 : 1);
                g.beginPath();
                g.moveTo(-5 + k * 4, side * 3);
                g.lineTo(-8 + k * 4 + wobble, side * 8);
                g.lineTo(-4 + k * 4, side * 10);
                g.stroke();
            }
        }
        g.fillStyle = '#71834b';
        g.beginPath();
        g.ellipse(0, 0, 9, 5, 0, 0, TAU);
        g.fill();
        g.strokeStyle = '#e7efba';
        g.lineWidth = 1.4;
        g.stroke();
        g.fillStyle = '#bbd877';
        g.beginPath();
        g.ellipse(-1, -1.4, 6, 2.4, 0, 0, TAU);
        g.fill();
        g.strokeStyle = '#435b35';
        g.beginPath();
        g.moveTo(-6, 0);
        g.lineTo(6, 0);
        g.stroke();
        g.fillStyle = '#ffeb95';
        g.beginPath();
        g.arc(7, -2, 1.5, 0, TAU);
        g.arc(7, 2, 1.5, 0, TAU);
        g.fill();
        if (!b.graftTarget) {
            g.globalAlpha = 0.4;
            g.fillStyle = '#edf4c8';
            g.beginPath();
            g.ellipse(-5, -6, 7, 2, -0.35, 0, TAU);
            g.ellipse(-5, 6, 7, 2, 0.35, 0, TAU);
            g.fill();
        }
    },
});

/* nf172rectangle */
runtime.defineProjectileRenderer('nf172Rectangle', {
    draw: function (b, g) {
        g.rotate(b.rectangleTilt || 0);
        g.shadowBlur = (runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off') ? (2) : 0;
        g.fillStyle = '#4a7e91';
        g.strokeStyle = '#c8f4ff';
        g.lineWidth = 1.4;
        g.fillRect(-9, -4.5, 18, 9);
        g.strokeRect(-9, -4.5, 18, 9);
        g.strokeStyle = '#e9fff8';
        g.lineWidth = 1;
        g.beginPath();
        g.moveTo(-5, 2);
        g.lineTo(2, 2);
        g.lineTo(6, -2);
        g.stroke();
        g.globalAlpha = 0.45;
        g.strokeStyle = '#79d3eb';
        g.strokeRect(-13, -6.5, 23, 13);
    },
});

/* nf172sunspool */
runtime.defineProjectileRenderer('nf172Sunspool', {
    draw: function (b, g) {
        var height = Math.max(
            0,
            Math.sin(Math.min(1, b.age / (b.flightTime || 38)) * Math.PI) * (b.lift || 64),
        );
        g.rotate(-Math.atan2(b.vy, b.vx));
        g.shadowBlur = 0;
        g.globalAlpha = 0.25;
        g.fillStyle = '#0a1119';
        g.beginPath();
        g.ellipse(0, 3, 9, 4, 0, 0, TAU);
        g.fill();
        g.globalAlpha = 1;
        g.translate(0, -height);
        g.rotate(b.age * 0.23);
        g.fillStyle = '#b18652';
        g.fillRect(-7, -5, 14, 10);
        g.strokeStyle = '#ffe5a1';
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(-7, -7);
        g.lineTo(-7, 7);
        g.moveTo(7, -7);
        g.lineTo(7, 7);
        g.stroke();
        g.strokeStyle = '#ffdd8d';
        g.lineWidth = 1.2;
        for (var i = -3; i <= 3; i += 3) {
            g.beginPath();
            g.moveTo(i, -4);
            g.lineTo(i + 2, 4);
            g.stroke();
        }
        g.strokeStyle = '#fff2c2';
        g.beginPath();
        g.moveTo(7, 2);
        g.quadraticCurveTo(17, -8, 24, Math.sin(b.age * 0.18) * 8);
        g.stroke();
    },
});

/* nightfall-held-art */
(nf172HeldArt = {
    mistglassRepeater: function (w, g, s) {
        nf172GunBody(g, '#9de8d2', 47, '#294b50');
        g.fillStyle = '#315e61';
        g.fillRect(22, -11, 25, 7);
        g.strokeStyle = '#bddbc7';
        g.strokeRect(22, -11, 25, 7);
        for (var i = 0; i < 3; i++) {
            g.fillStyle = 'rgba(128,230,206,.45)';
            g.beginPath();
            g.arc(26 + i * 8, -8, 3.2, 0, TAU);
            g.fill();
            g.strokeStyle = '#c9ffec';
            g.lineWidth = 1;
            g.stroke();
        }
        g.fillStyle = '#172e37';
        g.fillRect(47, -5, 7, 10);
        g.strokeStyle = '#96decf';
        g.strokeRect(47, -5, 7, 10);
        g.strokeStyle = '#d7f5cc';
        g.beginPath();
        g.moveTo(17, -8);
        g.lineTo(19, -15);
        g.lineTo(24, -13);
        g.stroke();
    },
    cathedralBreacher: function (w, g, s) {
        nf172GunBody(g, '#aa83c9', 49, '#493c52');
        g.fillStyle = '#262839';
        g.fillRect(25, -10, 27, 7);
        g.fillRect(25, 3, 27, 7);
        g.strokeStyle = '#baabc9';
        g.strokeRect(25, -10, 27, 7);
        g.strokeRect(25, 3, 27, 7);
        arsenalPolygon(
            g,
            [
                [22, -16],
                [29, -9],
                [22, -2],
                [15, -9],
            ],
            '#9462b4',
            '#eed1ff',
        );
        g.strokeStyle = '#d3b580';
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(4, -3);
        g.lineTo(9, 4);
        g.lineTo(4, 7);
        g.stroke();
        g.fillStyle = '#eac58e';
        g.fillRect(34, -11, 3, 22);
        g.fillRect(46, -11, 3, 22);
    },
    fusewright: function (w, g, s) {
        nf172GunBody(g, '#e5a479', 45, '#514234');
        g.fillStyle = '#323338';
        g.fillRect(24, -9, 25, 7);
        g.strokeStyle = '#c7b8a0';
        g.strokeRect(24, -9, 25, 7);
        var beat = ((Math.max(1, w.shots) - 1) % 4) + 1;
        for (var i = 0; i < 3; i++) {
            g.fillStyle = i < beat - 1 ? '#ffda9a' : '#6b5445';
            g.beginPath();
            g.arc(23 + i * 7, 1, 2, 0, TAU);
            g.fill();
        }
        g.strokeStyle = '#f0be88';
        g.lineWidth = 1.5;
        g.beginPath();
        g.moveTo(6, -5);
        g.lineTo(11, -12);
        g.lineTo(27, -12);
        g.stroke();
        g.fillStyle = '#c67f4e';
        g.fillRect(8, 0, 9, 5);
        g.strokeStyle = '#ffe0a6';
        g.strokeRect(8, 0, 9, 5);
    },
    kestrelLauncher: function (w, g, s) {
        nf172GunBody(g, '#8fbdcd', 49, '#334b5a');
        arsenalPolygon(
            g,
            [
                [20, -9],
                [46, -9],
                [55, -4],
                [55, 4],
                [46, 9],
                [20, 9],
            ],
            '#6d91a4',
            '#c8e2ed',
        );
        g.fillStyle = '#183442';
        g.beginPath();
        g.ellipse(54, 0, 4, 7, 0, 0, TAU);
        g.fill();
        g.strokeStyle = '#d6f5ff';
        g.lineWidth = 1.5;
        g.stroke();
        arsenalPolygon(
            g,
            [
                [24, -6],
                [18, -15],
                [34, -7],
            ],
            '#b8deee',
            '#476b7d',
        );
        g.strokeStyle = '#dcf0f2';
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(28, 2);
        g.lineTo(35, -3);
        g.lineTo(42, 2);
        g.stroke();
        g.fillStyle = '#ebdcac';
        g.fillRect(14, -11, 5, 5);
    },
    graftspikeRifle: function (w, g, s) {
        nf172GunBody(g, '#aec479', 49, '#3b4735');
        g.fillStyle = '#e4c286';
        g.fillRect(38, -4, 17, 7);
        g.strokeStyle = '#827152';
        g.strokeRect(38, -4, 17, 7);
        g.fillStyle = '#6d8753';
        g.beginPath();
        g.ellipse(25, -8, 11, 7, 0, 0, TAU);
        g.fill();
        g.strokeStyle = '#e2e9b4';
        g.stroke();
        g.strokeStyle = '#c4d596';
        g.lineWidth = 1.4;
        for (var i = 0; i < 3; i++) {
            g.beginPath();
            g.moveTo(19 + i * 6, -10);
            g.lineTo(17 + i * 6, -17 + (i % 2) * 2);
            g.stroke();
        }
        g.fillStyle = '#fff0ac';
        g.beginPath();
        g.arc(32, -8, 2, 0, TAU);
        g.fill();
        g.strokeStyle = '#e4bd79';
        g.beginPath();
        g.moveTo(4, 5);
        g.lineTo(8, -1);
        g.lineTo(5, -4);
        g.stroke();
    },
    tessellator: function (w, g, s) {
        nf172GunBody(g, '#8dd3ec', 46, '#354a59');
        g.fillStyle = '#5d8fa5';
        g.fillRect(21, -11, 26, 17);
        g.strokeStyle = '#b6e4f8';
        g.lineWidth = 1.5;
        g.strokeRect(21, -11, 26, 17);
        g.fillStyle = '#244759';
        g.fillRect(27, -8, 12, 11);
        g.strokeStyle = '#d0f5ff';
        g.strokeRect(27, -8, 12, 11);
        g.strokeStyle = '#95d9ef';
        g.beginPath();
        g.moveTo(29, 0);
        g.lineTo(36, -5);
        g.stroke();
        g.fillStyle = '#eff9ed';
        g.fillRect(48, -7, 7, 12);
        g.fillStyle = '#28526b';
        g.fillRect(52, -5, 4, 8);
    },
    stormweaveCodex: function (w, g, s) {
        arsenalPolygon(
            g,
            [
                [9, -15],
                [26, -19],
                [26, 13],
                [9, 17],
            ],
            '#244955',
            '#b4e1ed',
        );
        arsenalPolygon(
            g,
            [
                [26, -19],
                [45, -13],
                [45, 18],
                [26, 13],
            ],
            '#21404c',
            '#b4e1ed',
        );
        g.fillStyle = '#eaf3dd';
        g.fillRect(12, -11, 11, 24);
        g.fillRect(29, -10, 13, 23);
        g.strokeStyle = '#6c9eb3';
        g.lineWidth = 1;
        for (var i = 0; i < 4; i++) {
            g.beginPath();
            g.moveTo(13, -7 + i * 5);
            g.lineTo(21, -9 + i * 5);
            g.moveTo(31, -7 + i * 5);
            g.lineTo(39, -4 + i * 5);
            g.stroke();
        }
        g.strokeStyle = '#bfefff';
        g.lineWidth = 1.7;
        g.beginPath();
        g.moveTo(23, -20);
        g.lineTo(31, -27);
        g.lineTo(27, -24);
        g.lineTo(36, -21);
        g.stroke();
        g.fillStyle = '#faffdf';
        g.beginPath();
        g.arc(23, -20, 2, 0, TAU);
        g.arc(36, -21, 2, 0, TAU);
        g.fill();
    },
    sunspool: function (w, g, s) {
        if (s.active && s.released && !s.displayOnly) return;
        g.save();
        g.translate(24, 0);
        g.rotate(-0.3);
        g.fillStyle = '#ab8050';
        g.fillRect(-8, -7, 16, 14);
        g.strokeStyle = '#f8dea0';
        g.lineWidth = 3;
        g.beginPath();
        g.moveTo(-9, -11);
        g.lineTo(-9, 11);
        g.moveTo(9, -11);
        g.lineTo(9, 11);
        g.stroke();
        g.strokeStyle = '#ffe4a7';
        g.lineWidth = 1.5;
        for (var i = -6; i <= 6; i += 4) {
            g.beginPath();
            g.moveTo(i, -6);
            g.lineTo(i + 3, 6);
            g.stroke();
        }
        g.strokeStyle = '#ffdf9c';
        g.beginPath();
        g.moveTo(8, 4);
        g.bezierCurveTo(23, 15, 25, -16, 32, -12);
        g.stroke();
        g.restore();
    },
});

nightfallArms172.weapons.forEach(function (id) {
    var bounds =
        id === 'stormweaveCodex'
            ? [7, -29, 47, 20]
            : id === 'sunspool'
              ? [9, -18, 62, 19]
              : [2, -19, 60, 17];
    runtime.defineHeldWeaponRenderer(id, {
        bounds: {
            minX: bounds[0],
            minY: bounds[1],
            maxX: bounds[2],
            maxY: bounds[3],
        },
        draw: function (w, g, state) {
            g.save();
            g.lineJoin = 'round';
            g.lineCap = 'round';
            g.shadowBlur = (runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off') ? (2) : 0;
            nf172HeldArt[id](w, g, state || {});
            g.restore();
        },
    });
});
});

DKBoot.add(114, "nightfall-7", function () {
runtime.content.nightfallArms172 = nightfallArms172;
});

DKBoot.add(139, "nf172iron-pellet-2", function () {
runtime.defineProjectileRenderer('nf172IronPellet',runtime.content.projectileRenderers.ammo185Lead);
});

/* === src/content/weapons/signature-weapons.js === */
/* Signature weapons: Rrharil, Unfinished Letter, Yesterdays Camera */

/* --- src/content/weapons/rrharil.js --- */
/* content/weapons/rrharil.js — data, mechanics, and static art belong to this content family. */
'use strict';

DKContentData.define("weapons", {
  "rrharil": {
    "blast": 220,
    "category": "MAGIC",
    "color": "#e61b5f",
    "damage": 11,
    "desc": "Hold to bind up to five enemies at 900 range. The rite bites over three times each second and detonates a 76-damage abyss in just 1.5 seconds.",
    "handler": "rrharil",
    "icon": "▣",
    "id": "rrharil",
    "manaPerSecond": 4,
    "name": "RRHAR'IL: THE OPEN EYE",
    "price": 180,
    "rarity": "mythical",
    "rate": 1000,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Hold to bind up to five enemies at 900 range. The rite bites over three times each second and detonates a 76-damage abyss in just 1.5 seconds.",
          "th": "กดค้างเพื่อผูกพันธนาการศัตรูสูงสุด 5 ตัวในระยะ 900 พิธีจะสร้างความเสียหายต่อเนื่องและระเบิดขุมนรก 76 หน่วยภายใน 1.5 วินาที"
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
  }
});



DKBoot.add(13, "rrharil", function () {
WEAPON_SEED["rrharil"] = Object.assign({}, GAME_DATA.weapons["rrharil"], {


});
});

DKBoot.add(37, "rrharil", function () {
Player.prototype.findRrharilTargets = function () {
        var ranked = [],
            fallback = [];
        for (var i = 0; i < enemies.length; i++) {
            var e = enemies[i];
            if (e.dead || e.hidden) continue;
            var dx = e.x - this.x,
                dy = e.y - this.y,
                d = Math.hypot(dx, dy);
            if (d > 900) continue;
            var off = Math.abs(angleDiff(Math.atan2(dy, dx), this.angle));
            if (off <= 1.45) ranked.push({ e: e, score: d + off * 140 });
            else if (d <= 780) fallback.push({ e: e, score: d + off * 210 });
        }
        ranked.sort(function (a, b) {
            return a.score - b.score;
        });
        if (ranked.length < 5 && fallback.length) {
            fallback.sort(function (a, b) {
                return a.score - b.score;
            });
            for (var fi = 0; fi < fallback.length && ranked.length < 5; fi++) ranked.push(fallback[fi]);
        }
        var ids = [];
        for (var r = 0; r < Math.min(5, ranked.length); r++) ids.push(ranked[r].e.id);
        return ids;
    };

Player.prototype.getRrharilTargets = function () {
        var result = [];
        if (!this.rrTargetIds) return result;
        for (var i = 0; i < this.rrTargetIds.length; i++) {
            var id = this.rrTargetIds[i];
            for (var j = 0; j < enemies.length; j++) {
                var e = enemies[j];
                if (e.id === id && !e.dead && !e.hidden && Math.hypot(e.x - this.x, e.y - this.y) <= 950) {
                    result.push(e);
                    break;
                }
            }
        }
        return result;
    };

Player.prototype.updateRrharil = function (holding, step) {
        if (!holding) {
            this.resetRrharil();
            return;
        }
        var targets = this.getRrharilTargets();
        if (!targets.length || intervalElapsed(this, 'rrRetargetClock', step, 6) || targets.length < Math.min(5, enemies.length)) {
            this.rrTargetIds = this.findRrharilTargets();
            targets = this.getRrharilTargets();
        }
        if (!targets.length) {
            this.rrActive = false;
            this.rrTime = Math.max(0, (this.rrTime || 0) - step * 1.5);
            this.rrDamageTick = Math.max(0, (this.rrDamageTick || 0) - step * 1.5);
            if (this.rrTime <= 0) this.resetRrharil();
            return;
        }
        var drain = ((this.weapon.manaPerSecond || 3) * step) / 60;
        if (this.mana + 1e-4 < drain) {
            this.resetRrharil();
            if (gameTimeMs - this.lastManaWarn > 700) {
                this.lastManaWarn = gameTimeMs;
                showToast('NOT ENOUGH MANA', '#3498db');
            }
            return;
        }
        this.spendMana(drain);
        if (!this.rrActive) {
            this.beginAttackAnimation(this.weapon, 1);
            if (runtime.weaponAudio && typeof runtime.weaponAudio.action === 'function')
                runtime.weaponAudio.action('rrharil', 'channelStart', 0.65);
        }
        this.rrActive = true;
        var rateMult = Math.max(1, this.attackRateMultiplier ? this.attackRateMultiplier() : 1);
        var cStep = step * rateMult;
        this.rrTime += cStep;
        this.rrDamageTick += cStep;
        this.attackAnim = Math.max(this.attackAnim, 7);
        if (runtime.weaponAudio && typeof runtime.weaponAudio.onRrharilStep === 'function')
            runtime.weaponAudio.onRrharilStep(this, step);
        if (intervalElapsed(this, 'rrParticleClock', step, 4)) {
            var chosen = targets[Math.floor(rand(0, targets.length))],
                travel = rand(0.15, 0.9),
                tx = this.x + (chosen.x - this.x) * travel,
                ty = this.y + (chosen.y - this.y) * travel;
            addParticles(tx, ty, chance(0.35) ? '#fff' : '#e61b5f', 1, 1.6);
        }
        var self = this;
        var invokeAttack = function (fn) {
            if (runtime.skills && typeof runtime.skills.poweredAttack === 'function')
                return runtime.skills.poweredAttack(self, self.weapon, { power: 1 }, fn);
            return fn();
        };
        while (this.rrDamageTick >= 18) {
            this.rrDamageTick -= 18;
            invokeAttack(function () {
                if (runtime.weaponAudio && typeof runtime.weaponAudio.action === 'function')
                    runtime.weaponAudio.action('rrharil', 'channelPulse', 0.5);
                for (var pulse = 0; pulse < targets.length; pulse++) {
                    var victim = targets[pulse];
                    if (victim.dead) continue;
                    var pulseCrit = chance(self.stats.crit || 0);
                    damageEnemy(
                        victim,
                        self.weapon.damage * weaponLevelScale(self.weapon) * self.damageMultiplier() * (pulseCrit ? GAME_DATA.game.combat.criticalMultiplier : 1),
                        { status: 'curse', direct: true, crit: pulseCrit, sourceId: 'rrharil', silent: false },
                    );
                    var pullA = Math.atan2(self.y - victim.y, self.x - victim.x);
                    victim.x += Math.cos(pullA) * 4.5;
                    victim.y += Math.sin(pullA) * 4.5;
                    addRing(victim.x, victim.y, pulse === 0 ? '#fff' : '#e61b5f', 36 + self.rrTime * 0.22, 2);
                }
            });
        }
        if (this.rrTime >= 90) {
            invokeAttack(function () {
                if (runtime.weaponAudio && typeof runtime.weaponAudio.action === 'function')
                    runtime.weaponAudio.action('rrharil', 'channelFinish', 0.9);
                for (var bloom = 0; bloom < targets.length; bloom++) {
                    var target = targets[bloom];
                    if (!target || target.dead) continue;
                    var bx = target.x,
                        by = target.y,
                        away = Math.atan2(by - self.y, bx - self.x),
                        burstCrit = chance(self.stats.crit || 0);
                    addDarkBloom(bx, by, self.weapon.blast);
                    addRing(bx, by, bloom === 0 ? '#fff' : self.weapon.color, self.weapon.blast, 7);
                    addParticles(bx, by, '#ff4d8d', 8, 3.6);
                    damageEnemy(
                        target,
                        76 * weaponLevelScale(self.weapon) * self.damageMultiplier() * (burstCrit ? GAME_DATA.game.combat.criticalMultiplier : 1),
                        {
                            status: 'curse',
                            direct: true,
                            crit: burstCrit,
                            sourceId: 'rrharil',
                            knockback: 14,
                            angle: away,
                            silent: false,
                        },
                    );
                }
                if (targets[0])
                    explode(
                        targets[0].x,
                        targets[0].y,
                        self.weapon.blast,
                        34 * weaponLevelScale(self.weapon) * self.damageMultiplier(),
                        true,
                        self.weapon.color,
                        'curse',
                        false,
                    );
            });
            showToast("RRHAR'IL OPENS ITS EYE", '#ff354d');
            this.rrTime %= 90;
            this.rrDamageTick = 0;
            this.rrTargetIds = this.findRrharilTargets();
        }
    };

runtime.defineWeaponHandler('rrharil', {
        attack: function (p, w, c) {
            c = c || {};
            var power = c.power || 1;
            var ids = p.findRrharilTargets ? p.findRrharilTargets() : [];
            if (!ids.length) return false;
            p.rrTargetIds = ids;
            var victims = p.getRrharilTargets ? p.getRrharilTargets() : [];
            for (var i = 0; i < victims.length; i++) {
                var e = victims[i];
                if (!e || e.dead) continue;
                var crit = chance(p.stats.crit || 0);
                addBeam(p.x, p.y, e.x, e.y, w.color, 5);
                addRing(e.x, e.y, '#ff4d8d', 52, 3);
                damageEnemy(
                    e,
                    w.damage * 1.65 * power * weaponLevelScale(w) * p.damageMultiplier() * (crit ? GAME_DATA.game.combat.criticalMultiplier : 1),
                    { status: 'curse', direct: true, crit: crit, sourceId: 'rrharil', silent: false },
                );
            }
            return victims.length > 0;
        },
    });
});

/* --- src/content/weapons/unfinished-letter.js --- */
/* content/weapons/unfinished-letter.js — data, mechanics, and static art belong to this content family. */
'use strict';

DKContentData.define("weapons", {
  "unfinishedLetter": {
    "attackDuration": 18,
    "category": "THROWN",
    "color": "#f274a5",
    "damage": 8.5,
    "expansion": "1.8",
    "grip": "unfinishedLetter",
    "handler": "unfinishedLetter18",
    "heldRenderer": "unfinishedLetter",
    "icon": "✉",
    "id": "unfinishedLetter",
    "knockback": 1.7,
    "mana": 4,
    "name": "Unfinished Letter",
    "pose": "unfinishedLetter",
    "price": 116,
    "rarity": "epic",
    "rate": 480,
    "releasePoint": 0.46,
    "speed": 14.5,
    "spread": 0,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Throw one folded letter for {mana} mana. Every fourth throw completes a sentence and deals 8 bonus damage to linked victims and up to two enemies crossing the golden lines. It also works against a single enemy.",
          "th": "ขว้างจดหมายพับหนึ่งฉบับโดยใช้ {mana} มานา ทุกการขว้างครั้งที่สี่จะจบประโยคและสร้างความเสียหายเพิ่ม 8 แก่เป้าหมายที่เชื่อมกัน และศัตรูที่ข้ามเส้นสีทองได้อีกสูงสุดสองตัว ใช้กับศัตรูตัวเดียวได้เช่นกัน",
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
  }
});



DKBoot.add(153, "unfinished-letter", function () {
(function () {
    'use strict';
    var ID = 'unfinishedLetter', TYPE = 'letterEnvelope18';
    var seals = ['#f274a5', '#56d8c9', '#ffca67', '#ba94ff'];
    var INK = '#6b4e68', IVORY = '#fff6dd', GOLD = '#edbe66', MAX_NODES = 4;
    var phraseSerial = 0;

    runtime.defineWeapon(ID, {
        name: 'Unfinished Letter', expansion: '1.8', category: 'THROWN', rarity: 'epic', icon: '✉',
        damage: 8.5, rate: 480, speed: 14.5, spread: 0, mana: 4, knockback: 1.7,
        handler: 'unfinishedLetter18', heldRenderer: ID, grip: ID, pose: ID,
        color: '#f274a5', attackDuration: 18, releasePoint: .46,
        desc: 'Throw four folded letters by hand. Different victims become linked by golden handwriting. The violet fourth seal completes the sentence: 8 bonus damage to marked foes and up to two foes crossing its lines. Works on a single foe; costs 4 mana per throw.'
    });

    function trueOwner(p) { return player && p.inventory === player.inventory ? player : p; }
    function validNode(n) { return n && n.enemy && !n.enemy.dead && enemies.indexOf(n.enemy) >= 0; }
    function position(n) { return validNode(n) ? { x: n.enemy.x, y: n.enemy.y } : { x: n.x, y: n.y }; }
    function closeGroup(g) { if (g) { g.closed = true; g.nodes.length = 0; } }
    function state(p, c) {
        c = c || {}; var owner = trueOwner(p), holder = owner, mode = c.echo ? 'echo' : c.floating ? 'floating' : 'manual';
        if (mode === 'floating') holder = c.slot || (owner.floatingSlots || []).find(function (slot) { return slot && slot.id === ID; }) || owner;
        var key = mode === 'echo' ? 'letter18Echo' : mode === 'floating' ? 'letter18Floating' : 'letter18Manual';
        if (!Object.prototype.hasOwnProperty.call(holder, key)) {
            var s = holder[key] = { owner: owner, holder: holder, mode: mode, shots: 0, groups: [], current: null, releasedAt: -10000 };
            if (!Object.prototype.hasOwnProperty.call(owner, 'letter18States')) owner.letter18States = [];
            owner.letter18States.push(s);
        }
        // A detached slot can later be assigned again without retaining discarded slots forever.
        if (owner.letter18States.indexOf(holder[key]) < 0) owner.letter18States.push(holder[key]);
        return holder[key];
    }
    function prune(s) {
        s.groups = s.groups.filter(function (g) {
            if (gameTimeMs > g.expires || !g.owner || g.owner.hp <= 0 || g.owner.downed) { closeGroup(g); return false; }
            g.nodes = g.nodes.filter(validNode); return !g.closed;
        });
        if (s.current && s.groups.indexOf(s.current) < 0) s.current = null;
    }
    function makeGroup(s) {
        var g = { serial: ++phraseSerial, owner: s.owner, nodes: [], closed: false, emitted: 0, expires: gameTimeMs + 4500, touched: gameTimeMs };
        s.groups.push(g);
        while (s.groups.length > 3) closeGroup(s.groups.shift());
        s.current = g;
        pushEffect({ type: 'letterScript18', group: g, x: s.owner.x, y: s.owner.y, life: 1, radius: 620 });
        return g;
    }
    function distanceToLine(x, y, ax, ay, bx, by) {
        var dx = bx - ax, dy = by - ay, q = dx * dx + dy * dy;
        var t = q ? clamp(((x - ax) * dx + (y - ay) * dy) / q, 0, 1) : 0;
        return Math.hypot(x - ax - t * dx, y - ay - t * dy);
    }
    function finish(g, b, impact) {
        if (!g || g.closed || !g.owner || g.owner.hp <= 0 || g.owner.downed) return;
        var nodes = g.nodes.filter(validNode), points = nodes.map(position), victims = nodes.map(function (n) { return n.enemy; });
        // A killing final letter still leaves a flourish; no ghost target receives further damage.
        if (!points.length) points.push({ x: impact.x, y: impact.y });
        var seen = Object.create(null); victims.forEach(function (e) { seen[e.id] = true; });
        var extras = [];
        if (points.length > 1) enemies.forEach(function (e) {
            if (e.dead || e.hidden || seen[e.id]) return;
            for (var n = 1; n < points.length; n++) {
                var a = points[n - 1], z = points[n];
                // Handwriting connects local encounters, never opposite sides of the arena.
                if (Math.hypot(z.x - a.x, z.y - a.y) <= 520 && distanceToLine(e.x, e.y, a.x, a.y, z.x, z.y) <= e.radius + 12) {
                    extras.push({ e: e, d: Math.hypot(e.x - impact.x, e.y - impact.y) }); break;
                }
            }
        });
        extras.sort(function (a, b) { return a.d - b.d || a.e.id - b.e.id; });
        extras.slice(0, 2).forEach(function (x) { victims.push(x.e); });
        // Damage is resolved once here, independent of particles, glow, visibility or effect lifetime.
        g.closed = true;
        victims.forEach(function (e) {
            if (e.dead) return;
            damageEnemy(e, b.letterPulse18, { sourceId: ID, direct: false, crit: b.crit, silent: false, knockback: 1.3,
                angle: Math.atan2(e.y - b.startY, e.x - b.startX), hitX: e.x, hitY: e.y });
            pushEffect({ type: 'letterSeal18', x: e.x, y: e.y, color: seals[3], final: true, life: 1, radius: 90 });
        });
        pushEffect({ type: 'letterSentence18', x: impact.x, y: impact.y, points: points, color: seals[3], life: 1, radius: 620 });
        if (runtime.weaponAudio) runtime.weaponAudio.action(ID, 'catch', .72);
        b.letterFinished18 = true; g.lastVictims = victims.map(function (e) { return e.id; });
    }
    runtime.defineWeaponHandler('unfinishedLetter18', { attack: function (p, w, c) {
        c = c || {}; var s = state(p, c); prune(s);
        var g = s.current;
        if (!g || g.closed || g.emitted >= 4) g = makeGroup(s);
        var index = g.emitted++, a = c.angle == null ? p.angle : c.angle;
        var b = arsenalShot(p, w, c, { x: p.x + Math.cos(a) * 29 + Math.sin(a) * 2,
            y: p.y + Math.sin(a) * 29 - Math.cos(a) * 2, type: TYPE, radius: 5.5, life: 55,
            color: seals[index], thrown: true, letterGroup18: g, letterIndex18: index, letterOwner18: s.owner,
            letterTrailMs18: 0, letterAngle18: a, knockback: w.knockback || 1.7 });
        b.throwFirstX185 = p.x; b.throwFirstY185 = p.y;
        // Derived from this exact projectile, so level, echo power, resonance and one critical roll agree.
        b.letterPulse18 = b.damage * (8 / WEAPON_DEFS[ID].damage);
        s.shots++; s.releasedAt = gameTimeMs; g.expires = gameTimeMs + 4500;
        pushEffect({ type: 'letterRelease18', x: b.x, y: b.y, angle: a, color: b.color, life: 1, radius: 62 });
        return true;
    }, shake: .7 });
    runtime.defineProjectileModel(TYPE, {
        beforeUpdate: function (b, step) {
            b.letterTrailMs18 += step * 1000 / 60;
            if (b.letterTrailMs18 >= 55) {
                b.letterTrailMs18 %= 55;
                if (runtimeSettings.graphicsParticles !== 'off') pushEffect({ type: 'letterGlyph18', x: b.x, y: b.y,
                    angle: Math.atan2(b.vy, b.vx), color: b.color, index: b.letterIndex18, life: 1, radius: 30 });
            }
        },
        onHit: function (b, e) {
            var g = b.letterGroup18;
            pushEffect({ type: 'letterSeal18', x: e.x, y: e.y, color: b.color, final: false, life: 1, radius: 54 });
            if (!g || g.closed || !g.owner || g.owner.hp <= 0 || g.owner.downed || gameTimeMs > g.expires) return;
            g.nodes = g.nodes.filter(validNode);
            if (!e.dead && !g.nodes.some(function (n) { return n.enemy === e; }) && g.nodes.length < MAX_NODES) {
                g.nodes.push({ enemy: e, x: e.x, y: e.y, color: b.color });
            }
            g.touched = gameTimeMs;
            if (b.letterIndex18 === 3) finish(g, b, e);
        },
        onExpire: function (b) {
            if (!b.letterFinished18 && runtimeSettings.graphicsParticles !== 'off') pushEffect({ type: 'letterGlyph18', x: b.x, y: b.y,
                angle: Math.atan2(b.vy, b.vx), color: b.color, index: b.letterIndex18, life: 1, radius: 30 });
        }
    });

    function line(g, ax, ay, bx, by, color, width) { g.strokeStyle = color; g.lineWidth = width || 1; g.beginPath(); g.moveTo(ax, ay); g.lineTo(bx, by); g.stroke(); }
    function star(g, x, y, r, color) {
        g.fillStyle = color; g.beginPath(); g.moveTo(x, y - r); g.lineTo(x + r * .25, y - r * .22);
        g.lineTo(x + r, y); g.lineTo(x + r * .25, y + r * .22); g.lineTo(x, y + r);
        g.lineTo(x - r * .25, y + r * .22); g.lineTo(x - r, y); g.lineTo(x - r * .25, y - r * .22); g.closePath(); g.fill();
    }
    function glyph(g, x, y, size, which, color) {
        g.save(); g.translate(x, y); g.scale(size, size); g.strokeStyle = color; g.lineWidth = 1.15 / size; g.lineCap = 'round';
        g.beginPath(); g.moveTo(-5, 2); g.bezierCurveTo(-1, -6, 4, -5, 1, 1); g.bezierCurveTo(-2, 7, 6, 5, 8, -1);
        g.moveTo(-7, 4); g.quadraticCurveTo(-1, 1, 5, 3); if (which % 2) { g.moveTo(0, -4); g.lineTo(4, -7); }
        g.stroke(); g.restore();
    }
    function envelope(g, x, y, angle, color, scale) {
        g.save(); g.translate(x, y); g.rotate(angle); g.scale(scale || 1, scale || 1);
        g.fillStyle = '#e4bc7d'; g.strokeStyle = '#59474c'; g.lineWidth = 1.2;
        g.fillRect(-8, -5.8, 16, 11.6); g.strokeRect(-8, -5.8, 16, 11.6);
        g.fillStyle = IVORY; g.fillRect(-7, -5, 14, 9.5);
        line(g, -7, 4, 0, -.8, '#cfad78', .8); line(g, 7, 4, 0, -.8, '#cfad78', .8);
        g.fillStyle = '#fffbe9'; g.beginPath(); g.moveTo(-7, -5); g.lineTo(7, -5); g.lineTo(0, 1); g.closePath(); g.fill();
        line(g, -7, -5, 0, 1, GOLD, .7); line(g, 7, -5, 0, 1, GOLD, .7);
        g.fillStyle = color; g.strokeStyle = '#87536e'; g.lineWidth = .7; g.beginPath(); g.arc(0, .5, 2.35, 0, TAU); g.fill(); g.stroke();
        star(g, 0, .4, 1.6, IVORY); g.restore();
    }
    function pose(s) {
        if (!s.active) return { x: 25, y: -1, a: -.12, released: false };
        var t = s.progress, prep = clamp(t / .46, 0, 1), follow = clamp((t - .46) / .54, 0, 1);
        if (t >= .46) return { x: 31 - follow * 7, y: -2 + Math.sin(follow * Math.PI) * 3, a: 0, released: true };
        var wind = Math.sin(prep * Math.PI);
        return { x: 25 - wind * 14 + Math.pow(prep, 5) * 4, y: -1 - wind * 10, a: -.12 - wind * .75, released: false };
    }
    runtime.defineHandPose(ID, { duration: 18, trails: false, apply: function () {} });
    runtime.defineWeaponGrip(ID, { radius: 3.7, hands: [
        { x: 13, y: 10, angle: -.2, layer: 'front' },
        { layer: 'front', position: function (s) { var q = pose(s); return { x: q.x, y: q.y + 4.2, angle: q.a, open: q.released }; } }
    ] });
    runtime.defineHeldWeaponRenderer(ID, { bounds: { minX: 4, minY: -16, maxX: 39, maxY: 20 }, draw: function (w, g, s) {
        var q = pose(s), owner = s.player && trueOwner(s.player), st = owner && owner.letter18Manual;
        if (s.floating && owner) {
            var floatingSlot = (owner.floatingSlots || []).find(function (slot) { return slot && slot.id === ID; });
            st = floatingSlot && floatingSlot.letter18Floating;
        }
        var next = st ? st.shots % 4 : 0;
        envelope(g, 12, 8, -.22, seals[(next + 1) % 4], .8);
        envelope(g, 14.5, 7, -.08, seals[(next + 2) % 4], .8);
        if (!q.released) envelope(g, q.x, q.y, q.a, seals[next], 1);
        if (s.active && s.progress < .46 && runtimeSettings.graphicsParticles !== 'off') {
            g.save(); g.globalAlpha = Math.sin(s.progress / .46 * Math.PI) * .8;
            glyph(g, q.x + 4, q.y - 10, .65, next, GOLD); star(g, q.x - 6, q.y - 9, 2, IVORY); g.restore();
        }
    } });
    runtime.defineProjectileRenderer(TYPE, { draw: function (b, g) {
        // Bullet.draw already positions and rotates the context into projectile space.
        g.save();
        g.shadowBlur = (runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off') ? 4 : 0; g.shadowColor = b.color;
        if (runtimeSettings.graphicsParticles !== 'off') {
            g.globalAlpha = .45; g.fillStyle = b.color; g.beginPath(); g.moveTo(-5, -2); g.quadraticCurveTo(-17, -5, -30, 0);
            g.quadraticCurveTo(-17, 5, -5, 2); g.closePath(); g.fill();
            g.globalAlpha = .8; line(g, -9, 0, -29, 0, IVORY, .9); star(g, -17, Math.sin(b.age * .16) * 3, 2.5, GOLD);
        }
        g.globalAlpha = 1; envelope(g, 0, Math.sin(b.age * .12) * 1.6, Math.sin(b.age * .09) * .12, b.color, .86); g.restore();
    } });

    runtime.defineEffectModel('letterRelease18', { update: function (e, step) { e.life -= step * 1000 / 60 / 320; }, draw: function (e, g) {
        if (runtimeSettings.graphicsParticles === 'off') return;
        var t = 1 - e.life; g.save(); g.translate(e.x, e.y); g.rotate(e.angle); g.globalAlpha = e.life * .75;
        g.strokeStyle = GOLD; g.lineWidth = 1.2; g.beginPath(); g.ellipse(3 + t * 5, 0, 8 + t * 12, 15 * Math.sin(t * Math.PI), 0, -1.6, 1.6); g.stroke();
        glyph(g, -4 - t * 13, -11 - t * 5, .8, 0, IVORY); star(g, t * 20, -10, 3 * e.life, e.color); g.restore();
    } });
    runtime.defineEffectModel('letterGlyph18', { update: function (e, step) { e.life -= step * 1000 / 60 / 390; }, draw: function (e, g) {
        if (runtimeSettings.graphicsParticles === 'off') return;
        var t = 1 - e.life; g.save(); g.translate(e.x, e.y - t * 8); g.rotate(e.angle); g.globalAlpha = e.life * .6;
        glyph(g, -t * 6, 0, .65 + t * .15, e.index || 0, GOLD); star(g, -6, -5, 2 * e.life, e.color); g.restore();
    } });
    runtime.defineEffectModel('letterScript18', {
        update: function (e) {
            var gr = e.group;
            if (!gr || gr.closed || !gr.owner || gr.owner.hp <= 0 || gr.owner.downed || gameTimeMs > gr.expires) { e.life = 0; return; }
            gr.nodes = gr.nodes.filter(validNode); e.life = Math.min(1, (gr.expires - gameTimeMs) / 700);
            if (gr.nodes.length) { e.x = gr.nodes[0].enemy.x; e.y = gr.nodes[0].enemy.y; }
        }, draw: function (e, g) {
            var ns = e.group.nodes; if (!ns.length) return;
            g.save(); g.globalAlpha = e.life * .74; g.shadowBlur = (runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off') ? 4 : 0; g.shadowColor = GOLD;
            ns.forEach(function (n, i) {
                var p = position(n), r = n.enemy.radius + 7;
                g.strokeStyle = n.color; g.lineWidth = 1.2; g.beginPath(); g.arc(p.x, p.y, r, -.9, 1.7); g.stroke();
                star(g, p.x, p.y - r - 2, 3.5, GOLD);
                if (!i) return;
                var a = position(ns[i - 1]), dx = p.x - a.x, dy = p.y - a.y, len = Math.hypot(dx, dy);
                if (len > 520) return;
                g.strokeStyle = GOLD; g.lineWidth = .9; g.beginPath(); g.moveTo(a.x, a.y);
                g.quadraticCurveTo((a.x + p.x) / 2 - dy * .08, (a.y + p.y) / 2 + dx * .08, p.x, p.y); g.stroke();
                if (runtimeSettings.graphicsParticles !== 'off') {
                    var count = Math.min(runtimeSettings.graphicsParticles === 'reduced' ? 3 : 7, Math.floor(len / 31));
                    g.save(); g.translate(a.x, a.y); g.rotate(Math.atan2(dy, dx));
                    for (var k = 1; k <= count; k++) glyph(g, len * k / (count + 1), -3 - Math.sin(k * 1.3) * 2, .55, k, IVORY);
                    g.restore();
                }
            }); g.restore();
        }
    });
    runtime.defineEffectModel('letterSeal18', { update: function (e, step) { e.life -= step * 1000 / 60 / (e.final ? 560 : 330); }, draw: function (e, g) {
        var t = 1 - e.life, r = (e.final ? 13 : 7) + t * (e.final ? 38 : 21);
        g.save(); g.translate(e.x, e.y); g.globalAlpha = e.life; g.shadowBlur = (runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off') ? 5 : 0; g.shadowColor = GOLD;
        g.strokeStyle = GOLD; g.lineWidth = e.final ? 1.8 : 1; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke();
        g.strokeStyle = e.color; g.lineWidth = .8; g.beginPath(); g.arc(0, 0, r * .72, .3 + t, 5.7 + t); g.stroke();
        star(g, 0, 0, Math.max(0, (e.final ? 14 : 9) * (1 - t * 2)), IVORY);
        if (runtimeSettings.graphicsParticles !== 'off') {
            var n = runtimeSettings.graphicsParticles === 'reduced' ? 4 : e.final ? 12 : 6;
            for (var i = 0; i < n; i++) { var a = i * TAU / n + .3, x = Math.cos(a) * r, y = Math.sin(a) * r;
                g.save(); g.translate(x, y); g.rotate(a + t); g.fillStyle = i % 2 ? e.color : IVORY;
                g.fillRect(-3 * e.life, -1.5 * e.life, 6 * e.life, 3 * e.life); g.restore();
                if (e.final && i % 2 === 0) line(g, x * .65, y * .65, x * 1.32, y * 1.32, GOLD, .8);
            }
        } g.restore();
    } });
    runtime.defineEffectModel('letterSentence18', { update: function (e, step) { e.life -= step * 1000 / 60 / 680; }, draw: function (e, g) {
        if (!e.points || !e.points.length) return;
        var t = 1 - e.life, pts = e.points; g.save(); g.globalAlpha = e.life * .8;
        g.shadowBlur = (runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off') ? 6 : 0; g.shadowColor = GOLD;
        for (var i = 0; i < pts.length; i++) {
            var p = pts[i];
            g.save(); g.translate(p.x, p.y); g.rotate(.25 + t * .32);
            var r = 15 + t * 18; g.strokeStyle = GOLD; g.lineWidth = 1.2; g.strokeRect(-r, -r, r * 2, r * 2);
            g.rotate(Math.PI / 4); g.strokeStyle = IVORY; g.lineWidth = .7; g.strokeRect(-r * .7, -r * .7, r * 1.4, r * 1.4);
            if (runtimeSettings.graphicsParticles !== 'off') for (var j = 0; j < 4; j++) {
                var a = j * TAU / 4; star(g, Math.cos(a) * (r + 9), Math.sin(a) * (r + 9), 4 * e.life, seals[j]);
            } g.restore();
            if (i && Math.hypot(p.x - pts[i - 1].x, p.y - pts[i - 1].y) <= 520) {
                var q = pts[i - 1]; line(g, q.x, q.y, p.x, p.y, IVORY, 1 + 3 * e.life);
                if (runtimeSettings.graphicsParticles !== 'off') {
                    g.save(); g.translate((q.x + p.x) / 2, (q.y + p.y) / 2); g.rotate(Math.atan2(p.y - q.y, p.x - q.x));
                    glyph(g, -7, -9 - t * 12, 1 + .3 * t, i, GOLD); g.restore();
                }
            }
        } g.restore();
    } });

    function advancePlayer(p) {
        var list = p && p.letter18States;
        if (list) p.letter18States = list.filter(function (s) {
            var detached = s.mode === 'floating' ? (p.floatingSlots || []).indexOf(s.holder) < 0 || s.holder.id !== ID : p.weapon.id !== ID;
            if (detached) { s.groups.forEach(closeGroup); s.groups = []; s.current = null; }
            else prune(s);
            return s.mode !== 'floating' || !detached;
        });
    }
    runtime.unfinishedLetter18 = {
        id: ID, seals: seals.slice(), pose: pose, advancePlayer: advancePlayer,
        state: function (context) { return player ? state(player, context || {}) : null; },
        snapshot: function () { return player ? (player.letter18States || []).map(function (s) { return { mode: s.mode, shots: s.shots,
            groups: s.groups.map(function (g) { return { serial: g.serial, emitted: g.emitted, closed: g.closed, targets: g.nodes.filter(validNode).map(function (n) { return n.enemy.id; }), expires: g.expires }; }) }; }) : []; },
        clear: function () { if (player) (player.letter18States || []).forEach(function (s) { s.groups.forEach(closeGroup); s.groups = []; s.current = null; }); }
    };
})();
});

/* --- src/content/weapons/yesterdays-camera.js --- */
/* content/weapons/yesterdays-camera.js — data, mechanics, and static art belong to this content family. */
'use strict';

DKContentData.define("weapons", {
  "yesterdaysCamera": {
    "attackDuration": 22,
    "category": "MAGIC",
    "color": "#edc67b",
    "damage": 42,
    "desc": "8 mana photographs up to 10 visible enemies. All take the same damage: 30 base, reduced 20% and rounded down for each extra target (30/24/19/15/12/9/7/5/4/3). Hits slow movement 75%, fading over 1s. Cover blocks the initial photograph.",
    "expansion": "1.8",
    "grip": "yesterdayCamera18",
    "handler": "yesterdayCamera18",
    "heldRenderer": "yesterdayCamera18",
    "icon": "▣",
    "id": "yesterdaysCamera",
    "mana": 7,
    "name": "YESTERDAY'S CAMERA",
    "pose": "yesterdayCamera18",
    "price": 122,
    "rarity": "legendary",
    "rate": 880,
    "speed": 0,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Photograph up to 10 visible enemies. Each takes the same damage: start at {damage}, then multiply by 0.8 and round down once for each additional target. Cover blocks the photograph.",
          "th": "ถ่ายภาพศัตรูที่มองเห็นได้สูงสุด 10 ตัว ทุกตัวได้รับความเสียหายเท่ากัน เริ่มที่ {damage} แล้วคูณ 0.8 และปัดลงหนึ่งครั้งต่อเป้าหมายที่เพิ่มมา สิ่งกีดขวางบังการถ่ายภาพได้",
          "fields": {
            "damage": {
              "path": "damage",
              "format": "number",
              "tone": "damage"
            }
          }
        },
        {
          "en": "Photographed enemies initially move 75% slower; the slow fades over 1 second.",
          "th": "ศัตรูในภาพเคลื่อนที่ช้าลง 75% ในช่วงแรก แล้วผลค่อย ๆ หมดภายใน 1 วินาที"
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

function cameraSlowFactor18(enemy) {
    if(enemy.cameraSlowStart18==null)return 1;
    return .25+.75*clamp((gameTimeMs-enemy.cameraSlowStart18)/1000,0,1);
}

DKBoot.add(152, "yesterdays-camera", function () {
(function () {
    'use strict';
    var ID='yesterdaysCamera', KIND='yesterdayExposure18', SHUTTER_MS=120, DEVELOP_MS=420, END_MS=1080;
    var PALETTE=['#69d8cf','#ef9eba','#a5baff','#e9bd67','#b8df95','#d8a5ef','#81ccec','#f6b790','#b9a2ef','#f2d68c'];
    function targetDamage(base,count){var floor=Math.round(base*0.45);for(var n=1;n<count;n++)base=Math.max(floor,Math.floor(base*.88));return base;}
    function stroke(g,x,y,x2,y2,color,width){g.strokeStyle=color;g.lineWidth=width||1;g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke();}
    function diamond(g,x,y,r,color){g.fillStyle=color;g.beginPath();g.moveTo(x-r,y);g.lineTo(x,y-r);g.lineTo(x+r,y);g.lineTo(x,y+r);g.closePath();g.fill();}
    function star(g,x,y,r,color){g.save();g.translate(x,y);g.fillStyle=color;g.beginPath();for(var i=0;i<8;i++){var a=i*Math.PI/4,l=i%2?r*.23:r;if(i)g.lineTo(Math.cos(a)*l,Math.sin(a)*l);else g.moveTo(Math.cos(a)*l,Math.sin(a)*l);}g.closePath();g.fill();g.restore();}
    function inkGlyph(g,x,y,s,a,color){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);g.strokeStyle=color;g.lineWidth=1.15;g.beginPath();g.moveTo(-4,6);g.bezierCurveTo(6,-9,6,-13,1,-7);g.bezierCurveTo(-7,1,7,1,8,-4);g.moveTo(-3,2);g.quadraticCurveTo(1,-1,7,2);g.moveTo(-4,8);g.quadraticCurveTo(4,4,9,6);g.stroke();g.restore();}
    function roundRect(g,x,y,w,h,r,color,border){g.fillStyle=color;g.strokeStyle=border||'#645450';g.lineWidth=1.1;g.beginPath();g.roundRect(x,y,w,h,r);g.fill();g.stroke();}
    function cameraField(){return hazards.filter(function(f){return !f.dead&&f.kind===KIND;});}
    function enemyFor(id){for(var i=0;i<enemies.length;i++)if(enemies[i].id===id&&!enemies[i].dead)return enemies[i];return null;}
    function clearView(x,y,e){
        // A camera sees around bodies, but cannot photograph through solid cover.
        for(var i=0;i<obstacles.length;i++){var o=obstacles[i];if(o.dead)continue;var t=sisuSegmentHit(x,y,e.x,e.y,o.x,o.y,o.radius||0);if(t<.995)return false;}
        for(var j=0;j<biomeProps.length;j++){var prop=biomeProps[j];if(prop.dead||prop.decorative||prop.blocking===false)continue;var u=sisuSegmentHit(x,y,e.x,e.y,prop.x,prop.y,prop.radius||0);if(u<.995)return false;}
        return true;
    }
    function selectTargets(f){
        return enemies.filter(function(e){
            if(e.dead||e.hidden)return false;
            var dx=e.x-f.x,dy=e.y-f.y,d=Math.hypot(dx,dy),r=e.radius||14;
            return d<=f.reach18+r&&(d<=r+12||Math.abs(angleDiff(Math.atan2(dy,dx),f.angle18))<=f.halfArc18+Math.asin(Math.min(1,r/Math.max(r,d))))&&clearView(f.x,f.y,e);
        }).sort(function(a,b){return Math.hypot(a.x-f.x,a.y-f.y)-Math.hypot(b.x-f.x,b.y-f.y)||a.id-b.id;}).slice(0,10);
    }
    function capture(f){
        if(f.captured18)return;f.captured18=true;
        var targets=selectTargets(f);f.photos18=targets.map(function(e,i){return{id:e.id,x:e.x,y:e.y,r:e.radius||14,color:PALETTE[i%PALETTE.length],tilt:(i%2?1:-1)*(.06+i*.018)};});
        f.targetCount18=targets.length;
        f.damage18=targetDamage(f.baseDamage18,targets.length)*f.damageScale18;
        if(isWorldVisible(f.x,f.y,f.reach18)&&runtime.weaponAudio)runtime.weaponAudio.action(ID,'hammer',f.weight18*.55);
    }
    function develop(f){
        if(f.developed18)return;f.developed18=true;
        for(var i=0;i<f.photos18.length;i++){
            var photo=f.photos18[i],e=enemyFor(photo.id);
            if(!e||e.hidden)continue;
            photo.x=e.x;photo.y=e.y;photo.released18=true;
            damageEnemy(e,f.damage18,{direct:true,crit:f.crit18,sourceId:ID,knockback:1.2,angle:Math.atan2(e.y-f.y,e.x-f.x)});
            if(!e.dead)e.cameraSlowStart18=gameTimeMs;
            pushEffect({type:'yesterdayPrint18',x:photo.x,y:photo.y,color:photo.color,angle:photo.tilt,radius:photo.r+21,life:1});
        }
        if(f.photos18.length&&runtime.weaponAudio&&isWorldVisible(f.x,f.y,f.reach18))runtime.weaponAudio.action(ID,'bellEcho',f.weight18*.42);
    }
    runtime.defineWeapon(ID,{name:"YESTERDAY'S CAMERA",icon:'▣',expansion:'1.8',category:'MAGIC',rarity:'legendary',damage:42,rate:880,mana:7,
        speed:0,color:'#edc67b',price:122,handler:'yesterdayCamera18',heldRenderer:'yesterdayCamera18',grip:'yesterdayCamera18',pose:'yesterdayCamera18',attackDuration:22,
        desc:'8 mana photographs up to 10 visible enemies. All take the same damage: 30 base, reduced 20% and rounded down for each extra target (30/24/19/15/12/9/7/5/4/3). Hits slow movement 75%, fading over 1s. Cover blocks the initial photograph.'});
    runtime.defineWeaponHandler('yesterdayCamera18',{attack:function(p,w,c){
        c=c||{};var a=c.angle==null?p.angle:c.angle,power=c.power==null?1:c.power;
        // At most ten records per field; all expire after 1.08 seconds.
        var live=cameraField();if(live.length>=24){var oldest=live.find(function(f){return f.developed18;});if(oldest)oldest.dead=true;else return false;}
        var crit=chance(p.stats.crit||0),scale=weaponLevelScale(w)*p.damageMultiplier()*power*(crit?GAME_DATA.game.combat.criticalMultiplier:1);
        var f=spawnField(p.x,p.y,680,KIND,END_MS*60/1000,{angle18:a,reach18:480,halfArc18:.78,captured18:false,developed18:false,photos18:[],
            baseDamage18:w.damage,damageScale18:scale,targetCount18:0,damage18:w.damage*scale,crit18:crit,weight18:c.echo?.48:c.floating?.6:1});
        return !!f;
    }});
    runtime.defineFieldModel(KIND,{update:function(f){
        var age=f.timer*1000/60;
        if(age+1e-6>=SHUTTER_MS)capture(f);
        if(age+1e-6>=DEVELOP_MS)develop(f);
        if(!f.developed18)for(var i=0;i<f.photos18.length;i++){var e=enemyFor(f.photos18[i].id);if(e){f.photos18[i].x=e.x;f.photos18[i].y=e.y;}}
    },draw:function(f,g){
        var age=f.timer*1000/60,quality=runtimeSettings.graphicsParticles,full=quality!=='off';
        g.save();g.lineCap='round';g.lineJoin='round';g.shadowBlur=0;
        if(age<SHUTTER_MS+130){
            var fade=age<SHUTTER_MS?.25+.5*age/SHUTTER_MS:Math.max(0,1-(age-SHUTTER_MS)/130);
            g.save();g.translate(f.x,f.y);g.rotate(f.angle18);g.globalAlpha=fade*.5;
            if(full){var grad=g.createLinearGradient(20,0,f.reach18,0);grad.addColorStop(0,'rgba(255,239,190,.15)');grad.addColorStop(1,'rgba(255,239,190,0)');g.fillStyle=grad;g.beginPath();g.moveTo(22,0);g.arc(0,0,f.reach18,-f.halfArc18,f.halfArc18);g.closePath();g.fill();}
            g.strokeStyle='#f0cd81';g.lineWidth=1.15;g.beginPath();g.arc(0,0,f.reach18,-f.halfArc18,f.halfArc18);g.stroke();
            for(var k=-1;k<=1;k+=2){var ex=Math.cos(f.halfArc18*k)*f.reach18,ey=Math.sin(f.halfArc18*k)*f.reach18;stroke(g,35,0,ex,ey,'#fff0c7',.9);}
            if(full){g.globalAlpha=fade*.85;for(var n=0;n<3;n++){g.strokeStyle=n%2?'#f5dfad':'#fffaf0';g.lineWidth=n===1?2:1;g.beginPath();g.arc(25,0,16+n*7+age*.026,-.7,.7);g.stroke();}}
            if(age>=SHUTTER_MS){var blink=1-(age-SHUTTER_MS)/130;star(g,31,0,9*Math.max(0,blink),'#fff9dc');}
            g.restore();
        }
        // Fine developing filaments lead from the shutter to each locked print.
        // Their moving glints are purely visual; no additional hits are emitted.
        if(full&&f.captured18&&age<DEVELOP_MS){
            var progress=clamp((age-SHUTTER_MS)/(DEVELOP_MS-SHUTTER_MS),0,1);
            for(var filament=0;filament<f.photos18.length;filament++){
                var lock=f.photos18[filament],cx=(f.x+lock.x)/2,cy=(f.y+lock.y)/2-24-(filament%3)*9;
                g.globalAlpha=.2*Math.sin(progress*Math.PI);g.strokeStyle=lock.color;g.lineWidth=.85;
                g.beginPath();g.moveTo(f.x,f.y);g.quadraticCurveTo(cx,cy,lock.x,lock.y);g.stroke();
                var u=progress,inv=1-u;
                g.globalAlpha=.75*Math.sin(progress*Math.PI);
                star(g,inv*inv*f.x+2*inv*u*cx+u*u*lock.x,inv*inv*f.y+2*inv*u*cy+u*u*lock.y,2.3,'#fff5d8');
            }
            g.save();g.translate(f.x,f.y);g.rotate(progress*.7);g.globalAlpha=.45*Math.sin(progress*Math.PI);
            g.strokeStyle='#f7d98e';g.lineWidth=1;g.strokeRect(-18,-18,36,36);
            g.rotate(Math.PI/4);g.strokeRect(-12,-12,24,24);g.restore();
        }
        for(var i=0;i<f.photos18.length;i++){
            var photo=f.photos18[i],e=enemyFor(photo.id),developed=age>=DEVELOP_MS;
            if(!e&&!photo.released18)continue;
            var x=photo.x,y=photo.y,r=photo.r,fadeOut=developed?Math.max(0,1-(age-DEVELOP_MS)/370):1;
            if(fadeOut<=0)continue;
            var open=clamp((age-SHUTTER_MS)/110,0,1),s=1.17-open*.17;
            g.save();g.translate(x,y);g.scale(s,s);g.globalAlpha=fadeOut;
            // Four ivory corners lock to the actual victim. These readable marks remain with particles disabled.
            var w=r+8,h=r+11,corner=7;
            for(var side=-1;side<=1;side+=2)for(var row=-1;row<=1;row+=2){
                stroke(g,side*w,row*(h-corner),side*w,row*h,'#fffaeb',1.5);stroke(g,side*w,row*h,side*(w-corner),row*h,'#fffaeb',1.5);
                diamond(g,side*(w+3),row*(h+3),1.6,photo.color);
            }
            if(full){
                g.save();g.rotate(-.2+open*.2);g.globalAlpha=fadeOut*.32;
                g.strokeStyle=photo.color;g.lineWidth=.8;g.strokeRect(-w-4,-h-4,(w+4)*2,(h+4)*2);
                g.restore();
                g.save();g.translate(r+15,-r-16-Math.sin(open*Math.PI)*5);g.rotate(photo.tilt);
                var cardScale=.65+.35*open;g.scale(cardScale,cardScale);roundRect(g,-10,-14,20,27,1.5,'#fff5df','#c7a66b');
                g.fillStyle=photo.color;g.globalAlpha=fadeOut*.35;g.fillRect(-7,-11,14,17);g.globalAlpha=fadeOut;
                // A coloured paper silhouette makes a photograph recognisable at normal gameplay scale.
                g.fillStyle=photo.color;g.beginPath();g.arc(0,-6,3.1,0,TAU);g.fill();g.beginPath();g.moveTo(-2,-3);g.lineTo(2,-3);g.lineTo(5,4);g.lineTo(-5,4);g.closePath();g.fill();
                stroke(g,-5,9,5,9,'#d5b77d',.8);g.restore();
                g.save();g.rotate(photo.tilt*.5);g.globalAlpha=fadeOut*.7;g.strokeStyle='#e5bd6d';g.lineWidth=.8;g.beginPath();g.arc(0,0,r+15,.1+i,.7+i);g.stroke();g.restore();
                if(quality!=='reduced')for(var q=0;q<3;q++){var orbit=age*.0014+q*TAU/3+i*.4;star(g,Math.cos(orbit)*(r+20),Math.sin(orbit)*(r+20),1.4,photo.color);}
            }
            g.restore();
        }
        g.restore();
    }});
    runtime.defineEffectModel('yesterdayPrint18',{update:function(e,step){e.life-=step*1000/60/440;},draw:function(e,g){
        var t=1-clamp(e.life,0,1),q=runtimeSettings.graphicsParticles;
        g.save();g.translate(e.x,e.y);g.globalAlpha=Math.pow(1-t,1.5);g.shadowBlur=(runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off')?4:0;g.shadowColor='#ffe7a3';
        star(g,0,0,(7+15*Math.sin(t*Math.PI))*(1-t),'#fff9db');
        g.shadowBlur=0;g.strokeStyle='#f5d287';g.lineWidth=1.2;g.beginPath();g.arc(0,0,e.radius*(.65+t*.75),0,TAU);g.stroke();
        if(q!=='off'){
            // An opening iris, parchment petals and counter-rotating calligraphy.
            var petals=q==='reduced'?4:8,unfold=Math.sin(t*Math.PI),rad=e.radius*(.48+.65*t);
            for(var petal=0;petal<petals;petal++){
                g.save();g.rotate(petal*TAU/petals+t*.45);
                g.globalAlpha=Math.pow(1-t,1.5)*.24;
                g.fillStyle=petal%2?e.color:'#fff4da';g.strokeStyle=petal%2?'#fff0c9':'#e9bc73';g.lineWidth=.75;
                g.beginPath();g.moveTo(rad*.35,0);
                g.bezierCurveTo(rad*.6,-8*unfold,rad*1.75,-13*unfold,rad*1.45,0);
                g.bezierCurveTo(rad*1.75,13*unfold,rad*.6,8*unfold,rad*.35,0);g.fill();g.stroke();g.restore();
            }
            g.save();g.rotate(-t*.8);g.strokeStyle='#fff1cd';g.lineWidth=.8;g.globalAlpha=Math.pow(1-t,1.5)*.7;
            for(var seal=0;seal<4;seal++){g.rotate(Math.PI/2);inkGlyph(g,e.radius*(.9+t*.3),0,.7*(1-t),Math.PI/2,e.color);}
            g.restore();
            g.strokeStyle='#fff7dd';g.lineWidth=1;g.beginPath();g.arc(0,0,e.radius*(.45+t*.7),-.5+t,.9+t);g.stroke();
            g.save();g.rotate(e.angle-t*.55);g.strokeStyle='#ffe4aa';g.lineWidth=2.4*(1-t);g.beginPath();g.ellipse(0,0,e.radius*(.5+t),e.radius*(.22+t*.45),-.25,-.7,2.8);g.stroke();g.strokeStyle='#fff9ea';g.lineWidth=.9;g.beginPath();g.ellipse(0,0,e.radius*(.58+t),e.radius*(.26+t*.45),-.25,-.45,2.6);g.stroke();g.restore();
            var count=q==='reduced'?4:8;
            for(var i=0;i<count;i++){
                var a=i*TAU/count+e.angle,dist=e.radius*(.4+t*1.5),x=Math.cos(a)*dist,y=Math.sin(a)*dist-t*12;
                if(i%2){g.save();g.translate(x,y);g.rotate(a+t*1.8);g.fillStyle=i%3?e.color:'#fff4d9';g.fillRect(-3*(1-t),-6*(1-t),6*(1-t),12*(1-t));stroke(g,-1,-3,1,2,'#bc9859',.7);g.restore();}
                else star(g,x,y,(3.8-i*.18)*(1-t),i%3?'#fff7dd':e.color);
                if(i%2===0){inkGlyph(g,x*.78,y*.78-6,(.6+.2*(i%3))*(1-t),-.3+i*.15,'#fff7e5');stroke(g,Math.cos(a)*e.radius*.8,Math.sin(a)*e.radius*.8,Math.cos(a)*e.radius*(1.08+t*.5),Math.sin(a)*e.radius*(1.08+t*.5),'#e2b969',.8);}
            }
        }
        g.restore();
    }});
    runtime.onEnemyDraw('yesterdayCameraSlow',function(enemy){
        var factor=cameraSlowFactor18(enemy);
        if(enemy.dead||enemy.hidden||factor>=1)return;
        var remaining=(1-factor)/.75,r=enemy.radius+7;
        ctx.save();ctx.globalAlpha=.65*remaining;ctx.shadowBlur=0;ctx.lineWidth=1.4;ctx.strokeStyle='#91e4dc';
        ctx.beginPath();ctx.arc(enemy.x,enemy.y,r,-Math.PI/2,-Math.PI/2+TAU*remaining);ctx.stroke();
        if(runtimeSettings.graphicsParticles!=='off'){
            var a=-Math.PI/2+TAU*remaining;star(ctx,enemy.x+Math.cos(a)*r,enemy.y+Math.sin(a)*r,2.7*remaining,'#fff2d2');
            ctx.globalAlpha*=.4;ctx.strokeStyle='#ffe0a1';ctx.lineWidth=.75;
            ctx.beginPath();ctx.ellipse(enemy.x,enemy.y+enemy.radius*.65,r+4,5,0,0,TAU);ctx.stroke();
        }
        ctx.restore();
    });
    runtime.defineWeaponGrip('yesterdayCamera18',{radius:3.6,hands:[{x:12,y:8,layer:'back'},{x:27,y:-8,layer:'front',position:function(s){return{x:27,y:-8-(s.active?Math.sin(s.progress*Math.PI)*1.5:0)};}}]});
    runtime.defineHandPose('yesterdayCamera18',{duration:22,apply:function(g,w,s){if(s.active){var lift=Math.sin(Math.min(1,s.progress/.33)*Math.PI/2),recoil=Math.max(0,1-Math.abs(s.progress-.4)/.18);g.translate(-recoil*2,-lift*1.5);g.rotate(-.035*lift);}}});
    runtime.defineHeldWeaponRenderer('yesterdayCamera18',{bounds:{minX:4,minY:-15,maxX:39,maxY:15},draw:function(w,g,s){
        var p=s.active?s.progress:1,shutter=s.active?Math.max(0,1-Math.abs(p-.39)/.13):0;
        g.shadowBlur=0;roundRect(g,6,-10,24,20,3,'#6b514c','#372d36');roundRect(g,8,-8,20,16,2,'#8f685a','#443a3b');
        g.fillStyle='#e7c78c';g.fillRect(6,-10,24,3);g.fillRect(6,7,24,3);g.fillStyle='#efe1bc';g.fillRect(13,-13,10,4);g.strokeStyle='#5d5150';g.lineWidth=1;g.strokeRect(13,-13,10,4);
        g.fillStyle='#81b6b8';g.fillRect(15,-12,5,2);g.fillStyle='#eac57c';g.fillRect(25,-13,4,3);
        // Brass lens barrel, teal glass and ivory highlight stay compact beside the player's hands.
        g.fillStyle='#ceb17a';g.fillRect(26,-7,8,14);g.strokeStyle='#493d40';g.lineWidth=1;g.strokeRect(26,-7,8,14);
        g.fillStyle='#d8c6a0';g.beginPath();g.ellipse(34,0,4,8,0,0,TAU);g.fill();g.stroke();g.fillStyle='#476d78';g.beginPath();g.ellipse(35,0,2.5,5.7,0,0,TAU);g.fill();
        g.fillStyle='#83dace';g.beginPath();g.ellipse(35.7,-1,1.1,3.2,-.13,0,TAU);g.fill();stroke(g,9,-3,24,-3,'#ab8270',.8);stroke(g,9,2,24,2,'#543e3d',.8);
        g.fillStyle='#edd39c';g.beginPath();g.arc(12,0,2.1,0,TAU);g.fill();star(g,12,0,1,'#fff6d6');
        if(shutter>.05){g.save();g.globalAlpha*=shutter;star(g,38,0,7,'#fff7d9');g.restore();}
        // The wrist strap is a small visible loop, never a wand handle.
        g.strokeStyle='#b98f6b';g.lineWidth=1.1;g.beginPath();g.moveTo(7,5);g.bezierCurveTo(1,8,2,15,9,12);g.stroke();
    }});
    function inspect(){return cameraField().map(function(f){return{ageMs:f.timer*1000/60,captured:f.captured18,developed:f.developed18,damage:f.damage18,targetCount:f.targetCount18,crit:f.crit18,x:f.x,y:f.y,angle:f.angle18,photos:f.photos18.map(function(p){return{id:p.id,x:p.x,y:p.y,color:p.color,released:!!p.released18};})};});}
    runtime.vintageCamera18={id:ID,inspect:inspect,baseDamageForTargets:function(n){return targetDamage(42,Math.max(1,Math.min(10,Math.floor(n))));},slowFactor:cameraSlowFactor18,
        slowState:function(){return enemies.filter(function(e){return !e.dead&&e.cameraSlowStart18!=null;}).map(function(e){return{id:e.id,x:e.x,y:e.y,factor:cameraSlowFactor18(e),remainingMs:Math.max(0,1000-(gameTimeMs-e.cameraSlowStart18))};});},
        constants:{shutterMs:SHUTTER_MS,developMs:DEVELOP_MS,lifeMs:END_MS,maxTargets:10,slowMs:1000,range:480,halfArc:.78,palette:PALETTE.slice()}};
})();
});

DKContentData.define("weapons", {
  "voidSword": {
    "arc": 2.35,
    "attackDuration": 20,
    "category": "MELEE",
    "charge": 540,
    "color": "#b86cff",
    "damage": 28,
    "desc": "Obsidian abyssal greatsword. Quick swings cleave a wide Night's Edge arc and launch a piercing Void Wave. Hold attack to charge dark runes, then release 3 massive Void Waves in a devastating front fan.",
    "expansion": "2.0",
    "grip": "voidSword20",
    "handler": "voidSword20",
    "heldRenderer": "voidSword20",
    "icon": "⚔",
    "id": "voidSword",
    "mana": 0,
    "name": "VOID SWORD",
    "pose": "voidSword20",
    "price": 128,
    "rarity": "legendary",
    "rate": 460,
    "reach": 176,
    "speed": 14.5,
    "description": {
      "summary": {
        "en": "",
        "th": ""
      },
      "rules": [
        {
          "en": "Tap attack to cleave a wide obsidian-violet arc for {damage} melee damage and fire 1 piercing Void Wave forward.",
          "th": "กดโจมตีปกติเพื่อฟันกวาดวงกว้างสร้างความเสียหายประชิด {damage} และปล่อยคลื่นความว่างเปล่าเจาะทะลุ 1 สายไปข้างหน้า",
          "fields": {
            "damage": {
              "path": "damage",
              "format": "number",
              "tone": "damage"
            }
          }
        },
        {
          "en": "Hold attack to charge abyssal runes, then release to unleash an overcharged Horizon Cleave and 3 massive piercing Void Waves in a front fan.",
          "th": "กดโจมตีค้างเพื่อชาร์จอัขระมืด แล้วปล่อยเพื่อฟันกวาดขอบฟ้าและซัดคลื่นความว่างเปล่าขนาดยักษ์ 3 สายกระจายด้านหน้า"
        }
      ]
    }
  }
});

DKBoot.add(153, "void-sword", function () {
(function () {
    'use strict';
    var ID = 'voidSword';

    function spawnVoidWave20(p, w, angle, rawBase, crit, isBig) {
        var mult = (isBig ? 1.12 : 0.82) * (crit ? GAME_DATA.game.combat.criticalMultiplier : 1);
        var b = new Bullet({
            x: p.x + Math.cos(angle) * (isBig ? 46 : 38),
            y: p.y + Math.sin(angle) * (isBig ? 46 : 38),
            angle: angle,
            speed: isBig ? 15.2 : 14.2,
            life: isBig ? 44 : 36,
            damage: rawBase * mult,
            friendly: true,
            sourceId: ID,
            weaponRef: w,
            weaponEffect: true,
            type: 'voidWave20',
            rendererId: 'voidWave20',
            color: isBig ? '#d499ff' : '#b86cff',
            radius: isBig ? 27 : 18,
            pierce: isBig ? 5 : 3,
            knockback: isBig ? 3.6 : 2.2,
            crit: crit
        });
        b.voidBigWave20 = !!isBig;
        bullets.push(b);
        return b;
    }

    runtime.defineWeapon(ID, {
        name: 'VOID SWORD',
        icon: '⚔',
        expansion: '2.0',
        category: 'MELEE',
        rarity: 'legendary',
        damage: 28,
        rate: 460,
        charge: 540,
        reach: 176,
        arc: 2.35,
        mana: 0,
        speed: 14.5,
        color: '#b86cff',
        price: 128,
        handler: 'voidSword20',
        heldRenderer: 'voidSword20',
        grip: 'voidSword20',
        pose: 'voidSword20',
        attackDuration: 20,
        desc: "Obsidian abyssal greatsword. Quick swings cleave a wide Night's Edge arc and launch a piercing Void Wave. Hold attack to charge dark runes, then release 3 massive Void Waves in a devastating front fan."
    });

    runtime.defineWeaponHandler('voidSword20', {
        attack: function (p, w, c) {
            c = c || {};
            var a = c.angle == null ? p.angle : c.angle;
            var isFloating = !!c.floating;
            var isTrinity = !!c.voidTrinity20 || (isFloating && ((w.shots || 0) % 3 === 0));
            var crit = chance((p.stats.crit || 0) + (p.voidPhaseTimer20 > 0 ? 0.22 : 0));
            var rawBase = w.damage * weaponLevelScale(w) * p.damageMultiplier() * (c.power || 1);
            var slashDmg = rawBase * (isTrinity ? 1.42 : 1.0) * (crit ? GAME_DATA.game.combat.criticalMultiplier : 1);
            var reach = isTrinity ? 212 : 176;
            var arc = isTrinity ? 2.65 : 2.35;

            if (!isFloating) {
                p.attackSide = (p.attackSide || 1) * -1;
            }

            var sl = new Slash({
                x: p.x,
                y: p.y,
                angle: a,
                radius: reach,
                arc: arc,
                damage: slashDmg,
                color: isTrinity ? '#e0aaff' : '#b86cff',
                deflect: true,
                knockback: isTrinity ? 4.4 : 2.8,
                sourceId: ID,
                weapon: w,
                friendly: true,
                crit: crit,
                life: isTrinity ? 18 : 15,
                maxLife: isTrinity ? 18 : 15
            });
            sl.voidTrinity20 = isTrinity;
            sl.voidSide20 = (p && p.attackSide) || 1;
            slashes.push(sl);

            /* Erase nearby hostile shots inside the Void Trinity horizon cleave */
            if (isTrinity) {
                for (var bi = 0; bi < bullets.length; bi++) {
                    var hb = bullets[bi];
                    if (!hb || hb.dead || hb.friendly) continue;
                    var hd = Math.hypot(hb.x - p.x, hb.y - p.y);
                    if (hd <= reach * 0.92 && Math.abs(angleDiff(Math.atan2(hb.y - p.y, hb.x - p.x), a)) <= arc * 0.55) {
                        hb.dead = true;
                        if (runtimeSettings.graphicsParticles !== 'off') addParticles(hb.x, hb.y, '#d8b4fe', 2, 1.8);
                    }
                }
            }

            /* Launch 1 Void Wave on normal swing, or 3 Big Void Waves in front on Charged Release! */
            if (!c.echo) {
                if (isTrinity) {
                    var fanOffsets = [-0.34, 0, 0.34];
                    for (var wi = 0; wi < fanOffsets.length; wi++) {
                        spawnVoidWave20(p, w, a + fanOffsets[wi], rawBase, crit, true);
                    }
                    pushEffect({
                        type: 'voidRiftBloom20',
                        kind: 'trinityCast',
                        x: p.x + Math.cos(a) * 44,
                        y: p.y + Math.sin(a) * 44,
                        angle: a,
                        radius: 74,
                        age: 0,
                        life: 1
                    });
                    if (p === player) {
                        sfx('voidTrinityRelease20');
                        screenShake = Math.max(screenShake, 5.4);
                    }
                } else {
                    spawnVoidWave20(p, w, a, rawBase, crit, false);
                    pushEffect({
                        type: 'voidRiftBloom20',
                        kind: 'cast',
                        x: p.x + Math.cos(a) * 36,
                        y: p.y + Math.sin(a) * 36,
                        angle: a,
                        radius: 44,
                        age: 0,
                        life: 1
                    });
                    if (p === player) {
                        sfx('voidSwordSlash20');
                        screenShake = Math.max(screenShake, 2.5);
                    }
                }
            }
            return true;
        }
    });

    runtime.defineProjectileModel('voidWave20', {
        afterUpdate: function (b, step) {
            b.voidAge20 = (b.voidAge20 || 0) + step;
            /* Subtle void rift motes trailing behind big charged waves */
            if (b.voidBigWave20 && runtimeSettings.graphicsParticles !== 'off' && Math.floor(b.voidAge20) % 4 === 0 && isWorldVisible(b.x, b.y, 80)) {
                addParticles(b.x - Math.cos(b.angle) * 8, b.y - Math.sin(b.angle) * 8, '#c77dff', 1, 1.2);
            }
        },
        onHit: function (b, e) {
            if (!e || e.hidden) return;
            pushEffect({
                type: 'voidRiftBloom20',
                kind: b.voidBigWave20 ? 'bigHit' : 'hit',
                x: e.x,
                y: e.y,
                angle: b.angle || 0,
                radius: b.voidBigWave20 ? 48 : 30,
                age: 0,
                life: 1
            });
            if (isWorldVisible(e.x, e.y, 240)) sfxAt('voidWaveHit20', e.x, e.y, 480, 120);
            /* Big Charged Void Waves pull nearby enemies slightly into the rift and deal a small abyssal echo! */
            if (b.voidBigWave20 && !e.dead) {
                for (var i = 0; i < enemies.length; i++) {
                    var other = enemies[i];
                    if (!other || other.dead || other.hidden || other === e) continue;
                    var d = Math.hypot(other.x - e.x, other.y - e.y);
                    if (d > 1 && d < 96) {
                        other.x += ((e.x - other.x) / d) * 10;
                        other.y += ((e.y - other.y) / d) * 10;
                    }
                }
            }
        },
        onExpire: function (b) {
            if (isWorldVisible(b.x, b.y, 90)) {
                pushEffect({
                    type: 'voidRiftBloom20',
                    kind: 'fade',
                    x: b.x,
                    y: b.y,
                    angle: b.angle || 0,
                    radius: b.voidBigWave20 ? 34 : 22,
                    age: 0,
                    life: 1
                });
            }
        }
    });

    Player.prototype.updateVoidSwordInput20 = function (holding, step, now) {
        var w = this.weapon;
        if (!w || w.id !== ID) return;
        var rate = weaponAttackInterval(w) / this.attackRateMultiplier();
        var maxCharge = w.charge || 540;

        if (holding) {
            if (now - this.lastShot < rate) return;
            var prevCharge = this.charge || 0;
            if (prevCharge <= 0 && this === player) {
                this.voidChargeReadySound20 = false;
                sfx('voidSwordCharge20');
            }
            this.charge = Math.min(maxCharge, prevCharge + (1000 / 60) * step * this.attackRateMultiplier());
            var pull = this.charge / maxCharge;
            if (pull >= 0.85 && !this.voidChargeReadySound20) {
                this.voidChargeReadySound20 = true;
                if (this === player) {
                    sfx('voidChargeReady20');
                    addRing(this.x, this.y, '#e0aaff', 54, 3);
                }
            }
            if (runtimeSettings.graphicsParticles !== 'off' && Math.floor(visualTick) % 5 === 0 && isWorldVisible(this.x, this.y, 90)) {
                var ma = rand(0, TAU), mr = 28 + (1 - pull) * 18;
                addParticles(this.x + Math.cos(ma) * mr, this.y + Math.sin(ma) * mr, pull >= 0.85 ? '#f3e8ff' : '#b86cff', 1, 1.1);
            }
        } else if (this.charge > 0) {
            var ratio = clamp(this.charge / maxCharge, 0, 1);
            var isTrinityRelease = ratio >= 0.85;
            this.charge = 0;
            this.voidChargeReadySound20 = false;
            if (now - this.lastShot < rate) return;
            this.lastShot = attackDeadline18(this, now, isTrinityRelease ? rate * 1.15 : rate);
            w.shots = (w.shots || 0) + 1;
            this.beginMemoryAttack();
            var animPower = isTrinityRelease ? 1.55 : 1.0;
            this.beginAttackAnimation(w, animPower);
            runtime.weapons.execute(this, w, {
                angle: this.angle,
                power: 1,
                voidTrinity20: isTrinityRelease
            });
            this.releasePrimedMemory();
            this.queueAttackEchoes(w, this.angle, 1);
            updateWeaponHUD();
        }
    };
})();
});

