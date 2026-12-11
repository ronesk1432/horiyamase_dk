/* Core arsenal handlers and projectiles */

/* === src/content/weapons/core-arsenal-handlers.js === */
/* content/weapons/core-arsenal-handlers.js — Weapon handler helpers, classic/gun184/ammo185 controllers, and seed hooks. */
'use strict';

function projectileHandler(id, configure, extra) {
        runtime.defineWeaponHandler(
            id,
            Object.assign(
                {
                    attack: function (p, w, c) {
                        return p.fireWeapon(
                            w,
                            c.angle == null ? p.angle : c.angle,
                            c.power || 1,
                            c.burstIndex || 0,
                        );
                    },
                    configureProjectile: configure || function () {},
                },
                extra || {},
            ),
        );
    }

function toolCone(p, w, c, reach, arc, force, mode) {
        if (mode === 'blower' && synergyActive(p, 'galeEngine')) {
            reach *= 1.32;
            force *= 1.34;
        }
        var a = c.angle == null ? p.angle : c.angle,
            ox = p.x + Math.cos(a) * 20,
            oy = p.y + Math.sin(a) * 20,
            scale = weaponLevelScale(w),
            hits = 0,
            cleared = 0;
        for (var i = 0; i < enemies.length; i++) {
            var e = enemies[i];
            if (e.dead || e.hidden) continue;
            var dx = e.x - ox,
                dy = e.y - oy,
                d = Math.hypot(dx, dy),
                off = Math.abs(angleDiff(Math.atan2(dy, dx), a));
            if (d > reach + e.radius || off > arc * 0.5 + Math.atan2(e.radius, Math.max(20, d))) continue;
            var falloff = 0.7 + 0.3 * (1 - Math.min(1, d / reach));
            damageEnemy(e, w.damage * scale * (c.power || 1) * p.damageMultiplier() * falloff, {
                direct: true,
                status: mode === 'microwave' ? 'burn' : '',
                knockback: force,
                angle: a,
                sourceId: w.id,
                silent: hits >= 4,
            });
            hits++;
        }
        if (mode !== 'microwave')
            for (var j = 0; j < bullets.length; j++) {
                var b = bullets[j];
                if (b.dead || b.friendly) continue;
                var bx = b.x - ox,
                    by = b.y - oy,
                    bd = Math.hypot(bx, by);
                if (bd > reach || Math.abs(angleDiff(Math.atan2(by, bx), a)) > arc * 0.5) continue;
                if (mode === 'vacuum') {
                    b.dead = true;
                    cleared++;
                } else {
                    b.vx += Math.cos(a) * Math.abs(force) * 0.65;
                    b.vy += Math.sin(a) * Math.abs(force) * 0.65;
                    if (bd < 65) {
                        b.dead = true;
                        cleared++;
                    }
                }
            }
        for (var k = 0; k < biomeProps.length; k++) {
            var prop = biomeProps[k];
            if (
                !prop.dead &&
                withinRadius(prop.x, prop.y, ox, oy, reach + prop.radius) &&
                Math.abs(angleDiff(Math.atan2(prop.y - oy, prop.x - ox), a)) < arc * 0.5
            )
                hitBiomeProp(prop, w.id);
        }
        if (mode === 'microwave')
            spawnField(ox + Math.cos(a) * reach * 0.78, oy + Math.sin(a) * reach * 0.78, 52, 'fire', 115);
        if (mode === 'vacuum' && cleared && p)
            p.mana = Math.min(p.maxMana, p.mana + Math.min(3, cleared * 0.45));
        pushEffect({
            type: 'toolPulse',
            x: ox,
            y: oy,
            angle: a,
            reach: reach,
            arc: arc,
            mode: mode,
            color: w.color,
        });
        screenShake = Math.max(screenShake, mode === 'blower' ? 1.7 : mode === 'microwave' ? 2.1 : 0.8);
        return hits;
    }

function bowProjectile(p, w, o, state) {
        o.type = 'arrow';
        o.radius = 4;
        o.pierce = state.power > 1.45 ? 2 : 0;
        o.split = w.handler === 'splitBow' ? (state.power > 1.45 ? 3 : 2) : w.handler === 'mothBow' ? 4 : 0;
        o.mark = w.handler === 'markArrow';
        o.starMark = w.handler === 'starBow';
    }

function isClassicRework(w) { return !!(w && CLASSIC_REWORK_IDS.indexOf(w.id) >= 0); }

function isClassicMagazine(w) { return !!(w && (w.id === 'rustPistol' || w.id === 'scattergun')); }

function classicBoxMagazine(w) { return !!(w && (w.id==='rustPistol' || (w.id==='scattergun' && w.level>=3))); }

function classicScatterFalloff(distance) {
    // The original point-blank bonus stays; past it the pellets lose power gradually.
    return distance <= 125 ? 1.75 : distance < 225 ? 1.75 - (distance-125)*.0075 : Math.max(.36,1-(distance-225)*.0028);
}

function classicCreateState(w) {
    var capacity=w.magazine==null?(w.id==='rustPistol'?8:w.id==='scattergun'?5:0):w.magazine;
    return {weapon:w,capacity:capacity,ammo:capacity,reloadRemaining:0,reloadTotal:0,reloadProgress:0,
        reloadStage:'none',pumpRemaining:0,pumpTotal:310,pumpProgress:0,recoil:0,muzzleMs:0,
        spin:0,spinAngle:0,spinSound:false,catchMs:0,cog:null,shots:0,reloads:0,catches:0,
        ejectDone:false,lastX:0,lastY:0,lastAngle:0,lastShotMastery:false};
}

function classicState(p,w) {
    if (!p || !isClassicRework(w)) return null;
    if (!Object.prototype.hasOwnProperty.call(p,'classicStates')) {
        p.classicStates=new WeakMap();p.classicStateList=[];
    }
    var s=p.classicStates.get(w);
    if (!s) {s=classicCreateState(w);p.classicStates.set(w,s);p.classicStateList.push(s);}
    return s;
}

function classicContextState(p,w,c) {
    if (c && c.echo) return classicCreateState(w);
    var slotOwner = p || player;
    if (c && c.floating && slotOwner && slotOwner.floatingSlots) {
        var slot=null;
        for(var i=0;i<slotOwner.floatingSlots.length;i++)if(slotOwner.floatingSlots[i]&&slotOwner.floatingSlots[i].id===w.id){slot=slotOwner.floatingSlots[i];break;}
        if (slot) {if (!slot.classic || slot.classic.weapon!==w) slot.classic=classicCreateState(w);return slot.classic;}
    }
    return classicState(p,w);
}

function classicReload(p,w,s) {
    w=w||p.weapon;s=s||classicState(p,w);
    if (!isClassicMagazine(w) || !s || s.reloadRemaining>0 || s.ammo>=s.capacity || s.pumpRemaining>0) return false;
    s.reloadTotal=w.id==='scattergun'&&w.level>=3?1000:(w.reloadMs==null?(w.id==='scattergun'?510:800):w.reloadMs);
    s.reloadRemaining=s.reloadTotal;s.reloadProgress=0;
    s.reloadStage=classicBoxMagazine(w)?'remove':'shell';s.reloads++;
    classicActionSound(p,w,'reload');
    return true;
}

function classicEject(s,shell) {
    if (runtimeSettings.graphicsParticles==='off' || !isPartyVisible(s.lastX,s.lastY,120)) return;
    var side=s.lastAngle+Math.PI/2;
    pushEffect({type:'classicCasing',x:s.lastX+Math.cos(s.lastAngle)*19,y:s.lastY+Math.sin(s.lastAngle)*19,
        vx:Math.cos(side)*2.6,vy:Math.sin(side)*2.6,height:4,lift:1.8,angle:s.lastAngle,spin:.29,
        shell:!!shell,age:0,life:1});
}

function classicAdvanceState(p,s,ms,held) {
    var w=s.weapon, oldStage19=s.reloadStage, wasReload19=s.reloadRemaining>0;
    s.recoil*=Math.exp(-ms/88);s.muzzleMs=Math.max(0,s.muzzleMs-ms);s.catchMs=Math.max(0,s.catchMs-ms);
    if (w.id==='starforgeMinigun') {
        var target=held?1:0;
        s.spin=clamp(s.spin+(target?ms/350:-ms/540),0,1);
        s.spinAngle+=ms*.028*s.spin;
        if (held && !s.spinSound) {classicActionSound(p,w,'spin');s.spinSound=true;}
        if (!held) s.spinSound=false;
    }
    if (s.pumpRemaining>0) {
        s.pumpRemaining=Math.max(0,s.pumpRemaining-ms);s.pumpProgress=1-s.pumpRemaining/s.pumpTotal;
        if (s.pumpProgress>=.46&&!s.ejectDone) {s.ejectDone=true;classicEject(s,true);classicActionSound(p,w,'pump');}
        if (s.pumpRemaining===0 && s.ammo===0) classicReload(p,w,s);
    }
    if (s.reloadRemaining>0) {
        s.reloadRemaining=Math.max(0,s.reloadRemaining-ms);s.reloadProgress=1-s.reloadRemaining/s.reloadTotal;
        if (classicBoxMagazine(w)) {
            var stage=s.reloadProgress<.28?'remove':s.reloadProgress<.76?'insert':'chamber';
            if (stage!==s.reloadStage) {s.reloadStage=stage;classicActionSound(p,w,'reload');}
            if (s.reloadRemaining===0) {s.ammo=s.capacity;s.reloadStage='none';}
        } else if (s.reloadRemaining===0) {
            s.ammo=Math.min(s.capacity,s.ammo+1);classicActionSound(p,w,'reload');
            if (s.ammo<s.capacity) {s.reloadRemaining=s.reloadTotal;s.reloadProgress=0;}
            else {s.reloadStage='none';s.reloadProgress=1;}
        }
    }
    if (s.cog && s.cog.dead) s.cog=null;
}

function classicFireVolley(p,w,c) {
    var s=classicContextState(p,w,c),isAmmo=isClassicMagazine(w);
    if (isAmmo) {
        if (s.reloadRemaining>0 || s.pumpRemaining>0) return false;
        if (s.ammo<=0) {classicReload(p,w,s);return false;}
        s.ammo--;
    }
    s.lastX=p.x;s.lastY=p.y;s.lastAngle=c.angle==null?p.angle:c.angle;
    if(w.id==='scattergun')s.pumpTotal=w.level>=3?180:310;
    s.shots++;s.recoil=1;s.muzzleMs=60;s.lastShotMastery=w.id==='rustPistol'&&!w.evolutions&&w.level>=3&&w.shots%5===0;
    classicBaseFire.call(p,w,s.lastAngle,c.power||1,c.burstIndex||0);
    if (w.id==='scattergun') {s.pumpRemaining=s.pumpTotal;s.pumpProgress=0;s.ejectDone=false;}
    else if (w.id==='rustPistol') {classicEject(s,false);if(s.ammo===0)classicReload(p,w,s);}
    classicActionSound(p,w,'shot');
    return true;
}





function classicRect(g,x,y,w,h,color){g.fillStyle=color;g.fillRect(x,y,w,h);g.strokeStyle='#1b1819';g.lineWidth=1.5;g.strokeRect(x,y,w,h);}

function classicCogArt(g,x,y,r,color,angle){g.save();g.translate(x,y);g.rotate(angle||0);g.fillStyle=color;g.strokeStyle='#30281b';g.lineWidth=1.6;g.beginPath();for(var i=0;i<16;i++){var a=i*TAU/16,cr=i%2?r*.72:r;if(i===0)g.moveTo(Math.cos(a)*cr,Math.sin(a)*cr);else g.lineTo(Math.cos(a)*cr,Math.sin(a)*cr);}g.closePath();g.fill();g.stroke();g.fillStyle='#443d32';g.beginPath();g.arc(0,0,r*.35,0,TAU);g.fill();g.fillStyle='#fff0b3';g.beginPath();g.arc(0,0,2,0,TAU);g.fill();g.restore();}

function gun184Is(w){return !!(w&&GUN184_IDS.indexOf(w.id)>=0);}

function gun184Create(p,w){
    var capacity=w.magazine==null?(w.id==='ricochetRevolver'?6:18):w.magazine;
    return {weapon:w,owner:p,ammo:capacity,capacity:capacity,recoil:0,muzzleMs:0,hammer:0,
        cylinderAngle:0,reloadRemaining:0,reloadTotal:0,reloadProgress:0,reloadStage:'none',
        cooldownMs:0,burstRemaining:0,burstDelay:0,burstGap:66,burstAngle:0,burstPower:1,
        shotIndex:0,shots:0,reloads:0,casings:0,lastX:0,lastY:0,lastAngle:0,spentCases:0};
}

function gun184State(p,w,c){
    if(!p||!gun184Is(w))return null;
    if(c&&c.echo||c&&c.displayOnly&&!c.floating)return gun184Create(p,w);
    if(c&&c.floating){
        var slots=(player&&player.floatingSlots)||p.floatingSlots||[],slot=c.slot;
        if(!slot)for(var i=0;i<slots.length;i++)if(slots[i]&&slots[i].id===w.id){slot=slots[i];break;}
        if(slot){if(!slot.gun184||slot.gun184.weapon!==w)slot.gun184=gun184Create(p,w);slot.gun184.slot=slot;return slot.gun184;}
    }
    if(!Object.prototype.hasOwnProperty.call(p,'gun184States')){p.gun184States=new WeakMap();p.gun184StateList=[];}
    var s=p.gun184States.get(w);
    if(!s){s=gun184Create(p,w);p.gun184States.set(w,s);p.gun184StateList.push(s);}
    return s;
}

function gun184Cancel(s){if(s){s.burstRemaining=0;s.burstDelay=0;}}

function gun184CancelActions(p,w){
    (p.gun184StateList||[]).forEach(function(s){if(s.weapon===w)gun184Cancel(s);});
    (p.floatingSlots||[]).forEach(function(slot){if(slot&&slot.id===w.id)gun184Cancel(slot.gun184);});
}

function gun184Muzzle(p,w,s,angle){
    var r=s?s.recoil:0,barrel=w.id==='ricochetRevolver'?42:44,
        kick=w.id==='ricochetRevolver'?5:3.6,lift=w.id==='ricochetRevolver'?.065:.025,
        turn=-r*lift,x=barrel*Math.cos(turn)+.5*Math.sin(turn)-r*kick,
        y=barrel*Math.sin(turn)-.5*Math.cos(turn);
    return {x:p.x+Math.cos(angle)*x-Math.sin(angle)*y,y:p.y+Math.sin(angle)*x+Math.cos(angle)*y};
}

