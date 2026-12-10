'use strict';
// Step 2 after Phase 15 (the stats header), read-only probe of the live sheet: what the header starts from.
//  - the top of the screen in Play and Manage (app bar, name row, tab bar) with each part's height;
//  - Quick Access: its button, its panel and every row it shows (text and controls);
//  - the floating corner controls (A02) and Rest's place;
//  - the Combat page: its cards, the Armor & TN and Weapons formula i's and the stance tiles' i's, measured against
//    the sheet's standard ink-ring i.
// Usage: run.sh probe.cjs <out folder>
const C=require('./common.cjs');const {fs,path,chromium,sha,bytes,settle,wait,tab,mode,open}=C;
const out=path.resolve(process.argv[2]);fs.mkdirSync(out,{recursive:true});
const R={source_sha256:sha,bytes,captured_utc:new Date().toISOString(),phone:{},laptop:{}};

async function measureTop(p){
 return p.evaluate(()=>{
  const r=e=>{if(!e)return null;const b=e.getBoundingClientRect();const cs=getComputedStyle(e);return {x:Math.round(b.x),y:Math.round(b.y),w:Math.round(b.width),h:Math.round(b.height),display:cs.display,position:cs.position};};
  const pick=sel=>[...document.querySelectorAll(sel)].filter(e=>e.offsetParent||getComputedStyle(e).position==='fixed').slice(0,6).map(e=>Object.assign({sel,id:e.id,cls:String(e.className).slice(0,80),text:(e.innerText||'').trim().replace(/\s+/g,' ').slice(0,120)},r(e)));
  // Every fixed or sticky element on screen, so the top and the corners are all found.
  const fixed=[...document.querySelectorAll('body *')].filter(e=>{const cs=getComputedStyle(e);return (cs.position==='fixed'||cs.position==='sticky')&&cs.display!=='none'&&cs.visibility!=='hidden'&&e.getBoundingClientRect().height>0;})
   .map(e=>Object.assign({tag:e.tagName.toLowerCase(),id:e.id,cls:String(e.className).slice(0,80),label:e.getAttribute('aria-label')||'',text:(e.innerText||'').trim().replace(/\s+/g,' ').slice(0,100)},r(e)));
  const tabs=[...document.querySelectorAll('#carTabbarInner [role=tab]')].map(b=>b.textContent.trim());
  return {scrollY,inner:{w:innerWidth,h:innerHeight},fixed,tabs,
   nameRow:pick('#pm128Bar, .pm128-bar, header'),h1:pick('h1')};
 });
}

async function quickAccess(p){
 const btn=p.locator('#quickAccessToggleBtn');
 const vis=await btn.isVisible().catch(()=>false);
 const Q={buttonVisible:vis};
 if(!vis)return Q;
 Q.button=await btn.evaluate(e=>{const b=e.getBoundingClientRect();return {x:Math.round(b.x),y:Math.round(b.y),w:Math.round(b.width),h:Math.round(b.height),label:e.getAttribute('aria-label'),text:e.innerText.trim()};});
 await btn.click();await wait(350);
 Q.panel=await p.evaluate(()=>{
  const pnl=document.getElementById('quickAccessPanel');const b=pnl.getBoundingClientRect();
  const rows=[...pnl.querySelectorAll('section, .qa-section, .qa-row, h3, h4')].filter(e=>e.offsetParent).map(e=>({tag:e.tagName.toLowerCase(),cls:String(e.className).slice(0,60),text:e.innerText.trim().replace(/\s+/g,' ').slice(0,160)}));
  const ctrls=[...pnl.querySelectorAll('button,input,select')].filter(e=>e.offsetParent).map(e=>({tag:e.tagName.toLowerCase(),id:e.id,cls:String(e.className).slice(0,50),label:e.getAttribute('aria-label')||'',text:(e.innerText||e.value||'').trim().slice(0,40)}));
  return {box:{x:Math.round(b.x),y:Math.round(b.y),w:Math.round(b.width),h:Math.round(b.height)},text:pnl.innerText.trim(),rows,ctrls,html:pnl.innerHTML.length};
 });
 return Q;
}

