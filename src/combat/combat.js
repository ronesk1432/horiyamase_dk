/* Unified combat systems: mechanic recipes, weapon controller, player combat, aiming, collision, and item rules */

/* === src/combat/mechanic-recipes.js === */
/* Shared mechanic recipes. This file owns behavior primitives, not weapon tuning.
 * Load as an ordinary script, then call registerMechanicRecipes181() once the
 * legacy services exist. Hooks run base-to-derived before a primitive, then
 * base-to-derived after it. Hooks may change their event context or their own
 * projectile's state.data; resolved recipe configuration is immutable.
 */
function createMechanicRecipeEngine181(services) {
    'use strict';
    if (!services || typeof services.throw !== 'function' ||
        typeof services.findTarget !== 'function' || typeof services.projectiles !== 'function' ||
        typeof services.damage !== 'function') throw new Error('Incomplete mechanic recipe services');
    var definitions = Object.create(null), states = new WeakMap(), attachmentSerial = 0;
    var hookNames = ['beforeThrow','afterThrow','beforeAttach','afterAttach',
        'beforePeriodicDamage','afterPeriodicDamage','beforeRemove','afterRemove'];

    function copy(value) {
        if (Array.isArray(value)) return value.map(copy);
        if (value && typeof value === 'object') {
            var out = {};
            Object.keys(value).forEach(function (key) {
                if (key === '__proto__' || key === 'constructor' || key === 'prototype')
                    throw new Error('Invalid mechanic configuration key: ' + key);
                out[key] = copy(value[key]);
            });
            return out;
        }
        return value;
    }
    function freeze(value) {
        if (value && typeof value === 'object' && !Object.isFrozen(value)) {
            Object.keys(value).forEach(function (key) { freeze(value[key]); });
            Object.freeze(value);
        }
        return value;
    }
    function hookList(value, name) {
        if (value == null) return [];
        var list = Array.isArray(value) ? value.slice() : [value];
        if (!list.every(function (fn) { return typeof fn === 'function'; }))
            throw new Error('Mechanic hook ' + name + ' must contain functions');
        return list;
    }
    function merge(base, extension) {
        var out = copy(base || {});
        Object.keys(extension || {}).forEach(function (key) {
            if (key === 'extends') return;
            var next = extension[key];
            if (key === 'hooks') {
                out.hooks = out.hooks || {};
                Object.keys(next || {}).forEach(function (name) {
                    if (hookNames.indexOf(name) < 0) throw new Error('Unknown mechanic hook: ' + name);
                    out.hooks[name] = hookList(out.hooks[name], name).concat(hookList(next[name], name));
                });
            } else if (next && typeof next === 'object' && !Array.isArray(next)) {
                out[key] = merge(out[key], next);
            } else out[key] = copy(next);
        });
        return out;
    }
    function resolve(id, visiting) {
        if (!definitions[id]) throw new Error('Unknown mechanic: ' + id);
        visiting = visiting || [];
        if (visiting.indexOf(id) >= 0) throw new Error('Mechanic inheritance cycle: ' + visiting.concat(id).join(' -> '));
        var def = definitions[id], base = def.extends ? resolve(def.extends, visiting.concat(id)) : {};
        return merge(base, def);
    }
    function positive(value, name) {
        if (!(typeof value === 'number' && Number.isFinite(value) && value > 0))
            throw new Error(name + ' must be a positive number');
    }
    function validate(recipe) {
        if (recipe.attachToTarget) {
            positive(recipe.attachToTarget.durationFrames, 'attachToTarget.durationFrames');
            positive(recipe.attachToTarget.maxPerTarget, 'attachToTarget.maxPerTarget');
            if (!Number.isInteger(recipe.attachToTarget.maxPerTarget)) throw new Error('maxPerTarget must be an integer');
        }
        if (recipe.periodicDamage) {
            if (!recipe.attachToTarget) throw new Error('periodicDamage requires attachToTarget');
            positive(recipe.periodicDamage.intervalFrames, 'periodicDamage.intervalFrames');
            ['ratio','minimum'].forEach(function (name) {
                var value = recipe.periodicDamage[name];
                if (!(typeof value === 'number' && Number.isFinite(value) && value >= 0))
                    throw new Error('periodicDamage.' + name + ' must be nonnegative');
            });
        }
        if (recipe.hooks) Object.keys(recipe.hooks).forEach(function (name) { hookList(recipe.hooks[name], name); });
    }
    function notify(recipe, name, event) {
        var list = recipe.hooks && recipe.hooks[name] || [];
        for (var i = 0; i < list.length; i++) list[i](event);
    }
    function context(projectile, state, extra) {
        return Object.assign({projectile:projectile, state:state, recipe:state && state.recipe, engine:engine}, extra || {});
    }
    function remove(projectile, reason) {
        var state = states.get(projectile);
        if (!state || state.phase === 'removed') { projectile.dead = true; return; }
        var event = context(projectile, state, {reason:reason});
        notify(state.recipe, 'beforeRemove', event);
        state.phase = 'removed'; projectile.dead = true;
        notify(state.recipe, 'afterRemove', event);
    }
    function groupFor(projectile, state) {
        var attachment = state && state.recipe.attachToTarget;
        return attachment && attachment.group || projectile.type;
    }
    function throwPrimitive(recipe, caster, weapon, attack) {
        var event = {caster:caster,weapon:weapon,attack:attack || {},recipe:recipe,
            projectileOptions:copy(recipe.projectile || {}),engine:engine};
        notify(recipe, 'beforeThrow', event);
        var projectile = services.throw(caster, weapon, event.attack, event.projectileOptions);
        if (!projectile) return projectile;
        var state = {id:recipe.id,recipe:recipe,phase:'flight',elapsed:0,periodicElapsed:0,
            attachmentSerial:0,data:copy(recipe.state || {})};
        states.set(projectile, state);
        projectile.mechanicRecipe181 = recipe.id;
        event.projectile = projectile; event.state = state;
        notify(recipe, 'afterThrow', event);
        return projectile;
    }
    function attachPrimitive(projectile, target) {
        var state = states.get(projectile), config = state && state.recipe.attachToTarget;
        if (!config || !target || projectile.dead || state.phase === 'attached') return false;
        var event = context(projectile, state, {target:target});
        notify(state.recipe, 'beforeAttach', event);
        var group = groupFor(projectile, state), attached = services.projectiles().filter(function (other) {
            return other !== projectile && !other.dead && other.stickId === target.id &&
                groupFor(other, states.get(other)) === group;
        });
        // The projectile list is the game's stable creation order, matching the
        // legacy oldest-first attachment cap, including unmigrated projectiles.
        while (attached.length >= config.maxPerTarget) {
            var oldest = attached.shift();
            if (states.has(oldest)) remove(oldest, 'attachment-cap'); else oldest.dead = true;
        }
        if (services.attachToTarget) services.attachToTarget(projectile, target);
        else {
            projectile.lodged = true; projectile.noContact = true; projectile.ghost = true;
            projectile.vx = 0; projectile.vy = 0; projectile.trailCount = 0;
            projectile.stickId = target.id; projectile.stickX = projectile.x-target.x; projectile.stickY = projectile.y-target.y;
        }
        projectile.lodged = true; projectile.noContact = true; projectile.ghost = true;
        projectile.life = config.durationFrames; projectile.stickTimer = 0; projectile.bleedTick = 0;
        state.phase = 'attached'; state.elapsed = 0; state.periodicElapsed = 0;
        state.attachmentSerial = ++attachmentSerial;
        notify(state.recipe, 'afterAttach', event);
        return true;
    }
    function periodicDamagePrimitive(projectile, target) {
        var state = states.get(projectile), config = state && state.recipe.periodicDamage;
        if (!config || !target || target.dead || projectile.dead) return;
        var event = context(projectile, state, {target:target,
            damage:Math.max(config.minimum, projectile.damage * config.ratio),
            options:Object.assign({sourceId:projectile.sourceId,direct:false,silent:true},copy(config.options || {}))});
        notify(state.recipe, 'beforePeriodicDamage', event);
        services.damage(target, event.damage, event.options);
        notify(state.recipe, 'afterPeriodicDamage', event);
    }
    function update(projectile, step) {
        var state = states.get(projectile);
        if (!state || state.phase !== 'attached') return true;
        if (projectile.dead) { state.phase = 'removed'; return false; }
        if (!(Number.isFinite(step) && step >= 0)) throw new Error('Mechanic update step must be finite and nonnegative');
        projectile.age = (projectile.age || 0) + step;
        projectile.life -= step; projectile.stickTimer += step; state.elapsed += step;
        var target = services.findTarget(projectile.stickId);
        if (target && !target.dead) {
            projectile.x = target.x + projectile.stickX;
            projectile.y = target.y + projectile.stickY;
        }
        // Expiry and target death precede periodic ticks. A 360-frame attachment
        // ticks at 60,120,180,240,300, and expires before the potential 360 tick.
        if (!target || target.dead) { remove(projectile, 'target-death'); return false; }
        if (projectile.life <= 0) { remove(projectile, 'expiry'); return false; }
        var periodic = state.recipe.periodicDamage;
        if (periodic) {
            state.periodicElapsed += step;
            while (state.periodicElapsed >= periodic.intervalFrames && !projectile.dead && !target.dead) {
                state.periodicElapsed -= periodic.intervalFrames;
                periodicDamagePrimitive(projectile, target);
            }
            projectile.bleedTick = state.periodicElapsed;
            if (target.dead && !projectile.dead) remove(projectile, 'target-death');
        }
        return false;
    }
    function defineMechanic(id, definition) {
        if (!id || typeof id !== 'string' || !definition || typeof definition !== 'object')
            throw new Error('defineMechanic requires an ID and definition');
        definitions[id] = freeze(copy(definition));
        return definitions[id];
    }
    function useMechanic(id, overrides) {
        var recipe = merge(resolve(id), overrides || {});
        recipe.id = id; validate(recipe); freeze(recipe);
        return Object.freeze({id:id,config:recipe,
            throw:function (caster, weapon, attack) { return throwPrimitive(recipe,caster,weapon,attack); },
            onHit:function (projectile, target) { return attachPrimitive(projectile,target) ? false : undefined; },
            update:update});
    }
    var engine = {defineMechanic:defineMechanic,useMechanic:useMechanic,
        owns:function (projectile) { return states.has(projectile); },
        update:update,
        snapshot:function (projectile) {
            var state = states.get(projectile); if (!state) return null;
            return {id:state.id,phase:state.phase,elapsed:state.elapsed,periodicElapsed:state.periodicElapsed,
                attachmentSerial:state.attachmentSerial,data:copy(state.data)};
        },
        primitives:Object.freeze({throw:throwPrimitive,attachToTarget:attachPrimitive,periodicDamage:periodicDamagePrimitive,remove:remove})};
    return engine;
}

var mechanicRecipeEngine181 = null;
function registerMechanicRecipes181() {
    if (!mechanicRecipeEngine181) mechanicRecipeEngine181 = createMechanicRecipeEngine181({
        throw:function (p,w,c,options) { return arsenalShot(p,w,c,options); },
        attachToTarget:function (projectile,target) { arsenalLodge(projectile,target); },
        findTarget:function (id) { return arsenalEnemy(id); },
        projectiles:function () { return bullets; },
        damage:function (target,damage,options) { return damageEnemy(target,damage,options); }
    });
    // Definitions can register while plain content scripts are loading.
    // Bind the public API once the simulation runtime has installed.
    if (typeof runtime !== 'undefined' && runtime) {
        runtime.mechanicRecipes181 = mechanicRecipeEngine181;
        runtime.mechanics = mechanicRecipeEngine181;
        runtime.defineMechanic = mechanicRecipeEngine181.defineMechanic;
        runtime.useMechanic = mechanicRecipeEngine181.useMechanic;
    }
    return mechanicRecipeEngine181;
}
function defineMechanic(id, definition) {
    return registerMechanicRecipes181().defineMechanic(id,definition);
}
function useMechanic(id, overrides) {
    return registerMechanicRecipes181().useMechanic(id,overrides);
}

/* === src/combat/weapon-controller.js === */
/* combat/weapon-controller.js — data, mechanics, and static art belong to this content family. */
'use strict';

DKContentData.define("floatingWeaponConfig", {
  "anchors": [
    [
      -74,
      -46
    ],
    [
      74,
      -46
    ],
    [
      -77,
      49
    ],
    [
      77,
      49
    ]
  ],
  "maxSlots": 4,
  "meleeLunge": 42,
  "recoil": {
    "ARCHER": 3,
    "GUN": 4,
    "MAGIC": 3,
    "MELEE": 5
  }
});

function weaponCopy(id) {
        var copy = Object.assign({ id: id, level: 1, shots: 0 }, WEAPON_DEFS[id]);
        return copy;
    }

function weaponAttackInterval(w) {
        return w.id==='scattergun' && w.level>=3 ? 560 : w.rate;
    }

function weaponLevelScale(w) {
        return 1 + (w.level - 1) * 0.18;
    }

function processPendingShots(step) {
        for (var vi = pendingShots.length - 1; vi >= 0; vi--) {
            var q = pendingShots[vi];
            var qOwner = (q.ownerId && typeof playerByNetId === 'function' && playerByNetId(q.ownerId)) || player;
            if (
                q.kind === 'gunImpact' &&
                typeof ammo185Is === 'function' &&
                ammo185Is(q.weapon) &&
                (!qOwner || qOwner.weapon !== q.weapon || qOwner.inventory.indexOf(q.weapon) < 0)
            ) {
                if (qOwner && q.weapon && q.weapon.mana) {
                    qOwner.mana = Math.min(qOwner.maxMana, qOwner.mana + q.weapon.mana);
                }
                pendingShots.splice(vi, 1);
            }
        }
        for (var i = pendingShots.length - 1; i >= 0; i--) {
            var s = pendingShots[i];
            s.frames -= step;
            if (s.frames <= 0) {
                var sOwner = (s.ownerId && typeof playerByNetId === 'function' && playerByNetId(s.ownerId)) || player;
                if (!sOwner) {
                    pendingShots.splice(i, 1);
                    continue;
                }
                withActivePlayer(sOwner, function () {
                    if (s.kind === 'meleeImpact') {
                        var savedMeleeAngle = player.angle,
                            savedMeleeWeapon = player.weapon,
                            prevMeleeX = player.x,
                            prevMeleeY = player.y;
                        player.angle = s.angle;
                        player.weapon = s.weapon;
                        try {
                            runtime.weapons.execute(player, s.weapon, { angle: s.angle, power: 1, burstIndex: 0 });
                        } finally {
                            player.angle = savedMeleeAngle;
                            player.weapon = savedMeleeWeapon;
                        }
                        if (player.x !== prevMeleeX || player.y !== prevMeleeY) {
                            if (typeof player.resolveObstacles === 'function') player.resolveObstacles();
                            player.x = clamp(player.x, -ARENA_LIMIT + player.radius, ARENA_LIMIT - player.radius);
                            player.y = clamp(player.y, -ARENA_LIMIT + player.radius, ARENA_LIMIT - player.radius);
                        }
                    } else if (s.kind === 'thrownImpact') {
                        releaseThrown185(player, s);
                    } else if (s.kind === 'gunImpact') {
                        var savedAngle = player.angle;
                        player.angle = s.angle;
                        try {
                            runtime.weapons.execute(player, s.weapon, {
                                angle: s.angle,
                                power: 1,
                                burstIndex: 0,
                            });
                        } finally {
                            player.angle = savedAngle;
                        }
                        player.releasePrimedMemory();
                        if (!isClassicRework(s.weapon) && !ammo185Is(s.weapon) && ['ricochetRevolver','burstCarbine','hiveLauncher'].indexOf(s.weapon.id) < 0) {
                            var kick = player.queuedGunRecoil || 2;
                            player.x = clamp(player.x - Math.cos(s.angle) * kick, -ARENA_LIMIT, ARENA_LIMIT);
                            player.y = clamp(player.y - Math.sin(s.angle) * kick, -ARENA_LIMIT, ARENA_LIMIT);
                        }
                    } else if (s.kind === 'rainDrop') {
                        explode(s.x, s.y, 30, s.damage, true, s.color, 'freeze', false);
                        pushEffect({type:'rainSplash185',x:s.x,y:s.y,color:s.color,life:1});
                        if(runtime.weaponAudio)runtime.weaponAudio.action('rainmaker','rainSplash',.5);
                    } else if (s.kind === 'floatingBurst') {
                        var activeSlot = player.floatingSlots[s.slot];
                        if (activeSlot && activeSlot.id === s.weapon.id) {
                            var burstProxy = Object.create(player);
                            var lunge = activeSlot.lunge || 0;
                            burstProxy.x = player.x + runtime.content.floatingWeaponConfig.anchors[s.slot][0] + Math.cos(s.angle) * lunge;
                            burstProxy.y = player.y + runtime.content.floatingWeaponConfig.anchors[s.slot][1] + Math.sin(s.angle) * lunge;
                            burstProxy.angle = s.angle;
                            burstProxy.weapon = s.weapon;
                            burstProxy.memoryPrimed = false;
                            runtime.weapons.execute(burstProxy, s.weapon, {
                                angle: s.angle + rand(-0.025, 0.025),
                                power: 1,
                                burstIndex: s.index,
                                floating: true,
                            });
                        }
                    } else if (s.kind === 'echoSlash') {
                        slashes.push(
                            new Slash({
                                x: s.x,
                                y: s.y,
                                angle: s.angle,
                                radius: s.radius + 18,
                                arc: s.arc,
                                damage: s.damage,
                                color: '#bcd2ff',
                                deflect: false,
                                knockback: 4,
                                sourceId: s.sourceId,
                                life: 18,
                                maxLife: 18,
                            }),
                        );
                        addRing(
                            s.x + Math.cos(s.angle) * s.radius * 0.7,
                            s.y + Math.sin(s.angle) * s.radius * 0.7,
                            s.color,
                            52,
                            4,
                        );
                    } else if (s.kind === 'riftEcho') {
                        var rail = weaponCopy(s.weaponId);
                        rail.level = s.level;
                        player.fireRailLine(rail, s.angle, s.offset, s.scale, false);
                    } else if (s.kind === 'royalRing') {
                        slashes.push(
                            new Slash({
                                x: s.x,
                                y: s.y,
                                angle: 0,
                                radius: s.radius,
                                arc: TAU,
                                damage: s.damage,
                                color: s.color,
                                deflect: true,
                                knockback: 9,
                                stun: 24,
                                sourceId: s.sourceId,
                                life: 20,
                                maxLife: 20,
                            }),
                        );
                        addRing(s.x, s.y, s.color, s.radius, 10);
                    } else if (s.kind === 'gunSide') {
                        for (var gs = -1; gs <= 1; gs += 2)
                            bullets.push(
                                new Bullet({
                                    x: player.x,
                                    y: player.y,
                                    angle: s.angle + gs * 0.24,
                                    speed: s.speed,
                                    damage: s.damage,
                                    friendly: true,
                                    color: s.color,
                                    sourceId: s.weaponId,
                                    type: 'tracer',
                                    pierce: 1,
                                    life: 100,
                                }),
                            );
                        addRing(player.x, player.y, '#f1c40f', 45, 3);
                    } else if (s.kind === 'attackEcho') {
                        var echo = weaponCopy(s.weaponId);
                        echo.level = s.level;
                        echo.damage *= s.scale;
                        echo.color = s.color || echo.color;
                        var ea = s.angle;
                        runtime.weapons.execute(player, echo, {
                            angle: ea,
                            power: s.power || 1,
                            burstIndex: 0,
                            echo: true,
                        });
                        addRing(player.x, player.y, s.color || '#ff9ff3', 65, 3);
                    } else {
                        var base = s.weapon || (player.getWeapon && player.getWeapon(s.weaponId)) || weaponCopy(s.weaponId);
                        if (!s.weapon && base && s.level) base.level = s.level;
                        runtime.weapons.execute(player, base, {
                            angle: s.angle + rand(-0.025, 0.025),
                            power: 1,
                            burstIndex: s.index,
                        });
                    }
                });
                pendingShots.splice(i, 1);
            }
        }
    }

