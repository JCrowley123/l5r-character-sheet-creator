'use strict';
// Release 15b group 3, round 3: the Search bar as revised after the owner's round-2 note (3 December 2026): the bar is
// kept, hidden while scrolling down and back on scrolling up, with no gap above or beside it through which the list
// shows. Drawn on the build the owner checked (B16's), in the test browser only; no application file is edited.
// Usage: ../mockup/run.sh cards-r3.cjs <out folder>
const C=require('../mockup/common.cjs');const {fs,path,chromium,sha,bytes,settle,wait}=C;
const out=path.resolve(process.argv[2]);fs.mkdirSync(out,{recursive:true});
const R={source_sha256:sha,bytes,captured_utc:new Date().toISOString(),cards:{},errors:[],measured:{}};
const rec=(card,place)=>{(R.cards[card]=R.cards[card]||{places:[]}).places.push(place);return place;};
// The bar: Back, the search box and Home, as round 2, now flush with the panel's top and side edges. The panel that
// scrolls Search has its own padding, and a sticky bar stops at that padding, which left a strip above the bar and a
// margin at each side; the bar now reaches past it on every side with the same padding inside, so nothing shows round it.
const BAR_CSS=`.g3r3-bar{position:sticky;z-index:6;display:flex;align-items:center;gap:8px;box-sizing:border-box;
 transition:transform .18s ease;border-bottom:1px solid var(--line,#d8ccb4);box-shadow:0 6px 8px -8px rgba(0,0,0,.25)}
.g3r3-bar.g3r3-away{transform:translateY(calc(-100% - 2px));box-shadow:none}
.g3r3-bar .s14-input{flex:1 1 auto;min-width:0;width:auto}
.g3r3-bar button{flex:0 0 auto;min-height:44px;padding:8px 10px;background:none;border:none;border-radius:0;color:var(--shu-dark,#8c2c2c);
 font-size:.95rem;text-transform:none;letter-spacing:.02em;white-space:nowrap}
.g3r3-moved{display:none!important}`;
async function bar(p){
 return p.evaluate(css=>{if(!document.getElementById('g3r3-css')){const s=document.createElement('style');s.id='g3r3-css';s.textContent=css;document.head.appendChild(s);}
  const page=document.querySelector('.s14-page');const panel=page.closest('.cl11-panel');const ps=getComputedStyle(panel);
  const pr=panel.getBoundingClientRect(),gr=page.getBoundingClientRect();
  const padT=parseFloat(ps.paddingTop),left=gr.left-pr.left-parseFloat(ps.borderLeftWidth),right=pr.right-gr.right-parseFloat(ps.borderRightWidth);
  const input=page.querySelector('.s14-input');const inDetail=!!document.querySelector('.s14-detail:not([hidden])');
  const crumb=page.querySelector('.s14-crumb');const start=!inDetail&&!(input.value||'')&&(!crumb||crumb.hidden);
  let b=page.querySelector('.g3r3-bar');
  if(!b){b=document.createElement('div');b.className='g3r3-bar';input.parentNode.insertBefore(b,input);
   for(let a=panel;a;a=a.parentElement){const bg=getComputedStyle(a).backgroundColor;if(bg&&bg!=='rgba(0, 0, 0, 0)'&&bg!=='transparent'){b.style.background=bg;break;}}}
  // Flush: stuck at the panel's top edge (above its padding), and as wide as the panel inside its border.
  Object.assign(b.style,{top:(-padT)+'px',marginLeft:(-left)+'px',marginRight:(-right)+'px',paddingLeft:left+'px',paddingRight:right+'px',paddingTop:'8px',paddingBottom:'8px'});
  b.textContent='';
  if(!start){const x=document.createElement('button');x.type='button';x.textContent='‹ Back';b.appendChild(x);}
  input.hidden=false;input.style.display='';b.appendChild(input);
  if(!start){const h=document.createElement('button');h.type='button';h.textContent='Home';b.appendChild(h);}
  if(crumb){const up=crumb.querySelector('.s14-up');if(up)up.classList.add('g3r3-moved');}
  const back=document.querySelector('.s14-detail [data-s14="back"]');if(back)back.classList.add('g3r3-moved');
  return {panelPadding:{top:padT,left,right},barHeight:Math.round(b.getBoundingClientRect().height)};},BAR_CSS);
}
const away=(p,on)=>p.evaluate(on=>{const b=document.querySelector('.g3r3-bar');if(b)b.classList.toggle('g3r3-away',on);},on);
// What the screen shows right under the tab row: the bar, or the list.
const under=p=>p.evaluate(()=>{const nav=document.querySelector('.cl11-nav');const y=Math.round(nav.getBoundingClientRect().bottom)+2;
 const at=x=>{const e=document.elementFromPoint(x,y);return e?(e.closest('.g3r3-bar')?'bar':(e.closest('.s14-row,.s14-detail,.s14-list')?'list':e.tagName.toLowerCase()+'.'+String(e.className).split(' ')[0])):null;};
 return {y,left:at(4),middle:at(Math.round(innerWidth/2)),right:at(innerWidth-4)};});
