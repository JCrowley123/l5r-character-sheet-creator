'use strict';
// Step 2 after Phase 15 (the stats header): every picture and value the board shows. Read-only: the live sheet is
// opened from the file with the dense test character (Release 15a A03's fixture) imported through the sheet's own
// Import; each "after" is drawn in this browser only (CSS and a few elements added to the page), never in a file.
// Usage: run.sh cards.cjs <out folder>
const C=require('./common.cjs');const {fs,path,os,chromium,sha,bytes,settle,wait,tab,mode,open,FIX}=C;
const out=path.resolve(process.argv[2]);fs.mkdirSync(out,{recursive:true});
const R={source_sha256:sha,bytes,captured_utc:new Date().toISOString(),measured:{},pictures:[],errors:[]};
const M=R.measured;
const BLUE='#1d4fd6';

// The import notice under the name row goes by itself once the player moves on (it is not there on the Combat page in
// the first probe); it is hidden in every picture, Now and After alike.
async function quiet(p){await p.evaluate(()=>{const t=document.querySelector('#carTopbar .toolbar');if(t)t.style.display='none';});await settle(p);}
async function page(p){return p.evaluate(()=>{const g=document.querySelector('.car-page:not([inert])');return {top:Math.round(g.getBoundingClientRect().y),h:g.clientHeight};});}
async function topbarH(p){return p.evaluate(()=>Math.round(document.getElementById('carTopbar').getBoundingClientRect().height));}
async function scrollPage(p,sel,offset){await p.evaluate(({sel,offset})=>{const g=document.querySelector('.car-page:not([inert])');const e=sel?g.querySelector(sel):null;
 g.scrollTop=e?Math.max(0,e.getBoundingClientRect().y-g.getBoundingClientRect().y+g.scrollTop-(offset||0)):0;},{sel,offset});await wait(250);}
async function shot(p,name,clip){const f=path.join(out,name+'.png');await p.screenshot(clip?{path:f,clip}:{path:f});R.pictures.push(name);}
async function outline(p,sel,on){await p.evaluate(({sel,on,BLUE})=>{document.querySelectorAll(sel).forEach(e=>{e.style.outline=on?`3px solid ${BLUE}`:'';e.style.outlineOffset=on?'3px':'';});},{sel,on,BLUE});}

// What Quick Access shows today, read from its own panel.
async function readStats(p){
 await p.locator('#quickAccessToggleBtn').click();await wait(300);
 const t=await p.evaluate(()=>document.getElementById('quickAccessPanel').innerText);
 await p.locator('#quickAccessCloseBtn').click();await wait(200);
 const S={text:t};
 const v=t.match(/VOID[\s\S]*?(\d+)\s*\/\s*(\d+)/i);S.void=v?[+v[1],+v[2]]:null;
 const sl=t.match(/SPELL SLOTS[^\n]*\n([\s\S]*?)\n\s*WOUNDS/i);
 if(sl){const pairs=[...sl[1].matchAll(/(\d+)\/(\d+)/g)].map(m=>[+m[1],+m[2]]);S.slots=[pairs.reduce((a,b)=>a+b[0],0),pairs.reduce((a,b)=>a+b[1],0)];S.slotPairs=pairs;}
 const w=t.match(/WOUNDS\s*\n([^\n]+(?:\n[^\n]+)?)\n\s*ARMOR TN/i);S.woundsLine=w?w[1].replace(/\s+/g,' ').trim():'';
 const parts=S.woundsLine.split(/\s+—\s+/);S.level=parts[0];S.penalty=/no tn penalty/i.test(parts[1]||'')?'':((parts[1]||'').match(/[−-]\s?\d+/)||[''])[0].replace(/\s/g,'').replace('-','−');
 S.armor=await p.evaluate(()=>document.getElementById('f_currentTN').value);
 S.init=await p.evaluate(()=>document.getElementById('f_initiative').value);
 S.score=await p.evaluate(()=>{const e=document.querySelector('.is4535-score');const m=e&&e.textContent.match(/(\d+)/);return m?m[1]:'';});
 return S;
}

