/* Classic evolutions, heritage evolutions, and v1.8.4 legendary weapons */

/* === src/content/weapons/classic-evolutions.js === */
/* The Forged Four. Ratios refer to one noncritical rank-scaled pellet/hit. */
'use strict';
var CLASSIC_EVOLUTIONS={scattergun:{
 brief:{en:'Six close-range pellets. Lv 3 adds a one-second magazine and kill refunds; Lv 5 fires a long-range furnace round with every shot.',th:'ลูกปราย 6 เม็ด ระดับ 3 เปลี่ยนแม็กกาซีนใน 1 วินาทีและคืนกระสุน ระดับ 5 เพิ่มกระสุนเตาหลอมทุกนัด'},
 accent:'#f4bd71',role:{en:'FURNACE BREAKER · CLOSE-RANGE MOMENTUM',th:'ปืนเตาหลอม · บุกทะลวงระยะใกล้'},
 stages:[{level:3,name:'Gilded Magazine',
  text:{en:'A five-round box magazine replaces individual shells. Reload fully in {reloadSeconds}s; fire every {intervalSeconds}s. A direct pellet kill returns one shell, at most once per trigger. Refunds never interrupt a reload.',th:'เปลี่ยนเป็นแม็กกาซีน 5 นัด บรรจุเต็มใน {reloadSeconds} วินาที ยิงทุก {intervalSeconds} วินาที สังหารด้วยลูกปรายหลักคืน 1 นัด สูงสุด 1 นัดต่อการยิง และไม่ขัดจังหวะบรรจุ'},
  config:{reloadMs:1000,rate:560,maxRefunds:1},display:{reloadSeconds:{path:'reloadMs',format:'millisecondsToSeconds'},intervalSeconds:{path:'rate',format:'millisecondsToSeconds'}}},
 {level:5,name:'Faultline Sovereign',
  text:{en:'Keeps Gilded Magazine. Every shot also fires a large piercing furnace round up to {range} units, dealing {damagePercent}% pellet attack damage. Its first impact opens three small ground ruptures and scorches struck enemies for {scorchSeconds}s. Waves, fire and ruptures never refund shells.',th:'คงความสามารถแม็กกาซีน ทุกนัดเพิ่มกระสุนเตาหลอมขนาดใหญ่ เจาะทะลุไกล {range} หน่วย สร้างความเสียหาย {damagePercent}% ของลูกปราย เมื่อชนครั้งแรกเกิดรอยแยกเล็ก 3 จุด เผาเป้าหมาย {scorchSeconds} วินาที คลื่น ไฟ และรอยแยกไม่คืนกระสุน'},
  config:{damageRatio:1,speed:18,lifeFrames:54,range:972,pierce:1,radius:11,ruptures:3,ruptureRatio:.28,ruptureRadius:42,firstOffset:42,spacing:58,intervalFrames:8,scorchFrames:45,scorchRatio:.12},display:{damagePercent:'damageRatio',scorchSeconds:{path:'scorchFrames',format:'framesToSeconds'}}}]
}};
GAME_DATA.weapons.scattergun.evolutions=CLASSIC_EVOLUTIONS.scattergun;
GAME_DATA.weapons.scattergun.desc='Six-pellet shotgun. Lv 3 unlocks a one-second box-magazine reload, faster fire and direct-kill refunds. Lv 5 adds a long-range furnace round to every shot.';
GAME_DATA.weapons.scattergun.description.rules[0]={en:GAME_DATA.weapons.scattergun.desc,th:'ปืนลูกซอง 6 เม็ด ระดับ 3 ปลดล็อกแม็กกาซีนบรรจุใน 1 วินาที ยิงเร็วขึ้นและคืนกระสุนเมื่อสังหาร ระดับ 5 เพิ่มกระสุนเตาหลอมระยะไกลทุกนัด'};
GAME_DATA.weapons.scattergun.description.rules[2].en='Reload time: {reload} seconds. Before Lv 3, reloads one shell at a time; from Lv 3, replaces the full magazine.';
GAME_DATA.weapons.scattergun.description.rules[2].th='บรรจุ {reload} วินาที ก่อนระดับ 3 ใส่กระสุนทีละนัด ตั้งแต่ระดับ 3 เปลี่ยนทั้งแม็กกาซีน';