function fireWeaponVolleyBase(p, w, angle, power, burstIndex) {
        power = power || 1;
        var scale = weaponLevelScale(w);
        var state = {
            angle: angle,
            power: power,
            burstIndex: burstIndex || 0,
            scale: scale,
            count: w.count || 1,
            spread: w.spread || 0,
            forceCrit: false,
            angleMode: 'spread',
        };
        runtime.weapons.prepareVolley(p, w, state);
        for (var i = 0; i < state.count; i++) {
            var a =
                state.angleMode === 'radial'
                    ? angle + (i * TAU) / state.count
                    : angle +
                      (state.count > 1
                          ? ((i - (state.count - 1) / 2) * state.spread) / Math.max(1, state.count - 1)
                          : rand(-state.spread / 2, state.spread / 2));
            var critChance = state.forceCrit ? 1 : p.stats.crit + (p.voidPhaseTimer20 > 0 ? 0.22 : 0) + (state.burstIndex === 2 ? 0.22 : 0),
                crit = chance(critChance);
            var damage = w.damage * scale * power * p.damageMultiplier() * (crit ? GAME_DATA.game.combat.criticalMultiplier : 1);
            var opts = {
                x: p.x + Math.cos(a) * 18,
                y: p.y + Math.sin(a) * 18,
                angle: a,
                speed: (w.speed || 12) * (0.9 + power * 0.1),
                damage: damage,
                friendly: true,
                color: w.color,
                sourceId: w.id,
                throwFirstX185: w.category === 'THROWN' ? p.x : undefined,
                throwFirstY185: w.category === 'THROWN' ? p.y : undefined,
                crit: crit,
                knockback:
                    w.knockback != null
                        ? w.knockback
                        : w.category === 'GUN'
                          ? w.rate < 200
                              ? 0.85
                              : 2.4
                          : w.category === 'ARCHER'
                            ? 2.7
                            : 1.5,
            };
            runtime.weapons.configureProjectile(p, w, opts, {
                index: i,
                angle: angle,
                shotAngle: a,
                power: power,
                burstIndex: state.burstIndex,
                scale: scale,
                count: state.count,
                spread: state.spread,
                crit: crit,
            });
            p.applyResonanceProjectile(opts);
            bullets.push(new Bullet(opts));
        }
        runtime.weapons.afterVolley(p, w, {
            angle: angle,
            power: power,
            burstIndex: state.burstIndex,
            scale: scale,
            count: state.count,
            spread: state.spread,
        });
        addWeaponFlash(w, p.x + Math.cos(angle) * 31, p.y + Math.sin(angle) * 31, angle);
        capArray(bullets, 1200);
        var handler = runtime.weapons.handler(w);
        screenShake = Math.max(screenShake, handler && handler.shake != null ? handler.shake : 1.5);
    }

DKBoot.add(4, "floating-config", function () {
runtime.bindContent('floatingWeaponConfig', {
        maxSlots: 4,
        anchors: [
            [-74, -46],
            [74, -46],
            [-77, 49],
            [77, 49],
        ],
        meleeLunge: 42,
        recoil: { MELEE: 5, GUN: 4, ARCHER: 3, MAGIC: 3 },
    });
});

function isMeleeSwingWeapon19(w) {
        return !!(w && w.category === 'MELEE' && w.handler !== 'yoyo' && w.handler !== 'gravitySaw');
    }

DKBoot.add(32, "floating", function () {
Player.prototype.updateFloating = function (step) {
        var anchors = runtime.content.floatingWeaponConfig.anchors,
            sisuSlots = [];
        for (var i = 0; i < 4; i++) {
            var slot = this.floatingSlots[i];
            if (!slot) continue;
            var w = this.getWeapon(slot.id);
            if (!w) {
                this.floatingSlots[i] = null;
                continue;
            }
            if (typeof isSisuFirearm === 'function' && isSisuFirearm(w)) {
                sisuSlots.push({ index: i, slot: slot, weapon: w });
                continue;
            }
            var meleeSwing = isMeleeSwingWeapon19(w);
            var floatSearchRange = meleeSwing
                ? Math.max(150, (w.reach || 105) + 115)
                : w.handler === 'rrharil'
                  ? 700
                  : w.handler === 'bellows' || w.handler === 'dryer'
                    ? 165
                    : w.handler === 'blower'
                      ? 280
                      : 570;
            var baseX = this.x + anchors[i][0],
                baseY = this.y + anchors[i][1];
            slot.recoil = Math.max(0, slot.recoil - step * 0.85);
            if (slot.phase === 'windup')
                slot.lunge =
                    slot.lungeTarget * attackEase(1 - clamp(slot.timer / Math.max(1, slot.windup), 0, 1));
            else slot.lunge = Math.max(0, slot.lunge - step * 4.8);
            slot.x = baseX + Math.cos(slot.angle) * slot.lunge;
            slot.y = baseY + Math.sin(slot.angle) * slot.lunge;
            if (slot.phase === 'windup') {
                slot.timer -= step;
                if (slot.timer > 0) continue;
                var target = closestEnemy(
                    meleeSwing ? this.x : slot.x,
                    meleeSwing ? this.y : slot.y,
                    floatSearchRange,
                );
                if (target) {
                    slot.angle = thrownLeadAngle185(slot, w, target, Math.atan2(target.y - slot.y, target.x - slot.x));
                    var floatingManaCost185 = (w.mana || 0) + (w.manaPerSecond || 0) * 0.4;
                    if (this.mana + 1e-6 >= floatingManaCost185 && this.spendMana(floatingManaCost185)) {
                        w.shots++;
                        slot.shots++;
                        var proxy = Object.create(this);
                        proxy.x = slot.x;
                        proxy.y = slot.y;
                        proxy.angle = slot.angle;
                        proxy.weapon = w;
                        proxy.memoryPrimed = false;
                        if (w.handler === 'rrharil') {
                            damageEnemy(
                                target,
                                w.damage * weaponLevelScale(w) * this.damageMultiplier() * 1.15,
                                {
                                    direct: true,
                                    status: 'curse',
                                    knockback: 2.5,
                                    angle: slot.angle,
                                    sourceId: w.id,
                                },
                            );
                            addBeam(slot.x, slot.y, target.x, target.y, w.color, 5);
                            addRing(target.x, target.y, w.color, 30, 2);
                        } else
                            runtime.weapons.execute(proxy, w, {
                                angle: slot.angle,
                                power: w.charge ? 1.55 : 1,
                                burstIndex: w.charge ? 1 : 0,
                                floating: true,
                            });
                        slot.recoil = runtime.content.floatingWeaponConfig.recoil[w.category] || 3;
                        addWeaponFlash(
                            w,
                            slot.x + Math.cos(slot.angle) * 35,
                            slot.y + Math.sin(slot.angle) * 35,
                            slot.angle,
                        );
                        screenShake = Math.max(screenShake, meleeSwing ? 2.2 : 1.1);
                        if (w.burst)
                            for (var burst = 1; burst < w.burst; burst++)
                                pendingShots.push({
                                    frames: (burst * w.burstGap) / 16.67,
                                    kind: 'floatingBurst',
                                    ownerId: this.netId || (player && player.netId) || 'local',
                                    slot: i,
                                    weapon: w,
                                    angle: slot.angle,
                                    index: burst,
                                });
                    } else slot.cooldown = 20;
                }
                slot.phase = 'recovery';
                slot.timer = Math.max(7, slot.cooldown - slot.windup);
                continue;
            }
            if (slot.phase === 'recovery') {
                slot.timer -= step;
                if (slot.timer <= 0) {
                    slot.phase = 'idle';
                    slot.cooldown = 0;
                }
                continue;
            }
            slot.cooldown -= step;
            if (slot.cooldown > 0) continue;
            var next = closestEnemy(
                meleeSwing ? this.x : slot.x,
                meleeSwing ? this.y : slot.y,
                floatSearchRange,
            );
            if (!next) {
                slot.cooldown = 8;
                continue;
            }
            slot.targetId = next.id;
            slot.angle = Math.atan2(next.y - baseY, next.x - baseX);
            slot.lungeTarget =
                meleeSwing
                    ? Math.min(
                          runtime.content.floatingWeaponConfig.meleeLunge,
                          Math.max(12, Math.hypot(next.x - baseX, next.y - baseY) - (w.reach || 95) * 0.7),
                      )
                    : 0;
            slot.windup =
                meleeSwing
                    ? Math.min(11, Math.max(5, w.rate / 95))
                    : w.category === 'ARCHER'
                      ? 10
                      : w.category === 'GUN'
                        ? Math.min(8, Math.max(3, w.rate / 110))
                        : 7;
            slot.timer = slot.windup;
            slot.cooldown = Math.max(
                15,
                weaponAttackInterval(w) / 16.67 / this.attackRateMultiplier() / Math.max(0.5, this.floatRateMultiplier || 1),
            );
            slot.phase = 'windup';
        }
        if (sisuSlots.length && typeof sisuUpdateFloatingSlots === 'function')
            sisuUpdateFloatingSlots(this, step, sisuSlots, anchors);
    };

Player.prototype.drawFloating = function () {
        var anchors = runtime.content.floatingWeaponConfig.anchors;
        for (var i = 0; i < 4; i++) {
            var slot = this.floatingSlots[i];
            if (!slot) continue;
            var w = this.getWeapon(slot.id);
            if (!w) continue;
            var x = this.x + anchors[i][0] + Math.cos(slot.angle) * slot.lunge,
                y = this.y + anchors[i][1] + Math.sin(slot.angle) * slot.lunge,
                progress =
                    slot.phase === 'windup' ? 1 - clamp(slot.timer / Math.max(1, slot.windup), 0, 1) : 0;
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(slot.angle || 0);
            if (w.category === 'MELEE') {
                ctx.translate(slot.recoil * 0.3 - progress * 3, 0);
                ctx.rotate((slot.recoil ? (0.32 * slot.recoil) / 5 : -0.48 * progress) * (i % 2 ? -1 : 1));
            } else if (!isSisuFirearm(w)) ctx.translate(-slot.recoil + progress * 2, 0);
            ctx.scale(0.82, 0.82);
            var floatingState = null;
            if(w.id==='oakBow'){
                floatingState=weaponDrawState(w,this,true,true);
                floatingState.active=false;floatingState.chargePull=progress;
                floatingState.oakFloat18={phase:slot.phase,recoil:slot.recoil||0};
            }
            if (runtime.rework184 && runtime.rework184.controllers[w.id]) {
                floatingState = weaponDrawState(w, this, true, true);
                floatingState.rework184 = runtime.rework184.state(w.id, this, w, {floating:true,slot:slot,displayOnly:true});
                floatingState.active = false;
                applyWeaponPose(ctx, w, floatingState);
            }
            if (isClassicRework(w)) {
                floatingState = weaponDrawState(w, this, true, true);
                floatingState.classic = slot.classic || classicState(this, w);
                floatingState.active = false;
            }
            if (isSisuFirearm(w)) {
                floatingState = weaponDrawState(w, this, true, true);
                floatingState.firearm = slot.firearm || sisuState(this, w);
                floatingState.active = false;
                applyWeaponPose(ctx, w, floatingState);
            }
            drawHeldWeapon(w, true, true, floatingState);
            ctx.restore();
        }
    };
});

