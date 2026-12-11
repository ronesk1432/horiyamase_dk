/* Responsive UX controller, weapon mastery overlay, touch control editor, and v1.8.2 panel scaling */

/* === src/ui/ux-and-mastery.js === */
/* Weapon mastery overlay and responsive UX controller */

/* --- src/ui/weapon-mastery.js --- */
/* Upgrade-only portrait reveal, animated stats and optional held evolution details. */
'use strict';
function installWeaponMasteryUI() {
    if(runtime.weaponMasteryUI)return runtime.weaponMasteryUI;
    var overlay=null,shell=null,selected='scattergun',previewLevel=1,previousLevel=null,
        returnFocus=null,pausedHere=false,previousReason='',levelUp=false,record=null,cancelTween=null,portraits=new Map(),animation={running:false,from:0,to:0,value:0,progress:0,frames:0};
    var labels={
        forge:['WEAPON FORGE','โรงตีอาวุธ'],levelUp:['LEVEL UP!','อาวุธเลื่อนระดับ!'],
        collection:['CLASSIC ARSENAL','อาวุธคลาสสิก'],close:['CLOSE','ปิด'],continue:['CONTINUE','ไปต่อ'],
        preview:['PREVIEW LEVEL','ดูตัวอย่างระดับ'],owned:['YOUR WEAPON','อาวุธของคุณ'],unowned:['NOT OWNED','ยังไม่มีอาวุธนี้'],
        damage:['ATTACK DAMAGE','พลังโจมตี'],interval:['ATTACK INTERVAL','จังหวะโจมตี'],magazine:['SHELLS','ความจุกระสุน'],mana:['MANA / CAST','มานาต่อการร่าย'],
        pellets:['PELLETS / SHOT','ลูกปรายต่อการยิง'],reach:['SWING REACH','ระยะฟัน'],
        evolution:['EVOLUTION PATH','เส้นทางวิวัฒนาการ'],first:['FIRST EVOLUTION','ขั้นแรก'],final:['FINAL FORM','ขั้นสุดท้าย'],
        active:['UNLOCKED','ปลดล็อกแล้ว'],unlock:['UNLOCKS AT','ปลดล็อกเมื่อถึง'],new:['NEW ABILITY','ความสามารถใหม่'],
        view:['VIEW WEAPON EVOLUTIONS','ดูวิวัฒนาการอาวุธ'],
        note:['Damage is per pellet or hit, before critical hits. Bars compare this weapon at Levels 1–5.','ความเสียหายต่อเม็ดหรือต่อครั้ง ก่อนคิดคริติคอล แถบแสดงพลังของอาวุธนี้ในช่วงระดับ 1–5'],
        leveling:['Shop duplicates raise weapon level. Evolutions unlock at Lv 3 and Lv 5.','ซื้ออาวุธซ้ำในร้านเพื่อเพิ่มระดับ ปลดล็อกวิวัฒนาการที่ระดับ 3 และ 5'],
        previewNote:['Preview only · your weapon is unchanged.','ตัวอย่างเท่านั้น · ไม่เปลี่ยนระดับอาวุธที่ใช้อยู่'],
        ready:['CHARGED','พร้อมเสริมพลัง'],base:['BASE FORM','ร่างเริ่มต้น']
    };
    function language(){return runtime.settings.language==='th'?'th':'en';}
    function l(key,lang){return(labels[key]||[key,key])[(lang||language())==='th'?1:0];}
    function node(tag,cls,text){var n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
    function owned(id){return player&&player.getWeapon?player.getWeapon(id):null;}
    function localized(value,lang){return value[lang]||value.en;}
    function number(value){return String(Math.round(value*100)/100);}
    function portraitArt(w){
        var key=[w.id,w.level,w.heldRenderer,w.color].join(':'),cached=portraits.get(key);
        var portrait=node('canvas','mastery-portrait-canvas');portrait.width=328;portrait.height=328;portrait.style.width='164px';portrait.style.height='164px';
        var pg=portrait.getContext('2d');pg.imageSmoothingEnabled=false;
        if(cached){pg.drawImage(cached,0,0);return portrait;}
        var renderer=runtime.weapons.heldRenderer(w),bounds=renderer&&renderer.bounds;
        if(bounds){
            var width=Math.max(1,bounds.maxX-bounds.minX),height=Math.max(1,bounds.maxY-bounds.minY),scale=Math.min(300/width,210/height),oldCtx=ctx;
            pg.save();pg.translate(164-(bounds.minX+bounds.maxX)*scale/2,155-(bounds.minY+bounds.maxY)*scale/2);pg.scale(scale,scale);
            try{ctx=pg;drawHeldWeapon(w,true);}finally{ctx=oldCtx;pg.restore();}
        }else{var original=createArtCanvas('weapon',w.id,w,64);pg.drawImage(original,14,14,300,300);}
        portraits.set(key,portrait);if(portraits.size>8)portraits.delete(portraits.keys().next().value);return portrait;
    }
    function button(text,cls,fn){var b=node('button',cls,text);b.type='button';b.addEventListener('click',fn);return b;}
    function appendCopy(parent,text){
        var pattern=/\b[A-Za-z]+\b/g,last=0,match;
        while((match=pattern.exec(text)))if(runtime.content.statusEffects[match[0].toLowerCase()]){
            parent.appendChild(document.createTextNode(text.slice(last,match.index)));
            parent.appendChild(node('span','dk-tone-damage',match[0]));last=pattern.lastIndex;
        }
        parent.appendChild(document.createTextNode(text.slice(last)));
    }
    function stageText(stage,lang){
        var p=node('p','mastery-stage-copy'),text=localized(stage.text,lang),last=0,match,re=/\{([A-Za-z]+)\}/g;
        while((match=re.exec(text))){
            if(match.index>last)appendCopy(p,text.slice(last,match.index));
            var key=match[1],path=stage.display&&stage.display[key],value=path?(typeof path==='string'?stage.config[path]*100:stage.config[path.path]/(path.format==='framesToSeconds'?60:path.format==='millisecondsToSeconds'?1000:1)):stage.config[key];
            p.appendChild(node('span','dk-tone-damage',number(value)));last=re.lastIndex;
        }
        appendCopy(p,text.slice(last));return p;
    }
    function stageCard(w,stage,index,lang,compact){
        var actual=owned(w.id),unlocked=actual&&actual.level>=stage.level,
            card=node('section','mastery-stage'+(previewLevel>=stage.level?' is-previewed':'')+(levelUp&&previousLevel<stage.level&&w.level>=stage.level?' is-new':''));
        card.dataset.stageLevel=stage.level;
        var head=node('div','mastery-stage-heading');head.appendChild(node('span','mastery-stage-number','0'+(index+1)));
        var names=node('div','mastery-stage-names');names.appendChild(node('small','mastery-eyebrow',l(index?'final':'first',lang)));
        names.appendChild(node('h3','mastery-name',stage.name));head.appendChild(names);
        head.appendChild(node('span','mastery-level-badge','LV '+stage.level));card.appendChild(head);
        card.appendChild(stageText(stage,lang));
        if(!compact)card.appendChild(node('p','mastery-stage-state',(card.classList.contains('is-new')?l('new',lang)+' · ':'')+(unlocked?l('active',lang):l('unlock',lang)+' LV '+stage.level)));
        return card;
    }
    function summary(id,lang,w,interactive){
        var def=WEAPON_DEFS[id],root=node('section','mastery-summary');
        root.setAttribute('data-i18n-ignore','');root.lang=lang;
        root.appendChild(node('h4','mastery-summary-title',l('evolution',lang)));
        def.evolutions.stages.forEach(function(stage,index){
            var entry=node('div','mastery-summary-stage');
            entry.appendChild(node('strong','mastery-summary-name','LV '+stage.level+' · '+stage.name));
            entry.appendChild(stageText(stage,lang));root.appendChild(entry);
        });

        return root;
    }
    function ensure(){
        if(overlay)return;
        overlay=node('div','mastery-overlay ui182-surface');overlay.id='weapon-mastery-overlay';overlay.hidden=true;overlay.setAttribute('data-i18n-ignore','');
        var backdrop=button('','mastery-backdrop',close);backdrop.tabIndex=-1;backdrop.setAttribute('aria-label',l('close'));overlay.appendChild(backdrop);
        shell=node('section','mastery-shell');shell.setAttribute('role','dialog');shell.setAttribute('aria-modal','true');shell.setAttribute('aria-labelledby','mastery-title');shell.tabIndex=-1;overlay.appendChild(shell);document.body.appendChild(overlay);
        window.addEventListener('keydown',function(e){
            if(overlay.hidden)return;e.stopImmediatePropagation();
            if(e.key==='Escape'){e.preventDefault();close();return;}
            if(e.key==='Tab'){var buttons=Array.prototype.slice.call(shell.querySelectorAll('button:not([disabled])')),first=buttons[0],last=buttons[buttons.length-1];
                if(e.shiftKey&&(document.activeElement===first||document.activeElement===shell)){e.preventDefault();last.focus();}
                else if(!e.shiftKey&&(document.activeElement===last||document.activeElement===shell)){e.preventDefault();first.focus();}}
        },true);
        window.addEventListener('keyup',function(e){if(!overlay.hidden)e.stopImmediatePropagation();},true);
        window.addEventListener('resize',fit);
    }
    function fit(){
        if(!shell||overlay.hidden)return;var scale=runtime.settings.uiScale||1;
        shell.style.zoom=String(scale);shell.style.width=(innerWidth<=620?370:860)+'px';
        shell.style.maxWidth=Math.max(180,(innerWidth-24)/scale)+'px';shell.style.maxHeight=Math.max(120,(innerHeight-24)/scale)+'px';
    }
    function render(){
        if(!record)return;if(cancelTween)cancelTween();
        var w=record.weapon,def=WEAPON_DEFS[w.id],lang=language();selected=w.id;previewLevel=w.level;previousLevel=record.before;levelUp=true;
        shell.textContent='';shell.lang=lang;
        var header=node('header','mastery-header'),head=node('div','');head.appendChild(node('p','upgrade-eyebrow',lang==='th'?'อัปเกรดสำเร็จ':'UPGRADE COMPLETE'));
        var title=node('h2','',l('levelUp'));title.id='mastery-title';head.appendChild(title);header.appendChild(head);
        var x=button('×','mastery-close',close);x.setAttribute('aria-label',l('close'));header.appendChild(x);shell.appendChild(header);
        var body=node('div','mastery-body'),portrait=node('div','upgrade-portrait');portrait.appendChild(portraitArt(w));
        var identity=node('div','upgrade-identity');identity.appendChild(node('h3','mastery-weapon-name',w.name));
        identity.appendChild(node('span','upgrade-levels','LV '+record.before+' → LV '+w.level));portrait.appendChild(identity);body.appendChild(portrait);
        var stat=node('section','upgrade-stat');stat.appendChild(node('p','upgrade-stat-label',l('damage')));
        var values=node('div','upgrade-values');values.appendChild(node('span','mastery-before',number(record.from)+' → '));
        var counter=node('strong','upgrade-counter dk-tone-damage',number(record.from));counter.setAttribute('aria-hidden','true');counter.setAttribute('data-ui-motion','');values.appendChild(counter);stat.appendChild(values);
        var announce=node('span','sr-only',l('damage')+' '+number(record.from)+' → '+number(record.to));stat.appendChild(announce);
        var meter=node('div','mastery-meter');meter.setAttribute('aria-hidden','true');var fill=node('span','');meter.appendChild(fill);stat.appendChild(meter);body.appendChild(stat);
        var stages=w.evolutions?w.evolutions.stages:[],fresh=stages.filter(function(s){return record.before<s.level&&w.level>=s.level;});
        if(fresh.length)fresh.forEach(function(stage){body.appendChild(stageCard(w,stage,stages.indexOf(stage),lang,false));});
        else body.appendChild(node('p','upgrade-note',lang==='th'?'พลังโจมตีเพิ่มขึ้นแล้ว':'Attack power increased.'));
        shell.appendChild(body);var footer=node('footer','mastery-footer');footer.appendChild(button(l('continue'),'menu-btn mastery-continue',close));shell.appendChild(footer);fit();
        if(runtime.uxNext && typeof runtime.uxNext.scaleText==='function')runtime.uxNext.scaleText(shell);shell.scrollTop=0;
        var max=Math.max(record.to,def.damage*weaponLevelScale({level:5})*record.multiplier)*1.05;
        animation.running=true;animation.from=record.from;animation.to=record.to;animation.value=record.from;animation.progress=0;animation.frames=0;
        var motion=runtime.uiMotion||installInterfaceMotion182();
        cancelTween=motion.tween(880,function(t){
            var value=record.from+(record.to-record.from)*t,step=record.to-record.from>=.3?.1:.01;
            var text=number(t===1?record.to:Math.min(record.to,Math.max(record.from,Math.round(value/step)*step)));if(counter.textContent!==text)counter.textContent=text;
            fill.style.transform='scaleX('+Math.min(1,Math.max(0,value/(max||1)))+')';
            animation.value=value;animation.progress=t;animation.frames++;
        },function(){animation.running=false;var text=number(record.to);if(counter.textContent!==text)counter.textContent=text;});
        motion.enter(shell);
    }
    function upgraded(w,before){
        if(!w||!WEAPON_DEFS[w.id]||!Number.isFinite(before)||!(w.level>before)||!player||player.getWeapon(w.id)!==w)return false;
        if(runtime.descriptions)runtime.descriptions.closeDetail();
        ensure();if(overlay.hidden){returnFocus=document.activeElement;pausedHere=!!(gameActive&&!gamePaused);previousReason=pauseReason;if(pausedHere){gamePaused=true;pauseReason='weapon-mastery';}resetInputState();}
        var mult=player.damageMultiplier();record={weapon:Object.assign({},w),before:before,multiplier:mult,from:w.damage*weaponLevelScale({level:before})*mult,to:w.damage*weaponLevelScale(w)*mult};
        overlay.hidden=false;render();shell.focus({preventScroll:true});if(runtime.uiAudio)runtime.uiAudio.play('upgrade');return true;
    }
    function close(){
        if(!overlay||overlay.hidden)return;if(cancelTween)cancelTween();animation.running=false;overlay.hidden=true;record=null;resetInputState();
        if(pausedHere){gamePaused=false;pauseReason=previousReason;lastTime=performance.now();}pausedHere=false;
        if(returnFocus&&returnFocus.isConnected)returnFocus.focus({preventScroll:true});returnFocus=null;
    }
    runtime.weaponMasteryUI={close:close,summary:summary,upgraded:upgraded,render:function(){if(overlay&&!overlay.hidden)render();},fit:fit,animation:animation};
    ensure();document.addEventListener('dk-language-change',function(){if(overlay&&!overlay.hidden)render();});
    return runtime.weaponMasteryUI;
}

/* --- src/ui/ux.js --- */
/* Layout and navigation only. Gameplay callbacks, settings IDs and saved values stay intact. */
(function (global) {
    'use strict';
    function installUXNext(options) {
        options = options || {};
        var runtime = options.runtime || global.DKRuntime, document = options.document || global.document;
        if (!runtime || !document) throw new Error('installUXNext needs the game runtime and document.');
        if (runtime.uxNext) return runtime.uxNext;
        var labels = [], tabs = [], refreshing = false, lastLocale = null, fontReady = false;
        var textRecords = new WeakMap(), textElements = new Set(), pendingText = new Set(), textQueued = false, textBatches = 0;
        var words = {
            gameplay:['Gameplay','การเล่น'], display:['Display','หน้าจอ'], audio:['Audio','เสียง'], language:['Language','ภาษา'],
            weapons:['Weapons','อาวุธ'], skills:['Skills','สกิล'], items:['Items','ไอเทม'], build:['Build','บิลด์'],
            stats:['YOUR STATS','ค่าสถานะของคุณ'], reset:['RESET ALL SETTINGS','คืนค่าเริ่มต้นทั้งหมด'],
            gameplayNote:['Aiming, health display and controls.','การเล็ง แถบเลือด และการควบคุม'],
            displayNote:['Camera, graphics and screen effects.','กล้อง กราฟิก และเอฟเฟกต์หน้าจอ'],
            audioNote:['Sound and volume.','เสียงและระดับความดัง'],
            languageNote:['Choose the language used throughout the game.','เลือกภาษาที่ใช้ในเกม'],
            inspectHint:['Select equipment to inspect. Actions appear in its details.','เลือกอุปกรณ์เพื่อดูรายละเอียดและคำสั่งใช้งาน'],
            close:['CLOSE','ปิด'], controls:['CONTROLS','การควบคุม'],
            inventoryTitle:['INVENTORY','อุปกรณ์'],inventoryNote:['Select gear to inspect and equip. Assign up to four floating weapons.','เลือกดูและสวมใส่อุปกรณ์ จัดอาวุธลอยได้สูงสุด 4 ช่อง'],
            shopNote:['Buy or upgrade equipment before the next wave.','เลือกซื้อและอัปเกรดอุปกรณ์ก่อนระลอกถัดไป'],
            uiScale:['UI SCALE','ขนาด UI'],uiScaleNote:['Resize menus and the HUD.','ปรับขนาดเมนูและแถบสถานะ ใช้ร่วมกันทั้งสองภาษา'],
            textScale:['TEXT SIZE','ขนาดตัวอักษร'],textScaleNote:['Change text size separately from the interface.','ปรับตัวอักษรแยกจากขนาดหน้าต่าง']
        };
        function lang() { return document.documentElement.lang === 'th' ? 'th' : 'en'; }
        function label(node, key) {
            if (!node) return node;
            node.setAttribute('data-i18n-ignore',''); labels.push({node:node,key:key});
            node.textContent = words[key][lang() === 'th' ? 1 : 0]; return node;
        }
        function element(tag, className) { var n = document.createElement(tag); if (className) n.className=className; return n; }
        function sectionNav(keys, prefix, root, panelRoot, onSelect) {
            var nav=element('nav','dk-section-nav'); nav.setAttribute('role','tablist');nav.dataset.tabGroup=prefix;
            var panels=[], buttons=[], selected=keys[0];
            keys.forEach(function(key){
                var button=label(element('button','dk-section-tab'),key), panel=element('section','dk-section-panel');
                button.type='button';button.id=prefix+'-tab-'+key;button.setAttribute('role','tab');button.setAttribute('aria-controls',prefix+'-panel-'+key);
                panel.id=prefix+'-panel-'+key;panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',button.id);panel.dataset.section=key;
                button.addEventListener('click',function(){select(key);});
                button.addEventListener('keydown',function(event){
                    var at=keys.indexOf(key), next=event.key==='ArrowRight'||event.key==='ArrowDown'?(at+1)%keys.length:event.key==='ArrowLeft'||event.key==='ArrowUp'?(at+keys.length-1)%keys.length:event.key==='Home'?0:event.key==='End'?keys.length-1:-1;
                    if(next>=0){event.preventDefault();select(keys[next]);buttons[next].focus();}
                });
                nav.appendChild(button);panelRoot.appendChild(panel);buttons.push(button);panels.push(panel);
            });
            function select(key){
                selected=key;keys.forEach(function(k,i){var active=k===key;buttons[i].setAttribute('aria-selected',String(active));buttons[i].tabIndex=active?0:-1;panels[i].hidden=!active;});
                if(onSelect)onSelect(key);
            }
            root.insertBefore(nav,root.firstChild);select(selected);
            var api={nav:nav,select:select,panels:panels,buttons:buttons,keys:keys,getSelected:function(){return selected;}};tabs.push(api);return api;
        }
        function groupSettings() {
            var grid=document.querySelector('#settings-screen .settings-grid');if(!grid||grid.dataset.uxGrouped)return;
            grid.dataset.uxGrouped='true';grid.classList.add('dk-settings-layout');
            var oldPanels=Array.prototype.slice.call(grid.children), content=element('div','dk-settings-content');
            grid.appendChild(content);
            var navigation=sectionNav(['gameplay','display','audio','language'],'dk-settings',grid,content);
            navigation.nav.classList.add('dk-settings-nav');
            var panels={};navigation.keys.forEach(function(key,i){
                var p=navigation.panels[i];p.classList.add('settings-panel','dk-settings-panel');
                var title=label(element('h3'),key),note=label(element('p','dk-panel-note'),key+'Note');p.appendChild(title);p.appendChild(note);panels[key]=p;
            });
            function moveRow(id, key) {
                var control=document.getElementById(id),row=control&&control.closest('.setting-row');
                if(row&&!panels[key].contains(row))panels[key].appendChild(row);
            }
            ['pc-autoaim-select','enemy-hp-select','customize-controls-btn','start-coins-input','open-run-setup-btn','sandbox-toggle-btn'].forEach(function(id){moveRow(id,'gameplay');});
            var previewCard=document.getElementById('graphics-preview-card');if(previewCard)panels.display.appendChild(previewCard);
            ['ui-color-mode-select','ui-space-mode-select','graphics-weapon-glow-select','graphics-weapon-grow-select','graphics-lighting-select','graphics-snow-select','graphics-ambient-select','graphics-glow-select','graphics-particles-select','graphics-trails-select','graphics-auras-select','graphics-dmgnum-select','graphics-fps-select','graphics-cache-select','weapon-graphics-default-select','settings-resolution-select','camera-distance-select','camera-follow-select','screen-shake-select','fullscreen-btn'].forEach(function(id){moveRow(id,'display');});
            ['sfx-volume-select','sound-toggle-btn'].forEach(function(id){moveRow(id,'audio');});
            moveRow('language-select','language');
            var wfxDetails=document.getElementById('weapon-fx-details');if(wfxDetails)panels.display.appendChild(wfxDetails);
            var graphics=grid.querySelector('.graphics-presets');if(graphics)panels.display.appendChild(graphics);
            var reset=document.getElementById('reset-settings-btn');
            if(reset){var row=reset.closest('.setting-row'),footer=element('div','dk-settings-reset');row.classList.add('dk-reset-row');label(reset,'reset');footer.appendChild(row);var actions=document.querySelector('#settings-screen .settings-actions');if(actions)actions.parentNode.insertBefore(footer,actions);else grid.parentNode.appendChild(footer);}
            oldPanels.forEach(function(panel){
                Array.prototype.slice.call(panel.querySelectorAll('.setting-row')).forEach(function(row){panels.gameplay.appendChild(row);});
                panel.remove();
            });
            var scroll=document.querySelector('#settings-screen .settings-shell');
            navigation.buttons.forEach(function(button){button.addEventListener('click',function(){
                if(scroll)scroll.scrollTop=0;
                if(panels.display&&!panels.display.hidden&&typeof startGraphicsPreview185==='function')startGraphicsPreview185();
            });});
        }
        function groupInventory() {
            var columns=document.querySelector('#inventory-screen .inventory-columns');if(!columns||columns.dataset.uxGrouped)return;
            columns.dataset.uxGrouped='true';columns.classList.add('dk-inventory-content');
            var oldColumns=Array.prototype.slice.call(columns.children), container=element('div','dk-inventory-panes');
            columns.appendChild(container);
            var navigation=sectionNav(['weapons','skills','items','build'],'dk-inventory',columns,container), panels={};
            navigation.keys.forEach(function(key,i){panels[key]=navigation.panels[i];panels[key].classList.add('dk-inventory-pane');});
            var groups=[['inventory-floating-slots','weapons'],['inventory-weapons','weapons'],['inventory-actives','skills'],['inventory-memories','skills'],['inventory-items','items'],['inventory-status','build'],['inventory-synergies','build']];
            groups.forEach(function(pair){
                var node=document.getElementById(pair[0]);if(!node)return;
                var heading=node.previousElementSibling;if(heading&&/^H[234]$/.test(heading.tagName))panels[pair[1]].appendChild(heading);
                panels[pair[1]].appendChild(node);
            });
            oldColumns.forEach(function(column){column.remove();});
        }
        var excluded = '[data-ui-art],#mobile-controls,#custom-shortcut-layer,#control-customize-overlay,.custom-control-editor';
        var surfaceSelector = '#settings-screen .settings-shell,#run-setup-screen .run-setup-shell,#room-screen .settings-shell,#waiting-screen .settings-shell,#inventory-screen .inventory-shell,#wiki-screen .wiki-shell,#sandbox-screen .wiki-shell,#shop-room-ui .shop-overlay-shell,#cache-screen .cache-shell,#trial-screen .trial-shell,#start-screen .v18-menu-shell,#start-screen .v18-menu-footer,.hud-top,.compact-equipment,.desktop-ui,#trial-tools,#toast,#wave-banner,.mastery-shell';
        var textScope = '.screen,#shop-room-ui,.hud-top,.compact-equipment,.desktop-ui,#trial-tools,#toast,#wave-banner,.dk-detail-overlay,.dk-keyword-popover,.mastery-overlay';
        function factor(value, low, high) {
            value = Number(value); if (!Number.isFinite(value)) return 1;
            if (value > 4) value /= 100;
            return Math.round(Math.max(low, Math.min(high, value)) * 100) / 100;
        }
        function eligible(node) {
            return node && node.nodeType === 1 && !node.matches('canvas,script,style,svg,path') && !node.closest(excluded) && !!node.closest(textScope);
        }
        function hasText(node) {
            return /^(BUTTON|INPUT|SELECT|TEXTAREA|OPTION)$/.test(node.tagName) || Array.prototype.some.call(node.childNodes,function(child){return child.nodeType===3&&child.nodeValue.trim();});
        }
        function sizeTexts(root, reset) {
            var candidates = new Set();
            if (reset) textElements.forEach(function(node){
                if(!node.isConnected){textElements.delete(node);return;}
                var record=textRecords.get(node);if(record){if(record.original)node.style.setProperty('font-size',record.original,record.priority);else node.style.removeProperty('font-size');}
            });
            function collect(node){
                if(node.nodeType===3)node=node.parentElement;
                if(!node||node.nodeType!==1)return;
                if(eligible(node)&&hasText(node)&&(reset||!textRecords.has(node)))candidates.add(node);
                node.querySelectorAll('*').forEach(function(child){if(eligible(child)&&hasText(child)&&(reset||!textRecords.has(child)))candidates.add(child);});
            }
            if(Array.isArray(root))root.forEach(collect);else if(root)collect(root);else document.querySelectorAll(textScope).forEach(collect);
            if(!candidates.size)return;
            var scale=factor(runtime.settings.textScale,.9,1.4), measurements=[];
            document.documentElement.style.setProperty('--dk-text-scale','1');
            candidates.forEach(function(node){
                var record=textRecords.get(node)||{original:node.style.getPropertyValue('font-size'),priority:node.style.getPropertyPriority('font-size')};
                var size=parseFloat(global.getComputedStyle(node).fontSize);if(!Number.isFinite(size))return;
                measurements.push({node:node,record:record,size:size});
            });
            measurements.forEach(function(item){
                item.record.base=item.size;item.node.style.setProperty('font-size','calc('+item.size+'px * var(--dk-text-scale))','important');
                textRecords.set(item.node,item.record);textElements.add(item.node);
            });
            document.documentElement.style.setProperty('--dk-text-scale',String(scale));
            if(reset||++textBatches%24===0)textElements.forEach(function(node){if(!node.isConnected)textElements.delete(node);});
        }
        function queueText(node) {
            if(node.nodeType===3){node=node.parentElement;if(node&&textRecords.has(node))return;}
            if(!node||!eligible(node)||node.closest('[data-ui-motion]'))return;
            var covered=false;pendingText.forEach(function(root){if(root===node||root.contains(node))covered=true;else if(node.contains(root))pendingText.delete(root);});if(covered)return;pendingText.add(node);
            if(textQueued)return;textQueued=true;
            Promise.resolve().then(function(){textQueued=false;var roots=Array.from(pendingText).filter(function(root){return root.isConnected;});pendingText.clear();if(roots.length)sizeTexts(roots,false);});
        }
        function availableWidth(node) {
            var parent=node.parentElement, style=global.getComputedStyle(parent), width=parent.clientWidth||global.innerWidth;
            return Math.max(180,width-(parseFloat(style.paddingLeft)||0)-(parseFloat(style.paddingRight)||0));
        }
        function fitSurfaces() {
            var scale=factor(runtime.settings.uiScale,.8,1.3);
            var vw=Math.max(320,global.innerWidth||document.documentElement.clientWidth||390);
            var vh=Math.max(240,global.innerHeight||document.documentElement.clientHeight||844);
            document.documentElement.style.setProperty('--dk-ui-scale',String(scale));
            document.documentElement.style.setProperty('--dk-vw',vw+'px');
            document.documentElement.style.setProperty('--dk-vh',vh+'px');
            if(document.body&&runtime.settings){
                document.body.dataset.uiColor=runtime.settings.uiColorMode||'default';
                document.body.dataset.uiSpace=runtime.settings.uiSpaceMode||'normal';
            }
            document.querySelectorAll('.screen,#shop-room-ui').forEach(function(s){
                s.style.zoom='';
            });
            var spaceMode=(runtime.settings&&runtime.settings.uiSpaceMode)||'normal';
            var pad=spaceMode==='ultra'?4:spaceMode==='compact'?8:vw<=760?12:16;
            var fullH=Math.max(240,Math.floor((vh-pad)/scale));
            var shopH=Math.max(240,Math.floor(vh/scale));
            document.querySelectorAll(surfaceSelector).forEach(function(node){
                if(node.closest(excluded))return;
                node.classList.add('dk-scale-surface');node.style.zoom=String(scale);
                if(node.classList.contains('hud-top')){node.style.width='100%';node.style.maxWidth='none';return;}
                if(node.classList.contains('mastery-shell')){if(runtime.weaponMasteryUI)runtime.weaponMasteryUI.fit();return;}
                var width=availableWidth(node)/scale;
                node.style.maxWidth=width+'px';
                if(node.matches('.wiki-shell,.trial-shell')){
                    node.style.height=fullH+'px';
                    node.style.minHeight=fullH+'px';
                    node.style.maxHeight=fullH+'px';
                } else if(node.matches('.shop-overlay-shell')){
                    node.style.height=shopH+'px';
                    node.style.minHeight=shopH+'px';
                    node.style.maxHeight=shopH+'px';
                } else if(node.matches('.settings-shell,.run-setup-shell,.inventory-shell')){
                    node.style.minHeight=fullH+'px';
                    node.style.maxHeight=fullH+'px';
                } else if(node.matches('.cache-shell')){
                    node.style.maxHeight=fullH+'px';
                }
            });
            document.querySelectorAll('#pause-screen > *,#game-over-screen > *').forEach(function(node){node.style.zoom=String(scale);node.style.maxWidth=(vw-24)/scale+'px';node.style.maxHeight=(vh-24)/scale+'px';});
            if(runtime.interface182)runtime.interface182.scalePanels();
            var panel=document.querySelector('.dk-detail-panel');
            if(panel){
                var mobile=global.matchMedia('(max-width:760px)').matches;
                panel.style.zoom='1';panel.style.transform=mobile?'scale('+scale+')':'translate(-50%,-50%) scale('+scale+')';
                panel.style.transformOrigin=mobile?'bottom left':'center';
                panel.style.width=mobile?(100/scale)+'%':'min(520px,'+((vw-32)/scale)+'px)';
                panel.style.maxWidth=(vw/scale)+'px';panel.style.maxHeight=(vh*(mobile?.88:1)-32)/scale+'px';
            }
        }
        function syncScaleInputs() {
            [['ui-scale',factor(runtime.settings.uiScale,.8,1.3)],['text-scale',factor(runtime.settings.textScale,.9,1.4)]].forEach(function(entry){
                ['input','range'].forEach(function(type){var node=document.getElementById(entry[0]+'-'+type);if(node)node.value=String(Math.round(entry[1]*100));});
            });
        }
        function setScale(value) {
            runtime.settings.uiScale=factor(value,.8,1.3);runtime.saveSettings();syncScaleInputs();fitSurfaces();return runtime.settings.uiScale;
        }
        function setTextScale(value) {
            runtime.settings.textScale=factor(value,.9,1.4);runtime.saveSettings();
            document.documentElement.style.setProperty('--dk-text-scale',String(runtime.settings.textScale));syncScaleInputs();fitSurfaces();return runtime.settings.textScale;
        }
        function addScaleControls() {
            var panel=document.getElementById('dk-settings-panel-display');if(!panel||document.getElementById('ui-scale-input'))return;
            [['ui-scale','uiScale','uiScaleNote',80,130,setScale],['text-scale','textScale','textScaleNote',90,140,setTextScale]].reverse().forEach(function(entry){
                var row=element('div','setting-row dk-scale-row'), copy=element('label'), strong=label(element('strong'),entry[1]), note=label(element('span'),entry[2]);
                copy.htmlFor=entry[0]+'-range';copy.appendChild(strong);copy.appendChild(note);row.appendChild(copy);
                var controls=element('div','dk-scale-controls'), range=element('input'), input=element('input'), percent=element('span');
                range.type='range';range.id=entry[0]+'-range';input.type='number';input.id=entry[0]+'-input';input.inputMode='numeric';
                [range,input].forEach(function(node){node.min=String(entry[3]);node.max=String(entry[4]);node.step='1';node.setAttribute('aria-label',words[entry[1]][lang()==='th'?1:0]);});
                percent.textContent='%';percent.setAttribute('aria-hidden','true');controls.appendChild(range);controls.appendChild(input);controls.appendChild(percent);row.appendChild(controls);
                range.addEventListener('input',function(){entry[5](Number(this.value)/100);});
                input.addEventListener('input',function(){var n=Number(this.value);if(this.value!==''&&n>=entry[3]&&n<=entry[4])entry[5](n/100);});
                input.addEventListener('change',function(){entry[5](this.value===''?1:Number(this.value)/100);});
                var anchorNode=document.getElementById('graphics-preview-card')||panel.querySelector('.dk-panel-note');panel.insertBefore(row,anchorNode?anchorNode.nextSibling:null);
            });
        }
        function localizeOwnLabels() {
            labels.forEach(function(record){if(record.node.isConnected){var copy=words[record.key][lang()==='th'?1:0];if(record.node.textContent!==copy)record.node.textContent=copy;}});
            tabs.forEach(function(group){var settings=group.nav.dataset.tabGroup==='dk-settings';group.nav.setAttribute('aria-label',lang()==='th'?(settings?'หมวดการตั้งค่า':'หมวดอุปกรณ์'):(settings?'Settings sections':'Inventory sections'));group.nav.setAttribute('aria-orientation',settings&&global.matchMedia('(min-width:761px)').matches?'vertical':'horizontal');});
            [['ui-scale','uiScale'],['text-scale','textScale']].forEach(function(entry){['input','range'].forEach(function(type){var node=document.getElementById(entry[0]+'-'+type);if(node)node.setAttribute('aria-label',words[entry[1]][lang()==='th'?1:0]);});});
        }
        function refresh() {
            if(refreshing)return;refreshing=true;
            try{
                groupSettings();groupInventory();addScaleControls();localizeOwnLabels();if(typeof global.installConfigurationIcons185==="function")global.installConfigurationIcons185();
                runtime.settings.uiScale=factor(runtime.settings.uiScale,.8,1.3);runtime.settings.textScale=factor(runtime.settings.textScale,.9,1.4);
                document.documentElement.style.setProperty('--dk-text-scale',String(runtime.settings.textScale));syncScaleInputs();fitSurfaces();
                if(!fontReady||lastLocale!==lang()){sizeTexts(null,true);fontReady=true;lastLocale=lang();}
            }finally{refreshing=false;}
        }
        function selftest() {
            var checks={settingsFourGroups:document.querySelectorAll('.dk-settings-panel').length===4,inventoryFourGroups:document.querySelectorAll('.dk-inventory-pane').length===4,
                classicGuideDetailPane:!!document.querySelector('#wiki-screen .wiki-body #wiki-detail'),classicShopStats:!!document.querySelector('#shop-room-ui .shop-main-layout>.shop-stats-panel'),
                scaleControlsPresent:!!document.getElementById('ui-scale-input')&&!!document.getElementById('text-scale-input'),
                uiScaleRange:document.getElementById('ui-scale-range').min==='80'&&document.getElementById('ui-scale-range').max==='130',
                textScaleRange:document.getElementById('text-scale-range').min==='90'&&document.getElementById('text-scale-range').max==='140',
                keyboardTabs:tabs.every(function(group){return group.buttons.filter(function(button){return button.tabIndex===0;}).length===1;}),
                cameraControlsRetained:!!document.getElementById('camera-distance-select'),
                canvasExcluded:!document.getElementById('gameCanvas').classList.contains('dk-scale-surface')&&!document.getElementById('gameCanvas').style.zoom,
                touchControlsExcluded:!document.getElementById('mobile-controls').style.zoom};
            return{pass:Object.keys(checks).every(function(key){return checks[key]===true;}),checks:checks};
        }
        document.body.classList.add('dk-grouped-menus');refresh();
        if(!runtime.uiHooks)runtime.uiHooks={settingsSync:[],hudText:null};
        runtime.uiHooks.settingsSync.push(refresh);
        var fitQueued=false;
        function scheduleFit(){if(fitQueued)return;fitQueued=true;requestAnimationFrame(function(){fitQueued=false;fitSurfaces();});}
        var observer=new global.MutationObserver(function(records){if(typeof gameActive!=='undefined'&&gameActive&&!gamePaused&&!inventoryOpen&&!shopMode&&!cacheMode)return;var panelAdded=false;records.forEach(function(record){if(record.target&&record.target.closest&&record.target.closest('#ui-layer'))return;record.addedNodes.forEach(function(node){queueText(node);if(node.nodeType===1&&(node.matches('.dk-detail-panel')||node.querySelector('.dk-detail-panel')))panelAdded=true;});});if(panelAdded)scheduleFit();});observer.observe(document.body,{childList:true,subtree:true});
        document.addEventListener('dk-language-change',refresh);
        global.addEventListener('resize',scheduleFit);
        global.addEventListener('orientationchange',scheduleFit);
        if(global.visualViewport)global.visualViewport.addEventListener('resize',scheduleFit);
        if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){sizeTexts(null,true);scheduleFit();});
        var api={version:'next',refresh:refresh,fit:fitSurfaces,setScale:setScale,setTextScale:setTextScale,test:selftest,
            selectSettingsSection:function(key){var group=tabs[0];if(group)group.select(key);},
            selectInventorySection:function(key){var group=tabs[1];if(group)group.select(key);}};
        runtime.ux=runtime.uxNext=api;
        return api;
    }
    global.installUXNext = installUXNext;
})(typeof window !== 'undefined' ? window : globalThis);

