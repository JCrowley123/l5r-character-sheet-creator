'use strict';
// Phase 16 build probe (read only): pictures of the header on phone and laptop, and what it measures. Usage: run.sh look.cjs <out folder> [sheet]
const L=require('./lib.cjs');const {fs,path,chromium,settle,wait,tab,mode,open}=L;
const out=path.resolve(process.argv[2]);fs.mkdirSync(out,{recursive:true});const sheet=process.argv[3];
(async()=>{
 const b=await chromium.launch();const R={};
 for(const dev of ['phone','laptop']){
  const {c,p}=await open(b,dev==='phone',sheet,'dense');await mode(p,'play');
  await p.evaluate(()=>{const s=document.getElementById('statusMsg');if(s)s.textContent='';});
  await tab(p,'Skills');await settle(p);
  const clip=dev==='phone'?{x:0,y:0,width:390,height:260}:{x:0,y:0,width:1440,height:200};
  await p.screenshot({path:path.join(out,dev+'-play.png'),clip});
  R[dev]=await p.evaluate(()=>{const r=e=>{if(!e)return null;const b=e.getBoundingClientRect();return [Math.round(b.x),Math.round(b.y),Math.round(b.width),Math.round(b.height)];};
   return {topbar:r(document.getElementById('carTopbar')),header:r(document.getElementById('sh161Header')),name:r(document.getElementById('headerName')),
    cells:[...document.querySelectorAll('.sh161-s')].map(e=>({stat:e.dataset.stat,hidden:e.hidden,box:r(e),text:e.innerText.replace(/\s+/g,' '),fits:e.scrollWidth<=e.clientWidth+1})),
    hscroll:document.documentElement.scrollWidth>innerWidth,page:(()=>{const g=document.querySelector('.car-page:not([inert])');return {top:Math.round(g.getBoundingClientRect().y),h:g.clientHeight};})()};});
  await p.evaluate(()=>{const e=document.getElementById('f_woundsTaken');e.value='20';e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));});await wait(300);
  await p.screenshot({path:path.join(out,dev+'-hurt.png'),clip});
  R[dev].hurt=await p.evaluate(()=>document.querySelector('.sh161-s[data-stat=wounds]').innerText);
  await mode(p,'manage');await p.screenshot({path:path.join(out,dev+'-manage.png'),clip});
  R[dev].errors=p.errors;await c.close();
 }
 await b.close();fs.writeFileSync(path.join(out,'look.json'),JSON.stringify(R,null,1));console.log(JSON.stringify(R,null,1));
})().catch(e=>{console.error(e);process.exit(1);});
