'use strict';
// Release 15b group 4 (B07, B08: Search's controls), the board's pictures and every value it quotes. Drawn on the live
// build (main 50c0e461, application 598a70f0…a727) in the project's test browser only: no application file is edited.
// Each "after" is drawn in the page from Search's own parts:
//  - B19's bar as approved at group 3's round 3 (card s14nav2), drawn as round 3's cards-r3.cjs drew it: "‹ Back", the
//    search box and "Home", flush with the panel's top and side edges, sliding away while scrolling down;
//  - B07 as the audit proposed it: a region that stays at the top of a result list, holding "‹ All categories" with the
//    category, the search box, "Filters" (the category's filters in a disclosure) and "↑ Top";
//  - B08's filter changes: "More filters" (Cost, Value, Item type), Skill naming the kind, All / Clans / Families.
// Usage: run.sh cards.cjs <out folder>
const C=require('./common.cjs');const {fs,path,chromium,sha,bytes,settle,wait}=C;
const out=path.resolve(process.argv[2]);fs.mkdirSync(out,{recursive:true});
const R={source_sha256:sha,bytes,captured_utc:new Date().toISOString(),cards:{},measured:{},errors:[]};
const place=(card,o)=>{(R.cards[card]=R.cards[card]||{places:[]}).places.push(o);return o;};

const CSS=`.g4-bar,.g4-b07{position:sticky;z-index:6;box-sizing:border-box;border-bottom:1px solid var(--line,#d8ccb4);
 box-shadow:0 6px 8px -8px rgba(0,0,0,.25);transition:transform .18s ease}
.g4-bar.g4-away{transform:translateY(calc(-100% - 2px));box-shadow:none}
.g4-row{display:flex;align-items:center;gap:8px}
.g4-row .s14-input{flex:1 1 auto;min-width:0;width:auto;margin:0}
.g4-btn{flex:0 0 auto;min-height:44px;padding:8px 10px;background:none;border:none;border-radius:0;color:var(--shu-dark,#8c2c2c);
 font-size:.95rem;text-transform:none;letter-spacing:.02em;white-space:nowrap;font-family:inherit}
.g4-btn[aria-expanded=true]{text-decoration:underline;text-underline-offset:4px}
.g4-drop{padding:8px 0 4px}
.g4-b07 .s14-crumb{margin:0}
.g4-moved{display:none!important}
.g4-more{flex:1 1 130px;min-width:0;min-height:44px;box-sizing:border-box;padding:8px 10px;font-size:16px;color:var(--ink);
 background:var(--card);border:1px solid var(--line);border-radius:10px;text-align:left;text-transform:none;letter-spacing:0;font-family:inherit}
.g4-more.s141-on{border-color:var(--shu-dark);box-shadow:inset 0 0 0 1px var(--shu-dark)}
.g4-morebox{flex:1 1 100%;display:flex;flex-wrap:wrap;gap:8px}
.g4-morebox[hidden]{display:none!important}
.g4-seg{flex:1 1 100%;display:flex;border:1px solid var(--line);border-radius:10px;overflow:hidden;background:var(--card)}
.g4-seg button{flex:1 1 0;min-height:44px;padding:8px 6px;background:none;border:none;border-radius:0;color:var(--ink);font-size:.95rem;
 text-transform:none;letter-spacing:0;font-family:inherit}
.g4-seg button+button{border-left:1px solid var(--line)}
.g4-seg button[aria-pressed=true]{background:var(--shu-dark,#8c2c2c);color:#fff;font-weight:600}
.g4-ring{outline:3px solid #1d4fd6!important;outline-offset:2px}
.g4-bar.g4-ring,.g4-b07.g4-ring,.g4-drop.g4-ring{outline-offset:-3px}`;

