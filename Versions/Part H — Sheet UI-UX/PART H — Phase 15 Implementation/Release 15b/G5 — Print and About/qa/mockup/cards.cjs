'use strict';
// Release 15b group 5 (B12 browser print, B13 the colophon): the board's pictures and every value it quotes. Drawn on the
// live build in the project's test browser only: no application file is edited.
//  - Paper (B12, and B13's footer): the dense character printed to A4 with page.pdf(), as the print bugfix harnesses do
//    (Chromium fires beforeprint and afterprint around it). Each "after" is the same print with ONE change drawn in
//    the page as print CSS, and the last card's "after" has every B12 change at once. A magenta frame marks the part of the
//    page a picture shows; make_pictures.py crops that part from a second, unframed print of the same page; the blue outline marks the place that changes.
//  - Screen (B13): the ⋯ menu, an About window drawn as the sheet's own History window is built (roll-modal panel,
//    heading and ✕), the footer on the Background page and the Clan mon in the tab bar, at phone and laptop size.
// Usage: run.sh cards.cjs <out folder>      then: python make_pictures.py <out folder>
const C=require('./common.cjs');const {fs,path,chromium,sha,bytes,settle,wait,tab,mode,open}=C;
const out=path.resolve(process.argv[2]);fs.mkdirSync(out,{recursive:true});
const R={source_sha256:sha,bytes,captured_utc:new Date().toISOString(),cards:{},prints:{},measured:{},errors:[]};
const place=(card,o)=>{(R.cards[card]=R.cards[card]||{places:[]}).places.push(o);return o;};
// The live site's build id, read on 7 December 2026 from https://l5r-character-sheet-creator.pages.dev/sw.js (BUILD_ID).
const LIVE_BUILD='440dfa641c37c8a5';