function registerClassicEvolutions(){
 if(runtime.forgeRework)return runtime.forgeRework;
 var states=new WeakMap();
 function state(w){var s=states.get(w);if(!s){s={ready:false};states.set(w,s);}return s;}
 function stage(w,index){var s=w&&w.evolutions&&w.evolutions.stages[index];return s&&w.level>=s.level?s.config:null;}
 function baseDamage(p,w){return w.damage*weaponLevelScale(w)*p.damageMultiplier();}
 function area(x,y,radius,damage,w,opts){var count=0,max=opts&&opts.maxTargets||Infinity;
  enemies.slice().sort(function(a,b){return Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y);}).forEach(function(e){
   if(count>=max||e.dead||e.hidden||Math.hypot(e.x-x,e.y-y)>radius+e.radius)return;
   count++;damageEnemy(e,damage,Object.assign({sourceId:w.id,weaponEffect:true,direct:false},opts||{}));});return count;
 }
 function projectile(p,w,angle,type,cfg,ratio){var b=new Bullet({x:p.x+Math.cos(angle)*25,y:p.y+Math.sin(angle)*25,angle:angle,speed:cfg.speed,life:cfg.lifeFrames,damage:baseDamage(p,w)*ratio,friendly:true,sourceId:w.id,weaponRef:w,weaponEffect:true,type:type,rendererId:type,radius:cfg.radius||5,pierce:cfg.pierce||0,color:w.evolutions.accent,crit:false,knockback:2});bullets.push(b);return b;}
 runtime.forgeRework={state:state,stage:stage,baseDamage:baseDamage,area:area,projectile:projectile};
 runtime.classicEvolutions={state:state,stage:stage,baseDamage:baseDamage,data:GAME_DATA.weapons};
 registerFurnaceEvolution();registerDuelistEvolution();registerThunderEvolution();registerPhoenixEvolution();return runtime.forgeRework;
}
function registerFurnaceEvolution(){
 var forge=runtime.forgeRework,def=WEAPON_DEFS.scattergun,native=Object.assign({},runtime.weapons.handler(def));
 if(GAME_DATA.i18n.en.content.weapons.scattergun){GAME_DATA.i18n.en.content.weapons.scattergun.desc=def.desc;GAME_DATA.i18n.th.content.weapons.scattergun.desc=def.description.rules[0].th;}
 function bloom(kind,x,y,angle,radius){pushEffect({type:'furnaceBloom',kind:kind,x:x,y:y,angle:angle||0,radius:radius||35,age:0,life:1});}
 function scorch(e,w,damage){e.furnaceScorch=Math.max(e.furnaceScorch||0,45);e.furnaceScorchWeapon=w;e.furnaceScorchDamage=damage;if(!e.furnaceScorchTick)e.furnaceScorchTick=0;}
 runtime.defineStatus('furnaceScorch',{field:'furnaceScorch',duration:45,update:function(e,step){
  e.furnaceScorch=Math.max(0,e.furnaceScorch-step);e.furnaceScorchTick=(e.furnaceScorchTick||0)+step;
  while(e.furnaceScorchTick>=20&&!e.dead){e.furnaceScorchTick-=20;damageEnemy(e,e.furnaceScorchDamage||0,{sourceId:'scattergun',weaponEffect:true,direct:false,silent:true});}
  if(!e.furnaceScorch)e.furnaceScorchTick=0;
 }});
 runtime.defineWeaponHandler(def.handler,{
  attack:function(p,w,c){var previous=w.furnaceContext;w.furnaceContext={echo:!!c.echo,p:p,volley:null,floating:!!c.floating};try{return native.attack(p,w,c);}finally{w.furnaceContext=previous;}},
  prepareVolley:function(p,w,v){if(native.prepareVolley)native.prepareVolley(p,w,v);var c=w.furnaceContext;if(c&&!c.echo&&forge.stage(w,0))c.volley={weapon:w,magazine:classicContextState(p,w,c),refunded:false,damage:forge.baseDamage(p,w)};},
  configureProjectile:function(p,w,o,c){if(native.configureProjectile)native.configureProjectile(p,w,o,c);o.weaponRef=w;var context=w.furnaceContext;if(w.level>=3){o.rendererId='furnacePellet';o.evolutionLevel=w.level;}if(context&&!context.echo&&context.volley){o.furnaceVolley=context.volley;o.furnacePrimary=true;}},
  afterVolley:function(p,w,c){if(native.afterVolley)native.afterVolley(p,w,c);var context=w.furnaceContext,cfg=forge.stage(w,1);if(!cfg||!context||context.echo||!context.volley)return;
   var b=forge.projectile(p,w,c.angle,'furnaceRound',cfg,cfg.damageRatio);b.furnaceBase=context.volley.damage;b.furnaceLarge=true;b.knockback=2.5;
   bloom('muzzle',p.x+Math.cos(c.angle)*51,p.y+Math.sin(c.angle)*51,c.angle,32);if(runtime.masteryAudio)runtime.masteryAudio('breach');}
 });
 runtime.defineWeapon('scattergun',{heldRenderer:'furnaceBreaker',
  onEnemyKilled:function(p,w,e,opts){var b=opts&&opts.projectile,v=b&&b.furnaceVolley;if(!v||v.weapon!==w||!b.furnacePrimary||b.weaponEffect||!opts.direct||v.refunded||w.level<3)return;
   v.refunded=true;var mag=v.magazine;if(!mag||mag.reloadRemaining>0||mag.ammo>=mag.capacity)return;mag.ammo++;bloom('refund',e.x,e.y,0,26);classicAmmoKey='';updateWeaponHUD();},
  onProjectileHit:function(b,e){if(!e.hidden&&b.furnacePrimary&&b.weaponRef.level>=3)bloom('hit',b.x,b.y,Math.atan2(b.vy,b.vx),14);},
  onClassicAdvance:function(p,s,ms,held,old,was){if(s.weapon.level>=3&&was&&old!==s.reloadStage)bloom(s.reloadRemaining===0?'refund':'hit',s.lastX,s.lastY+8,s.lastAngle,15);}
 });
 runtime.defineProjectileModel('furnaceRound',{onHit:function(b,e){var cfg=forge.stage(b.weaponRef,1);if(!cfg||e.hidden)return;
  if(!e.dead)scorch(e,b.weaponRef,b.furnaceBase*cfg.scorchRatio);bloom('impact',e.x,e.y,Math.atan2(b.vy,b.vx),47);
  if(b.faultlineSpent)return;b.faultlineSpent=true;var active=hazards.filter(function(f){return !f.dead&&f.kind==='furnaceFaultline';});if(active.length>=8)active[0].dead=true;
  spawnField(e.x,e.y,cfg.ruptureRadius,'furnaceFaultline',cfg.ruptures*cfg.intervalFrames+3,{weapon:b.weaponRef,damage:b.furnaceBase*cfg.ruptureRatio,angle:Math.atan2(b.vy,b.vx),struck:0,hitIds:Object.create(null)});
 }});
 runtime.defineFieldModel('furnaceFaultline',{update:function(f){var cfg=forge.stage(f.weapon,1);if(!cfg){f.dead=true;return;}
  while(f.struck<cfg.ruptures&&f.timer>=1+f.struck*cfg.intervalFrames){var offset=cfg.firstOffset+cfg.spacing*f.struck++,x=f.x+Math.cos(f.angle)*offset,y=f.y+Math.sin(f.angle)*offset,count=0;
   enemies.forEach(function(e){if(count>=3||e.dead||e.hidden||f.hitIds[e.id]||Math.hypot(e.x-x,e.y-y)>cfg.ruptureRadius+e.radius)return;f.hitIds[e.id]=true;count++;damageEnemy(e,f.damage,{sourceId:'scattergun',weaponEffect:true,direct:false,knockback:2,angle:f.angle});});bloom('rupture',x,y,f.angle,cfg.ruptureRadius);}
 },draw:function(f,g){var cfg=forge.stage(f.weapon,1);if(!cfg)return;g.save();g.translate(f.x,f.y);g.rotate(f.angle);g.strokeStyle='#f1b76a';g.lineWidth=1;g.globalAlpha=.2;g.beginPath();g.moveTo(cfg.firstOffset,0);g.lineTo(cfg.firstOffset+cfg.spacing*2,0);g.stroke();g.restore();}});
 runtime.defineProjectileRenderer('furnacePellet',{draw:function(b,g){g.strokeStyle=b.evolutionLevel>=5?'#ffc577':'#f6dfab';g.lineWidth=2;g.beginPath();g.moveTo(-10,0);g.lineTo(3,0);g.stroke();g.fillStyle='#fff5d7';g.fillRect(1,-1,4,2);}});
 runtime.defineProjectileRenderer('furnaceRound',{draw:function(b,g){
  g.save();g.shadowBlur=(runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off')?4:0;g.shadowColor='#ffc26e';
  g.fillStyle='#edab54';g.strokeStyle='#8b5c30';g.lineWidth=2;g.beginPath();g.moveTo(15,0);g.lineTo(7,-7);g.lineTo(-16,-7);g.lineTo(-20,0);g.lineTo(-16,7);g.lineTo(7,7);g.closePath();g.fill();g.stroke();
  g.strokeStyle='#fff1b7';g.lineWidth=3;g.beginPath();g.moveTo(-13,-1);g.lineTo(9,-1);g.stroke();
  if(runtimeSettings.graphicsParticles!=='off'){g.strokeStyle='#e9a04c';g.lineWidth=2;g.beginPath();g.moveTo(-21,-4);g.lineTo(-34,-4);g.moveTo(-23,3);g.lineTo(-40,3);g.stroke();}g.restore();
 }});
 runtime.defineEffectModel('furnaceBloom',{update:function(e,step){e.age+=step;e.life=Math.max(0,1-e.age/(e.kind==='rupture'?24:16));},draw:function(e,g){var t=1-e.life,r=e.radius;g.save();g.translate(e.x,e.y);g.rotate(e.angle);g.globalAlpha*=e.life;
  if(e.kind==='refund'){g.rotate(-e.angle);g.translate(0,-t*20);g.fillStyle='#e8c77f';g.strokeStyle='#392a1e';g.lineWidth=1.5;g.fillRect(-2.5,-5,5,10);g.strokeRect(-2.5,-5,5,10);g.fillStyle='#9d6440';g.fillRect(-2.5,2,5,3);}
  else if(e.kind==='rupture'){for(var i=0;i<4;i++){var x=(i-1.5)*11,h=Math.sin(t*Math.PI)*(10+i%2*9);g.fillStyle=i%2?'#bc8148':'#725238';g.strokeStyle='#3a3027';g.lineWidth=1.5;g.beginPath();g.moveTo(x-4,4);g.lineTo(x+1,-h);g.lineTo(x+5,4);g.closePath();g.fill();g.stroke();}g.strokeStyle='#edb16a';g.lineWidth=1.5;g.beginPath();g.moveTo(-r*.6,2);g.lineTo(-9,-3);g.lineTo(8,3);g.lineTo(r*.6,-1);g.stroke();}
  else{var count=runtimeSettings.graphicsParticles==='off'?2:e.kind==='hit'?4:6;g.lineWidth=e.kind==='impact'?2:1.5;for(var k=0;k<count;k++){var a=k*TAU/count+.2,x=Math.cos(a),y=Math.sin(a);g.strokeStyle=k%2?'#ffd995':'#eda45b';g.beginPath();g.moveTo(x*(3+r*t*.3),y*(3+r*t*.3));g.lineTo(x*(6+r*t*.65),y*(6+r*t*.65));g.stroke();}}g.restore();
 }});
 runtime.defineHandPose('furnaceBreaker',{apply:function(g,w,s){var f=s.classic||{},u=f.reloadRemaining>0?f.reloadProgress:0;g.translate(-(f.recoil||0)*4,Math.sin(u*Math.PI)*2);g.rotate(-.045*(f.recoil||0)-.12*Math.sin(u*Math.PI));}});
 runtime.defineWeaponGrip('furnaceBreaker',{hands:function(s,w){var f=s.classic||{},u=f.reloadProgress||0;if(f.reloadRemaining>0&&w.level>=3){var travel=u<.3?u/.3:u<.55?1:Math.max(0,(.88-u)/.33);return[{x:14,y:9},{x:28-7*travel,y:13+18*travel,angle:-.4*travel}];}return[classicHand(s,w,true),classicHand(s,w,false)];}});
 runtime.defineWeapon('scattergun',{pose:'furnaceBreaker',grip:'furnaceBreaker'});
 var originalRenderer=runtime.content.heldWeaponRenderers.classic_scattergun;
 runtime.defineHeldWeaponRenderer('furnaceBreaker',{bounds:{minX:1,minY:-9,maxX:56,maxY:23},draw:function(w,g,s){
  if((w.level||1)<3){if(originalRenderer)originalRenderer.draw(w,g,s);return;}
  var final=w.level>=5,f=s.classic||{},u=f.reloadRemaining>0?f.reloadProgress:0,end=final?55:51;
  function shape(points,fill){g.fillStyle=fill;g.strokeStyle='#191b1d';g.lineWidth=2;g.beginPath();points.forEach(function(p,i){if(i)g.lineTo(p[0],p[1]);else g.moveTo(p[0],p[1]);});g.closePath();g.fill();g.stroke();}
  function line(x,y,x2,y2,c,width){g.strokeStyle=c;g.lineWidth=width||1.5;g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke();}
  g.save();g.shadowBlur=0;g.lineJoin='round';
  // Short wood stock and a solid steel receiver retain the starter shotgun's silhouette.
  shape([[2,-4],[15,-6],[20,-2],[19,5],[12,6],[6,10],[2,8]],'#855737');
  shape([[15,4],[23,5],[21,18],[15,18],[12,14]],'#765035');
  shape([[16,-7],[34,-7],[38,-3],[37,5],[16,5]],'#657078');line(19,-5,31,-5,'#b0bcc3');
  shape([[34,-5],[end,-5],[end,2],[34,2]],final?'#465158':'#535d63');
  if(final){g.fillStyle='#22292e';g.fillRect(39,-4,2,4);g.fillRect(44,-4,2,4);g.fillRect(49,-4,2,4);g.fillStyle='#dc904c';g.fillRect(37,0,14,1.5);}
  else line(36,-3,47,-3,'#9da9af',1);
  shape([[end-2,-7],[end+1,-7],[end+1,4],[end-2,4]],'#30373c');
  var drop=u?(u<.28?u/.28:u<.55?1:Math.max(0,(.88-u)/.33)):0;
  g.save();g.translate(27-5*drop,5+17*drop);g.rotate(-.25*drop);shape([[-3,0],[4,0],[4,15],[-3,15]],'#424e56');line(-1,3,-1,12,'#8c989f',1);g.restore();
  var pump=f.pumpRemaining>0?Math.sin((f.pumpProgress||0)*Math.PI)*4:0;
  shape([[35-pump,3],[46-pump,3],[46-pump,9],[35-pump,9]],'#a26b3e');
  g.fillStyle='#263035';g.fillRect(30,-3,4,3);g.fillStyle='#2b3338';g.fillRect(18,-9,3,2);
  if(f.muzzleMs>0){g.fillStyle='#ffe5a4';g.beginPath();g.moveTo(end+2,-3);g.lineTo(end+11,-6);g.lineTo(end+7,0);g.lineTo(end+12,4);g.lineTo(end+2,3);g.closePath();g.fill();}
  g.restore();
 }});
 runtime.onEnemyDraw('furnaceScorch',function(enemy){if(!enemy.furnaceScorch||enemy.dead||enemy.hidden)return;ctx.save();ctx.translate(enemy.x,enemy.y);ctx.strokeStyle='#ffbd6b';ctx.lineWidth=1.4;ctx.globalAlpha=.8;for(var i=0;i<3;i++){var x=(i-1)*8,y=-enemy.radius*.3+Math.sin(visualTick*.25+i)*2;ctx.beginPath();ctx.moveTo(x-3,y+4);ctx.quadraticCurveTo(x-5,y-3,x,y-10-i%2*4);ctx.quadraticCurveTo(x+6,y,x+3,y+4);ctx.stroke();}ctx.restore();});
 runtime.furnaceEvolution={data:CLASSIC_EVOLUTIONS.scattergun,interval:weaponAttackInterval,maxRefundsPerShot:1};
}


/* ============================================================================
 * v1.9 Martial & Ballistic Forge Overhaul:
 * 1. HUOJIAN: CRIMSON FIRE SPEAR (watchmansBillhook) — Long-Range Wide Martial Fire Polearm
 * 2. ROOK CARBINE (rookCarbine) — Rapid 2-Round Double-Tap Rifle + Terraria Hellfire Rounds
 * ============================================================================ */
var EXPANSION_EVOLUTIONS_185 = {
    watchmansBillhook: {
        accent: '#ff8a36',
        role: { en: 'CRIMSON FIRE SPEAR · SWEEP & DRAGON LUNGE', th: 'ทวนอัคคีชาด · กวาดจันทร์เสี้ยวและแทงมังกรเพลิง' },
        brief: {
            en: 'Long-range Chinese fire spear with a red horsehair tassel. Swings 1–2 sweep a wide 158px crescent arc that deflects hostile shots; every 3rd attack lunges 188px forward for 125% damage and Burn. Lv 3 ignites the tassel with Pear-Blossom Fire Jets; Lv 5 unleashes a Coiling Fire Dragon & Lotus Firestorm.',
            th: 'ทวนยาวพู่แดงวิถีเพลิง จังหวะ 1–2 กวาดวงพระจันทร์เสี้ยวระยะไกล 158 หน่วย ปัดกระสุนศัตรู จังหวะที่ 3 แทงทะลวงระยะ 188 หน่วย แรง 125% พร้อมเผาไหม้ ระดับ 3 พ่นไฟดอกสาลี่ 3 สายและขยายระยะ ระดับ 5 ปลดปล่อยคลื่นมังกรเพลิงและพายุบัวโลกันตร์'
        },
        stages: [
            {
                level: 3,
                name: 'Blazing Tassel Sweep',
                text: {
                    en: 'Ignites the crimson horsehair tassel, extending spear reach by +24 units, scorching struck foes for +{burnBonusPercent}% bonus fire damage with Burn, and projecting 3 piercing Pear-Blossom Fire Jets ({jetRange}px) from the spearhead.',
                    th: 'จุดไฟพู่หอกสีชาด ขยายระยะโจมตี +24 หน่วย เผาศัตรูแรงขึ้น +{burnBonusPercent}% พร้อมสถานะ Burn และพ่นเปลวไฟดอกสาลี่ 3 สายระยะ {jetRange} หน่วยจากปลายทวนทุกครั้งที่โจมตี'
                },
                config: { reachBonus: 24, burnBonusRatio: 0.28, jetRange: 132 },
                display: { burnBonusPercent: 'burnBonusRatio' }
            },
            {
                level: 5,
                name: 'Vermilion Dragon Inferno',
                text: {
                    en: 'Keeps Blazing Tassel Sweep. Every 3rd Dragon-Tongue Lunge unleashes a Coiling Fire Dragon Wave surging {dragonRange} units ahead for +{dragonPercent}% fire damage and anchoring a {lotusRadius}px Lotus Firestorm that pulses 3 times for {pulsePercent}% damage.',
                    th: 'คงความสามารถพู่หอกอัคคีผลาญ ทุกการแทงจังหวะที่ 3 จะปล่อยคลื่นมังกรเพลิงชาดพุ่งทะลวง {dragonRange} หน่วย สร้างความเสียหายไฟ +{dragonPercent}% และเปิดค่ายกลพายุบัวเพลิงรัศมี {lotusRadius} หน่วย ปะทุซ้ำ 3 ครั้ง ครั้งละ {pulsePercent}%'
                },
                config: { dragonRange: 265, dragonRatio: 0.75, lotusRadius: 110, pulseRatio: 0.32 },
                display: { dragonPercent: 'dragonRatio', pulsePercent: 'pulseRatio' }
            }
        ]
    },
    rookCarbine: {
        accent: '#ff7b29',
        role: { en: 'RAPID DOUBLE-TAP EXPRESS · HELLFIRE ROUNDS', th: 'ปืนคาร์ไบน์ยิงคู่ความเร็วสูง · กระสุนเพลิงนรก' },
        brief: {
            en: 'Break-action 2-shot express carbine. Fires two high-velocity rifle slugs in rapid succession with intense recoil before snapping open for a fancy twin-shell reload. Lv 3 converts slugs into blazing Hellfire Rounds with fiery ember trails; Lv 5 triggers Brimstone Twin-Bore Cataclysm.',
            th: 'ปืนคาร์ไบน์หักลำกล้องบรรจุ 2 นัด ยิงซ้ำ 2 นัดรวดด้วยความเร็วสูงและแรงถีบสะใจ ก่อนหักลำกล้องดีดปลอกคู่และบรรจุใหม่อย่างเหนือชั้น ระดับ 3 เปลี่ยนเป็นกระสุนเพลิงนรกทิ้งหางไฟยาว ระดับ 5 ระเบิดมหาอัคคีลำกล้องคู่'
        },
        stages: [
            {
                level: 3,
                name: 'Hellfire Incendiary Rounds',
                text: {
                    en: 'Accelerates break-action reload to {reloadSeconds}s and transforms both chambered slugs into blazing Hellfire Rounds that pierce 1 enemy, stream a fiery ember trail, ignite targets with Burn, and deal +{fireBonusPercent}% fire impact damage.',
                    th: 'เร่งการหักลำกล้องบรรจุไวขึ้นเหลือ {reloadSeconds} วินาที และเปลี่ยนกระสุนทั้ง 2 นัดเป็นกระสุนเพลิงนรกที่เจาะทะลุ 1 ตัว ทิ้งหางสะเก็ดไฟตลอดทาง เผาศัตรูติด Burn และสร้างความเสียหายไฟเพิ่มขึ้น +{fireBonusPercent}%'
                },
                config: { reloadSeconds: 0.64, fireBonusRatio: 0.30 },
                display: { fireBonusPercent: 'fireBonusRatio' }
            },
            {
                level: 5,
                name: 'Brimstone Twin-Bore Cataclysm',
                text: {
                    en: 'Keeps Hellfire Incendiary Rounds. Round 1 brands enemies with Volatile Brimstone. Round 2 fires a supercharged Dragon-Breath slug (+{secondBonusPercent}% damage) that erupts a {novaRadius}px Hellfire Nova on impact for {novaPercent}% area damage, scatters 5 arcing cinder sparks, and leaves a magma crater.',
                    th: 'คงความสามารถกระสุนเพลิงนรก นัดแรกประทับตราเพลิงกำมะถัน นัดที่ 2 ยิงกระสุนลมหายใจมังกร (+{secondBonusPercent}% ดาเมจ) ที่ระเบิดมหานรกเพลิงรัศมี {novaRadius} หน่วย สร้างความเสียหายพื้นที่ {novaPercent}% กระจายลูกไฟ 5 ลูก และทิ้งหลุมแมกมาเผาผลาญ'
                },
                config: { secondBonusRatio: 0.45, novaRadius: 95, novaRatio: 0.65 },
                display: { secondBonusPercent: 'secondBonusRatio', novaPercent: 'novaRatio' }
            }
        ]
    }
};

DKContentData.define("ammunition", {
    "rookCarbine": {
        "capacity": 2,
        "reload": 820,
        "label": "EXPRESS SHELLS"
    }
});

(function () {
    var defs = {
        watchmansBillhook: {
            id: 'watchmansBillhook',
            name: 'HUOJIAN: CRIMSON FIRE SPEAR',
            category: 'MELEE',
            rarity: 'uncommon',
            damage: 16,
            rate: 460,
            speed: 0,
            reach: 168,
            mana: 0,
            price: 54,
            icon: '枪',
            color: '#ff5226',
            accent: '#ffd45e',
            handler: 'watchmansBillhook185',
            heldRenderer: 'watchmansBillhook',
            grip: 'watchmansBillhook',
            pose: 'watchmansBillhook',
            newIn: '1.8.5',
            evolutions: EXPANSION_EVOLUTIONS_185.watchmansBillhook,
            desc: EXPANSION_EVOLUTIONS_185.watchmansBillhook.brief.en,
            description: {
                summary: { en: '', th: '' },
                rules: [
                    {
                        en: EXPANSION_EVOLUTIONS_185.watchmansBillhook.brief.en,
                        th: EXPANSION_EVOLUTIONS_185.watchmansBillhook.brief.th
                    },
                    {
                        en: 'Base damage: {damage}.',
                        th: 'สร้างความเสียหายพื้นฐาน {damage}',
                        fields: { damage: { path: 'damage', format: 'number', tone: 'damage' } }
                    },
                    {
                        en: 'Base attack interval: {interval} seconds.',
                        th: 'โจมตีทุก {interval} วินาที',
                        fields: { interval: { path: 'rate', format: 'secondsFromMs', tone: 'body' } }
                    }
                ]
            }
        },
        rookCarbine: {
            id: 'rookCarbine',
            name: 'ROOK CARBINE',
            category: 'GUN',
            rarity: 'common',
            damage: 8,
            rate: 165,
            speed: 28,
            magazine: 2,
            reloadMs: 820,
            mana: 0,
            price: 34,
            icon: '╦',
            color: '#d98a3c',
            accent: '#ffcf6b',
            handler: 'ammo185_rookCarbine',
            heldRenderer: 'rookCarbine',
            grip: 'rookCarbine',
            pose: 'rookCarbine',
            newIn: '1.8.5',
            evolutions: EXPANSION_EVOLUTIONS_185.rookCarbine,
            desc: EXPANSION_EVOLUTIONS_185.rookCarbine.brief.en,
            description: {
                summary: { en: '', th: '' },
                rules: [
                    {
                        en: EXPANSION_EVOLUTIONS_185.rookCarbine.brief.en,
                        th: EXPANSION_EVOLUTIONS_185.rookCarbine.brief.th
                    },
                    {
                        en: 'Base damage: {damage}.',
                        th: 'สร้างความเสียหายพื้นฐาน {damage}',
                        fields: { damage: { path: 'damage', format: 'number', tone: 'damage' } }
                    },
                    {
                        en: 'Base attack interval: {interval} seconds.',
                        th: 'โจมตีทุก {interval} วินาที',
                        fields: { interval: { path: 'rate', format: 'secondsFromMs', tone: 'body' } }
                    }
                ]
            }
        }
    };

    DKContentData.define("weapons", defs);

    DKBoot.add(56, "common-uncommon-arsenal-185", function () {
        function poly(g, pts, fill, stroke, lw) {
            g.beginPath();
            for (var i = 0; i < pts.length; i++) {
                if (i === 0) g.moveTo(pts[i][0], pts[i][1]);
                else g.lineTo(pts[i][0], pts[i][1]);
            }
            g.closePath();
            if (fill) { g.fillStyle = fill; g.fill(); }
            if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || 1.8; g.stroke(); }
        }
        function seg(g, x1, y1, x2, y2, col, lw) {
            g.strokeStyle = col;
            g.lineWidth = lw || 1.8;
            g.beginPath();
            g.moveTo(x1, y1);
            g.lineTo(x2, y2);
            g.stroke();
        }
        function baseDmg(p, w, power) {
            return w.damage * weaponLevelScale(w) * p.damageMultiplier() * (power == null ? 1 : power);
        }

        /* ====================================================================
         * 1. HUOJIAN: CRIMSON FIRE SPEAR (watchmansBillhook)
         * Long-range, wide-sweeping Chinese Fire Spear with Lv 3 Pear-Blossom
         * Fire Jets and Lv 5 Vermilion Dragon Wave + Lotus Firestorm Field
         * ==================================================================== */
        runtime.defineWeapon('watchmansBillhook', Object.assign({}, defs.watchmansBillhook));

        /* Lotus Firestorm Field (Lv 5 Dragon Lunge apex) */
        runtime.defineFieldModel('huojianLotusField19', {
            update: function (f) {
                var due = Math.min(3, Math.floor((f.timer + 8) / 28));
                while ((f.pulses19 || 0) < due) {
                    f.pulses19 = (f.pulses19 || 0) + 1;
                    addRing(f.x, f.y, f.pulses19 === 3 ? '#fff2a6' : '#ff6224', f.radius, 3);
                    if (runtimeSettings.graphicsParticles !== 'off') {
                        addParticles(f.x, f.y, '#ffad42', 7, 3.4);
                    }
                    var hits = 0;
                    for (var i = 0; i < enemies.length && hits < 8; i++) {
                        var e = enemies[i];
                        if (!e || e.dead || e.hidden) continue;
                        if (Math.hypot(e.x - f.x, e.y - f.y) <= f.radius + e.radius) {
                            hits++;
                            damageEnemy(e, (f.baseDamage || 16) * 0.32, {
                                sourceId: 'watchmansBillhook',
                                weaponEffect: true,
                                direct: false,
                                status: 'burn',
                                knockback: 2.2,
                                angle: Math.atan2(e.y - f.y, e.x - f.x),
                                silent: hits > 1
                            });
                        }
                    }
                }
            },
            draw: function (f, g) {
                g = g || ctx;
                var rem = clamp(f.life / Math.max(1, f.totalLife || 105), 0, 1);
                var alpha = Math.min(1, rem * 2.4) * 0.86;
                var rot = (visualTick || 0) * 0.045;
                g.save();
                g.translate(f.x, f.y);
                g.globalAlpha = alpha;
                if (runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off' && runtime.legendaryArt184 && typeof runtime.legendaryArt184.drawGlowStamp === 'function') {
                    runtime.legendaryArt184.drawGlowStamp(g, 0, 0, f.radius * 0.95, '#ff5924', 0.28 * alpha, 'watchmansBillhook');
                }
                g.strokeStyle = '#ff6b2b';
                g.lineWidth = 2.4;
                g.beginPath();
                g.arc(0, 0, f.radius * 0.88, 0, TAU);
                g.stroke();
                /* 8-petal Crimson Fire Lotus geometry */
                for (var p = 0; p < 8; p++) {
                    var pa = rot + (p * TAU) / 8;
                    g.save();
                    g.rotate(pa);
                    g.fillStyle = p % 2 === 0 ? 'rgba(255, 92, 34, 0.36)' : 'rgba(255, 188, 66, 0.32)';
                    g.strokeStyle = p % 2 === 0 ? '#ffd875' : '#ff6224';
                    g.lineWidth = 1.6;
                    g.beginPath();
                    g.moveTo(14, 0);
                    g.quadraticCurveTo(f.radius * 0.52, -16, f.radius * 0.86, 0);
                    g.quadraticCurveTo(f.radius * 0.52, 16, 14, 0);
                    g.fill();
                    g.stroke();
                    g.restore();
                }
                g.fillStyle = '#fff3b8';
                g.beginPath();
                g.arc(0, 0, 10 + Math.sin((visualTick || 0) * 0.2) * 3, 0, TAU);
                g.fill();
                g.restore();
            }
        });

        /* Pear-Blossom Fire Jet & Coiling Fire Dragon Wave Projectiles */
        runtime.defineProjectileModel('huojianFireJet19', {
            afterUpdate: function (b, step) {
                if (b.dead || runtimeSettings.graphicsParticles === 'off') return;
                if (intervalElapsed(b, 'jetSparkClock19', step, 2)) {
                    pushEffect({
                        type: 'rookFireTrail19',
                        x: b.x + rand(-4, 4),
                        y: b.y + rand(-4, 4),
                        vx: -Math.cos(b.angle) * rand(0.4, 1.4) + rand(-0.5, 0.5),
                        vy: -Math.sin(b.angle) * rand(0.4, 1.4) + rand(-0.5, 0.5),
                        size: b.isDragonWave19 ? rand(4.8, 7.2) : rand(3.0, 4.6),
                        age: 0,
                        duration: b.isDragonWave19 ? 18 : 13,
                        life: 1
                    });
                }
            },
            onHit: function (b, e) {
                if (!e || e.dead || e.hidden) return;
                e.burn = Math.max(e.burn || 0, 180);
                if (runtimeSettings.graphicsParticles !== 'off') {
                    addParticles(e.x, e.y, '#ff9d3b', b.isDragonWave19 ? 6 : 3, 2.8);
                }
            }
        });

        runtime.defineProjectileRenderer('huojianFireJet19', {
            draw: function (b, g) {
                var isDragon = !!b.isDragonWave19;
                var t = (b.age || 0) * 0.35;
                g.save();
                g.shadowBlur = 0;
                if (isDragon) {
                    /* Coiling Vermilion Fire Dragon Crescent Wave */
                    g.fillStyle = '#ff4518';
                    g.strokeStyle = '#ffd978';
                    g.lineWidth = 2;
                    g.beginPath();
                    g.moveTo(22, 0);
                    g.quadraticCurveTo(8, -26, -18, -32 + Math.sin(t) * 4);
                    g.quadraticCurveTo(-4, -10, -10, 0);
                    g.quadraticCurveTo(-4, 10, -18, 32 - Math.sin(t) * 4);
                    g.quadraticCurveTo(8, 26, 22, 0);
                    g.closePath();
                    g.fill();
                    g.stroke();
                    g.fillStyle = '#fff5bd';
                    g.beginPath();
                    g.ellipse(6, 0, 10, 6, 0, 0, TAU);
                    g.fill();
                } else {
                    /* Pear-Blossom Flame Lance Jet */
                    poly(g, [[-14, -2.5], [2, -5.5], [14, 0], [2, 5.5], [-14, 2.5]], '#ff6424', '#ffd875', 1.3);
                    poly(g, [[-6, -1.8], [10, 0], [-6, 1.8]], '#fff6c4', false);
                }
                g.restore();
            }
        });

        runtime.defineWeaponHandler('watchmansBillhook185', {
            attack: function (p, w, c) {
                c = c || {};
                var a = c.angle == null ? p.angle : c.angle;
                var beat = (w.shots || 0) % 3;
                var isLunge = beat === 0;
                var lvl = w.level || 1;
                var isLv3 = lvl >= 3, isLv5 = lvl >= 5;
                var crit = chance(p.stats.crit);
                var rawBase = baseDmg(p, w, c.power || 1);
                var mult = isLunge ? 1.25 : 1.0;
                var dmg = rawBase * mult * (crit ? GAME_DATA.game.combat.criticalMultiplier : 1);
                var reach = (isLunge ? 188 : 158) + (isLv3 ? 24 : 0);
                var arc = isLunge ? 1.38 : 1.95;

                var sl = new Slash({
                    x: p.x,
                    y: p.y,
                    angle: a,
                    radius: reach,
                    arc: arc,
                    damage: dmg,
                    color: isLunge ? '#ff6a26' : (isLv3 ? '#ff8438' : w.color),
                    deflect: true,
                    knockback: isLunge ? 3.8 : 2.5,
                    sourceId: w.id,
                    weapon: w,
                    friendly: true,
                    crit: crit,
                    status: (isLunge || isLv3) ? 'burn' : null,
                    life: isLunge ? 16 : 14,
                    maxLife: isLunge ? 16 : 14
                });
                sl.huojianLunge19 = isLunge;
                sl.huojianLevel19 = lvl;
                sl.huojianSide19 = (p && p.attackSide) || 1;
                slashes.push(sl);

                /* Authentic Fire Spear Audio Cue */
                if (!c.echo && p === player) {
                    if (isLunge && isLv5) sfx('fireDragon19');
                    else if (isLunge || isLv3) sfx('fireSlash19');
                }

                /* Forward step-in momentum on Dragon Lunge + ember burst */
                var tipX = p.x + Math.cos(a) * (reach * 0.72);
                var tipY = p.y + Math.sin(a) * (reach * 0.72);
                if (runtimeSettings.graphicsParticles !== 'off') {
                    for (var sp = 0; sp < (isLunge ? 7 : 4); sp++) {
                        var sa = a + rand(-arc * 0.45, arc * 0.45);
                        var sr = rand(45, reach * 0.92);
                        pushEffect({
                            type: 'rookFireTrail19',
                            x: p.x + Math.cos(sa) * sr,
                            y: p.y + Math.sin(sa) * sr,
                            vx: Math.cos(sa) * rand(1.5, 3.6),
                            vy: Math.sin(sa) * rand(1.5, 3.6),
                            size: rand(3.5, 5.8),
                            age: 0,
                            duration: rand(14, 22),
                            life: 1
                        });
                    }
                }

                /* Lv 3+ Searing Tassel Bonus Fire Damage + 3 Pear-Blossom Fire Jets */
                if (isLv3) {
                    for (var ei = 0; ei < enemies.length; ei++) {
                        var e = enemies[ei];
                        if (!e || e.dead || e.hidden) continue;
                        var distE = Math.hypot(e.x - p.x, e.y - p.y);
                        var angE = Math.abs(angleDiff(Math.atan2(e.y - p.y, e.x - p.x), a));
                        if (distE <= reach + e.radius && angE <= arc * 0.50) {
                            e.burn = Math.max(e.burn || 0, 180);
                            damageEnemy(e, rawBase * 0.28, {
                                sourceId: w.id,
                                weaponEffect: true,
                                direct: false,
                                status: 'burn',
                                silent: true
                            });
                        }
                    }
                    if (!c.echo) {
                        for (var j = -1; j <= 1; j++) {
                            var ja = a + j * (isLunge ? 0.14 : 0.26);
                            var jet = new Bullet({
                                x: p.x + Math.cos(ja) * 54,
                                y: p.y + Math.sin(ja) * 54,
                                angle: ja,
                                speed: 15,
                                damage: rawBase * 0.24,
                                friendly: true,
                                sourceId: w.id,
                                weaponRef: w,
                                weaponEffect: true,
                                type: 'huojianFireJet19',
                                rendererId: 'huojianFireJet19',
                                color: '#ff7b29',
                                radius: 6,
                                pierce: 2,
                                status: 'burn',
                                knockback: 1.8,
                                life: 11,
                                crit: false
                            });
                            bullets.push(jet);
                        }
                    }
                }

                /* Lv 5 Vermilion Dragon Inferno on 3rd-Beat Dragon Lunge */
                if (isLv5 && isLunge && !c.echo) {
                    var dragon = new Bullet({
                        x: p.x + Math.cos(a) * 64,
                        y: p.y + Math.sin(a) * 64,
                        angle: a,
                        speed: 17,
                        damage: rawBase * 0.75 * (crit ? GAME_DATA.game.combat.criticalMultiplier : 1),
                        friendly: true,
                        sourceId: w.id,
                        weaponRef: w,
                        weaponEffect: true,
                        type: 'huojianFireJet19',
                        rendererId: 'huojianFireJet19',
                        color: '#ff4818',
                        radius: 28,
                        pierce: 6,
                        status: 'burn',
                        knockback: 4.2,
                        life: 16,
                        crit: crit
                    });
                    dragon.isDragonWave19 = true;
                    bullets.push(dragon);

                    var lotusX = clamp(p.x + Math.cos(a) * 148, -ARENA_LIMIT + 40, ARENA_LIMIT - 40);
                    var lotusY = clamp(p.y + Math.sin(a) * 148, -ARENA_LIMIT + 40, ARENA_LIMIT - 40);
                    var activeLotus = hazards.filter(function (h) { return !h.dead && h.kind === 'huojianLotusField19'; });
                    if (activeLotus.length >= 2) activeLotus[0].dead = true;
                    spawnField(lotusX, lotusY, 110, 'huojianLotusField19', 105, {
                        baseDamage: rawBase,
                        totalLife: 105
                    });
                    addRing(lotusX, lotusY, '#ffd45e', 110, 4);
                    screenShake = Math.max(screenShake, 5.2);
                } else if (isLunge && p === player) {
                    screenShake = Math.max(screenShake, 2.8);
                }
                return true;
            }
        });

        /* Custom Blazing Flame Crescent & Dragon-Thrust Slash Renderer */
        runtime.defineSlashMechanic('watchmansBillhook', {
            draw: function (slash) {
                var u = clamp(1 - slash.life / Math.max(1, slash.maxLife), 0, 1);
                var q = Math.sin(u * Math.PI);
                var isLunge = !!slash.huojianLunge19;
                var lvl = slash.huojianLevel19 || 1;
                var r = slash.radius * (isLunge ? (0.48 + 0.52 * Math.pow(u, 0.45)) : 0.92);
                ctx.save();
                ctx.translate(slash.x, slash.y);
                ctx.rotate(slash.angle);
                ctx.globalAlpha = q * 0.94;
                ctx.lineCap = 'round';

                if (isLunge) {
                    /* Dragon-Tongue Piercing Spear Thrust Wake */
                    ctx.fillStyle = lvl >= 5 ? 'rgba(255, 68, 20, 0.34)' : 'rgba(255, 108, 38, 0.28)';
                    ctx.beginPath();
                    ctx.moveTo(22, -16);
                    ctx.lineTo(r + 14, 0);
                    ctx.lineTo(22, 16);
                    ctx.closePath();
                    ctx.fill();

                    ctx.strokeStyle = lvl >= 3 ? '#ff4d18' : '#ff6b2b';
                    ctx.lineWidth = lvl >= 5 ? 11 : 8;
                    ctx.beginPath();
                    ctx.moveTo(26, 0);
                    ctx.lineTo(r + 8, 0);
                    ctx.stroke();

                    ctx.strokeStyle = '#ffd970';
                    ctx.lineWidth = 4;
                    ctx.beginPath();
                    ctx.moveTo(34, 0);
                    ctx.lineTo(r + 12, 0);
                    ctx.stroke();

                    ctx.strokeStyle = '#fffbe6';
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.moveTo(46, 0);
                    ctx.lineTo(r + 15, 0);
                    ctx.stroke();

                    /* Twin Crescent Flame Wings around the thrust */
                    ctx.strokeStyle = '#ff9838';
                    ctx.lineWidth = 3.2;
                    ctx.beginPath();
                    ctx.arc(0, 0, r * 0.86, -slash.arc * 0.38, slash.arc * 0.38);
                    ctx.stroke();
                } else {
                    /* Wide Sweeping Martial Crescent Fire Arc */
                    var halfA = slash.arc * 0.48;
                    ctx.strokeStyle = lvl >= 5 ? '#ff3b14' : lvl >= 3 ? '#ff591f' : '#e85325';
                    ctx.lineWidth = lvl >= 5 ? 14 : lvl >= 3 ? 11 : 8.5;
                    ctx.beginPath();
                    ctx.arc(0, 0, r, -halfA, halfA);
                    ctx.stroke();

                    ctx.strokeStyle = '#ffbe4f';
                    ctx.lineWidth = lvl >= 3 ? 5 : 3.5;
                    ctx.beginPath();
                    ctx.arc(0, 0, r + 2, -halfA * 0.92, halfA * 0.92);
                    ctx.stroke();

                    ctx.strokeStyle = '#fff9d6';
                    ctx.lineWidth = 1.8;
                    ctx.beginPath();
                    ctx.arc(0, 0, r + 4, -halfA * 0.78, halfA * 0.78);
                    ctx.stroke();

                    /* Crimson horsehair tassel inner silk trail */
                    ctx.globalAlpha = q * 0.55;
                    ctx.strokeStyle = '#ff2a2a';
                    ctx.lineWidth = 2.4;
                    ctx.beginPath();
                    ctx.arc(0, 0, r - 18, -halfA * 0.85, halfA * 0.85);
                    ctx.stroke();
                }
                ctx.restore();
                return true;
            }
        });

        runtime.defineHeldWeaponRenderer('watchmansBillhook', {
            bounds: { minX: -6, minY: -18, maxX: 74, maxY: 18 },
            draw: function (w, g, s) {
                var lvl = (w && w.level) || 1;
                var isLv3 = lvl >= 3, isLv5 = lvl >= 5;
                var t = (visualTick || 0) * 0.14;
                var wave = Math.sin(t) * 3.2;
                g.save();
                g.shadowBlur = 0;

                /* Pommel butt-spike (鐓) */
                poly(g, [[-5, 0], [1, -3], [4, 0], [1, 3]], '#d4a84f', '#1a1410', 1.4);

                /* Long lacquered crimson-and-ebony dragon shaft */
                poly(g, [[2, -2.3], [46, -2.3], [46, 2.3], [2, 2.3]], isLv5 ? '#6e1614' : '#7a221d', '#181210', 1.6);
                /* Gold dragon-scale spiral wraps */
                for (var wi = 0; wi < 4; wi++) {
                    var wx = 10 + wi * 8;
                    seg(g, wx, -2.2, wx + 3, 2.2, isLv3 ? '#ffd45e' : '#d49b4b', 1.5);
                }

                /* Brass Dragon-Mouth Collar (吞口) */
                poly(g, [[44, -4.2], [51, -4.8], [51, 4.8], [44, 4.2]], isLv5 ? '#ffd86b' : '#d9a44a', '#181210', 1.6);

                /* Lv 3+ Twin Pear-Blossom Fire Tubes (梨花火筒) */
                if (isLv3) {
                    poly(g, [[41, -7.2], [49, -6.2], [49, -3.5], [41, -4.2]], '#47362b', '#181210', 1.3);
                    poly(g, [[41, 4.2], [49, 3.5], [49, 6.2], [41, 7.2]], '#47362b', '#181210', 1.3);
                    g.fillStyle = '#ff9636';
                    g.beginPath();
                    g.arc(50, -5, 2.1, 0, TAU);
                    g.arc(50, 5, 2.1, 0, TAU);
                    g.fill();
                }

                /* Dynamic Waving Crimson Horsehair Tassel (紅纓) */
                g.strokeStyle = isLv5 ? '#ff3d1f' : '#e02424';
                g.lineWidth = 2.4;
                g.beginPath();
                g.moveTo(46, -3);
                g.quadraticCurveTo(38, -11 + wave * 0.5, 31, -13 + wave);
                g.moveTo(46, 3);
                g.quadraticCurveTo(38, 11 - wave * 0.5, 31, 13 - wave);
                g.stroke();
                if (isLv3) {
                    g.strokeStyle = '#ffbd4a';
                    g.lineWidth = 1.3;
                    g.beginPath();
                    g.moveTo(46, -3.5);
                    g.quadraticCurveTo(39, -9 + wave * 0.4, 34, -10 + wave);
                    g.moveTo(46, 3.5);
                    g.quadraticCurveTo(39, 9 - wave * 0.4, 34, 10 - wave);
                    g.stroke();
                }

                /* Twin Crescent Side-Wings (月牙) */
                poly(g, [[49, -3.2], [54, -11], [56, -9.5], [52, -2.5]], isLv5 ? '#ffd875' : '#dce6ef', '#16181c', 1.4);
                poly(g, [[49, 3.2], [54, 11], [56, 9.5], [52, 2.5]], isLv5 ? '#ffd875' : '#dce6ef', '#16181c', 1.4);

                /* Forged Wootz-Steel Leaf-Shaped Fire Spearhead (火尖槍頭) */
                poly(g, [
                    [50, -3.8],
                    [58, -5.6],
                    [72, 0],
                    [58, 5.6],
                    [50, 3.8]
                ], isLv5 ? '#ff5924' : (isLv3 ? '#d8dfe6' : '#b8c7d4'), '#14181d', 1.8);

                /* Molten Gold Fuller Ridge */
                poly(g, [[52, -1.6], [67, 0], [52, 1.6]], isLv3 ? '#fff2b2' : '#eef7ff', false);

                /* Lv 5 Vermilion Dragon Flame Tongue around Spearhead */
                if (isLv5 || (isLv3 && s && s.active)) {
                    g.fillStyle = 'rgba(255, 138, 42, 0.72)';
                    g.beginPath();
                    g.moveTo(55, -6);
                    g.quadraticCurveTo(64, -9 + wave * 0.4, 74, 0);
                    g.quadraticCurveTo(64, 9 - wave * 0.4, 55, 6);
                    g.closePath();
                    g.fill();
                }
                g.restore();
            }
        });

        runtime.defineWeaponGrip('watchmansBillhook', {
            radius: 3.6,
            hands: [{ x: 14, y: 5 }, { x: 33, y: 4, layer: 'back' }]
        });

        runtime.defineHandPose('watchmansBillhook', {
            duration: 16,
            trails: true,
            sweep: true,
            apply: function (g, w, s) {
                if (!s || !s.active) return;
                var prog = clamp(s.progress || 0, 0, 1);
                var beat = ((w && w.shots) || 0) % 3;
                var isLunge = beat === 0;
                var side = s.side || 1;
                if (isLunge) {
                    /* Dragon-Tongue Piercing Lunge: coil back -> explosive +38px forward thrust -> poised recovery */
                    var offset;
                    if (prog < 0.16) offset = -10 * attackEase(prog / 0.16);
                    else if (prog < 0.48) offset = -10 + 48 * attackEaseOut((prog - 0.16) / 0.32);
                    else offset = 38 * (1 - attackEase((prog - 0.48) / 0.52));
                    g.translate(offset, 0);
                    g.rotate(Math.sin(prog * Math.PI * 2) * 0.05 * side);
                } else {
                    /* Wide Martial Crescent Sweep: deep wind-up -> whip-fast 2.45 rad sweep + forward reach extension */
                    var sw;
                    if (prog < 0.15) sw = -1.12 * attackEase(prog / 0.15);
                    else if (prog < 0.54) sw = -1.12 + 2.48 * attackEaseOut((prog - 0.15) / 0.39);
                    else sw = 1.36 * (1 - attackEase((prog - 0.54) / 0.46));
                    var stepIn = Math.sin(prog * Math.PI) * 18;
                    g.translate(stepIn, 0);
                    g.rotate(sw * side);
                }
            }
        });


        /* ====================================================================
         * 2. ROOK CARBINE (rookCarbine)
         * Rapid 2-Round Break-Action Rifle (Dmg 8, fast double-tap -> fancy reload)
         * Lv 3: Terraria Fire Bow / Hellfire Arrow Style Blazing Bullets & Ember Trail
         * Lv 5: Brimstone Twin-Bore Cataclysm (Brimstone Brand + Hellfire Nova + Cinder Sparks + Magma Crater)
         * ==================================================================== */

        /* Terraria-style Fire Ember Trail Particle & Muzzle Blast Effects */
        runtime.defineEffectModel('rookFireTrail19', {
            update: function (e, step) {
                e.age = (e.age || 0) + step;
                var dur = e.duration || 16;
                e.life = Math.max(0, 1 - e.age / dur);
                e.x += (e.vx || 0) * step;
                e.y += (e.vy || 0) * step;
                e.vx = (e.vx || 0) * Math.pow(0.92, step);
                e.vy = (e.vy || 0) * Math.pow(0.92, step) - 0.04 * step;
            },
            draw: function (e, g) {
                g = g || ctx;
                var l = clamp(e.life, 0, 1);
                var sz = (e.size || 4.2) * (0.35 + 0.65 * l);
                g.save();
                g.translate(e.x, e.y);
                g.rotate((e.age || 0) * 0.22);
                g.globalAlpha = l * 0.95;
                /* Color shifts from white-yellow -> bright Terraria orange -> deep ember crimson */
                g.fillStyle = l > 0.68 ? '#fff3a8' : l > 0.36 ? '#ff7b24' : '#d62814';
                g.fillRect(-sz * 0.5, -sz * 0.5, sz, sz);
                if (l > 0.5) {
                    g.fillStyle = '#ffffff';
                    g.fillRect(-sz * 0.22, -sz * 0.22, sz * 0.44, sz * 0.44);
                }
                g.restore();
            }
        });

        runtime.defineEffectModel('rookMuzzleBlast19', {
            update: function (e, step) {
                e.age = (e.age || 0) + step;
                e.life = Math.max(0, 1 - e.age / (e.duration || 12));
            },
            draw: function (e, g) {
                g = g || ctx;
                var l = clamp(e.life, 0, 1), u = 1 - l;
                var isFire = !!e.hellfire;
                g.save();
                g.translate(e.x, e.y);
                g.rotate(e.angle || 0);
                g.globalAlpha = l;
                /* Directional supersonic muzzle shockcone */
                var len = (e.big ? 38 : 26) * (0.45 + 0.55 * u);
                var wid = (e.big ? 16 : 11) * (0.4 + 0.6 * l);
                g.fillStyle = isFire ? '#ff5e1f' : '#ffbd59';
                g.beginPath();
                g.moveTo(0, 0);
                g.lineTo(len * 0.55, -wid);
                g.lineTo(len, 0);
                g.lineTo(len * 0.55, wid);
                g.closePath();
                g.fill();

                g.fillStyle = '#fff9d6';
                g.beginPath();
                g.moveTo(0, 0);
                g.lineTo(len * 0.4, -wid * 0.45);
                g.lineTo(len * 0.72, 0);
                g.lineTo(len * 0.4, wid * 0.45);
                g.closePath();
                g.fill();

                /* Muzzle pressure ring */
                g.strokeStyle = isFire ? '#ff9436' : '#ffe39f';
                g.lineWidth = 2 * l;
                g.beginPath();
                g.ellipse(6 + u * 14, 0, 5 + u * 8, (10 + u * 16) * (e.big ? 1.25 : 1), 0, 0, TAU);
                g.stroke();
                g.restore();
            }
        });

        /* Lv 5 Scorched Magma Crater Field */
        runtime.defineFieldModel('rookBrimstoneCrater19', {
            update: function (f) {
                var due = Math.min(2, Math.floor((f.timer + 10) / 36));
                while ((f.pulses19 || 0) < due) {
                    f.pulses19 = (f.pulses19 || 0) + 1;
                    for (var i = 0; i < enemies.length; i++) {
                        var e = enemies[i];
                        if (!e || e.dead || e.hidden) continue;
                        if (Math.hypot(e.x - f.x, e.y - f.y) <= f.radius + e.radius) {
                            e.burn = Math.max(e.burn || 0, 150);
                            damageEnemy(e, (f.baseDamage || 8) * 0.24, {
                                sourceId: 'rookCarbine',
                                weaponEffect: true,
                                direct: false,
                                status: 'burn',
                                silent: true
                            });
                        }
                    }
                }
            },
            draw: function (f, g) {
                g = g || ctx;
                var rem = clamp(f.life / Math.max(1, f.totalLife || 96), 0, 1);
                var alpha = Math.min(1, rem * 2.5) * 0.82;
                g.save();
                g.translate(f.x, f.y);
                g.globalAlpha = alpha;
                g.fillStyle = 'rgba(42, 14, 10, 0.55)';
                g.beginPath();
                g.arc(0, 0, f.radius * 0.86, 0, TAU);
                g.fill();
                g.strokeStyle = '#ff6424';
                g.lineWidth = 2.2;
                g.beginPath();
                g.arc(0, 0, f.radius * 0.84, 0, TAU);
                g.stroke();
                for (var k = 0; k < 5; k++) {
                    var ka = (k * TAU) / 5 + 0.3;
                    seg(g, Math.cos(ka) * 8, Math.sin(ka) * 8, Math.cos(ka) * f.radius * 0.78, Math.sin(ka) * f.radius * 0.78, k % 2 ? '#ffd269' : '#ff551c', 1.8);
                }
                g.restore();
            }
        });

        /*Lv 5 Brimstone Brand indicator on enemies */
        runtime.onEnemyDraw('rookBrimstoneBrand19', function (enemy) {
            if (!enemy || enemy.dead || enemy.hidden || (enemy.rookMarkedUntil185 || 0) <= gameTimeMs) return;
            ctx.save();
            ctx.translate(enemy.x, enemy.y - enemy.radius - 12);
            ctx.rotate((visualTick || 0) * 0.08);
            poly(ctx, [[0, -6], [5, 0], [0, 6], [-5, 0]], '#ff6424', '#fff2a8', 1.4);
            ctx.restore();
        });

        runtime.defineWeaponHandler('rookCarbine185', {
            attack: function (p, w, c) {
                c = c || {};
                var a = c.angle == null ? p.angle : c.angle;
                var lvl = w.level || 1;
                var isLv3 = lvl >= 3, isLv5 = lvl >= 5;
                var ammoSt = ammo185State(p, w, c);
                /* ammo185Fire decrements s.ammo before calling attack(), so s.ammo === 0 means this is the 2nd (final) round! */
                var isFinalRound = !!(ammoSt && ammoSt.ammo === 0);
                var crit = chance(p.stats.crit);
                var rawBase = baseDmg(p, w, c.power || 1);
                var bonusMult = 1 + (isLv3 ? 0.30 : 0) + (isLv5 && isFinalRound ? 0.45 : 0);
                var dmg = rawBase * bonusMult * (crit ? GAME_DATA.game.combat.criticalMultiplier : 1);
                var speed = w.speed * ((isLv5 && isFinalRound) ? 1.25 : (isLv3 ? 1.12 : 1));

                var mx = p.x + Math.cos(a) * 40;
                var my = p.y + Math.sin(a) * 40;
                var b = new Bullet({
                    x: mx,
                    y: my,
                    angle: a,
                    speed: speed,
                    damage: dmg,
                    friendly: true,
                    sourceId: w.id,
                    weaponRef: w,
                    type: 'rookSlug185',
                    rendererId: 'rookSlug185',
                    color: isLv5 && isFinalRound ? '#ff4518' : isLv3 ? '#ff7b24' : '#ffcf6b',
                    radius: isLv5 && isFinalRound ? 6.2 : isLv3 ? 5.2 : 4.0,
                    pierce: isLv5 && isFinalRound ? 2 : isLv3 ? 1 : 0,
                    status: isLv3 ? 'burn' : null,
                    knockback: isFinalRound ? 4.4 : 3.6,
                    life: 68,
                    crit: crit
                });
                b.rookFinal185 = isFinalRound;
                b.rookLevel185 = lvl;
                b.rookBase185 = rawBase;
                bullets.push(b);

                addWeaponFlash(w, mx, my, a);
                pushEffect({
                    type: 'rookMuzzleBlast19',
                    x: mx,
                    y: my,
                    angle: a,
                    hellfire: isLv3,
                    big: isFinalRound,
                    age: 0,
                    duration: isFinalRound ? 13 : 10,
                    life: 1
                });

                if (!c.echo && p === player) {
                    screenShake = Math.max(screenShake, isFinalRound ? (isLv5 ? 6.2 : 4.6) : 3.4);
                    if (isLv3) sfx('fireBullet19');
                }

                /* Emit Terraria-style muzzle fire sparks at Lv 3+ */
                if (isLv3 && runtimeSettings.graphicsParticles !== 'off') {
                    var sparkCnt = isFinalRound ? 8 : 5;
                    for (var si = 0; si < sparkCnt; si++) {
                        var sa = a + rand(-0.42, 0.42);
                        var spd = rand(2.2, 5.4);
                        pushEffect({
                            type: 'rookFireTrail19',
                            x: mx,
                            y: my,
                            vx: Math.cos(sa) * spd,
                            vy: Math.sin(sa) * spd,
                            size: rand(3.8, 6.0),
                            age: 0,
                            duration: rand(13, 20),
                            life: 1
                        });
                    }
                }

                /* Lv 5 Dragon's Breath Muzzle Cone on 2nd Round */
                if (isLv5 && isFinalRound && !c.echo) {
                    addRing(mx + Math.cos(a) * 18, my + Math.sin(a) * 18, '#ff6a24', 68, 3.5);
                    for (var ei = 0; ei < enemies.length; ei++) {
                        var e = enemies[ei];
                        if (!e || e.dead || e.hidden) continue;
                        var dE = Math.hypot(e.x - mx, e.y - my);
                        var aE = Math.abs(angleDiff(Math.atan2(e.y - my, e.x - mx), a));
                        if (dE <= 78 + e.radius && aE <= 0.75) {
                            e.burn = Math.max(e.burn || 0, 180);
                            damageEnemy(e, rawBase * 0.40, {
                                sourceId: w.id,
                                weaponEffect: true,
                                direct: false,
                                status: 'burn',
                                knockback: 4.0,
                                angle: a,
                                silent: true
                            });
                        }
                    }
                }
                return true;
            }
        });

        /* Terraria Fire Bow / Hellfire Arrow Style Projectile Trail & Impact */
        runtime.defineProjectileModel('rookSlug185', {
            afterUpdate: function (b, step) {
                if (b.dead) return;
                var lvl = b.rookLevel185 || 1;
                if (lvl < 3 || runtimeSettings.graphicsParticles === 'off') return;
                /* Spawn dense Terraria Fire Bow style glowing ember trail particles along flight vector */
                var count = runtimeSettings.graphicsParticles === 'reduced' ? 1 : (b.rookFinal185 && lvl >= 5 ? 3 : 2);
                var ang = Math.atan2(b.vy, b.vx);
                var perpX = -Math.sin(ang), perpY = Math.cos(ang);
                for (var i = 0; i < count; i++) {
                    var frac = i / Math.max(1, count);
                    var spread = rand(-4.5, 4.5);
                    pushEffect({
                        type: 'rookFireTrail19',
                        x: b.x - b.vx * frac * 0.75 + perpX * spread,
                        y: b.y - b.vy * frac * 0.75 + perpY * spread,
                        vx: -Math.cos(ang) * rand(0.6, 2.1) + perpX * rand(-0.9, 0.9),
                        vy: -Math.sin(ang) * rand(0.6, 2.1) + perpY * rand(-0.9, 0.9),
                        size: (b.rookFinal185 && lvl >= 5) ? rand(4.5, 6.8) : rand(3.4, 5.4),
                        age: 0,
                        duration: (b.rookFinal185 && lvl >= 5) ? rand(15, 23) : rand(12, 18),
                        life: 1
                    });
                }
            },
            onHit: function (b, e) {
                if (!e || e.dead || e.hidden) return;
                var lvl = b.rookLevel185 || 1;
                var rawBase = b.rookBase185 || b.damage;
                if (lvl >= 3) {
                    e.burn = Math.max(e.burn || 0, 180);
                    /* Burst of Terraria-style fire sparks on every hit */
                    if (runtimeSettings.graphicsParticles !== 'off') {
                        var hitSparks = runtimeSettings.graphicsParticles === 'reduced' ? 4 : 8;
                        for (var hs = 0; hs < hitSparks; hs++) {
                            var ha = (hs * TAU) / hitSparks + rand(-0.25, 0.25);
                            var hspd = rand(1.8, 4.5);
                            pushEffect({
                                type: 'rookFireTrail19',
                                x: e.x,
                                y: e.y,
                                vx: Math.cos(ha) * hspd,
                                vy: Math.sin(ha) * hspd,
                                size: rand(3.8, 5.8),
                                age: 0,
                                duration: rand(14, 22),
                                life: 1
                            });
                        }
                    }
                    if (!b.rookFinal185) {
                        e.rookMarkedUntil185 = gameTimeMs + 2500;
                    } else if ((e.rookMarkedUntil185 || 0) > gameTimeMs) {
                        e.rookMarkedUntil185 = 0;
                        damageEnemy(e, rawBase * 0.35, {
                            sourceId: 'rookCarbine',
                            weaponEffect: true,
                            direct: false,
                            status: 'burn',
                            stun: 10,
                            silent: true
                        });
                        addRing(e.x, e.y, '#ff9838', 38, 2.5);
                    }
                }
                /* Lv 5 Brimstone Twin-Bore Cataclysm on 2nd Round Impact */
                if (lvl >= 5 && b.rookFinal185 && !b.rookCataclysmSpent19) {
                    b.rookCataclysmSpent19 = true;
                    sfx('brimstoneNova19');
                    addRing(e.x, e.y, '#ff591f', 95, 4.2);
                    addRing(e.x, e.y, '#fff2a6', 58, 2.8);
                    screenShake = Math.max(screenShake, 5.5);

                    /* 95px Hellfire Nova AoE */
                    var hits = 0;
                    for (var ni = 0; ni < enemies.length && hits < 8; ni++) {
                        var ne = enemies[ni];
                        if (!ne || ne.dead || ne.hidden) continue;
                        if (Math.hypot(ne.x - e.x, ne.y - e.y) <= 95 + ne.radius) {
                            hits++;
                            ne.burn = Math.max(ne.burn || 0, 210);
                            damageEnemy(ne, rawBase * 0.65, {
                                sourceId: 'rookCarbine',
                                weaponEffect: true,
                                direct: false,
                                status: 'burn',
                                knockback: 3.4,
                                angle: Math.atan2(ne.y - e.y, ne.x - e.x),
                                silent: hits > 1
                            });
                        }
                    }

                    /* Scatter 5 arcing Terraria-style Hellfire Cinder Sparks */
                    var baseA = Math.atan2(b.vy, b.vx);
                    for (var ci = 0; ci < 5; ci++) {
                        var ca = baseA + (ci - 2) * 0.52 + rand(-0.1, 0.1);
                        var cinder = new Bullet({
                            x: e.x + Math.cos(ca) * 10,
                            y: e.y + Math.sin(ca) * 10,
                            angle: ca,
                            speed: rand(9.5, 13.5),
                            damage: rawBase * 0.28,
                            friendly: true,
                            sourceId: 'rookCarbine',
                            weaponRef: b.weaponRef,
                            weaponEffect: true,
                            type: 'huojianFireJet19',
                            rendererId: 'huojianFireJet19',
                            color: '#ff852b',
                            radius: 4.5,
                            pierce: 1,
                            status: 'burn',
                            life: 16
                        });
                        cinder.hitIds[e.id] = true;
                        bullets.push(cinder);
                    }

                    /* Spawn Scorched Magma Crater */
                    var craters = hazards.filter(function (h) { return !h.dead && h.kind === 'rookBrimstoneCrater19'; });
                    if (craters.length >= 3) craters[0].dead = true;
                    spawnField(e.x, e.y, 68, 'rookBrimstoneCrater19', 96, {
                        baseDamage: rawBase,
                        totalLife: 96
                    });
                }
            }
        });

        runtime.defineProjectileRenderer('rookSlug185', {
            draw: function (b, g) {
                var lvl = b.rookLevel185 || 1;
                var isFire = lvl >= 3;
                var isCataclysm = lvl >= 5 && b.rookFinal185;
                var t = (b.age || 0) * 0.45;
                g.save();
                g.shadowBlur = 0;
                if (isFire) {
                    /* Pre-rendered radial fire glow stamp */
                    if (runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off' && runtime.legendaryArt184 && typeof runtime.legendaryArt184.drawGlowStamp === 'function' && bullets.length < 130) {
                        runtime.legendaryArt184.drawGlowStamp(g, -2, 0, isCataclysm ? 24 : 18, '#ff621f', isCataclysm ? 0.42 : 0.32, 'rookCarbine');
                    }
                    /* Terraria Fire Bow / Hellfire Arrow Style Blazing Projectile */
                    var tailLen = isCataclysm ? -28 : -21;
                    /* Outer roaring crimson-orange flame cowl */
                    g.fillStyle = isCataclysm ? '#ff3814' : '#ff5e1a';
                    g.beginPath();
                    g.moveTo(12, 0);
                    g.quadraticCurveTo(3, isCataclysm ? -7.5 : -5.5, -10, (isCataclysm ? -6.5 : -4.8) + Math.sin(t) * 1.8);
                    g.lineTo(tailLen, Math.cos(t) * 2.4);
                    g.lineTo(-10, (isCataclysm ? 6.5 : 4.8) - Math.sin(t) * 1.8);
                    g.quadraticCurveTo(3, isCataclysm ? 7.5 : 5.5, 12, 0);
                    g.closePath();
                    g.fill();

                    /* Mid golden-amber flame body */
                    g.fillStyle = '#ffbe42';
                    g.beginPath();
                    g.moveTo(10, 0);
                    g.quadraticCurveTo(2, -3.8, -8, -2.8 - Math.sin(t) * 1.2);
                    g.lineTo(tailLen * 0.68, 0);
                    g.lineTo(-8, 2.8 + Math.sin(t) * 1.2);
                    g.quadraticCurveTo(2, 3.8, 10, 0);
                    g.closePath();
                    g.fill();

                    /* White-hot diamond spearhead core */
                    poly(g, [[-4, 0], [3, -2.6], [11, 0], [3, 2.6]], '#fffbe6', '#ff8c2b', 1.1);
                } else {
                    /* High-velocity supersonic brass-jacketed rifle slug + ballistic slipstream */
                    g.strokeStyle = 'rgba(255, 226, 150, 0.55)';
                    g.lineWidth = 2.2;
                    g.beginPath();
                    g.moveTo(-18, 0);
                    g.lineTo(4, 0);
                    g.stroke();
                    poly(g, [[-8, -2.4], [5, -2.4], [10, 0], [5, 2.4], [-8, 2.4]], '#e8b968', '#241b12', 1.3);
                    g.fillStyle = '#fff9df';
                    g.fillRect(-4, -1.1, 8, 2.2);
                }
                g.restore();
            }
        });

        runtime.defineWeapon('rookCarbine', Object.assign({}, defs.rookCarbine, {
            handler: 'rookCarbine185',
            onReloadStart185: function (p, w) {
                if (!p) return;
                var lvl = (w && w.level) || 1;
                /* Eject twin spinning brass/hellfire casings in high choreography arcs */
                if (runtimeSettings.graphicsParticles !== 'off') {
                    var baseAng = p.angle || 0;
                    for (var c = 0; c < 2; c++) {
                        var side = baseAng + Math.PI * 0.68 + (c - 0.5) * 0.34;
                        pushEffect({
                            type: 'classicCasing',
                            x: p.x + Math.cos(baseAng) * 20,
                            y: p.y + Math.sin(baseAng) * 20,
                            vx: Math.cos(side) * (2.6 + c * 0.75),
                            vy: Math.sin(side) * (2.6 + c * 0.75),
                            height: 5.5,
                            lift: 2.35,
                            angle: baseAng,
                            spin: 0.38 * (c === 0 ? 1 : -1),
                            shell: lvl >= 3,
                            age: 0,
                            life: 1
                        });
                    }
                    /* Breech smoke / ember puff on break-open */
                    addParticles(
                        p.x + Math.cos(baseAng) * 22,
                        p.y + Math.sin(baseAng) * 22,
                        lvl >= 3 ? '#ff8b38' : '#e4edf5',
                        lvl >= 3 ? 6 : 4,
                        2.4
                    );
                }
                /* Lv 5 Hot-Breech Brimstone Steam Vent */
                if (lvl >= 5) {
                    addRing(p.x, p.y, '#ff7326', 65, 2.8);
                    for (var i = 0; i < enemies.length; i++) {
                        var e = enemies[i];
                        if (!e || e.dead || e.hidden) continue;
                        if (Math.hypot(e.x - p.x, e.y - p.y) <= 65 + e.radius) {
                            var pushA = Math.atan2(e.y - p.y, e.x - p.x);
                            e.kvx = (e.kvx || 0) + Math.cos(pushA) * 5.8;
                            e.kvy = (e.kvy || 0) + Math.sin(pushA) * 5.8;
                            e.burn = Math.max(e.burn || 0, 120);
                        }
                    }
                }
            }
        }));

        runtime.defineHeldWeaponRenderer('rookCarbine', {
            bounds: { minX: 1, minY: -13, maxX: 54, maxY: 22 },
            draw: function (w, g, s) {
                var lvl = (w && w.level) || 1;
                var isLv3 = lvl >= 3, isLv5 = lvl >= 5;
                var st = ammo185ToolState(s || {}, w);
                var reload = (st.reloadRemaining || 0) > 0;
                var u = clamp(st.reloadProgress || 0, 0, 1);

                /* Choreographed 3-stage break-action barrel angle */
                var breakCurve = 0;
                if (reload) {
                    if (u < 0.22) breakCurve = Math.sin((u / 0.22) * (Math.PI * 0.5));
                    else if (u < 0.70) breakCurve = 1;
                    else breakCurve = Math.max(0, Math.cos(((u - 0.70) / 0.30) * (Math.PI * 0.5)));
                }
                var hinge = breakCurve * 0.56;

                g.save();
                g.shadowBlur = 0;

                /* Checkered Walnut & Brass Express Buttstock */
                poly(g, [[2, -3.5], [16, -4.5], [19, 3.5], [12, 11], [2, 8.5]], isLv5 ? '#4a241b' : '#784e34', '#181310', 1.6);
                poly(g, [[2, -3.5], [4.5, -3.5], [4.5, 8.5], [2, 8.5]], isLv3 ? '#e0a94f' : '#4a5258', '#181310', 1.3);

                /* Engraved Receiver Block + Animated Top-Break Thumb Lever */
                poly(g, [[16, -5.8], [27, -5.8], [28, 3.2], [16, 4.2]], isLv5 ? '#362624' : (isLv3 ? '#d99b43' : '#586269'), '#181310', 1.6);
                var leverAng = reload && u < 0.72 ? -0.45 * breakCurve : 0;
                g.save();
                g.translate(20, -6);
                g.rotate(leverAng);
                poly(g, [[-3, -1.8], [4, -1.8], [4, 0.8], [-3, 0.8]], '#ffe08c', '#181310', 1.2);
                g.restore();

                /* Animated Twin Cartridges sliding into the open breech during Stage 2 (u = 0.24..0.68) */
                if (reload && u >= 0.20 && u <= 0.72) {
                    var feedT = clamp((u - 0.22) / 0.38, 0, 1);
                    var slideDist = (1 - feedT) * 14;
                    g.save();
                    g.translate(26, -1);
                    g.rotate(hinge);
                    for (var shellIdx = 0; shellIdx < 2; shellIdx++) {
                        var sy = -3.8 + shellIdx * 3.2;
                        poly(g, [[-6 - slideDist, sy - 1.2], [1 - slideDist, sy - 1.2], [1 - slideDist, sy + 1.2], [-6 - slideDist, sy + 1.2]], isLv3 ? '#ff6a24' : '#e6b85c', '#181310', 1.1);
                        g.fillStyle = isLv3 ? '#fff2a6' : '#c97a3b';
                        g.fillRect(-1 - slideDist, sy - 1, 2.5, 2);
                    }
                    g.restore();
                }

                /* Hinged Over-Under Twin Express Barrel Assembly */
                g.save();
                g.translate(26, 0);
                g.rotate(hinge);
                var bLen = isLv5 ? 25 : (isLv3 ? 23 : 21);
                poly(g, [[0, -5.8], [bLen, -5.2], [bLen, 2.4], [0, 2.8]], isLv5 ? '#2b2124' : '#465057', '#14171a', 1.6);
                /* Over-under barrel rib & glowing Hellfire heat vents */
                seg(g, 2, -3.2, bLen - 2, -3.2, isLv3 ? '#ff9d3b' : '#9aa6ad', 1.5);
                seg(g, 2, 0.2, bLen - 2, 0.2, isLv5 ? '#ff5924' : '#7b878f', 1.4);
                if (isLv3) {
                    for (var vi = 0; vi < 3; vi++) {
                        g.fillStyle = isLv5 ? '#ffcf5c' : '#ff7b29';
                        g.fillRect(5 + vi * 5, -2.1, 2.6, 1.6);
                    }
                }
                /* Wooden fore-end grip under barrels */
                poly(g, [[2, 2.2], [12, 2.2], [10, 5.8], [2, 5.5]], isLv5 ? '#5c281c' : '#855638', '#14171a', 1.4);
                /* Front blade sight & muzzle crown */
                poly(g, [[bLen - 2, -6.5], [bLen + 1, -6.5], [bLen + 1, 3.2], [bLen - 2, 3.2]], isLv3 ? '#e0a94f' : '#2d3438', '#14171a', 1.3);

                /* Muzzle flash on shot */
                if ((st.muzzleMs || 0) > 0) {
                    g.fillStyle = isLv3 ? '#ff7424' : '#ffe396';
                    g.beginPath();
                    g.moveTo(bLen + 1, -4);
                    g.lineTo(bLen + 13, -8);
                    g.lineTo(bLen + 9, -1);
                    g.lineTo(bLen + 15, 4);
                    g.lineTo(bLen + 1, 2);
                    g.closePath();
                    g.fill();
                }
                g.restore();

                /* Breech-lock spark glint when snapping shut at u = 0.72..0.90 */
                if (reload && u > 0.71 && u < 0.90) {
                    var lockGlow = Math.sin(((u - 0.71) / 0.19) * Math.PI);
                    g.fillStyle = isLv3 ? '#ffae42' : '#fff7cf';
                    g.globalAlpha = lockGlow;
                    g.beginPath();
                    g.arc(26, -3, 3.6 * lockGlow, 0, TAU);
                    g.fill();
                }
                g.restore();
            }
        });

        runtime.defineWeaponGrip('rookCarbine', {
            radius: 3.6,
            hands: function (s, w) {
                var st = ammo185ToolState(s || {}, w);
                var reload = (st.reloadRemaining || 0) > 0;
                var u = clamp(st.reloadProgress || 0, 0, 1);
                if (reload) {
                    /* Support hand reaches down to belt pouch (0..0.24), feeds twin shells into open breech (0.24..0.68), then snaps barrel up (0.68..1.0) */
                    var hx = 28, hy = 4;
                    if (u < 0.24) {
                        var t1 = u / 0.24;
                        hx = 28 - 14 * t1;
                        hy = 4 + 13 * t1;
                    } else if (u < 0.68) {
                        var t2 = (u - 0.24) / 0.44;
                        var bump = Math.sin(t2 * Math.PI * 2) * 2.5;
                        hx = 14 + 10 * Math.sin(t2 * (Math.PI * 0.5)) + bump;
                        hy = 17 - 15 * Math.sin(t2 * (Math.PI * 0.5));
                    } else {
                        var t3 = (u - 0.68) / 0.32;
                        hx = 24 + 4 * t3;
                        hy = 2 + 2 * t3;
                    }
                    return [{ x: 12, y: 6, layer: 'front' }, { x: hx, y: hy, layer: 'front' }];
                }
                return [{ x: 12, y: 6, layer: 'front' }, { x: 29, y: 4, layer: 'back' }];
            }
        });

        runtime.defineHandPose('rookCarbine', {
            duration: 11,
            apply: function (g, w, s) {
                var st = ammo185ToolState(s || {}, w);
                var rec = st.recoil || (s && s.active ? s.impact : 0);
                /* Intense firing kickback + muzzle climb */
                g.translate(-rec * 6.2, -rec * 1.1);
                g.rotate(-rec * 0.085);

                /* Choreographed break-action reload motion */
                if ((st.reloadRemaining || 0) > 0) {
                    var u = clamp(st.reloadProgress || 0, 0, 1);
                    var snap = function (v) {
                        v = clamp(v, 0, 1);
                        return 1 - Math.pow(1 - v, 3.2) + Math.sin(v * Math.PI) * 0.16 * (1 - v);
                    };
                    var openBreak = u < 0.22 ? snap(u / 0.22) : u < 0.70 ? 1 : 1 - snap((u - 0.70) / 0.30);
                    var seatBump = (u > 0.32 && u < 0.66) ? Math.sin(((u - 0.32) / 0.34) * Math.PI * 2) * 3.2 : 0;
                    var whipLock = u > 0.70 ? -Math.sin(snap((u - 0.70) / 0.26) * Math.PI) * 4.5 : 0;
                    var wristFlip = u > 0.72 ? -Math.sin(((u - 0.72) / 0.28) * Math.PI) * 0.22 : 0;
                    g.translate(-seatBump * 0.8, whipLock);
                    g.rotate(openBreak * 0.28 + wristFlip);
                }
            }
        });
    });
}());