// The i's: the standard ink ring (what B18 made every i), and the Combat page's.
async function infoButtons(p){
 return p.evaluate(()=>{
  const page=document.querySelector('.car-page:not([inert])');
  const all=[...page.querySelectorAll('button')].filter(e=>e.offsetParent&&/^(i|ⓘ|ℹ|ℹ️|👁)$/.test(e.textContent.trim())||e.offsetParent&&/info|formula|i-btn|ring-i/i.test(e.className));
  return all.slice(0,40).map(e=>{const b=e.getBoundingClientRect();const cs=getComputedStyle(e);
   const card=e.closest('.section,.card,section');const h=card&&card.querySelector('h2,h3,h4');
   return {text:e.textContent.trim(),cls:String(e.className).slice(0,80),label:e.getAttribute('aria-label')||'',card:h?h.textContent.trim().slice(0,40):'',
    x:Math.round(b.x),y:Math.round(b.y+scrollY),w:Math.round(b.width),h:Math.round(b.height),color:cs.color,border:cs.border,borderRadius:cs.borderRadius,font:cs.fontSize+' '+cs.fontFamily.slice(0,30),bg:cs.backgroundColor};});
 });
}

async function combatPage(p){
 return p.evaluate(()=>{
  const page=document.querySelector('.car-page:not([inert])');
  const secs=[...page.querySelectorAll('.section, section, .card')].filter(e=>e.offsetParent).slice(0,30).map(s=>{const b=s.getBoundingClientRect();const h=s.querySelector('h2,h3');return {id:s.id,cls:String(s.className).slice(0,60),title:h?h.textContent.trim().slice(0,50):'',y:Math.round(b.y+scrollY),h:Math.round(b.height),text:s.innerText.trim().replace(/\s+/g,' ').slice(0,300)};});
  return {sections:secs,height:page.scrollHeight};
 });
}

(async()=>{
 const b=await chromium.launch();
 for(const dev of ['phone','laptop']){
  const {c,p}=await open(b,dev==='phone','dense');
  const D=R[dev];
  await mode(p,'play');
  D.tabs=await p.evaluate(()=>[...document.querySelectorAll('#carTabbarInner [role=tab]')].map(b=>b.textContent.trim()));
  // The first page as it opens, Play.
  await tab(p,D.tabs[0]);await p.evaluate(()=>scrollTo(0,0));await wait(200);
  D.topPlay=await measureTop(p);
  await p.screenshot({path:path.join(out,`${dev}-top-play.png`)});
  // Part-way down, so a fixed header would show.
  await p.evaluate(()=>scrollTo(0,600));await wait(300);
  D.midPlay=await measureTop(p);
  await p.screenshot({path:path.join(out,`${dev}-mid-play.png`)});
  await p.evaluate(()=>scrollTo(0,0));await wait(200);
  // Quick Access.
  D.quick=await quickAccess(p);
  await p.screenshot({path:path.join(out,`${dev}-quick-access.png`)});
  if(D.quick.panel){await p.screenshot({path:path.join(out,`${dev}-quick-access-panel.png`),clip:D.quick.panel.box}).catch(()=>{});}
  await p.keyboard.press('Escape');await wait(200);
  await p.locator('#quickAccessCloseBtn').click({timeout:1000}).catch(()=>{});
  // Manage.
  await mode(p,'manage');await p.evaluate(()=>scrollTo(0,0));await wait(200);
  D.topManage=await measureTop(p);
  await p.screenshot({path:path.join(out,`${dev}-top-manage.png`)});
  await mode(p,'play');
  // Combat.
  const ct=D.tabs.find(t=>/combat/i.test(t));
  if(ct){
   await tab(p,ct);await p.evaluate(()=>scrollTo(0,0));await wait(300);
   D.combat=await combatPage(p);
   D.combatInfo=await infoButtons(p);
   await p.screenshot({path:path.join(out,`${dev}-combat-top.png`)});
   await p.screenshot({path:path.join(out,`${dev}-combat-full.png`),fullPage:true});
  }
  // The standard ink ring i, on a page known to use it (Skills or Adv & Disadv).
  const st=D.tabs.find(t=>/adv/i.test(t))||D.tabs[1];
  await tab(p,st);await p.evaluate(()=>scrollTo(0,0));await wait(200);
  D.standardInfo=(await infoButtons(p)).slice(0,4);
  D.errors=p.errors;D.dialogs=p.dialogs;
  await c.close();
 }
 await b.close();
 fs.writeFileSync(path.join(out,'probe.json'),JSON.stringify(R,null,1));
 console.log('done',out);
})().catch(e=>{console.error(e);process.exit(1);});