// Page-side helpers, installed after each load.
async function inject(p){
 await p.evaluate(css=>{
  if(!document.getElementById('g4-css')){const s=document.createElement('style');s.id='g4-css';s.textContent=css;document.head.appendChild(s);}
  const G={};window.G4=G;
  G.page=()=>document.querySelector('.s14-page');
  G.panel=()=>G.page().closest('.cl11-panel');
  G.btn=(t,cls)=>{const b=document.createElement('button');b.type='button';b.className='g4-btn'+(cls?' '+cls:'');b.textContent=t;return b;};
  // Flush with the panel's top and side edges, as round 3 drew B19's bar; the controls keep the page's width.
  G.flush=el=>{const panel=G.panel(),page=G.page(),ps=getComputedStyle(panel),pr=panel.getBoundingClientRect(),gr=page.getBoundingClientRect();
   const padT=parseFloat(ps.paddingTop),left=gr.left-pr.left-parseFloat(ps.borderLeftWidth),right=pr.right-gr.right-parseFloat(ps.borderRightWidth);
   for(let a=panel;a;a=a.parentElement){const bg=getComputedStyle(a).backgroundColor;if(bg&&bg!=='rgba(0, 0, 0, 0)'&&bg!=='transparent'){el.style.background=bg;break;}}
   Object.assign(el.style,{top:(-padT)+'px',marginLeft:(-left)+'px',marginRight:(-right)+'px',paddingLeft:left+'px',paddingRight:right+'px',paddingTop:'8px',paddingBottom:'8px'});};
  G.measure=()=>{const b=document.querySelector('.g4-bar,.g4-b07');const i=document.querySelector('.s14-input');
   return {height:b?Math.round(b.getBoundingClientRect().height):0,inputWidth:i?Math.round(i.getBoundingClientRect().width):0};};
  // B19 as approved: Back, the box, Home (the box alone on Search's start); opts.filters and opts.top add B07's extras.
  G.bar=(opts)=>{opts=opts||{};const page=G.page(),input=page.querySelector('.s14-input');
   const inDetail=!!document.querySelector('.s14-detail:not([hidden])');const crumb=page.querySelector('.s14-crumb');
   const start=!inDetail&&!(input.value||'')&&(!crumb||crumb.hidden);
   const bar=document.createElement('div');bar.className='g4-bar';const row=document.createElement('div');row.className='g4-row';bar.appendChild(row);
   input.parentNode.insertBefore(bar,input);G.flush(bar);
   if(!start)row.appendChild(G.btn('‹ Back'));input.hidden=false;input.style.display='';row.appendChild(input);
   if(opts.filters&&!inDetail&&document.getElementById('s141Bar')&&!document.getElementById('s141Bar').hidden){const f=G.btn('Filters','g4-filters');f.setAttribute('aria-expanded','false');row.appendChild(f);}
   if(opts.top&&!inDetail)row.appendChild(G.btn('↑ Top','g4-top'));
   if(!start)row.appendChild(G.btn('Home'));
   const up=page.querySelector('.s14-up');if(up)up.classList.add('g4-moved');
   const back=document.querySelector('.s14-detail [data-s14="back"]');if(back)back.classList.add('g4-moved');
   return G.measure();};
  G.away=on=>{const b=document.querySelector('.g4-bar');if(b)b.classList.toggle('g4-away',on);};
  // The bar's Filters, opened: the category's own filters under the bar's row.
  G.openDrop=()=>{const bar=document.querySelector('.g4-bar,.g4-b07');const f=bar.querySelector('.g4-filters');f.setAttribute('aria-expanded','true');
   const d=document.createElement('div');d.className='g4-drop';d.appendChild(document.getElementById('s141Bar'));bar.appendChild(d);return G.measure();};
  // B07 as audited: "‹ All categories" with the category, then the box, Filters and ↑ Top; it stays while scrolling.
  G.b07=()=>{const page=G.page(),input=page.querySelector('.s14-input'),crumb=page.querySelector('.s14-crumb');
   const reg=document.createElement('div');reg.className='g4-b07';input.parentNode.insertBefore(reg,input);G.flush(reg);
   reg.appendChild(crumb);const row=document.createElement('div');row.className='g4-row';reg.appendChild(row);row.appendChild(input);
   const f=G.btn('Filters','g4-filters');f.setAttribute('aria-expanded','false');row.appendChild(f);row.appendChild(G.btn('↑ Top','g4-top'));
   const fb=document.getElementById('s141Bar');if(fb)fb.classList.add('g4-moved');return G.measure();};
  // B08: the named filters move into "More filters"; a filter on in there shows on the button.
  G.more=(ids,open)=>{const fb=document.getElementById('s141Bar');const box=document.createElement('div');box.className='g4-morebox';
   const btn=document.createElement('button');btn.type='button';btn.className='g4-more';
   ids.forEach(id=>{const s=fb.querySelector('select[data-facet="'+id+'"]');if(s)box.appendChild(s);});
   const on=[...box.querySelectorAll('select')].filter(s=>s.value).length;
   btn.textContent='More filters'+(on?' · '+on:'')+(open?' ▴':' ▾');btn.setAttribute('aria-expanded',open?'true':'false');btn.classList.toggle('s141-on',!!on&&!open);
   const sel=fb.querySelector('select');if(sel)btn.style.font=getComputedStyle(sel).font;
   const clear=fb.querySelector('.s141-clear');fb.insertBefore(btn,clear);fb.insertBefore(box,clear);box.hidden=!open;
   return {buttonWidth:Math.round(btn.getBoundingClientRect().width)};};
  G.relabel=(id,first,map)=>{const s=document.querySelector('#s141Bar select[data-facet="'+id+'"]');if(first){s.options[0].textContent=first;s.setAttribute('aria-label',first.replace(/: any$/,''));}
   if(map)[...s.options].slice(1).forEach(o=>{const m=o.textContent.match(/^(.*) \((\d+)\)$/);if(m&&map[m[1]])o.textContent=map[m[1]]+' ('+m[2]+')';});};
  G.choose=(id,startsWith)=>{const s=document.querySelector('#s141Bar select[data-facet="'+id+'"]');const o=[...s.options].find(o=>o.textContent.startsWith(startsWith));
   window.__L5R_TEST__.FACETPAGE141.set(id,o.value);return o.value;};
  // All / Clans / Families, above the Clan filter; choosing one shows only that kind (drawn: the whole list loaded, the
  // other kind hidden, the count set to the kind's).
  G.seg=(chosen,counts,ids)=>{const fb=document.getElementById('s141Bar');const seg=document.createElement('div');seg.className='g4-seg';seg.setAttribute('role','group');seg.setAttribute('aria-label','Show');
   [['All',counts.all],['Clans',counts.Clan],['Families',counts.Family]].forEach(([t,n])=>{const b=document.createElement('button');b.type='button';b.textContent=t+' ('+n+')';
    b.setAttribute('aria-pressed',String(t===chosen));const sel=fb.querySelector('select');if(sel)b.style.font=getComputedStyle(sel).font;seg.appendChild(b);});fb.insertBefore(seg,fb.firstChild);
   if(chosen!=='All'){const keep=new Set(ids);document.querySelectorAll('.s14-row').forEach(r=>{const li=r.closest('li')||r;li.style.display=keep.has(r.dataset.id)?'':'none';});
    document.querySelector('.s14-count').textContent=ids.length+' entries';document.querySelectorAll('.s14-group,.s14-heading').forEach(h=>h.style.display='none');}
   return {height:Math.round(seg.getBoundingClientRect().height)};};
  G.ring=sel=>{document.querySelectorAll(sel).forEach(e=>e.classList.add('g4-ring'));};
  G.unring=()=>document.querySelectorAll('.g4-ring').forEach(e=>e.classList.remove('g4-ring'));
  // What shows right under the tab row: Search's top controls, or the list.
  G.under=()=>{const panel=G.panel();const y=Math.round(panel.getBoundingClientRect().top)+2;
   const at=x=>{const e=document.elementFromPoint(x,y);return e?(e.closest('.g4-bar,.g4-b07')?'controls':(e.closest('.s14-row,.s14-detail,.s14-list')?'list':e.tagName.toLowerCase()+'.'+String(e.className).split(' ')[0])):null;};
   return {left:at(4),middle:at(Math.round(innerWidth/2)),right:at(innerWidth-4)};};
 },CSS);
}