DKBoot.add(38, "attack-dispatch", function () {
runtime.weapons.beforePlayerUpdate = function (p, step, now) {
        if (runtime.unfinishedLetter18 && typeof runtime.unfinishedLetter18.advancePlayer === 'function')
            runtime.unfinishedLetter18.advancePlayer(p);
        var ms = Math.max(0, step) * 1000 / 60;
        if (typeof ammo185Advance === 'function') {
            (p.ammo185StateList || []).forEach(function (s) { ammo185Advance(p, s, ms); });
            (p.floatingSlots || []).forEach(function (slot) { if (slot && slot.ammo185) ammo185Advance(p, slot.ammo185, ms); });
        }
        if (p.fantasyStates185) {
            Object.keys(p.fantasyStates185).forEach(function (key) {
                var s = p.fantasyStates185[key];
                s.recoil = Math.max(0, s.recoil - step * 0.085);
                s.toll = Math.max(0, s.toll - step * 0.03);
                s.rain = Math.max(0, s.rain - step * 0.04);
            });
        }
        if (p.fantasyStates184) {
            Object.keys(p.fantasyStates184).forEach(function (key) {
                var s = p.fantasyStates184[key];
                s.recoil = Math.max(0, s.recoil - step * 0.13);
                s.chamberPulse = Math.max(0, s.chamberPulse - step * 0.07);
                s.hatch = Math.max(0, s.hatch - step * 0.055);
                s.release = Math.max(0, s.release - step * 0.11);
            });
        }
        if (runtime.flail184 && typeof runtime.flail184.advancePlayer === 'function')
            runtime.flail184.advancePlayer(p, ms);
        if (typeof gun184Advance === 'function') {
            (p.gun184StateList || []).forEach(function (s) { gun184Advance(p, s, ms); });
            (p.floatingSlots || []).forEach(function (slot) { if (slot && slot.gun184) gun184Advance(p, slot.gun184, ms); });
        }
        if (typeof classicAdvanceState === 'function') {
            var firing = p._remoteInput19 ? !!p._remoteInput19.fire : (p === (mainPlayer || player) && !!(mouse.down || buttons.fire)), current = p.weapon;
            (p.classicStateList || []).forEach(function (s) {
                classicAdvanceState(p, s, ms, s.weapon === current && firing && !p.isDashing);
            });
            (p.floatingSlots || []).forEach(function (slot) { if (slot && slot.classic) classicAdvanceState(p, slot.classic, ms, true); });
            if (isClassicRework(current) && !(p.classicStates && p.classicStates.has(current))) {
                classicAdvanceState(p, classicState(p, current), ms, firing && !p.isDashing);
            }
        }
        if (typeof sisuAdvancePlayer === 'function') sisuAdvancePlayer(p, step);
    };

Player.prototype.reloadFirearm = function () {
        var w = this.weapon;
        if (!w) return false;
        if (typeof ammo185Is === 'function' && ammo185Is(w)) return ammo185Reload(this, w);
        if (typeof gun184Is === 'function' && gun184Is(w)) return gun184Reload(this, w);
        if (typeof isClassicMagazine === 'function' && isClassicMagazine(w)) return classicReload(this, w);
        return typeof isSisuFirearm === 'function' && isSisuFirearm(w) && sisuReload(this, w);
    };

Player.prototype.tryAttack = function (now) {
        var w = this.weapon;
        if (!w) return false;
        if (typeof isSisuFirearm === 'function' && isSisuFirearm(w))
            return sisuTryAttack(this, w, now);
        if (typeof gun184Is === 'function' && gun184Is(w))
            return gun184TryAttack(this, w, now);
        if (w.id === 'chainFlail' && runtime.flail184 && typeof runtime.flail184.tryAttack === 'function')
            return runtime.flail184.tryAttack(this, w, now);
        if (typeof ammo185Is === 'function' && ammo185Is(w)) {
            var ammoState = ammo185State(this, w);
            var queuedAmmoShots = 0;
            for (var qi = 0; qi < pendingShots.length; qi++) {
                if (pendingShots[qi] && pendingShots[qi].kind === 'gunImpact' && pendingShots[qi].weapon === w) queuedAmmoShots++;
            }
            if (ammoState.reloadRemaining > 0 || ammoState.ammo - queuedAmmoShots <= 0) {
                if (ammoState.ammo <= 0 && queuedAmmoShots === 0) ammo185Reload(this, w, ammoState);
                return false;
            }
        }
        var classic = typeof isClassicRework === 'function' && isClassicRework(w) ? classicState(this, w) : null;
        if (classic) {
            if (isClassicMagazine(w)) {
                if (classic.pumpRemaining > 0) return false;
                if (classic.reloadRemaining > 0) {
                    if (w.id === 'scattergun' && w.level < 3 && classic.ammo > 0) {
                        classic.reloadRemaining = 0;
                        classic.reloadStage = 'none';
                        classic.reloadProgress = 0;
                    } else return false;
                }
                if (classic.ammo <= 0) {
                    classicReload(this, w, classic);
                    return false;
                }
            }
            if (w.id === 'boomerangCog' && classic.cog && !classic.cog.dead) return false;
        }
        var savedRate = w.rate,
            beforeShot = this.lastShot;
        if (classic && w.id === 'starforgeMinigun') w.rate = savedRate * (3.5 - 2.5 * classic.spin);
        try {
            var rate = weaponAttackInterval(w) / this.attackRateMultiplier();
            if (now - this.lastShot < rate) return classic ? false : undefined;
            if (!this.spendMana(w.mana || 0)) return classic ? false : undefined;
            this.lastShot = attackDeadline18(this, now, rate);
            w.shots++;
            this.beginMemoryAttack();
            this.beginAttackAnimation(w, 1);
            var isSwingMelee19 = isMeleeSwingWeapon19(w);
            if (isSwingMelee19) this.meleeGuard = Math.max(this.meleeGuard, 18);
            var shotOwnerId19 = this.netId || (player && player.netId) || 'local';
            if (isSwingMelee19)
                pendingShots.push({
                    frames: Math.max(4, Math.min(9, this.attackAnimMax * 0.35)),
                    kind: 'meleeImpact',
                    ownerId: shotOwnerId19,
                    weapon: w,
                    angle: this.angle,
                });
            else if (w.category === 'GUN')
                pendingShots.push({
                    frames: Math.min(4, Math.max(2, this.attackAnimMax * 0.23)),
                    kind: 'gunImpact',
                    ownerId: shotOwnerId19,
                    weapon: w,
                    angle: this.angle,
                });
            else if (w.category === 'THROWN')
                pendingShots.push({
                    frames: this.attackAnimMax * (w.releasePoint || 0.34),
                    kind: 'thrownImpact',
                    ownerId: shotOwnerId19,
                    weapon: w,
                    angle: this.angle,
                    throwSerial185: (this.throwSerial185 = (this.throwSerial185 || 0) + 1),
                });
            else runtime.weapons.execute(this, w, { angle: this.angle, power: 1, burstIndex: 0 });
            if (w.burst)
                for (var i = 1; i < w.burst; i++)
                    pendingShots.push({
                        frames: (i * w.burstGap) / 16.67,
                        ownerId: shotOwnerId19,
                        weaponId: w.id,
                        level: w.level,
                        angle: this.angle,
                        index: i,
                    });
            if (w.category !== 'GUN') this.releasePrimedMemory();
            this.queueAttackEchoes(w, this.angle, 1);
            if (w.category === 'GUN' && this.passives.gunslinger) {
                this.gunTriggers++;
                if (this.gunTriggers % 5 === 0)
                    pendingShots.push({
                        frames: 4,
                        kind: 'gunSide',
                        ownerId: shotOwnerId19,
                        weaponId: w.id,
                        level: w.level,
                        angle: this.angle,
                        damage: w.damage * weaponLevelScale(w) * this.damageMultiplier() * 0.65,
                        color: w.color,
                        speed: w.speed || 15,
                    });
            }
            var recoil =
                w.handler === 'dryer' ||
                w.handler === 'blower' ||
                w.handler === 'vacuum' ||
                w.handler === 'bellows'
                    ? 0.65
                    : w.handler === 'sauce'
                      ? 0.9
                      : w.category === 'GUN'
                        ? Math.min(7, 1.4 + (w.damage || 0) * 0.16 + (w.count || 1) * 0.25)
                        : w.category === 'MELEE'
                          ? 0.6
                          : 1.4;
            if (w.category !== 'GUN' && w.category !== 'THROWN') {
                this.x = clamp(this.x - Math.cos(this.angle) * recoil, -ARENA_LIMIT, ARENA_LIMIT);
                this.y = clamp(this.y - Math.sin(this.angle) * recoil, -ARENA_LIMIT, ARENA_LIMIT);
            } else if (w.category === 'GUN') this.queuedGunRecoil = recoil;
            updateWeaponHUD();
        } finally {
            w.rate = savedRate;
        }
        return classic ? this.lastShot !== beforeShot : undefined;
    };

Player.prototype.releaseBow = function (now, chargeRatio) {
        var w = this.weapon;
        if (w.id === 'reedCrossbow' && runtime.flail184 && !runtime.flail184.state(this, w).loaded)
            return false;
        var rate = weaponAttackInterval(w) / this.attackRateMultiplier();
        if (now - this.lastShot < rate || !this.spendMana(w.mana || 0)) return;
        this.lastShot = attackDeadline18(this, now, rate);
        w.shots++;
        this.beginMemoryAttack();
        var power = 0.48 + clamp(chargeRatio, 0.1, 1) * 1.18;
        this.beginAttackAnimation(w, power);
        runtime.weapons.execute(this, w, {
            angle: this.angle,
            power: power,
            burstIndex: chargeRatio >= 0.92 ? 1 : 0,
        });
        this.releasePrimedMemory();
        this.queueAttackEchoes(w, this.angle, power);
        screenShake = chargeRatio >= 0.92 ? 4 : 2;
        updateWeaponHUD();
    };

Player.prototype.queueAttackEchoes = function (w, angle, power) {
        var echoOwnerId19 = this.netId || (player && player.netId) || 'local';
        if (this.echoSealTimer > 0)
            pendingShots.push({
                frames: 11,
                kind: 'attackEcho',
                ownerId: echoOwnerId19,
                throwSerial185: w.category === 'THROWN' ? this.throwSerial185 : null,
                weaponId: w.id,
                level: w.level,
                angle: angle,
                power: power || 1,
                scale: 0.85,
                color: w.color,
            });
        if (this.passives.spellEcho && w.category === 'MAGIC') {
            this.magicCasts++;
            if (this.magicCasts % 6 === 0)
                pendingShots.push({
                    frames: 16,
                    kind: 'attackEcho',
                    ownerId: echoOwnerId19,
                    weaponId: w.id,
                    level: w.level,
                    angle: angle,
                    power: power || 1,
                    scale: 0.55,
                    color: '#f4dfff',
                });
        }
    };

Player.prototype.fireWeapon = function (w, angle, power, burstIndex) {
        var p = this,
            result;
        if (
            typeof ammo185Is === 'function' &&
            ammo185Is(w) &&
            !(ammo185Execution && ammo185Execution.w === w)
        ) {
            var c = { angle: angle, power: power, burstIndex: burstIndex, floating: p !== player };
            result = ammo185Fire(p, w, c, function () {
                return fireWeaponVolleyBase(p, w, angle, power, burstIndex);
            });
        } else {
            result = fireWeaponVolleyBase(p, w, angle, power, burstIndex);
        }
        if (runtime.weaponAudio && typeof runtime.weaponAudio.onDirectFire === 'function')
            runtime.weaponAudio.onDirectFire(w, result);
        return result;
    };
});

/* === src/combat/player-combat.js === */
/* Player state, combat actions, and damage resolution */

/* --- src/engine/player.js --- */
/* engine/player.js — data, mechanics, and static art belong to this content family. */
'use strict';

function Player(x, y) {
        Entity.call(this, x, y, 12, '#e74c3c');
        this.maxHp = 10;
        this.hp = 10;
        this.maxArmor = 6;
        this.armor = 6;
        this.maxMana = 200;
        this.mana = 200;
        this.manaLastUseMs = -Infinity;
        this.manaShieldReadyAtMs = 0;
        this.baseSpeed = 4.5;
        this.inventory = [weaponCopy('rustPistol')];
        this.weaponIndex = 0;
        this.weapon = this.inventory[0];
        this.stats = {
            damage: 0,
            attackSpeed: 0,
            speed: 0,
            armor: 0,
            crit: 0.08,
            dodge: 0,
            luck: 0,
            manaRegen: 0,
            lifesteal: 0,
            coin: 0,
        };
        this.vampirismReadyAtMs = 0;
        this.passives = {};
        this.pacts = {};
        this.items = {};
        this.itemOrder = [];
        this.itemState = {};
        this.itemSpeedMultiplier = 1;
        this.activeSkills = {};
        this.activeCooldowns = {};
        this.active = null;
        this.activeLevel = 0;
        this.activeCooldown = 0;
        this.lastShot = 0;
        this.angle = 0;
        this.invuln = 0;
        this.switchLock = false;
        this.abilityLock = false;
        this.dashCooldownMax = 150;
        this.dashCooldown = 0;
        this.isDashing = false;
        this.dashTime = 0;
        this.dashVector = { x: 0, y: 0 };
        this.charge = 0;
        this.wasFiring = false;
        this.heat = 0;
        this.overheated = false;
        this.meleeGuard = 0;
        this.attackAnim = 0;
        this.attackAnimMax = 1;
        this.attackAnimKind = 'gun';
        this.attackSide = 1;
        this.resonance = 0;
        this.resonanceTimer = 0;
        this.resonanceKind = '';
        this.terrainSlow = 1;
        this.regenDelay = 0;
        this.regenTimer = 0;
        this.armorRegenDelay = 0;
        this.armorRegenTimer = 0;
        this.wardAngle = 0;
        this.berserk = 0;
        this.revived = false;
        this.rrTargetIds = [];
        this.rrTime = 0;
        this.rrDamageTick = 0;
        this.rrRetargetClock = 0;
        this.rrParticleClock = 0;
        this.rrActive = false;
        this.dashTrailClock = 0;
        this.wardDamageClock = 0;
        this.lastManaWarn = -9999;
        this.bladeHaloTimer = 0;
        this.bladeHaloAngle = 0;
        this.bladeHaloClock = 0;
        this.overclock = 0;
        this.echoSealTimer = 0;
        this.gunTriggers = 0;
        this.magicCasts = 0;
        this.grazeCount = 0;
        this.memoryProgress = {};
        this.memories = {};
        this.primeMemory = '';
        this.memoryAttackCount = 0;
        this.memoryPrimed = false;
        this.floatingSlots = [null, null, null, null];
        this.fateSeed18 = Math.floor(Math.random() * 4294967296) >>> 0;
    }

DKBoot.add(31, "player", function () {
Player.prototype = Object.create(Entity.prototype);

Player.prototype.constructor = Player;

Player.prototype.hasWeapon = function (id) {
        return this.inventory.some(function (w) {
            return w.id === id;
        });
    };

Player.prototype.getWeapon = function (id) {
        return this.inventory.find(function (w) {
            return w.id === id;
        });
    };

Player.prototype.resetRrharil = function () {
        this.rrTargetIds.length = 0;
        this.rrTime = 0;
        this.rrDamageTick = 0;
        this.rrRetargetClock = 0;
        this.rrParticleClock = 0;
        this.rrActive = false;
    };

Player.prototype.equipActiveSkill = function (id) {
        if (!this.activeSkills[id] || !ACTIVE_DEFS[id]) return false;
        this.active = id;
        this.activeLevel = this.activeSkills[id];
        this.activeCooldown = this.activeCooldowns[id] || 0;
        showToast(ACTIVE_DEFS[id].name + ' EQUIPPED', rarityColor(ACTIVE_DEFS[id].rarity));
        updateCooldownHUD();
        if (typeof sendLocalBuildUpdate === 'function') sendLocalBuildUpdate();
        return true;
    };

Player.prototype.weaponAmmoState = function (w) {
        w = w || this.weapon;
        if (!w) return null;
        if (typeof isSisuFirearm === 'function' && isSisuFirearm(w)) return sisuState(this, w);
        if (typeof isClassicMagazine === 'function' && isClassicMagazine(w)) return classicState(this, w);
        if (typeof gun184Is === 'function' && gun184Is(w)) return gun184State(this, w);
        if (typeof ammo185Is === 'function' && ammo185Is(w)) return ammo185State(this, w);
        return null;
    };

Player.prototype.formatWeaponSwapCallout = function (w) {
        w = w || this.weapon;
        if (!w) return '';
        var ammo = this.weaponAmmoState(w),
            ammoLabel = ammo && Number.isFinite(ammo.ammo) && Number.isFinite(ammo.capacity)
                ? ammo.ammo + '/' + ammo.capacity
                : '∞',
            levelLabel = 'LV ' + (w.level || 1);
        return w.name + ' · ' + ammoLabel + ' · ' + levelLabel;
    };

Player.prototype.switchWeapon = function () {
        var available = this.inventory.filter(function (w) {
            return !this.floatingSlots.some(function (slot) {
                return slot && slot.id === w.id;
            });
        }, this);
        if (available.length < 2) return;
        var previous = this.weapon;
        this.resetRrharil();
        this.weaponIndex = this.inventory.indexOf(
            available[(available.indexOf(this.weapon) + 1) % available.length],
        );
        this.weapon = this.inventory[this.weaponIndex];
        this.charge = 0;
        if (previous !== this.weapon && typeof ammo185Cancel === 'function')
            ammo185Cancel(this, previous);
        if (runtime.legendary184 && typeof runtime.legendary184.cancel === 'function')
            runtime.legendary184.cancel(this);
        var callout = this.formatWeaponSwapCallout(this.weapon);
        if (callout) addFloat(callout, this.x, this.y - 40, this.weapon.color || '#f1c40f');
        updateWeaponHUD();
    };

Player.prototype.assignFloating = function (slotIndex, id) {
        if (slotIndex < 0 || slotIndex >= 4) return false;
        var weapon = id ? this.getWeapon(id) : null;
        if (id && !weapon) return false;
        var previousManual = this.weapon;
        var previous = this.floatingSlots[slotIndex],
            oldId = previous && previous.id;
        if (oldId === id) {
            this.floatingSlots[slotIndex] = null;
            if (typeof ammo185Cancel === 'function') ammo185Cancel(this, previousManual);
        if (runtime.legendary184 && typeof runtime.legendary184.cancel === 'function')
            runtime.legendary184.cancel(this);
            renderInventory();
            updateWeaponHUD();
            return true;
        }
        if (weapon === this.weapon) {
            var replacement = this.inventory.find(function (w) {
                return (
                    w !== weapon &&
                    !this.floatingSlots.some(function (s, i) {
                        return i !== slotIndex && s && s.id === w.id;
                    })
                );
            }, this);
            if (!replacement) {
                showToast('KEEP ONE MANUAL WEAPON', '#f1c40f');
                return false;
            }
            this.resetRrharil();
            this.weapon = replacement;
            this.weaponIndex = this.inventory.indexOf(replacement);
            this.charge = 0;
        }
        for (var i = 0; i < 4; i++)
            if (i !== slotIndex && this.floatingSlots[i] && this.floatingSlots[i].id === id)
                this.floatingSlots[i] = null;
        this.floatingSlots[slotIndex] = weapon
            ? {
                  id: id,
                  cooldown: slotIndex * 8,
                  phase: 'idle',
                  timer: 0,
                  windup: 0,
                  angle: this.angle,
                  recoil: 0,
                  lunge: 0,
                  lungeTarget: 0,
                  shots: 0,
                  targetId: 0,
              }
            : null;
        if (typeof ammo185Cancel === 'function') ammo185Cancel(this, previousManual);
        if (runtime.legendary184 && typeof runtime.legendary184.cancel === 'function')
            runtime.legendary184.cancel(this);
        renderInventory();
        updateWeaponHUD();
        if (shopMode && typeof renderShop === 'function') renderShop();
        if (typeof sendLocalBuildUpdate === 'function') sendLocalBuildUpdate();
        return true;
    };

Player.prototype.equipManual = function (w) {
        if (!w) return;
        var previous = this.weapon;
        for (var i = 0; i < 4; i++)
            if (this.floatingSlots[i] && this.floatingSlots[i].id === w.id) this.floatingSlots[i] = null;
        this.resetRrharil();
        this.weaponIndex = this.inventory.indexOf(w);
        this.weapon = w;
        this.charge = 0;
        if (previous !== this.weapon && typeof ammo185Cancel === 'function')
            ammo185Cancel(this, previous);
        if (runtime.legendary184 && typeof runtime.legendary184.cancel === 'function')
            runtime.legendary184.cancel(this);
        updateWeaponHUD();
        renderInventory();
        if (shopMode && typeof renderShop === 'function') renderShop();
        if (typeof sendLocalBuildUpdate === 'function') sendLocalBuildUpdate();
    };
});