// The header as proposed: on a phone the name and its buttons share one line and the five stats sit under it; on a
// laptop the stats sit in the name row's empty middle. In a fight one more line: the Round and the Stance.
async function drawHeader(p,S,o){
 o=o||{};
 await p.evaluate(({S,o})=>{
  const phone=innerWidth<700;
  const sec=document.querySelector('.section')||document.body;const scs=getComputedStyle(sec);
  const h1=document.getElementById('headerName');const serif=getComputedStyle(h1).fontFamily;
  const lab=document.querySelector('.car-tabbar [role=tab]');const sans=lab?getComputedStyle(lab).fontFamily:'sans-serif';
  const ink=getComputedStyle(h1).color;const soft=lab?getComputedStyle(lab).color:ink;
  const css=`
  .sh2-strip{display:flex;flex-direction:column;gap:4px;${phone?'padding:0':'flex:0 1 auto;margin:0 auto;padding:0 16px'}}
  .sh2-row{display:flex;gap:${phone?5:8}px}
  .sh2-tile{flex:${phone?'1 1 0':'0 0 auto'};${phone?'':'min-width:96px;'}min-width:0;min-height:40px;padding:3px ${phone?3:12}px;border:1px solid ${scs.borderTopColor};border-radius:8px;background:${scs.backgroundColor};color:${ink};
    display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;cursor:pointer;font:inherit;line-height:1.1;text-transform:none;letter-spacing:normal}
  .sh2-tile[data-stat=Wounds]{flex-grow:${phone?1.3:1}}
  .sh2-l{font-family:${sans};font-size:${phone?9:10}px;letter-spacing:.04em;text-transform:uppercase;color:${soft};white-space:nowrap}
  .sh2-v{font-family:${serif};font-size:${phone?16:18}px;font-weight:600;white-space:nowrap;text-transform:none;letter-spacing:normal}
  .sh2-v.sh2-hurt{color:#8f2e24}
  .sh2-v small{font-family:${sans};font-size:${phone?10:11}px;font-weight:600;margin-left:3px;color:#8f2e24}
  .sh2-fight{display:flex;align-items:center;gap:8px;font-family:${sans};font-size:${phone?11:12}px;letter-spacing:.07em;text-transform:uppercase;color:${ink};${phone?'':'justify-content:center'}}
  .sh2-fight b{color:#8f2e24;font-weight:700}
  .sh2-tile.sh2-press{box-shadow:inset 0 0 0 2px ${ink}}
  ${phone?`#carTopbar .titlebar{flex-wrap:nowrap!important;align-items:center!important;gap:6px!important}
  #carTopbar .titlebar>div:first-child{flex:1 1 auto;min-width:0}
  #headerName{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  body.car-active .car-topbar .titlebar{margin-bottom:5px!important;padding-bottom:5px!important}`:''}
  #quickAccessToggleBtn{display:none!important}`;
  let st=document.getElementById('sh2css');if(!st){st=document.createElement('style');st.id='sh2css';document.head.appendChild(st);}st.textContent=css;
  document.querySelectorAll('.sh2-strip').forEach(e=>e.remove());
  const strip=document.createElement('div');strip.className='sh2-strip';strip.setAttribute('role','group');strip.setAttribute('aria-label','Key stats');
  const row=document.createElement('div');row.className='sh2-row';strip.appendChild(row);
  const tiles=[['Void',`${S.void[0]} / ${S.void[1]}`],['Wounds',S.level],['Armor TN',S.armor],['Initiative',o.init||S.score||S.init]];
  if(S.slots&&!o.noSlots)tiles.push(['Spell slots',`${S.slots[0]} / ${S.slots[1]}`]);
  for(const [l,v] of tiles){const b=document.createElement('button');b.type='button';b.className='sh2-tile';b.dataset.stat=l;b.innerHTML=`<span class="sh2-l">${l}</span><span class="sh2-v${l==='Wounds'&&v!=='Healthy'?' sh2-hurt':''}">${v}</span>`;row.appendChild(b);}
  if(o.fight){const f=document.createElement('div');f.className='sh2-fight';f.innerHTML=`<b>In a fight</b><span>· Round ${o.fight.round}</span><span>· ${o.fight.stance} stance</span>`;strip.appendChild(f);}
  const tb=document.querySelector('#carTopbar .titlebar');
  if(phone)tb.after(strip);else tb.children[0].after(strip);
 },{S,o});
 await settle(p);await wait(150);
}
async function undrawHeader(p){await p.evaluate(()=>{document.querySelectorAll('.sh2-strip').forEach(e=>e.remove());const s=document.getElementById('sh2css');if(s)s.remove();});await settle(p);}

