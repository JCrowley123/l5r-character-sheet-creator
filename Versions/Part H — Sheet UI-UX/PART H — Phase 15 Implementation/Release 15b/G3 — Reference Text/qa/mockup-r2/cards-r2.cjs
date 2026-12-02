'use strict';
// Release 15b group 3, round 2: the board's pictures, on the build the owner checked on the device round (B16's: every
// unit of group 3; the same bytes as the claude-release-15b-b16 preview's page). "Now" is that build as it is;
// "after" has one proposal drawn on it (proposals-r2.cjs). Phone 375 x 812 (touch, scale 2); laptop 1440 x 1000
// (scale 2). Scratch only: no application file is edited. Usage: ../mockup/run.sh cards-r2.cjs <out folder>
const C=require('../mockup/common.cjs');const {fs,path,chromium,sha,bytes,settle,tab,mode,wait}=C;
const P=require('./proposals-r2.cjs');
const out=path.resolve(process.argv[2]);fs.mkdirSync(out,{recursive:true});
const R={source_sha256:sha,bytes,captured_utc:new Date().toISOString(),cards:{},errors:[],wide:{}};
const clone=o=>JSON.parse(JSON.stringify(o));
function fixture(){const f=clone(C.DENSE);f.fields.f_name='G3 Kuni Shugenja';const file=path.join(out,'g3-kuni.l5r.json');fs.writeFileSync(file,JSON.stringify(f));return {file,name:f.fields.f_name};}
const rec=(card,place)=>{(R.cards[card]=R.cards[card]||{places:[]}).places.push(place);return place;};
async function ring(p,sels){await p.evaluate(([css,sels])=>{if(!document.getElementById('g3-ring-css')){const s=document.createElement('style');s.id='g3-ring-css';s.textContent=css;document.head.appendChild(s);}
 document.querySelectorAll('.g3-ring').forEach(e=>e.classList.remove('g3-ring'));sels.forEach(s=>document.querySelectorAll(s).forEach(e=>e.classList.add('g3-ring')));},[P.RING_CSS,sels]);}
const unring=p=>p.evaluate(()=>document.querySelectorAll('.g3-ring').forEach(e=>e.classList.remove('g3-ring')));
async function region(p,file,sels,{pad=12,wide=null,block='center'}={}){
 const box=await p.evaluate(([sels,pad,wide,block])=>{const els=sels.map(s=>document.querySelector(s)).filter(e=>e&&e.getClientRects().length);
  els[0].scrollIntoView({block});const rs=els.map(e=>e.getBoundingClientRect());
  let l=Math.min(...rs.map(r=>r.left)),r=Math.max(...rs.map(r=>r.right));const t=Math.min(...rs.map(r=>r.top)),b=Math.max(...rs.map(r=>r.bottom));
  if(wide){const w=document.querySelector(wide).getBoundingClientRect();l=Math.min(l,w.left);r=Math.max(r,w.right);}
  const x=Math.max(0,l-pad),y=Math.max(0,t-pad);return {x,y,width:Math.min(innerWidth,r+pad)-x,height:Math.min(innerHeight,b+pad)-y};},[sels,pad,wide,block]);
 await settle(p);await wait(80);await p.screenshot({path:path.join(out,file),clip:box});return box;
}
const tops=p=>p.evaluate(()=>{const t=id=>Math.round(document.getElementById(id).getBoundingClientRect().top);return {clan:t('cfs_clan'),family:t('cfs_family'),school:t('cfs_school')};});

