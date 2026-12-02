'use strict';
// Release 15b group 3, round 2 (the owner's device-round comments, 1 December 2026): read-only probe of the build the
// owner checked (B16's, every unit of group 3), before anything is drawn.
//  1. The Clan & School pickers: where each picker sits, in Manage and Play, phone and laptop, and the grid's alignment.
//  2. Every circled i the sheet still draws as a character (a text node holding U+24D8) and every .adv-config-info not
//     drawn as A04's 28 px ring, on every page, Manage and Play, on a phone.
//  3. Search: what stays in view after scrolling a long category list and a long entry, and how far one scrolls;
//     the same question for the Characters screen's other panels.
// Usage: ../mockup/run.sh probe-r2.cjs <out folder>
const C=require('../mockup/common.cjs');const {fs,path,chromium,sha,bytes,settle,tab,mode,wait}=C;
const out=path.resolve(process.argv[2]);fs.mkdirSync(out,{recursive:true});
const clone=o=>JSON.parse(JSON.stringify(o));
const R={source_sha256:sha,bytes,captured_utc:new Date().toISOString(),errors:[]};
function fixture(){const f=clone(C.DENSE);f.fields.f_name='G3 Kuni Shugenja';const file=path.join(out,'g3-kuni.l5r.json');fs.writeFileSync(file,JSON.stringify(f));return {file,name:f.fields.f_name};}
const pickers=p=>p.evaluate(()=>{const g=document.querySelector('#cfsSection .grid');const cs=getComputedStyle(g);
 const one=id=>{const s=document.getElementById(id);const f=s.parentElement.closest('.field');const l=f.querySelector('label');const r=s.getBoundingClientRect(),fr=f.getBoundingClientRect(),lr=l.getBoundingClientRect();
  return {selectTop:Math.round(r.top),labelTop:Math.round(lr.top),fieldTop:Math.round(fr.top),fieldHeight:Math.round(fr.height),left:Math.round(r.left),width:Math.round(r.width),
   tag:s.tagName,shown:s.getClientRects().length>0};};
 const plain=id=>{const f=document.getElementById(id).parentElement.closest('.field');const shown=[...f.children].filter(e=>e.getClientRects().length).map(e=>e.tagName+(e.id?'#'+e.id:'')+(e.className?'.'+String(e.className).split(' ')[0]:''));return shown;};
 return {display:cs.display,alignItems:cs.alignItems,gridTemplateColumns:cs.gridTemplateColumns,clan:one('cfs_clan'),family:one('cfs_family'),school:one('cfs_school'),
  shownInFields:{clan:plain('cfs_clan'),family:plain('cfs_family'),school:plain('cfs_school')}};});