async function search(b,dev){
 const phone=dev==='phone';const {c,p}=await C.open(b,phone,null,null);
 const scrollTo=async y=>{await p.evaluate(y=>{document.querySelector('.s14-page').closest('.cl11-panel').scrollTop=y;},y);await settle(p);await wait(250);};
 const shot=async file=>{await settle(p);await wait(120);await p.screenshot({path:path.join(out,file)});};
 const reset=async()=>{await p.reload({waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.__L5R_TEST__?.CL11?.ready,null,{timeout:60000});await p.waitForFunction(()=>!document.getElementById('l5rSplash'),null,{timeout:30000});};
 const openCat=async()=>{await p.evaluate(()=>window.__L5R_TEST__.SEARCHPAGE14.open({text:'',category:'schools'}));await settle(p);await wait(300);};
 try{
  await openCat();await scrollTo(2400);
  let r=rec('s14nav2',{name:'Scrolling down the Schools list, '+(phone?'on a phone':'on a laptop'),device:dev,files:{}});
  r.files.now=`r3-${dev}-down-now.png`;await shot(r.files.now);
  r.bar=await bar(p);await away(p,true);await scrollTo(2400);r.under=await under(p);r.files.after=`r3-${dev}-down-after.png`;await shot(r.files.after);
  r=rec('s14nav2',{name:'Then scrolling up a little: the bar comes back, '+(phone?'on a phone':'on a laptop'),device:dev,files:{}});
  await away(p,false);await scrollTo(2300);r.files.now=`r3-${dev}-up-r2.png`;
  // "Now" on this place is round 2's bar (with its gap), drawn again, so the change asked for is what differs.
  await p.evaluate(()=>{const b=document.querySelector('.g3r3-bar');Object.assign(b.style,{top:'0px',marginLeft:'-2px',marginRight:'-2px',paddingLeft:'2px',paddingRight:'2px'});});
  await scrollTo(2300);r.round2=await under(p);await shot(r.files.now);
  await bar(p);await scrollTo(2300);r.under=await under(p);r.files.after=`r3-${dev}-up-after.png`;await shot(r.files.after);
  if(phone){
   await reset();await openCat();
   await p.evaluate(()=>{const x=[...document.querySelectorAll('.s14-row')].find(e=>e.querySelector('.s14-name').textContent==='Bayushi Courtier');x.click();});await settle(p);await wait(400);
   r=rec('s14nav2',{name:'A long entry (Bayushi Courtier) near its end, after scrolling up a little, on a phone',device:dev,files:{}});
   await scrollTo(100000);r.files.now='r3-phone-entry-now.png';await shot(r.files.now);
   await bar(p);await scrollTo(100000);await p.evaluate(()=>{const s=document.querySelector('.s14-page').closest('.cl11-panel');s.scrollTop=s.scrollTop-120;});await settle(p);await wait(250);
   r.under=await under(p);r.files.after='r3-phone-entry-after.png';await shot(r.files.after);
   await reset();await openCat();
   r=rec('s14nav2',{name:'The top of the Schools list, on a phone',device:dev,files:{}});
   r.files.now='r3-phone-top-now.png';await shot(r.files.now);r.bar=await bar(p);r.files.after='r3-phone-top-after.png';await shot(r.files.after);
  }
 }catch(e){R.errors.push(`search/${dev}: ${String(e).split('\n')[0]}`);}
 R.errors.push(...p.errors.map(e=>'search page: '+e));await c.close().catch(()=>{});
}
(async()=>{
 const b=await chromium.launch();
 try{for(const dev of ['phone','laptop'])await search(b,dev);}
 finally{fs.writeFileSync(path.join(out,'cards.json'),JSON.stringify(R,null,1)+'\n');await b.close();}
 for(const [k,v] of Object.entries(R.cards))console.log(k,v.places.length,'places');
 console.log('done',sha.slice(0,12),'errors',R.errors.length);for(const e of R.errors)console.log(' !',e);
})().catch(e=>{console.error(e);process.exit(1);});
