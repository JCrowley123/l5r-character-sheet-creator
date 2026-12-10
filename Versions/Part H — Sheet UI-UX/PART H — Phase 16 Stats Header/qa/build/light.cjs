'use strict';
// Phase 16 build probe (read only): light checks of 16.1-16.7 on phone and laptop, with pictures. Usage: run.sh light.cjs <out folder> [sheet]
const L=require('./lib.cjs');const {fs,path,chromium,settle,wait,tab,mode,open}=L;
const out=path.resolve(process.argv[2]);fs.mkdirSync(out,{recursive:true});const sheet=process.argv[3];
const {check,done}=L.checker();
(async()=>{
 const b=await chromium.launch();
 for(const dev of ['phone','laptop']){
  const {c,p}=await open(b,dev==='phone',sheet,'dense');await mode(p,'play');
  await p.evaluate(()=>{const s=document.getElementById('statusMsg');if(s)s.textContent='';});
  const T=()=>p.evaluate(()=>window.__L5R_TEST__);
  check(dev+' header+seams',await p.evaluate(()=>['SH161','TS162','QG163','IF164','CE165','SI166','WI167'].every(k=>window.__L5R_TEST__[k]&&window.__L5R_TEST__[k].installed)));
  check(dev+' QA hidden',await p.evaluate(()=>window.__L5R_TEST__.QG163.hidden()));
  // taps
  for(const [stat,page,focus] of [['void','Rings & Traits','Void Points'],['armor','Combat','Armor'],['wounds','Combat','Wounds'],['slots','Spell Slots','Spell Slots'],['initiative','Combat','Armor']]){
   await tab(p,'Skills');
   await p.locator(`.sh161-s[data-stat="${stat}"]`).click();
   await p.waitForFunction(()=>window.__L5R_TEST__.TS162.last,null,{timeout:8000}).catch(()=>{});
   await wait(500);
   const r=await p.evaluate(()=>({tab:window.__L5R_CAROUSEL__.getActiveTab().label,focus:(document.activeElement&&document.activeElement.textContent||'').trim().slice(0,40),open:document.getElementById('armorTnDetails').open,last:window.__L5R_TEST__.TS162.last}));
   check(`${dev} tap ${stat}`,r.tab===page&&r.focus.indexOf(focus)===0,r);
   await p.evaluate(()=>{window.__L5R_TEST__.TS162.last=null;document.activeElement&&document.activeElement.blur();});
  }
  // fight line
  await tab(p,'Combat');
  await p.evaluate(()=>{const t=document.getElementById('combatActiveToggle');if(!t.checked)t.click();});await wait(300);
  let fl=await p.evaluate(()=>{const e=document.querySelector('.if164-fight');return {shown:!!e&&!e.hidden&&e.getClientRects().length>0,text:e&&e.innerText};});
  check(dev+' fight line on',fl.shown&&/round 1/i.test(fl.text)&&/attack stance/i.test(fl.text),fl);
  await p.evaluate(()=>window.__L5R_TEST__.setCurrentStance('center'));await wait(200);
  await p.evaluate(()=>document.getElementById('btnNextRound').click());await wait(300);
  fl=await p.evaluate(()=>document.querySelector('.if164-fight').innerText);
  check(dev+' fight line follows',/round 2/i.test(fl)&&/center stance/i.test(fl),fl);
  await tab(p,'Skills');
  const clip=dev==='phone'?{x:0,y:0,width:390,height:280}:{x:0,y:0,width:1440,height:200};
  await p.screenshot({path:path.join(out,dev+'-fight.png'),clip});
  const h=await p.evaluate(()=>Math.round(document.getElementById('carTopbar').getBoundingClientRect().height));
  check(dev+' fight height',true,h);console.log(dev,'topbar in a fight',h);
  // combat i's
  await tab(p,'Combat');
  const iend=await p.evaluate(()=>['combatTnInfoBtn','combatAttackInfoBtn','si166StanceInfo'].map(id=>{const i=document.getElementById(id);const s=i.closest('summary');const a=i.getBoundingClientRect(),b=s.getBoundingClientRect();return {id,gap:Math.round(b.right-a.right),visible:a.width>0};}));
  check(dev+' i at end',iend.every(x=>x.visible&&x.gap<=24),iend);
  check(dev+' tile i hidden',await p.evaluate(()=>[...document.querySelectorAll('#stanceTiles .stance-info-btn')].every(e=>e.getClientRects().length===0)));
  await p.evaluate(()=>{const s=document.getElementById('stanceDetails');s.open=true;s.scrollIntoView({block:'center'});});await wait(200);
  const sumOpen=await p.evaluate(()=>document.getElementById('stanceDetails').open);
  await p.locator('#si166StanceInfo').click();await wait(300);
  const win=await p.evaluate(()=>({shown:document.getElementById('stanceInfoOverlay').style.display==='flex',items:document.querySelectorAll('.si166-stance').length,current:[...document.querySelectorAll('.si166-current')].map(e=>e.dataset.stance),details:document.getElementById('stanceDetails').open}));
  check(dev+' stance window',win.shown&&win.items===5&&win.current.join()==='center'&&win.details===sumOpen,win);
  await p.screenshot({path:path.join(out,dev+'-stances.png')});
  await p.evaluate(()=>document.getElementById('stanceInfoClose').click());
  await p.locator('#combatTnInfoBtn').click();await wait(200);
  check(dev+' formula window plain',await p.evaluate(()=>!document.getElementById('stanceInfoBody').classList.contains('si166-list')&&/Base TN/.test(document.getElementById('stanceInfoBody').textContent)));
  await p.evaluate(()=>document.getElementById('stanceInfoClose').click());
  await p.screenshot({path:path.join(out,dev+'-combat.png')});
  // wounds and initiative
  await p.evaluate(()=>{const e=document.getElementById('f_woundsTaken');e.value='20';e.dispatchEvent(new Event('input',{bubbles:true}));});await wait(200);
  const w=await p.evaluate(()=>{const T=window.__L5R_TEST__;const ini=T.getPreRollModifiers(T.makeRollContext(T.ROLL_KINDS.INITIATIVE,{traitValue:3,insightRank:2}));const sk=T.getPreRollModifiers(T.makeRollContext(T.ROLL_KINDS.SKILL||'skill',{skillName:'Kenjutsu'}));return {ini:ini.filter(m=>m.source==='wounds').length,sk:sk.filter(m=>m.source==='wounds').map(m=>m.totalDelta),seats:T.PREROLL_MODIFIER_REGISTRY.length,level:document.querySelector('.sh161-s[data-stat=wounds]').innerText};});
  check(dev+' wounds off initiative',w.ini===0&&w.sk.length===1&&w.sk[0]<0&&w.seats===7,w);
  check(dev+' errors',p.errors.length===0,p.errors);
  await c.close();
 }
 await b.close();done();
})().catch(e=>{console.error(e);process.exit(1);});