/* --- src/combat/player.js --- */
/* combat/player.js — data, mechanics, and static art belong to this content family. */
'use strict';

function mana185CanRegenerate(p) {
    return !Number.isFinite(p.manaLastUseMs) || gameTimeMs - p.manaLastUseMs + 1e-6 >= GAME_DATA.game.combat.manaRecoveryDelayMs;
}

function sweptProjectile18(b) {
    return !!(b.friendly && !b.ballistic && WEAPON_DEFS[b.sourceId]);
}

function isLegendaryChannelWeapon185(w) {
    return !!(w && (w.handler === 'veiledEye184' || w.handler === 'crimsonLaser185' || w.handler === 'cobaltLaser185'));
}

function integratePlayerMovement(member, dx, dy, step) {
    if (!member) return;
    if (member.isDashing) {
        member.x += member.dashVector.x * step;
        member.y += member.dashVector.y * step;
        member.dashTime -= step;
        if (member.dashTime <= 0) member.isDashing = false;
    } else if (dx || dy) {
        var len = Math.hypot(dx, dy) || 1;
        var move = member.baseSpeed * (1 + member.stats.speed) * (member.terrainSlow || 1) * (member.itemSpeedMultiplier || 1) * (member.voidPhaseTimer20 > 0 ? 1.35 : 1) * (member.hearthWarmthTimer20 > 0 ? 1.14 : 1) * (member.glacierGlideTimer20 > 0 ? 1.26 : 1) * weaponMovementFactor19(member);
        member.x += (dx / len) * move * step;
        member.y += (dy / len) * move * step;
    }
    if (member.kvx20 || member.kvy20) {
        member.x += (member.kvx20 || 0) * step;
        member.y += (member.kvy20 || 0) * step;
        var pKbFriction = Math.pow(0.84, step);
        member.kvx20 *= pKbFriction;
        member.kvy20 *= pKbFriction;
        if (Math.abs(member.kvx20) + Math.abs(member.kvy20) < 0.08) {
            member.kvx20 = 0;
            member.kvy20 = 0;
        }
    }
    member.resolveObstacles();
    member.x = clamp(member.x, -ARENA_LIMIT, ARENA_LIMIT);
    member.y = clamp(member.y, -ARENA_LIMIT, ARENA_LIMIT);
}

DKBoot.add(33, "player-update", function () {
Player.prototype.update = function (step, now, inputOverride) {
        if (runtime.skills && typeof runtime.skills.beforePlayerUpdate === 'function')
            runtime.skills.beforePlayerUpdate(this, step, now);
        if (runtime.weapons && typeof runtime.weapons.beforePlayerUpdate === 'function')
            runtime.weapons.beforePlayerUpdate(this, step, now);

        recoverAccessoryDash(this, step);
        var x0 = this.x,
            y0 = this.y,
            wasDash = this.isDashing;
        this.terrainSlow = 1;
        if (this.chronoHexTimer185 > 0) {
            this.chronoHexTimer185 = Math.max(0, this.chronoHexTimer185 - step);
            this.terrainSlow = Math.min(this.terrainSlow, 0.72);
        }
        if (inSnowbank(this.x, this.y) && !(this.hearthWarmthTimer20 > 0)) this.terrainSlow = Math.min(this.terrainSlow, 0.88);
        this._remoteInput19 = inputOverride || null;
        runtime.items.update(this, step);
        var dx = 0,
            dy = 0,
            wantSwitch = false,
            wantAbility = false,
            wantDash = false,
            wantFire = false;
        if (inputOverride) {
            dx = Number(inputOverride.dx) || 0;
            dy = Number(inputOverride.dy) || 0;
            wantSwitch = !!inputOverride.switch;
            wantAbility = !!inputOverride.ability;
            wantDash = !!inputOverride.dash;
            wantFire = !!inputOverride.fire;
        } else {
            if (keys.w) dy -= 1;
            if (keys.s) dy += 1;
            if (keys.a) dx -= 1;
            if (keys.d) dx += 1;
            if (joystick.active) {
                dx = joystick.x;
                dy = joystick.y;
            }
            wantSwitch = !!(keys.q || buttons.switch);
            wantAbility = !!(keys.e || buttons.ability);
            wantDash = !!(keys.space || buttons.dash);
            wantFire = !!(mouse.down || buttons.fire);
        }

        if (wantSwitch) {
            if (!this.switchLock) {
                this.switchWeapon();
                this.switchLock = true;
            }
        } else this.switchLock = false;
        if (wantAbility) {
            if (!this.abilityLock) {
                this.useActive();
                this.abilityLock = true;
            }
        } else this.abilityLock = false;

        if (this.dashCooldown > 0) this.dashCooldown -= step;
        var memoryClock = this.primeMemory === 'SECOND HAND' ? 1.08 : 1;
        var ownedActives = Object.keys(this.activeCooldowns);
        for (var aci = 0; aci < ownedActives.length; aci++) {
            var activeId = ownedActives[aci];
            this.activeCooldowns[activeId] = Math.max(
                0,
                (this.activeCooldowns[activeId] || 0) - step * memoryClock,
            );
        }
        this.activeCooldown = this.active ? this.activeCooldowns[this.active] || 0 : 0;
        if (this.invuln > 0) this.invuln -= step;
        if (this.berserk > 0) this.berserk -= step;
        if (this.overclock > 0) this.overclock -= step;
        if (this.echoSealTimer > 0) this.echoSealTimer -= step;
        if (this.bladeHaloTimer > 0) {
            this.bladeHaloTimer -= step;
            this.updateBladeHalo(step);
        }
        if (this.meleeGuard > 0) this.meleeGuard -= step;
        if (this.isDashing) this.dashConduitGrace19 = 6;
        else if (this.dashConduitGrace19 > 0) this.dashConduitGrace19 = Math.max(0, this.dashConduitGrace19 - step);
        if (this.solarTemperTimer > 0) this.solarTemperTimer = Math.max(0, this.solarTemperTimer - step);
        if (this.voidPhaseTimer20 > 0) this.voidPhaseTimer20 = Math.max(0, this.voidPhaseTimer20 - step);
        if (this.voidPhaseCooldown20 > 0) this.voidPhaseCooldown20 = Math.max(0, this.voidPhaseCooldown20 - step);
        if (this.hearthWarmthTimer20 > 0) this.hearthWarmthTimer20 = Math.max(0, this.hearthWarmthTimer20 - step);
        if (this.glacierGlideTimer20 > 0) this.glacierGlideTimer20 = Math.max(0, this.glacierGlideTimer20 - step);
        if (this.glacierGlideSfxCd20 > 0) this.glacierGlideSfxCd20 = Math.max(0, this.glacierGlideSfxCd20 - step);
        if (this.attackAnim > 0) this.attackAnim = Math.max(0, this.attackAnim - step);
        if (this.resonanceTimer > 0) {
            this.resonanceTimer = Math.max(0, this.resonanceTimer - step);
            if (this.resonanceTimer === 0) {
                this.resonanceKind = '';
                showToast('RESONANCE FADED', '#aaa');
            }
        }
        this.wardAngle += 0.035 * step;

        var dashHeld = wantDash;
        if (dashHeld && !this.dashInputLock) {
            if (this.requestDash) this.requestDash(dx, dy);
            else if (!this.isDashing && (this.canDash ? this.canDash() : this.dashCooldown <= 0))
                this.startDash(dx, dy);
        }
        this.dashInputLock = dashHeld;
        var dashingNow = this.isDashing;
        integratePlayerMovement(this, dx, dy, step);
        if (dashingNow) {
            addParticles(
                this.x,
                this.y,
                this.passives.dashCapacitor ? '#9be7ff' : (this.arsenalLastDashKind === 'cloud' ? '#dff6ff' : '#e74c3c'),
                1,
                1.5,
            );
            if (this.passives.dashCapacitor) {
                this.lightningDashFollow185 = Math.max(this.lightningDashFollow185 || 0, 30);
            }
        }
        if (this.passives.dashCapacitor || (this.lightningWake185 && this.lightningWake185.length)) {
            if (!this.lightningWake185) this.lightningWake185 = [];
            var wake = this.lightningWake185;
            if ((this.lightningDashFollow185 || 0) > 0) {
                this.lightningDashFollow185 = Math.max(0, this.lightningDashFollow185 - step);
                var lastNode = wake.length ? wake[wake.length - 1] : null;
                if (!lastNode || Math.hypot(this.x - lastNode.x, this.y - lastNode.y) >= 7) {
                    wake.push({ x: this.x, y: this.y, life: 1, maxFrames: 32, seed: (Math.random() * 1000) | 0 });
                    if (wake.length > 18) wake.shift();
                }
                var pulsePeriod = this.isDashing ? 2.8 : 5.5;
                if (intervalElapsed(this, 'dashTrailClock', step, pulsePeriod)) {
                    var zapDmg = 2.5 * this.damageMultiplier();
                    var struckAny = false;
                    for (var lei = 0; lei < enemies.length; lei++) {
                        var le = enemies[lei];
                        if (!le || le.dead || le.hidden) continue;
                        var nearPlayer = Math.hypot(le.x - this.x, le.y - this.y) <= le.radius + 68;
                        var nearWake = false;
                        var arcOrigin = { x: this.x, y: this.y };
                        if (!nearPlayer) {
                            for (var wi = 0; wi < wake.length; wi++) {
                                if (Math.hypot(le.x - wake[wi].x, le.y - wake[wi].y) <= le.radius + 50) {
                                    nearWake = true;
                                    arcOrigin = { x: wake[wi].x, y: wake[wi].y };
                                    break;
                                }
                            }
                        }
                        if (nearPlayer || nearWake) {
                            damageEnemy(le, zapDmg, {
                                status: 'shock',
                                stun: 8,
                                direct: false,
                                sourceId: 'dashCapacitor',
                                silent: struckAny
                            });
                            addLightning([arcOrigin, { x: le.x, y: le.y }, { x: this.x, y: this.y }], '#74b9ff');
                            addParticles(le.x, le.y, '#c7f5ff', 3, 2.4);
                            struckAny = true;
                        }
                    }
                    if (struckAny) sfx('lightning');
                }
            }
            for (var wki = wake.length - 1; wki >= 0; wki--) {
                wake[wki].life -= step / (wake[wki].maxFrames || 32);
                if (wake[wki].life <= 0) wake.splice(wki, 1);
            }
        }
        this.updateSisuAim(step, dx, dy, inputOverride && isFinite(inputOverride.angle) ? Number(inputOverride.angle) : null);

        var firing = wantFire;
        if (isSisuFirearm(this.weapon)) {
            this.updateFirearmInput(firing, step, now);
        } else if (this.weapon.handler === 'rrharil') {
            this.updateRrharil(firing && !this.isDashing, step);
        } else if (isLegendaryChannelWeapon185(this.weapon) && runtime.legendary184) {
            runtime.legendary184.updateChannel(this, this.weapon, !!(firing && !this.isDashing), step);
        } else if (this.weapon.id === 'voidSword' && typeof this.updateVoidSwordInput20 === 'function') {
            this.updateVoidSwordInput20(firing, step, now);
        } else if (this.weapon.id === 'reedCrossbow') {
            this.updateReedInput184(firing && !this.isDashing, step, now);
        } else if (this.weapon.charge) {
            if (firing && !this.isDashing) {
                this.charge = Math.min(this.weapon.charge, this.charge + (1000 / 60) * step);
                var bowRate = weaponAttackInterval(this.weapon) / this.attackRateMultiplier();
                if (this.charge >= this.weapon.charge && now - this.lastShot >= bowRate) {
                    this.releaseBow(now, 1);
                    this.charge = 0;
                }
            } else if (this.charge > 0) {
                if (this.wasFiring && this.charge > 80) this.releaseBow(now, this.charge / this.weapon.charge);
                this.charge = 0;
            }
        } else if (firing && !this.isDashing) {
            for (var n = 0; n < 32; n++) {
                var beforeShot = this.lastShot;
                this.tryAttack(now);
                if (beforeShot === this.lastShot) break;
            }
        }
        if (this.weapon.handler !== 'rrharil' && this.rrActive) this.resetRrharil();
        if (!isLegendaryChannelWeapon185(this.weapon) && runtime.legendary184) runtime.legendary184.cancel(this);
        this.wasFiring = firing;

        this.heat = this.firearm ? this.firearm.heat : 0;
        this.overheated = this.firearm ? this.firearm.heat >= 0.85 : false;

        if (!this.rrActive && mana185CanRegenerate(this)) {
            var manaRate =
                0.052 *
                (1 + this.stats.manaRegen) *
                (this.passives.calmMind ? 1.45 : 1) *
                (this.overclock > 0 ? 3.2 : 1);
            this.mana = Math.min(this.maxMana, this.mana + manaRate * step);
        }
        if (this.hp < this.maxHp) {
            if (this.regenDelay > 0) this.regenDelay -= step;
            else {
                this.regenTimer += step;
                if (this.regenTimer >= 480) {
                    this.hp = Math.min(this.maxHp, this.hp + 1);
                    this.regenTimer = 0;
                    addFloat('+1', this.x, this.y - 28, '#2ecc71');
                }
            }
        }
        this.updateArmorRegen(step);
        this.updateFloating(step);
        this.updateWard(step);
        if (this === (mainPlayer || player)) updateCooldownHUD();
        finishAccessoryDashEffects(this, x0, y0, wasDash, step);
        flushAccessoryDashBuffer(this, step);
        var s = accessoryDashState(this);
        this.dashCooldown = s.charges > 0 ? 0 : s.recharge;
        updateExpansionWhips(this, step);
        updateExpansionMinions(this, step);
        if (arsenalTrial && mana185CanRegenerate(this))
            this.mana = Math.min(this.maxMana, this.mana + 0.45 * step);

        if (runtime.legendaryAudio184 && typeof runtime.legendaryAudio184.observePlayer === 'function')
            runtime.legendaryAudio184.observePlayer(this);
        if (this === (mainPlayer || player) && typeof syncSisuAmmoHUD === 'function') syncSisuAmmoHUD();
        if (runtime.skills && typeof runtime.skills.afterPlayerUpdate === 'function')
            runtime.skills.afterPlayerUpdate(this, step, now);
    };

Player.prototype.updateArmorRegen = function (step) {
        if (this.armor >= this.maxArmor) return;
        if (this.armorRegenDelay > 0) {
            this.armorRegenDelay = Math.max(0, this.armorRegenDelay - step);
            return;
        }
        this.armorRegenTimer += step;
        if (this.armorRegenTimer >= 240) {
            this.armor = Math.min(this.maxArmor, this.armor + 1);
            this.armorRegenTimer = 0;
            addFloat('+1 ARMOR', this.x, this.y - 42, '#bfe5f2');
        }
    };

/* player-stats */
Player.prototype.damageMultiplier = function () {
        var runScale = this.runModifiers185 && Number.isFinite(this.runModifiers185.weaponDamagePct)
            ? clamp(this.runModifiers185.weaponDamagePct / 100, 0.25, 5)
            : 1;
        return (
            (1 + this.stats.damage) *
            (this.itemDamageMultiplier || 1) *
            (this.berserk > 0 ? 1.55 : 1) *
            (this.resonanceTimer > 0 ? 1.12 : 1) *
            (this.skillAttackScale19 || 1) *
            runScale
        );
    };

Player.prototype.attackRateMultiplier = function () {
        var runRate = this.runModifiers185 && Number.isFinite(this.runModifiers185.attackSpeedPct)
            ? clamp(this.runModifiers185.attackSpeedPct / 100, 0.5, 3)
            : 1;
        return (
            (1 + this.stats.attackSpeed) *
            (this.berserk > 0 ? 1.65 : 1) *
            (this.overclock > 0 ? 1.85 : 1) *
            (this.solarTemperTimer > 0 ? 1.28 : 1) *
            (this.voidPhaseTimer20 > 0 ? 1.20 : 1) *
            (this.hearthWarmthTimer20 > 0 ? 1.12 : 1) *
            (this.primeMemory === 'SECOND HAND' ? 1.08 : 1) *
            (this.weapon && this.weapon.category === 'WHIP' && this.jungleFury > 0 ? 1.12 : 1) *
            runRate
        );
    };
});