/* Echo Maul (Iron Thunder Hammer) Lv 3 & Lv 5 Evolution */
var ECHO_MAUL_EVOLUTION = {
    brief: {
        en: 'Heavy iron-and-storm maul. Overhead slams leave a delayed circular shockwave; Lv 3 electrifies swings and Lv 5 calls down sky thunderbolts with intense screen shake.',
        th: 'ค้อนเหล็กสายฟ้าหนัก ทุบเหนือหัวปล่อยคลื่นกระแทกรอบตัว ระดับ 3 ช็อตศัตรู ระดับ 5 ผ่าสายฟ้าจากฟากฟ้าพร้อมแรงสั่นสะเทือนรุนแรง'
    },
    accent: '#8ce8ff',
    role: { en: 'THUNDER HAMMER · SKYBREAKER TEMPEST', th: 'ค้อนอัสนี · พายุสายฟ้าฟาดจากฟากฟ้า' },
    stages: [
        {
            level: 3,
            name: 'Thunderhead Resonance',
            text: {
                en: 'Overhead impacts and delayed echo swings release a crackling storm ring, applying Shock and increasing echo swing damage to 68% across a wider radius.',
                th: 'การทุบและคลื่นสะท้อนปล่อยวงแหวนสายฟ้า ช็อตศัตรูและเพิ่มความเสียหายคลื่นสะท้อนเป็น 68% ในรัศมีที่กว้างขึ้น'
            },
            config: { echoRatio: 0.68, radiusBonus: 28 }
        },
        {
            level: 5,
            name: 'Skybreaker Tempest',
            text: {
                en: 'Keeps Thunderhead Resonance. Every attack calls down massive thunderbolts from the sky onto up to 3 nearby enemies for +48% lightning damage, stunning targets with intense screen shake.',
                th: 'คงความสามารถคลื่นสายฟ้า ทุกการโจมตีจะเรียกสายฟ้าฟาดจากฟากฟ้าใส่ศัตรูใกล้เคียงสูงสุด 3 ตัว สร้างความเสียหายสายฟ้า +48% พร้อมทำให้มึนงงและสั่นสะเทือนหน้าจออย่างรุนแรง'
            },
            config: { skyTargets: 3, skyRatio: 0.48, stunFrames: 16 }
        }
    ]
};
if (GAME_DATA.weapons.echoMaul) {
    GAME_DATA.weapons.echoMaul.evolutions = ECHO_MAUL_EVOLUTION;
}
DKBoot.add(152, 'echo-maul-thunder-19', function () {
    if (WEAPON_DEFS.echoMaul) {
        WEAPON_DEFS.echoMaul.evolutions = ECHO_MAUL_EVOLUTION;
    }
});

