'use strict';
// Read-only: each Advanced School's special requirements and each gapped Path's requires, from today's live sheet.
const C=require('./common.cjs');const {fs,path,chromium}=C;
(async()=>{const b=await chromium.launch();const {c,p}=await C.open(b,false,null,null);
 const r=await p.evaluate(()=>{const T=window.__L5R_TEST__;
  const adv=T.ADVANCED_SCHOOL_LIBRARY.map(e=>({name:e.name,special:e.special,requires:e.requires,narrative:(e.narrative||[]).map(n=>n.label||n)}));
  const names=['Asahina Fetishist','Tamori Warrior Priest','Yoritomo Sculptors','Asahina Fire Sculptors','Tortoise Guard','Tortoise Killer','Kitsune Artisan','Water Hammer Smith','Scorpion Weaponmaster','Imperial Observer'];
  const paths=T.ALTERNATE_PATH_LIBRARY.filter(e=>names.some(n=>e.name.indexOf(n)===0)).map(e=>({name:e.name,requires:e.requires,source:e.source}));
  return {adv,paths,gaze:(T.TECH_DESCRIPTIONS||{})['Gaze Into Shadow']||null};});
 fs.writeFileSync(process.argv[2],JSON.stringify(r,null,1));await c.close();await b.close();})().catch(e=>{console.error(e);process.exit(1);});