DKBoot.add(36, "mana", function () {
Player.prototype.spendMana = function (amount) {
        if (!(amount > 0)) return true;
        if (this.mana + 0.01 < amount) {
            if (gameTimeMs - this.lastManaWarn > 700) {
                this.lastManaWarn = gameTimeMs;
                showToast('NOT ENOUGH MANA', '#3498db');
            }
            return false;
        }
        this.mana -= amount;
        this.manaLastUseMs = gameTimeMs;
        return true;
    };
});

DKBoot.add(40, "dash", function () {
Player.prototype.canDash = function () {
        return !this.isDashing && accessoryDashState(this).charges > 0;
    };

Player.prototype.getDashStatus = function () {
        var s = accessoryDashState(this);
        return {
            charges: s.charges,
            max: s.max,
            recharge: s.recharge,
            rechargeMax: s.rechargeMax,
            nextKind: s.chainUsed === 0 ? 'normal' : 'cloud',
            chainUsed: s.chainUsed,
            buffered: !!this.arsenalDashBuffer,
            readyFlash: s.readyFlash || 0,
        };
    };

Player.prototype.requestDash = function (dx, dy) {
        var s = accessoryDashState(this),
            moving = !!(dx || dy),
            aim = this.angle || 0;
        var vector = {
            dx: moving ? Number(dx) || 0 : Math.cos(aim),
            dy: moving ? Number(dy) || 0 : Math.sin(aim),
        };
        if (this.canDash()) {
            this.arsenalDashBuffer = null;
            return this.startDash(vector.dx, vector.dy);
        }
        if ((this.isDashing && s.charges > 0) || (s.recharge > 0 && s.recharge <= 10)) {
            this.arsenalDashBuffer = { dx: vector.dx, dy: vector.dy, frames: 10 };
            return true;
        }
        return false;
    };

Player.prototype.startDash = function (dx, dy) {
        if (!this.canDash()) return false;
        var s = accessoryDashState(this),
            kind = s.chainUsed === 0 ? 'normal' : 'cloud';
        if (kind === 'normal') s.recharge = s.rechargeMax;
        s.readyFlash = 0;
        s.chainUsed++;
        s.charges = Math.max(0, s.max - s.chainUsed);

        this.isDashing = true;
        this.dashCooldown = this.dashCooldownMax;
        this.dashTime = 12;
        this.invuln = Math.max(this.invuln, 16);
        var a = dx || dy ? Math.atan2(dy, dx) : this.angle;
        this.dashVector = { x: Math.cos(a) * 16, y: Math.sin(a) * 16 };
        addParticles(this.x, this.y, this.passives.dashCapacitor ? '#b8f2ff' : '#fff', 10, 4);
        screenShake = 3;
        if (this.passives.dashCapacitor) {
            this.lightningDashFollow185 = 36;
            if (!this.lightningWake185) this.lightningWake185 = [];
            this.lightningWake185.push({ x: this.x, y: this.y, life: 1, maxFrames: 34, seed: (Math.random() * 1000) | 0 });
            sfx('lightningDash');
        } else {
            sfx('dash');
        }
        this.dashCooldown = s.charges > 0 ? 0 : s.recharge;
        this.arsenalDashSerial = (this.arsenalDashSerial || 0) + 1;
        this.arsenalLastDashKind = kind;
        this.arsenalDashLastX = this.x;
        this.arsenalDashLastY = this.y;
        if (kind === 'cloud') {
            var cloudAngle = Math.atan2(this.dashVector.y, this.dashVector.x);
            runtime.effects.spawn({
                type: 'arsenalCloudDashBurst',
                x: this.x - Math.cos(cloudAngle) * 12,
                y: this.y - Math.sin(cloudAngle) * 12 + 8,
                angle: cloudAngle,
                life: 1,
                radius: 80,
            });
            addParticles(this.x, this.y, '#e7f8ff', 9, 3);
            addFloat('CLOUD ' + (s.chainUsed - 1) + '/' + (s.max - 1), this.x, this.y - 43, '#c4eeff');
            sfx('cloud');
        }
        if (hasAccessory(this, 'frogLeg')) {
            this.dashVector.x *= 1.15;
            this.dashVector.y *= 1.15;
            addRing(this.x, this.y, '#b2ff9d', 34, 3);
        }
        if (hasAccessory(this, 'blizzardBottle')) {
            var bz = accessoryState(this, 'blizzardBottle');
            bz.dashSerial = this.arsenalDashSerial;
            bz.drops = 0;
            bz.nextDrop = 0;
            spawnCloudPuff(this.x, this.y, '#b4eeff');
        }
        if (hasAccessory(this, 'sandstormBottle')) {
            var ss = accessoryState(this, 'sandstormBottle');
            if (!(ss.cooldown > 0)) {
                ss.spinning = 16;
                ss.cooldown = 240;
                this.dashTime += 3;
                addRing(this.x, this.y, '#ffd281', 82, 3);
            }
        }
        return true;
    };
});

DKBoot.add(137, "mana-recovery", function () {
runtime.mana185 = {
    delayMs: GAME_DATA.game.combat.manaRecoveryDelayMs,
    shieldCost: 40,
    shieldCooldownMs: 6000,
    shieldAbsorption: 0.5,
    shieldMaxAbsorption: 2,
    snapshot: function (p) {
        p = p || player;
        if (!p) return null;
        return {
            mana: p.mana,
            maxMana: p.maxMana,
            lastUseMs: Number.isFinite(p.manaLastUseMs) ? p.manaLastUseMs : null,
            regenerationDelayMs: Number.isFinite(p.manaLastUseMs) ? Math.max(0, GAME_DATA.game.combat.manaRecoveryDelayMs - (gameTimeMs - p.manaLastUseMs)) : 0,
            regenerating: !p.rrActive && mana185CanRegenerate(p),
            shieldReady: gameTimeMs + 1e-6 >= (p.manaShieldReadyAtMs || 0),
            shieldCooldownMs: Math.max(0, (p.manaShieldReadyAtMs || 0) - gameTimeMs),
        };
    },
    spend: function (amount) { return player ? player.spendMana(amount) : false; }
};
});

DKBoot.add(151, "time-balance", function () {
(function () {
    function cosmetic(fn) {
        return function () {
            var random = Math.random; Math.random = visualRandom18;
            try { return fn.apply(this, arguments); }
            finally { Math.random = random; }
        };
    }
    addParticles = cosmetic(addParticles); addFloat = cosmetic(addFloat);
    addRing = cosmetic(addRing); addBeam = cosmetic(addBeam);
    addDarkBloom = cosmetic(addDarkBloom); addWeaponFlash = cosmetic(addWeaponFlash);
    addImpactFlash = cosmetic(addImpactFlash); pushEffect = cosmetic(pushEffect);
    sisuEjectBrass = cosmetic(sisuEjectBrass); sfx = cosmetic(sfx);
    sisuGunSound = cosmetic(sisuGunSound);
    sisuBallisticImpact = cosmetic(sisuBallisticImpact);
    runtime.time18 = {
        advance: advanceTime18, reset: resetTime18,
        snapshot: function () { return { elapsedMs: gameTimeMs, remainderMs: timeRemainder18,
            steps: timeSteps18, integrationMs: TIME_STEP18 }; }
    };
    var manaSnapshot = runtime.mana185.snapshot;
    runtime.mana185.snapshot = function () {
        var value = manaSnapshot.apply(this, arguments);
        if (!value) return value;
        value.regenerationDelayMs = Math.round(value.regenerationDelayMs * 1e6) / 1e6;
        value.shieldCooldownMs = Math.round(value.shieldCooldownMs * 1e6) / 1e6;
        return value;
    };

    // Emitters keep their native magazines, sounds, identities and hit callbacks.
    Object.keys(runtime.content.weaponHandlers).forEach(function (id) {
        var handler = runtime.content.weaponHandlers[id];
        if (typeof handler.configureProjectile !== 'function') return;
        var configure = handler.configureProjectile;
        handler.configureProjectile = function (p, w, o, c) {
            configure.apply(this, arguments);
            if (!o.ballistic && Math.hypot((o.x == null ? p.x : o.x) - p.x, (o.y == null ? p.y : o.y) - p.y) < 100) {
                o.throwFirstX185 = p.x; o.throwFirstY185 = p.y;
            }
            if (w.id === 'glassNeedler') o.shatterPower18 = weaponLevelScale(w) * (c && c.power || 1) * (w.damage / WEAPON_DEFS.glassNeedler.damage);
        };
    });
    runtime.defineWeapon('ricochetRevolver', { damage: 7, reloadMs: 1200,
        desc: 'Six rounds; R reloads in 1.2 seconds. Stone banks add 12% damage per bounce. Reliable contact at any range.' });
    runtime.defineWeapon('glassNeedler', { rarity: 'rare',
        desc: '24 crystal needles per magazine; R reloads. Every third embedded needle shatters nearby foes. Needle and shatter damage both grow with upgrades.' });
    // Crowd-control spells retain their effects; fewer casts are lost to costs.
    runtime.defineWeapon('rainmaker', { damage: 6, mana: 9,
        desc: 'Nine mana gathers two bright stormclouds. Six freezing splashes cover the aim point and nearby foes.' });
    runtime.defineWeapon('graveBell', { mana: 9,
        desc: 'Nine mana releases two spectral tolls. Their shared damage and shock pass through walls in a wide circle.' });
    runtime.defineWeapon('stormGrimoire', { damage: 10.5, mana: 7,
        desc: 'Seven mana drives a five-target forked lightning rite. Critical arcs stun briefly.' });
    runtime.defineWeapon('chronoCannon', { mana: 15,
        desc: 'Fifteen mana bursts into a large time field that slows enemies and hostile shots.' });
    runtime.defineWeapon('cathedralOrgan', { damage: 30, mana: 14,
        desc: 'Fourteen mana plays three powerful widening stained-glass waves through the aim cone.' });
    // Astral Choir remains an expensive mythical burst, measured at its real range.
    runtime.balance18 = { version: '1.8.5', timeBased: true, fixedIntegrationMs: TIME_STEP18,
        changes: { rustPistolDamage: 4, ricochetDamage: 7, ricochetReloadMs: 1200,
            rainmakerMana: 9, graveBellMana: 9, stormGrimoireMana: 7,
            rainmakerDamage: 6, stormGrimoireDamage: 10.5, cathedralOrganDamage: 30,
            chronoCannonMana: 15, cathedralOrganMana: 14, criticalChance: .08,
            glassNeedlerRarity: 'rare', criticalMultiplier: 3, manaRecoveryDelayMs: 2500 } };
    // Developer stepping uses the same production simulation, without wave UI.
    window.DK_DEBUG.qaAdvanceTime18 = function (ms) {
        advanceTime18(ms, { force: true, world: false, pickups: false, unlimitedSteps: true });
        renderTime18(); return this.qaSnapshot();
    };
    window.DK_DEBUG.qaStep = function (count) {
        return this.qaAdvanceTime18((count || 1) * TIME_STEP18);
    };
})();
});

/* --- src/combat/attack-damage.js --- */
/* combat/attack-damage.js — data, mechanics, and static art belong to this content family. */
'use strict';

function chainLightning(origin, first, damage, jumps, color, stun) {
        var points = [{ x: origin.x, y: origin.y }];
        var hit = {};
        var target = first;
        for (var i = 0; i < jumps && target; i++) {
            hit[target.id] = true;
            points.push({ x: target.x, y: target.y });
            damageEnemy(target, damage * Math.pow(0.82, i), {
                status: 'shock',
                stun: stun && chance(0.25) ? 24 : 0,
                direct: true,
            });
            target = closestEnemy(target.x, target.y, 240 + i * 20, hit);
        }
        addLightning(points, color);
        sfx('lightning');
    }

function applyStatus(e, status, chrono) {
        return runtime.status.apply(e, status, { chrono: chrono });
    }

function applyVampirismHealing(p, amount, now) {
        if (!(amount > 0) || !(p.stats.lifesteal > 0) || p.hp >= p.maxHp || now < (p.vampirismReadyAtMs || 0)) return 0;
        var before = p.hp;
        p.hp = Math.min(p.maxHp, p.hp + amount * p.stats.lifesteal);
        p.vampirismReadyAtMs = now + GAME_DATA.game.combat.vampirismCooldownMs;
        return p.hp - before;
    }