/* === src/content/weapons/heritage-evolutions.js === */
/* Heritage weapon evolutions (Duelist, Thunder, Phoenix) */

/* --- src/content/weapons/duelist-evolution.js --- */
/* Duelist's Promise: bonuses use uncritical attack damage and bounded magazine state. */
'use strict';
var DUELIST_EVOLUTION = {
 accent:'#f0cd83',role:{en:'PRECISION & MAGAZINE FINISHER',th:'ยิงแม่นยำและปิดฉากด้วยนัดสุดท้าย'},
 brief:{en:'Eight-round pistol. Repeated hits prepare a precise finisher; R reloads.',th:'ปืนพก 8 นัด ยิงเป้าหมายเดิมเพื่อเตรียมนัดปิดฉาก กด R เพื่อบรรจุ'},
 stages:[
  {level:3,name:'Focus Fire',text:{en:'Hit the same enemy {hits} times within {markSeconds}s to focus it. Your next hit consumes the mark, adds {bonusPercent}% attack damage and pierces one additional enemy. Changing targets resets focus. Echoes do not build focus.',th:'ยิงศัตรูตัวเดิม {hits} ครั้งภายใน {markSeconds} วินาที นัดถัดไปใช้เครื่องหมาย เพิ่มความเสียหาย {bonusPercent}% และเจาะเพิ่ม 1 ตัว เปลี่ยนเป้าหมายจะเริ่มสะสมใหม่ กระสุนสะท้อนไม่สะสมพลัง'},config:{hits:3,markSeconds:4,bonusRatio:.55},display:{bonusPercent:'bonusRatio'}},
  {level:5,name:'Last Word',text:{en:'Keeps Focus Fire. The last round adds {lastPercent}% attack damage, plus {executePercent}% against enemies below {thresholdPercent}% health, and pierces one enemy. Killing a fully focused enemy with it shortens that magazine’s reload to {reloadSeconds}s. Bonus damage cannot critically strike.',th:'คง Focus Fire นัดสุดท้ายเพิ่มความเสียหาย {lastPercent}% และเพิ่มอีก {executePercent}% เมื่อศัตรูมีพลังชีวิตต่ำกว่า {thresholdPercent}% พร้อมเจาะเพิ่ม 1 ตัว หากสังหารเป้าหมายที่เล็งครบจะบรรจุแมกกาซีนนี้ใน {reloadSeconds} วินาที ความเสียหายเสริมไม่ติดคริติคอล'},config:{lastRatio:.45,executeRatio:.25,thresholdRatio:.35,reloadSeconds:.6},display:{lastPercent:'lastRatio',executePercent:'executeRatio',thresholdPercent:'thresholdRatio'}}
 ]
};
GAME_DATA.weapons.rustPistol.evolutions=DUELIST_EVOLUTION;
GAME_DATA.weapons.rustPistol.desc='Eight-round pistol with a 0.8-second magazine reload. Focus Fire unlocks at Lv 3; Last Word unlocks at Lv 5.';
GAME_DATA.weapons.rustPistol.description.rules[0]={en:GAME_DATA.weapons.rustPistol.desc,th:'ปืนพก 8 นัด บรรจุแมกกาซีนใน 0.8 วินาที ปลดล็อก Focus Fire ที่ระดับ 3 และ Last Word ที่ระดับ 5'};
if(GAME_DATA.i18n.en.content.weapons.rustPistol){
 GAME_DATA.i18n.en.content.weapons.rustPistol.desc=GAME_DATA.weapons.rustPistol.desc;
 GAME_DATA.i18n.th.content.weapons.rustPistol.desc=GAME_DATA.weapons.rustPistol.description.rules[0].th;
}

function registerDuelistEvolution(){
 if(runtime.duelistEvolution)return runtime.duelistEvolution;
 var contexts=new WeakMap(),marks=new WeakMap(),original=Object.assign({},runtime.weapons.handler(WEAPON_DEFS.rustPistol)),originalRenderer=runtime.weapons.heldRenderer(WEAPON_DEFS.rustPistol);
 function stage(w,index){return w&&w.level>=DUELIST_EVOLUTION.stages[index].level?DUELIST_EVOLUTION.stages[index].config:null;}
 function data(s){if(!s.duelist)s.duelist={target:null,hits:0,until:0,quickSerial:-1};return s.duelist;}
 function markCount(s,e){var d=data(s);return d.target===e&&gameTimeMs<=d.until?d.hits:0;}
 function effect(kind,x,y,angle,count){if(!isPartyVisible(x,y,100))return;pushEffect({type:'duelistFlourish',kind:kind,x:x,y:y,angle:angle||0,count:count||0,age:0,life:1});}
 function setFocus(s,e,count){
  var d=data(s);if(d.target&&d.target!==e&&marks.get(d.target)&&marks.get(d.target).state===s)marks.delete(d.target);
  d.target=e;d.hits=count;d.until=gameTimeMs+4000;
  if(count)marks.set(e,{state:s,until:d.until,count:count});else marks.delete(e);
 }
 runtime.defineWeaponHandler(WEAPON_DEFS.rustPistol.handler,{
  attack:function(p,w,c){
   c=c||{};var old=contexts.get(w),s=classicContextState(p,w,c);
   contexts.set(w,{state:s,owner:p,echo:!!c.echo,last:s.ammo===1,reloadSerial:s.reloads,power:c.power||1});
   try{return original.attack(p,w,c);}finally{if(old)contexts.set(w,old);else contexts.delete(w);}
  },
  configureProjectile:function(p,w,o,c){
   if(original.configureProjectile)original.configureProjectile(p,w,o,c);
   var context=contexts.get(w);if(!stage(w,0)||!context||context.echo)return;
   o.weaponRef=w;o.duelist={state:context.state,weapon:w,owner:p,last:!!(context.last&&stage(w,1)),reloadSerial:context.reloadSerial,base:w.damage*weaponLevelScale(w)*p.damageMultiplier()*context.power,first:true,qualifyingKill:false};
   o.rendererId='duelistRound';if(o.duelist.last)o.pierce=Math.max(o.pierce||0,1);
  }
 });
 runtime.defineWeapon('rustPistol',{
  heldRenderer:'duelistPistol',grip:'duelistPistol',
  beforeDamage:function(e,amount,opts){
   var b=opts.projectile,d=b&&b.duelist;if(!d||!d.first||b.weaponEffect||!opts.direct||!stage(d.weapon,0))return amount;
   d.first=false;var cfg=stage(d.weapon,0),count=markCount(d.state,e),focused=count>=cfg.hits,bonus=0;d.qualifyingKill=!!(d.last&&focused);d.focusEnemy=e;
   if(focused){bonus+=cfg.bonusRatio;setFocus(d.state,e,0);b.pierce=Math.max(b.pierce||0,1);effect('focus',e.x,e.y,Math.atan2(b.vy,b.vx),3);}else setFocus(d.state,e,count+1);
   if(d.last){var last=stage(d.weapon,1);bonus+=last.lastRatio;if(e.hp/e.maxHp<=last.thresholdRatio)bonus+=last.executeRatio;effect('last',e.x,e.y,Math.atan2(b.vy,b.vx),0);screenShake=Math.max(screenShake,1.5);}
   return amount+d.base*bonus;
  },
  onProjectileHit:function(b,e){if(b.duelist&&!b.weaponEffect&&!b.duelist.last&&markCount(b.duelist.state,e)===3)effect('ready',e.x,e.y,0,3);},
  onEnemyKilled:function(p,w,e,opts){
   var b=opts&&opts.projectile,d=b&&b.duelist;if(!d||!d.qualifyingKill||d.weapon!==w||d.focusEnemy!==e)return;
   var s=d.state,own=data(s),expected=d.reloadSerial+1;if(s.reloads!==expected||s.reloadRemaining<=0||own.quickSerial===s.reloads)return;
   own.quickSerial=s.reloads;var total=stage(w,1).reloadSeconds*1000,progress=s.reloadProgress||0;
   s.reloadTotal=total;s.reloadRemaining=Math.min(s.reloadRemaining,total*(1-progress));effect('reload',s.lastX,s.lastY,s.lastAngle,0);if(p===player)updateWeaponHUD();
  }
 });
 runtime.defineWeapon('rustPistol',{onClassicAdvance:function(p,s){
  if(!stage(s.weapon,0)||s.reloadRemaining<=0)return;
  var d=data(s);if(d.animationSerial!==s.reloads){d.animationSerial=s.reloads;d.animationStage=0;}
  var k=s.reloadProgress<.28?1:s.reloadProgress<.76?2:3;
  if(k!==d.animationStage){d.animationStage=k;if(runtimeSettings.graphicsParticles!=='off')effect(k===2?'magazine':'rack',s.lastX+Math.cos(s.lastAngle)*17,s.lastY+Math.sin(s.lastAngle)*17,s.lastAngle,k);}
 }});
 runtime.onEnemyDraw('duelistMarks',function(enemy){
  var m=marks.get(enemy);if(!m||enemy.dead||enemy.hidden||gameTimeMs>m.until)return;
  var x=enemy.x,y=enemy.y-enemy.radius-12,r=m.count>=3?9:7;
  ctx.save();ctx.shadowBlur=0;ctx.lineWidth=1.5;ctx.strokeStyle='#f3cf83';ctx.fillStyle='#fff2c6';ctx.globalAlpha=.85;
  if(m.count>=3){ctx.beginPath();ctx.moveTo(x-r,y-3);ctx.lineTo(x-r,y-r);ctx.lineTo(x-3,y-r);ctx.moveTo(x+3,y-r);ctx.lineTo(x+r,y-r);ctx.lineTo(x+r,y-3);ctx.moveTo(x-r,y+3);ctx.lineTo(x-r,y+r);ctx.lineTo(x-3,y+r);ctx.moveTo(x+3,y+r);ctx.lineTo(x+r,y+r);ctx.lineTo(x+r,y+3);ctx.stroke();ctx.fillRect(x-1,y-1,2,2);}
  else for(var i=0;i<3;i++){ctx.fillStyle=i<m.count?'#f5d28a':'#534b40';ctx.fillRect(x-9+i*7,y-2,4,4);}
  ctx.restore();
 });
 function line(g,x,y,x2,y2,c,width){g.strokeStyle=c;g.lineWidth=width||1;g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke();}
 function shape(g,points,fill,stroke){g.fillStyle=fill;g.strokeStyle=stroke||'#191b1d';g.lineWidth=2;g.beginPath();points.forEach(function(p,i){if(i)g.lineTo(p[0],p[1]);else g.moveTo(p[0],p[1]);});g.closePath();g.fill();g.stroke();}
 function reloadMotion(s){var u=clamp(s.reloadProgress||0,0,1),travel=u<.28?u/.28:u<.5?1:u<.76?1-(u-.5)/.26:0;return{x:-5*travel,y:18*travel,angle:-.35*travel,visible:u<.8};}
 runtime.defineWeaponGrip('duelistPistol',{radius:3.6,hands:function(s,w){
  if((w.level||1)<3)return[{x:13,y:8,layer:'front'},{layer:'front',position:function(){return classicHand(s,w,false);}}];
  var f=s.classic||{},m=reloadMotion(f),u=f.reloadProgress||0;
  return[{x:15,y:10,layer:'front'},f.reloadRemaining>0?{x:u>.8?17:15+m.x,y:u>.8?-6:19+m.y,angle:m.angle,layer:'front'}:{hidden:true}];
 }});
 runtime.defineHeldWeaponRenderer('duelistPistol',{bounds:{minX:3,minY:-9,maxX:51,maxY:23},draw:function(w,g,s){
  if((w.level||1)<3){if(originalRenderer)originalRenderer.draw(w,g,s);return;}
  var f=s.classic||{},final=w.level>=5,reload=f.reloadRemaining>0,u=f.reloadProgress||0,
      rack=reload&&u>.8?Math.sin((u-.8)/.2*Math.PI)*4:0,front=final?44:39;
  g.save();g.lineJoin='round';g.shadowBlur=0;
  // The original pistol's three readable masses: steel slide, dark frame, wood grip.
  shape(g,[[11,3],[22,4],[20,21],[12,21],[10,17]],'#855737');
  g.fillStyle='#65422e';g.fillRect(13,7,3,11);
  shape(g,[[6,-3],[31,-3],[32,4],[22,5],[19,8],[11,6],[6,3]],'#444c51');
  shape(g,[[5-rack,-7],[front-5-rack,-7],[front-rack,-4],[front-rack,0],[5-rack,0]],'#838d94');
  line(g,8-rack,-5,front-9-rack,-5,'#c7d1d5',1.5);
  g.fillStyle='#24292c';g.fillRect(8-rack,-3,2,2);g.fillRect(12-rack,-3,2,2);
  shape(g,[[front-5,-4],[final?49:42,-4],[final?49:42,3],[front-5,3]],'#505b62');
  if(final){g.fillStyle='#22292e';g.fillRect(41,-3,2,5);g.fillRect(45,-3,2,5);}
  g.fillStyle='#171c20';g.fillRect(final?48:40,-2,3,3);
  g.strokeStyle='#1d2225';g.lineWidth=2;g.beginPath();g.moveTo(20,5);g.lineTo(27,5);g.lineTo(26,10);g.lineTo(20,10);g.stroke();
  var focusData=data(f),visibleFocus=gameTimeMs<=focusData.until?focusData.hits:0;
  for(var i=0;i<3;i++){g.fillStyle=visibleFocus>i?'#ffe7a4':'#414b51';g.fillRect(20+i*4,-3,2,1.5);}
  g.fillStyle='#283034';g.fillRect(7,-9,3,2);g.fillRect(front-7,-9,2,2);
  if(reload){var m=reloadMotion(f);if(m.visible){g.save();g.translate(15+m.x,20+m.y);g.rotate(m.angle);shape(g,[[-3,-4],[3,-4],[3,6],[-3,6]],'#39454c');line(g,-1,-2,-1,4,'#849098',1);g.fillStyle='#c9ab69';g.fillRect(-2,-6,4,2);g.restore();}}
  if(f.muzzleMs>0){g.fillStyle='#ffe4a0';g.beginPath();g.moveTo(final?52:44,-2);g.lineTo(final?60:52,-4);g.lineTo(final?57:49,0);g.lineTo(final?61:53,3);g.lineTo(final?52:44,2);g.closePath();g.fill();}
  g.restore();
 }});
 runtime.defineProjectileRenderer('duelistRound',{draw:function(b,g){var last=b.duelist&&b.duelist.last;g.shadowBlur=0;line(g,last?-17:-9,0,5,0,last?'#edc67d':'#ffd36c',last?2.8:1.6);g.fillStyle='#fff7d8';g.fillRect(2,-1,4,2);if(last){line(g,-8,-3,-2,-1,'#fff1c4',1);line(g,-8,3,-2,1,'#d1a65a',1);}}});
 runtime.defineEffectModel('duelistFlourish',{
  update:function(e,step){e.age+=step;e.life=Math.max(0,1-e.age/(e.kind==='reload'?24:16));},
  draw:function(e,g){
   var t=1-e.life,full=runtimeSettings.graphicsParticles!=='off',power=e.kind==='last'?23:e.kind==='focus'?18:11,count=full?4:2;
   g.save();g.translate(e.x,e.y);g.rotate(e.angle||0);g.globalAlpha*=e.life;g.lineWidth=e.kind==='last'?2:1.5;
   // Short metal sparks read at game scale without an ornamental orbit around each hit.
   for(var i=0;i<count;i++){var a=(i/count)*TAU+.45,x=Math.cos(a),y=Math.sin(a);g.strokeStyle=i%2?'#ffd585':'#fff2cd';g.beginPath();g.moveTo(x*(3+t*power*.45),y*(3+t*power*.45));g.lineTo(x*(6+t*power),y*(6+t*power));g.stroke();}
   g.restore();
  }
 });
 var api={data:DUELIST_EVOLUTION,focus:function(s,e){return markCount(s,e);}};
 runtime.duelistEvolution=api;return api;
}

