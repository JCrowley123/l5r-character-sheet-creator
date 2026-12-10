'use strict';
// Step 2 after Phase 15 (the stats header), round 2: the owner's note of 10 December 2026 that round 1's header looked
// bolted on ("too distinct", with D&D Beyond's character header as the reference) and asked for a picture of the
// character, a person outline until one is chosen. Read-only, like cards.cjs: the live sheet with the dense test
// character imported through its own Import; each "after" is drawn in this browser only.
// The header is drawn in the topbar's own materials: no boxed tiles, the sheet's small uppercase labels, its hairline
// between parts, the seal's brown for the frame of the picture, the Void card's pips, an ink shield round Armor TN and a
// wound bar; Rest is a button in the header, as the owner chose on round 1 (card 6).
// Usage: run.sh cards2.cjs <out folder>
const C=require('./common.cjs');const {fs,path,chromium,sha,bytes,settle,wait,tab,mode,open}=C;
const out=path.resolve(process.argv[2]);fs.mkdirSync(out,{recursive:true});
const R={source_sha256:sha,bytes,captured_utc:new Date().toISOString(),measured:{},pictures:[],errors:[]};
const M=R.measured;const BLUE='#1d4fd6';

async function quiet(p){await p.evaluate(()=>{const t=document.querySelector('#carTopbar .toolbar');if(t)t.style.display='none';});await settle(p);}
async function page(p){return p.evaluate(()=>{const g=document.querySelector('.car-page:not([inert])');return {top:Math.round(g.getBoundingClientRect().y),h:g.clientHeight};});}
async function topbarH(p){return p.evaluate(()=>Math.round(document.getElementById('carTopbar').getBoundingClientRect().height));}
async function shot(p,name,clip){const f=path.join(out,name+'.png');await p.screenshot(clip?{path:f,clip}:{path:f});R.pictures.push(name);}
async function outline(p,sel,on){await p.evaluate(({sel,on,BLUE})=>{document.querySelectorAll(sel).forEach(e=>{e.style.outline=on?`3px solid ${BLUE}`:'';e.style.outlineOffset=on?'3px':'';});},{sel,on,BLUE});}
async function setWounds(p,n){await p.evaluate(n=>{const e=document.getElementById('f_woundsTaken');e.value=String(n);e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));},n);await wait(300);}
// What Quick Access shows today, read from its own panel (as cards.cjs), plus the wound points for the bar.
async function readStats(p){
 // Any drawn header comes off first: it hides the Quick Access button this reads from.
 await p.evaluate(()=>{document.querySelectorAll('.sh3-wrap,.sh3-pic,#sh3css').forEach(e=>e.remove());});await settle(p);
 await p.locator('#quickAccessToggleBtn').click();await wait(300);
 const t=await p.evaluate(()=>document.getElementById('quickAccessPanel').innerText);
 await p.locator('#quickAccessCloseBtn').click();await wait(200);
 const S={};const v=t.match(/VOID[\s\S]*?(\d+)\s*\/\s*(\d+)/i);S.void=[+v[1],+v[2]];
 const sl=t.match(/SPELL SLOTS[^\n]*\n([\s\S]*?)\n\s*WOUNDS/i);
 if(sl){const pairs=[...sl[1].matchAll(/(\d+)\/(\d+)/g)].map(m=>[+m[1],+m[2]]);S.slots=[pairs.reduce((a,b)=>a+b[0],0),pairs.reduce((a,b)=>a+b[1],0)];}
 const w=t.match(/WOUNDS\s*\n([^\n]+(?:\n[^\n]+)?)\n\s*ARMOR TN/i);S.woundsLine=w[1].replace(/\s+/g,' ').trim();S.level=S.woundsLine.split(/\s+—\s+/)[0];
 const wp=S.woundsLine.match(/(\d+) of (\d+) wound points/);S.taken=+wp[1];S.max=+wp[2];
 S.armor=await p.evaluate(()=>document.getElementById('f_currentTN').value);
 S.init=await p.evaluate(()=>document.getElementById('f_initiative').value);
 S.score=await p.evaluate(()=>{const e=document.querySelector('.is4535-score');const m=e&&e.textContent.match(/(\d+)/);return m?m[1]:'';});
 return S;
}