function damageEnemy(e, amount, opts) {
        opts = opts || {};
        if (!e || e.dead) return;
        if (e.hidden && !opts.fromPeer) {
            if (!opts.silent) addFloat('BURROW', e.x, e.y - 18, '#62c370');
            return;
        }

        var fromPeerPrecomputed = !!opts.fromPeer;
        if (!fromPeerPrecomputed && currentBiome && currentBiome.hazard === 'catacomb' && e.catacombLit20) {
            amount *= 1.2;
        }
        var source = WEAPON_DEFS[opts.sourceId],
            isMinion = !!(source && source.summonKind),
            burst = !fromPeerPrecomputed && isMinion && e.summonTagTime > 0 && e.firecrackerBrand,
            bloom =
                !fromPeerPrecomputed &&
                isMinion &&
                e.summonTagTime > 0 &&
                e.summonTagKind === 'snapthorn' &&
                !(e.briarBloomCooldown > 0);
        if (!fromPeerPrecomputed && isMinion && e && e.summonTagTime > 0) {
            amount += (e.summonTagDamage || 0) * (source.summonKind === 'blade' ? 0.67 : 1);
            if (burst) {
                e.firecrackerBrand = false;
                amount *= 2.75;
            }
        }
        if (bloom) {
            e.briarBloomCooldown = 26;
            e.briarBloomPulse = 24;
            e.briarBloomCount = (e.briarBloomCount || 0) + 1;
        }
        var baseAmount = burst ? amount / 2.75 : amount,
            atX = e && e.x,
            atY = e && e.y;
        var meleeSource = opts.sourceId && WEAPON_DEFS[opts.sourceId];
        if (
            !fromPeerPrecomputed &&
            e &&
            !e.dead &&
            !e.hidden &&
            e.oathTime > 0 &&
            opts.direct &&
            opts.oathEligible !== false &&
            meleeSource &&
            meleeSource.category === 'MELEE'
        ) {
            amount += e.oathBonus || 6;
            e.oathBonus = 0;
            e.oathTime = 0;
            arsenalImpact(e.x, e.y, 'oath', '#ffe2a0', 54);
            addFloat('OATH FULFILLED', e.x, e.y - e.radius - 18, '#ffe8ac');
            sfx('oath');
        }
        if (!fromPeerPrecomputed && source && typeof source.beforeDamage === 'function') {
            var adjusted = source.beforeDamage(e, amount, opts);
            if (Number.isFinite(adjusted) && adjusted >= 0) amount = adjusted;
        }
        var appliedAmount = amount,
            ballisticHit = !!(opts.ballistic || (source && source.firearm));
        if (!fromPeerPrecomputed) {
            if (player.passives.executioner && e.hp / e.maxHp <= 0.25) appliedAmount *= 1.4;
            if (e.rift > 0 && opts.status) appliedAmount *= 1.28;
            if (player.pacts.glassOath) appliedAmount *= 1.32;
        }
        var poppedBubble185 = false;
        if (e.bubbleWard && e.bubbleTimer > 0 && opts.direct) {
            if (!fromPeerPrecomputed) appliedAmount *= 0.1;
            e.bubbleWard = false;
            e.bubbleTimer = 0;
            poppedBubble185 = true;
        }
        if (player && (opts.direct || opts.ownerId || !e._lastHitBy)) {
            e._lastHitBy = opts.ownerId || player.netId || (player === mainPlayer ? 'local' : '');
        }
        var beforeHp19 = e.hp;
        e.hp -= appliedAmount;
        if (networkRole !== 'guest' && e.kind === 'splitter' && !e.splitHalfDone && e.hp > 0 && e.hp <= e.maxHp * 0.5) {
            e.splitHalfDone = true;
            var midShard = new Enemy(e.x + rand(-14, 14), e.y + rand(-14, 14), 'shardling', { elite: false });
            midShard.elite = false;
            midShard.maxHp *= 0.72;
            midShard.hp = midShard.maxHp;
            enemies.push(midShard);
            enemyGridReady = false;
            addRing(e.x, e.y, '#bcefff', 48, 3);
        }
        e.flash = ballisticHit ? 3 : 5;
        if (ballisticHit && opts.direct) sisuGunHitFeedback(e, opts);
        var effectiveStatus19 = opts.status || (player && player.solarTemperTimer > 0 && opts.direct ? 'burn' : '');
        applyStatus(e, effectiveStatus19, opts.chrono);
        if (opts.stun) e.stun = Math.max(e.stun, opts.stun);
        var thermalBurst =
            e.hp > 0 &&
            e.thermalCooldown <= 0 &&
            synergyActive(player, 'thermalShock') &&
            e.burn > 0 &&
            e.freeze > 0 &&
            (effectiveStatus19 === 'burn' || effectiveStatus19 === 'freeze');
        if (thermalBurst) e.thermalCooldown = 90;
        if (opts.knockback) {
            var a = opts.angle || 0,
                weight = Math.max(0.8, e.weight || 1.2),
                force = (opts.knockback * (1 + Math.min(1.2, Math.max(0, player.stats.knockback || 0)))) / weight;
            e.kvx = clamp((e.kvx || 0) + Math.cos(a) * force * 1.65, -24, 24);
            e.kvy = clamp((e.kvy || 0) + Math.sin(a) * force * 1.65, -24, 24);
            e.knockRecovery = Math.max(e.knockRecovery || 0, Math.min(12, 3.5 + force * 0.65));
            e.x = clamp(
                e.x + Math.cos(a) * Math.sign(force) * 1.5,
                -ARENA_LIMIT + e.radius,
                ARENA_LIMIT - e.radius,
            );
            e.y = clamp(
                e.y + Math.sin(a) * Math.sign(force) * 1.5,
                -ARENA_LIMIT + e.radius,
                ARENA_LIMIT - e.radius,
            );
        }
        if (appliedAmount > 0 && !opts.noDamageNumber) addDamageNumber(appliedAmount, e, opts);
        if (networkRole === 'guest' && appliedAmount > 0) {
            e._guestLocalDmgAt = performance.now();
            if (typeof queueGuestHitToHost === 'function') {
                queueGuestHitToHost(e, appliedAmount, opts);
            }
        } else if (appliedAmount > 0 && opts.direct && !opts.silent && typeof emitNetEvent === 'function') {
            emitNetEvent({
                k: 'hit',
                id: e.id,
                x: Math.round(e.x * 10) / 10,
                y: Math.round(e.y * 10) / 10,
                c: opts.crit ? '#ffed84' : e.color,
                crit: opts.crit ? 1 : 0,
                kb: opts.knockback ? 1 : 0,
                bal: ballisticHit ? 1 : 0,
                src: opts.sourceId || '',
                by: opts.fromPeer || ''
            });
        }
        if (opts.direct && !opts.silent && isPartyVisible(e.x, e.y, 90)) {
            var localHitVisible = isWorldVisible(e.x, e.y, 90);
            var isMeleeHit = !!(meleeSource && (meleeSource.category === 'MELEE' || meleeSource.category === 'WHIP'));
            if (ballisticHit) {
                if (localHitVisible) screenShake = Math.max(screenShake, opts.crit ? 1.15 : 0.45);
            } else {
                addParticles(e.x, e.y, opts.crit ? '#ffed84' : e.color, opts.crit ? 7 : 3, opts.crit ? 3.5 : 2);
                if (opts.knockback || opts.crit)
                    addRing(
                        e.x,
                        e.y,
                        opts.crit ? '#ffe793' : '#ffffff',
                        opts.crit ? 37 : 23,
                        opts.crit ? GAME_DATA.game.combat.criticalMultiplier : 1.5,
                    );
                if (localHitVisible) screenShake = Math.max(screenShake, opts.crit ? 3.8 : opts.knockback ? 2.2 : 1);
            }
            if (localHitVisible && typeof triggerHitstop === 'function') {
                if (isMeleeHit && (e.hp <= 0 || opts.crit)) triggerHitstop(3);
                else if (isMeleeHit && (opts.knockback || 0) >= 3.5) triggerHitstop(2);
                else if (opts.crit && (e.hp <= 0 || e.elite)) triggerHitstop(2);
            }
            if (localHitVisible && gameTimeMs - (player.lastImpactSound || 0) > 65) {
                player.lastImpactSound = gameTimeMs;
                if (opts.crit) sfx('critHit19');
                if (!runtime.weaponAudio || !runtime.weaponAudio.action(opts.sourceId || player.weapon.id, 'impact')) sfx('hit');
            }
        }
        if (opts.direct) applyVampirismHealing(player, appliedAmount, gameTimeMs);
        if (e.hp <= 0) {
            e.dead = true;
            e.flash = 0;
            dyingEnemies.push({
                enemy: e,
                life: 22,
                maxLife: 22,
                x: e.x,
                y: e.y,
                radius: e.radius,
                draw: drawDyingEnemy,
            });
            if (dyingEnemies.length > 95) dyingEnemies.shift();
            if (networkRole === 'guest') {
                addParticles(e.x, e.y, e.color, e.elite ? 14 : 9, 4);
                if (typeof recordGuestLocalKill === 'function') recordGuestLocalKill(e.id);
            } else {
                if (typeof emitNetEvent === 'function') {
                    emitNetEvent({
                        k: 'kill',
                        id: e.id,
                        x: Math.round(e.x * 10) / 10,
                        y: Math.round(e.y * 10) / 10,
                        r: Math.round(e.radius || 16),
                        c: e.color || '#ff6b6b',
                        kind: e.kind || 'grunt',
                        elite: e.elite ? 1 : 0,
                        by: opts.fromPeer || ''
                    });
                }
                var killerMember =
                    (e._lastHitBy && typeof playerByNetId === 'function' && playerByNetId(e._lastHitBy)) || player;
                if (killerMember && killerMember !== player && typeof withActivePlayer === 'function') {
                    withActivePlayer(killerMember, function () {
                        onEnemyKilled(e, opts);
                    });
                } else {
                    onEnemyKilled(e, opts);
                }
            }
        }
        if (poppedBubble185) {
            addRing(atX, atY, '#74e8ff', 64, 4);
            addParticles(atX, atY, '#b8f7ff', 10, 3.4);
            addFloat('BUBBLE POP -90%', atX, atY - (e.radius || 16) - 18, '#9df5ff');
            if (player && Math.hypot(player.x - atX, player.y - atY) < 64 + player.radius && !player.isDashing) {
                player.hit(1, 'bubble pop');
            }
        }
        if (thermalBurst) {
            explode(e.x, e.y, 74, 6 * player.damageMultiplier(), true, '#e4f8ff', '', false);
            addFloat('THERMAL SHOCK!', e.x, e.y - 43, '#fff4d8');
        }
        if (opts.direct) runtime.items.afterAttackHit(player, e, appliedAmount, opts);
        if (runtime.enemies && typeof runtime.enemies.afterDamaged === 'function')
            runtime.enemies.afterDamaged(e, appliedAmount, beforeHp19, opts);

        if (burst) {
            // Splash has no summon source, so it cannot consume another brand.
            for (var i = 0; i < enemies.length; i++) {
                var other = enemies[i];
                if (other === e || other.dead || Math.hypot(other.x - atX, other.y - atY) > other.radius + 76)
                    continue;
                damageEnemy(other, baseAmount * 2.75, { direct: false, status: 'burn', silent: true });
            }
            addRing(atX, atY, '#fff2ac', 86, 7);
            addRing(atX, atY, '#ff7146', 61, 5);
            addParticles(atX, atY, '#ffc467', 20, 4.5);
            pushEffect({ type: 'summonBurst', x: atX, y: atY, color: '#ffb15a', radius: 84, life: 1 });
            sfx('explosion');
        }
        if (bloom) {
            var poisonDamage = 1.4 * (player ? player.damageMultiplier() : 1) + amount * 0.18;
            for (var bi = 0; bi < enemies.length; bi++) {
                var nearby = enemies[bi];
                if (
                    nearby.dead ||
                    nearby.hidden ||
                    nearby === e ||
                    Math.hypot(nearby.x - atX, nearby.y - atY) > nearby.radius + 64
                )
                    continue;
                damageEnemy(nearby, poisonDamage, {
                    direct: false,
                    silent: true,
                    status: 'poison',
                    sourceId: 'briarBloom',
                });
            }
            applyStatus(e, 'poison');
            pushEffect({ type: 'briarBloom', x: atX, y: atY, color: '#cdeba8', radius: 64, life: 1 });
            addParticles(atX, atY, '#d7eaa0', 6, 2.2);
            sfx('briar');
        }
    }

function onEnemyKilled(e, opts) {
        if (player && player.inventory) player.inventory.forEach(function (w) {
            if (typeof w.onEnemyKilled === 'function') w.onEnemyKilled(player, w, e, opts || {});
        });
        kills++;
        score += e.elite ? 17.5 : 10;
        addParticles(e.x, e.y, e.color, 9, 4);
        if (player.itemOrder)
            for (var ki = 0; ki < player.itemOrder.length; ki++) {
                var killId = player.itemOrder[ki],
                    killDef = ITEM_DEFS[killId];
                if (killDef && typeof killDef.onKill === 'function')
                    killDef.onKill(
                        player,
                        e,
                        player.itemState[killId] || (player.itemState[killId] = {}),
                        player.items[killId] || 0,
                    );
            }
        if (e.summonerParentId) {
            for (var spi = 0; spi < enemies.length; spi++) {
                var spParent = enemies[spi];
                if (!spParent.dead && spParent.id === e.summonerParentId && spParent.summonsMade > 0) {
                    spParent.summonsMade--;
                    break;
                }
            }
        }
        if (e.kind === 'splitter' && !e.splitDone) {
            e.splitDone = true;
            for (var gs = -1; gs <= 1; gs += 2) {
                var child = new Enemy(e.x + gs * 16, e.y + rand(-8, 8), 'shardling', { elite: false });
                child.elite = false;
                child.maxHp *= 0.72;
                child.hp = child.maxHp;
                enemies.push(child);
            }
            enemyGridReady = false;
            addRing(e.x, e.y, '#bcefff', 72, 5);
            showToast('GLASS COLONY SPLITS', '#9ce7ff');
        }
        if (networkRole !== 'guest' && e.kind === 'snowball' && !e.splitDone) {
            e.splitDone = true;
            var snowBaseA = rand(0, TAU);
            for (var sbk = 0; sbk < 3; sbk++) {
                var sba = snowBaseA + (sbk * TAU) / 3;
                var sbx = clamp(e.x + Math.cos(sba) * 14, -ARENA_LIMIT + 14, ARENA_LIMIT - 14);
                var sby = clamp(e.y + Math.sin(sba) * 14, -ARENA_LIMIT + 14, ARENA_LIMIT - 14);
                var snowChild = new Enemy(sbx, sby, 'snowling', { elite: false });
                snowChild.elite = false;
                snowChild.kvx = Math.cos(sba) * 5.2;
                snowChild.kvy = Math.sin(sba) * 5.2;
                snowChild.touchCooldown = 18;
                enemies.push(snowChild);
            }
            enemyGridReady = false;
            sfxAt('snowballPop20', e.x, e.y, 460, 105);
            addParticles(e.x, e.y, '#e8f6ff', 14, 3.6);
            addRing(e.x, e.y, '#bfe6ff', 58, 3.5);
        }
        if (e.kind === 'sporeHost') spawnField(e.x, e.y, 78, 'poisonBloom', 145);
        if (e.kind === 'voidMaw' && e.absorbed > 0) {
            var gorged = e.absorbed;
            e.absorbed = 0;
            pickups.push(new Pickup(e.x, e.y, 'mana', gorged * 6));
            explode(e.x, e.y, 82 + gorged * 20, 7 * gorged, true, '#d8b4fe', '', false);
            addRing(e.x, e.y, '#e0aaff', 90 + gorged * 18, 4);
            sfxAt('voidCoreRupture20', e.x, e.y, 460, 110);
        }
        if (e.kind === 'iceBomber' && e.burn > 0) {
            explode(e.x, e.y, 62, 5, true, '#e9fbff', '', false);
            addFloat('STEAM!', e.x, e.y - 26, '#d9f5ff');
        }
        var coinCount = e.elite ? 6 : (chance(0.74) ? 1 : 0) + (chance(0.18) ? 1 : 0);
        if (player.passives.scavenger && e.elite) coinCount += 2;
        var runMod = player && player.runModifiers185;
        var coinRateMult = runMod && Number.isFinite(runMod.coinRatePct) ? clamp(runMod.coinRatePct / 100, 0, 5) : 1;
        var dropRateMult = runMod && Number.isFinite(runMod.dropRatePct) ? clamp(runMod.dropRatePct / 100, 0, 4) : 1;
        var mult =
            (1 +
                player.stats.coin +
                (player.pacts.bloodLedger ? 0.35 : 0) +
                (player.primeMemory === 'GOLD SCRIPT' ? 0.08 : 0)) *
            coinRateMult;
        var exactCoins = coinCount * mult;
        coinCount = Math.floor(exactCoins) + (chance(exactCoins - Math.floor(exactCoins)) ? 1 : 0);
        var coinOwnerId = (player && player.netId) || (e && e._lastHitBy) || 'local';
        for (var i = 0; i < coinCount; i++)
            pickups.push(new Pickup(e.x + rand(-12, 12), e.y + rand(-12, 12), 'coin', 1, coinOwnerId));
        var manaDropChance = 0.18 * dropRateMult;
        while (manaDropChance > 0) {
            if (chance(Math.min(1, manaDropChance))) pickups.push(new Pickup(e.x + rand(-8, 8), e.y + rand(-8, 8), 'mana', 10));
            manaDropChance -= 1;
        }
        if (e.burn > 0)
            explode(e.x, e.y, 34, 2.2 * player.damageMultiplier(), true, '#ff6b35', 'burn', false);
        if (player.primeMemory === 'MYCELIUM' && e.poison > 0) spawnField(e.x, e.y, 54, 'poisonBloom', 95);
        if (player.weapon && player.weapon.id === 'bloodMoonKatana' && player.isDashing)
            player.hp = Math.min(player.maxHp, player.hp + 0.5);
        hudRefreshMs = Math.max(hudRefreshMs, 120);
    }

function enemyHPMultiplier18(value){
    var n=Math.max(1,Number(value)||1),points=[[1,1],[5,1.15],[10,1.4],[13,1.75],[15,2.2],[20,3]];
    for(var i=1;i<points.length;i++){
        if(n<=points[i][0]){
            var a=points[i-1],b=points[i],u=(n-a[0])/(b[0]-a[0]);
            return a[1]+(b[1]-a[1])*u;
        }
    }
    return 3;
}