/* --- src/content/weapons/thunder-evolution.js --- */
/* Storm Capacitor: bounded thunder stored by connected cleaver swings. */
'use strict';
var THUNDER_EVOLUTION = {
    brief:{en:'A broad cleave intercepts hostile shots. Connected swings store thunder.',th:'ฟันกว้างสกัดกระสุนศัตรู การฟันโดนเป้าหมายสะสมสายฟ้า'},
    accent:'#99ddff',role:{en:'STORE THE STORM · CHOOSE YOUR IMPACT',th:'สะสมพายุ · เลือกจุดฟาด'},
    stages:[{
        level:3,name:'Storm Capacitor',
        text:{en:'Connect {charges} swings to charge the blade. Cutting hostile shots adds at most one extra charge per swing. Your next connected swing releases a small thunder burst for {damagePercent}% attack damage, hitting up to {targets} enemies with a {stunSeconds}s stagger. Charged swings cannot recharge themselves.',th:'ฟันโดนศัตรู {charges} ครั้งเพื่อชาร์จดาบ สกัดกระสุนเพิ่มประจุได้อีกหนึ่งครั้งต่อการฟัน เมื่อฟันโดนครั้งถัดไปจะระเบิดสายฟ้าขนาดเล็ก สร้างความเสียหาย {damagePercent}% ของพลังโจมตี โดนศัตรูสูงสุด {targets} ตัวและทำให้ชะงัก {stunSeconds} วินาที การฟันปล่อยประจุไม่สะสมประจุเพิ่ม'},
        config:{charges:3,damageRatio:.8,radius:58,targets:3,stunFrames:7},
        display:{damagePercent:'damageRatio',stunSeconds:{path:'stunFrames',format:'framesToSeconds'}}
    },{
        level:5,name:'Grounded Verdict',
        text:{en:'Keeps Storm Capacitor. A thunder burst draws a branching conductor toward up to {targets} nearby enemies ahead. After {delaySeconds}s, each receives one {damagePercent}% attack-damage aftershock. The conductor reaches {range} units; aftershocks cannot charge the blade or chain.',th:'คง Storm Capacitor เมื่อระเบิดสายฟ้าจะลากแนวนำไฟไปยังศัตรูใกล้เคียงด้านหน้าสูงสุด {targets} ตัว หลัง {delaySeconds} วินาที แต่ละตัวรับแรงสะท้อน {damagePercent}% ของพลังโจมตี ระยะ {range} หน่วย แรงสะท้อนไม่สะสมประจุและไม่ต่อสายฟ้า'},
        config:{targets:2,damageRatio:.35,delayFrames:18,range:150,halfAngle:1.15,stunFrames:5},
        display:{damagePercent:'damageRatio',delaySeconds:{path:'delayFrames',format:'framesToSeconds'}}
    }]
};
GAME_DATA.weapons.ironCleaver.evolutions=THUNDER_EVOLUTION;

function registerThunderEvolution(){
    if(runtime.thunderEvolution)return runtime.thunderEvolution;
    var localStates=new WeakMap(),activeSlash=null,lastHaptic=-Infinity,inThunderSelfTest=false;
    var nativeRenderer=runtime.weapons.heldRenderer(WEAPON_DEFS.ironCleaver);
    function spawnSkyThunder19(p,w,baseDmg,originX,originY,facing,maxTargets,dmgRatio,shakeAmt){
        if(inThunderSelfTest)return;
        var targets=candidates(originX,originY,245,maxTargets||3,null,facing,1.45);
        if(!targets.length){
            var sx=clamp(originX+Math.cos(facing)*86,-ARENA_LIMIT+24,ARENA_LIMIT-24),
                sy=clamp(originY+Math.sin(facing)*86,-ARENA_LIMIT+24,ARENA_LIMIT-24);
            pushEffect({type:'skyThunderBolt19',x:sx,y:sy,color:'#74d8ff',radius:72,height:520,duration:24,age:0,life:1,seed:w.shots*1.7});
            addRing(sx,sy,'#9be8ff',68,3.5);
            addParticles(sx,sy,'#dff8ff',8,3.8);
        } else {
            targets.forEach(function(t,idx){
                damageEnemy(t,baseDmg*(dmgRatio||0.42),{sourceId:w.id,weaponEffect:true,direct:false,crit:false,status:'shock',stun:10,knockback:2.2,angle:facing});
                pushEffect({type:'skyThunderBolt19',x:t.x,y:t.y,color:idx===0?'#88e5ff':'#62c6ff',radius:78,height:540,duration:26,age:0,life:1,seed:(t.id||idx)*2.3+w.shots});
                addRing(t.x,t.y,'#b8f2ff',64,3.5);
                addParticles(t.x,t.y,'#e6fbff',7,3.6);
            });
        }
        if(!reduced())screenShake=Math.max(screenShake,shakeAmt||12.5);
        haptic();
        sfx('thunderSky19');
    }
    function state(w){
        var s=runtime.forgeRework?runtime.forgeRework.state(w):localStates.get(w);
        if(!s){s={ready:false};localStates.set(w,s);}
        if(s.thunderCharges==null)s.thunderCharges=0;
        return s;
    }
    function stage(w,index){return w&&w.evolutions&&w.level>=w.evolutions.stages[index].level?w.evolutions.stages[index].config:null;}
    function base(p,w){return w.damage*weaponLevelScale(w)*p.damageMultiplier();}
    function reduced(){return typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;}
    function effect(kind,x,y,angle,radius,extra){
        pushEffect(Object.assign({type:'thunderForgeImpact',kind:kind,x:x,y:y,angle:angle||0,radius:radius||35,age:0,duration:kind==='burst'?25:kind==='ready'?28:15,life:1},extra||{}));
    }
    function haptic(){
        if(reduced()||!(runtimeSettings.screenShake>0)||gameTimeMs-lastHaptic<260)return;
        lastHaptic=gameTimeMs;
        if(typeof navigator!=='undefined'&&typeof navigator.vibrate==='function'&&(!navigator.userActivation||navigator.userActivation.hasBeenActive))try{navigator.vibrate(18);}catch(err){}
    }
    function gain(s,cut){
        var w=s.weapon,cfg=stage(w,0),st=state(w);
        if(!cfg||s.weaponEffect||s.thunderDischarged||s.thunderReadyAtStart||st.ready)return;
        var key=cut?'thunderCutGranted':'thunderHitGranted';if(s[key])return;s[key]=true;
        st.thunderCharges=Math.min(cfg.charges,st.thunderCharges+1);
        if(st.thunderCharges>=cfg.charges){st.ready=true;effect('ready',s.x,s.y,s.angle,41);if(player&&player.weapon===w)updateWeaponHUD();sfx('thunderForgeReady');}
        else effect('charge',s.x+Math.cos(s.angle)*39,s.y+Math.sin(s.angle)*39,s.angle,15,{charge:st.thunderCharges});
    }
    function candidates(x,y,radius,max,preferred,angle,halfAngle){
        return enemies.filter(function(e){
            if(e.dead||e.hidden)return false;
            var distance=Math.hypot(e.x-x,e.y-y);if(distance>radius+e.radius)return false;
            return halfAngle==null||distance<e.radius+25||Math.abs(angleDiff(Math.atan2(e.y-y,e.x-x),angle))<=halfAngle;
        }).sort(function(a,b){if(a===preferred)return-1;if(b===preferred)return 1;return Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y);}).slice(0,max);
    }
    function discharge(s,first){
        var w=s.weapon,cfg=stage(w,0),final=stage(w,1),st=state(w),x=first.x,y=first.y;
        if(!cfg||!st.ready||s.thunderDischarged||s.weaponEffect)return;
        st.ready=false;st.thunderCharges=0;s.thunderDischarged=true;
        var damage=s.thunderBaseDamage*cfg.damageRatio;
        candidates(x,y,cfg.radius,cfg.targets,first).forEach(function(e){
            damageEnemy(e,damage,{sourceId:w.id,weaponEffect:true,direct:false,crit:false,stun:cfg.stunFrames,knockback:1.8,angle:s.angle});
        });
        effect('burst',x,y,s.angle,cfg.radius,{final:!!final});
        if(!reduced())screenShake=Math.max(screenShake,final?(inThunderSelfTest?3.6:15.5):4.2);
        if(!s.thunderFloating)haptic();sfx('thunderForgeBurst');
        if(final){
            if(!inThunderSelfTest){
                pushEffect({type:'skyThunderBolt19',x:x,y:y,color:'#8ce8ff',radius:92,height:560,duration:28,age:0,life:1,seed:w.shots*3.1});
                sfx('thunderSky19');
            }
            var targets=candidates(x,y,final.range,final.targets,first,s.angle,final.halfAngle);
            if(targets.length)spawnField(x,y,final.range,'thunderForgeConductor',final.delayFrames,{weapon:w,damage:s.thunderBaseDamage*final.damageRatio,angle:s.angle,delay:final.delayFrames,targets:targets,halfAngle:final.halfAngle});
        }
        if(player&&player.weapon===w)updateWeaponHUD();
    }
    function contact(s,e){
        if(!s||s.weaponEffect||!stage(s.weapon,0))return;
        if(s.thunderReadyAtStart&&state(s.weapon).ready)discharge(s,e);
        else gain(s,false);
        if(!s.thunderHitFlash){s.thunderHitFlash=true;effect('hit',e.x,e.y,s.angle,22);}
    }
    var nativeMelee=runtime.weapons.handler(WEAPON_DEFS.ironCleaver);
    runtime.defineWeaponHandler('thunderForgeCleaver',Object.assign({},nativeMelee,{attack:function(p,w,c){
        var previous=w.thunderContext,bDmg=base(p,w);w.thunderContext={echo:!!(c&&c.echo),floating:!!(c&&c.floating),baseDamage:bDmg};
        try{
            var res=nativeMelee.attack(p,w,c||{});
            if(!inThunderSelfTest&&w.level>=5&&!(c&&c.echo)){
                var ang=c&&c.angle!=null?c.angle:p.angle;
                spawnSkyThunder19(p,w,bDmg,p.x,p.y,ang,3,0.42,12.5);
            }
            return res;
        }finally{w.thunderContext=previous;}
    }}));
    runtime.defineWeapon('ironCleaver',{
        handler:'thunderForgeCleaver',heldRenderer:'thunderForgeCleaver',pose:'thunderForgeCleaver',evolutions:THUNDER_EVOLUTION,
        onSlashCreated:function(s){
            var w=s.weapon,c=w&&w.thunderContext;
            if(!w||!stage(w,0))return;
            s.weaponEffect=!!s.weaponEffect||!!(c&&c.echo);s.thunderFloating=!!(c&&c.floating);
            s.thunderReadyAtStart=!s.weaponEffect&&state(w).ready;
            s.thunderBaseDamage=c?c.baseDamage:base(player,w);
        },
        onProjectileDeflected:function(s){if(s.weapon&&stage(s.weapon,0))gain(s,true);}
    });
    runtime.defineSlashMechanic('ironCleaver',{
        update:function(slash,step,baseUpdate){
            if(!slash.weapon||!stage(slash.weapon,0))return baseUpdate.call(slash,step);
            var previous=activeSlash;activeSlash=slash;
            try{return baseUpdate.call(slash,step);}finally{activeSlash=previous;}
        }
    });
    runtime.onEnemyDamaged('thunderEvolutionCleaver19',function(e,appliedAmount,beforeHp,opts){
        var s=activeSlash,observe=s&&opts&&opts.sourceId==='ironCleaver'&&opts.direct&&!opts.projectile&&!opts.weaponEffect&&!s.weaponEffect;
        if(observe&&e&&beforeHp>e.hp)contact(s,e);
    });
    runtime.defineFieldModel('thunderForgeConductor',{
        update:function(f){},
        onExpire:function(f){
            var cfg=stage(f.weapon,1);if(!cfg)return;
            var hits=0;
            f.targets.forEach(function(e){
                if(!e||e.dead||e.hidden||Math.hypot(e.x-f.x,e.y-f.y)>cfg.range+e.radius)return;
                var a=Math.atan2(e.y-f.y,e.x-f.x),d=Math.hypot(e.x-f.x,e.y-f.y);
                if(d>e.radius+25&&Math.abs(angleDiff(a,f.angle))>cfg.halfAngle)return;
                damageEnemy(e,f.damage,{sourceId:f.weapon.id,weaponEffect:true,direct:false,crit:false,stun:cfg.stunFrames});
                effect('fork',f.x,f.y,a,d,{endX:e.x,endY:e.y});effect('hit',e.x,e.y,a,28);hits++;
            });
            if(hits)sfx('thunderForgeFork');
        },
        draw:function(f,g){
            var q=clamp(f.timer/f.delay,0,1),dense=runtimeSettings.graphicsParticles!=='off';
            g.save();g.lineCap='round';g.globalAlpha*=.25+.55*q;
            f.targets.forEach(function(e){if(!e||e.dead)return;var d=Math.hypot(e.x-f.x,e.y-f.y);if(d>f.radius+e.radius)return;
                bolt(g,f.x,f.y,e.x,e.y,4,visualTick*.08, '#7cceef',1.4);
                g.strokeStyle='#d4eef7';g.lineWidth=1;g.beginPath();g.ellipse(e.x,e.y,e.radius+6,Math.max(4,e.radius*.3+3),0,0,TAU);g.stroke();
                if(dense){g.strokeStyle='#77c8ed';g.beginPath();g.arc(e.x,e.y,e.radius+9,-Math.PI/2,-Math.PI/2+q*TAU);g.stroke();}
            });g.restore();
        }
    });
    Object.assign(REFORGED_SFX,{
        thunderForgeReady:[[620,.08,'sine',.012,960],[320,.12,'triangle',.008,640]],
        thunderForgeBurst:[[115,.17,'triangle',.022,38],[960,.065,'sawtooth',.008,95]],
        thunderForgeFork:[[420,.1,'triangle',.012,120],[1150,.045,'sine',.006,220]]
    });
    function line(g,x,y,xx,yy,c,width){g.strokeStyle=c;g.lineWidth=width;g.beginPath();g.moveTo(x,y);g.lineTo(xx,yy);g.stroke();}
    function bolt(g,x,y,xx,yy,amplitude,phase,color,width){
        var dx=xx-x,dy=yy-y,d=Math.hypot(dx,dy)||1,n=8;g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.moveTo(x,y);
        for(var i=1;i<n;i++){var t=i/n,off=Math.sin(i*5.7+phase)*amplitude*Math.sin(t*Math.PI);g.lineTo(x+dx*t-dy/d*off,y+dy*t+dx/d*off);}g.lineTo(xx,yy);g.stroke();
    }
    function diamond(g,x,y,r,c){g.fillStyle=c;g.beginPath();g.moveTo(x+r,y);g.lineTo(x,y-r*.65);g.lineTo(x-r,y);g.lineTo(x,y+r*.65);g.closePath();g.fill();}
    function ring(g,x,y,r,c,width){g.strokeStyle=c;g.lineWidth=width;g.beginPath();g.arc(x,y,r,0,TAU);g.stroke();}
    runtime.defineEffectModel('thunderForgeImpact',{
        update:function(e,step){e.age+=step;e.life=Math.max(0,1-e.age/e.duration);},
        draw:function(e,g){
            var u=clamp(e.age/e.duration,0,1),fade=(1-u)*(1-u),dense=runtimeSettings.graphicsParticles!=='off';g.save();g.globalAlpha*=fade;g.lineCap='round';
            if(e.kind==='fork'){
                bolt(g,e.x,e.y,e.endX,e.endY,10*(1-u),e.age*.7,'#74c6ef',5*(1-u)+1);bolt(g,e.x,e.y,e.endX,e.endY,10*(1-u),e.age*.7,'#f3fbff',1.2);
            }else if(e.kind==='burst'){
                var r=e.radius*(.24+.76*Math.sqrt(u));
                ring(g,e.x,e.y,r,'#7acdf6',3*(1-u)+1);
                if(dense){
                    for(var i=0;i<5;i++){var a=e.angle+i*TAU/5;bolt(g,e.x+Math.cos(a)*r*.25,e.y+Math.sin(a)*r*.25,e.x+Math.cos(a)*r,e.y+Math.sin(a)*r,4*(1-u),i+u*9,i%2?'#f0faff':'#83d9ff',2);}
                }
                bolt(g,e.x-8,e.y-r*1.1,e.x,e.y,7*(1-u),1,'#dff7ff',3*(1-u)+1);
            }else if(e.kind==='ready'){
                ring(g,e.x,e.y,e.radius*(.5+u*.5),'#b6e8ff',2);
                if(dense)for(var k=0;k<3;k++){var a=e.angle+k*TAU/3;line(g,e.x+Math.cos(a)*25,e.y+Math.sin(a)*25,e.x+Math.cos(a)*31,e.y+Math.sin(a)*31,'#a9e8ff',2);}
            }else{
                var rr=e.radius*(.3+u*.7);for(var n=0;n<(dense?5:3);n++){var a=e.angle+(n-2)*1.1;line(g,e.x+Math.cos(a)*rr*.35,e.y+Math.sin(a)*rr*.35,e.x+Math.cos(a)*rr,e.y+Math.sin(a)*rr,n%2?'#e9f8ff':'#80d6ff',2);}
            }g.restore();
        }
    });
    var oldPose=runtime.weapons.pose(WEAPON_DEFS.ironCleaver);
    // A short shoulder wind-up, fast descending cut, then weighted recovery.
    runtime.defineHandPose('thunderForgeCleaver',{
        duration:23,trails:true,sweep:true,
        apply:function(g,w,s){
            if((w.level||1)<3){if(oldPose&&oldPose.apply)oldPose.apply(g,w,s);return;}
            if(!s.active)return;
            var q=s.progress,side=s.side||1,angle;
            if(q<.2)angle=-side*(.45+.55*Math.sin(q/.2*Math.PI/2));
            else if(q<.53){var t=(q-.2)/.33;angle=side*(-1+2.05*(1-Math.pow(1-t,3)));}
            else angle=side*1.05*(1-(q-.53)/.47);
            g.rotate(angle);g.translate(s.meleeImpact*4,0);g.scale(1+s.meleeImpact*.07,1-s.meleeImpact*.035);
        }
    });
    function shape(g,points,fill,stroke){g.fillStyle=fill;g.strokeStyle=stroke||'#202326';g.lineWidth=1.8;g.beginPath();points.forEach(function(p,i){if(i)g.lineTo(p[0],p[1]);else g.moveTo(p[0],p[1]);});g.closePath();g.fill();g.stroke();}
    runtime.defineHeldWeaponRenderer('thunderForgeCleaver',{
        bounds:{minX:3,minY:-21,maxX:57,maxY:21},
        draw:function(w,g,s){
            if((w.level||1)<3){
                if(nativeRenderer)nativeRenderer.draw(w,g,s);
                else{g.save();g.fillStyle='#704522';g.fillRect(5,-3,23,6);shape(g,[[25,-5],[38,-14],[48,-9],[45,11],[31,13]],'#bdc3c7');g.fillStyle='#555';g.beginPath();g.arc(39,4,3,0,TAU);g.fill();g.restore();}
                return;
            }
            var final=w.level>=5,st=state(w),ready=st.ready,t=s.tick||0;
            g.save();g.lineJoin='round';g.shadowBlur=0;
            // Wood grip and a single solid steel butcher blade, like the native cleaver.
            g.fillStyle='#704522';g.strokeStyle='#252326';g.lineWidth=1.5;g.fillRect(4,-3,24,6);g.strokeRect(4,-3,24,6);
            line(g,9,-3,11,3,'#30282a',2);line(g,15,-3,17,3,'#30282a',2);
            shape(g,final?[[25,-7],[36,-20],[52,-17],[55,-10],[51,-7],[55,-4],[52,17],[33,20],[25,9]]:[[25,-6],[36,-17],[49,-13],[51,-5],[48,14],[32,17],[25,8]],'#bdc3c7');
            line(g,26,-5,36,final?-18:-15,'#34454d',3);
            line(g,36,final?-18:-15,final?51:48,final?-15:-11,'#34454d',3);
            line(g,final?53:49,-3,final?50:46,final?16:13,'#edf2f4',2);
            line(g,final?50:46,final?16:13,34,final?18:15,'#edf2f4',2);
            // One blue lightning groove reads at player size without layered ornaments.
            g.strokeStyle=ready?'#c9f6ff':'#64bde6';g.lineWidth=2.2;g.lineJoin='miter';
            g.beginPath();g.moveTo(39,-10);g.lineTo(34,0);g.lineTo(41,-1);g.lineTo(37,11);g.stroke();
            if(final){
                g.fillStyle='#34454d';g.fillRect(24,-7,6,14);
                g.fillStyle=ready||st.thunderCharges>=1?'#8fddff':'#547d8c';g.fillRect(25,-5,4,2);
                g.fillStyle=ready||st.thunderCharges>=2?'#8fddff':'#547d8c';g.fillRect(25,2,4,2);
            }else{g.fillStyle='#4e5c62';g.beginPath();g.arc(43,7,2.4,0,TAU);g.fill();}
            if(ready&&runtimeSettings.graphicsParticles!=='off'){
                g.save();g.globalAlpha*=.55;bolt(g,34,-13,48,-7,2,t*.2,'#bdefff',1.4);g.restore();
            }
            g.restore();
        }
    });
    runtime.defineSlashMechanic('ironCleaver',{
        draw:function(slash){
            if(!slash.weapon||!stage(slash.weapon,0))return false;
            var u=clamp(1-slash.life/slash.maxLife,0,1),q=Math.sin(u*Math.PI),r=slash.radius*.9,charged=slash.thunderReadyAtStart,dense=runtimeSettings.graphicsParticles!=='off';
            ctx.save();ctx.translate(slash.x,slash.y);ctx.rotate(slash.angle);ctx.globalAlpha*=q;ctx.lineCap='round';
            ctx.strokeStyle=charged?'#6ed4ff':'#7facc7';ctx.lineWidth=charged?10:6;ctx.beginPath();ctx.arc(0,0,r,-slash.arc*.46,slash.arc*.46);ctx.stroke();
            ctx.strokeStyle='#e8f7ff';ctx.lineWidth=charged?2:1.2;ctx.stroke();
            ctx.globalAlpha*=.55;ctx.strokeStyle='#8dcce6';ctx.lineWidth=1;ctx.beginPath();ctx.arc(0,0,r-8,-slash.arc*.4,slash.arc*.4);ctx.stroke();
            if(dense)for(var i=0;i<(charged?6:3);i++){
                var a=-slash.arc*.4+slash.arc*.8*i/(charged?5:2),x=Math.cos(a)*r,y=Math.sin(a)*r;
                bolt(ctx,x*.82,y*.82,x,y,charged?5:3,u*13+i,'#c2eeff',1.3);
            }
            ctx.restore();
            return true;
        }
    });
    runtime.thunderEvolution={state:state,stage:stage,config:THUNDER_EVOLUTION,budget:{singleTargetBonusLv3:.2,singleTargetBonusLv5:.2875,maxBurstTargets:3,maxAftershockTargets:2}};
    return runtime.thunderEvolution;
}

