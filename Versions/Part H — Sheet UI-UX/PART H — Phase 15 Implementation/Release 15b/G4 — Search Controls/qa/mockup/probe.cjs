'use strict';
// Release 15b group 4 (B07, B08), read first: today's Search on the live build. Read-only; no application file is edited.
// For each category with filters: the filters, their options and counts, the page's parts and their heights, and what
// stays on screen once the list is scrolled. Weapons: each Skill and Type with its count; Clans & Families: each entry's
// kind. Writes probe.json and one picture of each category's top (phone) to <out folder>.
// Usage: run.sh probe.cjs <out folder>
const C=require('./common.cjs');const {fs,path,chromium,sha,bytes,settle,wait}=C;
const out=path.resolve(process.argv[2]);fs.mkdirSync(out,{recursive:true});
const R={source_sha256:sha,bytes,captured_utc:new Date().toISOString(),phone:{},laptop:{},errors:[]};
const CATS=['advantages','disadvantages','ancestors','weapons','clans','schools','spells'];
async function probe(b,dev){
 const phone=dev==='phone';const {c,p}=await C.open(b,phone,null,null);
 try{
  for(const cat of CATS){
   await p.evaluate(cat=>window.__L5R_TEST__.SEARCHPAGE14.open({text:'',category:cat}),cat);await settle(p);await wait(300);
   await p.evaluate(()=>{document.querySelector('.s14-page').closest('.cl11-panel').scrollTop=0;});await settle(p);
   const m=await p.evaluate(()=>{
    const page=document.querySelector('.s14-page');const panel=page.closest('.cl11-panel');const ps=getComputedStyle(panel);
    const box=e=>{if(!e||e.hidden)return null;const r=e.getBoundingClientRect();return {top:Math.round(r.top),h:Math.round(r.height),w:Math.round(r.width),left:Math.round(r.left)};};
    const bar=document.getElementById('s141Bar');
    const selects=bar?[...bar.querySelectorAll('select')].map(s=>({facet:s.dataset.facet,label:s.options[0].textContent,options:[...s.options].slice(1).map(o=>o.textContent),box:box(s)})):[];
    const nav=document.querySelector('.cl11-nav');
    return {panel:{h:Math.round(panel.clientHeight),scrollH:panel.scrollHeight,padTop:parseFloat(ps.paddingTop),padLeft:parseFloat(ps.paddingLeft),top:Math.round(panel.getBoundingClientRect().top)},
     navBottom:nav?Math.round(nav.getBoundingClientRect().bottom):null,
     title:box(page.querySelector('.s14-title')),input:box(page.querySelector('.s14-input')),crumb:box(page.querySelector('.s14-crumb')),
     bar:box(bar),barText:bar?bar.innerText.replace(/\s+/g,' ').trim():'',clear:bar?!bar.querySelector('.s141-clear').hidden:null,
     count:page.querySelector('.s14-count').textContent,countBox:box(page.querySelector('.s14-count')),selects,
     rows:page.querySelectorAll('.s14-row').length,more:!page.querySelector('.s14-more').hidden,
     firstRow:box(page.querySelector('.s14-row')),scrollTop:document.querySelector('.scroll-top-btn')?getComputedStyle(document.querySelector('.scroll-top-btn')).display:null};});
   if(cat==='weapons'||cat==='clans'){
    m.records=await p.evaluate(cat=>{const T=window.__L5R_TEST__;const res=T.SEARCH14.query({category:cat,limit:100000}).results;
     const by={};res.forEach(r=>{const sk=(r.fields||[]).find(f=>f.label==='Skill');const k=cat==='weapons'?(r.type+' | '+(sk?sk.value:'')):r.type;by[k]=(by[k]||0)+1;});return {total:res.length,by};},cat);
   }
   if(phone){await p.screenshot({path:path.join(out,`probe-${cat}-top.png`)});
    // Scrolled half-way: what stays in view.
    await p.evaluate(()=>{const s=document.querySelector('.s14-page').closest('.cl11-panel');s.scrollTop=Math.round(s.scrollHeight/2);});await settle(p);await wait(200);
    m.scrolled=await p.evaluate(()=>{const ids=['.s14-input','.s14-crumb','#s141Bar','.s14-count'];const o={};
     ids.forEach(s=>{const e=document.querySelector(s);if(!e||e.hidden){o[s]='hidden';return;}const r=e.getBoundingClientRect();o[s]=r.bottom>0&&r.top<innerHeight&&r.bottom>(document.querySelector('.cl11-nav')?.getBoundingClientRect().bottom||0)?'in view':'off screen';});return o;});
    await p.screenshot({path:path.join(out,`probe-${cat}-scrolled.png`)});}
   R[dev][cat]=m;
  }
 }catch(e){R.errors.push(`${dev}: ${String(e).split('\n')[0]}`);}
 R.errors.push(...p.errors.map(e=>dev+' page: '+e));await c.close().catch(()=>{});
}
(async()=>{
 const b=await chromium.launch();
 try{for(const dev of ['phone','laptop'])await probe(b,dev);}
 finally{fs.writeFileSync(path.join(out,'probe.json'),JSON.stringify(R,null,1)+'\n');await b.close();}
 console.log('done',sha.slice(0,12),'errors',R.errors.length);for(const e of R.errors)console.log(' !',e);
})().catch(e=>{console.error(e);process.exit(1);});
