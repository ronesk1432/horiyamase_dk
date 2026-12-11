
/* All definitions and functions are loaded before installation. */
'use strict';
DKBoot.start();
applyCatalogs181();
registerAdvancedSkills181();

// Content recipe/rule installers run here, before the first frame.
registerMechanicRecipes181();
registerThrownContent181();
registerItemRuleContent181();
registerDeclarativeItemRules();
registerClassicEvolutions();
installHeritageForgedArt();
installHeritageForgedAudio();
installWeaponMasteryUI();
// Bilingual rules are already part of each content family definition.

if (typeof installDescriptionsNext === 'function') installDescriptionsNext({runtime:runtime,document:document,getPlayer:function(){return player;},weaponLevelScale:weaponLevelScale,createArtCanvas:createArtCanvas});

    init();
    v18InitMenus();
initializeI18n181();
if (runtime.descriptions) runtime.descriptions.refresh();
installInterface182();
if (typeof installUXNext === 'function') installUXNext({runtime:runtime,document:document});
if (typeof installControlEditorNext === 'function') installControlEditorNext({runtime:runtime,document:document});