/* --- src/content/weapons/phoenix-evolution.js --- */
/* Phoenix Branch: finite cinder trails and a deliberate, directional ignition.
 * Each direct cast can lay one trail; secondary fire cannot lay more fire.
 * Ratios are measured against a noncritical, rank-scaled wand hit. */
'use strict';

var PHOENIX_EVOLUTION = {
    accent: '#ffb766',
    brief: {
        en: 'Burning sparks cost 2 mana. Every third cast pierces one extra target. Evolve to lay cinders, then ignite them with a phoenix.',
        th: 'ประกายไฟใช้ 2 มานา ทุกการร่ายครั้งที่สามเจาะเพิ่ม 1 เป้าหมาย วิวัฒนาการเพื่อทิ้งทางเถ้าและจุดไฟด้วยฟีนิกซ์'
    },
    role: {en: 'CINDER TRAILS & PHOENIX IGNITION', th: 'ทางเถ้าและเปลวเพลิงฟีนิกซ์'},
    stages: [
        {
            level: 3, name: 'Cinder Trail',
            text: {
                en: 'The first direct hit of each cast lays a short cinder trail behind its target for {durationSeconds}s. It pulses twice for {tickPercent}% attack damage per pulse, hitting up to {maxTargets} enemies each time. Echoes and secondary fire cannot lay trails.',
                th: 'กระสุนหลักที่โดนครั้งแรกของแต่ละการร่ายทิ้งทางเถ้าด้านหลังเป้าหมายนาน {durationSeconds} วินาที ปะทุสองครั้ง ครั้งละ {tickPercent}% ของพลังโจมตี โดนได้สูงสุด {maxTargets} ตัวต่อครั้ง กระสุนสะท้อนและไฟเสริมไม่สร้างทางเถ้า'
            },
            config: {lifeFrames: 66, tickRatio: 0.10, firstTick: 12, tickInterval: 24, ticks: 2, length: 70, width: 15, maxTargets: 3, maxTrails: 10, shortBurnFrames: 36},
            display: {durationSeconds: {path: 'lifeFrames', format: 'framesToSeconds'}, tickPercent: 'tickRatio'}
        },
        {
            level: 5, name: 'Phoenix Flight',
            text: {
                en: 'Keeps Cinder Trail. Every third cast sends a phoenix {range} units along your aim. It consumes up to {maxIgnitions} trails into flame pillars for {pillarPercent}% attack damage, preserving their unspent cinder damage. Each enemy can take one bonus pillar hit per phoenix; the bird itself deals no extra contact damage.',
                th: 'คงความสามารถ Cinder Trail ทุกการร่ายครั้งที่สามส่งฟีนิกซ์ตามทิศเล็งไกล {range} หน่วย เปลี่ยนทางเถ้าสูงสุด {maxIgnitions} สายเป็นเสาไฟ สร้างความเสียหายเพิ่ม {pillarPercent}% ของพลังโจมตี พร้อมความเสียหายเถ้าที่ยังเหลือ ศัตรูแต่ละตัวโดนโบนัสเสาไฟได้ครั้งเดียวต่อฟีนิกซ์ ตัวนกไม่สร้างความเสียหายสัมผัสเพิ่ม'
            },
            config: {every: 3, speed: 11, lifeFrames: 44, range: 484, maxIgnitions: 3, pillarRatio: 0.26, pillarRadius: 42, maxTargets: 3, pillarTell: 6, pillarLife: 30, shortBurnFrames: 48},
            display: {pillarPercent: 'pillarRatio'}
        }
    ]
};
GAME_DATA.weapons.emberWand.evolutions = PHOENIX_EVOLUTION;
(function() {
    var en = 'Two mana fires a burning spark; every third cast pierces one extra target. At Lv3, direct hits lay short cinder trails. At Lv5, every third cast sends a phoenix that ignites and consumes those trails.',
        th = 'ใช้ 2 มานายิงประกายไฟติด Burn ทุกการร่ายครั้งที่สามเจาะเพิ่ม 1 เป้าหมาย ระดับ 3 กระสุนหลักทิ้งทางเถ้าสั้น ๆ ระดับ 5 ทุกการร่ายครั้งที่สามส่งฟีนิกซ์จุดทางเถ้าให้เป็นเสาไฟแล้วเผาทิ้ง',
        w = GAME_DATA.weapons.emberWand;
    w.desc = en;
    if (w.description && w.description.rules && w.description.rules.length) {
        w.description.rules[0].en = en;
        w.description.rules[0].th = th;
    }
    ['en', 'th'].forEach(function(lang) {
        var translated = GAME_DATA.i18n && GAME_DATA.i18n[lang] && GAME_DATA.i18n[lang].content && GAME_DATA.i18n[lang].content.weapons;
        if (translated && translated.emberWand) translated.emberWand.desc = lang === 'th' ? th : en;
    });
})();