// ---------- page-side helpers ----------
async function inject(p){
 await p.evaluate(()=>{
  const G={};window.G5=G;
  const base=document.createElement('style');base.id='g5-base';
  base.textContent='.g5-ring{outline:3px solid #1d4fd6!important;outline-offset:2px}'+
   '@media print{.g5-ring{outline:3px solid #1d4fd6!important;outline-offset:2px}.g5-frame{outline:2px solid #ff00ff!important;outline-offset:-2px}'+
   '.g5-off{display:none!important}.g5-blank{color:transparent!important}.g5-flat{appearance:none!important;-webkit-appearance:none!important;background-image:none!important}}';
  document.head.appendChild(base);
  G.css=(id,t)=>{let s=document.getElementById(id);if(!s){s=document.createElement('style');s.id=id;s.className='g5-chg';document.head.appendChild(s);}s.textContent=t;};
  G.clear=()=>{for(const c of ['g5-ring','g5-frame','g5-off','g5-blank','g5-flat','g5-adv-grid'])document.querySelectorAll('.'+c).forEach(e=>e.classList.remove(c));
   document.querySelectorAll('style.g5-chg,.g5-ringbox').forEach(s=>s.remove());};
  // An outline drawn as its own box over the page, for an element its neighbours paint over (the tab-bar mon) or clip.
  G.ringAt=e=>{const r=e.getBoundingClientRect(),d=document.createElement('div');d.className='g5-ringbox';
   d.style.cssText='position:fixed;z-index:2147483647;pointer-events:none;border:3px solid #1d4fd6;border-radius:6px;'+
    `left:${r.left-5}px;top:${r.top-5}px;width:${r.width+10}px;height:${r.height+10}px`;document.body.appendChild(d);};
  G.add=(els,c)=>{[].concat(els).filter(Boolean).forEach(e=>e.classList.add(c));return els;};
  G.vis=e=>{const s=getComputedStyle(e);if(s.display==='none'||s.visibility==='hidden')return false;const r=e.getBoundingClientRect();return r.width>0&&r.height>0;};
  G.sec=t=>[...document.querySelectorAll('.section')].find(s=>((s.querySelector('h2')||{}).textContent||'').trim().startsWith(t));
  G.entry=(listId,name)=>[...document.querySelectorAll('#'+listId+' > .entry')].find(e=>[...e.querySelectorAll('input')].some(i=>i.value===name));
  G.ringCard=n=>[...document.querySelectorAll('#ringsWrap .ring-card')].find(c=>((c.querySelector('.ring-name')||{}).textContent||'').trim()===n);
  G.combat=n=>[...document.querySelectorAll('.combat-details')].find(d=>d.querySelector('summary').textContent.trim().startsWith(n));
  G.skillTable=()=>document.getElementById('skillsTable');
  G.rollCells=()=>{const t=G.skillTable();const ths=[...t.querySelectorAll('thead th')];const i=ths.findIndex(th=>/^roll$/i.test(th.textContent.trim()));
   return [ths[i]].concat([...t.querySelectorAll('tbody tr')].map(tr=>tr.children[i]).filter(Boolean));};
  // The six sentences that only tell you how to use the screen (measured: each prints today).
  G.hints=()=>[
   [...document.querySelectorAll('.void-note')].find(e=>/Click a filled circle/.test(e.textContent)),
   document.getElementById('addSchoolHint'),
   document.querySelector('.is4535-detail'),
   document.querySelector('.wp-note-custom'),
   document.querySelector('.hotei4536-note'),
   document.querySelector('.ht7-note')].filter(Boolean);
  // Buttons that only act on screen: every button printed today except the Void and spell-slot circles (pen-tracking,
  // kept on purpose) and the Affinity/Deficiency badges (they show a value; only their i goes).
  G.actionButtons=()=>[...document.querySelectorAll('.section button')].filter(b=>G.vis(b)&&!b.matches('.void-pip,.spell-pip,.spell-bonus-pip,.school-affinity-badge'));
  G.badgeHints=()=>[...document.querySelectorAll('.school-affinity-badge .badge-hint')].filter(G.vis);
  // Two footers exist: the Background page's own (it holds #buildStamp) and the carousel's copy of that page.
  G.footer=()=>document.getElementById('buildStamp').closest('footer');
  G.footers=()=>[...document.querySelectorAll('footer.note')];
  G.selects=()=>[...document.querySelectorAll('.section select')].filter(G.vis);
  // ---- the changes, each one alone ----
  G.change={
   rings(){G.css('g5-chg-rings','@media print{body.car-active .car-page .rings{grid-template-columns:repeat(5,minmax(0,1fr))!important;column-gap:8px!important}'+
     'body.car-active .car-page .rings>.ring-card{min-width:0!important;padding:12px 8px!important;box-sizing:border-box!important}'+
     'body.car-active .car-page .rings .trait-row label{white-space:nowrap;letter-spacing:.05em!important}'+
     'body.car-active .car-page .rings .trait-row input{width:30px!important}}');},
   controls(){G.add(G.actionButtons(),'g5-off');G.add(G.badgeHints(),'g5-off');
     G.selects().forEach(s=>{s.classList.add('g5-flat');if(!s.value)s.classList.add('g5-blank');});},
   roll(){G.add(G.rollCells(),'g5-off');},
   hints(){G.add(G.hints(),'g5-off');},
   adv(){const g=document.getElementById('advList').parentElement.parentElement;g.classList.add('g5-adv-grid');
     G.css('g5-chg-adv','@media print{.g5-adv-grid{align-items:start!important}}');},
   flow(){G.css('g5-chg-flow','@media print{.section{break-inside:auto!important}'+
     '.section h2,.section h3,.combat-summary{break-after:avoid-page!important}'+
     '.entry,tr,.ring-card,#ringsWrap,.rank-block,.cp7-card,.field,.combat-details,.spell-slot-row,.void-pts-block{break-inside:avoid!important}'+
     '#advList,#disadvList,.entry-list{break-before:avoid!important}.grid.g-2>div>label,.grid.g-2>div>.lbl{break-after:avoid!important}}');},
   empty(){G.add([G.combat('Stance'),G.combat('Void')],'g5-off');},
   footer(){G.add(G.footers(),'g5-off');}
  };
  // ---- what each change outlines (Now: what goes or moves; After: where it was) ----
  G.mark={
   rings:a=>a?[document.getElementById('ringsWrap')]:[G.ringCard('Earth')],
   controls:a=>a?G.selects():G.actionButtons().concat(G.badgeHints(),G.selects()),
   roll:a=>a?[G.skillTable()]:G.rollCells(),
   hints:a=>a?[]:G.hints(),
   adv:a=>[document.getElementById('advList')],
   flow:a=>[],
   empty:a=>a?[]:[G.combat('Stance'),G.combat('Void')],
   footer:a=>a?[]:G.footers()
  };
 });
}