/* === src/ui/control-editor.js === */
/* Control geometry and shortcut routing. Existing native touch listeners retain
 * gameplay ownership; capture listeners intercept them only while editing. */
'use strict';
function installControlEditorNext(options) {
    options = options || {};
    var rt = options.runtime || runtime, doc = options.document || document;
    if (rt.controlEditor) return rt.controlEditor;
    var nativeIds = ['joystick-zone','fire-btn','switch-btn','ability-btn','dash-btn','sisu-reload-btn'];
    var nativeNames = {'joystick-zone':['Move stick','จอยเคลื่อนที่'],'fire-btn':['Fire button','ปุ่มยิง'],
        'switch-btn':['Swap button','ปุ่มสลับอาวุธ'],'ability-btn':['Ability button','ปุ่มสกิล'],
        'dash-btn':['Dash button','ปุ่มพุ่ง'],'sisu-reload-btn':['Reload button','ปุ่มรีโหลด']};
    var actions = {
        fire:{name:['Fire (hold)','ยิง (กดค้าง)'],hold:'fire'},
        dash:{name:['Dash','พุ่ง']}, ability:{name:['Ability (hold)','ใช้สกิล (กดค้าง)'],hold:'ability'},
        swap:{name:['Swap weapon','สลับอาวุธ']}, reload:{name:['Reload','รีโหลด']},
        inventory:{name:['Inventory','อุปกรณ์']}, pause:{name:['Pause','พักเกม']},
        settings:{name:['Settings','ตั้งค่า']}, guide:{name:['Field guide','คู่มือ']},
        autoAim:{name:['Toggle auto aim','เปิด/ปิดเล็งอัตโนมัติ']},
        weapon1:{name:['Weapon slot 1','อาวุธช่อง 1']},weapon2:{name:['Weapon slot 2','อาวุธช่อง 2']},
        weapon3:{name:['Weapon slot 3','อาวุธช่อง 3']},weapon4:{name:['Weapon slot 4','อาวุธช่อง 4']},
        skill1:{name:['Equip skill 1','เลือกสกิล 1']},skill2:{name:['Equip skill 2','เลือกสกิล 2']},skill3:{name:['Equip skill 3','เลือกสกิล 3']}
    };
    var bases = Object.create(null), customNodes = Object.create(null), selected = nativeIds[0];
    var held = new Map(), nativeHeld = {fire:new Set(),ability:new Set()}, drag = null, bannerDrag = null, session = null;
    var refreshing = false, resizeQueued = false, lastLanguage = '', serial = 0, lastNativeMetrics = '';
    var layer = doc.createElement('div'); layer.id = 'custom-shortcut-layer'; layer.hidden = true;
    doc.body.appendChild(layer);
    var banner = doc.getElementById('control-customize-banner');
    if (!banner) throw new Error('Control customization banner is missing');
    var glyphPaths = {
        move:'M12 3v18M3 12h18M8 7l4-4 4 4M8 17l4 4 4-4M7 8l-4 4 4 4M17 8l4 4-4 4',
        fire:'M4 10h11V6l6 6-6 6v-4H4zM5 18h5',
        dash:'M3 8h7M2 12h5M3 16h7M12 5l7 7-7 7M17 5l5 7-5 7',
        ability:'M13 2l-8 12h6l-1 8 9-13h-6z',
        swap:'M4 7h15l-4-4M20 17H5l4 4M19 7l-4 4M5 17l4-4',
        reload:'M19 8a8 8 0 1 0 1 8M19 3v6h-6',
        inventory:'M5 7h14v14H5zM8 7V5a4 4 0 0 1 8 0v2M9 11h6M9 15h6',
        pause:'M8 5v14M16 5v14',
        settings:'M9 4l1-2h4l1 2 3 2 2 1v4l-2 1-1 3-1 2h-4l-1-2-3-2-2-1V8l2-1zM15 10a3 3 0 1 0-6 0 3 3 0 0 0 6 0',
        guide:'M3 4h6l3 2 3-2h6v15h-6l-3 2-3-2H3zM12 6v15',
        autoAim:'M12 2v4M12 18v4M2 12h4M18 12h4M19 12a7 7 0 1 1-14 0 7 7 0 0 1 14 0M12 10v4M10 12h4',
        weapon:'M5 19l5-5M4 15l5 5M9 14l8-10 3-1-1 3-10 8',
        skill:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
        plus:'M12 5v14M5 12h14',minus:'M5 12h14',
        reset:'M5 8a8 8 0 1 1-1 8M5 3v6h6',
        close:'M6 6l12 12M18 6L6 18',check:'M5 12l5 5L20 7',
        chevron:'M6 9l6 6 6-6',undo:'M9 5L4 10l5 5M4 10h9a6 6 0 0 1 6 6'
    };
    function glyph(id) {
        var key=/^weapon/.test(id)?'weapon':/^skill/.test(id)?'skill':id;
        return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="'+(glyphPaths[key]||glyphPaths.autoAim)+'"/></svg>';
    }
    var footer=doc.getElementById('control-customize-actions');
    banner.classList.add('custom-control-editor');banner.setAttribute('data-i18n-ignore','');banner.setAttribute('aria-label','Control layout editor');
    banner.textContent='';
    var header=doc.createElement('header');header.className='control-editor-header';
    header.innerHTML='<span class="control-editor-drag-grip" aria-hidden="true">⋮⋮</span><strong id="control-editor-title"></strong><span class="control-editor-move-badge" id="control-editor-move-badge"></span><button type="button" id="control-editor-fold" aria-expanded="true" aria-controls="control-editor-content">'+glyph('chevron')+'</button>';
    banner.appendChild(header);
    var content=doc.createElement('div');content.id='control-editor-content';banner.appendChild(content);
    var panel = doc.createElement('section'); panel.id = 'control-editor-panel';
    panel.innerHTML = '<p class="control-editor-hint" id="control-editor-hint" hidden></p><div class="control-roster-heading"><label id="control-selected-label" for="control-editor-select"></label><span id="control-editor-count"></span></div><div id="control-editor-roster" class="control-editor-roster" role="group" hidden></div><select id="control-editor-select" aria-labelledby="control-selected-label"></select>' +
        '<section class="control-editor-inspector"><div class="control-inspector-heading"><div class="control-selected-identity"><strong id="control-selected-name"></strong><span id="control-selected-kind"></span></div><div class="control-editor-buttons"><button type="button" id="control-reset-selected"></button><button type="button" id="control-remove-button"></button></div></div>' +
        '<div class="control-editor-size"><label for="control-size-range" id="control-size-label"></label><div class="control-size-readout"><input id="control-size-number" type="number" min="50" max="200" step="5" inputmode="numeric" aria-label="Button size percent"><span>%</span></div><div class="control-size-slider"><button type="button" id="control-size-less">'+glyph('minus')+'</button><input id="control-size-range" type="range" min="50" max="200" step="5"><button type="button" id="control-size-more">'+glyph('plus')+'</button></div></div>' +
        '<label class="control-editor-field" id="control-action-field"><span id="control-action-label"></span><select id="control-action-select"></select></label></section>' +
        '<details class="control-editor-add" id="control-add-drawer"><summary><span>'+glyph('plus')+'<span id="control-add-label"></span></span><span class="control-add-capacity" id="control-add-capacity"></span>'+glyph('chevron')+'</summary><div class="control-add-body"><label for="control-add-action" id="control-add-action-label"></label><div><select id="control-add-action"></select><button type="button" id="control-add-button"></button></div><p id="control-add-hint" hidden></p></div></details>' +
        '<div class="control-editor-session"><p id="control-editor-status" role="status" aria-live="polite"></p><button type="button" id="control-revert-button">'+glyph('undo')+'<span></span></button></div>';
    content.appendChild(panel);content.appendChild(footer);
    var roster=doc.getElementById('control-editor-roster'),rosterKey='';
    var pick = doc.getElementById('control-editor-select'), range = doc.getElementById('control-size-range');
    var number = doc.getElementById('control-size-number'), actionPick = doc.getElementById('control-action-select');
    var addPick = doc.getElementById('control-add-action'), status = doc.getElementById('control-editor-status');
    function setting() { return rt.settings; }
    function thai() { return doc.documentElement.lang === 'th'; }
    function text(en,th) { return thai() ? th : en; }
    function actionName(id) { return actions[id] ? actions[id].name[thai()?1:0] : id; }
    function buttonLabel(id,size) {
        if (size<.75) {
            var small={fire:'F',dash:'D',ability:'E',swap:'Q',reload:'R',inventory:'I',pause:'Ⅱ',settings:'⚙',guide:'?',autoAim:'◎'};
            return small[id] || (/^weapon/.test(id)?'W'+id.slice(-1):'S'+id.slice(-1));
        }
        var short={fire:['FIRE','ยิง'],dash:['DASH','พุ่ง'],ability:['ABILITY','สกิล'],swap:['SWAP','สลับ'],reload:['RELOAD','รีโหลด'],
            inventory:['BAG','อุปกรณ์'],pause:['PAUSE','พัก'],settings:['SETTINGS','ตั้งค่า'],guide:['GUIDE','คู่มือ'],autoAim:['AUTO AIM','เล็งออโต้']};
        if(short[id])return short[id][thai()?1:0];
        if(/^weapon/.test(id))return (thai()?'อาวุธ ':'WEAPON ')+id.slice(-1);
        return (thai()?'สกิล ':'SKILL ')+id.slice(-1);
    }
    function nativeName(id) { return nativeNames[id] ? nativeNames[id][thai()?1:0] : id; }
    function shortcutSymbol(id) {
        var symbols={fire:'●',dash:'ϟ',ability:'✦',swap:'↻',reload:'R',inventory:'I',pause:'Ⅱ',settings:'⚙',guide:'?',autoAim:'◎'};
        return symbols[id]||(/^weapon/.test(id)?'W'+id.slice(-1):'S'+id.slice(-1));
    }
    function controlIcon(id) {
        var entry=getEntry(id),map={'joystick-zone':'move','fire-btn':'fire','switch-btn':'swap','ability-btn':'ability','dash-btn':'dash','sisu-reload-btn':'reload'};
        return entry?entry.action:map[id]||'autoAim';
    }
    function finite(value,fallback) { var n=Number(value); return Number.isFinite(n)?n:fallback; }
    function bound(value,min,max) { return Math.max(min,Math.min(max,value)); }
    function editing() { return !!controlsCustomizing; }
    function live() { return !!(gameActive && player && !gamePaused && !shopMode && !cacheMode && !inventoryOpen && !editing()); }
    function sizeFor(id,value) { return bound(finite(value,1),.5,id==='joystick-zone'?1.5:2); }
    function entries() {
        var seen=Object.create(null),list=Array.isArray(setting().customButtons)?setting().customButtons:[];
        return list.filter(function (entry) {
            if (!entry || !/^shortcut-[A-Za-z0-9_-]{1,48}$/.test(entry.id) || seen[entry.id] || !actions[entry.action]) return false;
            seen[entry.id]=true; return true;
        }).slice(0,12).map(function (entry) {
            return {id:entry.id,action:entry.action,x:bound(finite(entry.x,.5),0,1),y:bound(finite(entry.y,.7),0,1),size:sizeFor(entry.id,entry.size)};
        });
    }
    function getEntry(id) { return entries().find(function (entry) { return entry.id===id; }); }
    function writeEntries(list) { setting().customButtons=list.map(function (entry) { return Object.assign({},entry); }); }
    function save() { rt.saveSettings(); }
    function clone(value) { return JSON.parse(JSON.stringify(value)); }
    function nativePosition(id) {
        var entry=setting().controlLayout && setting().controlLayout[id] || {};
        return {x:finite(entry.x,0),y:finite(entry.y,0),size:sizeFor(id,entry.size)};
    }
    function storeNative(id,position) {
        if (!setting().controlLayout || typeof setting().controlLayout!=='object') setting().controlLayout={};
        setting().controlLayout[id]={x:finite(position.x,0),y:finite(position.y,0),size:sizeFor(id,position.size)};
    }
    function view() { return {width:window.innerWidth,height:window.innerHeight}; }
    function blockedRect() {
        if (!editing()) return null;
        var r=banner.getBoundingClientRect();
        return r.width&&r.height?{left:r.left-8,top:r.top-8,right:r.right+8,bottom:r.bottom+8}:null;
    }
    function clampBannerPosition(x, y, persist) {
        var v = view(), r = banner.getBoundingClientRect();
        var bw = r.width || Math.min(296, v.width - 12);
        var bh = r.height || 44;
        var margin = 6;
        var cx = Math.round(bound(finite(x, margin), margin, Math.max(margin, v.width - bw - margin)));
        var cy = Math.round(bound(finite(y, margin), margin, Math.max(margin, v.height - bh - margin)));
        banner.style.left = cx + 'px';
        banner.style.top = cy + 'px';
        banner.style.right = 'auto';
        banner.style.bottom = 'auto';
        banner.style.transform = 'none';
        banner.dataset.customPos = 'true';
        if (persist !== false && setting()) {
            setting().controlEditorPos = { x: cx, y: cy, vw: v.width, vh: v.height };
            save();
        }
        return { x: cx, y: cy };
    }
    function applySavedBannerPosition() {
        var v = view(), r = banner.getBoundingClientRect();
        var bw = r.width || Math.min(296, v.width - 12);
        var saved = setting() && setting().controlEditorPos;
        if (saved && Number.isFinite(Number(saved.x)) && Number.isFinite(Number(saved.y))) {
            var rx = saved.vw ? (Number(saved.x) / Math.max(1, Number(saved.vw))) * v.width : Number(saved.x);
            var ry = saved.vh ? (Number(saved.y) / Math.max(1, Number(saved.vh))) * v.height : Number(saved.y);
            return clampBannerPosition(rx, ry, false);
        }
        var defaultX = v.width <= 620 ? Math.round((v.width - bw) / 2) : Math.max(8, v.width - bw - 12);
        var defaultY = 8;
        return clampBannerPosition(defaultX, defaultY, false);
    }
    function resetBannerPosition() {
        if (setting()) delete setting().controlEditorPos;
        delete banner.dataset.customPos;
        applySavedBannerPosition();
    }
    function safeRect(left,top,width,height,avoidBanner) {
        var viewport=view(),margin=8,maxX=Math.max(margin,viewport.width-margin-width),maxY=Math.max(margin,viewport.height-margin-height);
        function clip(x,y) { return {x:bound(x,margin,maxX),y:bound(y,margin,maxY)}; }
        var point=clip(finite(left,margin),finite(top,margin));
        if (!avoidBanner) return point;
        var obstacle=blockedRect();
        function overlaps(p) { return obstacle && p.x<obstacle.right && p.x+width>obstacle.left && p.y<obstacle.bottom && p.y+height>obstacle.top; }
        if (!overlaps(point)) return point;
        var choices=[clip(point.x,obstacle.bottom),clip(point.x,obstacle.top-height),clip(obstacle.left-width,point.y),clip(obstacle.right,point.y)]
            .filter(function (p) { return !overlaps(p); });
        if (choices.length) {
            choices.sort(function (a,b) { return Math.hypot(a.x-point.x,a.y-point.y)-Math.hypot(b.x-point.x,b.y-point.y); });
            return choices[0];
        }
        return point;
    }
    function clampOffset(node,x,y) {
        var previous=node.style.translate;node.style.translate='0px 0px';
        var r=node.getBoundingClientRect();node.style.translate=previous;
        if (!r.width&&!r.height) return {x:Math.round(finite(x,0)),y:Math.round(finite(y,0))};
        var point=safeRect(r.left+finite(x,0),r.top+finite(y,0),r.width,r.height,false);
        return {x:Math.round(point.x-r.left),y:Math.round(point.y-r.top)};
    }
    function rememberBase(id,node) {
        if (bases[id]) return bases[id];
        var style=getComputedStyle(node),fallback=id==='joystick-zone'?118:id==='fire-btn'?76:id==='dash-btn'?58:54;
        return bases[id]={width:finite(parseFloat(style.width),fallback)||fallback,height:finite(parseFloat(style.height),fallback)||fallback,
            font:finite(parseFloat(style.fontSize),id==='sisu-reload-btn'?9:19),knob:50};
    }
    function applyNative() {
        nativeIds.forEach(function (id) {
            var node=doc.getElementById(id); if (!node) return;
            var base=rememberBase(id,node),size=nativePosition(id).size;
            node.style.width=base.width*size+'px';node.style.height=base.height*size+'px';
            node.style.fontSize=base.font*size+'px';node.style.boxSizing='border-box';
            if (id==='joystick-zone') {
                var knob=doc.getElementById('joystick-knob');if(knob){knob.style.width=base.knob*size+'px';knob.style.height=base.knob*size+'px';}
            }
        });
        nativeIds.forEach(function (id) {
            var node=doc.getElementById(id);if(!node)return;
            var entry=nativePosition(id),position=clampOffset(node,entry.x,entry.y);
            node.style.translate=position.x+'px '+position.y+'px';
            node.dataset.controlOffsetX=String(position.x);node.dataset.controlOffsetY=String(position.y);
            node.classList.toggle('control-editor-selected',editing()&&selected===id);
            if (editing() && id==='sisu-reload-btn') node.disabled=false;
        });
    }
    function rectObject(node) {
        var r=node.getBoundingClientRect();return {x:r.x,y:r.y,left:r.left,top:r.top,right:r.right,bottom:r.bottom,width:r.width,height:r.height};
    }
    function ownedSkills() { return player?Object.keys(player.activeSkills||{}).filter(function (id) { return player.activeSkills[id]>0 && ACTIVE_DEFS[id]; }):[]; }
    function available(action) {
        if (!player) return false;
        if (/^weapon[1-4]$/.test(action)) return !!player.inventory[Number(action.slice(-1))-1];
        if (/^skill[1-3]$/.test(action)) return !!ownedSkills()[Number(action.slice(-1))-1];
        if (action==='ability') return !!player.active;
        if (action==='swap') return player.inventory.filter(function (w) { return !(player.floatingSlots||[]).some(function (slot) { return slot&&slot.id===w.id; }); }).length>1;
        if (action==='reload') {
            var ammo=rt.combatControls19 && rt.combatControls19.ammo();
            return !!(player.reloadFirearm && ammo && !ammo.reloading && ammo.ammo<ammo.capacity);
        }
        return !!actions[action];
    }
    function perform(action) {
        if (!live() || !available(action)) return false;
        if (action==='dash') {
            var dx=joystick.active?joystick.x:(keys.d?1:0)-(keys.a?1:0),dy=joystick.active?joystick.y:(keys.s?1:0)-(keys.w?1:0);
            return player.requestDash ? player.requestDash(dx,dy) : false;
        }
        if (action==='swap') { player.switchWeapon();return true; }
        if (action==='reload') return !!player.reloadFirearm();
        if (action==='inventory') { openInventory();return true; }
        if (action==='pause') { togglePause();return true; }
        if (action==='settings') { openSettings('run');return true; }
        if (action==='guide') { openWiki('run');return true; }
        if (action==='autoAim') {
            setting().pcAutoAim=!setting().pcAutoAim;
            player.aimTargetId=null;player.aimLockAge=0;player.aimRetargetClock=0;
            save();syncSettingsUI();updateAvailability();return true;
        }
        if (/^weapon[1-4]$/.test(action)) { player.equipManual(player.inventory[Number(action.slice(-1))-1]);return true; }
        if (/^skill[1-3]$/.test(action)) return player.equipActiveSkill(ownedSkills()[Number(action.slice(-1))-1]);
        return false;
    }
    function syncHolds() {
        ['fire','ability'].forEach(function (key) {
            var down=false;held.forEach(function (value) { if(value.key===key)down=true; });
            buttons[key]=live()&&(down||nativeHeld[key].size>0);
        });
    }
    function releasePointer(pointerId) { if(held.delete(pointerId))syncHolds(); }
    function releaseAll() {
        held.clear();nativeHeld.fire.clear();nativeHeld.ability.clear();
        buttons.fire=false;buttons.ability=false;
    }
    function finishBannerDrag(event) {
        if (!bannerDrag || (event && event.pointerId !== undefined && event.pointerId !== bannerDrag.pointerId)) return;
        var ended = bannerDrag; bannerDrag = null;
        banner.classList.remove('is-dragging-panel');
        try { if (header.hasPointerCapture && header.hasPointerCapture(ended.pointerId)) header.releasePointerCapture(ended.pointerId); } catch(err) {}
    }
    header.addEventListener('pointerdown', function (event) {
        if (!editing()) return;
        if (event.target && event.target.closest && event.target.closest('button')) return;
        if (event.button !== undefined && event.button !== 0 && event.pointerType === 'mouse') return;
        event.preventDefault(); event.stopPropagation();
        var r = banner.getBoundingClientRect();
        bannerDrag = {
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            origX: r.left,
            origY: r.top
        };
        banner.classList.add('is-dragging-panel');
        safePointerCapture(header, event.pointerId);
    });
    header.addEventListener('pointermove', function (event) {
        if (!editing() || !bannerDrag || event.pointerId !== bannerDrag.pointerId) return;
        event.preventDefault(); event.stopPropagation();
        var nx = bannerDrag.origX + (event.clientX - bannerDrag.startX);
        var ny = bannerDrag.origY + (event.clientY - bannerDrag.startY);
        clampBannerPosition(nx, ny, true);
    });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (name) {
        header.addEventListener(name, function (event) {
            finishBannerDrag(event);
        });
    });

    function finishDrag(event) {
        if (!drag || (event && event.pointerId!==drag.pointerId)) return;
        var ended=drag;drag=null;
        try { if(ended.node.hasPointerCapture(ended.pointerId))ended.node.releasePointerCapture(ended.pointerId); } catch(err) {}
        save();syncPanel();
    }
    function bindEditing(id,node) {
        if (node.dataset.controlEditorBound) return;
        node.dataset.controlEditorBound='true';
        node.addEventListener('pointerdown',function (event) {
            if (!editing()) {
                if (nativeIds.indexOf(id)>=0 && !live()) { event.preventDefault();event.stopImmediatePropagation(); }
                return;
            }
            event.preventDefault();event.stopImmediatePropagation();
            if (drag || (event.button!==0 && event.pointerType==='mouse')) return;
            select(id);
            var r=node.getBoundingClientRect(),entry=getEntry(id),position=entry?null:nativePosition(id);
            drag={id:id,node:node,pointerId:event.pointerId,startX:event.clientX,startY:event.clientY,
                x:entry?r.left:finite(node.dataset.controlOffsetX,position.x),
                y:entry?r.top:finite(node.dataset.controlOffsetY,position.y),width:r.width,height:r.height,custom:!!entry};
            safePointerCapture(node,event.pointerId);
        },true);
        node.addEventListener('pointermove',function (event) {
            if (!editing() || !drag || drag.pointerId!==event.pointerId || drag.id!==id) return;
            event.preventDefault();event.stopImmediatePropagation();
            var x=drag.x+event.clientX-drag.startX,y=drag.y+event.clientY-drag.startY;
            if (drag.custom) {
                var point=safeRect(x,y,drag.width,drag.height,false),v=view();
                writeEntries(entries().map(function (entry) { return entry.id===id?Object.assign({},entry,{x:(point.x+drag.width/2)/v.width,y:(point.y+drag.height/2)/v.height}):entry; }));
            } else {
                var safe=clampOffset(node,x,y),position=nativePosition(id);
                storeNative(id,{x:safe.x,y:safe.y,size:position.size});
            }
            apply();
        },true);
        ['pointerup','pointercancel','lostpointercapture'].forEach(function (name) {
            node.addEventListener(name,function (event) {
                if (!editing()) return;
                event.preventDefault();event.stopImmediatePropagation();finishDrag(event);
            },true);
        });
        node.addEventListener('click',function (event) { if(editing()){event.preventDefault();event.stopImmediatePropagation();select(id);}else if(nativeIds.indexOf(id)>=0&&!live()){event.preventDefault();event.stopImmediatePropagation();} },true);
    }
    function bindNative() {
        nativeIds.forEach(function (id) {
            var node=doc.getElementById(id);if(!node)return;rememberBase(id,node);bindEditing(id,node);
            if(node.dataset.controlNativeHoldBound)return;node.dataset.controlNativeHoldBound='true';
            var key=id==='fire-btn'?'fire':id==='ability-btn'?'ability':null;if(!key)return;
            node.addEventListener('pointerdown',function(event){if(!editing())nativeHeld[key].add(event.pointerId);},true);
            ['pointerup','pointercancel','lostpointercapture'].forEach(function(name){node.addEventListener(name,function(event){nativeHeld[key].delete(event.pointerId);queueMicrotask(syncHolds);},true);});
        });
    }
    function makeCustom(entry) {
        var node=doc.createElement('button');node.type='button';node.id=entry.id;node.className='custom-shortcut-button';
        node.innerHTML='<span class="custom-shortcut-glyph" aria-hidden="true"></span><span class="custom-shortcut-caption"></span>';
        layer.appendChild(node);bindEditing(entry.id,node);var ignoreClickUntil=0;
        node.addEventListener('pointerdown',function (event) {
            if (editing()) return;
            event.preventDefault();event.stopPropagation();
            if (event.button!==0 && event.pointerType==='mouse')return;
            var current=getEntry(node.id);if(!current||!live()||!available(current.action))return;
            ignoreClickUntil=Date.now()+700;safePointerCapture(node,event.pointerId);
            if(actions[current.action].hold){held.set(event.pointerId,{key:actions[current.action].hold,node:node});syncHolds();}
            else perform(current.action);
        });
        ['pointerup','pointercancel','lostpointercapture'].forEach(function(name){node.addEventListener(name,function(event){releasePointer(event.pointerId);});});
        node.addEventListener('click',function(event){
            event.preventDefault();event.stopPropagation();
            if(editing()||Date.now()<ignoreClickUntil)return;
            var current=getEntry(node.id);if(current&&!actions[current.action].hold)perform(current.action);
        });
        node.addEventListener('keydown',function(event){
            if(event.key!==' '&&event.key!=='Enter')return;event.preventDefault();event.stopPropagation();
            if(event.repeat||editing())return;var current=getEntry(node.id);if(!current||!live()||!available(current.action))return;
            ignoreClickUntil=Date.now()+700;
            if(actions[current.action].hold){held.set('key-'+node.id,{key:actions[current.action].hold,node:node});syncHolds();}else perform(current.action);
        });
        node.addEventListener('keyup',function(event){if(event.key===' '||event.key==='Enter'){event.preventDefault();event.stopPropagation();releasePointer('key-'+node.id);}});
        node.addEventListener('blur',function(){releasePointer('key-'+node.id);});
        return node;
    }
    function renderCustom() {
        var list=entries(),ids=list.map(function(entry){return entry.id;});
        Object.keys(customNodes).forEach(function(id){if(ids.indexOf(id)<0){held.forEach(function(value,key){if(value.node.id===id)held.delete(key);});customNodes[id].remove();delete customNodes[id];syncHolds();}});
        list.forEach(function(entry){
            var node=customNodes[entry.id]||(customNodes[entry.id]=makeCustom(entry)),size=56*entry.size,v=view();
            node.dataset.action=entry.action;node.style.width=size+'px';node.style.height=size+'px';node.style.fontSize=19*entry.size+'px';
            var point=safeRect(entry.x*v.width-size/2,entry.y*v.height-size/2,size,size,false);
            node.style.left=point.x+'px';node.style.top=point.y+'px';
            node.classList.toggle('control-editor-selected',editing()&&selected===entry.id);
        });
    }
    var availabilityTimer = 0;
    function syncAvailabilityTimer(active, edit, count) {
        var needTimer = !doc.hidden && (edit || (active && count > 0));
        if (needTimer && !availabilityTimer) {
            availabilityTimer = setInterval(updateAvailability, 250);
        } else if (!needTimer && availabilityTimer) {
            clearInterval(availabilityTimer);
            availabilityTimer = 0;
        }
    }
    function updateAvailability() {
        var active=live(),edit=editing(),list=entries();
        layer.hidden=!(active||edit);
        syncAvailabilityTimer(active, edit, list.length);
        if(!active&&!edit){
            if(held.size||nativeHeld.fire.size||nativeHeld.ability.size)releaseAll();
            Object.keys(customNodes).forEach(function(id){if(!customNodes[id].disabled)customNodes[id].disabled=true;});
            return;
        }
        if (edit) {
            var metrics=nativeIds.map(function(id){var node=doc.getElementById(id);return node?node.offsetWidth+','+node.offsetHeight+','+node.style.display:'';}).join('|');
            if(metrics!==lastNativeMetrics){lastNativeMetrics=metrics;if(!refreshing)queueMicrotask(function(){if(!refreshing)apply();});}
        }

        if(!active&&(held.size||nativeHeld.fire.size||nativeHeld.ability.size))releaseAll();
        list.forEach(function(entry){var node=customNodes[entry.id];if(!node)return;
            var enabled=available(entry.action);node.disabled=!edit&&(!active||!enabled);
            var label=actionName(entry.action),copy=buttonLabel(entry.action,entry.size),font=Math.max(10,19*entry.size)+'px',pressed=entry.action==='autoAim'?String(!!setting().pcAutoAim):'false';
            var caption=node.querySelector('.custom-shortcut-caption'),icon=node.querySelector('.custom-shortcut-glyph');
            if(caption.textContent!==copy)caption.textContent=copy;
            if(icon.dataset.action!==entry.action){icon.dataset.action=entry.action;icon.textContent=shortcutSymbol(entry.action);}
            node.classList.toggle('is-small',entry.size<.75);
            if(node.style.fontSize!==font)node.style.fontSize=font;
            if(node.title!==label)node.title=label;if(node.getAttribute('aria-label')!==label)node.setAttribute('aria-label',label);if(node.getAttribute('aria-pressed')!==pressed)node.setAttribute('aria-pressed',pressed);
            node.classList.toggle('shortcut-unavailable',!enabled&&!edit);
        });
    }
    function syncPanel() {
        var language=thai()?'th':'en',oldAdd=addPick.value||'inventory';
        if(lastLanguage!==language){
            lastLanguage=language;
            doc.getElementById('control-editor-title').textContent=text('CONTROLS','ปุ่มควบคุม');
            var moveBadge=doc.getElementById('control-editor-move-badge');
            if(moveBadge)moveBadge.textContent=text('Drag to move','ลากเพื่อย้าย');
            doc.getElementById('control-editor-hint').textContent=text('Select a control, then drag it to move.','เลือกปุ่ม แล้วลากไปยังตำแหน่งที่ต้องการ');
            doc.getElementById('control-selected-label').textContent=text('Selected control','เลือกปุ่ม');
            doc.getElementById('control-size-label').textContent=text('Button size','ขนาดปุ่ม');
            doc.getElementById('control-action-label').textContent=text('Action','การทำงาน');
            doc.getElementById('control-add-label').textContent=text('Add shortcut','เพิ่มปุ่มลัด');
            doc.getElementById('control-add-action-label').textContent=text('Choose an action','เลือกการทำงาน');
            doc.getElementById('control-add-button').textContent=text('Add','เพิ่ม');
            doc.getElementById('control-add-hint').textContent=text('Your new button appears in a free space. Drag it into reach.','ปุ่มใหม่จะปรากฏในพื้นที่ว่าง ลากมาไว้ใกล้นิ้วได้เลย');
            doc.getElementById('control-remove-button').setAttribute('aria-label',text('Remove shortcut','ลบปุ่มลัด'));
            doc.getElementById('control-remove-button').textContent=text('Remove','ลบ');
            doc.getElementById('control-remove-button').title=text('Remove shortcut','ลบปุ่มลัด');
            doc.getElementById('control-reset-selected').setAttribute('aria-label',text('Reset this control','คืนค่าปุ่มนี้'));
            doc.getElementById('control-reset-selected').textContent=text('Reset','คืนค่า');
            doc.getElementById('control-reset-selected').title=text('Reset this control','คืนค่าปุ่มนี้');
            doc.getElementById('control-size-less').setAttribute('aria-label',text('Make button smaller','ย่อขนาดปุ่ม'));
            doc.getElementById('control-size-more').setAttribute('aria-label',text('Make button larger','ขยายขนาดปุ่ม'));
            doc.querySelector('#control-revert-button span').textContent=text('Undo','ย้อนกลับ');
            doc.getElementById('controls-reset-btn').textContent=text('Restore all','คืนค่าทั้งหมด');
            doc.getElementById('controls-done-btn').textContent=text('Save','บันทึก');
            banner.setAttribute('aria-label',text('Control layout editor','แก้ไขตำแหน่งปุ่มควบคุม'));
            roster.setAttribute('aria-label',text('Select a control','เลือกปุ่มควบคุม'));
            number.setAttribute('aria-label',text('Button size percent','ขนาดปุ่มเป็นเปอร์เซ็นต์'));
            [actionPick,addPick].forEach(function(selectNode){selectNode.textContent='';Object.keys(actions).forEach(function(id){var option=doc.createElement('option');option.value=id;option.textContent=actionName(id);selectNode.appendChild(option);});});
            addPick.value=oldAdd;
        }
        pick.textContent='';nativeIds.forEach(function(id){if(!doc.getElementById(id))return;var option=doc.createElement('option');option.value=id;option.textContent=nativeName(id);pick.appendChild(option);});
        entries().forEach(function(entry){var option=doc.createElement('option');option.value=entry.id;option.textContent=actionName(entry.action)+' · '+entry.id.slice(9);pick.appendChild(option);});
        if(nativeIds.indexOf(selected)<0&&!getEntry(selected))selected=nativeIds[0];pick.value=selected;
        var custom=getEntry(selected),size=custom?custom.size:nativePosition(selected).size,max=selected==='joystick-zone'?150:200;
        range.max=number.max=String(max);range.value=number.value=String(Math.round(size*100));
        range.style.setProperty('--control-fill',((size*100-50)/(max-50)*100)+'%');
        actionPick.disabled=!custom;actionPick.value=custom?custom.action:'';
        doc.getElementById('control-action-field').hidden=!custom;
        doc.getElementById('control-remove-button').hidden=!custom;
        doc.getElementById('control-remove-button').disabled=!custom;
        var count=entries().length,dirty=!!session&&(JSON.stringify(session.controlLayout)!==JSON.stringify(setting().controlLayout||{})||JSON.stringify(session.customButtons)!==JSON.stringify(entries()));
        doc.getElementById('control-add-button').disabled=count>=12;
        doc.getElementById('control-add-capacity').textContent=count+'/12';
        doc.getElementById('control-editor-count').textContent=text(count+' custom',count+' ปุ่มลัด');
        doc.getElementById('control-revert-button').disabled=!dirty;var sessRow=doc.querySelector('.control-editor-session');if(sessRow)sessRow.hidden=!dirty;
        doc.getElementById('control-size-less').disabled=size<=.5;
        doc.getElementById('control-size-more').disabled=size>=max/100;
        doc.getElementById('control-selected-name').textContent=custom?actionName(custom.action):nativeName(selected);
        doc.getElementById('control-selected-kind').textContent=custom?text('Custom','ปุ่มลัด'):text('Built-in','ปุ่มหลัก');
        doc.getElementById('control-editor-fold').setAttribute('aria-label',banner.classList.contains('is-collapsed')?text('Show editor','เปิดแผงแก้ไข'):text('Minimize editor','ย่อแผงแก้ไข'));
        status.textContent=dirty?text('Layout updated','แก้ไขตำแหน่งแล้ว'):text('Drag buttons or panel','ลากปุ่มหรือหน้าต่างนี้ได้');
        var nextKey=language+'|'+nativeIds.filter(function(id){return doc.getElementById(id);}).join(',')+'|'+entries().map(function(entry){return entry.id+':'+entry.action;}).join(',');
        if(nextKey!==rosterKey){
            rosterKey=nextKey;roster.textContent='';
            nativeIds.concat(entries().map(function(entry){return entry.id;})).forEach(function(id){
                if(nativeIds.indexOf(id)>=0&&!doc.getElementById(id))return;
                var entry=getEntry(id),chip=doc.createElement('button');chip.type='button';chip.className='control-roster-chip'+(entry?' is-custom':'');chip.dataset.controlId=id;
                var name=entry?actionName(entry.action):nativeName(id);
                chip.textContent=name;chip.title=name;chip.setAttribute('aria-label',name);roster.appendChild(chip);
            });
        }
        roster.querySelectorAll('button').forEach(function(chip){
            var active=chip.dataset.controlId===selected;chip.setAttribute('aria-pressed',String(active));
            if(active){var left=chip.offsetLeft-roster.offsetLeft;if(left<roster.scrollLeft)roster.scrollLeft=left;else if(left+chip.offsetWidth>roster.scrollLeft+roster.clientWidth)roster.scrollLeft=left+chip.offsetWidth-roster.clientWidth;}
        });
    }
    function apply() {
        if(refreshing)return;refreshing=true;
        try{applyNative();renderCustom();updateAvailability();}finally{refreshing=false;}
    }
    function refresh() { bindNative();syncPanel();apply(); }
    function select(id) {
        if(nativeIds.indexOf(id)<0&&!getEntry(id))return false;selected=id;apply();syncPanel();return true;
    }
    function setSize(id,value) {
        if(!Number.isFinite(Number(value)))return false;var size=sizeFor(id,value),entry=getEntry(id);
        if(entry)writeEntries(entries().map(function(current){return current.id===id?Object.assign({},current,{size:size}):current;}));
        else if(nativeIds.indexOf(id)>=0){var position=nativePosition(id);position.size=size;storeNative(id,position);}else return false;
        apply();save();syncPanel();return true;
    }
    function setAction(id,action) {
        if(!actions[action]||!getEntry(id))return false;releaseAll();
        writeEntries(entries().map(function(entry){return entry.id===id?Object.assign({},entry,{action:action}):entry;}));refresh();save();return true;
    }
    function newShortcutPosition() {
        var v=view(),size=56,margin=8,reserved=[],obstacle=blockedRect();
        nativeIds.forEach(function(id){var node=doc.getElementById(id);if(!node)return;var r=node.getBoundingClientRect();if(r.width&&r.height)reserved.push({left:r.left-4,top:r.top-4,right:r.right+4,bottom:r.bottom+4});});
        doc.querySelectorAll('.hud-top,.compact-equipment,#trial-tools').forEach(function(node){var r=node.getBoundingClientRect();if(r.width&&r.height&&getComputedStyle(node).display!=='none')reserved.push({left:r.left-5,top:r.top-5,right:r.right+5,bottom:r.bottom+5});});
        entries().forEach(function(entry){var node=customNodes[entry.id],r=node&&node.getBoundingClientRect();
            if(r&&r.width&&r.height)reserved.push({left:r.left-4,top:r.top-4,right:r.right+4,bottom:r.bottom+4});
            else{var side=56*entry.size,point=safeRect(entry.x*v.width-side/2,entry.y*v.height-side/2,side,side,true);reserved.push({left:point.x-4,top:point.y-4,right:point.x+side+4,bottom:point.y+side+4});}
        });
        function area(x,y,r){return Math.max(0,Math.min(x+size,r.right)-Math.max(x,r.left))*Math.max(0,Math.min(y+size,r.bottom)-Math.max(y,r.top));}
        var best=null,bestScore=Infinity;
        for(var y=margin;y+size<=v.height-margin;y+=64)for(var x=margin;x+size<=v.width-margin;x+=64){
            var score=reserved.reduce(function(total,r){return total+area(x,y,r);},0)+(obstacle?area(x,y,obstacle)*1000:0);
            if(score===0)return {x:(x+size/2)/v.width,y:(y+size/2)/v.height};
            if(score<bestScore){bestScore=score;best={x:x,y:y};}
        }
        var point=best||safeRect(v.width/2-size/2,v.height*.7-size/2,size,size,true);
        return {x:bound((point.x+size/2)/v.width,0,1),y:bound((point.y+size/2)/v.height,0,1)};
    }
    function addButton(action) {
        if(!actions[action])return null;var list=entries();if(list.length>=12)return null;
        var id;do{id='shortcut-'+(++serial);}while(list.some(function(entry){return entry.id===id;}));
        var point=newShortcutPosition(),entry={id:id,action:action,x:point.x,y:point.y,size:1};
        list.push(entry);writeEntries(list);selected=id;doc.getElementById('control-add-drawer').open=false;panel.scrollTop=0;refresh();save();return Object.assign({},entry);
    }
    function removeButton(id) {
        if(!getEntry(id))return false;writeEntries(entries().filter(function(entry){return entry.id!==id;}));
        if(drag&&drag.id===id)finishDrag();if(selected===id)selected=nativeIds[0];refresh();save();return true;
    }
    function resetSelected() {
        var entry=getEntry(selected);
        if(entry)writeEntries(entries().map(function(current){return current.id===selected?Object.assign({},current,{x:.5,y:.72,size:1}):current;}));
        else if(nativeIds.indexOf(selected)>=0){var layout=Object.assign({},setting().controlLayout||{});delete layout[selected];setting().controlLayout=layout;}else return false;
        refresh();save();return true;
    }
    function resetAll() { finishDrag();finishBannerDrag();releaseAll();setting().controlLayout={};setting().customButtons=[];resetBannerPosition();selected=nativeIds[0];refresh();save();return true; }
    function begin() {
        releaseAll();
        session={controlLayout:clone(setting().controlLayout||{}),customButtons:clone(entries())};
        banner.classList.remove('is-collapsed');content.hidden=false;
        doc.getElementById('control-editor-fold').setAttribute('aria-expanded','true');
        refresh();
        requestAnimationFrame(applySavedBannerPosition);
    }
    function end() { finishDrag();finishBannerDrag();releaseAll();session=null;syncPanel(); }
    function revert() { if(!session)return false;finishDrag();finishBannerDrag();releaseAll();setting().controlLayout=clone(session.controlLayout);writeEntries(session.customButtons);selected=nativeIds[0];refresh();save();return true; }
    function resizeEditor() {
        if(resizeQueued)return;resizeQueued=true;requestAnimationFrame(function(){resizeQueued=false;finishDrag();finishBannerDrag();if(editing())applySavedBannerPosition();apply();});
    }
    pick.addEventListener('change',function(){select(this.value);});
    roster.addEventListener('click',function(event){var chip=event.target.closest('button[data-control-id]');if(chip)select(chip.dataset.controlId);});
    doc.getElementById('control-size-less').addEventListener('click',function(){var entry=getEntry(selected)||nativePosition(selected);setSize(selected,entry.size-.05);});
    doc.getElementById('control-size-more').addEventListener('click',function(){var entry=getEntry(selected)||nativePosition(selected);setSize(selected,entry.size+.05);});
    doc.getElementById('control-editor-fold').addEventListener('click',function(){var folded=banner.classList.toggle('is-collapsed');content.hidden=folded;this.setAttribute('aria-expanded',String(!folded));syncPanel();if(editing()){var r=banner.getBoundingClientRect();clampBannerPosition(r.left,r.top,false);}apply();});
    range.addEventListener('input',function(){setSize(selected,Number(this.value)/100);});
    number.addEventListener('input',function(){var value=Number(this.value);if(this.value!==''&&value>=50&&value<=Number(this.max))setSize(selected,value/100);});
    number.addEventListener('change',function(){if(this.value==='')syncPanel();else setSize(selected,Number(this.value)/100);});
    actionPick.addEventListener('change',function(){setAction(selected,this.value);});
    doc.getElementById('control-add-button').addEventListener('click',function(){addButton(addPick.value);});
    doc.getElementById('control-remove-button').addEventListener('click',function(){removeButton(selected);});
    doc.getElementById('control-reset-selected').addEventListener('click',resetSelected);
    doc.getElementById('control-revert-button').addEventListener('click',revert);
    doc.addEventListener('keydown',function(event){
        if(!editing())return;
        event.stopImmediatePropagation();
        if(event.key==='Escape'){event.preventDefault();finishControlCustomization();return;}
        if(banner.contains(event.target))return;
        var changes={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},delta=changes[event.key];
        if(delta){event.preventDefault();var step=event.shiftKey?10:3,entry=getEntry(selected),node=doc.getElementById(selected);
            if(entry){var r=node.getBoundingClientRect(),point=safeRect(r.left+delta[0]*step,r.top+delta[1]*step,r.width,r.height,false),v=view();writeEntries(entries().map(function(current){return current.id===selected?Object.assign({},current,{x:(point.x+r.width/2)/v.width,y:(point.y+r.height/2)/v.height}):current;}));}
            else{var position=nativePosition(selected);position.x=finite(node.dataset.controlOffsetX,position.x)+delta[0]*step;position.y=finite(node.dataset.controlOffsetY,position.y)+delta[1]*step;var safe=clampOffset(node,position.x,position.y);storeNative(selected,{x:safe.x,y:safe.y,size:position.size});}
            apply();save();
        }else if(event.key==='Delete'){event.preventDefault();removeButton(selected);}
        else if(event.key==='+'||event.key==='='){event.preventDefault();var current=getEntry(selected)||nativePosition(selected);setSize(selected,current.size+.05);}
        else if(event.key==='-'){event.preventDefault();var current=getEntry(selected)||nativePosition(selected);setSize(selected,current.size-.05);}
        else if(['w','a','s','d','q','e','p','i',' ','Enter'].indexOf(event.key.toLowerCase())>=0)event.preventDefault();
    },true);
    doc.addEventListener('keyup',function(event){if(editing())event.stopImmediatePropagation();},true);
    window.addEventListener('pointerup',function(event){releasePointer(event.pointerId);finishBannerDrag(event);});
    window.addEventListener('pointercancel',function(event){releasePointer(event.pointerId);finishDrag(event);finishBannerDrag(event);});
    window.addEventListener('blur',function(){finishDrag();finishBannerDrag();releaseAll();});
    doc.addEventListener('visibilitychange',function(){if(doc.hidden){finishDrag();finishBannerDrag();releaseAll();}updateAvailability();});
    window.addEventListener('resize',resizeEditor);window.addEventListener('orientationchange',resizeEditor);
    var menuObserver=new MutationObserver(updateAvailability),observedMenus=new WeakSet();
    function observeMenus(){
        ['start-screen','pause-screen','settings-screen','inventory-screen','wiki-screen','shop-room-ui','cache-screen','sandbox-screen','trial-screen','run-setup-screen','game-over-screen','room-screen','waiting-screen'].forEach(function(id){
            var node=doc.getElementById(id);
            if(node&&!observedMenus.has(node)){observedMenus.add(node);menuObserver.observe(node,{attributes:true,attributeFilter:['style','class','hidden']});}
        });
    }
    observeMenus();
    new MutationObserver(function(){lastLanguage='';refresh();}).observe(doc.documentElement,{attributes:true,attributeFilter:['lang']});
    var api={version:1,actions:actions,addButton:addButton,removeButton:removeButton,setSize:setSize,setAction:setAction,select:select,
        resetSelected:resetSelected,resetAll:resetAll,refresh:refresh,apply:apply,bindNative:bindNative,clampOffset:clampOffset,
        moveBanner:clampBannerPosition,resetBannerPosition:resetBannerPosition,observeMenus:observeMenus,
        begin:begin,end:end,revert:revert,releaseAll:releaseAll,
        snapshot:function(){return {version:1,selected:selected,customizing:editing(),
            bannerRect:rectObject(banner),
            native:nativeIds.filter(function(id){return doc.getElementById(id);}).map(function(id){return Object.assign({id:id,rect:rectObject(doc.getElementById(id))},nativePosition(id));}),
            custom:entries().map(function(entry){var node=customNodes[entry.id];return Object.assign({},entry,{disabled:node?node.disabled:true,rect:node?rectObject(node):null});})};}};
    rt.controlEditor=api;refresh();return api;
}