function registerPhoenixEvolution() {
    if (runtime.phoenixEvolution) return runtime.phoenixEvolution;
    var definition = WEAPON_DEFS.emberWand, native = Object.assign({}, runtime.weapons.handler(definition)),
        nativeHeld = runtime.weapons.heldRenderer(definition), nativeSpark = runtime.content.projectileRenderers.emberWand,
        contexts = new WeakMap(), states = new WeakMap();

    function config(w, index) {return w && w.level >= PHOENIX_EVOLUTION.stages[index].level ? PHOENIX_EVOLUTION.stages[index].config : null;}
    function baseDamage(p, w) {return w.damage * weaponLevelScale(w) * p.damageMultiplier();}
    function state(w) {var s = states.get(w); if (!s) {s = {casts: 0, flights: 0, trails: 0, pillars: 0}; states.set(w, s);} return s;}
    function cosmetic(kind, x, y, angle, scale) {
        if (!isPartyVisible(x, y, 110)) return;
        pushEffect({type: 'phoenixForgeBloom', kind: kind, x: x, y: y, angle: angle || 0, scale: scale || 1, age: 0, life: 1});
    }
    function lineDistance(x, y, ax, ay, bx, by) {
        var dx = bx - ax, dy = by - ay, length = dx * dx + dy * dy,
            t = length > 0 ? clamp(((x - ax) * dx + (y - ay) * dy) / length, 0, 1) : 0;
        return Math.hypot(x - ax - t * dx, y - ay - t * dy);
    }
    function trailDistance(f, e) {
        var dx = Math.cos(f.angle) * f.length * .5, dy = Math.sin(f.angle) * f.length * .5;
        return lineDistance(e.x, e.y, f.x - dx, f.y - dy, f.x + dx, f.y + dy);
    }
    function targets(x, y, radius, predicate, maximum) {
        return enemies.filter(function(e) {
            return !e.dead && !e.hidden && Math.hypot(e.x - x, e.y - y) <= radius + e.radius && (!predicate || predicate(e));
        }).sort(function(a, b) {
            return Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y) || a.id - b.id;
        }).slice(0, maximum);
    }
    function fireDamage(e, damage, w, burnFrames) {
        damageEnemy(e, damage, {sourceId: w.id, weaponEffect: true, direct: false, silent: true});
        // Short ground-fire exposure does not refresh the native three-second Burn.
        if (!e.dead) e.burn = Math.max(e.burn || 0, burnFrames);
    }
    function layTrail(b, e) {
        var v = b.phoenixVolley, w = b.weaponRef, cfg = config(w, 0);
        if (!cfg || !v || v.echo || v.laid || b.weaponEffect || e.hidden) return;
        v.laid = true;
        var existing = hazards.filter(function(f) {return !f.dead && f.kind === 'phoenixCinderTrail' && f.weapon === w;});
        if (existing.length >= cfg.maxTrails) existing[0].dead = true;
        var angle = Math.atan2(b.vy, b.vx), offset = 24;
        spawnField(e.x + Math.cos(angle) * offset, e.y + Math.sin(angle) * offset,
            cfg.length * .5 + cfg.width, 'phoenixCinderTrail', cfg.lifeFrames,
            {weapon: w, angle: angle, length: cfg.length, width: cfg.width, damage: v.damage * cfg.tickRatio,
                pulses: 0, hitCounts: Object.create(null), cfg: cfg, totalLife: cfg.lifeFrames});
        state(w).trails++;
        cosmetic('hit', e.x, e.y, angle, .75);
    }
    function trailPulse(f) {
        var cfg = f.cfg;
        targets(f.x, f.y, f.length * .5 + f.width, function(e) {
            return (f.hitCounts[e.id] || 0) < cfg.ticks && trailDistance(f, e) <= f.width + e.radius;
        }, cfg.maxTargets).forEach(function(e) {
            f.hitCounts[e.id] = (f.hitCounts[e.id] || 0) + 1;
            fireDamage(e, f.damage, f.weapon, cfg.shortBurnFrames);
        });
    }
    function ignite(b, f) {
        if (f.dead || b.ignitions >= b.cfg.maxIgnitions) return;
        f.dead = true; b.ignitions++;
        var carry = f.cfg ? {x: f.x, y: f.y, angle: f.angle, length: f.length, width: f.width,
            cfg: f.cfg, damage: f.damage, pulses: Math.max(0, f.cfg.ticks - f.pulses), hitCounts: f.hitCounts} : null;
        spawnField(f.x, f.y, b.cfg.pillarRadius, 'phoenixFlamePillar', b.cfg.pillarLife,
            {weapon: b.weaponRef, damage: b.phoenixDamage * b.cfg.pillarRatio, cfg: b.cfg,
                angle: f.angle, sharedHits: b.pillarHits, carry: carry, fired: false, totalLife: b.cfg.pillarLife});
        state(b.weaponRef).pillars++;
        cosmetic('ignite', f.x, f.y, f.angle, 1);
    }
    function sweep(b) {
        if (!b.cfg) return;
        // Segment checks keep ignition reliable at high simulation or projectile speed.
        var ax = b.phoenixLastX == null ? b.startX : b.phoenixLastX,
            ay = b.phoenixLastY == null ? b.startY : b.phoenixLastY;
        for (var i = 0; i < hazards.length && b.ignitions < b.cfg.maxIgnitions; i++) {
            var f = hazards[i];
            if (f.dead || f.kind !== 'phoenixCinderTrail' || f.weapon !== b.weaponRef) continue;
            if (lineDistance(f.x, f.y, ax, ay, b.x, b.y) <= f.width + 23) ignite(b, f);
        }
        b.phoenixLastX = b.x; b.phoenixLastY = b.y;
    }
    function release(p, w, angle, damage) {
        var cfg = config(w, 1); if (!cfg) return null;
        // A second emitter is a visual catalyst, never a second full-damage shot.
        var active = bullets.filter(function(b) {return !b.dead && b.type === 'phoenixForgeBird' && b.weaponRef === w;});
        if (active.length >= 4) active[0].dead = true;
        var b = new Bullet({x: p.x + Math.cos(angle) * 24, y: p.y + Math.sin(angle) * 24,
            angle: angle, speed: cfg.speed, life: cfg.lifeFrames, damage: 0, friendly: true,
            color: '#ffc16b', sourceId: w.id, weaponRef: w, type: 'phoenixForgeBird', rendererId: 'phoenixForgeBird',
            radius: 10, noContact: true, ghost: true, weaponEffect: true, crit: false,
            cfg: cfg, ignitions: 0, pillarHits: Object.create(null), phoenixDamage: damage});
        bullets.push(b); state(w).flights++;
        cosmetic('release', b.x, b.y, angle, 1);
        if (runtime.masteryAudio) runtime.masteryAudio('kindling');
        return b;
    }

    runtime.defineWeaponHandler(definition.handler, {
        attack: function(p, w, c) {
            c = c || {}; var previous = contexts.get(w), current = {echo: !!c.echo, laid: false, damage: baseDamage(p, w)};
            contexts.set(w, current);
            try {return native.attack(p, w, c);} finally {if (previous) contexts.set(w, previous); else contexts.delete(w);}
        },
        prepareVolley: function(p, w, s) {
            if (native.prepareVolley) native.prepareVolley(p, w, s);
            var v = contexts.get(w); if (v) v.angle = s.angle;
        },
        configureProjectile: function(p, w, o, c) {
            if (native.configureProjectile) native.configureProjectile(p, w, o, c);
            var v = contexts.get(w); o.weaponRef = w; o.phoenixLevel = w.level;
            if (config(w, 0)) {o.phoenixVolley = v; o.rendererId = 'phoenixForgeSpark';}
            if (v && v.echo) o.weaponEffect = true;
        },
        afterVolley: function(p, w, c) {
            if (native.afterVolley) native.afterVolley(p, w, c);
            var v = contexts.get(w), cfg = config(w, 1);
            if (!v || v.echo) return;
            var s = state(w); s.casts++;
            if (cfg && w.shots > 0 && w.shots % cfg.every === 0) release(p, w, c.angle == null ? p.angle : c.angle, v.damage);
        }
    });
    runtime.defineWeapon('emberWand', {
        evolutions: PHOENIX_EVOLUTION, heldRenderer: 'phoenixForgeBranch',
        onProjectileHit: layTrail,
        beforeDamage: null, onEnemyKilled: null
    });
    runtime.defineFieldModel('phoenixCinderTrail', {
        update: function(f) {
            var cfg = f.cfg;
            while (f.pulses < cfg.ticks && f.timer >= cfg.firstTick + f.pulses * cfg.tickInterval) {f.pulses++; trailPulse(f);}
        },
        draw: drawCinder
    });
    runtime.defineFieldModel('phoenixFlamePillar', {
        update: function(f) {
            if (f.fired || f.timer < f.cfg.pillarTell) return;
            f.fired = true;
            // Consuming a trail never deletes its remaining two-tick damage budget.
            // Carry only its unspent pulses, inside the original narrow footprint.
            var carry = f.carry;
            if (carry && carry.pulses > 0) targets(carry.x, carry.y, carry.length * .5 + carry.width, function(e) {
                return (carry.hitCounts[e.id] || 0) < carry.cfg.ticks && trailDistance(carry, e) <= carry.width + e.radius;
            }, carry.cfg.maxTargets).forEach(function(e) {
                var pending = Math.min(carry.pulses, carry.cfg.ticks - (carry.hitCounts[e.id] || 0));
                carry.hitCounts[e.id] = (carry.hitCounts[e.id] || 0) + pending;
                fireDamage(e, carry.damage * pending, f.weapon, carry.cfg.shortBurnFrames);
            });
            targets(f.x, f.y, f.radius, function(e) {return !f.sharedHits[e.id];}, f.cfg.maxTargets).forEach(function(e) {
                f.sharedHits[e.id] = true; fireDamage(e, f.damage, f.weapon, f.cfg.shortBurnFrames);
            });
            if (isWorldVisible(f.x, f.y, 120)) {
                screenShake = Math.max(screenShake, .7);
                if (runtime.masteryAudio) runtime.masteryAudio('sun');
            }
        },
        draw: drawPillar
    });
    runtime.defineProjectileModel('phoenixForgeBird', {afterUpdate: sweep, onExpire: function(b) {cosmetic('feather', b.x, b.y, b.angle, .65);}});
    runtime.defineProjectileRenderer('phoenixForgeBird', {draw: function(b, g) {drawBird(g, b.age || 0, 1);}});
    runtime.defineProjectileRenderer('phoenixForgeSpark', {draw: drawSpark});
    runtime.defineHeldWeaponRenderer('phoenixForgeBranch', {bounds: {minX: 3, minY: -21, maxX: 54, maxY: 21}, draw: drawBranch});
    runtime.defineEffectModel('phoenixForgeBloom', {
        update: function(e, step) {e.age += step; e.life = Math.max(0, 1 - e.age / (e.kind === 'ignite' ? 28 : 19));},
        draw: drawBloom
    });

    function stroke(g, points, color, width) {
        g.strokeStyle = color; g.lineWidth = width; g.lineCap = 'round'; g.lineJoin = 'round';
        g.beginPath(); points.forEach(function(p, i) {if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]);}); g.stroke();
    }
    function flame(g, x, y, size, flicker) {
        g.save(); g.translate(x, y); g.scale(size, size);
        g.fillStyle = '#ff6b35'; g.strokeStyle = '#df5627'; g.lineWidth = 1;
        g.beginPath(); g.moveTo(0, -12 - flicker);
        g.bezierCurveTo(-8, -7, -10, 2, -7, 7);
        g.quadraticCurveTo(-4, 11, 0, 13);
        g.bezierCurveTo(12, 6, 10, -3, 0, -12 - flicker); g.fill(); g.stroke();
        g.fillStyle = '#ffbd4b'; g.beginPath(); g.ellipse(0, 3, 4.5, 6.2, .1, 0, TAU); g.fill();
        g.fillStyle = '#fff2b0'; g.beginPath(); g.arc(.5, 2, 3, 0, TAU); g.fill();
        g.restore();
    }
    function drawBranch(w, g, s) {
        if ((w.level || 1) < 3 && nativeHeld) {nativeHeld.draw(w, g, s); return;}
        var final = w.level >= 5, t = s.tick || 0, cast = s.active ? Math.sin(s.progress * Math.PI) : 0;
        g.save(); g.shadowBlur = 0; g.lineJoin = 'round';
        // A small forked wooden rod keeps the starter wand's readable silhouette.
        stroke(g, final ? [[5, 1], [15, -1], [24, 1], [32, -1]] : [[5, 0], [30, 0]], '#202022', 7);
        stroke(g, final ? [[5, 1], [15, -1], [24, 1], [32, -1]] : [[5, 0], [30, 0]], '#68422c', 4);
        stroke(g, [[7, -1], [22, -1]], '#9b623b', 1);
        stroke(g, [[27, 0], [32, -6], [36, -8]], '#202022', 5);
        stroke(g, [[28, 1], [33, 6], [37, 8]], '#202022', 5);
        stroke(g, [[28, 0], [33, -6], [36, -8]], '#493528', 2.8);
        stroke(g, [[29, 1], [34, 6], [37, 8]], '#493528', 2.8);
        g.fillStyle = '#be8750'; g.fillRect(23, -3, 3, 6);
        if (final) {g.fillStyle = '#242326'; g.fillRect(16, -3, 3, 5);}
        // A brief pair of flames opens on the cast; there is no permanent ornament fan.
        if (final && cast > .12) {
            g.save(); g.globalAlpha *= cast;
            for (var side = -1; side <= 1; side += 2) {
                g.fillStyle = '#ff8136'; g.beginPath(); g.moveTo(36, side * 4);
                g.quadraticCurveTo(39, side * 14, 50, side * (14 + cast * 6));
                g.quadraticCurveTo(44, side * 5, 40, side * 3); g.closePath(); g.fill();
            }
            g.restore();
        }
        if ((runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off')) {g.shadowColor = '#ff8136'; g.shadowBlur = 3;}
        flame(g, final ? 41 : 39, 0, final ? 1.18 : .95, Math.sin(t * .18) * .8);
        g.restore();
    }
    function drawSpark(b, g) {
        if ((b.phoenixLevel || 1) < 3 && nativeSpark) {nativeSpark.draw(b, g); return;}
        var t = b.age || 0, hot = b.emberCharged18;
        g.save(); if ((runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off')) {g.shadowColor = '#ff8e42'; g.shadowBlur = 3;}
        if (runtimeSettings.graphicsParticles !== 'off') {
            stroke(g, [[-22, Math.sin(t * .3) * 2], [-10, -1], [2, 0]], '#ff8b3d88', hot ? 4 : 3);
            g.fillStyle = '#ffbc57'; g.fillRect(-18, Math.sin(t * .3) * 3 - 1, 2, 2);
        }
        g.rotate(Math.PI / 2); flame(g, 0, 0, hot ? .63 : .49, Math.sin(t * .4));
        g.restore();
    }
    function drawBird(g, tick, scale) {
        g.save(); g.scale(scale, scale); var reach = 17 + Math.sin(tick * .28) * 6;
        if ((runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off')) {g.shadowColor = '#ff963f'; g.shadowBlur = 4;}
        for (var side = -1; side <= 1; side += 2) {
            g.fillStyle = '#ff7834'; g.beginPath(); g.moveTo(4, side * 2);
            g.quadraticCurveTo(-5, side * reach, -17, side * (reach + 3));
            g.lineTo(-12, side * 9); g.lineTo(-20, side * 10); g.quadraticCurveTo(-10, side * 2, 4, side * 2); g.fill();
            stroke(g, [[1, side * 2], [-9, side * 10], [-15, side * (reach - 1)]], '#ffbc55', 2);
        }
        g.fillStyle = '#ff9d3b'; g.beginPath(); g.moveTo(16, 0); g.lineTo(8, -5); g.lineTo(-5, -3); g.lineTo(-26, -5); g.lineTo(-17, 0); g.lineTo(-26, 5); g.lineTo(-4, 3); g.lineTo(8, 5); g.closePath(); g.fill();
        stroke(g, [[-14, 0], [9, 0]], '#ffe4a0', 3);
        g.fillStyle = '#fff2b0'; g.beginPath(); g.moveTo(9, -4); g.lineTo(17, -2); g.lineTo(21, 1); g.lineTo(10, 2); g.closePath(); g.fill();
        g.fillStyle = '#6a3524'; g.fillRect(14, -2, 1.4, 1.4); g.restore();
    }
    function drawCinder(f, g) {
        var remaining = clamp(f.life / f.totalLife, 0, 1), t = f.timer;
        g.save(); g.translate(f.x, f.y); g.rotate(f.angle); g.globalAlpha *= Math.min(1, remaining * 3);
        // A plain ember seam remains readable with decorative effects disabled.
        stroke(g, [[-f.length * .5, 0], [-17, -2], [0, 2], [17, -1], [f.length * .5, 0]], '#362826', 11);
        stroke(g, [[-f.length * .5, 0], [-17, -2], [0, 2], [17, -1], [f.length * .5, 0]], '#d56631', 5);
        stroke(g, [[-f.length * .46, 0], [-13, -1], [4, 1], [f.length * .46, 0]], '#ffbf58', 1.7);
        for (var i = 0; i < 5; i++) {
            var x = (i - 2) * 13, flicker = .5 + .5 * Math.sin(t * .17 + i * 1.9);
            g.fillStyle = '#ff9b3b'; g.beginPath(); g.moveTo(x - 3, 1); g.lineTo(x + 1, -4 - flicker * 5); g.lineTo(x + 4, 1); g.fill();
            if (runtimeSettings.graphicsParticles !== 'off') {g.fillStyle = '#ffcc76'; g.fillRect(x + Math.sin(t * .09 + i) * 3, -5 - ((t * .35 + i * 7) % 12), 2, 2);}
        }
        g.restore();
    }
    function drawPillar(f, g) {
        var t = f.timer, ready = t >= f.cfg.pillarTell, progress = clamp((t - f.cfg.pillarTell) / (f.totalLife - f.cfg.pillarTell), 0, 1),
            height = ready ? Math.sin(progress * Math.PI) * 76 + 8 : 3;
        g.save(); g.translate(f.x, f.y);
        g.strokeStyle = ready ? '#ffba56' : '#e78c40'; g.lineWidth = ready ? 2.5 : 1;
        g.globalAlpha *= ready ? (1 - progress) * .9 : .6;
        g.beginPath(); g.ellipse(0, 0, f.radius * (ready ? .8 : .65), f.radius * .32, 0, 0, TAU); g.stroke();
        if (ready) {
            if ((runtimeSettings.graphicsGlow && runtimeSettings.graphicsWeaponGlow !== 'off')) {g.shadowColor = '#ff963f'; g.shadowBlur = 4;}
            g.fillStyle = '#ff7632'; g.beginPath(); g.moveTo(-19, 1);
            g.bezierCurveTo(-24, -height * .3, 8, -height * .46, -5, -height);
            g.bezierCurveTo(28, -height * .62, 18, -height * .2, 23, 0); g.closePath(); g.fill();
            g.fillStyle = '#ffb846'; g.beginPath(); g.moveTo(-9, 0); g.quadraticCurveTo(15, -height * .3, 1, -height * .78); g.quadraticCurveTo(19, -height * .32, 11, 0); g.fill();
            g.fillStyle = '#fff0ae'; g.beginPath(); g.moveTo(-5, 0); g.lineTo(1, -height * .46); g.lineTo(7, 0); g.fill();
            if (runtimeSettings.graphicsParticles !== 'off') for (var i = 0; i < 5; i++) {
                var a = i * 2.4; g.fillStyle = '#ffcb67'; g.fillRect(Math.sin(a + t * .05) * (13 + progress * 21), -height * (i / 5), 2, 2);
            }
        }
        g.restore();
    }
    function drawBloom(e, g) {
        var t = 1 - e.life, radius = (e.kind === 'ignite' ? 37 : 24) * e.scale;
        g.save(); g.translate(e.x, e.y); g.rotate(e.angle); g.globalAlpha *= (1 - t) * .85;
        if (e.kind === 'release') {g.strokeStyle = '#ffb454'; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, radius * (.2 + t), -.9, .9); g.stroke();}
        else {
            g.strokeStyle = '#ffb858'; g.lineWidth = 2 * (1 - t) + .5;
            g.beginPath(); g.ellipse(0, 0, radius * (.2 + t), radius * (.14 + t * .45), 0, 0, TAU); g.stroke();
            var count = runtimeSettings.graphicsParticles === 'off' ? 3 : 7;
            for (var i = 0; i < count; i++) {
                var a = i * TAU / count, d = radius * (.15 + .8 * t);
                stroke(g, [[Math.cos(a) * d * .7, Math.sin(a) * d * .7], [Math.cos(a) * d, Math.sin(a) * d]], i % 2 ? '#ff8e38' : '#ffd37a', 2);
            }
        }
        g.restore();
    }
    runtime.phoenixEvolution = {data: PHOENIX_EVOLUTION, state: state, layTrail: layTrail, release: release, sweep: sweep};
    return runtime.phoenixEvolution;
}

/* === src/content/weapons/legendary-184.js === */
/* The Returned Legends & Borrowed Hour — native 1.8.5 legendary mechanics.
 * Damage snapshots belong to the cast; secondary attacks never recursively cast.
 * Cosmetic models live in legendary-art-184.js and do not drive simulation.
 * Zero monkey-patching: Player channel & equip lifecycle hooks are called directly by Player. */
'use strict';
(function () {
    var entries = {
        dawnstarCannon: {name:'DAWNSTAR CANNON: FIRST LIGHT',category:'GUN',damage:18,rate:850,speed:10,price:154,mana:0,color:'#ffd75e',accent:'#fff8c7',handler:'dawnstar184',newIn:'1.8.4',
            en:'Launch a sun-shell. Its first impact releases eight piercing rays and a 1.5-second cleansing light field. Each field erases up to six hostile shots.',
            th:'ยิงกระสุนดวงอาทิตย์ เมื่อกระทบครั้งแรกปล่อยรังสีเจาะทะลุ 8 สายและเขตแสง 1.5 วินาที แต่ละเขตลบกระสุนศัตรูได้สูงสุด 6 นัด'},
        seraphOrrery: {name:'SERAPH ORRERY: SIXTH HALO',category:'MAGIC',damage:14.5,rate:660,speed:13.5,price:158,mana:13,color:'#fff0a8',accent:'#ffffff',handler:'seraph184',newIn:'1.8.4',
            en:'13 mana releases six seeking halo-discs. They pierce three times, return after 1.37 seconds, and each erase up to two hostile shots. Returning hits cannot repeatedly strike the same enemy.',
            th:'ใช้ 13 มานาปล่อยจักรแสงติดตาม 6 วง เจาะทะลุ 3 ตัว กลับหลัง 1.37 วินาที แต่ละวงลบกระสุนศัตรูได้สูงสุด 2 นัด ไม่ตีศัตรูตัวเดิมซ้ำไม่สิ้นสุด'},
        rrharall: {name:"RRHAR'ALL: THE VEILED EYE",category:'MAGIC',damage:11,rate:780,speed:0,price:160,mana:0,manaPerSecond:3,color:'#f1c40f',accent:'#a45cff',handler:'veiledEye184',newIn:'1.8.4',
            en:'Hold to bind up to four enemies within 780 units. Spend 3 mana per second; pulse rapidly and detonate after 1.25 seconds for 64 curse damage to each bound foe plus a 28-damage abyssal blast. Floating copies cast one curse pulse.',
            th:'กดค้างผูกศัตรูสูงสุด 4 ตัวในระยะ 780 ใช้ 3 มานาต่อวินาที ส่งคลื่นคำสาปถี่ขึ้นและระเบิดรุนแรงเมื่อครบ 1.25 วินาที สร้างความเสียหาย 64 ต่อเป้าหมายพร้อมระเบิดวงกว้าง 28 หน่วย'},
        heavenfallBallista: {name:'HEAVENFALL BALLISTA: OPEN SKY',category:'ARCHER',damage:27,rate:760,speed:21,charge:700,price:164,mana:0,color:'#f1c40f',accent:'#ffffff',handler:'heavenfall184',newIn:'1.8.4',
            en:'Hold to draw and release a piercing beacon arrow. A full draw marks its first impact: eight sky-lances arrive after 0.2 seconds, then a cleansing skyburst after 0.6 seconds. Quick draws do not call the sky.',
            th:'กดค้างแล้วปล่อยลูกศรเจาะทะลุ ชาร์จเต็มทำเครื่องหมายจุดกระทบแรก หอกฟ้า 8 สายลงหลัง 0.2 วินาที ตามด้วยระเบิดแสงหลัง 0.6 วินาที ยิงเร็วไม่เรียกหอกฟ้า'},
        moonGardenReliquary: {name:'GARDEN OF SECOND MOONS',category:'MAGIC',damage:24,rate:740,speed:9.2,price:176,mana:14,color:'#8fc7ff',accent:'#d9b3ff',handler:'moonGarden184',newIn:'1.8.4',
            en:'14 mana plants six curving miniature moons around the nearest visible enemy in front, or your aim point. A 2.4-second garden pulls up to six foes, clears hostile shots, and blooms three times. Up to three gardens coexist.',
            th:'ใช้ 14 มานาปลูกดวงจันทร์โค้ง 6 ดวงรอบศัตรูด้านหน้าหรือจุดเล็ง สวนนาน 2.4 วินาทีดึงศัตรูสูงสุด 6 ตัว ลบกระสุนศัตรู และผลิบาน 3 ครั้ง มีสวนพร้อมกันได้ 3 แห่ง'},
        chronoPendulum: {name:'CHRONOS PENDULUM: BORROWED HOUR',category:'MAGIC',damage:23,rate:680,speed:12.5,price:172,mana:12,color:'#70e6ff',accent:'#ffd75e',handler:'chronoPendulum185',newIn:'1.8.5',
            en:'12 mana swings the astral pendulum, releasing five seeking chrono-gears that pierce three times and anchoring a 2.2-second borrowed-hour dial ahead. The dial slows enemies and hostile shots while chiming three times for heavy area damage.',
            th:'ใช้ 12 มานาแกว่งลูกตุ้มดารา ปล่อยฟันเฟืองกาลเวลาติดตาม 5 ชิ้นที่เจาะทะลุ 3 ครั้ง และวางหน้าปัดยืมเวลา 2.2 วินาทีด้านหน้า ชะลอศัตรูและกระสุนพร้อมกังวานสร้างความเสียหายพื้นที่ 3 ครั้ง'},
        crimsonLaser: {name:'CRIMSON LASER: RUBY LANCE',category:'MAGIC',rarity:'epic',damage:5.5,rate:200,speed:0,price:118,mana:0,manaPerSecond:4,color:'#ff3b4e',accent:'#ffd6dc',handler:'crimsonLaser185',newIn:'1.8.5',
            en:'Hold to fire a continuous straight red laser beam up to 860 range that pierces all enemies in line and stops at stone obstacles. Spend 4 mana per second and deal damage 5 times per second. Attack speed bonuses directly increase beam damage.',
            th:'กดค้างเพื่อยิงลำแสงเลเซอร์สีแดงแนวตรงต่อเนื่องระยะ 860 เจาะทะลุศัตรูทุกตัวในแนวและหยุดเมื่อชนสิ่งกีดขวางหิน ใช้ 4 มานาต่อวินาที สร้างความเสียหาย 5 ครั้งต่อวินาที โบนัสความเร็วโจมตีจะเพิ่มความเสียหายของลำแสงโดยตรง'},
        cobaltLaser: {name:'COBALT LASER: RAMPING BEAM',category:'MAGIC',rarity:'epic',damage:4.5,rate:200,speed:0,price:122,mana:0,manaPerSecond:5,color:'#2e9aff',accent:'#d8f3ff',handler:'cobaltLaser185',newIn:'1.8.5',
            en:'Hold to fire a continuous straight blue laser beam up to 860 range that pierces enemies in line and stops at stone obstacles. Spend 5 mana per second; holding continuously ramps beam width and damage up to 220% over 2 seconds.',
            th:'กดค้างเพื่อยิงลำแสงเลเซอร์สีน้ำเงินแนวตรงต่อเนื่องระยะ 860 เจาะทะลุศัตรูในแนวและหยุดเมื่อชนสิ่งกีดขวางหิน ใช้ 5 มานาต่อวินาที ยิ่งกดค้างลำแสงจะยิ่งกว้างและแรงขึ้นสูงสุด 220% ใน 2 วินาที'}
    };
    var ids = Object.keys(entries);
    ids.forEach(function(id) {
        var w=entries[id], rule={en:w.en,th:w.th};
        w.id=id;w.rarity=w.rarity||'legendary';w.expansion='1.8';w.newIn=w.newIn||'1.8.4';w.desc=w.en;
        w.icon=id==='rrharall'?'◉':id==='heavenfallBallista'?'✧':id==='chronoPendulum'?'⧗':id==='crimsonLaser'?'━':id==='cobaltLaser'?'═':'◎';
        w.heldRenderer=id;w.grip=id;w.pose=id;w.attackDuration=id==='dawnstarCannon'?22:24;
        w.description={summary:{en:'',th:''},rules:[rule,{en:'Base damage: {damage}.',th:'ความเสียหายพื้นฐาน {damage}',fields:{damage:{path:'damage',format:'number',tone:'damage'}}}]};
        if(id!=='rrharall')w.description.rules.push({en:'Base attack interval: {interval} seconds.',th:'จังหวะโจมตี {interval} วินาที',fields:{interval:{path:'rate',format:'secondsFromMs',tone:'body'}}});
        delete w.en;delete w.th;GAME_DATA.weapons[id]=w;
        ['en','th'].forEach(function(lang) {
            var root=GAME_DATA.i18n[lang];if(!root)return;root.content=root.content||{};root.content.weapons=root.content.weapons||{};
            root.content.weapons[id]={name:w.name,desc:rule[lang]};
        });
    });

    DKBoot.add(165,'lost-constellations-mechanics',function() {
        ids.forEach(function(id){runtime.defineWeapon(id,Object.assign({},GAME_DATA.weapons[id]));});
        var channelStates=new WeakMap();
        var caps={projectiles:160,lightFields:6,skyFields:8,gardens:3,chronoDials:3,lightClears:6,haloClears:2,channelTargets:4,gardenTargets:6};
        var timings={channel:75,channelTick:18,skyLances:12,skyBurst:36,haloReturn:82,gardenLife:145,chronoLife:132,laserRamp:120,laserTick:12,laserRange:860};
        function visible(e){return e&&!e.dead&&!e.hidden;}
        function clearView(x,y,e) {
            for(var i=0;i<obstacles.length;i++){var o=obstacles[i];if(!o.dead&&sisuSegmentHit(x,y,e.x,e.y,o.x,o.y,o.radius||0)<.995)return false;}
            for(var j=0;j<biomeProps.length;j++){var prop=biomeProps[j];if(!prop.dead&&!prop.decorative&&prop.blocking!==false&&sisuSegmentHit(x,y,e.x,e.y,prop.x,prop.y,prop.radius||0)<.995)return false;}
            return true;
        }
        function targets(x,y,r,max,angle,halfArc,requireSight) {
            var found=[],distances=[],limit=Math.min(max,enemies.length);
            for(var i=0;i<enemies.length;i++){
                var e=enemies[i];if(!visible(e))continue;
                var dx=e.x-x,dy=e.y-y,distance=Math.hypot(dx,dy),reach=r+(e.radius||14);
                if(distance>reach)continue;
                var length=found.length;
                if(length===limit&&(distance>distances[length-1]||distance===distances[length-1]&&e.id>=found[length-1].id))continue;
                if(angle!=null&&Math.abs(angleDiff(Math.atan2(dy,dx),angle))>=halfArc)continue;
                if(requireSight&&!clearView(x,y,e))continue;
                var at=length;
                while(at>0&&(distance<distances[at-1]||distance===distances[at-1]&&e.id<found[at-1].id))at--;
                if(length<limit){found.push(e);distances.push(distance);}
                for(var j=Math.min(length,limit-1);j>at;j--){found[j]=found[j-1];distances[j]=distances[j-1];}
                found[at]=e;distances[at]=distance;
            }
            return found;
        }
        function base(p,w,power){return w.damage*weaponLevelScale(w)*p.damageMultiplier()*(power==null?1:power);}
        function critical(p){return chance(p.stats&&p.stats.crit||0);}
        function hit(e,damage,w,crit,extra){damageEnemy(e,damage,Object.assign({sourceId:w.id,direct:true,weaponEffect:true,crit:!!crit,silent:false},extra||{}));}
        function laserMuzzleDistance185(w, isFloating) {
            var d = (w && w.id === 'cobaltLaser') ? 56 : 55;
            return isFloating ? d * 0.82 : d;
        }
        function castFlash(p,w,a) {
            var distOffset = (w && (w.id === 'crimsonLaser' || w.id === 'cobaltLaser')) ? laserMuzzleDistance185(w, false) : 30;
            var x=p.x+Math.cos(a)*distOffset,y=p.y+Math.sin(a)*distOffset;
            addWeaponFlash(w,x,y,a);
            var fxLevel = runtime.weapons && runtime.weapons.effectLevel ? runtime.weapons.effectLevel(w) : 'max';
            if (fxLevel !== 'minimal' && runtimeSettings.graphicsWeaponAuras !== 'minimal') {
                pushEffect({type:'legendary184Cast',x:p.x,y:p.y,angle:a,color:w.color,sourceId:w.id,age:0,life:1,duration:w.id==='rrharall'?32:26});
            }
        }
        function bloom(kind,x,y,angle,radius,sourceId){
            var fxLevel = sourceId && runtime.weapons && runtime.weapons.effectLevel ? runtime.weapons.effectLevel(sourceId) : 'max';
            if (fxLevel === 'minimal' && radius < 70) return;
            if (runtimeSettings.graphicsWeaponAuras === 'minimal' && radius < 80) return;
            var activeBlooms = 0, oldestBloom = null;
            for (var bi = 0; bi < effects.length; bi++) {
                var ef = effects[bi];
                if (ef && ef.type === 'legendary184Bloom' && ef.life > 0) {
                    if (!oldestBloom) oldestBloom = ef;
                    activeBlooms++;
                }
            }
            if (activeBlooms >= 10 && oldestBloom) oldestBloom.life = 0;
            pushEffect({type:'legendary184Bloom',kind:kind,x:x,y:y,angle:angle||0,radius:radius||60,sourceId:sourceId||'',age:0,life:1,duration:30});
        }
        function field(kind,x,y,r,life,props,max) {
            var count=0,oldest=null;
            for(var i=0;i<hazards.length;i++){var f=hazards[i];if(!f.dead&&f.kind===kind){if(!oldest)oldest=f;count++;}}
            if(count>=max&&oldest)oldest.dead=true;
            return spawnField(x,y,r,kind,life,Object.assign({totalLife:life},props));
        }
        function shot(o) {
            var count=0,oldest=null;
            for(var i=0;i<bullets.length;i++){var existing=bullets[i];if(!existing.dead&&existing.legendary184){if(!oldest)oldest=existing;count++;}}
            if(count>=caps.projectiles&&oldest)oldest.dead=true;
            var b=new Bullet(Object.assign({friendly:true,legendary184:true,weaponEffect:true,knockback:2,life:100,radius:5},o));bullets.push(b);return b;
        }
        function clear(x,y,r,max) {
            var n=0;
            for(var i=0;i<bullets.length&&n<max;i++){
                var b=bullets[i];if(b.dead||b.friendly)continue;
                var dx=b.x-x,dy=b.y-y;
                if(Math.abs(dx)<=r&&Math.abs(dy)<=r&&Math.hypot(dx,dy)<=r){b.dead=true;n++;}
            }
            return n;
        }
        function rayAngles(n,start){var a=[];for(var i=0;i<n;i++)a.push(start+i*TAU/n);return a;}
        function burstArea(x,y,r,damage,w,crit,max,extra){targets(x,y,r,max).forEach(function(e){hit(e,damage,w,crit,extra);});}
        function dawnBloom(b) {
            if(b.legendarySpent)return;b.legendarySpent=true;
            burstArea(b.x,b.y,72,b.damage*.7,b.weaponRef,b.crit,8,{knockback:5});
            rayAngles(8,Math.atan2(b.vy,b.vx)).forEach(function(a){shot({x:b.x,y:b.y,angle:a,speed:12,damage:b.damage*.34,crit:b.crit,sourceId:b.sourceId,weaponRef:b.weaponRef,color:'#f7d98f',type:'dawnstarRay184',radius:4,pierce:1,life:64});});
            field('legendaryLight184',b.x,b.y,94,90,{weapon:b.weaponRef,color:'#e8b95e',damage:b.damage*.09,crit:b.crit,ticks:0,cleared:0},caps.lightFields);
            bloom('dawn',b.x,b.y,0,96,'dawnstarCannon');
        }
        runtime.defineWeaponHandler('dawnstar184',{attack:function(p,w,c){c=c||{};var a=c.angle==null?p.angle:c.angle,crit=critical(p),damage=base(p,w,c.power)*(crit?GAME_DATA.game.combat.criticalMultiplier:1);
            shot({x:p.x+Math.cos(a)*45,y:p.y+Math.sin(a)*45,angle:a,speed:w.speed,damage:damage,crit:crit,sourceId:w.id,weaponRef:w,color:w.color,type:'dawnstarShell184',radius:9,life:88});
            castFlash(p,w,a);bloom('dawn',p.x+Math.cos(a)*48,p.y+Math.sin(a)*48,a,25,'dawnstarCannon');return true;}});
        runtime.defineProjectileModel('dawnstarShell184',{onHit:function(b){dawnBloom(b);},onExpire:function(b){dawnBloom(b);}});
        runtime.defineWeaponHandler('seraph184',{attack:function(p,w,c){c=c||{};var a=c.angle==null?p.angle:c.angle,crit=critical(p),damage=base(p,w,c.power)*(crit?GAME_DATA.game.combat.criticalMultiplier:1);
            for(var i=0;i<6;i++){var angle=a+(i-2.5)*.22;
                shot({x:p.x+Math.cos(a)*30,y:p.y+Math.sin(a)*30,angle:angle,speed:w.speed,damage:damage,crit:crit,sourceId:w.id,weaponRef:w,color:i%2?w.color:w.accent,type:'seraphHalo184',radius:6.8,life:166,pierce:3,homing:.068,returning:true,returnAge:82,legendaryOwner:p,cleared:0});}
            castFlash(p,w,a);bloom('halo',p.x,p.y,a,50,'seraphOrrery');return true;}});
        runtime.defineProjectileModel('seraphHalo184',{
            beforeUpdate:function(b){
                if(b.returningHome&&b.legendaryOwner&&b.legendaryOwner!==player){var o=b.legendaryOwner;if(Math.hypot(b.x-o.x,b.y-o.y)<18){b.dead=true;return false;}}
            },
            afterUpdate:function(b){
                if(b.cleared<caps.haloClears)b.cleared+=clear(b.x,b.y,18,caps.haloClears-b.cleared);
                if(!b.dead&&b.returningHome&&!b.legendaryReturnHeard){
                    b.legendaryReturnHeard=true;
                    if(runtime.legendaryAudio184&&typeof runtime.legendaryAudio184.cue==='function')
                        runtime.legendaryAudio184.cue('seraphOrrery','haloReturn',260,.85,b.x,b.y);
                }
            }
        });
        function skyMark(b,e) {
            if(b.legendarySpent||!b.perfect184)return;b.legendarySpent=true;
            var x=e?e.x:b.x,y=e?e.y:b.y;
            field('legendarySky184',x,y,94,55,{weapon:b.weaponRef,color:b.color,damage:b.damage,crit:b.crit,angle:Math.atan2(b.vy,b.vx),lances:false,burst:false},caps.skyFields);
            bloom('sky',x,y,0,36,'heavenfallBallista');
        }
        runtime.defineWeaponHandler('heavenfall184',{attack:function(p,w,c){c=c||{};var a=c.angle==null?p.angle:c.angle,crit=critical(p),damage=base(p,w,c.power)*(crit?GAME_DATA.game.combat.criticalMultiplier:1);
            shot({x:p.x+Math.cos(a)*32,y:p.y+Math.sin(a)*32,angle:a,speed:w.speed,damage:damage,crit:crit,sourceId:w.id,weaponRef:w,color:w.color,type:'heavenfallArrow184',radius:5,life:66,pierce:2,perfect184:c.burstIndex===1||c.power>=1.55});
            castFlash(p,w,a);bloom('sky',p.x,p.y,a,35,'heavenfallBallista');return true;}});
        runtime.defineProjectileModel('heavenfallArrow184',{onHit:skyMark,onExpire:function(b){skyMark(b,null);}});
        runtime.defineWeaponHandler('moonGarden184',{attack:function(p,w,c){c=c||{};var a=c.angle==null?p.angle:c.angle,victim=targets(p.x,p.y,520,1,a,.95,true)[0],center=victim||{x:p.x+Math.cos(a)*210,y:p.y+Math.sin(a)*210},crit=critical(p),damage=base(p,w,c.power)*(crit?GAME_DATA.game.combat.criticalMultiplier:1),phase=(w.shots||0)*.37;
            for(var i=0;i<6;i++){var angle=phase+i*TAU/6;shot({x:center.x+Math.cos(angle)*82,y:center.y+Math.sin(angle)*58,angle:angle+Math.PI/2,speed:w.speed,damage:damage*.58,crit:crit,sourceId:w.id,weaponRef:w,color:i%2?w.color:w.accent,type:'gardenMoon184',radius:7.5,life:150,pierce:3,homing:.058,curve184:(i%2?1:-1)*.012});}
            field('legendaryGarden184',center.x,center.y,142,145,{weapon:w,color:w.color,damage:damage*.34,crit:crit,pulses:0},caps.gardens);
            castFlash(p,w,a);bloom('moon',center.x,center.y,a,132,'moonGardenReliquary');return true;}});
        runtime.defineProjectileModel('gardenMoon184',{afterUpdate:function(b,step){if(!b.dead){var a=Math.atan2(b.vy,b.vx)+b.curve184*step;b.vx=Math.cos(a)*b.speed;b.vy=Math.sin(a)*b.speed;}}});

        /* New 1.8.5 Legendary: Chronos Pendulum: Borrowed Hour */
        runtime.defineWeaponHandler('chronoPendulum185',{attack:function(p,w,c){
            c=c||{};var a=c.angle==null?p.angle:c.angle,victim=targets(p.x,p.y,480,1,a,1.05,true)[0],
                center=victim?{x:victim.x,y:victim.y}:{x:p.x+Math.cos(a)*195,y:p.y+Math.sin(a)*195},
                crit=critical(p),damage=base(p,w,c.power)*(crit?GAME_DATA.game.combat.criticalMultiplier:1),
                swingDir=((w.shots||0)%2===0)?1:-1;
            for(var i=0;i<5;i++){
                var spread=(i-2)*0.21*swingDir,sa=a+spread;
                shot({
                    x:p.x+Math.cos(sa)*30,y:p.y+Math.sin(sa)*30,angle:sa,speed:w.speed,
                    damage:damage*0.68,crit:crit,sourceId:w.id,weaponRef:w,
                    color:i%2?w.color:w.accent,type:'chronoGear185',radius:7.5,life:126,
                    pierce:3,homing:0.065,chrono:true,spinDir185:i%2?1:-1
                });
            }
            field('legendaryChrono185',center.x,center.y,132,timings.chronoLife,{
                weapon:w,color:w.color,damage:damage*0.42,crit:crit,chimes:0,swingDir:swingDir
            },caps.chronoDials);
            castFlash(p,w,a);bloom('chrono',center.x,center.y,a,118,'chronoPendulum');
            return true;
        }});
        runtime.defineProjectileModel('chronoGear185',{
            afterUpdate:function(b,step){
                if(!b.dead){
                    b.gearSpin185=(b.gearSpin185||0)+0.16*step*(b.spinDir185||1);
                }
            },
            onHit:function(b,e){
                if(e&&!e.dead){
                    e.fieldSlow=Math.min(e.fieldSlow||1,0.45);
                    if(b.crit)e.stun=Math.max(e.stun||0,14);
                }
            }
        });

        /* Straight Piercing & Ramping Laser Raycast Helper (stops at stone obstacles, pierces enemies) */
        function crimsonAttackSpeedBonus185(p) {
            var rateMult = Math.max(0.5, p && typeof p.attackRateMultiplier === 'function' ? p.attackRateMultiplier() : 1);
            return Math.max(0.5, 1 + (rateMult - 1) * 0.75);
        }
        function traceLaserBeam185(sx, sy, angle, maxRange, beamRadius) {
            maxRange = maxRange || timings.laserRange;
            beamRadius = beamRadius || 10;
            var ux = Math.cos(angle), uy = Math.sin(angle);
            var backCheck = 38;
            var rayStartX = sx - ux * backCheck, rayStartY = sy - uy * backCheck;
            var totalRayLen = maxRange + backCheck;
            var rawEndX = sx + ux * maxRange, rawEndY = sy + uy * maxRange;
            var bestT = 1, hitObstacle = null;
            for (var oi = 0; oi < obstacles.length; oi++) {
                var o = obstacles[oi];
                if (!o || o.dead) continue;
                var t = sisuSegmentHit(rayStartX, rayStartY, rawEndX, rawEndY, o.x, o.y, (o.radius || 0) + 2);
                if (t < bestT) {
                    bestT = t;
                    hitObstacle = o;
                }
            }
            var actualRange = Math.max(0, totalRayLen * bestT - backCheck);
            var endX = sx + ux * actualRange, endY = sy + uy * actualRange;
            var hitEnemies = [], hitProps = [];
            for (var ei = 0; ei < enemies.length; ei++) {
                var e = enemies[ei];
                if (!visible(e)) continue;
                var vx = e.x - sx, vy = e.y - sy;
                var along = vx * ux + vy * uy;
                var perp = Math.abs(vx * uy - vy * ux);
                var r = (e.radius || 14) + beamRadius;
                if (along >= -36 && along <= actualRange + (hitObstacle ? 0 : (e.radius || 14)) && perp <= r) {
                    hitEnemies.push(e);
                }
            }
            for (var pi = 0; pi < biomeProps.length; pi++) {
                var prop = biomeProps[pi];
                if (!prop || prop.dead) continue;
                var pvx = prop.x - sx, pvy = prop.y - sy;
                var palong = pvx * ux + pvy * uy;
                var pperp = Math.abs(pvx * uy - pvy * ux);
                if (palong >= 0 && palong <= actualRange + 4 && pperp <= (prop.radius || 16) + beamRadius) {
                    hitProps.push(prop);
                }
            }
            return {
                sx: sx,
                sy: sy,
                endX: endX,
                endY: endY,
                angle: angle,
                range: actualRange,
                maxRange: maxRange,
                beamRadius: beamRadius,
                hitObstacle: hitObstacle,
                enemies: hitEnemies,
                props: hitProps
            };
        }
        function applyLaserPulse185(p, w, trace, damageScale, rampProgress, isDirectHold) {
            var mult = w.id === 'crimsonLaser'
                ? crimsonAttackSpeedBonus185(p)
                : (1 + 1.2 * clamp(rampProgress == null ? 0 : rampProgress, 0, 1));
            var rawBase = base(p, w, damageScale == null ? 1 : damageScale) * mult;
            var silent = false;
            for (var i = 0; i < trace.enemies.length; i++) {
                var e = trace.enemies[i];
                if (!e || e.dead) continue;
                var crit = critical(p);
                var dealt = rawBase * (crit ? GAME_DATA.game.combat.criticalMultiplier : 1);
                if (w.id === 'cobaltLaser' && (rampProgress || 0) >= 0.5) {
                    e.fieldSlow = Math.min(e.fieldSlow || 1, (rampProgress || 0) >= 0.95 ? 0.55 : 0.75);
                }
                damageEnemy(e, dealt, {
                    sourceId: w.id,
                    direct: !!isDirectHold,
                    weaponEffect: true,
                    crit: crit,
                    knockback: w.id === 'cobaltLaser' ? (0.5 + 1.1 * (rampProgress || 0)) : 0.75,
                    angle: trace.angle,
                    silent: silent
                });
            }
            for (var pi = 0; pi < trace.props.length; pi++) {
                hitBiomeProp(trace.props[pi], w);
            }
            return trace.enemies.length > 0 || trace.props.length > 0;
        }

        /* Floating / Echo / Direct single-pulse handlers for Crimson & Cobalt Lasers */
        runtime.defineWeaponHandler('crimsonLaser185', {
            attack: function (p, w, c) {
                c = c || {};
                var a = c.angle == null ? p.angle : c.angle;
                var muzzle = laserMuzzleDistance185(w, !!c.floating);
                var sx = p.x + Math.cos(a) * muzzle, sy = p.y + Math.sin(a) * muzzle;
                var trace = traceLaserBeam185(sx, sy, a, timings.laserRange, 10);
                applyLaserPulse185(p, w, trace, c.power || 1, 1, !c.floating && !c.echo);
                addBeam(sx, sy, trace.endX, trace.endY, w.color, 9);
                addBeam(sx, sy, trace.endX, trace.endY, '#ffffff', 3);
                addRing(trace.endX, trace.endY, w.color, 24, 2);
                return true;
            }
        });
        runtime.defineWeaponHandler('cobaltLaser185', {
            attack: function (p, w, c) {
                c = c || {};
                var a = c.angle == null ? p.angle : c.angle;
                var muzzle = laserMuzzleDistance185(w, !!c.floating);
                var sx = p.x + Math.cos(a) * muzzle, sy = p.y + Math.sin(a) * muzzle;
                var ramp = c.floating ? 0.45 : 0.5;
                var trace = traceLaserBeam185(sx, sy, a, timings.laserRange, 8 + 12 * ramp);
                applyLaserPulse185(p, w, trace, c.power || 1, ramp, !c.floating && !c.echo);
                addBeam(sx, sy, trace.endX, trace.endY, w.color, 11);
                addBeam(sx, sy, trace.endX, trace.endY, '#ffffff', 3.5);
                addRing(trace.endX, trace.endY, w.color, 26, 2);
                return true;
            }
        });

        function state(p,w) {
            if(!p||!w)return null;var map=channelStates.get(p);if(!map){map={};channelStates.set(p,map);}
            return map[w.id]||(map[w.id]={weapon:w,channelFrames:0,channeling:false,targetPositions:[],progress:0,tick:0,cooldownFrames:0,field:null,beam:null});
        }
        function cancelOtherChannels(p, keepId) {
            var map=channelStates.get(p);if(!map)return;
            for(var id in map){
                if(keepId&&id===keepId)continue;
                var s=map[id];
                if(!s.channeling&&!s.field&&!s.beam)continue;
                s.channelFrames=0;s.channeling=false;s.targetPositions.length=0;s.progress=0;s.tick=0;s.beam=null;
                if(s.field)s.field.dead=true;s.field=null;
            }
        }
        function cancel(p) {
            cancelOtherChannels(p, '');
        }
        function bound(p,w){
            var coneTargets=targets(p.x,p.y,780,4,p.angle,1.52,false);
            if(coneTargets.length>=4)return coneTargets;
            var allNear=targets(p.x,p.y,720,8,null,null,false);
            for(var bi=0;bi<allNear.length&&coneTargets.length<4;bi++){
                if(coneTargets.indexOf(allNear[bi])<0)coneTargets.push(allNear[bi]);
            }
            return coneTargets;
        }
        function updateLaserChannel185(p, w, holding, step) {
            cancelOtherChannels(p, w.id);
            var s = state(p, w);
            if (s && s.cooldownFrames > 0) {
                s.cooldownFrames = Math.max(0, s.cooldownFrames - step);
            }
            if (!holding || p.hp <= 0 || p.isDashing || p.weapon !== w) {
                var wasActive = s && s.channeling;
                cancel(p);
                if (wasActive && p === player && typeof updateWeaponHUD === 'function') updateWeaponHUD();
                return false;
            }
            var drain = (w.manaPerSecond || 4) * step / 60;
            if (p.mana + 1e-9 < drain || !p.spendMana(drain)) {
                cancel(p);
                if (p === player && typeof updateWeaponHUD === 'function') updateWeaponHUD();
                return false;
            }
            if (!s.channeling) {
                s.channeling = true;
                s.channelFrames = 0;
                /* Require holding through the pulse interval; never grant a free frame-1 pulse on click-spam */
                s.tick = 0;
                s.progress = w.id === 'cobaltLaser' ? 0 : 1;
                p.beginAttackAnimation(w, 1);
                castFlash(p, w, p.angle);
            }
            s.channelFrames += step;
            if ((s.cooldownFrames || 0) <= 0) {
                s.tick += step;
            }
            p.attackAnim = Math.max(p.attackAnim, 8);
            if (w.id === 'cobaltLaser') {
                s.progress = clamp(s.channelFrames / timings.laserRamp, 0, 1);
            } else {
                s.progress = 1;
            }
            var beamRadius = w.id === 'cobaltLaser' ? (8 + 12 * s.progress) : 10;
            var muzzle = laserMuzzleDistance185(w, false);
            var sx = p.x + Math.cos(p.angle) * muzzle, sy = p.y + Math.sin(p.angle) * muzzle;
            var trace = traceLaserBeam185(sx, sy, p.angle, timings.laserRange, beamRadius);
            s.beam = trace;
            while (s.tick >= timings.laserTick) {
                s.tick -= timings.laserTick;
                s.cooldownFrames = timings.laserTick;
                w.shots++;
                applyLaserPulse185(p, w, trace, 1, s.progress, true);
                if (trace.hitObstacle || trace.enemies.length) {
                    addParticles(trace.endX, trace.endY, w.color, 1, 1.8);
                }
                p.releasePrimedMemory();
                if (p === player && typeof updateWeaponHUD === 'function') updateWeaponHUD();
            }
            return true;
        }
        function updateChannel(p,w,holding,step) {
            if(typeof w==="number"&&holding===undefined){step=w;holding=true;w=p&&p.weapon;}else if(typeof w==="boolean"&&step===undefined){step=holding==null?1:holding;holding=w;w=p&&p.weapon;}
            if (w && (w.id === 'crimsonLaser' || w.id === 'cobaltLaser')) {
                return updateLaserChannel185(p, w, holding, step);
            }
            cancelOtherChannels(p, w && w.id);
            var s=state(p,w);if(!holding||p.hp<=0||p.isDashing||p.weapon!==w){cancel(p);return false;}
            var victims=bound(p,w);
            if(!victims.length){
                s.channelFrames=Math.max(0,(s.channelFrames||0)-step*1.5);
                s.tick=Math.max(0,(s.tick||0)-step*1.5);
                s.progress=Math.min(1,s.channelFrames/75);
                if(s.channelFrames<=0)cancel(p);
                return false;
            }
            var drain=3*step/60;if(p.mana+1e-9<drain||!p.spendMana(drain)){cancel(p);return false;}
            if(!s.channeling){s.channeling=true;p.beginAttackAnimation(w,1);castFlash(p,w,p.angle);if(runtime.weaponAudio)runtime.weaponAudio.action('rrharall','channelStart',.68);}
            var rateMult=Math.max(1,p.attackRateMultiplier?p.attackRateMultiplier():1),cStep=step*rateMult;
            s.channelFrames+=cStep;s.tick+=cStep;s.progress=Math.min(1,s.channelFrames/75);
            p.attackAnim=Math.max(p.attackAnim||0,6);
            for(var vi=0;vi<victims.length;vi++){var victim=victims[vi],mark=s.targetPositions[vi]||(s.targetPositions[vi]={x:0,y:0,id:0,ref:null});mark.x=victim.x;mark.y=victim.y;mark.id=victim.id;mark.ref=victim;}s.targetPositions.length=victims.length;
            if(!s.field||s.field.dead||hazards.indexOf(s.field)<0)s.field=field('legendaryEye184',p.x,p.y,750,12,{weapon:w,color:w.color,progress:s.progress,targetPositions:s.targetPositions},4);
            s.field.x=p.x;s.field.y=p.y;s.field.life=12;s.field.progress=s.progress;s.field.targetPositions=s.targetPositions;s.field.owner=p;
            while(s.tick>=15){
                s.tick-=15;
                if(runtime.weaponAudio)runtime.weaponAudio.action('rrharall','channelPulse',.52);
                victims.forEach(function(e){
                    var crit=critical(p);
                    hit(e,base(p,w,1)*(crit?GAME_DATA.game.combat.criticalMultiplier:1),w,crit,{status:'curse'});
                    addRing(e.x,e.y,w.color,34+s.progress*24,2);
                });
            }
            if(s.channelFrames>=75){
                var crit=critical(p),scale=weaponLevelScale(w)*p.damageMultiplier()*(crit?GAME_DATA.game.combat.criticalMultiplier:1);
                if(runtime.weaponAudio)runtime.weaponAudio.action('rrharall','channelFinish',.92);
                victims.forEach(function(e,idx){
                    addDarkBloom(e.x,e.y,108,w.color);
                    addRing(e.x,e.y,idx===0?'#fff7bd':w.color,116,5);
                    hit(e,64*scale,w,crit,{status:'curse',knockback:12,angle:Math.atan2(e.y-p.y,e.x-p.x)});
                    bloom('eye',e.x,e.y,p.angle,92,'rrharall');
                });
                if(victims[0]){
                    explode(victims[0].x,victims[0].y,145,28*scale,true,w.color,'curse',false);
                }
                showToast("RRHAR'ALL VEILED DETONATION", '#d7a9ff');
                s.channelFrames%=75;s.tick=0;s.progress=0;w.shots++;p.releasePrimedMemory();
            }
            return true;
        }
        runtime.defineWeaponHandler('veiledEye184',{attack:function(p,w,c){
            c=c||{};var a=c.angle==null?p.angle:c.angle,victims=targets(p.x,p.y,700,3,a,1.45,false);
            if(!victims.length)victims=targets(p.x,p.y,650,3,null,null,false);
            victims.forEach(function(e){var crit=critical(p);hit(e,base(p,w,c.power||1)*(crit?GAME_DATA.game.combat.criticalMultiplier:1),w,crit,{status:'curse'});bloom('eye',e.x,e.y,a,42,'rrharall');});return victims.length>0;
        }});

        /* Field simulation hooks exposed cleanly so legendary-art-184.js registers unified update+draw models once. */
        var fieldMechanics = {
            legendaryLight184: function(f) {
                f.cleared+=clear(f.x,f.y,f.radius,Math.max(0,caps.lightClears-f.cleared));
                var due=Math.min(3,Math.floor(f.timer/24));while(f.ticks<due){f.ticks++;burstArea(f.x,f.y,f.radius,f.damage,f.weapon,f.crit,6);}
            },
            legendarySky184: function(f) {
                if(!f.lances&&f.timer>=timings.skyLances){f.lances=true;rayAngles(8,f.angle+Math.PI/8).forEach(function(a){
                    shot({x:f.x+Math.cos(a)*125,y:f.y+Math.sin(a)*125,angle:a+Math.PI,speed:18,damage:f.damage*.26,crit:f.crit,sourceId:f.weapon.id,weaponRef:f.weapon,color:'#e7e1b7',type:'heavenfallLance184',radius:4,life:18,pierce:1});});bloom('sky',f.x,f.y,f.angle,110,'heavenfallBallista');}
                if(!f.burst&&f.timer>=timings.skyBurst){f.burst=true;burstArea(f.x,f.y,f.radius,f.damage*.45,f.weapon,f.crit,6,{status:'shock',stun:8});clear(f.x,f.y,94,6);bloom('sky',f.x,f.y,0,94,'heavenfallBallista');}
            },
            legendaryGarden184: function(f,step) {
                targets(f.x,f.y,f.radius,caps.gardenTargets).forEach(function(e){var d=Math.hypot(e.x-f.x,e.y-f.y);if(d>22){var a=Math.atan2(f.y-e.y,f.x-e.x);e.kvx=(e.kvx||0)+Math.cos(a)*.18*step;e.kvy=(e.kvy||0)+Math.sin(a)*.18*step;}});
                var due=Math.min(3,Math.floor(f.timer/36));while(f.pulses<due){f.pulses++;clear(f.x,f.y,f.radius,3);burstArea(f.x,f.y,f.radius,f.damage,f.weapon,f.crit,caps.gardenTargets);bloom('moon',f.x,f.y,0,f.radius,'moonGardenReliquary');}
            },
            legendaryEye184: function(f) {
                if(!f.owner||f.owner.hp<=0||!f.owner.weapon||f.owner.weapon.id!=='rrharall')f.dead=true;
            },
            legendaryChrono185: function(f) {
                targets(f.x,f.y,f.radius,8).forEach(function(e){e.fieldSlow=Math.min(e.fieldSlow||1,0.38);});
                for(var bi=0;bi<bullets.length;bi++){
                    var b=bullets[bi];if(b.dead||b.friendly)continue;
                    if(withinRadius(b.x,b.y,f.x,f.y,f.radius)){
                        b.vx*=0.92;b.vy*=0.92;
                    }
                }
                var due=Math.min(3,Math.floor(f.timer/38));
                while(f.chimes<due){
                    f.chimes++;
                    burstArea(f.x,f.y,f.radius,f.damage,f.weapon,f.crit,6,{chrono:true,stun:f.chimes===3?16:0});
                    if(f.chimes===3)clear(f.x,f.y,f.radius,4);
                    bloom('chrono',f.x,f.y,0,f.radius,'chronoPendulum');
                }
            }
        };

        runtime.legendary184={
            ids:ids.slice(),
            state:state,
            updateChannel:updateChannel,
            cancel:cancel,
            traceLaser:traceLaserBeam185,
            crimsonAttackSpeedBonus:crimsonAttackSpeedBonus185,
            caps:caps,
            timings:timings,
            baseDamage:base,
            bloom:bloom,
            fieldMechanics:fieldMechanics
        };
    });
}());