DKBoot.add(42, "player-damage", function () {
Player.prototype.applyKnockback20 = function (angle, force) {
        if (!this || this.downed || this.isDashing || !(force > 0)) return;
        this.kvx20 = clamp((this.kvx20 || 0) + Math.cos(angle) * force, -18, 18);
        this.kvy20 = clamp((this.kvy20 || 0) + Math.sin(angle) * force, -18, 18);
    };

Player.prototype.hit = function (damage, source) {
        if (this.downed) return false;
        if (typeof isOnlineCoop === 'function' && isOnlineCoop() && this !== (mainPlayer || player)) return false;
        if (this.invuln > 0 || !gameActive) {
            if (this.hp <= 0 && runtime.skills && runtime.skills.onPlayerDeath)
                runtime.skills.onPlayerDeath(this);
            return false;
        }
        if (chance(Math.min(0.5, this.stats.dodge))) {
            addFloat('DODGE', this.x, this.y - 30, '#74b9ff');
            this.invuln = 12;
            return false;
        }
        if (damage > 0 && this.passives.manaShield && this.mana >= 40 &&
            gameTimeMs + 1e-6 >= (this.manaShieldReadyAtMs || 0)) {
            var shieldAbsorbed185 = Math.min(damage * 0.5, 2);
            if (shieldAbsorbed185 > 0 && this.spendMana(40)) {
                damage -= shieldAbsorbed185;
                this.manaShieldReadyAtMs = gameTimeMs + 6000;
                addFloat('WARD -' + fmt(shieldAbsorbed185), this.x, this.y - 49, '#82d9ff');
                addRing(this.x, this.y, '#82d9ff', 37, 3);
            }
        }
        if (this.meleeGuard > 0) damage *= 0.65;
        var reduction = Math.min(0.55, this.stats.armor * 0.075);
        var dealt = Math.max(0.35, damage * (1 - reduction));
        var armorLoss = Math.min(this.armor, dealt),
            hpLoss = Math.max(0, dealt - armorLoss);
        var hitContext = {
            source: source,
            rawDamage: damage,
            dealt: dealt,
            armorLoss: armorLoss,
            hpLoss: hpLoss,
        };
        runtime.items.beforeHit(this, hitContext);
        armorLoss = Math.max(0, Math.min(this.armor, Number(hitContext.armorLoss) || 0));
        hpLoss = Math.max(0, Number(hitContext.hpLoss) || 0);
        this.armor -= armorLoss;
        this.hp -= hpLoss;
        this.invuln = Math.max(this.invuln, 34);
        this.regenDelay = 300;
        this.regenTimer = 0;
        this.armorRegenDelay = this.primeMemory === 'WHITEOUT' ? 660 : 720;
        this.armorRegenTimer = 0;
        screenShake = Math.max(screenShake, 6);
        if (armorLoss > 0) addFloat('-' + fmt(armorLoss) + ' ARMOR', this.x, this.y - 38, '#bfe5f2');
        if (hpLoss > 0) addFloat('-' + fmt(hpLoss), this.x, this.y - 30, '#e74c3c');
        addParticles(this.x, this.y, armorLoss > 0 ? '#9fb7c6' : '#e74c3c', 7, 4);
        sfx('hit');
        updateHUD();
        if (this.hp <= 0) {
            if (this.passives.phoenixSigil && !this.revived) {
                this.revived = true;
                this.hp = Math.max(1, this.maxHp * 0.4);
                this.invuln = 150;
                explode(this.x, this.y, 230, 24 * this.damageMultiplier(), true, '#ff7a18', 'burn', false);
                showToast('PHOENIX SIGIL', '#ff7a18');
                updateHUD();
            } else if (typeof isOnlineCoop === 'function' && isOnlineCoop() && partyPlayers().length > 1) {
                this.hp = 0;
                this.downed = true;
                this.reviveProgress = 0;
                this.invuln = 60;
                addRing(this.x, this.y, '#e74c3c', 95, 6);
                addFloat('DOWNED!', this.x, this.y - 36, '#ff7675');
                var anyAlive = partyPlayers().some(function (ally) {
                    return ally && !ally.downed && ally.hp > 0;
                });
                if (!anyAlive) {
                    if (runtime.skills && runtime.skills.onPlayerDeath) runtime.skills.onPlayerDeath(this);
                    if (networkRole !== 'guest') endGame('PARTY DEFEATED');
                } else {
                    showToast((this.playerName || 'ALLY') + ' IS DOWN · STAND NEAR TO REVIVE', '#ff7675');
                }
                if (typeof updatePartyHud === 'function') updatePartyHud();
            } else {
                if (runtime.skills && runtime.skills.onPlayerDeath) runtime.skills.onPlayerDeath(this);
                endGame();
            }
        }
        return true;
    };
});

/* === src/combat/aim-and-collision.js === */
/* Aiming and collision detection */

/* --- src/combat/aim.js --- */
/* combat/aim.js — data, mechanics, and static art belong to this content family. */
'use strict';



function closestEnemy(x, y, max, excluded) {
        var best = null,
            bestSq = (max || Infinity) * (max || Infinity),
            limit = max || Infinity;
        if (enemyGridReady && isFinite(limit)) {
            var minX = Math.max(-ENEMY_GRID_OFFSET, Math.floor((x - limit) / ENEMY_CELL)),
                maxX = Math.min(
                    ENEMY_GRID_SIZE - ENEMY_GRID_OFFSET - 1,
                    Math.floor((x + limit) / ENEMY_CELL),
                ),
                minY = Math.max(-ENEMY_GRID_OFFSET, Math.floor((y - limit) / ENEMY_CELL)),
                maxY = Math.min(
                    ENEMY_GRID_SIZE - ENEMY_GRID_OFFSET - 1,
                    Math.floor((y + limit) / ENEMY_CELL),
                );
            for (var gx = minX; gx <= maxX; gx++)
                for (var gy = minY; gy <= maxY; gy++) {
                    var cell =
                        enemyGrid[(gx + ENEMY_GRID_OFFSET) * ENEMY_GRID_SIZE + (gy + ENEMY_GRID_OFFSET)];
                    if (!cell) continue;
                    for (var ci = 0; ci < cell.length; ci++) {
                        var e = cell[ci];
                        perfStats.closestCandidates++;
                        if (e.dead || (excluded && excluded[e.id])) continue;
                        var dx = e.x - x,
                            dy = e.y - y,
                            sq = dx * dx + dy * dy;
                        if (sq < bestSq) {
                            best = e;
                            bestSq = sq;
                        }
                    }
                }
        } else
            for (var i = 0; i < enemies.length; i++) {
                var fallback = enemies[i];
                perfStats.closestCandidates++;
                if (fallback.dead || (excluded && excluded[fallback.id])) continue;
                var fdx = fallback.x - x,
                    fdy = fallback.y - y,
                    fsq = fdx * fdx + fdy * fdy;
                if (fsq < bestSq) {
                    best = fallback;
                    bestSq = fsq;
                }
            }
        return best;
    }

DKBoot.add(46, "aim", function () {
Player.prototype.updateSisuAim = function (step, moveX, moveY, aimOverride) {
        if (aimOverride !== null && aimOverride !== undefined && isFinite(aimOverride)) {
            this.aimDesiredAngle = aimOverride;
            this.angle = aimOverride;
            return;
        }
        var dt = Math.max(0, Number(step) || 0),
            automatic = joystick.active || isTouchDevice() || runtimeSettings.pcAutoAim === true,
            desired = this.angle;
        if (automatic) {
            var locked = null,
                lockedDistance = Infinity;
            for (var i = 0; i < enemies.length; i++) {
                var foe = enemies[i];
                if (foe.id !== this.aimTargetId || foe.dead || foe.hidden) continue;
                lockedDistance = Math.hypot(foe.x - this.x, foe.y - this.y);
                var wAimId = this.weapon && this.weapon.id;
                var maxAimDist = wAimId === 'rrharil' ? 900 : (wAimId === 'rrharall' || wAimId === 'crimsonLaser' || wAimId === 'cobaltLaser') ? 780 : 560;
                if (lockedDistance <= maxAimDist + 60) locked = foe;
                break;
            }
            var wAimId2 = this.weapon && this.weapon.id;
            var scanAimDist = wAimId2 === 'rrharil' ? 900 : (wAimId2 === 'rrharall' || wAimId2 === 'crimsonLaser' || wAimId2 === 'cobaltLaser') ? 780 : 540;
            this.aimLockAge = (this.aimLockAge || 0) + dt;
            this.aimRetargetClock = (this.aimRetargetClock || 0) - dt;
            if (!locked || this.aimRetargetClock <= 0) {
                this.aimRetargetClock = 6;
                var candidate = null,
                    candidateDistance = Infinity,
                    bestScore = Infinity;
                for (var at = 0; at < enemies.length; at++) {
                    var enemy = enemies[at];
                    if (enemy.dead || enemy.hidden) continue;
                    var distance = Math.hypot(enemy.x - this.x, enemy.y - this.y);
                    if (distance > scanAimDist) continue;
                    var bearing = Math.atan2(enemy.y - this.y, enemy.x - this.x),
                        score = distance + Math.abs(angleDiff(bearing, this.angle)) * 22;
                    if (score < bestScore) {
                        candidate = enemy;
                        candidateDistance = distance;
                        bestScore = score;
                    }
                }
                // Keep the same foe through small nearest-distance changes.
                if (
                    candidate &&
                    (!locked ||
                        (this.aimLockAge >= 12 &&
                            (candidateDistance < lockedDistance * 0.72 || lockedDistance > 520)))
                ) {
                    if (candidate.id !== this.aimTargetId) this.aimLockAge = 0;
                    locked = candidate;
                    this.aimTargetId = candidate.id;
                }
                if (!locked) this.aimTargetId = null;
            }
            if (locked) desired = thrownLeadAngle185(this, this.weapon, locked, Math.atan2(locked.y - this.y, locked.x - this.x));
            else if (moveX || moveY) desired = Math.atan2(moveY, moveX);
        } else {
            this.aimTargetId = null;
            this.aimLockAge = 0;
            var worldMouseX = mouse.x / currentZoom + camera.x,
                worldMouseY = mouse.y / currentZoom + camera.y;
            if (Math.hypot(worldMouseX - this.x, worldMouseY - this.y) > 2)
                desired = Math.atan2(worldMouseY - this.y, worldMouseX - this.x);
        }
        this.aimDesiredAngle = desired;
        if (automatic) {
            var difference = angleDiff(desired, this.angle),
                response = 1 - Math.exp(-GAME_DATA.game.ui.autoAimResponse * dt),
                maximum = GAME_DATA.game.ui.autoAimMaxTurn * dt;
            this.angle += clamp(difference * response, -maximum, maximum);
            this.angle = Math.atan2(Math.sin(this.angle), Math.cos(this.angle));
        } else {
            this.angle = Math.atan2(Math.sin(desired), Math.cos(desired));
        }
    };
});

/* --- src/combat/collision.js --- */
/* combat/collision.js — data, mechanics, and static art belong to this content family. */
'use strict';

var GRAZE_MARGIN_PX = 2;

function triggerBulletGraze185(b, p, gx, gy) {
    if (!b || !p || b.grazed || p.isDashing || p.hp <= 0) return false;
    b.grazed = true;
    p.grazeCount = (p.grazeCount || 0) + 1;
    var x = gx == null ? (b.x + p.x) * 0.5 : gx,
        y = gy == null ? (b.y + p.y) * 0.5 : gy,
        angle = Math.atan2(b.vy || 0, b.vx || 0);
    addParticles(x, y, '#fff4b8', 3, 2.2);
    pushEffect({
        type: 'grazeSpark185',
        x: x,
        y: y,
        angle: angle,
        color: b.color || '#ffeaa7',
        age: 0,
        life: 1,
    });
    return true;
}

function handleCollisions() {
        if (!enemyGridReady) rebuildEnemyGrid();
        var bulletCount = bullets.length;
        for (var bi = 0; bi < bulletCount; bi++) {
            var b = bullets[bi];
            if (!b.throwSweepEnabled185) handleBulletCollision185(b);
        }
    }

