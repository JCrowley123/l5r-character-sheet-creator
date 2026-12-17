'use strict';
// Phase 18 (Part H): the sheet's own Clan & School flow for the harness and probes (from the step 3.5 board's
// cards.cjs): Manage mode, the Clan & School pickers, Apply Family, Apply School, the confirm boxes accepted; and a
// reader for what the Equipment page holds.
const L=require('./lib.cjs');
const confirmIf=async p=>{await L.wait(250);const ok=p.locator('#appConfirmOk');if(await ok.isVisible().catch(()=>false)){await ok.click();await L.wait(250);}};
const pick=async(p,id,label)=>{const v=await p.evaluate(([id,label])=>{const s=document.getElementById(id);const o=[...s.options].find(o=>o.textContent.trim()===label||o.value===label);return o?o.value:null;},[id,label]);
 if(v===null)throw new Error('no option '+label+' in '+id);await p.selectOption('#'+id,v);await L.wait(250);};
async function closeList(p){await p.evaluate(()=>{const v=document.getElementById('cl11View');if(v&&getComputedStyle(v).display!=='none'&&window.__L5R_TEST__.CL11.close)window.__L5R_TEST__.CL11.close();});}
async function apply(p,clan,family,school,opts){
 opts=opts||{};await L.mode(p,'management');await L.tab(p,'Clan & School');
 if(clan){await pick(p,'cfs_clan',clan);}
 if(family){await pick(p,'cfs_family',family);await p.click('#cfs_applyFamily');await confirmIf(p);}
 await pick(p,'cfs_school',school);await p.click('#cfs_applySchool');await confirmIf(p);await L.wait(300);await L.settle(p);
}
async function state(p){return p.evaluate(()=>{
 const T=window.__L5R_TEST__;const v=id=>(document.getElementById(id)||{}).value;
 return {weapons:[...document.querySelectorAll('#weaponsBody tr')].map(t=>({name:t.querySelector('.wp-name').value,on:t.dataset.oe175,skill:(t.querySelector('.wp-skill')||{}).value||'',notes:(t.querySelector('.wp-notes')||{}).value||''})),
  armour:T.AR177?JSON.parse(JSON.stringify(T.AR177.state)):null,
  items:[...document.querySelectorAll('#equipBody tr')].map(t=>({name:t.querySelector('.eq-name').value,qty:t.querySelector('.eq-qty').value,notes:t.querySelector('.eq-notes').value,school:t.dataset.schoolGranted||''})),
  koku:v('f_koku'),zeni:v('f_zeni'),receipt:v('f_outfit183')||'',tn:v('f_armorTN'),armorTotal:(document.getElementById('armorTNTotal')||document.getElementById('f_armorTNTotal')||{}).textContent||'',
  status:(document.getElementById('status')||{}).textContent||''};});}
module.exports={confirmIf,pick,closeList,apply,state};
// The creation wizard to a School (the step 3.5 board's flow): name, Clan card, Family card, School card.
async function wizardTo(p,name,clan,family,school){
 const next=async()=>{await p.waitForFunction(()=>!document.getElementById('cw112Next').disabled);await p.click('#cw112Next');await L.wait(150);};
 const card=async text=>{await p.locator('#cw112Body .cw112-card').filter({has:p.locator('.cw112-card-title',{hasText:new RegExp('^'+text.replace(/[[\]()]/g,'\\$&')+'$')})}).first().click();};
 await p.evaluate(()=>document.getElementById('cl11Toolbar').click());
 await p.click('#cl11Create');await p.waitForFunction(()=>!document.getElementById('cw112View').hidden);
 await p.fill('#cw112Name',name);await next();await card(clan);await next();await card(family);await next();await card(school);
 await p.waitForFunction(s=>window.__L5R_TEST__.CW112.appliedSchool()===s&&!window.__L5R_TEST__.CW112.busy,school);await L.wait(300);
 return {next,title:()=>p.evaluate(()=>document.getElementById('cw112Title').textContent)};
}
async function wizardStep(p,w,want,max){for(let i=0;i<(max||12)&&(await w.title())!==want;i++){
 // An open choice asks once: the second Next leaves it.
 const before=await w.title();await w.next();if((await w.title())===before)await w.next();}
 return w.title();}
module.exports.wizardTo=wizardTo;module.exports.wizardStep=wizardStep;