function gun184Reload(p,w,s){
    w=w||p.weapon;s=s||gun184State(p,w);
    if(!s||s.reloadRemaining>0||s.ammo>=s.capacity)return false;
    gun184Cancel(s);s.reloadTotal=w.reloadMs==null?(w.id==='ricochetRevolver'?1450:1250):w.reloadMs;
    s.reloadRemaining=s.reloadTotal;s.reloadProgress=0;s.reloadStage=w.id==='ricochetRevolver'?'open':'remove';s.reloads++;
    classicActionSound(p,w,w.id==='ricochetRevolver'?'cylinderOpen':'magazineOut');return true;
}

function gun184Eject(s){classicEject(s,false);s.casings++;}

function gun184Round(p,w,s,c){
    if(!c.echo&&(s.reloadRemaining>0||s.ammo<=0)){
        if(s.ammo<=0)gun184Reload(p,w,s);return false;
    }
    var angle=c.angle==null?p.angle:c.angle,index=c.burstIndex||0;
    if(!c.echo)s.ammo--;
    s.lastX=p.x;s.lastY=p.y;s.lastAngle=angle;s.shotIndex=index;s.shots++;
    s.recoil=Math.min(1.8,s.recoil*.55+1);s.muzzleMs=55;s.hammer=1;
    s.cylinderAngle+=Math.PI/3;
    // The existing volley path retains criticals, resonance, accessories and projectile hooks.
    var fireAngle=angle+(w.id==='burstCarbine'?index*.012:0),previous=gun184ShotContext;
    gun184ShotContext={p:p,w:w,s:s,angle:fireAngle};
    try{gun184BaseFire.call(p,w,fireAngle,c.power||1,index);}finally{gun184ShotContext=previous;}
    if(runtime.weaponAudio)runtime.weaponAudio.action(w.id,'shot',c.echo?.48:c.floating?.6:1);
    if(w.id==='burstCarbine')gun184Eject(s);else if(!c.echo)s.spentCases++;
    if(!c.echo&&s.ammo===0){gun184Cancel(s);gun184Reload(p,w,s);}
    return true;
}

function gun184Attack(p,w,c){
    c=c||{};var s=gun184State(p,w,c);
    if(c.round)return gun184Round(p,w,s,c);
    if(!c.echo&&(s.reloadRemaining>0||s.cooldownMs>0||s.burstRemaining>0))return false;
    if(!c.echo&&s.ammo<=0){gun184Reload(p,w,s);return false;}
    if(!c.echo){
        s.owner=p;s.cooldownMs=w.rate/p.attackRateMultiplier();
        s.burstAngle=c.angle==null?p.angle:c.angle;s.burstPower=c.power||1;
        s.burstGap=66/p.attackRateMultiplier();
    }
    var result=gun184Round(p,w,s,c);
    if(result&&!c.echo&&w.id==='burstCarbine'&&s.ammo>0){s.burstRemaining=Math.min(2,s.ammo);s.burstDelay=s.burstGap;}
    return result;
}

function gun184Refill(s){
    if(!s)return;s.ammo=s.capacity;s.reloadRemaining=0;s.reloadProgress=0;s.reloadStage='none';
    s.cooldownMs=0;s.recoil=0;s.muzzleMs=0;s.spentCases=0;gun184Cancel(s);
}

function gun184Advance(p,s,ms){
    var w=s.weapon;
    s.recoil*=Math.exp(-ms/98);s.hammer*=Math.exp(-ms/58);s.muzzleMs=Math.max(0,s.muzzleMs-ms);
    s.cooldownMs=Math.max(0,s.cooldownMs-ms);
    if(s.reloadRemaining>0){
        s.reloadRemaining=Math.max(0,s.reloadRemaining-ms);s.reloadProgress=1-s.reloadRemaining/s.reloadTotal;
        var u=s.reloadProgress,stage=w.id==='ricochetRevolver'?(u<.18?'open':u<.37?'eject':u<.82?'load':'close'):(u<.28?'remove':u<.78?'insert':'chamber');
        if(stage!==s.reloadStage){
            s.reloadStage=stage;
            var action=w.id==='ricochetRevolver'?({open:'cylinderOpen',eject:'cylinderEject',load:'cylinderSeat',close:'cylinderClose'}[stage]):({remove:'magazineOut',insert:'magazineIn',chamber:'bolt'}[stage]);
            classicActionSound(p,w,action);
            if(w.id==='ricochetRevolver'&&stage==='eject'){for(var i=0;i<s.spentCases;i++)gun184Eject(s);s.spentCases=0;}
        }
        if(s.reloadRemaining===0){s.ammo=s.capacity;s.reloadStage='none';s.reloadProgress=1;s.spentCases=0;}
    }
    if(!s.burstRemaining)return;
    if(p!==player||!gameActive||p.hp<=0){gun184Cancel(s);return;}
    if(s.slot){
        if((p.floatingSlots||[]).indexOf(s.slot)<0||s.slot.id!==w.id){gun184Cancel(s);return;}
    }else if(p.weapon!==w||p.hp<=0){gun184Cancel(s);return;}
    s.burstDelay-=ms;
    while(s.burstRemaining>0&&s.burstDelay<=0&&s.reloadRemaining===0){
        var index=3-s.burstRemaining;s.burstRemaining--;s.burstDelay+=s.burstGap;
        var shooter=p;
        if(s.slot){shooter=Object.create(p);shooter.x=s.slot.x;shooter.y=s.slot.y;shooter.angle=s.burstAngle;shooter.weapon=w;shooter.memoryPrimed=false;}
        runtime.weapons.execute(shooter,w,{angle:s.burstAngle,power:s.burstPower,burstIndex:index,round:true,floating:!!s.slot,slot:s.slot});
    }
}

function gun184Snapshot(s){return {id:s.weapon.id,ammo:s.ammo,capacity:s.capacity,shots:s.shots,casings:s.casings,recoil:s.recoil,
    reloadRemaining:s.reloadRemaining,reloadStage:s.reloadStage,reloadProgress:s.reloadProgress,burstRemaining:s.burstRemaining,shotIndex:s.shotIndex};}

function art184Rect(g,x,y,w,h,color){g.fillStyle=color;g.strokeStyle='#231c20';g.lineWidth=1.5;g.fillRect(x,y,w,h);g.strokeRect(x,y,w,h);}

function art184Line(g,x1,y1,x2,y2,color,width){g.strokeStyle=color;g.lineWidth=width||1.5;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();}

function art184FateColor(f){return runtime.fantasy184&&runtime.fantasy184.fateColor?runtime.fantasy184.fateColor(f):({Ember:'#f99d50',Frost:'#9bdef5',Storm:'#f8e786',Void:'#c19cfa'}[f]||'#eedbad');}

function art184Card(g,x,y,angle,fate){
    g.save();g.translate(x,y);g.rotate(angle||0);art184Rect(g,-4.5,-7,9,14,'#f2e4c7');
    g.strokeStyle=art184FateColor(fate);g.fillStyle=g.strokeStyle;g.lineWidth=1.6;g.beginPath();
    if(runtime.fantasy184&&runtime.fantasy184.fateSymbol)runtime.fantasy184.fateSymbol(g,fate,3.4);
    else if(fate==='Ember'){g.moveTo(0,-4);g.quadraticCurveTo(5,1,0,4);g.quadraticCurveTo(-4,2,0,-4);g.fill();}
    else if(fate==='Frost'){g.moveTo(-3,0);g.lineTo(3,0);g.moveTo(0,-4);g.lineTo(0,4);g.moveTo(-2,-2);g.lineTo(2,2);g.moveTo(-2,2);g.lineTo(2,-2);g.stroke();}
    else if(fate==='Storm'){g.moveTo(1,-4);g.lineTo(-2,0);g.lineTo(1,0);g.lineTo(-1,4);g.stroke();}
    else {g.arc(0,0,3,0,TAU);g.fill();g.fillStyle='#f2e4c7';g.beginPath();g.arc(1,-1,2,0,TAU);g.fill();}
    g.restore();
}



function ammo185Is(w){return !!(w&&AMMO185_DEFS[w.id]);}

function ammo185Create(w){var d=AMMO185_DEFS[w.id];return {weapon:w,ammo:d.capacity,capacity:d.capacity,
    reloadRemaining:0,reloadTotal:d.reload,reloadProgress:0,reloadStage:'none',shots:0,reloads:0,
    recoil:0,muzzleMs:0,lastAngle:0,lastX:0,lastY:0};}

function ammo185State(p,w,c){
    if(!p||!ammo185Is(w))return null;
    if(c&&c.echo||c&&c.displayOnly&&!c.floating)return ammo185Create(w);
    if(c&&c.floating){
        var slots=player&&player.floatingSlots||p.floatingSlots||[],slot=c.slot;
        if(!slot)for(var i=0;i<slots.length;i++)if(slots[i]&&slots[i].id===w.id){slot=slots[i];break;}
        if(slot){if(!slot.ammo185||slot.ammo185.weapon!==w)slot.ammo185=ammo185Create(w);slot.ammo185.slot=slot;return slot.ammo185;}
    }
    if(!Object.prototype.hasOwnProperty.call(p,'ammo185States')){p.ammo185States=new WeakMap();p.ammo185StateList=[];}
    var s=p.ammo185States.get(w);if(!s){s=ammo185Create(w);p.ammo185States.set(w,s);p.ammo185StateList.push(s);}return s;
}

function ammo185Cancel(p,w){
    if(p!==player)return;
    for(var i=pendingShots.length-1;i>=0;i--){var q=pendingShots[i];
        if(q.kind==='gunImpact'&&ammo185Is(q.weapon)&&(!w||q.weapon===w))pendingShots.splice(i,1);
    }
}

function ammo185Reload(p,w,s,cancelPending){
    w=w||p.weapon;s=s||ammo185State(p,w);
    if(!s||s.reloadRemaining>0||s.ammo>=s.capacity)return false;
    if(!s.slot&&cancelPending!==false)ammo185Cancel(p,w);
    var baseReload=AMMO185_DEFS[w.id]?AMMO185_DEFS[w.id].reload:s.reloadTotal;
    s.reloadTotal=(w&&w.id==='rookCarbine'&&(w.level||1)>=3)?640:baseReload;
    s.reloadRemaining=s.reloadTotal;s.reloadProgress=0;s.reloadStage='remove';s.reloads++;
    if(w&&typeof w.onReloadStart185==='function')w.onReloadStart185(p,w,s);
    classicActionSound(p,w,'magazineOut');return true;
}

function ammo185Advance(p,s,ms){
    s.recoil*=Math.exp(-ms/82);s.muzzleMs=Math.max(0,s.muzzleMs-ms);
    if(s.reloadRemaining<=0)return;
    s.reloadRemaining=Math.max(0,s.reloadRemaining-ms);s.reloadProgress=1-s.reloadRemaining/s.reloadTotal;
    var stage=s.reloadProgress<.28?'remove':s.reloadProgress<.78?'insert':'seat';
    if(stage!==s.reloadStage){s.reloadStage=stage;classicActionSound(p,s.weapon,stage==='insert'?'magazineIn':'bolt');}
    if(s.reloadRemaining===0){s.ammo=s.capacity;s.reloadStage='none';s.reloadProgress=1;}
}

function ammo185Fire(p,w,c,fire){
    c=c||{};var s=ammo185State(p,w,c),free=!!c.echo;
    if(!free&&(s.reloadRemaining>0||s.ammo<=0)){if(s.ammo<=0)ammo185Reload(player||p,w,s,false);return false;}
    if(!free)s.ammo--;
    var previous=ammo185Execution,result;
    ammo185Execution={p:p,w:w,c:c,s:s};
    try{result=fire();}finally{ammo185Execution=previous;}
    if(result===false){if(!free)s.ammo++;return false;}
    if(!free){s.shots++;s.recoil=Math.min(1.5,s.recoil*.4+1);s.muzzleMs=50;
        s.lastX=p.x;s.lastY=p.y;s.lastAngle=c.angle==null?p.angle:c.angle;
        // The pending-shot iterator removes its own queue entry; never mutate that queue here.
        if(s.ammo===0)ammo185Reload(player||p,w,s,false);
    }
    return result;
}

function ammo185Refill(p){
    if(!p)return false;ammo185Cancel(p);
    function fill(s){if(!s)return;s.ammo=s.capacity;s.reloadRemaining=0;s.reloadProgress=0;s.reloadStage='none';s.recoil=0;}
    (p.ammo185StateList||[]).forEach(fill);(p.floatingSlots||[]).forEach(function(slot){if(slot)fill(slot.ammo185);});
    ammo185HUDKey='';syncSisuAmmoHUD();return true;
}

function ammo185Rect(g,x,y,w,h,color){g.fillStyle=color;g.strokeStyle='#243247';g.lineWidth=1.5;g.fillRect(x,y,w,h);g.strokeRect(x,y,w,h);}

function ammo185ToolState(s,w){return s.ammo185||s.player&&ammo185State(s.player,w,{floating:s.floating,displayOnly:s.displayOnly})||{};}

function chalkSlowFactor18(enemy) {
    return (enemy.chalkSlowUntil18 || 0) > gameTimeMs ? .85 : 1;
}