// ---------- paper ----------
// One print: the listed changes applied, the blue outline on `marks` (a change name, Now or After), the magenta frame on
// `frame` (a page-side expression). Everything is measured under print media at the A4 printable width (703 px).
async function paper(p,file,{changes=[],marks=null,after=false,frame=null,measure=false}={}){
 await p.evaluate(()=>G5.clear());
 await p.setViewportSize({width:703,height:1000});
 await p.emulateMedia({media:'print'});
 await p.evaluate(()=>window.dispatchEvent(new Event('beforeprint')));await settle(p);
 const M=await p.evaluate(({changes,marks,after,frame,measure})=>{
  changes.forEach(c=>G5.change[c]());
  if(marks)G5.add(G5.mark[marks](after),'g5-ring');
  if(frame)G5.add(eval(frame),'g5-frame');
  if(!measure)return null;
  const box=e=>{if(!e)return null;const b=e.getBoundingClientRect();return {x:Math.round(b.x),y:Math.round(b.y+scrollY),w:Math.round(b.width),h:Math.round(b.height),right:Math.round(b.right)};};
  const vis=G5.vis;
  return {docW:document.documentElement.clientWidth,
   earth:box(G5.ringCard('Earth')),rings:box(document.getElementById('ringsWrap')),ringCards:[...document.querySelectorAll('#ringsWrap .ring-card')].map(c=>Math.round(c.getBoundingClientRect().width)),
   advTop:box(document.getElementById('advList')).y,disadvTop:box(document.getElementById('disadvList')).y,
   roll:(()=>{const c=G5.rollCells();return {visible:c.filter(vis).length,cells:c.length-1,withText:c.slice(1).filter(x=>x.innerText.trim()).length,tableW:box(G5.skillTable()).w};})(),
   buttons:G5.actionButtons().map(b=>(b.textContent.trim()||b.getAttribute('aria-label')||'').slice(0,40)),
   badgeHints:G5.badgeHints().length,
   selects:G5.selects().map(s=>({value:s.value,text:(s.selectedOptions[0]||{}).textContent||''})),
   hints:G5.hints().filter(vis).map(e=>e.textContent.trim()),
   stanceVoid:[G5.combat('Stance'),G5.combat('Void')].map(d=>d&&vis(d)?d.innerText.replace(/\s+/g,' ').trim().slice(0,60):null),
   pips:document.querySelectorAll('.void-pip,.spell-pip,.spell-bonus-pip').length,
   sections:[...document.querySelectorAll('.section')].filter(vis).map(s=>({title:((s.querySelector('h2')||{}).textContent||'').trim().slice(0,30),breakInside:getComputedStyle(s).breakInside}))};
 },{changes,marks,after,frame,measure});
 await p.evaluate(()=>window.dispatchEvent(new Event('afterprint')));
 await p.emulateMedia({media:null});
 await p.setViewportSize({width:1280,height:900});await settle(p);
 await p.pdf({path:path.join(out,file),format:'A4'});
 // A framed print only locates the picture: the same print again without the frame is the one cropped.
 if(frame){await p.evaluate(()=>document.querySelectorAll('.g5-frame').forEach(e=>e.classList.remove('g5-frame')));
  await p.pdf({path:path.join(out,file.replace(/\.pdf$/,'.clean.pdf')),format:'A4'});}
 R.prints[file]={changes,marks,after,frame};
 return M;
}