// ---------------- Cards 1 and 2: the Clan & School page ----------------
async function cfs(b,dev,fx){
 const phone=dev==='phone';const {c,p}=await C.open(b,phone,fx.file,fx.name);
 try{
  await mode(p,'management');await tab(p,'Clan & School');await wait(200);
  const PICK=['#cfsSection > h2','#cfs_applySchool','#cfs_clan'];
  if(!phone){
   let r=rec('b06clan',{name:'Manage, on a laptop',device:dev,mode:'management',files:{}});
   r.now=await tops(p);await ring(p,['#cfs_clan']);r.files.now='clan-laptop-manage-now.png';await region(p,r.files.now,PICK,{wide:'#cfsSection',pad:6,block:'start'});
   r.after=await P.clanTop(p);r.files.after='clan-laptop-manage-after.png';await region(p,r.files.after,PICK,{wide:'#cfsSection',pad:6,block:'start'});await unring(p);
   await p.evaluate(()=>{document.querySelector('#cfsSection > .grid').style.alignItems='';});
   // In Play the Apply buttons are hidden, so the three already line up (unchanged).
   await mode(p,'play');await tab(p,'Clan & School');await wait(150);
   r=rec('b06clan',{name:'Play, on a laptop (already in line; unchanged)',device:dev,mode:'play',files:{},only:'now'});
   r.now=await tops(p);r.files.now='clan-laptop-play.png';await region(p,r.files.now,['#cfsSection > h2','#cfs_school','#cfs_clan'],{wide:'#cfsSection',pad:6,block:'start'});
   await mode(p,'management');await tab(p,'Clan & School');
  }else{
   const r=rec('b06clan',{name:'Manage, on a phone (one under the other; unchanged)',device:dev,mode:'management',files:{},only:'now'});
   r.now=await tops(p);r.files.now='clan-phone-manage.png';await region(p,r.files.now,['#cfs_clan','#cfs_applySchool'],{wide:'#cfsSection',pad:6,block:'start'});
  }
  // Card 2: the badges.
  for(const m of (phone?['management','play']:['management'])){
   await mode(p,m);await tab(p,'Clan & School');await wait(150);
   const r=rec('b06ring',{name:(m==='play'?'Play':'Manage')+', '+(phone?'on a phone':'on a laptop'),device:dev,mode:m,files:{}});
   r.now=await p.evaluate(()=>[...document.querySelectorAll('#cfs_appliedAffinity .school-affinity-badge')].map(b=>({text:b.innerText.replace(/\s+/g,' ').trim(),
    char:(b.querySelector('.badge-hint')||{}).textContent,transform:getComputedStyle(b).textTransform,height:Math.round(b.getBoundingClientRect().height)})));
   const S=phone?['#cfs_appliedAffinity','#sl15School']:['#cfs_appliedAffinity','#sl15School'];
   await ring(p,['#cfs_appliedAffinity .badge-hint']);r.files.now=`ring-${dev}-${m}-now.png`;await region(p,r.files.now,S,{wide:'#cfsSection',pad:6});
   r.after=await P.badgeRing(p);await ring(p,['#cfs_appliedAffinity .g3r2-ring']);r.files.after=`ring-${dev}-${m}-after.png`;await region(p,r.files.after,S,{wide:'#cfsSection',pad:6});await unring(p);
   if(m==='management'&&phone){
    // The sheet's own ring i, for comparison: the School line's i (B06) on the same page.
    const s=rec('b06ring',{name:'The agreed ring i, on the same page (the School line’s, B06)',device:dev,files:{},only:'now'});
    s.files.now='ring-phone-school-i.png';await region(p,s.files.now,['#sl15School'],{wide:'#cfsSection',pad:6});
   }
   // Start the next mode from the build as it is: reload, then import the test character again.
   await p.reload({waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.__L5R_TEST__?.CL11?.ready,null,{timeout:60000});await p.waitForFunction(()=>!document.getElementById('l5rSplash'),null,{timeout:30000});
   await p.locator('#fileImport').setInputFiles(fx.file);await p.waitForFunction(n=>document.getElementById('f_name').value===n,fx.name);await wait(500);
  }
  if(!phone){
   // The same job elsewhere for card 1: every grid on every page, in Manage on a laptop, whose cells are aligned to
   // the bottom and do not start at the same height.
   await mode(p,'management');
   const tabs=await p.evaluate(()=>[...document.querySelectorAll('.car-page')].map(s=>s.dataset.tabLabel));R.wide.grids=[];
   for(const t of tabs){await tab(p,t);R.wide.grids.push(...await p.evaluate(t=>{const page=[...document.querySelectorAll('.car-page')].find(s=>s.dataset.tabLabel===t);
    return [...page.querySelectorAll('.grid')].filter(g=>g.getClientRects().length&&getComputedStyle(g).alignItems==='end').map(g=>{
     const cells=[...g.children].filter(e=>e.getClientRects().length);const rows={};cells.forEach(e=>{const r=e.getBoundingClientRect();const k=Math.round(r.bottom);(rows[k]=rows[k]||[]).push(Math.round(r.top));});
     const uneven=Object.values(rows).some(ts=>ts.length>1&&Math.max(...ts)-Math.min(...ts)>4);
     return uneven?{tab:t,section:(g.closest('.section')||{}).id||'',labels:cells.map(e=>((e.querySelector('label')||{}).textContent||'').trim()).filter(Boolean).slice(0,6),
      tops:cells.map(e=>Math.round(e.getBoundingClientRect().top))}:null;}).filter(Boolean);},t));}
  }
 }catch(e){R.errors.push(`cfs/${dev}: ${String(e).split('\n')[0]}`);}
 R.errors.push(...p.errors.map(e=>'cfs page: '+e));await c.close().catch(()=>{});
}

// ---------------- Card 3: Search ----------------
async function search(b,dev){
 const phone=dev==='phone';const {c,p}=await C.open(b,phone,null,null);
 const panel=()=>p.evaluate(()=>{const sc=document.querySelector('.s14-page').closest('.cl11-panel');return {top:Math.round(sc.scrollTop),height:sc.scrollHeight,view:sc.clientHeight};});
 const scrollTo=async y=>{await p.evaluate(y=>{document.querySelector('.s14-page').closest('.cl11-panel').scrollTop=y;},y);await settle(p);await wait(200);};
 const shot=async file=>{await settle(p);await wait(100);await p.screenshot({path:path.join(out,file)});};
 const reset=async()=>{await p.reload({waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.__L5R_TEST__?.CL11?.ready,null,{timeout:60000});await p.waitForFunction(()=>!document.getElementById('l5rSplash'),null,{timeout:30000});};
 const openCat=async()=>{await p.evaluate(()=>window.__L5R_TEST__.SEARCHPAGE14.open({text:'',category:'schools'}));await settle(p);await wait(300);};
 try{
  // The Schools list, scrolled a long way: what is left to go back with.
  await openCat();await scrollTo(2400);
  let r=rec('s14nav',{name:'The Schools list, scrolled down, '+(phone?'on a phone':'on a laptop'),device:dev,files:{}});
  r.now=await panel();r.files.now=`nav-${dev}-list-now.png`;await shot(r.files.now);
  r.after=await P.searchBar(p);await scrollTo(2400);r.files.after=`nav-${dev}-list-after.png`;await shot(r.files.after);
  if(phone){
   // A long entry, read to its end.
   await reset();await openCat();
   await p.evaluate(()=>{const b=[...document.querySelectorAll('.s14-row')].find(x=>x.querySelector('.s14-name').textContent==='Bayushi Courtier');b.click();});await settle(p);await wait(400);
   await scrollTo(100000);r=rec('s14nav',{name:'A long entry (Bayushi Courtier), read to its end, on a phone',device:dev,files:{}});
   r.now=await panel();r.files.now='nav-phone-entry-now.png';await shot(r.files.now);
   r.after=await P.searchBar(p);await scrollTo(100000);r.files.after='nav-phone-entry-after.png';await shot(r.files.after);
   // The top of a category, and Search's start, so the bar is seen where it begins.
   await reset();await openCat();r=rec('s14nav',{name:'The top of the Schools list, on a phone',device:dev,files:{}});
   r.now=await panel();r.files.now='nav-phone-top-now.png';await shot(r.files.now);
   r.after=await P.searchBar(p);r.files.after='nav-phone-top-after.png';await shot(r.files.after);
   await reset();await p.evaluate(()=>window.__L5R_TEST__.SEARCHPAGE14.open({text:'',category:null}));await settle(p);await wait(300);
   r=rec('s14nav',{name:'Search’s start, on a phone (nothing to go back to)',device:dev,files:{}});
   r.now=await panel();r.files.now='nav-phone-start-now.png';await shot(r.files.now);
   r.after=await P.searchBar(p);r.files.after='nav-phone-start-after.png';await shot(r.files.after);
   // The same job elsewhere: the Characters screen's other panels, and what the screen keeps in view.
   R.wide.panels=await p.evaluate(async()=>{const view=document.querySelector('.cl11-view');const out=[];
    const nav=view.querySelector('.cl11-nav');const navR=nav?nav.getBoundingClientRect():null;
    for(const name of ['Characters','Library','Search']){const b=[...view.querySelectorAll('.cl11-nav button, .cl11-nav [role=tab]')].find(x=>x.textContent.trim()===name);if(!b)continue;b.click();await new Promise(r=>setTimeout(r,400));
     const pn=[...view.querySelectorAll('.cl11-panel')].find(x=>x.getClientRects().length&&getComputedStyle(x).display!=='none');
     out.push({tab:name,height:pn?pn.scrollHeight:null,view:pn?pn.clientHeight:null});}
    const bar=document.querySelector('.ab113-bar');const barR=bar?bar.getBoundingClientRect():null;
    return {panels:out,navTop:navR?Math.round(navR.top):null,navHeight:navR?Math.round(navR.height):null,navText:nav?nav.innerText.replace(/\s+/g,' ').trim():null,
     appBarTop:barR?Math.round(barR.top):null,appBarHeight:barR?Math.round(barR.height):null,screen:innerHeight};});
  }
 }catch(e){R.errors.push(`search/${dev}: ${String(e).split('\n')[0]}`);}
 R.errors.push(...p.errors.map(e=>'search page: '+e));await c.close().catch(()=>{});
}
(async()=>{
 const b=await chromium.launch();const fx=fixture();
 try{for(const dev of ['laptop','phone']){await cfs(b,dev,fx);await search(b,dev);}}
 finally{fs.writeFileSync(path.join(out,'cards.json'),JSON.stringify(R,null,1)+'\n');await b.close();}
 for(const [k,v] of Object.entries(R.cards))console.log(k,v.places.length,'places');
 console.log('done',sha.slice(0,12),'errors',R.errors.length);for(const e of R.errors)console.log(' !',e);
})().catch(e=>{console.error(e);process.exit(1);});