function heritageOriginal185(w,g,s){var pulse=(Math.sin(visualTick*.12)+1)/2;switch(w.id){case "hiveLauncher":
                    g.fillStyle = '#4d3b20';
                    g.beginPath();
                    g.moveTo(4, -8);
                    g.lineTo(31, -11);
                    g.lineTo(43, -6);
                    g.lineTo(43, 6);
                    g.lineTo(31, 11);
                    g.lineTo(4, 8);
                    g.closePath();
                    g.fill();
                    g.stroke();
                    g.strokeStyle = '#f6b93b';
                    g.lineWidth = 2;
                    for (var hv = 0; hv < 3; hv++) {
                        g.beginPath();
                        g.arc(18 + hv * 8, 0, 6, 0, TAU);
                        g.stroke();
                    }
                    g.fillStyle = '#ffe66d';
                    for (var hh = 0; hh < 3; hh++) {
                        g.beginPath();
                        g.arc(18 + hh * 8, 0, 2 + pulse, 0, TAU);
                        g.fill();
                    }
                    g.fillStyle = '#2d2413';
                    g.beginPath();
                    g.ellipse(42, 0, 4, 7, 0, 0, TAU);
                    g.fill();
                    break;
case "glassNeedler":
                    g.fillStyle = '#26383c';
                    g.beginPath();
                    g.moveTo(4, -7);
                    g.lineTo(27, -8);
                    g.lineTo(35, -4);
                    g.lineTo(35, 4);
                    g.lineTo(27, 8);
                    g.lineTo(4, 7);
                    g.closePath();
                    g.fill();
                    g.stroke();
                    g.fillStyle = '#7ed6df';
                    g.beginPath();
                    g.moveTo(21, -6);
                    g.lineTo(40, 0);
                    g.lineTo(21, 6);
                    g.lineTo(27, 0);
                    g.closePath();
                    g.fill();
                    g.strokeStyle = '#dffcff';
                    g.beginPath();
                    g.moveTo(34, 0);
                    g.lineTo(48, 0);
                    g.stroke();
                    for (var gn = 0; gn < 3; gn++) {
                        g.beginPath();
                        g.moveTo(13 + gn * 5, -4);
                        g.lineTo(16 + gn * 5, 0);
                        g.lineTo(13 + gn * 5, 4);
                        g.stroke();
                    }
                    break;
case "graveBell":
                    g.fillStyle = '#4d3a54';
                    g.fillRect(4, -2, 25, 4);
                    g.fillStyle = '#6d5a7a';
                    g.beginPath();
                    g.moveTo(28, -12);
                    g.quadraticCurveTo(42, -10, 45, 6);
                    g.lineTo(48, 10);
                    g.lineTo(24, 10);
                    g.lineTo(27, 6);
                    g.closePath();
                    g.fill();
                    g.strokeStyle = w.color;
                    g.lineWidth = 3;
                    g.stroke();
                    g.fillStyle = '#e7dcff';
                    g.beginPath();
                    g.arc(36, 12, 4, 0, TAU);
                    g.fill();
                    g.strokeStyle = '#fff';
                    g.lineWidth = 1;
                    g.beginPath();
                    g.arc(36, 0, 6 + pulse * 2, 0, TAU);
                    g.stroke();
                    break;
case "rainmaker":
                    g.fillStyle = '#395762';
                    g.fillRect(5, -2, 25, 4);
                    g.strokeStyle = '#55c7e8';
                    g.lineWidth = 4;
                    g.beginPath();
                    g.arc(38, 0, 13, Math.PI, TAU);
                    g.stroke();
                    g.beginPath();
                    g.moveTo(25, 0);
                    g.lineTo(51, 0);
                    g.stroke();
                    g.fillStyle = '#bcefff';
                    for (var rm = -1; rm <= 1; rm++) {
                        g.beginPath();
                        g.moveTo(32 + rm * 8, 5);
                        g.quadraticCurveTo(27 + rm * 8, 12, 32 + rm * 8, 15);
                        g.quadraticCurveTo(37 + rm * 8, 12, 32 + rm * 8, 5);
                        g.fill();
                    }
                    break;
case "scrapNailer":
                    g.fillStyle = '#544f47';
                    g.fillRect(4, -7, 32, 14);
                    g.fillStyle = '#8e8373';
                    g.fillRect(8, 7, 9, 11);
                    g.strokeStyle = '#d9d5cc';
                    g.lineWidth = 2;
                    g.strokeRect(4, -7, 32, 14);
                    for (var sn = 0; sn < 4; sn++) {
                        g.fillStyle = sn % 2 ? '#ddd8ce' : '#777168';
                        g.fillRect(16 + sn * 6, -2, 8, 4);
                    }
                    g.fillStyle = w.color;
                    g.beginPath();
                    g.moveTo(35, -5);
                    g.lineTo(48, 0);
                    g.lineTo(35, 5);
                    g.closePath();
                    g.fill();
                    break;
}}

DKBoot.add(8, "catalog-seed", function () {
(WEAPON_SEED = {});

/* rust-pistol */
WEAPON_SEED["rustPistol"] = Object.assign({}, GAME_DATA.weapons["rustPistol"], {
handler:"bullet",

});

/* scattergun */
WEAPON_SEED["scattergun"] = Object.assign({}, GAME_DATA.weapons["scattergun"], {
handler:"scatter",

});

/* iron-cleaver */
WEAPON_SEED["ironCleaver"] = Object.assign({}, GAME_DATA.weapons["ironCleaver"], {


});

/* ember-wand */
WEAPON_SEED["emberWand"] = Object.assign({}, GAME_DATA.weapons["emberWand"], {


});

/* oak-bow */
WEAPON_SEED["oakBow"] = Object.assign({}, GAME_DATA.weapons["oakBow"], {
handler:"bow",

});

/* copper-bellows */
WEAPON_SEED["copperBellows"] = Object.assign({}, GAME_DATA.weapons["copperBellows"], {


});

/* miners-pick */
WEAPON_SEED["minersPick"] = Object.assign({}, GAME_DATA.weapons["minersPick"], {


});

/* dew-scepter */
WEAPON_SEED["dewScepter"] = Object.assign({}, GAME_DATA.weapons["dewScepter"], {


});

/* reed-crossbow */
WEAPON_SEED["reedCrossbow"] = Object.assign({}, GAME_DATA.weapons["reedCrossbow"], {
handler:"bolt",

});

/* chalk-blaster */
WEAPON_SEED["chalkBlaster"] = Object.assign({}, GAME_DATA.weapons["chalkBlaster"], {
handler:"chalk",

});

/* candlefork */
WEAPON_SEED["candlefork"] = Object.assign({}, GAME_DATA.weapons["candlefork"], {


});

/* scrap-nailer */
WEAPON_SEED["scrapNailer"] = Object.assign({}, GAME_DATA.weapons["scrapNailer"], {
handler:"nailer",

});

/* flare-pistol */
WEAPON_SEED["flarePistol"] = Object.assign({}, GAME_DATA.weapons["flarePistol"], {
handler:"flare",

});

/* burst-carbine */
WEAPON_SEED["burstCarbine"] = Object.assign({}, GAME_DATA.weapons["burstCarbine"], {
handler:"bullet",

});

/* ricochet-revolver */
WEAPON_SEED["ricochetRevolver"] = Object.assign({}, GAME_DATA.weapons["ricochetRevolver"], {
handler:"bullet",

});

/* chain-flail */
WEAPON_SEED["chainFlail"] = Object.assign({}, GAME_DATA.weapons["chainFlail"], {
handler:"flail",

});

/* spark-staff */
WEAPON_SEED["sparkStaff"] = Object.assign({}, GAME_DATA.weapons["sparkStaff"], {


});

/* splitvine-bow */
WEAPON_SEED["splitvineBow"] = Object.assign({}, GAME_DATA.weapons["splitvineBow"], {


});

/* pocket-mortar */
WEAPON_SEED["pocketMortar"] = Object.assign({}, GAME_DATA.weapons["pocketMortar"], {
handler:"mortar",

});
});

DKBoot.add(10, "moonhook", function () {
WEAPON_SEED["moonhook"] = Object.assign({}, GAME_DATA.weapons["moonhook"], {


});

/* pollen-codex */
WEAPON_SEED["pollenCodex"] = Object.assign({}, GAME_DATA.weapons["pollenCodex"], {


});

/* glass-needler */
WEAPON_SEED["glassNeedler"] = Object.assign({}, GAME_DATA.weapons["glassNeedler"], {
handler:"needler",

});

/* gearspike-pike */
WEAPON_SEED["gearspikePike"] = Object.assign({}, GAME_DATA.weapons["gearspikePike"], {


});

/* mothwing-bow */
WEAPON_SEED["mothwingBow"] = Object.assign({}, GAME_DATA.weapons["mothwingBow"], {


});

/* coil-carbine */
WEAPON_SEED["coilCarbine"] = Object.assign({}, GAME_DATA.weapons["coilCarbine"], {
handler:"coil",

});

/* dice-cannon */
WEAPON_SEED["diceCannon"] = Object.assign({}, GAME_DATA.weapons["diceCannon"], {
handler:"dice",

});

/* frostbrand */
WEAPON_SEED["frostbrand"] = Object.assign({}, GAME_DATA.weapons["frostbrand"], {


});

/* storm-grimoire */
WEAPON_SEED["stormGrimoire"] = Object.assign({}, GAME_DATA.weapons["stormGrimoire"], {


});

/* falcon-repeater */
WEAPON_SEED["falconRepeater"] = Object.assign({}, GAME_DATA.weapons["falconRepeater"], {


});

/* prism-rifle */
WEAPON_SEED["prismRifle"] = Object.assign({}, GAME_DATA.weapons["prismRifle"], {
handler:"prism",

});

/* void-lantern */
WEAPON_SEED["voidLantern"] = Object.assign({}, GAME_DATA.weapons["voidLantern"], {


});

/* grave-bell */
WEAPON_SEED["graveBell"] = Object.assign({}, GAME_DATA.weapons["graveBell"], {


});

/* mirror-lance */
WEAPON_SEED["mirrorLance"] = Object.assign({}, GAME_DATA.weapons["mirrorLance"], {


});

/* constellation-bow */
WEAPON_SEED["constellationBow"] = Object.assign({}, GAME_DATA.weapons["constellationBow"], {


});

/* hive-launcher */
WEAPON_SEED["hiveLauncher"] = Object.assign({}, GAME_DATA.weapons["hiveLauncher"], {
handler:"hive",

});

/* echo-maul */
WEAPON_SEED["echoMaul"] = Object.assign({}, GAME_DATA.weapons["echoMaul"], {


});

/* rainmaker */
WEAPON_SEED["rainmaker"] = Object.assign({}, GAME_DATA.weapons["rainmaker"], {


});

/* tesla-rifle */
WEAPON_SEED["teslaRifle"] = Object.assign({}, GAME_DATA.weapons["teslaRifle"], {


});

/* phase-smg */
WEAPON_SEED["phaseSmg"] = Object.assign({}, GAME_DATA.weapons["phaseSmg"], {
handler:"phase",

});

/* starforge-minigun */
WEAPON_SEED["starforgeMinigun"] = Object.assign({}, GAME_DATA.weapons["starforgeMinigun"], {
handler:"minigun",

});

/* blood-moon-katana */
WEAPON_SEED["bloodMoonKatana"] = Object.assign({}, GAME_DATA.weapons["bloodMoonKatana"], {


});

/* comet-longbow */
WEAPON_SEED["cometLongbow"] = Object.assign({}, GAME_DATA.weapons["cometLongbow"], {


});

/* chrono-cannon */
WEAPON_SEED["chronoCannon"] = Object.assign({}, GAME_DATA.weapons["chronoCannon"], {


});

/* cathedral-organ */
WEAPON_SEED["cathedralOrgan"] = Object.assign({}, GAME_DATA.weapons["cathedralOrgan"], {


});

/* guillotine-yoyo */
WEAPON_SEED["guillotineYoyo"] = Object.assign({}, GAME_DATA.weapons["guillotineYoyo"], {


});

/* aurora-harpoon */
WEAPON_SEED["auroraHarpoon"] = Object.assign({}, GAME_DATA.weapons["auroraHarpoon"], {


});
});

DKBoot.add(12, "phoenix-fan", function () {
WEAPON_SEED["phoenixFan"] = Object.assign({}, GAME_DATA.weapons["phoenixFan"], {


});

/* gravity-saw */
WEAPON_SEED["gravitySaw"] = Object.assign({}, GAME_DATA.weapons["gravitySaw"], {


});

/* dragon-maw */
WEAPON_SEED["dragonMaw"] = Object.assign({}, GAME_DATA.weapons["dragonMaw"], {


});

/* portal-repeater */
WEAPON_SEED["portalRepeater"] = Object.assign({}, GAME_DATA.weapons["portalRepeater"], {


});

/* rift-rail */
WEAPON_SEED["riftRail"] = Object.assign({}, GAME_DATA.weapons["riftRail"], {


});

/* crowncrusher */
WEAPON_SEED["crowncrusher"] = Object.assign({}, GAME_DATA.weapons["crowncrusher"], {


});

/* astral-choir */
WEAPON_SEED["astralChoir"] = Object.assign({}, GAME_DATA.weapons["astralChoir"], {


});
});

DKBoot.add(14, "eclipse-bow", function () {
WEAPON_SEED["eclipseBow"] = Object.assign({}, GAME_DATA.weapons["eclipseBow"], {


});

/* catalog */
Object.keys(WEAPON_SEED).forEach(function (id) {
        runtime.defineWeapon(id, WEAPON_SEED[id]);
    });

/* catalog-seed-2 */
(CHAOS_WEAPONS = {});

/* rubber-mallet */
CHAOS_WEAPONS["rubberMallet"] = Object.assign({}, GAME_DATA.weapons["rubberMallet"], {


});

/* frying-pan */
CHAOS_WEAPONS["fryingPan"] = Object.assign({}, GAME_DATA.weapons["fryingPan"], {


});

/* toy-blaster */
CHAOS_WEAPONS["toyBlaster"] = Object.assign({}, GAME_DATA.weapons["toyBlaster"], {
handler:"toy",

});

/* stapler-gun */
CHAOS_WEAPONS["staplerGun"] = Object.assign({}, GAME_DATA.weapons["staplerGun"], {
handler:"stapler",

});

/* soup-ladle */
CHAOS_WEAPONS["soupLadle"] = Object.assign({}, GAME_DATA.weapons["soupLadle"], {


});

/* hair-dryer */
CHAOS_WEAPONS["hairDryer"] = Object.assign({}, GAME_DATA.weapons["hairDryer"], {


});

/* foam-launcher */
CHAOS_WEAPONS["foamLauncher"] = Object.assign({}, GAME_DATA.weapons["foamLauncher"], {


});

/* office-chair */
CHAOS_WEAPONS["officeChair"] = Object.assign({}, GAME_DATA.weapons["officeChair"], {


});

/* leaf-blower */
CHAOS_WEAPONS["leafBlower"] = Object.assign({}, GAME_DATA.weapons["leafBlower"], {


});

/* pizza-cutter */
CHAOS_WEAPONS["pizzaCutter"] = Object.assign({}, GAME_DATA.weapons["pizzaCutter"], {


});

/* keyboard-gun */
CHAOS_WEAPONS["keyboardGun"] = Object.assign({}, GAME_DATA.weapons["keyboardGun"], {


});

/* wifi-router */
CHAOS_WEAPONS["wifiRouter"] = Object.assign({}, GAME_DATA.weapons["wifiRouter"], {


});

/* vacuum-cleaner */
CHAOS_WEAPONS["vacuumCleaner"] = Object.assign({}, GAME_DATA.weapons["vacuumCleaner"], {


});

/* hot-sauce-bottle */
CHAOS_WEAPONS["hotSauceBottle"] = Object.assign({}, GAME_DATA.weapons["hotSauceBottle"], {


});

/* heckling-mouth */
CHAOS_WEAPONS["hecklingMouth"] = Object.assign({}, GAME_DATA.weapons["hecklingMouth"], {


});

/* blender */
CHAOS_WEAPONS["blender"] = Object.assign({}, GAME_DATA.weapons["blender"], {


});

/* microwave-wand */
CHAOS_WEAPONS["microwaveWand"] = Object.assign({}, GAME_DATA.weapons["microwaveWand"], {


});

/* traffic-cone */
CHAOS_WEAPONS["trafficCone"] = Object.assign({}, GAME_DATA.weapons["trafficCone"], {


});

/* disco-ball */
CHAOS_WEAPONS["discoBall"] = Object.assign({}, GAME_DATA.weapons["discoBall"], {


});

/* coffee-machine */
CHAOS_WEAPONS["coffeeMachine"] = Object.assign({}, GAME_DATA.weapons["coffeeMachine"], {


});

/* catalog-2 */
Object.keys(CHAOS_WEAPONS).forEach(function (id) {
        runtime.defineWeapon(id, CHAOS_WEAPONS[id]);
    });

['toyStar', 'staple', 'foam', 'pizza', 'glyph', 'disco', 'coffee', 'sauce'].forEach(function (id) {
        runtime.defineProjectileModel(id, { type: id, engine: 'runtime2-projectile' });
    });

(WEAPON_DEFS = runtime.content.weapons);
});