(async()=>{
 const b=await chromium.launch();const fx=fixture();
 try{
  // 1. The pickers.
  R.pickers={};
  for(const dev of ['laptop','phone']){
   const {c,p}=await C.open(b,dev==='phone',fx.file,fx.name);
   try{for(const m of ['management','play']){await mode(p,m);await tab(p,'Clan & School');await wait(150);R.pickers[dev+'-'+m]=await pickers(p);}}
   catch(e){R.errors.push('pickers/'+dev+': '+String(e).split('\n')[0]);}
   R.errors.push(...p.errors.map(e=>'pickers page: '+e));await c.close();
  }
  // 2. Circled i's.
  {const {c,p}=await C.open(b,true,fx.file,fx.name);
   try{
    const tabs=await p.evaluate(()=>[...document.querySelectorAll('.car-page')].map(s=>s.dataset.tabLabel));
    R.tabs=tabs;R.circled=[];R.smallInfo=[];
    for(const m of ['management','play']){
     await mode(p,m);
     for(const t of tabs){
      await tab(p,t);
      const got=await p.evaluate(([t,m])=>{const page=[...document.querySelectorAll('.car-page')].find(s=>s.dataset.tabLabel===t);
       const tw=document.createTreeWalker(page,NodeFilter.SHOW_TEXT);const hits=[];let n;
       while((n=tw.nextNode())){if(n.nodeValue.indexOf('ⓘ')<0)continue;const el=n.parentElement;if(!el||!el.getClientRects().length)continue;
        const cs=getComputedStyle(el);if(cs.visibility==='hidden'||parseFloat(cs.fontSize)===0)continue;
        const host=el.closest('button,[role=button],a')||el;
        hits.push({tab:t,mode:m,el:el.tagName.toLowerCase()+(el.id?'#'+el.id:'')+(el.className?'.'+String(el.className).replace(/\s+/g,'.'):''),
         host:host.tagName.toLowerCase()+(host.id?'#'+host.id:'')+(host.className?'.'+String(host.className).replace(/\s+/g,'.'):''),
         hostText:(host.innerText||'').replace(/\s+/g,' ').trim().slice(0,80),fontSize:cs.fontSize,opacity:cs.opacity});}
       const small=[...page.querySelectorAll('.adv-config-info')].filter(e=>e.getClientRects().length).map(e=>{const r=e.getBoundingClientRect();return {w:Math.round(r.width),h:Math.round(r.height),
        label:e.getAttribute('aria-label')||''};}).filter(x=>x.w!==28);
       return {hits,small:small.map(s=>Object.assign({tab:t,mode:m},s))};},[t,m]);
      R.circled.push(...got.hits);R.smallInfo.push(...got.small);
     }
    }
    // The badges themselves, on the Clan & School page.
    await mode(p,'management');await tab(p,'Clan & School');
    R.badges=await p.evaluate(()=>[...document.querySelectorAll('.school-affinity-badge')].map(b=>{const r=b.getBoundingClientRect();const h=b.querySelector('.badge-hint');const hr=h?h.getBoundingClientRect():null;
     return {id:b.id,text:b.innerText.replace(/\s+/g,' ').trim(),title:b.getAttribute('title'),w:Math.round(r.width),h:Math.round(r.height),hint:h?h.textContent:null,
      hintW:hr?Math.round(hr.width):null,hintH:hr?Math.round(hr.height):null,hasAdvInfo:!!b.querySelector('.adv-config-info'),font:getComputedStyle(b).fontFamily};}));
   }catch(e){R.errors.push('circled: '+String(e).split('\n')[0]);}
   R.errors.push(...p.errors.map(e=>'circled page: '+e));await c.close();}
  // 3. Search, and the Characters screen's other panels, on a phone.
  {const {c,p}=await C.open(b,true,null,null);
   try{
    R.categories=await p.evaluate(()=>window.__L5R_TEST__.SEARCH14.categories().map(x=>({id:x.id,label:x.label,count:x.count})));
    const state=label=>p.evaluate(label=>{const page=document.querySelector('.s14-page');const sc=page.closest('.cl11-panel')||page.closest('.cl11-view');
     const vis=sel=>{const e=document.querySelector(sel);if(!e||!e.getClientRects().length)return null;const r=e.getBoundingClientRect();return {top:Math.round(r.top),bottom:Math.round(r.bottom),inView:r.bottom>0&&r.top<innerHeight};};
     const fixed=[...document.querySelectorAll('body *')].filter(e=>{const p=getComputedStyle(e).position;if(p!=='fixed'&&p!=='sticky')return false;const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&r.bottom>0&&r.top<innerHeight;})
      .map(e=>({el:e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(e.className?'.'+String(e.className).split(' ')[0]:''),pos:getComputedStyle(e).position,top:Math.round(e.getBoundingClientRect().top),h:Math.round(e.getBoundingClientRect().height),
       text:(e.innerText||'').replace(/\s+/g,' ').trim().slice(0,60)}));
     return {label,scroller:sc?sc.className:null,scrollTop:sc?Math.round(sc.scrollTop):null,scrollHeight:sc?sc.scrollHeight:null,clientHeight:sc?sc.clientHeight:null,
      title:vis('.s14-title'),input:vis('.s14-input'),up:vis('.s14-crumb .s14-up'),back:vis('.s14-detail [data-s14="back"]'),fixed};},label);
    const scrollTo=async y=>{await p.evaluate(y=>{const page=document.querySelector('.s14-page');const sc=page.closest('.cl11-panel')||page.closest('.cl11-view');sc.scrollTop=y;},y);await settle(p);await wait(150);};
    await p.evaluate(()=>window.__L5R_TEST__.SEARCHPAGE14.open({text:'',category:null}));await settle(p);await wait(300);
    R.search={home:await state('Search home, top')};
    const sch=R.categories.find(x=>/^schools?$/i.test(x.id)||/^Schools$/i.test(x.label))||R.categories[0];R.search.category=sch;
    await p.evaluate(id=>window.__L5R_TEST__.SEARCHPAGE14.open({text:'',category:id}),sch.id);await settle(p);await wait(300);
    R.search.listTop=await state('Schools list, top');
    await scrollTo(2400);R.search.listScrolled=await state('Schools list, scrolled 2,400 px');
    await p.screenshot({path:path.join(out,'probe-search-list-scrolled.png')});
    // A long entry: the longest School record's entry.
    const longest=await p.evaluate(id=>{const S=window.__L5R_TEST__.SEARCH14;const all=S.query({text:'',category:id,limit:100000}).results;
     let best=null,len=0;all.forEach(s=>{const r=S.get(s.id);const n=JSON.stringify(r).length;if(n>len){len=n;best={id:s.id,name:s.name};}});return best;},sch.id);
    R.search.longest=longest;
    await p.evaluate(id=>window.__L5R_TEST__.SEARCHPAGE14.open({text:'',category:id}),sch.id);await settle(p);
    await p.evaluate(n=>{const b=[...document.querySelectorAll('.s14-row')].find(x=>x.querySelector('.s14-name').textContent===n);if(b)b.click();},longest.name);await settle(p);await wait(300);
    R.search.entryTop=await state('Longest School entry, top');
    await scrollTo(100000);R.search.entryBottom=await state('Longest School entry, at the end');
    await p.screenshot({path:path.join(out,'probe-search-entry-end.png')});
    // The Characters screen's panels (the same job elsewhere).
    R.panels=await p.evaluate(async()=>{const T=window.__L5R_TEST__;const out=[];const view=document.querySelector('.cl11-view');
     for(const b of [...view.querySelectorAll('.cl11-nav [data-panel], .cl11-nav button')]){const id=b.dataset.panel||b.textContent.trim();b.click();await new Promise(r=>setTimeout(r,300));
      const panel=[...view.querySelectorAll('.cl11-panel')].find(x=>x.getClientRects().length);
      out.push({tab:id,text:b.textContent.trim(),panel:panel?panel.dataset.panel:null,scrollHeight:panel?panel.scrollHeight:null,clientHeight:panel?panel.clientHeight:null});}
     return out;});
   }catch(e){R.errors.push('search: '+String(e).split('\n')[0]);}
   R.errors.push(...p.errors.map(e=>'search page: '+e));await c.close();}
 }finally{fs.writeFileSync(path.join(out,'probe-r2.json'),JSON.stringify(R,null,1)+'\n');await b.close();}
 console.log('done',sha.slice(0,12),'errors',R.errors.length);for(const e of R.errors)console.log(' !',e);
})().catch(e=>{console.error(e);process.exit(1);});