async function drawHeader(p,S,o){
 o=o||{};
 await p.evaluate(({S,o})=>{
  const phone=innerWidth<700;
  const h1=document.getElementById('headerName');const serif=getComputedStyle(h1).fontFamily;const ink=getComputedStyle(h1).color;
  const lab=document.querySelector('.car-page .field label');const ls=getComputedStyle(lab);
  const hair=getComputedStyle(document.querySelector('#carTopbar .titlebar')).borderBottomColor;
  const seal=getComputedStyle(document.getElementById('seal')).borderTopColor;
  const more=getComputedStyle(document.getElementById('pm128More'));
  const pip=getComputedStyle(document.querySelector('.void-pip')).backgroundColor;
  const red='#8f2e24';
  const css=`
  .sh3-band{display:flex;align-items:center;gap:${phone?10:14}px;${phone?'margin-top:1px':'flex:0 1 auto;margin:0 auto;padding:0 12px'}}
  .sh3-pic{flex:0 0 auto;width:${phone?54:46}px;height:${phone?54:46}px;border:2px solid ${seal};border-radius:8px;background:rgba(163,51,42,.04);display:grid;place-items:center;color:${seal};padding:0;cursor:pointer}
  .sh3-pic svg{width:66%;height:66%}
  .sh3-stats{flex:1 1 auto;min-width:0;display:grid;${phone?'grid-template-columns:1.35fr 1fr 1fr;row-gap:4px;align-items:start':'grid-auto-flow:column;align-items:center'}}
  .sh3-s{display:flex;flex-direction:column;justify-content:flex-start;min-width:0;padding:0 ${phone?8:14}px;border-left:1px solid ${hair};line-height:1.1;background:none;border-top:0;border-right:0;border-bottom:0;font:inherit;color:${ink};text-align:left;cursor:pointer;text-transform:none;letter-spacing:normal;gap:1px}
  .sh3-s.first{border-left:0;padding-left:${phone?0:14}px}
  .sh3-l{font-family:${ls.fontFamily};font-size:${phone?9.5:10}px;letter-spacing:${ls.letterSpacing};color:${ls.color};text-transform:uppercase;white-space:nowrap;line-height:1.15}
  .sh3-v{font-family:${serif};font-weight:700;font-size:${phone?16:17}px;white-space:nowrap;display:flex;align-items:center;gap:5px;text-transform:none;letter-spacing:normal;line-height:1.15;min-height:${phone?22:24}px}
  .sh3-v.hurt{color:${red}}
  .sh3-track{display:flex;height:6px;margin-top:2px;width:100%;max-width:${phone?104:96}px;border-radius:3px;overflow:hidden;border:1px solid ${hair}}
  .sh3-track .wound-seg{flex:1;height:100%;cursor:default}
  .sh3-shield{position:relative;width:20px;height:22px;display:grid;place-items:center;font-size:13.5px}
  .sh3-shield svg{position:absolute;inset:0;width:100%;height:100%}
  .sh3-pips{display:flex;gap:3px}
  .sh3-pips b{width:9px;height:9px;border-radius:50%;background:${pip}}
  .sh3-pips b.off{background:none;box-shadow:inset 0 0 0 1.5px ${pip}}
  .sh3-num{font-size:${phone?14:15}px;font-weight:600}
  .sh3-rest{justify-self:end;align-self:center;height:${phone?'28px':more.height};padding:0 12px;border:${more.borderTopWidth} solid ${more.borderTopColor};border-radius:${more.borderRadius};background:transparent;color:${ink};
    font-family:${more.fontFamily};font-size:11.5px;letter-spacing:${more.letterSpacing};text-transform:uppercase;cursor:pointer;${phone?'':'margin-left:6px'}}
  .sh3-fight{display:flex;align-items:center;gap:8px;margin-top:6px;padding-top:5px;border-top:1px solid ${hair};font-family:${ls.fontFamily};font-size:${phone?10.5:11}px;letter-spacing:${ls.letterSpacing};text-transform:uppercase;color:${ink};${phone?'':'justify-content:center'}}
  .sh3-fight b{color:${red};font-weight:700}
  ${phone?`#carTopbar .titlebar{flex-wrap:nowrap!important;align-items:center!important;gap:6px!important}
  #carTopbar .titlebar>div:first-child{flex:1 1 auto;min-width:0}
  #headerName{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  body.car-active .car-topbar .titlebar{margin-bottom:5px!important;padding-bottom:5px!important}`:''}
  #quickAccessToggleBtn{display:none!important}
  ${phone?'':'#carTopbar .titlebar{align-items:center!important}#carTopbar .titlebar>.sh3-pic{margin-right:12px}'}`;
  let st=document.getElementById('sh3css');if(!st){st=document.createElement('style');st.id='sh3css';document.head.appendChild(st);}st.textContent=css;
  document.querySelectorAll('.sh3-wrap,.sh3-pic').forEach(e=>e.remove());
  const wrap=document.createElement('div');wrap.className='sh3-wrap';
  const band=document.createElement('div');band.className='sh3-band';band.setAttribute('role','group');band.setAttribute('aria-label','Key stats');wrap.appendChild(band);
  let picEl=null;
  if(o.pic){const b=document.createElement('button');picEl=b;b.type='button';b.className='sh3-pic';b.setAttribute('aria-label','Character picture');
   b.innerHTML='<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="20" cy="14" r="7"/><path d="M6.5 35c1.6-7.4 7.1-11.5 13.5-11.5S31.9 27.6 33.5 35"/></svg>';
   if(phone)band.appendChild(b);}
  const stats=document.createElement('div');stats.className='sh3-stats';band.appendChild(stats);
  const hurt=S.level!=='Healthy';
  // The wound bar: one part per Wound Rank, each as wide as its points (from the sheet's own Wounds table), filled with
  // what is left; what is taken shows red.
  const bar=[...document.querySelectorAll('#woundBar .wound-seg')].map(e=>`<span class="${e.className}"></span>`).join('');
  const shield='<svg viewBox="0 0 24 27" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 1.2 22.6 4.8v7.6c0 6.6-4.7 10.9-10.6 13.4C6.1 23.3 1.4 19 1.4 12.4V4.8Z"/></svg>';
  const pips=Array.from({length:S.void[1]},(_,i)=>`<b class="${i<S.void[0]?'':'off'}"></b>`).join('');
  const cells=[
   ['Wounds',`<span class="sh3-v${hurt?' hurt':''}">${S.level}</span><span class="sh3-track" aria-hidden="true">${bar}</span>`],
   ['Armor TN',`<span class="sh3-v"><span class="sh3-shield">${shield}<span>${S.armor}</span></span></span>`],
   ['Initiative',`<span class="sh3-v">${o.init||S.score||S.init}</span>`],
   ['Void',`<span class="sh3-v"><span class="sh3-pips">${pips}</span><span class="sh3-num">${S.void[0]}/${S.void[1]}</span></span>`]];
  if(S.slots)cells.push(['Spell slots',`<span class="sh3-v"><span class="sh3-num">${S.slots[0]} / ${S.slots[1]}</span></span>`]);
  cells.forEach(([l,v],i)=>{const b=document.createElement('button');b.type='button';b.className='sh3-s'+((phone?i%3===0:i===0)?' first':'');b.dataset.stat=l;
   b.innerHTML=`<span class="sh3-l">${l}</span>${v}`;stats.appendChild(b);});
  const rest=document.createElement('button');rest.type='button';rest.className='sh3-rest';rest.textContent='Rest';
  if(phone){stats.appendChild(rest);}else band.appendChild(rest);
  if(o.fight){const f=document.createElement('div');f.className='sh3-fight';f.innerHTML=`<b>In a fight</b><span>· Round ${o.fight.round}</span><span>· ${o.fight.stance} stance</span>`;wrap.appendChild(f);}
  const tb=document.querySelector('#carTopbar .titlebar');
  if(phone)tb.after(wrap);else{wrap.style.cssText='flex:0 1 auto;margin:0 auto';const nameBlock=tb.children[0];nameBlock.after(wrap);if(picEl){picEl.style.marginRight='12px';nameBlock.before(picEl);}}
 },{S,o});
 await settle(p);await wait(150);
}
async function measure(p){return p.evaluate(()=>{const q=s=>document.querySelector(s);const r=e=>{const b=e.getBoundingClientRect();return {x:Math.round(b.x),y:Math.round(b.y),w:Math.round(b.width),h:Math.round(b.height)};};
 const cells=[...document.querySelectorAll('.sh3-s')].map(e=>Object.assign({stat:e.dataset.stat,fits:e.scrollWidth<=e.clientWidth+1},r(e)));
 const h=document.getElementById('headerName');
 return {topbar:Math.round(q('#carTopbar').getBoundingClientRect().height),page:(()=>{const g=q('.car-page:not([inert])');return {top:Math.round(g.getBoundingClientRect().y),h:g.clientHeight};})(),
  cells,rest:q('.sh3-rest')?r(q('.sh3-rest')):null,pic:q('.sh3-pic')?r(q('.sh3-pic')):null,save:r(q('#btnSave')),name:{w:h.clientWidth,sw:h.scrollWidth,cut:h.scrollWidth>h.clientWidth},
  hscroll:document.documentElement.scrollWidth>innerWidth};});}

async function fightState(p){
 await tab(p,'Combat');
 await p.evaluate(()=>{document.getElementById('armorTnDetails').open=true;});await wait(150);
 await p.fill('#is4535Input','21');await p.locator('#is4535Set').click();await wait(250);
 await p.evaluate(()=>{const t=document.getElementById('combatActiveToggle');if(!t.checked)t.click();});await wait(200);
 await p.locator('#btnNextRound').click();await wait(250);await setWounds(p,12);
 await p.evaluate(()=>{document.getElementById('armorTnDetails').open=false;});
 return {round:await p.evaluate(()=>document.getElementById('combatRoundNumber').value),stance:await p.evaluate(()=>document.getElementById('combatStance').value)};
}

(async()=>{
 const b=await chromium.launch();
 for(const dev of ['phone','laptop']){
  const phone=dev==='phone';const {c,p}=await open(b,phone,'dense');await mode(p,'play');await quiet(p);
  M.track=await p.evaluate(()=>[...document.querySelectorAll('#woundBar .wound-seg')].map(e=>e.className));
  await tab(p,'Clan & School');const S=await readStats(p);M[dev]={stats:S};await quiet(p);
  const clip=phone?null:{x:0,y:0,width:1440,height:200};
  // Card: the look, without the picture.
  await drawHeader(p,S,{});await outline(p,'.sh3-band',true);await shot(p,`r2-look-${dev}`,clip);await outline(p,'.sh3-band',false);M[dev].look=await measure(p);
  // Card: the picture, a person outline until one is chosen.
  await drawHeader(p,S,{pic:true});await outline(p,'.sh3-pic',true);await shot(p,`r2-pic-${dev}`,clip);await outline(p,'.sh3-pic',false);M[dev].pic=await measure(p);
  if(phone){await shot(p,'r2-pic-phone-close',{x:0,y:0,width:390,height:200});}
  // Card: everything together, in a fight (Combat active, Round 2, Attack, 12 Wounds, Initiative Score 21), on Skills.
  const F=await fightState(p);M.fight=F;const S2=await readStats(p);M[dev].statsFight=S2;
  await tab(p,'Skills');await quiet(p);await drawHeader(p,S2,{pic:true,fight:F});
  await outline(p,'#carTopbar',true);await shot(p,`r2-fight-${dev}`,clip);await outline(p,'#carTopbar',false);M[dev].fight=await measure(p);
  // The longer names, for the record (phone only: the name shares its line with the buttons).
  if(phone){M.phone.names=[];for(const n of ['Kuni Tetsuya','Bayushi Kachiko','Hida Yakamo no Kazuhiro'])M.phone.names.push(await p.evaluate(n=>{const h=document.getElementById('headerName');const old=h.textContent;h.textContent=n;const r={name:n,cut:h.scrollWidth>h.clientWidth};h.textContent=old;return r;},n));}
  R.errors.push(...p.errors);await c.close();
 }
 await b.close();
 fs.writeFileSync(path.join(out,'cards2.json'),JSON.stringify(R,null,1));
 console.log('done',R.pictures.length,'pictures; errors',R.errors.length);
})().catch(e=>{console.error(e);process.exit(1);});