// ---------- screen ----------
const ABOUT_CSS=`.g5-about .roll-modal-head h3{margin:0}
.g5-about-body{display:flex;flex-direction:column;gap:10px;font-size:.95rem;line-height:1.45}
.g5-about-body h4{margin:6px 0 0;font-size:.72rem;letter-spacing:.08em;text-transform:uppercase;opacity:.75;font-weight:600}
.g5-about-body p{margin:0}
.g5-about-body ul{margin:0;padding-left:18px;display:flex;flex-direction:column;gap:2px}
.g5-about-body .g5-small{font-size:.82rem;opacity:.75}
.g5-about-body details summary{cursor:pointer;font-size:.88rem;min-height:32px;display:flex;align-items:center}
.g5-about-mon{position:static!important;display:block!important;margin:2px auto 0!important;width:64px!important;height:64px!important;opacity:.85!important;transform:none!important;left:auto!important;top:auto!important}`;
async function about(p,{mon=false,ring=false}={}){
 await p.evaluate(({css,build,mon,ring})=>{
  if(!document.getElementById('g5-about-css')){const s=document.createElement('style');s.id='g5-about-css';s.textContent=css;document.head.appendChild(s);}
  const old=document.getElementById('g5AboutOverlay');if(old)old.remove();
  const o=document.createElement('div');o.id='g5AboutOverlay';o.className='roll-modal-overlay al71-overlay';o.style.display='flex';
  o.innerHTML='<div class="roll-modal al71-panel g5-about" role="dialog" aria-modal="true" aria-labelledby="g5AboutTitle">'+
   '<div class="roll-modal-head"><h3 id="g5AboutTitle">About this sheet</h3><button type="button" class="ghost" aria-label="Close About">✕</button></div>'+
   '<div class="g5-about-body">'+
   '<p>Legend of the Five Rings, 4th Edition — character sheet.</p>'+
   '<h4>Version</h4><p>Release 15b · build '+build.slice(0,8)+'</p><p class="g5-small">The build is read from the app itself, so it is always current.</p>'+
   '<h4>Your characters</h4><p>Saved on this device, in this browser. For a copy you can keep elsewhere, use Export JSON in the ⋯ menu, or in a character’s menu on the Characters screen.</p>'+
   '<h4>Credits and licences</h4><ul><li>Fonts: Shippori Mincho, EB Garamond and Noto Sans JP (SIL Open Font License).</li>'+
   '<li>Export to PDF: pdf-lib and fontkit (MIT); DejaVu Sans (Bitstream Vera licence).</li><li>Library reader: PDF.js (Apache 2.0) and OpenJPEG (BSD).</li></ul>'+
   '<details><summary>Show the full licence notices</summary></details></div></div>';
  document.body.appendChild(o);
  if(mon){const m=document.getElementById('clanMonColophon').cloneNode(true);m.removeAttribute('id');m.classList.add('g5-about-mon');
   const body=o.querySelector('.g5-about-body');body.insertBefore(m,body.firstChild);if(ring)m.classList.add('g5-ring');}
  else if(ring)o.querySelector('.roll-modal').classList.add('g5-ring');
 },{css:ABOUT_CSS,build:LIVE_BUILD,mon,ring});
 await settle(p);
 return p.evaluate(()=>{const r=document.querySelector('#g5AboutOverlay .roll-modal').getBoundingClientRect();return {x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.width),h:Math.round(r.height)};});
}
async function closeAbout(p){await p.evaluate(()=>{const o=document.getElementById('g5AboutOverlay');if(o)o.remove();});}
async function menu(p,{about=false,ring=false}={}){
 await p.evaluate(()=>{const m=document.getElementById('pm128Menu');if(m&&!m.hidden)document.getElementById('pm128More').click();});
 await p.locator('#pm128More').click();await wait(250);
 await p.evaluate(({about,ring})=>{const m=document.getElementById('pm128Menu');const x=document.getElementById('g5AboutItem');if(x)x.remove();
  if(about){const h=document.getElementById('al71SheetHistory');const b=h.cloneNode(true);b.id='g5AboutItem';b.textContent='About';m.appendChild(b);if(ring)b.classList.add('g5-ring');}
  else if(ring)[...m.querySelectorAll('[role=menuitem]')].forEach(b=>{});},{about,ring});
 await settle(p);
 return p.evaluate(()=>{const r=document.getElementById('pm128Menu').getBoundingClientRect();const h=document.querySelector('.pm128-actions,#pm128Actions').getBoundingClientRect();
  return {x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.width),h:Math.round(r.height),bottom:Math.round(r.bottom),right:Math.round(r.right),items:[...document.querySelectorAll('#pm128Menu [role=menuitem]')].filter(b=>b.offsetParent).map(b=>b.textContent.trim())};});
}
async function closeMenu(p){await p.evaluate(()=>{const x=document.getElementById('g5AboutItem');if(x)x.remove();const m=document.getElementById('pm128Menu');if(m&&!m.hidden)document.getElementById('pm128More').click();});await settle(p);}
async function shot(p,file,clip){await p.screenshot({path:path.join(out,file),clip});return file;}