// One ring i like the sheet's own (a clone of Armor & TN's), put at the right end of a heading.
async function iAtEnd(p){
 await p.evaluate(()=>{
  for(const id of ['armorTnDetails','weaponsDetails']){const s=document.querySelector('#'+id+' > summary');const i=s&&s.querySelector('.bn15-i');if(!s||!i)continue;
   s.style.display='flex';s.style.alignItems='center';i.style.marginLeft='auto';}
 });await settle(p);
}
async function stanceOneI(p){
 await p.evaluate(()=>{
  const s=document.querySelector('#stanceDetails > summary');const proto=document.getElementById('combatTnInfoBtn');
  document.querySelectorAll('#stanceTiles .stance-info-btn').forEach(e=>e.style.display='none');
  if(s&&proto&&!s.querySelector('.sh2-stance-i')){const i=proto.cloneNode(true);i.id='';i.classList.add('sh2-stance-i');i.setAttribute('aria-label','Stance information');
   s.style.display='flex';s.style.alignItems='center';i.style.marginLeft='auto';s.appendChild(i);}
 });await settle(p);
}

async function setWounds(p,n){await p.evaluate(n=>{const e=document.getElementById('f_woundsTaken');e.value=String(n);e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));},n);await wait(300);}

(async()=>{
 const b=await chromium.launch();
 // ---------------- Phone ----------------
 {
  const {c,p}=await open(b,true,'dense');await mode(p,'play');await quiet(p);
  await tab(p,'Clan & School');await scrollPage(p,null);
  const S=await readStats(p);M.stats=S;await quiet(p);
  M.phone={now:{topbar:await topbarH(p),page:await page(p),titlebar:await p.evaluate(()=>Math.round(document.querySelector('#carTopbar .titlebar').getBoundingClientRect().height))}};
  // Card: the header.
  await outline(p,'#carTopbar',true);await shot(p,'header-phone-now');
  await drawHeader(p,S);await shot(p,'header-phone-after');await outline(p,'#carTopbar',false);
  M.phone.after={topbar:await topbarH(p),page:await page(p),name:await p.evaluate(()=>{const h=document.getElementById('headerName');return {w:h.clientWidth,sw:h.scrollWidth,cut:h.scrollWidth>h.clientWidth};}),
   tiles:await p.evaluate(()=>[...document.querySelectorAll('.sh2-tile')].map(t=>{const r=t.getBoundingClientRect();return {stat:t.dataset.stat,w:Math.round(r.width),h:Math.round(r.height),fits:t.scrollWidth<=t.clientWidth+1};}))};
  // A longer and a shorter name, for the record.
  M.phone.names=[];
  for(const n of ['Kuni Tetsuya','Bayushi Kachiko','Phase 15 dense audit','Hida Yakamo no Kazuhiro']){M.phone.names.push(await p.evaluate(n=>{const h=document.getElementById('headerName');const old=h.textContent;h.textContent=n;const r={name:n,w:h.clientWidth,sw:h.scrollWidth,cut:h.scrollWidth>h.clientWidth};h.textContent=old;return r;},n));}
  // Card: Quick Access goes. Now: its button and panel; After: no button (the header shows the same things).
  await undrawHeader(p);
  await p.locator('#quickAccessToggleBtn').click();await wait(300);await outline(p,'#quickAccessToggleBtn, #quickAccessPanel',true);await shot(p,'quick-phone-now');
  await outline(p,'#quickAccessToggleBtn, #quickAccessPanel',false);await p.locator('#quickAccessCloseBtn').click();await wait(200);
  await drawHeader(p,S);await p.evaluate(()=>{const s=document.createElement('div');s.id='sh2ghost';const r=document.getElementById('quickAccessToggleBtn').getBoundingClientRect();
   Object.assign(s.style,{position:'fixed',left:r.x-4+'px',top:r.y-4+'px',width:r.width+8+'px',height:r.height+8+'px',border:'3px dashed #1d4fd6',borderRadius:'50%',zIndex:9999,pointerEvents:'none'});document.body.appendChild(s);});
  await outline(p,'.sh2-strip',true);await shot(p,'quick-phone-after');await outline(p,'.sh2-strip',false);await p.evaluate(()=>document.getElementById('sh2ghost').remove());
  // Card: tap a stat to go to its card. Now: Quick Access (read only); After: Wounds tapped → the Combat page's Wounds.
  await tab(p,'Combat');await drawHeader(p,S);await p.evaluate(()=>document.querySelector('.sh2-tile[data-stat="Wounds"]').classList.add('sh2-press'));
  await scrollPage(p,'.wound-section',8);await outline(p,'.wound-section',true);await outline(p,'.sh2-tile[data-stat="Wounds"]',true);await shot(p,'tap-phone-after');
  await outline(p,'.wound-section',false);await outline(p,'.sh2-tile',false);await undrawHeader(p);await scrollPage(p,null);
  // Card: the Combat page's i's at the right end of their headings.
  await outline(p,'#armorTnDetails > summary, #weaponsDetails > summary',true);
  const box=await p.evaluate(()=>{const a=document.getElementById('armorTnDetails').getBoundingClientRect(),w=document.getElementById('weaponsDetails').getBoundingClientRect();return {x:0,y:Math.round(a.y-46),width:innerWidth,height:Math.round(w.bottom-a.y+60)};});
  await shot(p,'combati-phone-now',box);await iAtEnd(p);await shot(p,'combati-phone-after',box);await outline(p,'#armorTnDetails > summary, #weaponsDetails > summary',false);
  // Card: one i for the Stance card.
  await scrollPage(p,'#stanceDetails',12);
  const sb=async()=>p.evaluate(()=>{const r=document.getElementById('stanceDetails').getBoundingClientRect();return {x:0,y:Math.max(0,Math.round(r.y-10)),width:innerWidth,height:Math.min(Math.round(r.height+20),innerHeight-Math.max(0,Math.round(r.y-10)))};});
  M.phone.stanceNow=await p.evaluate(()=>Math.round(document.getElementById('stanceDetails').getBoundingClientRect().height));
  await p.evaluate(()=>{const s=document.createElement('style');s.id='sh2hideqa';s.textContent='#quickAccessToggleBtn,#floatingDiceBtn{display:none!important}';document.head.appendChild(s);});
  await outline(p,'#stanceTiles .stance-info-btn',true);await shot(p,'stance-phone-now',await sb());await outline(p,'#stanceTiles .stance-info-btn',false);
  await stanceOneI(p);await outline(p,'.sh2-stance-i',true);await shot(p,'stance-phone-after',await sb());await outline(p,'.sh2-stance-i',false);
  M.phone.stanceAfter=await p.evaluate(()=>Math.round(document.getElementById('stanceDetails').getBoundingClientRect().height));
  await p.evaluate(()=>document.getElementById('sh2hideqa').remove());
  // Card: Rest in the ⋯ menu.
  await scrollPage(p,null);await p.locator('#pm128More').click();await wait(250);
  const mb=async()=>p.evaluate(()=>{const m=document.getElementById('pm128Menu');const r=m.getBoundingClientRect();return {x:Math.max(0,Math.round(r.x-60)),y:0,width:Math.min(innerWidth-Math.max(0,Math.round(r.x-60)),Math.round(r.width+80)),height:Math.round(r.bottom+16)};});
  M.menuNow=await p.evaluate(()=>[...document.querySelectorAll('#pm128Menu [role=menuitem]')].filter(e=>e.offsetParent).map(e=>e.textContent.trim()));
  await shot(p,'rest-phone-now',await mb());
  await p.evaluate(()=>{const m=document.getElementById('pm128Menu');const items=[...m.querySelectorAll('[role=menuitem]')];const first=items[0];const cs=getComputedStyle(first);const look={background:cs.backgroundColor,color:cs.color,borderColor:cs.borderTopColor};const r=first.cloneNode(true);r.id='';r.textContent='Rest…';r.classList.add('sh2-rest');Object.assign(r.style,look);
   r.style.outline='3px solid #1d4fd6';r.style.outlineOffset='-3px';first.before(r);});
  await settle(p);M.menuAfter=await p.evaluate(()=>[...document.querySelectorAll('#pm128Menu [role=menuitem]')].filter(e=>e.offsetParent).map(e=>e.textContent.trim()));
  await shot(p,'rest-phone-after',await mb());await p.keyboard.press('Escape');await wait(200);await p.evaluate(()=>document.querySelectorAll('.sh2-rest').forEach(e=>e.remove()));
  // Card: in a fight. Combat active, Round 2, Attack, Nicked (12 Wounds), an Initiative Score of 21.
  await tab(p,'Combat');await scrollPage(p,null);
  await p.evaluate(()=>{const d=document.getElementById('armorTnDetails');d.open=true;});await wait(150);
  await p.fill('#is4535Input','21');await p.locator('#is4535Set').click();await wait(250);
  await p.evaluate(()=>{const t=document.getElementById('combatActiveToggle');if(!t.checked)t.click();});await wait(200);
  await p.locator('#btnNextRound').click();await wait(250);await setWounds(p,12);
  M.fight={round:await p.evaluate(()=>document.getElementById('combatRoundNumber').value),stance:await p.evaluate(()=>document.getElementById('combatStance').value),active:await p.evaluate(()=>document.getElementById('isCombatActive').value)};
  const S2=await readStats(p);M.statsFight=S2;
  await p.evaluate(()=>{const d=document.getElementById('armorTnDetails');d.open=false;});
  await tab(p,'Skills');await scrollPage(p,null);await quiet(p);
  await outline(p,'#carTopbar',true);await shot(p,'fight-phone-now');
  await drawHeader(p,S2,{fight:{round:M.fight.round,stance:M.fight.stance}});await shot(p,'fight-phone-after');await outline(p,'#carTopbar',false);
  M.phone.fight={topbar:await topbarH(p),page:await page(p)};await undrawHeader(p);
  // Card (question 2): wounds and Initiative. A Hurt character (20 Wounds) rolls Initiative.
  await setWounds(p,20);const S3=await readStats(p);M.statsHurt=S3;
  await tab(p,'Combat');await p.evaluate(()=>{document.getElementById('armorTnDetails').open=true;});await wait(150);
  await p.locator('#btnRollInitiative').click();await wait(500);
  const dlg=async()=>p.evaluate(()=>{const c=[...document.querySelectorAll('body *')].filter(e=>{const cs=getComputedStyle(e);return (cs.position==='fixed')&&e.offsetHeight>120&&e.offsetWidth>200&&/initiative/i.test(e.innerText||'')&&!e.closest('#carShell');});
   const d=c.sort((a,b)=>a.offsetHeight-b.offsetHeight)[0];if(!d)return null;let card=d;
   const inner=[...d.querySelectorAll('*')].filter(e=>e.offsetHeight>100&&e.offsetWidth>200&&e.offsetWidth<d.offsetWidth-8).sort((a,b)=>b.offsetHeight-a.offsetHeight)[0];if(inner)card=inner;
   const r=card.getBoundingClientRect();return {id:d.id,cls:String(d.className).slice(0,60),text:d.innerText.trim(),box:{x:Math.max(0,Math.round(r.x-8)),y:Math.max(0,Math.round(r.y-8)),width:Math.min(innerWidth,Math.round(r.width+16)),height:Math.round(r.height+16)},
    rows:[...d.querySelectorAll('[class*=rp-],li,tr')].filter(e=>/hurt|wound/i.test(e.textContent)).map(e=>({cls:String(e.className).slice(0,50),text:e.textContent.trim().slice(0,80)}))};});
  const D1=await dlg();M.initPreviewNow=D1;
  if(D1){await shot(p,'q2-phone-now',D1.box);
   await p.evaluate(()=>{const ov=document.getElementById('rollPreviewOverlay');
    ov.querySelectorAll('.rp-mods').forEach(e=>{if(/hurt/i.test(e.textContent))e.style.display='none';});
    [...ov.querySelectorAll('*')].filter(e=>e.children.length===0&&/^-10 to total$/.test(e.textContent.trim())).forEach(e=>e.style.visibility='hidden');});
   await settle(p);const D2=await dlg();M.initPreviewAfter=D2;if(D2)await shot(p,'q2-phone-after',D2.box);}
  await p.keyboard.press('Escape');await wait(300);
  await c.close();
 }
 // ---------------- Laptop ----------------
 {
  const {c,p}=await open(b,false,'dense');await mode(p,'play');await quiet(p);
  await tab(p,'Clan & School');const S=await readStats(p);await quiet(p);
  const clip={x:0,y:0,width:1440,height:200};
  M.laptop={now:{topbar:await topbarH(p),page:await page(p)}};
  await outline(p,'#carTopbar',true);await shot(p,'header-laptop-now',clip);await drawHeader(p,S);await shot(p,'header-laptop-after',clip);await outline(p,'#carTopbar',false);
  M.laptop.after={topbar:await topbarH(p),page:await page(p),tiles:await p.evaluate(()=>[...document.querySelectorAll('.sh2-tile')].map(t=>{const r=t.getBoundingClientRect();return {stat:t.dataset.stat,x:Math.round(r.x),w:Math.round(r.width)};})),
   save:await p.evaluate(()=>Math.round(document.getElementById('btnSave').getBoundingClientRect().x)),name:await p.evaluate(()=>Math.round(document.getElementById('headerName').parentElement.getBoundingClientRect().right))};
  await undrawHeader(p);
  // In a fight, laptop.
  await tab(p,'Combat');await p.evaluate(()=>{document.getElementById('armorTnDetails').open=true;});await wait(150);
  await p.fill('#is4535Input','21');await p.locator('#is4535Set').click();await wait(250);
  await p.evaluate(()=>{const t=document.getElementById('combatActiveToggle');if(!t.checked)t.click();});await wait(200);
  await p.locator('#btnNextRound').click();await wait(250);await setWounds(p,12);const S2=await readStats(p);
  await tab(p,'Skills');await quiet(p);
  await drawHeader(p,S2,{fight:{round:M.fight.round,stance:M.fight.stance}});await outline(p,'#carTopbar',true);await shot(p,'fight-laptop-after',clip);await outline(p,'#carTopbar',false);
  M.laptop.fight={topbar:await topbarH(p)};
  await c.close();
 }
 // ---------------- Question 7: a new Bayushi Bushi, made by hand with the sheet's own Clan, Family and School ----------------
 {
  const {c,p}=await open(b,true,null);
  await mode(p,'manage');await tab(p,'Clan & School');
  await p.evaluate(()=>{const n=document.getElementById('f_name');n.value='Bayushi test character';n.dispatchEvent(new Event('input',{bubbles:true}));n.dispatchEvent(new Event('change',{bubbles:true}));});
  const pick=async(sel,label)=>{await p.evaluate(({sel,label})=>{const s=document.querySelector(sel);const o=[...s.options].find(o=>o.value===label||o.textContent.trim()===label);
   if(!o)throw new Error(sel+' has no '+label+': '+[...s.options].map(o=>o.value).join('|'));s.value=o.value;s.dispatchEvent(new Event('change',{bubbles:true}));},{sel,label});await wait(250);};
  await pick('#cfs_clan','Scorpion');await pick('#cfs_family','Bayushi');await p.evaluate(()=>document.getElementById('cfs_applyFamily').click());await wait(400);
  await pick('#cfs_school','Bayushi Bushi');await p.evaluate(()=>document.getElementById('cfs_applySchool').click());await wait(600);
  await mode(p,'play');await quiet(p);
  M.bayushi={school:await p.evaluate(()=>document.getElementById('f_school').value),init:await p.evaluate(()=>document.getElementById('f_initiative').value)};
  await tab(p,'Combat');await scrollPage(p,null);await p.evaluate(()=>{document.getElementById('armorTnDetails').open=true;});await wait(200);
  // The Initiative label and box are wrapped (in this browser only) so the outline and the picture end under them.
  await p.evaluate(()=>{const e=document.getElementById('f_initiative');const cell=e.closest('.roll-cell');const lab=cell.previousElementSibling;const w=document.createElement('div');w.id='sh2q7';
   cell.before(w);w.append(lab,cell);Object.assign(w.style,{outline:'3px solid #1d4fd6',outlineOffset:'4px',borderRadius:'4px'});});
  const ib=async()=>p.evaluate(()=>{const r=document.getElementById('sh2q7').getBoundingClientRect();
   return {x:0,y:Math.max(0,Math.round(r.y-110)),width:innerWidth,height:Math.round(r.height+130)};});
  await shot(p,'q7-phone-now',await ib());
  // The Technique's own words on the Techniques page, for the record.
  M.bayushi.techText=await p.evaluate(()=>{const e=[...document.querySelectorAll('*')].find(x=>x.children.length===0&&!/^(SCRIPT|STYLE)$/.test(x.tagName)&&/\+1k1 to Initiative/i.test(x.textContent||x.value||''));return e?(e.textContent||e.value).trim():null;});
  // After: the Initiative shows 4k3, with the line that says why.
  const up=M.bayushi.init.replace(/^(\d+)k(\d+)$/,(m,r,k)=>`${+r+1}k${+k+1}`);M.bayushi.after=up;
  await p.evaluate(up=>{const e=document.getElementById('f_initiative');e.value=up;const n=document.createElement('div');n.className='sh2-why';n.textContent='Includes The Way of the Scorpion (Bayushi Bushi Rank 1): +1k1';
   Object.assign(n.style,{fontSize:'13px',marginTop:'4px',color:getComputedStyle(e).color});document.getElementById('sh2q7').appendChild(n);},up);
  await shot(p,'q7-phone-after',await ib());
  const S=await readStats(p);await tab(p,'Clan & School');await quiet(p);await drawHeader(p,S,{init:up,noSlots:true});
  await outline(p,'.sh2-tile[data-stat="Initiative"]',true);await shot(p,'q7-phone-header',{x:0,y:0,width:390,height:220});
  R.errors.push(...p.errors);await c.close();
 }
 await b.close();
 fs.writeFileSync(path.join(out,'cards.json'),JSON.stringify(R,null,1));
 console.log('done',R.pictures.length,'pictures; errors',R.errors.length);
})().catch(e=>{console.error(e);process.exit(1);});