/* === src/ui/interface-182.js === */
/* Interface motion and v1.8.2 panel scaling */

/* --- src/animations/interface-motion.js --- */
/* UI timing uses wall-clock time so reveals animate while the dungeon is paused. */
'use strict';
function installInterfaceMotion182(){
    if(runtime.uiMotion)return runtime.uiMotion;
    var reduced=window.matchMedia('(prefers-reduced-motion: reduce)'),stats={tweens:0,entries:0,presses:0};
    function tween(duration,update,complete){
        var frame=0,cancelled=false,start=performance.now();stats.tweens++;
        if(reduced.matches){update(1);if(complete)complete();return function(){};}
        update(0);
        function tick(now){if(cancelled)return;var t=Math.min(1,Math.max(0,(now-start)/duration));update(1-Math.pow(1-t,3));if(t<1)frame=requestAnimationFrame(tick);else if(complete)complete();}
        frame=requestAnimationFrame(tick);
        return function(){cancelled=true;cancelAnimationFrame(frame);};
    }
    function enter(node){
        if(!node||!node.animate)return;stats.entries++;
        node.animate(reduced.matches?[{opacity:.6},{opacity:1}]:[{opacity:0,transform:'translateY(12px) scale(.985)'},{opacity:1,transform:'translateY(0) scale(1)'}],{duration:reduced.matches?80:240,easing:'cubic-bezier(.2,.8,.2,1)'});
    }
    function press(node){
        if(!node||!node.animate||reduced.matches)return;stats.presses++;
        node.animate([{transform:'scale(1)',opacity:1},{transform:'scale(.975)',opacity:.9},{transform:'scale(1)',opacity:1}],{duration:130,easing:'ease-out'});
    }
    runtime.uiMotion={tween:tween,enter:enter,press:press,stats:stats,reduced:reduced};
    return runtime.uiMotion;
}

