'use strict';
// Phase 18 (Part H): walks the 18a device checklist's steps on a stage build and prints what the screen shows, so each
// check is worded from the screen. Run: sh run.sh rehearse.cjs <stage 2..7> <stage build>
const L=require('./lib.cjs'),F=require('./flow.cjs');
const n=Number(process.argv[2]),sheet=process.argv[3];
const txt=(p,sel)=>p.evaluate(s=>{const e=document.querySelector(s);return e?e.innerText.replace(/\n+/g,' / '):'(none: '+s+')';},sel);
const eq=async p=>{await L.tab(p,'Equipment');return {equipped:await txt(p,'#oe175Equipped'),owned:await txt(p,'#oe175Owned'),armour:await txt(p,'#ar177Armour'),
 items:await p.evaluate(()=>[...document.querySelectorAll('#equipBody tr')].map(t=>t.querySelector('.eq-name').value+' ×'+t.querySelector('.eq-qty').value+' ['+t.querySelector('.eq-notes').value+']').join(' ; ')),
 koku:await p.evaluate(()=>document.getElementById('f_koku').value),zeni:await p.evaluate(()=>(document.getElementById('f_zeni')||{}).value)};};
const show=(k,v)=>console.log('== '+k+'\n'+(typeof v==='string'?v:JSON.stringify(v,null,1)));
const status=p=>p.evaluate(()=>(document.getElementById('statusMsg')||{}).textContent||'');
const check=p=>txt(p,'#validationReport');
(async()=>{const b=await L.chromium.launch();
try{
if(n===2){const {c,p}=await L.open(b,true,sheet,'kakitaOld');await L.mode(p,'management');show('equip',await eq(p));
 await p.locator('#ar177Armour button',{hasText:'+ Add Armour'}).click();await L.wait(300);
 show('add window',await txt(p,'#stanceInfoBody'));show('types',await p.evaluate(()=>[...document.querySelectorAll('.ar177-type option')].map(o=>o.textContent)));
 await p.selectOption('.ar177-type','Ashigaru');await L.wait(200);show('ashigaru',await txt(p,'#stanceInfoBody'));
 await p.fill('.ar177-name','Ashigaru Armor');await p.click('.ar177-save');await L.wait(300);
 await p.locator('#ar177Armour button',{hasText:'+ Add Armour'}).click();await L.wait(300);await p.selectOption('.ar177-type','Riding');await L.wait(200);show('riding',await txt(p,'#stanceInfoBody'));
 await p.fill('.ar177-name','Riding Armor');await p.click('.ar177-save');await L.wait(300);show('after add',await eq(p));
 await p.locator('#ar177Armour button',{hasText:/^Wear$/i}).click();await L.wait(300);show('wear riding',await eq(p));
 for(const s of ['Iaijutsu','Etiquette']){await L.tab(p,'Skills');const r=p.locator('#skillsBody tr').filter({has:p.locator('.sk-name',{hasText:''})});
  await p.evaluate(s=>{const r=[...document.querySelectorAll('#skillsBody tr')].find(t=>(t.querySelector('.sk-name')||{}).value===s);r.querySelector('.sk-roll').click();},s);
  await p.waitForSelector('#rollPreviewGo');await L.wait(300);show('preview '+s,await p.evaluate(()=>{const g=document.getElementById('rollPreviewGo');let e=g;for(let i=0;i<6&&e.parentElement;i++)e=e.parentElement;return e.innerText.replace(/\n+/g,' / ');}));
  await p.click('#rollPreviewCancel');await L.wait(300);}
 console.log('errors',p.errors);await c.close();}
if(n===3){const {c,p}=await L.open(b,true,sheet);
 const w=await F.wizardTo(p,'P18 Kakita Aiko','Crane','Kakita','Kakita Bushi');show('steps',await p.evaluate(()=>window.__L5R_TEST__.CW112.steps.map(s=>s.title)));
 await F.wizardStep(p,w,'Review');show('review',await txt(p,'#cw112Body'));show('finish btn',await txt(p,'#cw112Next'));
 await p.click('#cw112Next');await L.wait(800);show('after finish',await eq(p));
 for(const [cl,fa,sc] of [['Crab','Hida','Hida Bushi'],['Crane','Kakita','Kakita Bushi']]){
  if(sc==='Kakita Bushi'){await p.evaluate(()=>{const k=document.getElementById('f_koku');k.value='20';k.dispatchEvent(new Event('input',{bubbles:true}));});}
  await F.apply(p,cl,null,sc);show('status '+sc,await status(p));show('dialogs',p.dialogs.slice(-3));show('equip '+sc,await eq(p));}
 for(const [cl,sc,minor] of [['Lion','Lion Elite Spearmen [Bushi]'],['Crab','Kuni Shugenja'],['Minor Clan','Tsuruchi Archer [Bushi]','Mantis'],['Brotherhood of Shinsei','The Four Temples [Monk]']]){
  await L.mode(p,'management');await L.tab(p,'Clan & School');await F.pick(p,'cfs_clan',cl);
  if(minor){const o=await p.evaluate(()=>[...document.getElementById('cfs_minorClan').options].map(o=>o.textContent));show('minor options',o.slice(0,40));await F.pick(p,'cfs_minorClan',minor);}
  show('school options '+cl,await p.evaluate(()=>[...document.getElementById('cfs_school').options].map(o=>o.textContent).slice(0,30)));
  await F.pick(p,'cfs_school',sc);await p.click('#cfs_applySchool');await F.confirmIf(p);await L.wait(400);show('status '+sc,await status(p));show('equip '+sc,await eq(p));
  show('weapons card notes',await p.evaluate(()=>[...document.querySelectorAll('#weaponsBody tr')].map(t=>t.querySelector('.wp-name').value+' | '+((t.querySelector('.wp-notes')||{}).value||'')).join(' ; ')));}
 console.log('errors',p.errors);await c.close();}
if(n===4){const {c,p}=await L.open(b,true,sheet);
 const w=await F.wizardTo(p,'P18 Kakita Aiko','Crane','Kakita','Kakita Bushi');show('steps',await p.evaluate(()=>window.__L5R_TEST__.CW112.steps.map(s=>s.title)));
 await F.wizardStep(p,w,'Outfit');show('outfit',await txt(p,'#cw112Body'));show('select groups',await p.evaluate(()=>[...document.querySelectorAll('#cw112Body .wo184-select optgroup')].map(g=>g.label+'('+g.children.length+')').concat([...document.querySelectorAll('#cw112Body .wo184-select > option')].map(o=>o.textContent))));
 await w.next();await L.wait(200);show('after 1 next',(await w.title())+' | '+await txt(p,'#cw112Next')+' | '+await txt(p,'#cw112Reason'));
 await w.next();await L.wait(200);show('after 2 next',(await w.title())+' | '+await txt(p,'#cw112Body'));
 const back=await p.$('#cw112BackBtn');if(back){await back.click();await L.wait(300);}show('back to',await w.title());
 await p.selectOption('#cw112Body .wo184-select','w:Naginata');await L.wait(300);show('after pick',await txt(p,'#cw112Body'));
 await w.next();await L.wait(200);show('review',(await w.title())+' | '+await txt(p,'#cw112Body'));
 await p.click('#cw112Next');await L.wait(800);show('after finish',await eq(p));
 const w2=await F.wizardTo(p,'P18 Hiruma','Crab','Hiruma','Hiruma Scout [Bushi]').catch(e=>null);
 if(w2){await F.wizardStep(p,w2,'Outfit');show('hiruma scout',await txt(p,'#cw112Body'));}
 console.log('errors',p.errors);await c.close();}
if(n===5||n===7){const {c,p}=await L.open(b,true,sheet);
 const w=await F.wizardTo(p,'P18 Kakita Aiko','Crane','Kakita','Kakita Bushi');await F.wizardStep(p,w,'Outfit');
 if(n===7){await p.selectOption('#cw112Body .wo184-select','w:Naginata');await L.wait(300);}
 await F.wizardStep(p,w,'Review');show('review',await txt(p,'#cw112Body'));await p.click('#cw112Next');await L.wait(800);
 if(n===5){await L.mode(p,'management');await L.tab(p,'Identity');show('check manage',await check(p));await L.mode(p,'play');show('check play',await check(p));
  await L.mode(p,'management');await p.locator('.oc185-open').click();await L.wait(300);show('dialog',await txt(p,'#oc185Dialog'));
  await p.selectOption('#oc185Body .wo184-select','w:Naginata');await L.wait(300);show('dialog after',await txt(p,'#oc185Dialog'));await p.click('#oc185Done');await L.wait(300);show('check after',await check(p));show('equip',await eq(p));}
 if(n===7){await L.mode(p,'management');show('equip',await eq(p));await L.tab(p,'Advantages');
  await p.evaluate(()=>{const s=document.getElementById('disadvQuickAdd');s.value='Ruined City Survivor';s.dispatchEvent(new Event('change'));});await L.wait(300);
  show('rcs window',await txt(p,'#advConfigModalOverlay'));
  const pickIt=async v=>{await p.evaluate(v=>{const i=[...document.querySelectorAll('#advConfigGrid input[name="d45-choice"]')].find(x=>x.value===v);i.click();},v);await L.wait(150);await p.click('#advConfigConfirm');await L.wait(300);};
  await pickIt('Daisho');show('rcs step 2',await txt(p,'#advConfigModalOverlay'));await pickIt('Light Armor');await L.wait(300);show('after rcs',await eq(p));show('row',await p.evaluate(()=>{const d=[...document.querySelectorAll('#disadvList .entry')].find(e=>e.querySelector('.en-name').value==='Ruined City Survivor');return d?d.innerText.replace(/\n+/g,' / '):'';}));
  await p.evaluate(()=>window.__L5R_TEST__.openAdvConfigModal([...document.querySelectorAll('#disadvList .entry')].find(e=>e.querySelector('.en-name').value==='Ruined City Survivor')));await L.wait(300);
  show('rcs again',await txt(p,'#advConfigModalOverlay'));await pickIt('any 1 weapon');await pickIt('Sturdy Clothing');await L.wait(300);show('after again',await eq(p));show('row again',await p.evaluate(()=>{const d=[...document.querySelectorAll('#disadvList .entry')].find(e=>e.querySelector('.en-name').value==='Ruined City Survivor');return d?d.innerText.replace(/\n+/g,' / '):'';}));
  const del=await p.evaluate(()=>{const d=[...document.querySelectorAll('#disadvList .entry')].find(e=>e.querySelector('.en-name').value==='Ruined City Survivor');const x=d&&d.querySelector('.en-del,.btn-del,button[title*="Remove"],button[aria-label*="Remove"],button.del');if(x){x.click();return x.outerHTML.slice(0,120);}return 'no delete button: '+(d?d.innerHTML.slice(0,300):'');});show('delete',del);await F.confirmIf(p);await L.wait(400);show('after remove',await eq(p));}
 console.log('errors',p.errors);await c.close();}
if(n===6){const {c,p}=await L.open(b,true,sheet,'kakitaOld');await L.mode(p,'management');await L.tab(p,'Identity');show('check',await check(p));
 await p.locator('.so186-open').click();await L.wait(300);show('sort',await txt(p,'#so186Dialog'));
 await p.click('#so186Cancel');await L.wait(300);show('after cancel',await eq(p));
 await L.tab(p,'Identity');await p.locator('.so186-open').click();await L.wait(300);await p.selectOption('#so186Dialog .so186-select','w:Naginata');await p.click('#so186Done');await L.wait(400);
 show('after done',await eq(p));await L.tab(p,'Identity');show('check after',await check(p));
 // Already owned: a Katana first.
 const {c:c2,p:p2}=await L.open(b,true,sheet,'kakitaOld');await L.mode(p2,'management');
 await p2.evaluate(()=>{const T=window.__L5R_TEST__;T.OP183.addWeapon({key:'Katana',name:'Katana'});});await L.tab(p2,'Identity');
 await p2.locator('.so186-open').click();await L.wait(300);show('sort with katana',await txt(p2,'#so186Dialog'));
 console.log('errors',p.errors,p2.errors);await c.close();await c2.close();}
}catch(e){console.log('ERROR',e&&e.stack||e);}
await b.close();})();