function handleBulletCollision185(b) {
            if (b.dead || b._visualOnly) return;
            if (networkRole === 'guest' && b.friendly && !b._isLocalSimBullet) return;
            if (b.ballistic) {
                sisuCollideBullet(b);
                return;
            }
            if (b.friendly) {
                if (b.noContact) return;
                var struckProp = false;
                for (var pi = 0; pi < biomeProps.length; pi++) {
                    var prop = biomeProps[pi],
                        propKey = 'p' + prop.id;
                    if (prop.dead || b.hitIds[propKey]) continue;
                    if (withinRadius(b.x, b.y, prop.x, prop.y, b.radius + prop.radius)) {
                        b.hitIds[propKey] = true;
                        hitBiomeProp(prop, b);
                        addImpactFlash(b, b.x, b.y);
                        if (b.returning) b.returningHome = true;
                        else if (b.pierce > 0) b.pierce--;
                        else b.expire();
                        struckProp = true;
                        break;
                    }
                }
                if (struckProp) return;
                fillEnemyCandidates(b.x, b.y, b.radius + 42, collisionCandidates);
                perfStats.collisionCandidates += collisionCandidates.length;
                for (var ei = 0; ei < collisionCandidates.length; ei++) {
                    var e = collisionCandidates[ei];
                    perfStats.collisionChecks++;
                    if (e.dead || b.hitIds[e.id] || (b.throwSweepEnabled185 && e.hidden)) continue;
                    if (withinRadius(b.x, b.y, e.x, e.y, b.radius + e.radius)) {
                        if (e.blocks(b)) {
                            if (e.kind === 'prism') {
                                b.friendly = false;
                                b.damage = Math.min(3, b.damage || 1);
                                b.vx *= -1;
                                b.vy *= -1;
                                b.angle = Math.atan2(b.vy, b.vx);
                                b.color = '#fff';
                                addFloat('REFLECT', e.x, e.y - 28, '#e9fbff');
                            } else {
                                e.shieldHp = Math.max(0, e.shieldHp - b.damage);
                                var shieldBulletOwner = (b.ownerId && typeof playerByNetId === 'function' && playerByNetId(b.ownerId)) || player;
                                var prevShieldPlayer = player;
                                if (shieldBulletOwner) player = shieldBulletOwner;
                                try {
                                    b.expire();
                                } finally {
                                    player = prevShieldPlayer;
                                }
                                addFloat(
                                    e.shieldHp > 0 ? 'SHIELD ' + Math.ceil(e.shieldHp) : 'SHIELD BREAK',
                                    e.x,
                                    e.y - 32,
                                    e.shieldHp > 0 ? '#bdc3c7' : '#f1c40f',
                                );
                                addParticles(e.x, e.y, '#9ce7ff', e.shieldHp > 0 ? 4 : 12, 3);
                                if (e.shieldHp <= 0) {
                                    e.stun = Math.max(e.stun, 45);
                                    addRing(e.x, e.y, '#9ce7ff', 70, 5);
                                }
                            }
                            break;
                        }
                        var bulletOwner = (b.ownerId && typeof playerByNetId === 'function' && playerByNetId(b.ownerId)) || player;
                        var prevCollisionPlayer = player;
                        if (bulletOwner) player = bulletOwner;
                        try {
                        b.hitIds[e.id] = true;
                        var dealt = b.damage;
                        if (b.sourceId === 'scattergun' && !b.weaponEffect)
                            dealt *= classicScatterFalloff(Math.hypot(b.x - b.startX, b.y - b.startY));
                        if (b.sourceId === 'copperBellows' && withinRadius(b.x, b.y, b.startX, b.startY, 95))
                            dealt *= 1.4;
                        if (b.distanceScale)
                            dealt *= 1 + Math.min(0.8, Math.hypot(b.x - b.startX, b.y - b.startY) / 720);
                        damageEnemy(e, dealt, {
                            projectile: b,
                            weaponEffect: !!b.weaponEffect,
                            status: b.status,
                            knockback: b.knockback,
                            angle: Math.atan2(b.vy, b.vx),
                            direct: true,
                            crit: b.crit,
                            chrono: b.chrono,
                            ballistic: !!b.ballistic || !!b.leadImpact18,
                            hitX: b.x,
                            hitY: b.y,
                            sourceId: b.sourceId,
                        });
                        var weaponDefinition = WEAPON_DEFS[b.sourceId];
                        if (weaponDefinition && typeof weaponDefinition.onProjectileHit === 'function')
                            weaponDefinition.onProjectileHit(b, e);
                        var projectileModel = runtime.content.projectileModels[b.type];
                        if (
                            projectileModel &&
                            typeof projectileModel.onHit === 'function' &&
                            projectileModel.onHit(b, e) === false
                        ) {
                            addImpactFlash(b, b.x, b.y);
                            break;
                        }
                        if (b.resonance === 'WILDBLOOM') player.hp = Math.min(player.maxHp, player.hp + 0.04);
                        if (b.mark && !e.dead) {
                            e.mark++;
                            if (e.mark >= 5) {
                                e.mark = 0;
                                explode(
                                    e.x,
                                    e.y,
                                    58,
                                    12 * player.damageMultiplier(),
                                    true,
                                    '#c8d6e5',
                                    '',
                                    false,
                                );
                                addFloat('HUNT!', e.x, e.y - 35, '#f1c40f');
                            }
                        }
                        if (b.shatterMark && !e.dead) fantasyNeedleHit185(b, e);
                        if (b.starMark && !e.dead) {
                            e.stars++;
                            e.starTime = 300;
                            if (e.stars >= 3) {
                                e.stars = 0;
                                e.starTime = 0;
                                explode(
                                    e.x,
                                    e.y,
                                    78,
                                    18 * player.damageMultiplier(),
                                    true,
                                    '#6c8cff',
                                    'shock',
                                    false,
                                );
                                addFloat('CONSTELLATION!', e.x, e.y - 38, '#dbe4ff');
                            }
                        }
                        if (b.nailMark && !e.dead) {
                            e.nails = (e.nails || 0) + 1;
                            e.nailTime = 300;
                            if (e.nails >= 4) {
                                e.nails = 0;
                                e.nailTime = 0;
                                explode(
                                    e.x,
                                    e.y,
                                    54,
                                    9 * player.damageMultiplier(),
                                    true,
                                    '#b8b0a2',
                                    '',
                                    false,
                                );
                                addFloat('RIVET RIP!', e.x, e.y - 38, '#f1eee7');
                            }
                        }
                        if (b.tesla) {
                            var teslaExclude = {};
                            teslaExclude[e.id] = true;
                            var fork = closestEnemy(e.x, e.y, 325, teslaExclude);
                            if (fork) chainLightning(e, fork, b.damage * 0.62, 3, '#70e6ff', true);
                            else {
                                addLightning([{ x: b.x - b.vx * 1.4, y: b.y - b.vy * 1.4 }, { x: e.x, y: e.y }], '#70e6ff');
                                addRing(e.x, e.y, '#70e6ff', 38, 2.5);
                                sfx('lightning');
                            }
                            b.tesla = false;
                        }
                        if (b.harpoon && !e.dead) {
                            var aurora = spawnField(e.x, e.y, 0, 'aurora', 180, {
                                targetId: e.id,
                                damage: Math.max(1.8, b.damage * 0.16),
                            });
                            b.harpoon = false;
                            addRing(e.x, e.y, '#7efff5', 44, 3);
                        }
                        if (b.oracleStorm) {
                            var chained = closestEnemy(
                                e.x,
                                e.y,
                                305,
                                (function () {
                                    var ex = {};
                                    ex[e.id] = true;
                                    return ex;
                                })(),
                            );
                            if (chained) chainLightning(e, chained, b.damage * 0.55, 2, '#ffe66d', true);
                            else {
                                addRing(e.x, e.y, '#ffe66d', 34, 2.5);
                                sfx('lightning');
                            }
                            b.oracleStorm = false;
                        }
                        if (b.prism) {
                            b.damage *= 1.22;
                            b.radius += 0.7;
                        }
                        if (b.split && !e.dead) {
                            for (var sp = 0; sp < b.split; sp++) {
                                var ta = closestEnemy(e.x, e.y, 360, b.hitIds);
                                var aa = ta
                                    ? Math.atan2(ta.y - e.y, ta.x - e.x)
                                    : Math.atan2(b.vy, b.vx) + (sp - (b.split - 1) / 2) * 0.7;
                                var moth = b.sourceId === 'mothwingBow';
                                bullets.push(
                                    new Bullet({
                                        x: e.x,
                                        y: e.y,
                                        angle: aa,
                                        speed: moth ? 9.5 : 12,
                                        damage: b.damage * 0.45,
                                        friendly: true,
                                        color: moth ? '#dff7b0' : '#26de81',
                                        sourceId: moth ? 'mothwingBow' : 'splitvineBow',
                                        type: moth ? 'moth' : 'arrow',
                                        radius: moth ? 5 : 4,
                                        homing: moth ? 0.085 : 0.035,
                                        life: moth ? 92 : 70,
                                        ownerId: b.ownerId,
                                        hitIds: Object.assign({}, b.hitIds),
                                    }),
                                );
                            }
                            b.split = 0;
                        }
                        if (b.pollen && !e.dead) {
                            for (var pl = 0; pl < 2; pl++) {
                                var pollenTarget = closestEnemy(e.x, e.y, 330, b.hitIds);
                                var pollenAngle = pollenTarget
                                    ? Math.atan2(pollenTarget.y - e.y, pollenTarget.x - e.x)
                                    : Math.atan2(b.vy, b.vx) + (pl ? -0.65 : 0.65);
                                bullets.push(
                                    new Bullet({
                                        x: e.x,
                                        y: e.y,
                                        angle: pollenAngle,
                                        speed: 9,
                                        damage: b.damage * 0.48,
                                        friendly: true,
                                        color: '#d7e35b',
                                        sourceId: 'pollenCodex',
                                        type: 'seed',
                                        radius: 4,
                                        homing: 0.07,
                                        life: 72,
                                        ownerId: b.ownerId,
                                        hitIds: Object.assign({}, b.hitIds),
                                    }),
                                );
                            }
                            b.pollen = false;
                        }
                        if (b.moonSplit && !e.dead) {
                            for (var moon = 0; moon < 2; moon++) {
                                var moonAngle = Math.atan2(b.vy, b.vx) + (moon ? -0.65 : 0.65);
                                bullets.push(
                                    new Bullet({
                                        x: e.x,
                                        y: e.y,
                                        angle: moonAngle,
                                        speed: 13,
                                        damage: b.damage * 0.42,
                                        friendly: true,
                                        color: '#c9d1ff',
                                        sourceId: 'lunarIdol',
                                        type: 'moonBlade',
                                        radius: 6,
                                        homing: 0.085,
                                        pierce: 1,
                                        life: 100,
                                        ownerId: b.ownerId,
                                        hitIds: Object.assign({}, b.hitIds),
                                    }),
                                );
                            }
                            b.moonSplit = false;
                        }
                        if (b.comet) spawnField(b.x, b.y, 68, 'fire', 170);
                        if (b.returning) {
                            if (b.blast > 0) explode(b.x, b.y, b.blast, b.damage * 0.75, b.friendly, b.color, b.status, b.chrono);
                        } else if (b.pierce > 0) {
                            b.pierce--;
                            if (b.blast > 0) explode(b.x, b.y, b.blast, b.damage * 0.75, b.friendly, b.color, b.status, b.chrono);
                        } else b.expire();
                        addImpactFlash(b, b.x, b.y);
                        addParticles(b.x, b.y, b.color, b.sourceId === 'riftRail' ? 10 : 4, 2.8);
                        } finally {
                            player = prevCollisionPlayer;
                        }
                        break;
                    }
                }
            } else if (player && !b.noContact) {
                var partyTargets = (networkRole === 'guest' || networkRole === 'host') ? [mainPlayer || player] : (typeof partyPlayers === 'function' ? partyPlayers() : [player]);
                for (var pti = 0; pti < partyTargets.length; pti++) {
                    var targetP = partyTargets[pti];
                    if (!targetP || targetP.downed) continue;
                    var outerRadius = b.radius + targetP.radius,
                        hitRadius = Math.max(1, outerRadius - GRAZE_MARGIN_PX),
                        distToPlayer = Math.hypot(b.x - targetP.x, b.y - targetP.y);
                    if (distToPlayer < hitRadius) {
                        if (!targetP.isDashing) {
                            if (b.blast > 0 || b.sourceId === 'iceBomber') {
                                var wasInvulnBlast = targetP.invuln > 0;
                                withActivePlayer(targetP, function () {
                                    b.expire();
                                });
                                if (!wasInvulnBlast && b.knockback > 0 && typeof targetP.applyKnockback20 === 'function') {
                                    var bKbA = (Math.abs(b.vx || 0) + Math.abs(b.vy || 0) > 0.1)
                                        ? Math.atan2(b.vy, b.vx)
                                        : Math.atan2(targetP.y - b.y, targetP.x - b.x);
                                    targetP.applyKnockback20(bKbA, b.knockback);
                                }
                            } else {
                                var hitLanded20 = false;
                                withActivePlayer(targetP, function () {
                                    hitLanded20 = !!targetP.hit(b.damage, b.sourceId || 'projectile');
                                });
                                if (hitLanded20 && b.knockback > 0 && typeof targetP.applyKnockback20 === 'function') {
                                    var pKbA = (Math.abs(b.vx || 0) + Math.abs(b.vy || 0) > 0.1)
                                        ? Math.atan2(b.vy, b.vx)
                                        : Math.atan2(targetP.y - b.y, targetP.x - b.x);
                                    targetP.applyKnockback20(pKbA, b.knockback);
                                }
                                var pModel20 = runtime.content && runtime.content.projectileModels && runtime.content.projectileModels[b.type];
                                if (pModel20 && typeof pModel20.onPlayerHit === 'function') {
                                    pModel20.onPlayerHit(b, targetP, hitLanded20);
                                }
                                b.dead = true;
                            }
                        }
                        break;
                    } else if (distToPlayer <= outerRadius) {
                        triggerBulletGraze185(b, targetP);
                    }
                }
            }
    }

/* === src/combat/item-rules.js === */
/** Declarative item hooks. Rules use the existing item event/damage pipeline. */



function createItemRuleHooks(definition, custom) {
    'use strict';
    custom = custom || {};
    var statKeys = ['speed','damage','attackSpeed','armor','dodge','crit','luck','manaRegen','coin','knockback','lifesteal'];
    function stateFor(s) { return s.ruleState || (s.ruleState = { cooldowns: {}, temporary: [], lastHealth: null, executing: false }); }
    function applyBonuses(p) {
        var b = definition.bonuses || {};
        statKeys.forEach(function (key) { if (Number.isFinite(b[key])) p.stats[key] = (p.stats[key] || 0) + b[key]; });
        if (Number.isFinite(b.maxHp)) p.maxHp += b.maxHp;
        if (Number.isFinite(b.maxMana)) p.maxMana += b.maxMana;
        if (Number.isFinite(b.restoreHp)) p.hp = Math.min(p.maxHp, p.hp + b.restoreHp);
        if (Number.isFinite(b.restoreMana)) p.mana = Math.min(p.maxMana, p.mana + b.restoreMana);
        if (Number.isFinite(b.summonSlots)) p.summonSlotBonus = (p.summonSlotBonus || 0) + b.summonSlots;
        Object.keys(definition.ruleFlags || {}).forEach(function (path) {
            var parts = path.split('.'), target = p; for (var i = 0; i < parts.length - 1; i++) target = target[parts[i]] || (target[parts[i]] = {});
            target[parts[parts.length - 1]] = definition.ruleFlags[path];
        });
    }
    function action(p, effect, context, s, rs) {
        var origin = effect.origin === 'target' && context.enemy ? context.enemy : p;
        if (effect.type === 'cancelHpDamage' && context.hit) context.hit.hpLoss = 0;
        else if (effect.type === 'invulnerability') p.invuln = Math.max(p.invuln || 0, effect.frames);
        else if (effect.type === 'temporaryMultiplier') {
            rs.temporary.push({ field: effect.field, value: effect.value, remaining: effect.durationFrames, durationField: effect.durationField });
            if (effect.durationField) s[effect.durationField] = effect.durationFrames;
        } else if (effect.type === 'clearProjectiles') {
            context.cleared = 0;
            bullets.forEach(function (b) { if (!b.dead && !b.friendly && Math.hypot(b.x - origin.x, b.y - origin.y) < effect.radius) { b.dead = true; context.cleared++; } });
        } else if (effect.type === 'pushEnemies') {
            enemies.forEach(function (e) {
                if (e.dead || Math.hypot(e.x - origin.x, e.y - origin.y) >= effect.radius) return;
                var a = Math.atan2(e.y - origin.y, e.x - origin.x);
                e.x = clamp(e.x + Math.cos(a) * effect.distance, -ARENA_LIMIT + e.radius, ARENA_LIMIT - e.radius);
                e.y = clamp(e.y + Math.sin(a) * effect.distance, -ARENA_LIMIT + e.radius, ARENA_LIMIT - e.radius);
                if (typeof e.resolveObstacles === 'function') e.resolveObstacles();
                e.stun = Math.max(e.stun || 0, effect.stunFrames || 0);
            });
        } else if (effect.type === 'explode') {
            explode(origin.x, origin.y, effect.radius, effect.damage * (effect.scaleDamage ? p.damageMultiplier() : 1), true, effect.color || '#ffe0a0', effect.status || '', false);
        } else if (effect.type === 'restoreHealth') p.hp = Math.min(p.maxHp, p.hp + effect.amount);
        else if (effect.type === 'restoreMana') p.mana = Math.min(p.maxMana, p.mana + effect.amount);
        else if ((custom.actions || definition.ruleActions || {})[effect.type]) {
            (custom.actions || definition.ruleActions)[effect.type](p, context, s, definition);
        } else if (effect.type === 'custom' && typeof effect.run === 'function') effect.run(p, context, s, definition);
    }
    function dispatch(event, p, context, s) {
        var rs = stateFor(s); if (rs.executing) return;
        (definition.rules || []).forEach(function (rule, index) {
            var isHealth = rule.event === 'healthFallsBelow', phase = rule.phase || 'update';
            if (isHealth ? event !== phase : rule.event !== event) return;
            var id = rule.id || String(index), ready = rule.cooldownField ? (s[rule.cooldownField] || 0) : (rs.cooldowns[id] || 0);
            if (ready > 0) return;
            if (isHealth) {
                if (phase === 'beforeHit') { if (!context.hit || !(context.hit.hpLoss > 0) || p.hp - context.hit.hpLoss > p.maxHp * rule.threshold) return; }
                else { var ratio = p.hp / p.maxHp; if (!(ratio <= rule.threshold) || (rs.lastHealth !== null && rs.lastHealth <= rule.threshold)) return; }
            }
            if (rule.every) { rs[id + ':count'] = (rs[id + ':count'] || 0) + 1; if (rs[id + ':count'] % rule.every) return; }
            if (rule.cooldownField) s[rule.cooldownField] = rule.cooldownFrames || 0; else rs.cooldowns[id] = rule.cooldownFrames || 0;
            rs.executing = true;
            try { (rule.effects || []).forEach(function (effect) { action(p, effect, context, s, rs); }); }
            finally { rs.executing = false; }
        });
    }
    return {
        apply: function (p, count) { if (custom.applyBonuses !== false) applyBonuses(p); if (custom.onAcquire) custom.onAcquire(p, count, definition); },
        onUpdate: function (p, step, s, count) {
            var rs = stateFor(s);
            Object.keys(rs.cooldowns).forEach(function (id) { rs.cooldowns[id] = Math.max(0, rs.cooldowns[id] - step); });
            (definition.rules || []).forEach(function (rule) { if (rule.cooldownField) s[rule.cooldownField] = Math.max(0, (s[rule.cooldownField] || 0) - step); });
            for (var i = rs.temporary.length - 1; i >= 0; i--) {
                var temp = rs.temporary[i]; temp.remaining = Math.max(0, temp.remaining - step);
                if (temp.durationField) s[temp.durationField] = temp.remaining;
                if (temp.remaining > 0) {
                    p[temp.field] = temp.value < 1 ? Math.min(p[temp.field] || 1, temp.value) : Math.max(p[temp.field] || 1, temp.value);
                } else {
                    if (temp.field !== 'itemSpeedMultiplier' && temp.field !== 'itemDamageMultiplier' && temp.field !== 'floatRateMultiplier') p[temp.field] = 1;
                    rs.temporary.splice(i, 1);
                }
            }
            dispatch('update', p, {}, s); rs.lastHealth = p.hp / p.maxHp;
            if (custom.onUpdate) custom.onUpdate(p, step, s, count, definition);
        },
        onBeforeHit: function (p, hit, s, count) { dispatch('beforeHit', p, { hit: hit }, s); if (custom.onBeforeHit) custom.onBeforeHit(p, hit, s, count, definition); },
        onAttackHit: function (p, enemy, damage, opts, s, count) { dispatch('afterHit', p, { enemy: enemy, damage: damage, opts: opts }, s); if (custom.onAttackHit) custom.onAttackHit(p, enemy, damage, opts, s, count, definition); },
        onKill: function (p, enemy, s, count) { dispatch('kill', p, { enemy: enemy }, s); if (custom.onKill) custom.onKill(p, enemy, s, count, definition); }
    };
}
function registerDeclarativeItemRules() {
    if (runtime.itemRules) return runtime.itemRules;
    var legacy = {};
    var flagMap = { calmMind: { 'passives.calmMind': true }, eliteHunt: { 'pacts.eliteHunt': true }, hasteCovenant: { 'pacts.hasteCovenant': true } }, migrated = [];
    Object.keys(ITEM_DEFS).forEach(function (id) {
        var def = ITEM_DEFS[id]; if (!def.bonuses) return;
        if (id === 'glassOath' || id === 'couponBook') { legacy[id] = { apply: def.apply }; return; }
        if (flagMap[id]) def.ruleFlags = flagMap[id];
        legacy[id] = { apply: def.apply, onUpdate: def.onUpdate, onBeforeHit: def.onBeforeHit, onAttackHit: def.onAttackHit, onKill: def.onKill };
        var custom = def.rules ? Object.assign({}, def.ruleCallbacks || {}) : { onUpdate: def.onUpdate, onBeforeHit: def.onBeforeHit, onAttackHit: def.onAttackHit, onKill: def.onKill };
        custom.actions = def.ruleActions;
        Object.assign(def, createItemRuleHooks(def, custom)); migrated.push(id);
    });
    runtime.itemRules = {
        create: createItemRuleHooks, examples: ITEM_RULE_EXAMPLES, migrated: migrated,
        /** Explicit test fixture; never registers a new item or changes random loot. */
        equipFixture: function (p, name) {
            var def = ITEM_RULE_EXAMPLES[name || 'reactiveCharm']; if (!def) return null;
            var hooks = createItemRuleHooks(def), state = {}; hooks.apply(p, 1);
            return { definition: def, state: state, update: function (step) { hooks.onUpdate(p, step, state, 1); }, beforeHit: function (hit) { hooks.onBeforeHit(p, hit, state, 1); }, afterHit: function (enemy, amount, opts) { hooks.onAttackHit(p, enemy, amount, opts || {}, state, 1); }, kill: function (enemy) { hooks.onKill(p, enemy, state, 1); } };
        }
    };
    return runtime.itemRules;
}