/* --- src/ui/interface-182.js --- */
/* Shared surfaces and interaction feedback. Main Menu and Shop retain their art/style. */
'use strict';
function installInterface182(){
    if(runtime.interface182)return runtime.interface182;
    installInterfaceMotion182();
    var ids=['settings-screen','run-setup-screen','room-screen','waiting-screen','inventory-screen','wiki-screen','sandbox-screen','trial-screen','pause-screen','game-over-screen','cache-screen'],visible=new WeakMap();
    ['wiki-screen','sandbox-screen'].forEach(function(id){
        var screen=document.getElementById(id),body=screen&&screen.querySelector('.wiki-body'),detail=screen&&screen.querySelector('.wiki-detail');if(!body||!detail||detail.parentElement&&detail.parentElement.classList.contains('reference-inspector'))return;
        var panel=document.createElement('details');panel.className='reference-inspector';panel.open=innerWidth>760;
        var summary=document.createElement('summary');summary.setAttribute('data-i18n-ignore','');panel.appendChild(summary);body.insertBefore(panel,body.firstChild);panel.appendChild(detail);
    });
    var arena=document.querySelector('#trial-screen .trial-arena-options');
    if(arena){var rules=document.createElement('details');rules.className='trial-options182';rules.open=innerWidth>760;
        var caption=document.createElement('summary');caption.setAttribute('data-i18n-ignore','');rules.appendChild(caption);arena.parentNode.insertBefore(rules,arena);rules.appendChild(arena);
        var checks=document.querySelector('#trial-screen .trial-check-options');if(checks)rules.appendChild(checks);
        var hint=document.getElementById('trial-catalog-hint');if(hint)rules.appendChild(hint);}
    var catalogControls=document.querySelector('#trial-screen .trial-catalog-controls');
    if(catalogControls){var bulk=document.createElement('details');bulk.className='trial-bulk182';
        var bulkTitle=document.createElement('summary');bulkTitle.setAttribute('data-i18n-ignore','');bulk.appendChild(bulkTitle);
        var bulkActions=document.createElement('div');bulkActions.className='trial-bulk-actions182';bulk.appendChild(bulkActions);
        ['.trial-selected-only','#trial-select-all','#trial-clear-selection'].forEach(function(selector){var action=catalogControls.querySelector(selector);if(action)bulkActions.appendChild(action);});catalogControls.appendChild(bulk);}
    var sandboxHeading=document.querySelector('#sandbox-screen .wiki-header>div'),waveLabel=document.getElementById('sandbox-wave-label');
    if(sandboxHeading&&waveLabel)sandboxHeading.appendChild(waveLabel);
    function copy(selector,en,th){var n=document.querySelector(selector);if(n){n.setAttribute('data-i18n-ignore','');n.textContent=runtime.settings.language==='th'?th:en;}}
    function labels(){var th=runtime.settings.language==='th';document.querySelectorAll('.reference-inspector>summary').forEach(function(n){n.textContent=th?'อุปกรณ์ที่เลือก':'Selected equipment';});
        var label=document.querySelector('#trial-screen .trial-options182>summary');if(label){label.setAttribute('data-i18n-ignore','');label.textContent=th?'สนามและตัวเลือก':'Arena & options';}
        copy('#sandbox-close-btn','Return','กลับ');copy('#sandbox-end-wave-btn','End wave','จบระลอก');copy('#sandbox-add-coins-btn','+ Coins','+ เหรียญ');copy('#sandbox-refill-btn','Refill','เติมให้เต็ม');copy('#sandbox-clear-shots-btn','Clear shots','ล้างกระสุน');
        var coins=document.getElementById('sandbox-add-coins-btn');if(coins)coins.setAttribute('aria-label',th?'เพิ่มเหรียญ':'Add coins');
        var back=document.getElementById('sandbox-close-btn');if(back)back.setAttribute('aria-label',th?'กลับไปเล่น':'Return to run');
        copy('#trial-screen .trial-heading p','Free loadouts · no records.','จัดชุดได้อิสระ ไม่บันทึกสถิติ');copy('#trial-search-clear','×','×');copy('#trial-screen .trial-bulk182>summary','Selection','จัดชุด');
        copy('#wiki-screen .wiki-header h2','FIELD GUIDE','คู่มือ');copy('#wiki-screen .wiki-header p','Equipment, enemies & dungeon rules.','ข้อมูลอุปกรณ์ ศัตรู และดันเจียน');
        [['weapon','Weapons','อาวุธ'],['item','Items','ไอเทม'],['enemy','Enemies','ศัตรู'],['active','Skills','สกิล']].forEach(function(entry){var button=document.getElementById('trial-tab-'+entry[0]);if(!button)return;button.setAttribute('data-i18n-ignore','');if(button.firstChild&&button.firstChild.nodeType===3)button.firstChild.nodeValue=(th?entry[2]:entry[1])+' ';});
    }
    labels();document.addEventListener('dk-language-change',labels);
    ['pause-screen','game-over-screen'].forEach(function(id){
        var screen=document.getElementById(id);if(!screen||screen.dataset.panel182)return;
        var panel=document.createElement('div');panel.className='interface-panel182';
        while(screen.firstChild)panel.appendChild(screen.firstChild);screen.appendChild(panel);screen.dataset.panel182='true';
    });
    function shown(screen){
        if(!screen||screen.hidden)return false;
        var d=screen.style.display;
        if(d==='none')return false;
        if(d)return true;
        return window.getComputedStyle(screen).display!=='none';
    }
    var trackedScreens=[];
    function registerScreens(){
        ids.concat(['start-screen','shop-room-ui']).forEach(function(id){
            var screen=document.getElementById(id);
            if(!screen||trackedScreens.indexOf(screen)>=0)return;
            trackedScreens.push(screen);
            if(ids.indexOf(id)>=0)screen.classList.add('ui182-surface');
            visible.set(screen,shown(screen));
            observer.observe(screen,{attributes:true,attributeFilter:['style','hidden','class']});
        });
        if(runtime.controlEditor&&typeof runtime.controlEditor.observeMenus==='function')runtime.controlEditor.observeMenus();
    }
    function syncActiveOverlayClass(){
        var anyOpen=false;
        for(var i=0;i<trackedScreens.length;i++){
            var s=trackedScreens[i];
            if(s.id==='waiting-screen'&&s.classList.contains('waiting-arena-peek'))continue;
            if(shown(s)){anyOpen=true;break;}
        }
        if(document.body)document.body.classList.toggle('dk-overlay-open',anyOpen);
    }
    function check(screen,skipSync){
        var now=shown(screen),before=visible.get(screen);visible.set(screen,now);
        if(!skipSync)syncActiveOverlayClass();
        if(now&&before===false){
            if(screen.id==='cache-screen')screen.scrollTop=0;
            if(runtime.uxNext&&typeof runtime.uxNext.fit==='function')runtime.uxNext.fit();
            runtime.uiMotion.enter(screen.firstElementChild);
            if(runtime.uiAudio)runtime.uiAudio.play('open');
        }
    }
    var observer=new MutationObserver(function(records){
        var seen=new Set();
        for(var i=0;i<records.length;i++){var t=records[i].target;if(!seen.has(t)){seen.add(t);check(t,true);}}
        syncActiveOverlayClass();
    });
    registerScreens();
    document.body.classList.add('interface182');
    syncActiveOverlayClass();
    document.addEventListener('click',function(e){
        var button=e.target&&e.target.closest&&e.target.closest('button,summary');if(!button||button.disabled)return;
        var catalog=button.closest('#wiki-grid,#sandbox-v18-grid');
        if(catalog){var inspector=catalog.parentElement.querySelector('.reference-inspector');if(inspector){inspector.open=true;if(innerWidth<=760)requestAnimationFrame(function(){inspector.scrollIntoView({block:'nearest',behavior:'smooth'});});}}
        if(runtime.uiMotion&&!button.closest('#start-screen,#shop-room-ui'))runtime.uiMotion.press(button);
        if(button.closest('.shop-buy-card')||button.id==='reroll-btn')return;
        var back=/close|back|return|continue|resume|cancel/.test(button.id+' '+button.className);
        if(runtime.uiAudio)runtime.uiAudio.play(back?'back':'click');
    },true);
    document.addEventListener('change',function(e){if(e.target&&e.target.matches&&e.target.matches('.ui182-surface select,.ui182-surface input'))if(runtime.uiAudio)runtime.uiAudio.play('click');},true);
    document.addEventListener('pointerover',function(e){
        if(e.pointerType!=='mouse')return;var button=e.target&&e.target.closest&&e.target.closest('button,summary');
        if(!button||button.disabled||button.contains(e.relatedTarget))return;if(runtime.uiAudio)runtime.uiAudio.play('hover');
    },true);
    var panels182=Array.prototype.slice.call(document.querySelectorAll('.interface-panel182'));
    function scalePanels(){
        var scale=runtime.settings.uiScale||1;
        for(var i=0;i<trackedScreens.length;i++){if(trackedScreens[i].style.zoom)trackedScreens[i].style.zoom='';}
        for(var j=0;j<panels182.length;j++){var panel=panels182[j];panel.style.zoom=String(scale);panel.style.maxWidth=(innerWidth-24)/scale+'px';panel.style.maxHeight=(innerHeight-24)/scale+'px';}
    }
    scalePanels();
    runtime.interface182={version:'1.8.2',font:'Ubuntu',thaiFont:'Noto Sans Thai',scalePanels:scalePanels,syncOverlayState:syncActiveOverlayClass,registerScreens:registerScreens};
}
