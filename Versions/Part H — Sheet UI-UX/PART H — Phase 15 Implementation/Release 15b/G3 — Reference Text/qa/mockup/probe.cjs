'use strict';
// Release 15b group 3: a read-only probe of today's live sheet before anything is proposed. It records the text and
// layout of the Clan & School page (Manage and Play) and the three Search places (the renamed spells, the Scorpion
// Instigator), and counts every Search citation that names a page range. Nothing is edited.
// Usage: run.sh probe.cjs <out folder>
const C=require('./common.cjs');const {fs,path,chromium,sha,bytes,settle,tab,mode,wait}=C;
const out=path.resolve(process.argv[2]);fs.mkdirSync(out,{recursive:true});
const clone=o=>JSON.parse(JSON.stringify(o));
const R={source_sha256:sha,bytes,captured_utc:new Date().toISOString(),phone:{},laptop:{}};
function fixture(){const f=clone(C.DENSE);f.fields.f_name='G3 probe';const file=path.join(out,'g3-probe.l5r.json');fs.writeFileSync(file,JSON.stringify(f));return {file,name:f.fields.f_name};}
// Every visible block on the Clan & School page: its tag, id, class, height and own text.
const readPage=p=>p.evaluate(()=>{
 const page=[...document.querySelectorAll('.car-page')].find(s=>s.dataset.tabLabel==='Clan & School');
 const vis=e=>e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden';
 const rows=[];
 page.querySelectorAll('h2,h3,h4,.hint,label,select,button,p,div[id],span[id],a,.school-affinity-row,[class*="warn"],[class*="note"],[class*="tag"],[class*="pend"]').forEach(e=>{
  if(!vis(e))return;const r=e.getBoundingClientRect();
  rows.push({tag:e.tagName.toLowerCase(),id:e.id||'',cls:(typeof e.className==='string'?e.className:'').slice(0,80),top:Math.round(r.top),h:Math.round(r.height),w:Math.round(r.width),
   text:(e.tagName==='SELECT'?(e.selectedOptions[0]||{}).text:e.innerText||'').replace(/\s+/g,' ').trim().slice(0,400),aria:e.getAttribute('aria-label')||''});});
 const sec=document.getElementById('cfsSection').getBoundingClientRect();
 return {sectionHeight:Math.round(sec.height),pageHeight:Math.round(page.scrollHeight),rows};
});
async function shots(p,dev,key){
 // The page scrolls inside the carousel; capture it screen by screen from the top.
 const n=await p.evaluate(()=>{const page=[...document.querySelectorAll('.car-page')].find(s=>s.dataset.tabLabel==='Clan & School');
  let a=page;while(a&&!(/(auto|scroll)/.test(getComputedStyle(a).overflowY)&&a.scrollHeight>a.clientHeight))a=a.parentElement;
  const s=a||document.scrollingElement;s.scrollTop=0;window.__g3s=s;return Math.ceil(s.scrollHeight/s.clientHeight);});
 for(let i=0;i<Math.min(n,5);i++){
  await p.evaluate(i=>{const s=window.__g3s;s.scrollTop=i*(s.clientHeight-80);},i);await settle(p);await wait(100);
  await p.screenshot({path:path.join(out,`probe-${dev}-${key}-${i+1}.png`)});
 }
}
async function search(p,dev,text,pick){
 await p.evaluate(t=>window.__L5R_TEST__.SEARCHPAGE14.open({text:t,category:null}),text);await settle(p);await wait(300);
 const list=await p.evaluate(()=>[...document.querySelectorAll('.s14-row')].slice(0,6).map(b=>({name:b.querySelector('.s14-name').textContent,meta:b.querySelector('.s14-meta').textContent,
  source:(b.querySelector('.s14-source')||{}).textContent||''})));
 await p.screenshot({path:path.join(out,`probe-${dev}-search-${pick.replace(/\W+/g,'-')}-list.png`)});
 await p.evaluate(n=>{const b=[...document.querySelectorAll('.s14-row')].find(x=>x.querySelector('.s14-name').textContent===n);b.click();},pick);await settle(p);await wait(600);
 const detail=await p.evaluate(()=>{const d=document.querySelector('.s14-detail');
  return {meta:(d.querySelector('.s14-detail-meta')||{}).textContent,html:(d.querySelector(':scope > .s14-source')||{}).innerHTML||'',
   fields:[...d.querySelectorAll('.s14-fields dt')].map(dt=>[dt.textContent,dt.nextElementSibling.textContent]),
   notes:[...d.querySelectorAll('.s14-section .s14-source')].slice(0,3).map(n=>n.innerHTML)};});
 await p.screenshot({path:path.join(out,`probe-${dev}-search-${pick.replace(/\W+/g,'-')}-detail.png`)});
 await p.evaluate(()=>{const b=document.querySelector('[data-s14="back"]');if(b)b.click();});await settle(p);
 return {list,detail};
}
(async()=>{
 const b=await chromium.launch();const fx=fixture();
 try{
  for(const dev of ['phone','laptop']){
   const {c,p}=await C.open(b,dev==='phone',fx.file,fx.name);
   try{
    const r=R[dev];
    for(const m of ['management','play']){await mode(p,m);await tab(p,'Clan & School');r[m]=await readPage(p);await shots(p,dev,m);}
    r.fill=await search(p,dev,'Fill the Emptiness','Fill with Emptiness');
    r.enticing=await search(p,dev,'Enticing','Enticing Dance of the Flame');
    r.instigator=await search(p,dev,'Scorpion Instigator','Scorpion Instigator');
    if(dev==='phone'){
     // Every Search record whose citation is a page range or a list of pages, and how the Library splits it.
     r.ranges=await p.evaluate(()=>{const S=window.__L5R_TEST__.SEARCH14;const all=S.query({text:'',limit:100000}).results;
      const out=[];const RE=/pp?\.\s?\d{1,3}\s*([-–—]|,\s*|\band\b)\s*\d/;
      all.forEach(s=>{const rec=S.get(s.id);const srcs=[rec.source].concat(...rec.sections.map(x=>x.items.map(i=>i.note)));
       srcs.filter(Boolean).forEach((t,i)=>{if(RE.test(t))out.push({id:s.id,where:i?'item':'record',text:t});});});
      return {records:all.length,count:out.length,byCategory:out.reduce((a,o)=>{const k=o.id.split(':')[0]+'/'+o.where;a[k]=(a[k]||0)+1;return a;},{}),sample:out.slice(0,40)};});
    }
    r.errors=p.errors.slice();r.dialogs=p.dialogs.slice();
   }finally{await c.close();}
  }
 }finally{fs.writeFileSync(path.join(out,'probe.json'),JSON.stringify(R,null,1)+'\n');await b.close();}
 console.log('done',sha,'errors',R.phone.errors,R.laptop.errors);
})().catch(e=>{console.error(e);process.exit(1);});