(async()=>{
 const b=await chromium.launch();
 try{
  // ================= Paper =================
  {
   const {c,p}=await open(b,false,'dense');await mode(p,'play');await inject(p);
   // Now, whole: from a laptop window, and (next block) from a phone window, to show they print the same.
   R.measured.now=await paper(p,'now.pdf',{measure:true});
   const FR={
    rings:"G5.sec('Rings & Traits')",
    lordMoon:"G5.entry('disadvList','Lord Moon’s Curse')",
    zakyo:"G5.entry('advList','Zakyo Toshi Citizen')",
    sense:"[...document.querySelectorAll('.entry')].find(e=>[...e.querySelectorAll('input')].some(i=>i.value==='Sense'))",
    clanBadges:"G5.sec('Clan, Family & School')",
    skills:"G5.sec('Skills')",
    voidCard:"G5.ringCard('Void')",
    seven:"G5.entry('disadvList','Seven Fortunes’ Curse')",
    schools:"document.getElementById('addSchoolHint').closest('.field')||document.getElementById('addSchoolHint').parentElement",
    armor:"G5.combat('Armor & TN')",
    weapons:"G5.combat('Weapons')",
    missingLimb:"G5.entry('disadvList','Missing Limb')",
    combat:"G5.sec('Combat')"
   };
   const pair=async(card,name,change,frame,extra={})=>{
    const nowF=`${card}-${name}-now.pdf`,aftF=`${card}-${name}-after.pdf`;
    await paper(p,nowF,{marks:change,after:false,frame:FR[frame]});
    await paper(p,aftF,{changes:[change],marks:change,after:true,frame:FR[frame]});
    return {nowF,aftF};
   };
   // B12 · Rings
   let x=await pair('b12rings','rings','rings','rings');
   place('b12rings',{name:'Rings & Traits, on paper (A4)',device:'paper',figs:[{cls:'now',cap:'Now',pdf:x.nowF,crop:'frame'},{cls:'after',cap:'After',pdf:x.aftF,crop:'frame'}]});
   R.measured.ringsAfter=(await paper(p,'m-rings.pdf',{changes:['rings'],measure:true}));
   // B12 · Buttons
   x=await pair('b12controls','lordmoon','controls','lordMoon');
   place('b12controls',{name:'A Disadvantage on paper: Lord Moon’s Curse',device:'paper',figs:[{cls:'now',cap:'Now',pdf:x.nowF,crop:'frame'},{cls:'after',cap:'After',pdf:x.aftF,crop:'frame'}]});
   x=await pair('b12controls','zakyo','controls','zakyo');
   place('b12controls',{name:'An Advantage on paper: Zakyo Toshi Citizen',device:'paper',figs:[{cls:'now',cap:'Now',pdf:x.nowF,crop:'frame'},{cls:'after',cap:'After',pdf:x.aftF,crop:'frame'}]});
   x=await pair('b12controls','sense','controls','sense');
   place('b12controls',{name:'A spell on paper: Sense',device:'paper',figs:[{cls:'now',cap:'Now',pdf:x.nowF,crop:'frame'},{cls:'after',cap:'After',pdf:x.aftF,crop:'frame'}]});
   x=await pair('b12controls','limb','controls','missingLimb');
   place('b12controls',{name:'A choice not yet made on paper: Missing Limb',device:'paper',figs:[{cls:'now',cap:'Now',pdf:x.nowF,crop:'frame'},{cls:'after',cap:'After',pdf:x.aftF,crop:'frame'}]});
   R.measured.controlsAfter=(await paper(p,'m-controls.pdf',{changes:['controls'],measure:true}));
   // B12 · Roll column
   x=await pair('b12roll','skills','roll','skills');
   place('b12roll',{name:'Skills, on paper',device:'paper',figs:[{cls:'now',cap:'Now',pdf:x.nowF,crop:'frame'},{cls:'after',cap:'After',pdf:x.aftF,crop:'frame'}]});
   R.measured.rollAfter=(await paper(p,'m-roll.pdf',{changes:['roll'],measure:true}));
   // B12 · Screen-only sentences
   x=await pair('b12hints','void','hints','voidCard');
   place('b12hints',{name:'The Void Ring on paper',device:'paper',figs:[{cls:'now',cap:'Now',pdf:x.nowF,crop:'frame'},{cls:'after',cap:'After',pdf:x.aftF,crop:'frame'}]});
   x=await pair('b12hints','armor','hints','armor');
   place('b12hints',{name:'Combat’s Armor & TN on paper',device:'paper',figs:[{cls:'now',cap:'Now',pdf:x.nowF,crop:'frame'},{cls:'after',cap:'After',pdf:x.aftF,crop:'frame'}]});
   x=await pair('b12hints','seven','hints','seven');
   place('b12hints',{name:'Seven Fortunes’ Curse on paper',device:'paper',figs:[{cls:'now',cap:'Now',pdf:x.nowF,crop:'frame'},{cls:'after',cap:'After',pdf:x.aftF,crop:'frame'}]});
   R.measured.hintsAfter=(await paper(p,'m-hints.pdf',{changes:['hints'],measure:true}));
   // B12 · Advantages at the top (whole page where the section starts)
   await paper(p,'b12adv-now.pdf',{marks:'adv'});
   await paper(p,'b12adv-after.pdf',{changes:['adv'],marks:'adv',after:true});
   place('b12adv',{name:'Advantages & Disadvantages, on paper (the page where it starts)',device:'paper',figs:[{cls:'now',cap:'Now',pdf:'b12adv-now.pdf',crop:'page:Advantages & Disadvantages'},{cls:'after',cap:'After',pdf:'b12adv-after.pdf',crop:'page:Advantages & Disadvantages'}]});
   R.measured.advAfter=(await paper(p,'m-adv.pdf',{changes:['adv'],measure:true}));
   // B12 · Flow
   await paper(p,'b12flow-after.pdf',{changes:['flow']});
   place('b12flow',{name:'The whole print, page by page (A4)',device:'paper',figs:[{cls:'now',cap:'Now',pdf:'now.pdf',crop:'pages'},{cls:'after',cap:'After',pdf:'b12flow-after.pdf',crop:'pages'}]});
   R.measured.flowAfter=(await paper(p,'m-flow.pdf',{changes:['flow'],measure:true}));
   // B12 · Empty boxes
   x=await pair('b12empty','combat','empty','combat');
   place('b12empty',{name:'Combat, on paper',device:'paper',figs:[{cls:'now',cap:'Now',pdf:x.nowF,crop:'frame'},{cls:'after',cap:'After',pdf:x.aftF,crop:'frame'}]});
   R.measured.emptyAfter=(await paper(p,'m-empty.pdf',{changes:['empty'],measure:true}));
   // B12 · Everything together
   const ALL=['rings','controls','roll','hints','adv','flow','empty'];
   R.measured.allAfter=await paper(p,'b12keep-after.pdf',{changes:ALL,measure:true});
   place('b12keep',{name:'The whole print with every change on this board’s paper cards (A4)',device:'paper',figs:[{cls:'now',cap:'Now',pdf:'now.pdf',crop:'pages'},{cls:'after',cap:'After',pdf:'b12keep-after.pdf',crop:'pages'}]});
   // B13 · the footer on paper (the last page)
   await paper(p,'b13footer-paper-now.pdf',{marks:'footer'});
   await paper(p,'b13footer-paper-after.pdf',{changes:['footer'],marks:'footer',after:true});
   R.errors.push(...p.errors);await c.close();
  }
  // Now, printed from a phone window: compared page by page with the laptop's in make_pictures.py.
  {
   const {c,p}=await open(b,true,'dense');await mode(p,'play');await inject(p);
   await p.evaluate(()=>window.G5.clear());
   await p.emulateMedia({media:null});
   await p.pdf({path:path.join(out,'now-phone.pdf'),format:'A4'});
   R.errors.push(...p.errors);await c.close();
  }
  // ================= Screen =================
  for(const dev of ['phone','laptop']){
   const phone=dev==='phone';const W=phone?390:1440,H=phone?844:1000;
   const {c,p}=await open(b,phone,'dense');await mode(p,'play');await inject(p);
   await p.evaluate(()=>{const s=document.querySelector('.status, #status');});
   // The ⋯ menu, Now and After.
   // After first, so Now and After share one clip (the longer menu's): same size, side by side on the board.
   const mAft=await menu(p,{about:true,ring:true});
   const lx=Math.max(0,mAft.right-400),ly=Math.max(0,mAft.y-90);
   const clipM=phone?{x:0,y:0,width:W,height:Math.min(H,mAft.bottom+70)}:{x:lx,y:ly,width:Math.min(430,W-lx),height:Math.min(H-ly,mAft.bottom+40-ly)};
   await shot(p,`b13about-${dev}-menu-after.png`,clipM);
   await closeMenu(p);
   const mNow=await menu(p);
   await shot(p,`b13about-${dev}-menu-now.png`,clipM);
   R.measured[dev+'Menu']={now:mNow.items,after:mAft.items};
   await closeMenu(p);
   // About, After only.
   const ab=await about(p,{ring:true});
   await shot(p,`b13about-${dev}-window.png`,phone?{x:0,y:0,width:W,height:H}:{x:Math.max(0,ab.x-60),y:Math.max(0,ab.y-40),width:Math.min(W,ab.w+120),height:Math.min(H-Math.max(0,ab.y-40),ab.h+80)});
   R.measured[dev+'About']=ab;
   await closeAbout(p);
   place('b13about',{name:`The ⋯ menu, on a ${phone?'phone':'laptop'}`,device:dev,figs:[{cls:'now',cap:'Now',file:`b13about-${dev}-menu-now.png`},{cls:'after',cap:'After',file:`b13about-${dev}-menu-after.png`}]});
   place('b13about',{name:`About, on a ${phone?'phone':'laptop'} (new)`,device:dev,figs:[{cls:'after',cap:'After: About, opened from the ⋯ menu',file:`b13about-${dev}-window.png`}]});
   // The footer at the end of the Background page.
   await tab(p,'Background');await wait(300);
   await p.evaluate(()=>{G5.footer().scrollIntoView({block:'end',inline:'nearest'});});await wait(400);
   await p.evaluate(()=>G5.ringAt(G5.footer()));
   const fb=await p.evaluate(()=>{const f=G5.footer();const r=f.getBoundingClientRect();const sec=f.parentElement.querySelector('.section');const s=sec?sec.getBoundingClientRect():r;return {top:Math.round(r.top),bottom:Math.round(r.bottom),secBottom:Math.round(s.bottom)};});
   const clipF=phone?{x:0,y:Math.max(0,fb.top-260),width:W,height:H-Math.max(0,fb.top-260)}:{x:0,y:Math.max(0,fb.top-220),width:W,height:H-Math.max(0,fb.top-220)};
   await shot(p,`b13footer-${dev}-now.png`,clipF);
   await p.evaluate(()=>{G5.clear();G5.footer().style.display='none';});await wait(300);
   await shot(p,`b13footer-${dev}-after.png`,clipF);
   R.measured[dev+'Footer']=fb;
   await p.evaluate(()=>{G5.footer().style.display='';});
   place('b13footer',{name:`The end of the Background page, on a ${phone?'phone':'laptop'}`,device:dev,figs:[{cls:'now',cap:'Now',file:`b13footer-${dev}-now.png`},{cls:'after',cap:'After',file:`b13footer-${dev}-after.png`}]});
   // The Clan mon in the tab bar.
   const bar=await p.evaluate(()=>{const r=document.getElementById('carTabbar').getBoundingClientRect();return {top:Math.round(r.top),h:Math.round(r.height)};});
   const clipT={x:0,y:Math.max(0,bar.top-(phone?24:16)),width:W,height:H-Math.max(0,bar.top-(phone?24:16))};
   const monTabs=phone?['Clan & School','Identity','Adv & Disadv']:['Clan & School'];
   R.measured[dev+'Mon']=[];
   for(const t of monTabs){
    await tab(p,t);await wait(350);
    const m=await p.evaluate(()=>{const e=document.getElementById('clanMonColophon');G5.ringAt(e);const r=e.getBoundingClientRect();const a=document.querySelector('#carTabbarInner [aria-selected=true]').getBoundingClientRect();
     return {x:Math.round(r.x),w:Math.round(r.width),activeX:Math.round(a.x),activeW:Math.round(a.width),opacity:getComputedStyle(e).opacity};});
    m.tab=t;R.measured[dev+'Mon'].push(m);
    const slug=t.replace(/[^A-Za-z]+/g,'').toLowerCase();
    // On a laptop the bar is 1440 px wide: the picture keeps the 720 px round the mon, so the tab names stay readable.
    const clipK=phone?clipT:Object.assign({},clipT,{x:Math.max(0,Math.min(W-720,m.x+m.w/2-360)),width:720});
    await shot(p,`b13mon-${dev}-${slug}-now.png`,clipK);
    await p.evaluate(()=>{G5.clear();const e=document.getElementById('clanMonColophon');e.style.visibility='hidden';});await wait(150);
    await shot(p,`b13mon-${dev}-${slug}-after.png`,clipK);
    await p.evaluate(()=>{document.getElementById('clanMonColophon').style.visibility='';});
    place('b13mon',{name:`The tab bar on a ${phone?'phone':'laptop'}, on ${t}`,device:dev,figs:[{cls:'now',cap:'Now',file:`b13mon-${dev}-${slug}-now.png`},{cls:'after',cap:'After',file:`b13mon-${dev}-${slug}-after.png`}]});
   }
   // About with the mon at its head.
   const am=await about(p,{mon:true,ring:true});
   await shot(p,`b13mon-${dev}-about.png`,phone?{x:0,y:0,width:W,height:Math.min(H,am.y+Math.min(am.h,420))}:{x:Math.max(0,am.x-60),y:Math.max(0,am.y-40),width:Math.min(W,am.w+120),height:Math.min(H-Math.max(0,am.y-40),am.h+80)});
   await closeAbout(p);
   place('b13mon',{name:`About, with the mon at its head, on a ${phone?'phone':'laptop'}`,device:dev,figs:[{cls:'after',cap:'After: the Clan’s mon heads About',file:`b13mon-${dev}-about.png`}]});
   R.errors.push(...p.errors);await c.close();
  }
  // The paper part of B13's footer card goes after the screens.
  place('b13footer',{name:'The last page, on paper (A4)',device:'paper',figs:[{cls:'now',cap:'Now',pdf:'b13footer-paper-now.pdf',crop:'last'},{cls:'after',cap:'After',pdf:'b13footer-paper-after.pdf',crop:'last'}]});
 }catch(e){R.errors.push(String(e&&e.stack||e));}
 finally{fs.writeFileSync(path.join(out,'cards.json'),JSON.stringify(R,null,1)+'\n');await b.close();}
 console.log('errors',R.errors.length,R.errors.slice(0,3).join('\n'));
})();