async function run(b,dev){
 const phone=dev==='phone';const {c,p}=await C.open(b,phone,null,null);const M=R.measured[dev]={};
 const scrollTo=async y=>{await p.evaluate(y=>{G4.panel().scrollTop=y;},y);await settle(p);await wait(250);};
 const scrollBy=async d=>{await p.evaluate(d=>{G4.panel().scrollTop+=d;},d);await settle(p);await wait(250);};
 const shot=async file=>{await settle(p);await wait(120);await p.screenshot({path:path.join(out,file)});return file;};
 const fresh=async(cat)=>{await p.reload({waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.__L5R_TEST__?.CL11?.ready,null,{timeout:60000});
  await p.waitForFunction(()=>!document.getElementById('l5rSplash'),null,{timeout:30000});await p.evaluate(()=>document.fonts.ready);await inject(p);
  await p.evaluate(cat=>window.__L5R_TEST__.SEARCHPAGE14.open({text:'',category:cat}),cat);await settle(p);await wait(300);await scrollTo(0);};
 const D=phone?'phone':'laptop',on=phone?'on a phone':'on a laptop';
 try{
  // ---------- Card 1: B07 as the audit proposed it, beside B19 as approved ----------
  let r=place('b07b19',{name:'Deep in the Schools list, after scrolling up a little, '+on,device:dev,figs:[]});
  await fresh('schools');await scrollTo(2400);
  r.figs.push({cls:'now',cap:'Now: nothing to search with or go back with',file:await shot(`c1-${D}-deep-now.png`)});
  M.b07=await p.evaluate(()=>G4.b07());await scrollTo(2400);await p.evaluate(()=>G4.ring('.g4-b07'));
  r.figs.push({cls:'alt',cap:'B07 as the audit proposed it',file:await shot(`c1-${D}-deep-b07.png`)});M.b07under=await p.evaluate(()=>G4.under());
  await fresh('schools');M.b19=await p.evaluate(()=>G4.bar());await scrollTo(2400);await p.evaluate(()=>G4.ring('.g4-bar'));
  r.figs.push({cls:'after',cap:'B19 as you approved it (3 December)',file:await shot(`c1-${D}-deep-b19.png`)});M.b19under=await p.evaluate(()=>G4.under());
  if(phone){
   r=place('b07b19',{name:'While you scroll down the Schools list, on a phone',device:dev,figs:[]});
   await fresh('schools');await p.evaluate(()=>G4.b07());await scrollTo(1800);await p.evaluate(()=>G4.ring('.g4-b07'));
   r.figs.push({cls:'alt',cap:'B07 as audited: it stays, '+M.b07.height+' px',file:await shot('c1-phone-down-b07.png')});
   await fresh('schools');await p.evaluate(()=>G4.bar());await p.evaluate(()=>G4.away(true));await scrollTo(1800);
   r.figs.push({cls:'after',cap:'B19: it slides away (Search as today)',file:await shot('c1-phone-down-b19.png')});
   // In an entry: B07 says nothing; B19's bar is there too.
   r=place('b07b19',{name:'Near the end of an entry (Bayushi Courtier), after scrolling up a little, on a phone',device:dev,figs:[]});
   await fresh('schools');await p.evaluate(()=>{const x=[...document.querySelectorAll('.s14-row')].find(e=>e.querySelector('.s14-name').textContent==='Bayushi Courtier');x.click();});await settle(p);await wait(400);
   await scrollTo(100000);await scrollBy(-120);
   r.figs.push({cls:'alt',cap:'B07 as audited: an entry is not a result list, so nothing (as now)',file:await shot('c1-phone-entry-b07.png')});
   await p.evaluate(()=>G4.bar());await scrollTo(100000);await scrollBy(-120);await p.evaluate(()=>G4.ring('.g4-bar'));
   r.figs.push({cls:'after',cap:'B19: the bar, with ‹ Back to the list at the place you left',file:await shot('c1-phone-entry-b19.png')});
  }

  // ---------- Card 2: Filters in the bar ----------
  r=place('b07filters',{name:'Deep in the Weapons list, after scrolling up a little, '+on,device:dev,figs:[]});
  await fresh('weapons');M.b19weapons=await p.evaluate(()=>G4.bar());await scrollTo(1500);
  r.figs.push({cls:'now',cap:'Now (B19 as approved): the filters are back at the top of the list',file:await shot(`c2-${D}-now.png`)});
  await fresh('weapons');M.withFilters=await p.evaluate(()=>G4.bar({filters:true}));await scrollTo(1500);await p.evaluate(()=>G4.ring('.g4-filters'));
  r.figs.push({cls:'after',cap:'After: Filters in the bar',file:await shot(`c2-${D}-after.png`)});
  r=place('b07filters',{name:'Filters tapped, '+on,device:dev,figs:[]});
  await p.evaluate(()=>G4.unring());M.dropOpen=await p.evaluate(()=>G4.openDrop());await scrollTo(1500);await p.evaluate(()=>G4.ring('.g4-drop'));
  r.figs.push({cls:'after',cap:'After: the Weapons filters open under the bar; Filters again closes them',file:await shot(`c2-${D}-open.png`)});

  // ---------- Card 3: ↑ Top in the bar (with Filters, card 2) ----------
  if(phone){
   r=place('b07top',{name:'Deep in the Weapons list, after scrolling up a little, on a phone',device:dev,figs:[]});
   await fresh('weapons');await p.evaluate(()=>G4.bar({filters:true}));await scrollTo(1500);
   r.figs.push({cls:'now',cap:'Now: the bar with Filters (card 2)',file:await shot('c3-phone-now.png')});
   await fresh('weapons');M.withTop=await p.evaluate(()=>G4.bar({filters:true,top:true}));await scrollTo(1500);await p.evaluate(()=>G4.ring('.g4-top'));
   r.figs.push({cls:'after',cap:'After: ↑ Top added; the search box is '+M.withTop.inputWidth+' px wide',file:await shot('c3-phone-after.png')});
  }

  // ---------- Card 4: Cost into More filters ----------
  r=place('b08cost',{name:'Advantages, '+on,device:dev,figs:[]});
  await fresh('advantages');await p.evaluate(()=>G4.ring('#s141Bar select[data-facet=cost]'));
  r.figs.push({cls:'now',cap:'Now: Type and Cost side by side',file:await shot(`c4-${D}-now.png`)});
  await fresh('advantages');M.moreClosed=await p.evaluate(()=>G4.more(['cost'],false));await p.evaluate(()=>G4.ring('.g4-more'));
  r.figs.push({cls:'after',cap:'After: Type, and More filters',file:await shot(`c4-${D}-after.png`)});
  if(phone){
   r=place('b08cost',{name:'More filters tapped, on a phone',device:dev,figs:[]});
   await fresh('advantages');await p.evaluate(()=>G4.more(['cost'],true));await p.evaluate(()=>G4.ring('.g4-morebox'));
   r.figs.push({cls:'after',cap:'After: Cost, as today, inside More filters',file:await shot('c4-phone-open.png')});
   r=place('b08cost',{name:'The same in Disadvantages (its Value) and Ancestors (their Cost), on a phone',device:dev,figs:[]});
   await fresh('disadvantages');await p.evaluate(()=>G4.more(['cost'],false));await p.evaluate(()=>G4.ring('.g4-more'));
   r.figs.push({cls:'after',cap:'After: Disadvantages',file:await shot('c4-phone-disadv.png')});
   await fresh('ancestors');await p.evaluate(()=>G4.more(['cost'],false));await p.evaluate(()=>G4.ring('.g4-more'));
   r.figs.push({cls:'after',cap:'After: Ancestors',file:await shot('c4-phone-ancestors.png')});
  }

  // ---------- Card 5: Skill names the kind of weapon ----------
  const KIND={Kenjutsu:'Kenjutsu — swords',Kyujutsu:'Kyujutsu — bows',Jiujutsu:'Jiujutsu — unarmed',Ninjutsu:'Ninjutsu — thrown weapons, blowguns'};
  if(phone){
   r=place('b08skill',{name:'Weapons, with Skill set to Kenjutsu, on a phone',device:dev,figs:[]});
   await fresh('weapons');await p.evaluate(()=>G4.choose('skill','Kenjutsu'));await settle(p);await wait(200);await p.evaluate(()=>G4.ring('#s141Bar select[data-facet=skill]'));
   r.figs.push({cls:'now',cap:'Now',file:await shot('c5-phone-now.png')});
   M.skillOptions=await p.evaluate(()=>[...document.querySelectorAll('#s141Bar select[data-facet=skill] option')].map(o=>o.textContent));
   await p.evaluate(k=>G4.relabel('skill',null,k),KIND);await settle(p);
   r.figs.push({cls:'after',cap:'After: the kind after the Skill’s name',file:await shot('c5-phone-after.png')});
   M.skillOptionsAfter=await p.evaluate(()=>[...document.querySelectorAll('#s141Bar select[data-facet=skill] option')].map(o=>o.textContent));
  }

  // ---------- Card 6: Weapon/Arrow becomes Item type, in More filters ----------
  r=place('b08item',{name:'Weapons, '+on,device:dev,figs:[]});
  await fresh('weapons');await p.evaluate(()=>G4.ring('#s141Bar select[data-facet=type]'));
  r.figs.push({cls:'now',cap:'Now: Skill and Type (Weapon or Arrow) side by side',file:await shot(`c6-${D}-now.png`)});
  await fresh('weapons');await p.evaluate(()=>{G4.relabel('type','Item type: any');G4.more(['type'],false);});await p.evaluate(()=>G4.ring('.g4-more'));
  r.figs.push({cls:'after',cap:'After: Skill, and More filters',file:await shot(`c6-${D}-after.png`)});
  if(phone){
   r=place('b08item',{name:'More filters tapped, on a phone',device:dev,figs:[]});
   await fresh('weapons');await p.evaluate(()=>{G4.relabel('type','Item type: any');G4.more(['type'],true);});await p.evaluate(()=>G4.ring('.g4-morebox'));
   r.figs.push({cls:'after',cap:'After: Item type (Weapon or Arrow) inside More filters',file:await shot('c6-phone-open.png')});
   M.itemOptions=await p.evaluate(()=>[...document.querySelectorAll('#s141Bar select[data-facet=type] option')].map(o=>o.textContent));
  }

  // ---------- Card 7: All / Clans / Families ----------
  const kinds=await p.evaluate(()=>{const res=window.__L5R_TEST__.SEARCH14.query({category:'clans',limit:100000}).results;const o={all:res.length,Clan:0,Family:0,ids:{Clan:[],Family:[]}};
   res.forEach(x=>{o[x.type]++;o.ids[x.type].push(x.id);});return o;});M.clans={all:kinds.all,Clan:kinds.Clan,Family:kinds.Family};
  r=place('b08clans',{name:'Clans & Families, '+on,device:dev,figs:[]});
  await fresh('clans');await p.evaluate(()=>G4.ring('#s141Bar'));
  r.figs.push({cls:'now',cap:'Now: Clans and Families in one list',file:await shot(`c7-${D}-now.png`)});
  await fresh('clans');M.seg=await p.evaluate(k=>G4.seg('All',k,[]),kinds);await p.evaluate(()=>G4.ring('.g4-seg'));
  r.figs.push({cls:'after',cap:'After: All, Clans or Families',file:await shot(`c7-${D}-after.png`)});
  if(phone){
   r=place('b08clans',{name:'Families tapped, on a phone',device:dev,figs:[]});
   await fresh('clans');await p.evaluate(async()=>{for(let i=0;i<4;i++){const m=document.querySelector('.s14-more');if(!m||m.hidden)break;m.click();await new Promise(r=>setTimeout(r,200));}});
   await p.evaluate(k=>G4.seg('Families',k,k.ids.Family),kinds);await scrollTo(0);await p.evaluate(()=>G4.ring('.g4-seg'));
   r.figs.push({cls:'after',cap:'After: Families only ('+kinds.Family+' entries)',file:await shot('c7-phone-families.png')});
  }

  // ---------- Card 8: combinations, counts and Clear filters kept ----------
  if(phone){
   r=place('b08keep',{name:'Advantages, Social, costing 3 points, on a phone',device:dev,figs:[]});
   await fresh('advantages');await p.evaluate(()=>{G4.choose('type','Social');});await settle(p);await p.evaluate(()=>{G4.choose('cost','3 points');});await settle(p);await wait(200);
   M.combo=await p.evaluate(()=>({count:document.querySelector('.s14-count').textContent,clear:!document.querySelector('.s141-clear').hidden,
    type:[...document.querySelectorAll('#s141Bar select[data-facet=type] option')].map(o=>o.textContent)}));
   await p.evaluate(()=>G4.ring('#s141Bar'));
   r.figs.push({cls:'now',cap:'Now: '+M.combo.count+', with Clear filters',file:await shot('c8-phone-now.png')});
   await p.evaluate(()=>{G4.unring();G4.more(['cost'],false);G4.ring('#s141Bar');});await settle(p);
   M.comboAfter=await p.evaluate(()=>({count:document.querySelector('.s14-count').textContent,more:document.querySelector('.g4-more').textContent}));
   r.figs.push({cls:'after',cap:'After: the same '+M.comboAfter.count+'; More filters shows “· 1” while Cost is on',file:await shot('c8-phone-after.png')});
  }
 }catch(e){R.errors.push(`${dev}: ${String(e).split('\n')[0]}`);}
 R.errors.push(...p.errors.map(e=>dev+' page: '+e));await c.close().catch(()=>{});
}
(async()=>{
 const b=await chromium.launch();
 try{for(const dev of ['phone','laptop'])await run(b,dev);}
 finally{fs.writeFileSync(path.join(out,'cards.json'),JSON.stringify(R,null,1)+'\n');await b.close();}
 for(const [k,v] of Object.entries(R.cards))console.log(k,v.places.length,'places',v.places.reduce((n,p)=>n+p.figs.length,0),'pictures');
 console.log(JSON.stringify(R.measured));
 console.log('done',sha.slice(0,12),'errors',R.errors.length);for(const e of R.errors)console.log(' !',e);
})().catch(e=>{console.error(e);process.exit(1);});