/* === src/content/weapons/core-arsenal-projectiles.js === */
/* content/weapons/core-arsenal-projectiles.js — Projectile and melee combat mechanics. */
'use strict';

DKBoot.add(27, "projectile-mechanics", function () {
function baseBulletStep185(s) {
        if (this.type === 'classicMortarShell') {
            this.age += s;
            var u = clamp(this.age / this.flightTotal, 0, 1);
            this.x = this.flightX + (this.landingX - this.flightX) * u;
            this.y = this.flightY + (this.landingY - this.flightY) * u;
            this.height = Math.sin(Math.PI * u) * (52 + this.flightTotal * 0.6);
            this.life = this.flightTotal - this.age;
            if (u >= 1) {
                this.x = this.landingX;
                this.y = this.landingY;
                this.noContact = false;
                this.expire();
            }
            return;
        }
        if (this.ballistic && typeof sisuUpdateBallisticBullet === 'function') {
            sisuUpdateBallisticBullet(this, s);
            return;
        }
        var projectileModel = runtime.content.projectileModels[this.type];
        if (projectileModel && typeof projectileModel.beforeUpdate === 'function' &&
            projectileModel.beforeUpdate(this, s) === false) return;
        if (this.type === 'arsenalBell') {
            if (this.launchDelay > 0) {
                this.launchDelay -= s;
                return;
            }
            this.age += s;
            this.life -= s;
            this.bellHeight = 225 * (1 - Math.pow(Math.min(1, this.age / this.bellDropTime), 2));
            if (this.life <= 0) {
                this.expire();
                return;
            }
            return;
        }
        if (this.type === 'arsenalThorn' && this.spineFinal && !this.glassWallMade && !(this.launchDelay > s))
            arsenalMakeGlassWall(this);
        if (this.riptide) {
            var turn = Math.sin(this.age * 0.082) * 0.021 * s,
                a = Math.atan2(this.vy, this.vx) + turn;
            this.vx = Math.cos(a) * this.speed;
            this.vy = Math.sin(a) * this.speed;
            this.currentAngle = a;
            if (intervalElapsed(this, 'currentTrailClock', s, 7)) {
                arsenalLimitFields('arsenalCurrent', 35);
                spawnField(this.x, this.y, 40, 'arsenalCurrent', 43, { angle: a });
            }
        }
        var bounceBefore = this.bounce;
        projectileFlight: {
            if (this.launchDelay > 0) {
                this.launchDelay -= s;
                if (this.launchDelay > 0) break projectileFlight;
                this.noContact = false;
                if (this.type !== 'arsenalThorn') this.ghost = false;
            }
            if (this.lodged) {
                this.age += s;
                this.life -= s;
                this.stickTimer += s;
                var target = this.stickId && arsenalEnemy(this.stickId);
                if (target) {
                    this.x = target.x + this.stickX;
                    this.y = target.y + this.stickY;
                }
                if (this.type === 'arsenalCard') {
                    if (this.stickTimer >= 300) arsenalRecall(this);
                } else if (this.type === 'arsenalJavelin') {
                    if (!target || this.life <= 0) {
                        this.dead = true;
                        break projectileFlight;
                    }
                    this.bleedTick += s;
                    if (this.bleedTick >= 60) {
                        this.bleedTick -= 60;
                        damageEnemy(target, Math.max(1, this.damage * 0.18), {
                            sourceId: this.sourceId,
                            direct: false,
                            silent: true,
                        });
                        addParticles(target.x, target.y, '#edb477', 3, 1.4);
                    }
                }
                break projectileFlight;
            }
            if (this.type === 'arsenalCard') {
                if (this.cardReturn) {
                    var ca = Math.atan2(player.y - this.y, player.x - this.x);
                    this.vx = Math.cos(ca) * 16;
                    this.vy = Math.sin(ca) * 16;
                    if (withinRadius(this.x, this.y, player.x, player.y, 22)) {
                        this.dead = true;
                        addParticles(player.x, player.y, '#fca7d8', 3, 1.4);
                        break projectileFlight;
                    }
                } else {
                    var sa = this.cardBaseAngle,
                        vel =
                            this.age < 30
                                ? this.speed
                                : this.speed * Math.max(0.16, 1 - (this.age - 30) / 20);
                    this.vx = Math.cos(sa) * vel;
                    this.vy = Math.sin(sa) * vel;
                    if (this.age >= 48) {
                        arsenalLodge(this);
                        break projectileFlight;
                    }
                }
            }
            if (this.type === 'arsenalGrenade' && this.age > 37) {
                this.vx *= Math.pow(0.977, s);
                this.vy *= Math.pow(0.977, s);
            }
            if (this.type === 'arsenalScythe') {
                if (this.age > 26) {
                    this.speed = Math.min(14, this.speed * Math.pow(1.064, s));
                    var da = Math.atan2(this.vy, this.vx);
                    this.vx = Math.cos(da) * this.speed;
                    this.vy = Math.sin(da) * this.speed;
                }
                if (intervalElapsed(this, 'demonTrail', s, 4))
                    addParticles(this.x, this.y, '#a96aff', 1, 1.3);
            }
            if (this.type === 'arsenalBee' && this.age > this.beeDelay) this.homing = 0.08;
            if (this.type === 'arsenalChakram' && this.returningHome) this.ghost = true;
            if (this.type === 'arsenalVampire' && this.age > 22) {
                this.damage *= Math.pow(0.966, s);
            }
            if (this.type === 'arsenalRainbow') {
                this.color = 'hsl(' + ((this.age * 8) % 360) + ',95%,73%)';
                if (intervalElapsed(this, 'rainbowTrail', s, 2))
                    addParticles(this.x, this.y, this.color, 1, 1.1);
            }
            if (this.type === 'arsenalMagnet') {
                this.magnetTick += s;
                if (this.magnetTick >= 12) {
                    this.magnetTick -= 12;
                    var mt = closestEnemy(this.x, this.y, 310);
                    if (mt) {
                        damageEnemy(mt, this.damage, {
                            status: 'shock',
                            direct: true,
                            sourceId: this.sourceId,
                            silent: true,
                        });
                        addBeam(this.x, this.y, mt.x, mt.y, '#99fff5', 3);
                        addParticles(mt.x, mt.y, '#d2fff8', 3, 1.6);
                    }
                }
            }

            this.age += s;
            this.life -= s;
            var isLowFpsTrail = runtimeSettings && runtimeSettings.graphicsTrails === 'lowfps';
            var trailSamplePeriod = isLowFpsTrail ? 2.4 : 1.0;
            if (intervalElapsed(this, 'trailClock', s, trailSamplePeriod)) {
                var trailMax =
                    this.vortex ||
                    this.chrono ||
                    this.sourceId === 'cometLongbow' ||
                    this.sourceId === 'eclipseBow'
                        ? 11
                        : isLowFpsTrail
                          ? (this.friendly ? 6 : 3)
                          : (this.friendly ? 10 : 5);
                this.trailX[this.trailHead] = this.x;
                this.trailY[this.trailHead] = this.y;
                this.trailHead = (this.trailHead + 1) % 12;
                this.trailCount = Math.min(trailMax, this.trailCount + 1);
            }
            if (this.returning && (this.age >= this.returnAge || this.returningHome)) {
                if (!this.returningHome) {
                    this.returningHome = true;
                    this.hitIds = {};
                    addRing(this.x, this.y, this.color, 24, 2);
                }
                var homeAngle = Math.atan2(player.y - this.y, player.x - this.x);
                var currentAngle = Math.atan2(this.vy, this.vx);
                currentAngle += angleDiff(homeAngle, currentAngle) * 0.14 * s;
                this.vx = Math.cos(currentAngle) * this.speed * 1.15;
                this.vy = Math.sin(currentAngle) * this.speed * 1.15;
                if (withinRadius(this.x, this.y, player.x, player.y, player.radius + 12)) {
                    this.dead = true;
                    addParticles(this.x, this.y, this.color, 3, 1.8);
                    break projectileFlight;
                }
            }
            if (this.clearsBullets) {
                for (var cb = 0; cb < bullets.length; cb++) {
                    var hostile = bullets[cb];
                    if (
                        hostile !== this &&
                        !hostile.dead &&
                        !hostile.friendly &&
                        withinRadius(hostile.x, hostile.y, this.x, this.y, hostile.radius + this.radius + 5)
                    ) {
                        hostile.dead = true;
                        addParticles(hostile.x, hostile.y, this.color, 3, 2);
                    }
                }
            }
            var slow = !this.friendly && worldSlowTimer > 0 ? 0.45 : 1;
            if (this.homing && this.friendly) {
                var target = closestEnemy(this.x, this.y, 430, this.hitIds);
                if (target) {
                    var desired = Math.atan2(target.y - this.y, target.x - this.x);
                    var current = Math.atan2(this.vy, this.vx);
                    current += angleDiff(desired, current) * this.homing * s;
                    this.vx = Math.cos(current) * this.speed;
                    this.vy = Math.sin(current) * this.speed;
                }
            }
            if (this.vortex) {
                for (var i = 0; i < enemies.length; i++) {
                    var e = enemies[i];
                    if (e.dead) continue;
                    var d = Math.hypot(e.x - this.x, e.y - this.y);
                    if (d < this.vortex) {
                        var a = Math.atan2(this.y - e.y, this.x - e.x);
                        e.x += Math.cos(a) * (1 - d / this.vortex) * 1.5 * s;
                        e.y += Math.sin(a) * (1 - d / this.vortex) * 1.5 * s;
                    }
                }
            }
            this.x += this.vx * s * slow;
            this.y += this.vy * s * slow;
            if (
                this.life <= 0 ||
                Math.abs(this.x) > WORLD_LIMIT + 500 ||
                Math.abs(this.y) > WORLD_LIMIT + 500
            ) {
                this.expire();
                break projectileFlight;
            }

            if (!this.ghost && !this.throwSweepEnabled185)
                for (var oi = 0; oi < obstacles.length; oi++) {
                    var o = obstacles[oi];
                    var odx = this.x - o.x,
                        ody = this.y - o.y,
                        orad = o.radius + this.radius,
                        od2 = odx * odx + ody * ody;
                    if (od2 < orad * orad) {
                        if (this.bounce > 0) {
                            var olen = Math.sqrt(od2) || 1,
                                nx = odx / olen;
                            var ny = ody / olen;
                            var dot = this.vx * nx + this.vy * ny;
                            this.vx -= 2 * dot * nx;
                            this.vy -= 2 * dot * ny;
                            this.bounce--;
                            this.damage *= 1.12;
                            this.x = o.x + nx * (o.radius + this.radius + 2);
                            this.y = o.y + ny * (o.radius + this.radius + 2);
                            addParticles(this.x, this.y, this.color, 3, 2);
                        } else if (this.returning) {
                            this.returningHome = true;
                            this.hitIds = {};
                            this.vx *= -0.7;
                            this.vy *= -0.7;
                        } else {
                            this.expire();
                        }
                        break;
                    }
                }
        }
        if (this.bounce < bounceBefore && (this.type === 'arsenalWater' || this.riptide)) {
            arsenalImpact(this.x, this.y, 'water', '#99e4fa', 38);
            sfx('water');
        }
        if (this.type === 'arsenalGrenade' && this.bounce < bounceBefore) {
            arsenalImpact(this.x, this.y, 'bounce', '#ffc2dd', 22);
        }
        if (!this.dead && projectileModel && typeof projectileModel.afterUpdate === 'function')
            projectileModel.afterUpdate(this, s);
        if (
            this.type === 'classicCog' &&
            this.dead &&
            this.classicOwner &&
            !this.classicCaught &&
            this.returningHome &&
            withinRadius(this.x, this.y, this.classicOwner.x, this.classicOwner.y, this.classicOwner.radius + 14)
        ) {
            var cogOwner = this.classicOwner,
                cogWeapon = this.classicWeapon,
                cogState = classicState(cogOwner, cogWeapon);
            this.classicCaught = true;
            cogState.catches++;
            cogState.catchMs = 190;
            cogState.cog = null;
            cogOwner.lastShot = Math.min(
                cogOwner.lastShot,
                gameTimeMs - cogWeapon.rate / cogOwner.attackRateMultiplier() + 110,
            );
            addRing(
                cogOwner.x + Math.cos(cogOwner.angle) * 15,
                cogOwner.y + Math.sin(cogOwner.angle) * 15,
                '#fff0b4',
                21,
                1.5,
            );
            classicActionSound(cogOwner, cogWeapon, 'catch');
        }
        if (this.sourceId === 'ricochetRevolver' && this.bounce < bounceBefore) {
            this.bankBounces = (this.bankBounces || 0) + bounceBefore - this.bounce;
            pushEffect({
                type: 'gun184BankSpark',
                x: this.x,
                y: this.y,
                angle: Math.atan2(this.vy, this.vx),
                color: this.color,
                life: 1,
            });
            classicActionSound(player, WEAPON_DEFS.ricochetRevolver, 'impact');
        }
    }

Bullet.prototype.update = function (step) {
        if ((networkRole !== 'guest' || this._isLocalSimBullet) && typeof sweptProjectile18 === 'function' && sweptProjectile18(this)) {
            this.throwSweepEnabled185 = true;
            if (this.noContact || this.lodged || this.launchDelay > 0) {
                baseBulletStep185.call(this, step);
            } else {
                var isThrownProj = runtime.combat185 && runtime.combat185.isThrown(this),
                    parts = isThrownProj
                        ? Math.min(
                              18,
                              Math.max(
                                  1,
                                  Math.ceil((Math.hypot(this.vx, this.vy) * step) / Math.max(4, this.radius)),
                              ),
                          )
                        : 1,
                    slice = step / parts;
                for (var n = 0; n < parts && !this.dead; n++) {
                    var x0 = this.throwFirstX185 == null ? this.x : this.throwFirstX185,
                        y0 = this.throwFirstY185 == null ? this.y : this.throwFirstY185;
                    this.throwFirstX185 = null;
                    this.throwFirstY185 = null;
                    baseBulletStep185.call(this, slice);
                    if (!this.dead && !this.noContact && runtime.combat185)
                        runtime.combat185.travelContact(this, x0, y0, this.x, this.y);
                    if (!this.friendly) {
                        this.throwSweepEnabled185 = false;
                        break;
                    }
                }
            }
        } else {
            this.throwSweepEnabled185 = false;
            baseBulletStep185.call(this, step);
        }
        if (networkRole !== 'guest') runtime.skills.afterHostileBulletStep(this);
    };

function baseBulletExpire185() {
        if (this.dead) return;
        var projectileModel = runtime.content.projectileModels[this.type];
        if (projectileModel && typeof projectileModel.onExpire === 'function' &&
            projectileModel.onExpire(this) === false) return;
        if (this.type === 'arsenalRainbow') arsenalPrismDetonate(this);
        else if (this.type === 'arsenalBell') arsenalBellLand(this);
        else if (this.type === 'arsenalGrenade') arsenalImpact(this.x, this.y, 'blast', '#ffbdcf', 84);
        else if (this.type === 'arsenalWater') arsenalImpact(this.x, this.y, 'water', '#8bd9fa', 38);
        if (this.type === 'arsenalCard' && !this.cardReturn && !this.dead) {
            arsenalLodge(this);
            return;
        }
        if (this.type === 'arsenalSerpent' && !this.dead) arsenalShatter(this);
        if (this.dead) return;
        this.dead = true;
        if (this.blast)
            explode(
                this.x,
                this.y,
                this.blast,
                this.damage,
                this.friendly,
                this.color,
                this.status,
                this.chrono,
            );
        if (this.sourceId === 'iceBomber' && !this.friendly) {
            spawnField(this.x, this.y, 86, 'enemyFrost', 155);
            addRing(this.x, this.y, '#d8f4ff', 87, 4);
        }
        if (this.sourceId === 'hotSauceBottle' && this.friendly) {
            spawnField(this.x, this.y, 64, 'fire', 135);
            addParticles(this.x, this.y, '#ffb363', 12, 3.2);
        }
        if (this.hive && this.friendly) {
            for (var hw = 0; hw < this.hive; hw++) {
                var ha = (hw * TAU) / this.hive + rand(-0.18, 0.18);
                bullets.push(
                    new Bullet({
                        x: this.x,
                        y: this.y,
                        angle: ha,
                        speed: 9,
                        damage: this.damage * 0.34,
                        friendly: true,
                        color: '#ffe66d',
                        sourceId: 'hiveWasp',
                        type: 'wasp',
                        radius: 4,
                        homing: 0.09,
                        life: 95,
                        hitIds: Object.assign({}, this.hitIds),
                    }),
                );
            }
            addRing(this.x, this.y, '#f6b93b', 48, 3);
            addParticles(this.x, this.y, '#ffe66d', 10, 3);
        }
    }

Bullet.prototype.expire = function () {
        var self = this;
        if (runtime.weaponAudio && typeof runtime.weaponAudio.withWeapon === 'function')
            return runtime.weaponAudio.withWeapon(this.sourceId, function () {
                return baseBulletExpire185.call(self);
            });
        return baseBulletExpire185.call(this);
    };

/* projectile-art */
Bullet.prototype.draw = function () {
        if (this.type === 'classicMortarShell') {
            var u = clamp(this.age / this.flightTotal, 0, 1);
            ctx.save();
            ctx.shadowBlur = 0;
            ctx.strokeStyle = '#e4b25b';
            ctx.lineWidth = 1.6;
            ctx.globalAlpha = 0.34 + 0.5 * u;
            ctx.beginPath();
            ctx.ellipse(this.landingX, this.landingY, this.blast, 0.58 * this.blast, 0, 0, TAU);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(this.landingX, this.landingY, 8, 0, TAU);
            ctx.stroke();
            ctx.globalAlpha = 0.14 + 0.26 * u;
            ctx.fillStyle = '#171317';
            ctx.beginPath();
            ctx.ellipse(this.x, this.y, 4 + 5 * u, 2 + 2 * u, 0, 0, TAU);
            ctx.fill();
            ctx.globalAlpha = 1;
            ctx.translate(this.x, this.y - this.height);
            ctx.rotate(Math.atan2(this.landingY - this.flightY, this.landingX - this.flightX) + this.age * 0.13);
            ctx.fillStyle = '#f4ba56';
            ctx.strokeStyle = '#33271c';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.ellipse(0, 0, 7, 5, 0, 0, TAU);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#faf0cc';
            ctx.fillRect(-3, -3, 4, 2);
            ctx.fillStyle = '#866749';
            ctx.fillRect(-7, -3, 3, 6);
            ctx.restore();
            return;
        }
        var wfxBullet = this.sourceId && runtime.weapons && typeof runtime.weapons.effectLevel === 'function'
            ? runtime.weapons.effectLevel(this.sourceId)
            : 'max';
        var forcedBulletMax = !!(this.sourceId && runtimeSettings.weaponGraphics && runtimeSettings.weaponGraphics[this.sourceId] === 'max');
        var trailMode = forcedBulletMax ? 'full' : (runtimeSettings.graphicsTrails || 'full');
        var subBullet = (trailMode !== 'lowfps' && typeof gameActive !== 'undefined' && gameActive && !gamePaused && !inventoryOpen && !shopMode && typeof timeRemainder18 === 'number' && typeof TIME_STEP18 === 'number' && TIME_STEP18 > 0)
            ? clamp(timeRemainder18 / TIME_STEP18, 0, 0.999)
            : 0;
        var slowVis = !this.friendly && worldSlowTimer > 0 ? 0.45 : 1;
        var drawX = this.x + ((this.lodged || this.noContact) ? 0 : (this.vx || 0) * subBullet * slowVis);
        var drawY = this.y + ((this.lodged || this.noContact) ? 0 : (this.vy || 0) * subBullet * slowVis);
        if (this.trailCount >= 1 && trailMode !== 'off' && wfxBullet !== 'minimal') {
            ctx.save();
            ctx.shadowBlur = 0;
            ctx.strokeStyle = this.color;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            var baseAlpha = this.vortex || this.chrono ? 0.36 : 0.24;
            if (trailMode === 'lowfps') {
                if (this.trailCount > 1) {
                    var lowStep = 2;
                    var lowMid = Math.max(1, Math.floor(this.trailCount * 0.5));
                    var lowStartIdx = (this.trailHead - this.trailCount + 24) % 12;
                    var lowMidIdx = (this.trailHead - this.trailCount + lowMid + 24) % 12;
                    ctx.globalAlpha = baseAlpha * 0.48;
                    ctx.lineWidth = Math.max(1, this.radius * 0.55);
                    ctx.beginPath();
                    ctx.moveTo(this.trailX[lowStartIdx], this.trailY[lowStartIdx]);
                    for (var lti = lowStep; lti < lowMid; lti += lowStep) {
                        var lidx1 = (this.trailHead - this.trailCount + lti + 24) % 12;
                        ctx.lineTo(this.trailX[lidx1], this.trailY[lidx1]);
                    }
                    ctx.lineTo(this.trailX[lowMidIdx], this.trailY[lowMidIdx]);
                    ctx.stroke();
                    ctx.globalAlpha = baseAlpha;
                    ctx.lineWidth = Math.max(1.2, this.radius * 1.05);
                    ctx.beginPath();
                    ctx.moveTo(this.trailX[lowMidIdx], this.trailY[lowMidIdx]);
                    for (var ltj = lowMid + lowStep; ltj < this.trailCount; ltj += lowStep) {
                        var lidx2 = (this.trailHead - this.trailCount + ltj + 24) % 12;
                        ctx.lineTo(this.trailX[lidx2], this.trailY[lidx2]);
                    }
                    ctx.lineTo(this.x, this.y);
                    ctx.stroke();
                }
            } else {
                var frac = clamp((this.trailClock || 0) + subBullet, 0, 0.999);
                var trailMaxCap = (this.vortex || this.chrono || this.sourceId === 'cometLongbow' || this.sourceId === 'eclipseBow') ? 11 : (this.friendly ? 10 : 5);
                var startIdx = (this.trailHead - this.trailCount + 24) % 12;
                var tailX = this.trailX[startIdx], tailY = this.trailY[startIdx];
                if (this.trailCount >= trailMaxCap && this.trailCount > 1) {
                    var nextStartIdx = (startIdx + 1) % 12;
                    tailX += (this.trailX[nextStartIdx] - tailX) * frac;
                    tailY += (this.trailY[nextStartIdx] - tailY) * frac;
                }
                if (this.trailCount === 1) {
                    ctx.globalAlpha = baseAlpha * 0.85;
                    ctx.lineWidth = Math.max(1.1, this.radius * 0.95);
                    ctx.beginPath();
                    ctx.moveTo(tailX, tailY);
                    ctx.lineTo(drawX, drawY);
                    ctx.stroke();
                } else {
                    var mid = Math.max(1, Math.floor(this.trailCount * 0.5));
                    var midIdx = (this.trailHead - this.trailCount + mid + 24) % 12;
                    var midX = this.trailX[midIdx], midY = this.trailY[midIdx];
                    if (mid + 1 < this.trailCount) {
                        var nextMidIdx = (midIdx + 1) % 12;
                        midX += (this.trailX[nextMidIdx] - midX) * frac;
                        midY += (this.trailY[nextMidIdx] - midY) * frac;
                    } else {
                        midX += (drawX - midX) * frac;
                        midY += (drawY - midY) * frac;
                    }
                    var lightBudget = (trailMode === 'reduced' || wfxBullet === 'reduced' || bullets.length > 90);
                    ctx.globalAlpha = baseAlpha * 0.48;
                    ctx.lineWidth = Math.max(1, this.radius * 0.55);
                    ctx.beginPath();
                    ctx.moveTo(tailX, tailY);
                    if (!lightBudget) {
                        for (var ti = 1; ti < mid; ti++) {
                            var idx1 = (this.trailHead - this.trailCount + ti + 24) % 12;
                            ctx.lineTo(this.trailX[idx1], this.trailY[idx1]);
                        }
                    }
                    ctx.lineTo(midX, midY);
                    ctx.stroke();

                    ctx.globalAlpha = baseAlpha;
                    ctx.lineWidth = Math.max(1.2, this.radius * 1.05);
                    ctx.beginPath();
                    ctx.moveTo(midX, midY);
                    if (!lightBudget) {
                        for (var tj = mid + 1; tj < this.trailCount; tj++) {
                            var idx2 = (this.trailHead - this.trailCount + tj + 24) % 12;
                            ctx.lineTo(this.trailX[idx2], this.trailY[idx2]);
                        }
                    }
                    ctx.lineTo(drawX, drawY);
                    ctx.stroke();
                }
            }
            ctx.restore();
        }
        ctx.save();
        ctx.translate(drawX, drawY);
        ctx.rotate(Math.atan2(this.vy, this.vx));
        var wGlowBullet = forcedBulletMax ? 'full' : (runtimeSettings.graphicsWeaponGlow || 'full');
        var bulletGlowOn = ((runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off') || forcedBulletMax) && wGlowBullet !== 'off' && wfxBullet !== 'minimal';
        ctx.shadowBlur = 0;
        ctx.shadowColor = this.color;
        if (bulletGlowOn && !this.legendary184 && runtime.legendaryArt184 && typeof runtime.legendaryArt184.drawGlowStamp === 'function' && bullets.length < 140) {
            var bGlowR = (this.vortex || this.chrono ? 18 : 11) + this.radius * 0.8;
            var bGlowA = (this.vortex || this.chrono ? 0.34 : 0.22) * (wfxBullet === 'reduced' ? 0.55 : 1);
            runtime.legendaryArt184.drawGlowStamp(ctx, 0, 0, bGlowR, this.color, bGlowA, this.sourceId);
        }
        ctx.fillStyle = this.color;
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 2;
        var customProjectile = runtime.projectiles.renderer(this);
        if (customProjectile && customProjectile.draw) {
            customProjectile.draw(this, ctx);
            ctx.restore();
            return;
        }
        if (this.resonance) {
            ctx.save();
            ctx.rotate(-Math.atan2(this.vy, this.vx) + visualTick * 0.035);
            ctx.globalAlpha = 0.42;
            ctx.strokeStyle =
                this.resonance === 'GOLD SCRIPT'
                    ? '#ffd45a'
                    : this.resonance === 'WHITEOUT'
                      ? '#dff7ff'
                      : this.resonance === 'WILDBLOOM'
                        ? '#6fe38b'
                        : this.color;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(0, 0, this.radius + 6 + Math.sin(visualTick * 0.1) * 2, 0, TAU);
            ctx.stroke();
            for (var rb = 0; rb < 3; rb++) {
                ctx.rotate(TAU / 3);
                ctx.fillStyle = ctx.strokeStyle;
                ctx.fillRect(this.radius + 7, -1, 4, 2);
            }
            ctx.restore();
        }
        if (this.sourceId === 'scrapNailer') {
            ctx.fillStyle = '#d9d5cc';
            ctx.fillRect(-8, -1.5, 17, 3);
            ctx.fillStyle = '#555';
            ctx.beginPath();
            ctx.moveTo(10, 0);
            ctx.lineTo(3, -4);
            ctx.lineTo(3, 4);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = '#fff';
            ctx.beginPath();
            ctx.moveTo(-8, -4);
            ctx.lineTo(-8, 4);
            ctx.stroke();
        } else if (this.sourceId === 'flarePistol') {
            ctx.fillStyle = '#ffefe2';
            ctx.beginPath();
            ctx.arc(2, 0, 5, 0, TAU);
            ctx.fill();
            ctx.strokeStyle = '#ff794d';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(0, 0, 9 + Math.sin(this.age * 0.3) * 2, 0, TAU);
            ctx.stroke();
            ctx.fillStyle = '#ff5d38';
            ctx.beginPath();
            ctx.moveTo(-4, -5);
            ctx.lineTo(-13, 0);
            ctx.lineTo(-4, 5);
            ctx.closePath();
            ctx.fill();
        } else if (this.sourceId === 'coilCarbine') {
            ctx.fillStyle = '#172f3a';
            ctx.fillRect(-9, -4, 16, 8);
            ctx.strokeStyle = '#b9f5ff';
            ctx.strokeRect(-9, -4, 16, 8);
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.moveTo(12, 0);
            ctx.lineTo(5, -4);
            ctx.lineTo(5, 4);
            ctx.closePath();
            ctx.fill();
            for (var co = -1; co <= 1; co += 2) {
                ctx.strokeStyle = this.color;
                ctx.beginPath();
                ctx.arc(-2, 0, 9 + co * 2, co < 0 ? 1.7 : -1.4, co < 0 ? 4.5 : 1.4);
                ctx.stroke();
            }
        } else if (this.sourceId === 'diceCannon') {
            ctx.rotate(this.age * 0.16);
            ctx.fillStyle = '#f4f1df';
            ctx.fillRect(-6, -6, 12, 12);
            ctx.strokeStyle = '#39372f';
            ctx.strokeRect(-6, -6, 12, 12);
            ctx.fillStyle = '#222';
            for (var di = -1; di <= 1; di += 2) {
                ctx.beginPath();
                ctx.arc(di * 2.5, di * 2.5, 1.2, 0, TAU);
                ctx.arc(-di * 2.5, di * 2.5, 1.2, 0, TAU);
                ctx.fill();
            }
            ctx.beginPath();
            ctx.arc(0, 0, 1.2, 0, TAU);
            ctx.fill();
        } else if (this.sourceId === 'teslaRifle') {
            ctx.fillStyle = '#071b25';
            ctx.beginPath();
            ctx.arc(0, 0, 7, 0, TAU);
            ctx.fill();
            ctx.strokeStyle = '#70e6ff';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(-12, 3);
            ctx.lineTo(-5, -4);
            ctx.lineTo(1, 4);
            ctx.lineTo(7, -5);
            ctx.lineTo(13, 0);
            ctx.stroke();
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.arc(0, 0, 2.5, 0, TAU);
            ctx.fill();
        } else if (this.sourceId === 'phaseSmg') {
            ctx.globalAlpha = 0.72;
            ctx.fillStyle = this.color;
            for (var ph = 0; ph < 3; ph++) {
                ctx.beginPath();
                ctx.moveTo(10 - ph * 5, 0);
                ctx.lineTo(-2 - ph * 5, -5);
                ctx.lineTo(1 - ph * 5, 0);
                ctx.lineTo(-2 - ph * 5, 5);
                ctx.closePath();
                ctx.fill();
            }
            ctx.strokeStyle = '#fff';
            ctx.beginPath();
            ctx.moveTo(-10, 0);
            ctx.lineTo(12, 0);
            ctx.stroke();
        } else if (this.sourceId === 'dragonMaw') {
            ctx.fillStyle = '#fff0c2';
            ctx.beginPath();
            ctx.moveTo(12, 0);
            ctx.lineTo(-7, -6);
            ctx.lineTo(-3, 0);
            ctx.lineTo(-7, 6);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = '#ff5d38';
            ctx.stroke();
            ctx.fillStyle = '#ff5d38';
            ctx.beginPath();
            ctx.moveTo(-5, -4);
            ctx.lineTo(-14, 0);
            ctx.lineTo(-5, 4);
            ctx.closePath();
            ctx.fill();
        } else if (this.sourceId === 'portalRepeater') {
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.arc(5, 0, 4, 0, TAU);
            ctx.fill();
            ctx.strokeStyle = '#b875ff';
            ctx.lineWidth = 3;
            ctx.rotate(this.age * 0.08);
            ctx.beginPath();
            ctx.ellipse(0, 0, 12, 6, 0, 0, TAU);
            ctx.stroke();
            ctx.rotate(Math.PI / 2);
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.ellipse(0, 0, 9, 4, 0, 0, TAU);
            ctx.stroke();
        } else if (this.sourceId === 'copperBellows') {
            ctx.globalAlpha = 0.7;
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(0, 0, this.radius + 2, 0, TAU);
            ctx.fill();
            ctx.fillStyle = '#ffe0b2';
            ctx.beginPath();
            ctx.arc(3, -2, 2, 0, TAU);
            ctx.fill();
        } else if (this.sourceId === 'dewScepter') {
            ctx.fillStyle = 'rgba(109,213,237,.28)';
            ctx.beginPath();
            ctx.arc(0, 0, this.radius + 4, 0, TAU);
            ctx.fill();
            ctx.strokeStyle = '#dffaff';
            ctx.beginPath();
            ctx.arc(0, 0, this.radius + 3, 0, TAU);
            ctx.stroke();
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.arc(-2, -3, 2, 0, TAU);
            ctx.fill();
        } else if (
            this.sourceId === 'boomerangCog' ||
            this.sourceId === 'guillotineYoyo' ||
            this.sourceId === 'gravitySaw'
        ) {
            ctx.rotate(this.age * 0.34);
            ctx.fillStyle =
                this.sourceId === 'guillotineYoyo'
                    ? '#3b1720'
                    : this.sourceId === 'gravitySaw'
                      ? '#21133a'
                      : this.color;
            ctx.beginPath();
            for (var cg = 0; cg < 16; cg++) {
                var cgr =
                    cg % 2
                        ? this.sourceId === 'guillotineYoyo'
                            ? 6
                            : this.sourceId === 'gravitySaw'
                              ? 8
                              : 5
                        : this.sourceId === 'guillotineYoyo'
                          ? 12
                          : this.sourceId === 'gravitySaw'
                            ? 15
                            : 9;
                var cga = (cg * TAU) / 16;
                if (cg === 0) ctx.moveTo(Math.cos(cga) * cgr, Math.sin(cga) * cgr);
                else ctx.lineTo(Math.cos(cga) * cgr, Math.sin(cga) * cgr);
            }
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = this.color;
            ctx.stroke();
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.arc(0, 0, this.sourceId === 'gravitySaw' ? 4 : 2, 0, TAU);
            ctx.fill();
            if (this.sourceId === 'gravitySaw') {
                ctx.strokeStyle = '#9c6cff';
                ctx.beginPath();
                ctx.arc(0, 0, 20 + Math.sin(this.age * 0.18) * 3, 0, TAU);
                ctx.stroke();
            }
        } else if (this.sourceId === 'pollenCodex') {
            ctx.rotate(this.age * 0.08);
            ctx.fillStyle = '#d7e35b';
            for (var po = 0; po < 4; po++) {
                ctx.rotate(TAU / 4);
                ctx.beginPath();
                ctx.ellipse(4, 0, 5, 2, 0, 0, TAU);
                ctx.fill();
            }
            ctx.fillStyle = '#fff8b8';
            ctx.beginPath();
            ctx.arc(0, 0, 2.5, 0, TAU);
            ctx.fill();
        } else if (this.sourceId === 'glassNeedler') {
            ctx.fillStyle = '#dffcff';
            ctx.beginPath();
            ctx.moveTo(12, 0);
            ctx.lineTo(-7, -2.5);
            ctx.lineTo(-3, 0);
            ctx.lineTo(-7, 2.5);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = this.color;
            ctx.stroke();
        } else if (this.sourceId === 'hiveLauncher') {
            ctx.fillStyle = '#6b4c1d';
            ctx.beginPath();
            ctx.moveTo(8, 0);
            ctx.lineTo(4, -7);
            ctx.lineTo(-5, -7);
            ctx.lineTo(-9, 0);
            ctx.lineTo(-5, 7);
            ctx.lineTo(4, 7);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = '#ffe66d';
            ctx.stroke();
            ctx.fillStyle = '#ffe66d';
            ctx.beginPath();
            ctx.arc(0, 0, 2, 0, TAU);
            ctx.fill();
        } else if (this.sourceId === 'hiveWasp') {
            ctx.fillStyle = '#ffe66d';
            ctx.beginPath();
            ctx.ellipse(0, 0, 5, 3, 0, 0, TAU);
            ctx.fill();
            ctx.fillStyle = '#2d2413';
            ctx.fillRect(-1, -3, 2, 6);
            ctx.fillStyle = 'rgba(255,255,255,.75)';
            ctx.beginPath();
            ctx.ellipse(-1, -4, 3, 2, -0.5, 0, TAU);
            ctx.ellipse(-1, 4, 3, 2, 0.5, 0, TAU);
            ctx.fill();
        } else if (this.sourceId === 'auroraHarpoon') {
            ctx.fillStyle = '#bffcff';
            ctx.beginPath();
            ctx.moveTo(14, 0);
            ctx.lineTo(2, -7);
            ctx.lineTo(5, -2);
            ctx.lineTo(-8, -2);
            ctx.lineTo(-8, 2);
            ctx.lineTo(5, 2);
            ctx.lineTo(2, 7);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = this.color;
            ctx.stroke();
        } else if (this.sourceId === 'oracleDeck') {
            ctx.fillStyle = this.color;
            ctx.fillRect(-7, -9, 14, 18);
            ctx.strokeStyle = '#fff';
            ctx.strokeRect(-7, -9, 14, 18);
            ctx.beginPath();
            ctx.arc(0, 0, 3, 0, TAU);
            ctx.stroke();
        } else if (this.sourceId === 'emberWand') {
            ctx.fillStyle = '#ffb142';
            ctx.beginPath();
            ctx.moveTo(7, 0);
            ctx.quadraticCurveTo(-1, -9, -7, 0);
            ctx.quadraticCurveTo(-1, 8, 7, 0);
            ctx.fill();
            ctx.fillStyle = '#fff3b0';
            ctx.beginPath();
            ctx.arc(2, 0, 2.5, 0, TAU);
            ctx.fill();
        } else if (this.sourceId === 'ricochetRevolver') {
            ctx.rotate(this.age * 0.16);
            ctx.beginPath();
            for (var hx = 0; hx < 6; hx++) {
                var ha = (hx * TAU) / 6;
                var px = Math.cos(ha) * 6,
                    py = Math.sin(ha) * 6;
                if (hx === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.arc(0, 0, 2, 0, TAU);
            ctx.fill();
        } else if (this.sourceId === 'prismRifle') {
            ctx.beginPath();
            ctx.moveTo(11, 0);
            ctx.lineTo(0, -6);
            ctx.lineTo(-8, 0);
            ctx.lineTo(0, 6);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = '#fff';
            ctx.beginPath();
            ctx.moveTo(-5, 0);
            ctx.lineTo(8, 0);
            ctx.stroke();
        } else if (this.sourceId === 'voidLantern' || this.sourceId === 'eclipseBow') {
            ctx.fillStyle = '#09050d';
            ctx.beginPath();
            ctx.arc(0, 0, this.radius + 2, 0, TAU);
            ctx.fill();
            ctx.strokeStyle = this.color;
            ctx.rotate(this.age * 0.05);
            ctx.beginPath();
            ctx.ellipse(0, 0, this.radius + 7, this.radius + 2, 0, 0, TAU);
            ctx.stroke();
            ctx.rotate(Math.PI / 2);
            ctx.beginPath();
            ctx.ellipse(0, 0, this.radius + 5, this.radius + 1, 0, 0, TAU);
            ctx.stroke();
        } else if (this.sourceId === 'chronoCannon') {
            ctx.fillStyle = '#261044';
            ctx.beginPath();
            ctx.arc(0, 0, this.radius + 1, 0, TAU);
            ctx.fill();
            ctx.strokeStyle = this.color;
            ctx.beginPath();
            ctx.arc(0, 0, this.radius + 4, 0, TAU);
            ctx.stroke();
            ctx.rotate(this.age * 0.09);
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(this.radius + 4, 0);
            ctx.moveTo(0, 0);
            ctx.lineTo(0, -this.radius + 1);
            ctx.stroke();
        } else if (this.sourceId === 'bloodMoonKatana' || this.sourceId === 'frostbrand') {
            ctx.strokeStyle = this.color;
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.arc(-2, 0, 11, -0.8, 0.8);
            ctx.stroke();
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(-2, 0, 11, -0.7, 0.7);
            ctx.stroke();
        } else if (this.sourceId === 'starforgeMinigun') {
            ctx.rotate(this.age * 0.28);
            ctx.beginPath();
            for (var st = 0; st < 8; st++) {
                var sr = st % 2 ? 3 : 7;
                var sa = (st * TAU) / 8;
                var sx = Math.cos(sa) * sr,
                    sy = Math.sin(sa) * sr;
                if (st === 0) ctx.moveTo(sx, sy);
                else ctx.lineTo(sx, sy);
            }
            ctx.closePath();
            ctx.fill();
        } else if (this.sourceId === 'chalkBlaster') {
            ctx.rotate(this.age * 0.18);
            ctx.fillStyle = '#efeade';
            ctx.fillRect(-6, -5, 12, 10);
            ctx.strokeStyle = '#9e9a91';
            ctx.strokeRect(-6, -5, 12, 10);
            ctx.fillStyle = 'rgba(255,255,255,.45)';
            for (var ch = 0; ch < 3; ch++) {
                ctx.beginPath();
                ctx.arc(-9 - ch * 4, ch % 2 ? 3 : -3, 2 - ch * 0.35, 0, TAU);
                ctx.fill();
            }
        } else if (this.sourceId === 'candlefork') {
            ctx.rotate(-Math.atan2(this.vy, this.vx));
            ctx.fillStyle = '#ff8f3d';
            ctx.beginPath();
            ctx.moveTo(0, -9);
            ctx.quadraticCurveTo(8, -1, 1, 8);
            ctx.quadraticCurveTo(-8, 2, 0, -9);
            ctx.fill();
            ctx.fillStyle = '#fff4b2';
            ctx.beginPath();
            ctx.ellipse(0, 2, 3, 5, 0, 0, TAU);
            ctx.fill();
        } else if (this.sourceId === 'rainmaker') {
            ctx.rotate(-Math.atan2(this.vy, this.vx));
            ctx.fillStyle = '#65d6ff';
            ctx.beginPath();
            ctx.moveTo(0, -10);
            ctx.quadraticCurveTo(8, 1, 0, 9);
            ctx.quadraticCurveTo(-8, 1, 0, -10);
            ctx.fill();
            ctx.strokeStyle = '#e9fbff';
            ctx.stroke();
        } else if (this.sourceId === 'mothwingBow') {
            ctx.rotate(-Math.atan2(this.vy, this.vx));
            ctx.fillStyle = '#dff7b0';
            ctx.globalAlpha = 0.88;
            var flap = 2 + Math.sin(this.age * 0.42) * 3;
            ctx.beginPath();
            ctx.ellipse(-4, -flap, 6, 3, -0.5, 0, TAU);
            ctx.ellipse(4, -flap, 6, 3, 0.5, 0, TAU);
            ctx.ellipse(-3, flap, 4, 2, 0.5, 0, TAU);
            ctx.ellipse(3, flap, 4, 2, -0.5, 0, TAU);
            ctx.fill();
            ctx.fillStyle = '#5f7441';
            ctx.fillRect(-1, -4, 2, 8);
        } else if (this.sourceId === 'gearspikePike') {
            ctx.rotate(this.age * 0.25);
            ctx.fillStyle = '#d6a84d';
            ctx.beginPath();
            for (var gt = 0; gt < 12; gt++) {
                var gtr = gt % 2 ? 4 : 8,
                    gta = (gt * TAU) / 12;
                if (gt === 0) ctx.moveTo(Math.cos(gta) * gtr, Math.sin(gta) * gtr);
                else ctx.lineTo(Math.cos(gta) * gtr, Math.sin(gta) * gtr);
            }
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = '#fff0a8';
            ctx.stroke();
        } else if (this.sourceId === 'astralChoir') {
            ctx.rotate(this.age * 0.11);
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            for (var an = 0; an < 10; an++) {
                var anr = an % 2 ? 3 : 8,
                    ana = (an * TAU) / 10;
                if (an === 0) ctx.moveTo(Math.cos(ana) * anr, Math.sin(ana) * anr);
                else ctx.lineTo(Math.cos(ana) * anr, Math.sin(ana) * anr);
            }
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = this.color;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(0, 0, 11 + Math.sin(this.age * 0.18) * 2, 0, TAU);
            ctx.stroke();
            ctx.rotate(-this.age * 0.18);
            for (var ano = 0; ano < 3; ano++) {
                ctx.rotate(TAU / 3);
                ctx.fillStyle = ano === 1 ? '#fff' : this.color;
                ctx.beginPath();
                ctx.arc(15, 0, 2.2, 0, TAU);
                ctx.fill();
                ctx.fillRect(16, -6, 2, 7);
            }
        } else if (this.type === 'page') {
            ctx.fillStyle = '#f5e4a8';
            ctx.fillRect(-7, -9, 14, 18);
            ctx.strokeStyle = '#7f692b';
            ctx.strokeRect(-7, -9, 14, 18);
            ctx.lineWidth = 1;
            for (var ep = -4; ep <= 4; ep += 4) {
                ctx.beginPath();
                ctx.moveTo(-4, ep);
                ctx.lineTo(4, ep);
                ctx.stroke();
            }
        } else if (this.type === 'shard' || this.sourceId === 'mirrorHazard') {
            ctx.fillStyle = '#c9f5ff';
            ctx.beginPath();
            ctx.moveTo(11, 0);
            ctx.lineTo(-5, -6);
            ctx.lineTo(-2, 0);
            ctx.lineTo(-5, 6);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = '#fff';
            ctx.stroke();
        } else if (this.type === 'arrow') {
            ctx.beginPath();
            ctx.moveTo(11, 0);
            ctx.lineTo(-7, -3);
            ctx.lineTo(-3, 0);
            ctx.lineTo(-7, 3);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(-5, 0);
            ctx.lineTo(8, 0);
            ctx.stroke();
            if (this.sourceId === 'splitvineBow') {
                ctx.fillStyle = '#26de81';
                ctx.beginPath();
                ctx.ellipse(-2, -4, 4, 2, -0.6, 0, TAU);
                ctx.ellipse(-2, 4, 4, 2, 0.6, 0, TAU);
                ctx.fill();
            }
            if (this.sourceId === 'constellationBow') {
                ctx.fillStyle = '#fff';
                ctx.beginPath();
                ctx.arc(1, 0, 3, 0, TAU);
                ctx.fill();
                ctx.strokeStyle = '#6c8cff';
                ctx.beginPath();
                ctx.arc(1, 0, 6 + Math.sin(this.age * 0.2), 0, TAU);
                ctx.stroke();
            }
            if (this.sourceId === 'reedCrossbow') {
                ctx.fillStyle = '#7d5a33';
                ctx.fillRect(-8, -1, 13, 2);
                ctx.fillStyle = '#b6d77b';
                ctx.beginPath();
                ctx.moveTo(-7, -1);
                ctx.lineTo(-11, -5);
                ctx.lineTo(-9, 0);
                ctx.lineTo(-11, 5);
                ctx.closePath();
                ctx.fill();
            }
            if (this.sourceId === 'phoenixFan') {
                ctx.fillStyle = '#ffdf7a';
                ctx.beginPath();
                ctx.moveTo(-3, 0);
                ctx.quadraticCurveTo(-9, -9, -13, -5);
                ctx.quadraticCurveTo(-7, 0, -13, 5);
                ctx.quadraticCurveTo(-8, 9, -3, 0);
                ctx.fill();
                ctx.strokeStyle = '#ff7043';
                ctx.beginPath();
                ctx.moveTo(-9, -5);
                ctx.lineTo(-5, 0);
                ctx.lineTo(-9, 5);
                ctx.stroke();
            }
        } else if (this.type === 'shell') {
            ctx.fillRect(-6, -5, 13, 10);
            ctx.fillStyle = '#333';
            ctx.fillRect(-7, -3, 3, 6);
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.arc(5, 0, 2, 0, TAU);
            ctx.fill();
        } else if (this.type === 'note') {
            ctx.beginPath();
            ctx.arc(0, 3, 5, 0, TAU);
            ctx.fill();
            ctx.fillRect(3, -8, 3, 12);
            ctx.strokeStyle = '#fff';
            ctx.beginPath();
            ctx.arc(0, 3, 7, 0, TAU);
            ctx.stroke();
        } else {
            ctx.beginPath();
            ctx.arc(0, 0, this.radius, 0, TAU);
            ctx.fill();
            ctx.fillStyle = 'rgba(255,255,255,.75)';
            ctx.beginPath();
            ctx.arc(this.radius * 0.25, -this.radius * 0.25, Math.max(1, this.radius * 0.3), 0, TAU);
            ctx.fill();
        }
        ctx.restore();
    };

/* melee-mechanics */
function baseSlashUpdate185(step) {
        this.life -= step;
        if (this.life <= 0) {
            this.dead = true;
            return;
        }
        if (this.friendly && !this._visualOnly) {
            for (var pi = 0; pi < biomeProps.length; pi++) {
                var prop = biomeProps[pi],
                    propKey = 'p' + prop.id;
                if (prop.dead || this.hitIds[propKey]) continue;
                var pd = Math.hypot(prop.x - this.x, prop.y - this.y);
                var pa = Math.atan2(prop.y - this.y, prop.x - this.x);
                if (pd < this.radius + prop.radius && Math.abs(angleDiff(pa, this.angle)) < this.arc / 2) {
                    this.hitIds[propKey] = true;
                    hitBiomeProp(prop, this);
                }
            }
            for (var i = 0; i < enemies.length; i++) {
                var e = enemies[i];
                if (e.dead || this.hitIds[e.id]) continue;
                var d = Math.hypot(e.x - this.x, e.y - this.y);
                var a = Math.atan2(e.y - this.y, e.x - this.x);
                if (d < this.radius + e.radius && Math.abs(angleDiff(a, this.angle)) < this.arc / 2) {
                    this.hitIds[e.id] = true;
                    damageEnemy(e, this.damage, {
                        status: this.status,
                        knockback: this.knockback,
                        angle: a,
                        stun: this.stun,
                        direct: true,
                        crit: this.crit,
                        sourceId: this.sourceId,
                    });
                    if (player.passives.closeQuarters && !this.closeQuartersProc) {
                        this.closeQuartersProc = true;
                        player.armor = Math.min(player.maxArmor, player.armor + 0.35);
                        player.armorRegenDelay = Math.max(0, player.armorRegenDelay - 180);
                        addFloat('+ARMOR TEMPO', player.x, player.y - 38, '#bfe5f2');
                    }
                }
            }
            if (this.deflect) {
                var deflectedAny = false;
                for (var bi = 0; bi < bullets.length; bi++) {
                    var b = bullets[bi];
                    if (b.dead || b.friendly) continue;
                    var bd = Math.hypot(b.x - this.x, b.y - this.y);
                    var ba = Math.atan2(b.y - this.y, b.x - this.x);
                    if (bd < this.radius + (b.radius || 0) && Math.abs(angleDiff(ba, this.angle)) < this.arc / 2) {
                        b.friendly = true;
                        b.damage = Math.max(2, b.damage * 2);
                        b.color = this.color;
                        b.vx *= -1.35;
                        b.vy *= -1.35;
                        b.angle = Math.atan2(b.vy, b.vx);
                        addParticles(b.x, b.y, '#fff4c2', 6, 3.6);
                        addRing(b.x, b.y, '#fff4c2', 26, 2.2);
                        deflectedAny = true;
                        var sourceDefinition = WEAPON_DEFS[this.sourceId];
                        if (sourceDefinition && typeof sourceDefinition.onProjectileDeflected === 'function')
                            sourceDefinition.onProjectileDeflected(this, b);
                    }
                }
                if (deflectedAny) {
                    sfx('parry');
                    screenShake = Math.max(screenShake, 2.0);
                    if (typeof triggerHitstop === 'function') triggerHitstop(2);
                }
            }
        }
    }

Slash.prototype.update = function (step) {
        var mechanic = runtime.content.slashMechanics[this.sourceId];
        if (mechanic && typeof mechanic.update === 'function')
            return mechanic.update(this, step, baseSlashUpdate185);
        return baseSlashUpdate185.call(this, step);
    };
});

DKBoot.add(39, "melee", function () {
Player.prototype.performMelee = function (w) {
        var scale = weaponLevelScale(w);
        var damage = w.damage * scale * this.damageMultiplier();
        var arc = w.arc;
        var radius = w.reach;
        var attackAngle = this.angle;
        var knockback = 2.8;
        var meleeStatus = w.status || '';
        this.meleeGuard = Math.max(this.meleeGuard, 18);
        if (w.id === 'ironCleaver') {
            arc = 2.8;
            radius = 108;
            knockback = 4;
        }
        if (w.id === 'frostbrand') {
            arc = 4.15;
            radius = 122;
            knockback = 3.5;
        }
        if (w.handler === 'flail') {
            arc = 4.7;
            radius = 128;
            knockback = 6;
        }
        if (w.id === 'rubberMallet') knockback = 7;
        if (w.id === 'fryingPan') knockback = 4.5;
        if (w.id === 'officeChair') knockback = 8;
        if (w.id === 'trafficCone') knockback = 13;
        if (w.id === 'soupLadle' && w.shots % 4 === 0) {
            var soupX = this.x + Math.cos(this.angle) * 90,
                soupY = this.y + Math.sin(this.angle) * 90,
                service = synergyActive(this, 'soupService');
            spawnField(soupX, soupY, service ? 90 : 58, 'fire', service ? 210 : 130);
            addRing(soupX, soupY, '#ffca84', service ? 96 : 63, 3);
            if (service) {
                this.hp = Math.min(this.maxHp, this.hp + 0.5);
                addFloat('SOUP!', this.x, this.y - 35, '#ffe2ad');
            }
        }
        if (w.handler === 'hook') {
            arc = 2.05;
            radius = 142;
            attackAngle += w.shots % 2 ? -0.68 : 0.68;
            knockback = -8;
        }
        if (w.handler === 'pike') {
            arc = 0.38;
            radius = 170;
            knockback = 6;
            this.x += Math.cos(this.angle) * 7;
            this.y += Math.sin(this.angle) * 7;
            if (w.shots % 4 === 0)
                bullets.push(
                    new Bullet({
                        x: this.x,
                        y: this.y,
                        angle: this.angle,
                        speed: 14,
                        damage: damage * 0.8,
                        friendly: true,
                        color: w.color,
                        sourceId: w.id,
                        type: 'gearTooth',
                        radius: 5,
                        pierce: 3,
                        life: 100,
                    }),
                );
        }
        if (w.handler === 'lance') {
            arc = 0.4;
            radius = 190;
            knockback = 7;
            this.x += Math.cos(this.angle) * 8;
            this.y += Math.sin(this.angle) * 8;
        }
        if (w.handler === 'katana') {
            arc = 2.05;
            radius = 125;
            attackAngle += w.shots % 2 ? -0.42 : 0.42;
            knockback = 3.5;
        }
        if (w.handler === 'echoMaul') {
            arc = 1.65;
            radius = 130;
            knockback = 7;
        }
        if (w.handler === 'pick') {
            arc = 0.62;
            radius = 105;
            knockback = 7;
            this.x += Math.cos(this.angle) * 10;
            this.y += Math.sin(this.angle) * 10;
            if (w.shots % 3 === 0) {
                var fx = this.x + Math.cos(this.angle) * radius * 0.8,
                    fy = this.y + Math.sin(this.angle) * radius * 0.8;
                damage *= 1.65;
                explode(fx, fy, 62, damage * 0.65, true, '#f1c40f', '', false);
                addFloat('FAULT!', fx, fy - 18, '#f1c40f');
            }
        }
        if (w.handler === 'crown') {
            arc = TAU;
            radius = 230;
            knockback = 10;
            var crownOrigin = this;
            for (var crb = 0; crb < bullets.length; crb++) {
                var royalBullet = bullets[crb];
                if (
                    !royalBullet.dead &&
                    !royalBullet.friendly &&
                    Math.hypot(royalBullet.x - this.x, royalBullet.y - this.y) < radius + 55
                ) {
                    royalBullet.friendly = true;
                    royalBullet.damage = Math.max(4, royalBullet.damage * 2.5);
                    royalBullet.vx *= -1.45;
                    royalBullet.vy *= -1.45;
                    royalBullet.angle = Math.atan2(royalBullet.vy, royalBullet.vx);
                    royalBullet.color = w.color;
                }
            }
            enemies.forEach(function (e) {
                if (dist(e, crownOrigin) < radius) e.stun = Math.max(e.stun, 55);
            });
            pendingShots.push({
                frames: 9,
                kind: 'royalRing',
                x: this.x,
                y: this.y,
                radius: 330,
                damage: damage * 0.58,
                color: w.color,
                sourceId: w.id,
            });
            pendingShots.push({
                frames: 18,
                kind: 'royalRing',
                x: this.x,
                y: this.y,
                radius: 440,
                damage: damage * 0.4,
                color: '#fff1b8',
                sourceId: w.id,
            });
        }
        if (this.resonanceTimer > 0) {
            if (this.resonanceKind === 'ASHFIRE') meleeStatus = 'burn';
            else if (this.resonanceKind === 'WHITEOUT') meleeStatus = 'freeze';
            else if (this.resonanceKind === 'OVERCHARGE') meleeStatus = 'shock';
            else if (this.resonanceKind === 'NULL TIDE') knockback = -5;
            else if (this.resonanceKind === 'UNDERTOW') knockback += 7;
            else if (this.resonanceKind === 'PRISMATIC') arc = Math.min(TAU, arc + 0.5);
        }
        slashes.push(
            new Slash({
                x: this.x,
                y: this.y,
                angle: attackAngle,
                radius: radius,
                arc: arc,
                damage: damage,
                color: w.color,
                deflect: w.deflect,
                knockback: knockback,
                status: meleeStatus,
                stun: w.handler === 'crown' ? 55 : 0,
                sourceId: w.id,
                weapon: w,
            }),
        );
        if (w.handler === 'echoMaul') {
            var echoLvl19 = w.level || 1;
            if (echoLvl19 >= 3) {
                meleeStatus = 'shock';
                slashes[slashes.length - 1].status = 'shock';
                addRing(this.x + Math.cos(attackAngle) * 34, this.y + Math.sin(attackAngle) * 34, '#8ce8ff', 68, 3);
            }
            if (echoLvl19 >= 5) {
                var selfPlayer19 = this;
                var skyTargets19 = enemies
                    .filter(function (e) {
                        return !e.dead && !e.hidden && Math.hypot(e.x - selfPlayer19.x, e.y - selfPlayer19.y) <= 275 + e.radius;
                    })
                    .sort(function (a, b) {
                        return Math.hypot(a.x - selfPlayer19.x, a.y - selfPlayer19.y) - Math.hypot(b.x - selfPlayer19.x, b.y - selfPlayer19.y);
                    })
                    .slice(0, 3);
                if (!skyTargets19.length) {
                    var tx19 = clamp(this.x + Math.cos(attackAngle) * 92, -ARENA_LIMIT + 24, ARENA_LIMIT - 24),
                        ty19 = clamp(this.y + Math.sin(attackAngle) * 92, -ARENA_LIMIT + 24, ARENA_LIMIT - 24);
                    pushEffect({ type: 'skyThunderBolt19', x: tx19, y: ty19, color: '#78d8ff', radius: 84, height: 540, duration: 26, age: 0, life: 1, seed: w.shots * 1.9 });
                    addRing(tx19, ty19, '#a8efff', 76, 4);
                    addParticles(tx19, ty19, '#e6fbff', 9, 4.0);
                } else {
                    for (var sti = 0; sti < skyTargets19.length; sti++) {
                        var stEnemy = skyTargets19[sti];
                        damageEnemy(stEnemy, damage * 0.48, {
                            sourceId: w.id,
                            weaponEffect: true,
                            direct: false,
                            crit: false,
                            status: 'shock',
                            stun: 16,
                            knockback: 3.2,
                            angle: attackAngle,
                        });
                        pushEffect({ type: 'skyThunderBolt19', x: stEnemy.x, y: stEnemy.y, color: sti === 0 ? '#96eeff' : '#78a7ff', radius: 86, height: 550, duration: 28, age: 0, life: 1, seed: (stEnemy.id || sti) * 2.1 + w.shots });
                        addRing(stEnemy.x, stEnemy.y, '#b8f2ff', 72, 4);
                        addParticles(stEnemy.x, stEnemy.y, '#e8fbff', 8, 3.8);
                    }
                }
                screenShake = Math.max(screenShake, 14);
                sfx('thunderSky19');
            }
            pendingShots.push({
                frames: 15,
                kind: 'echoSlash',
                x: this.x,
                y: this.y,
                angle: this.angle,
                radius: radius + (echoLvl19 >= 3 ? 28 : 18),
                arc: 4.35,
                damage: damage * (echoLvl19 >= 3 ? 0.68 : 0.55),
                color: echoLvl19 >= 5 ? '#8ce8ff' : w.color,
                status: echoLvl19 >= 3 ? 'shock' : '',
                sourceId: w.id,
            });
        }
        if (w.handler === 'katana' || (w.id === 'frostbrand' && w.shots % 3 === 0)) {
            if (w.shots % 3 === 0) {
                var crescent185 = new Bullet({
                    x: this.x,
                    y: this.y,
                    angle: this.angle,
                    speed: 12,
                    damage: damage * 0.7,
                    friendly: true,
                    color: w.color,
                    radius: 8,
                    pierce: 2,
                    status: w.status || '',
                    sourceId: w.id,
                });
                if (w.id === 'frostbrand') {
                    crescent185.frostCrescent18 = true;
                    crescent185.knockback = 3.5;
                }
                bullets.push(crescent185);
            }
        }
        screenShake = Math.max(screenShake, w.rarity === 'mythical' ? 6 : 3);
        addWeaponFlash(
            w,
            this.x + Math.cos(attackAngle) * radius * 0.62,
            this.y + Math.sin(attackAngle) * radius * 0.62,
            attackAngle,
        );
        addParticles(
            this.x + Math.cos(attackAngle) * radius * 0.7,
            this.y + Math.sin(attackAngle) * radius * 0.7,
            w.color,
            w.rarity === 'mythical' ? 12 : 7,
            3.8,
        );
    };

/* spell-casts */
Player.prototype.castLightning = function (w) {
        var isStormGrimoire185 = !!(w && w.id === 'stormGrimoire'),
            isRouter19 = !!(w && w.handler === 'router'),
            prevStorm185 = stormCasting;
        if (isStormGrimoire185) stormCasting = { x: this.x, y: this.y, angle: this.angle };
        try {
            var searchRange = w.handler === 'storm' ? 650 : isRouter19 ? 540 : 490;
            var first = closestEnemy(this.x, this.y, searchRange);
            var muzzleX = this.x + Math.cos(this.angle) * 24,
                muzzleY = this.y + Math.sin(this.angle) * 24;
            if (isRouter19) {
                pushEffect({
                    type: 'wifiSignalPulse19',
                    x: muzzleX,
                    y: muzzleY,
                    angle: this.angle,
                    color: w.color || '#61f2ff',
                    life: 1,
                });
            }
            if (!first) {
                var reach = w.handler === 'storm' ? 440 : isRouter19 ? 390 : 370;
                var lx = clamp(this.x + Math.cos(this.angle) * reach, -ARENA_LIMIT + 18, ARENA_LIMIT - 18),
                    ly = clamp(this.y + Math.sin(this.angle) * reach, -ARENA_LIMIT + 18, ARENA_LIMIT - 18);
                for (var pi = 0; pi < biomeProps.length; pi++) {
                    var prop = biomeProps[pi];
                    if (!prop.dead && pointSegmentDistance(prop.x, prop.y, this.x, this.y, lx, ly) <= prop.radius + 26) {
                        lx = prop.x;
                        ly = prop.y;
                        hitBiomeProp(prop, w.id);
                        break;
                    }
                }
                addLightning(
                    [
                        { x: this.x, y: this.y },
                        { x: (this.x + lx) * 0.5 + Math.sin(this.angle) * 14, y: (this.y + ly) * 0.5 - Math.cos(this.angle) * 14 },
                        { x: lx, y: ly },
                    ],
                    w.color,
                );
                if (isRouter19) {
                    var sideAng = this.angle + (w.shots % 2 ? 0.28 : -0.28);
                    addLightning(
                        [
                            { x: muzzleX, y: muzzleY },
                            { x: this.x + Math.cos(sideAng) * (reach * 0.68), y: this.y + Math.sin(sideAng) * (reach * 0.68) },
                        ],
                        '#b8fbff',
                    );
                }
                addRing(lx, ly, w.color, 52, 3);
                addParticles(lx, ly, '#e6fbff', 5, 3.1);
                addWeaponFlash(w, this.x + Math.cos(this.angle) * 28, this.y + Math.sin(this.angle) * 28, this.angle);
                sfx('lightning');
                return;
            }
            var jumps = w.handler === 'storm' ? 5 : isRouter19 ? 4 : 3;
            var damage = w.damage * weaponLevelScale(w) * this.damageMultiplier();
            chainLightning({ x: this.x, y: this.y }, first, damage, jumps, w.color, w.handler === 'storm' || isRouter19);
            if (isRouter19 && (w.level || 1) >= 2) {
                var exRouter = {};
                exRouter[first.id] = true;
                var secondPacket = closestEnemy(this.x, this.y, 420, exRouter);
                if (secondPacket) {
                    chainLightning({ x: muzzleX, y: muzzleY }, secondPacket, damage * 0.42, 2, '#b4fbff', true);
                }
            }
            addWeaponFlash(w, this.x + Math.cos(this.angle) * 28, this.y + Math.sin(this.angle) * 28, this.angle);
        } finally {
            if (isStormGrimoire185) stormCasting = prevStorm185;
        }
    };

Player.prototype.castGraveBell = function (w) {
        var damage = w.damage * weaponLevelScale(w) * this.damageMultiplier();
        explode(this.x, this.y, 185, damage, true, w.color, 'shock', false);
        addRing(this.x, this.y, '#e7dcff', 235, 3);
        addRing(this.x, this.y, w.color, 145, 7);
        screenShake = 5;
    };

Player.prototype.castCathedralOrgan = function (w) {
        var damage = w.damage * weaponLevelScale(w) * this.damageMultiplier();
        var radii = [110, 170, 235],
            parts = [0.42, 0.34, 0.24];
        for (var ow = 0; ow < 3; ow++)
            slashes.push(
                new Slash({
                    x: this.x,
                    y: this.y,
                    angle: this.angle,
                    radius: radii[ow],
                    arc: 1.72,
                    damage: damage * parts[ow],
                    color: ow === 1 ? '#ffe6ff' : w.color,
                    deflect: false,
                    knockback: 2 + ow,
                    sourceId: w.id,
                    life: 16 + ow * 4,
                    maxLife: 16 + ow * 4,
                }),
            );
        pushEffect({ type: 'organWave', x: this.x, y: this.y, angle: this.angle, color: w.color });
        screenShake = 5;
        addWeaponFlash(w, this.x + Math.cos(this.angle) * 30, this.y + Math.sin(this.angle) * 30, this.angle);
    };

/* rail */
Player.prototype.fireRailLine = function (w, angle, offset, damageScale, muzzle) {
        var range = 1900,
            sideX = Math.cos(angle + Math.PI / 2) * (offset || 0),
            sideY = Math.sin(angle + Math.PI / 2) * (offset || 0),
            sx = this.x + sideX,
            sy = this.y + sideY,
            ex = sx + Math.cos(angle) * range,
            ey = sy + Math.sin(angle) * range,
            c = offset ? '#ff7388' : w.color;
        var beamStartX = sx + Math.cos(angle) * 48,
            beamStartY = sy + Math.sin(angle) * 48;
        addBeam(beamStartX, beamStartY, ex, ey, '#090207', offset ? 22 : 32);
        addBeam(beamStartX, beamStartY, ex, ey, c, offset ? 10 : 17);
        addBeam(beamStartX, beamStartY, ex, ey, '#fff', offset ? 2 : 4);
        for (var rs = 1; rs <= 7; rs++) {
            var rpx = sx + (Math.cos(angle) * range * rs) / 8,
                rpy = sy + (Math.sin(angle) * range * rs) / 8;
            addRing(rpx, rpy, rs % 2 ? '#fff' : c, 28 + rs * 4, 2);
        }
        var damage = w.damage * weaponLevelScale(w) * this.damageMultiplier() * (damageScale || 1);
        for (var ei = 0; ei < enemies.length; ei++) {
            var e = enemies[ei],
                vx = e.x - sx,
                vy = e.y - sy,
                along = vx * Math.cos(angle) + vy * Math.sin(angle),
                side = Math.abs(vx * Math.sin(angle) - vy * Math.cos(angle));
            if (!e.dead && along > 0 && along < range && side < e.radius + (offset ? 12 : 20))
                damageEnemy(e, damage, {
                    status: 'rift',
                    direct: true,
                    knockback: offset ? 3 : 7,
                    angle: angle,
                });
        }
        for (var bi = 0; bi < bullets.length; bi++) {
            var b = bullets[bi];
            if (b.dead || b.friendly) continue;
            var bvx = b.x - sx,
                bvy = b.y - sy,
                ba = bvx * Math.cos(angle) + bvy * Math.sin(angle),
                bs = Math.abs(bvx * Math.sin(angle) - bvy * Math.cos(angle));
            if (ba > 0 && ba < range && bs < b.radius + (offset ? 14 : 27)) {
                b.dead = true;
                addParticles(b.x, b.y, c, 2, 2);
            }
        }
        biomeProps.forEach(function (p) {
            if (p.dead) return;
            var pvx = p.x - sx,
                pvy = p.y - sy,
                pa = pvx * Math.cos(angle) + pvy * Math.sin(angle),
                ps = Math.abs(pvx * Math.sin(angle) - pvy * Math.cos(angle));
            if (pa > 0 && pa < range && ps < p.radius + 18) hitBiomeProp(p, w);
        });
        if (muzzle) {
            addRing(this.x + Math.cos(angle) * 34, this.y + Math.sin(angle) * 34, w.color, 92, 8);
            addWeaponFlash(w, this.x + Math.cos(angle) * 42, this.y + Math.sin(angle) * 42, angle);
            screenShake = 10;
        }
    };

Player.prototype.fireRail = function (w) {
        this.fireRailLine(w, this.angle, 0, 1, true);
        pendingShots.push({
            frames: 8,
            kind: 'riftEcho',
            weaponId: w.id,
            level: w.level,
            angle: this.angle,
            offset: -72,
            scale: 0.62,
        });
        pendingShots.push({
            frames: 16,
            kind: 'riftEcho',
            weaponId: w.id,
            level: w.level,
            angle: this.angle,
            offset: 72,
            scale: 0.62,
        });
    };
});
