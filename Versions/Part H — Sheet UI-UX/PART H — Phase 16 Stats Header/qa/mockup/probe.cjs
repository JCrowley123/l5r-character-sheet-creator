'use strict';
// Phase 16 (Part H) device-round fixes board: a read-only probe of the header row, the Initiative row and first-use saving.
const M=require('./common.cjs');
(async()=>{
 const b=await M.chromium.launch();
 // A first-time user: no characters saved, so the sheet opens blank. Does typing a name save anything?
 {const {c,p}=await M.open(b,true,null);
  const before=await p.evaluate(()=>({keys:Object.keys(localStorage).length,list:!!document.getElementById('cl11View')&&getComputedStyle(document.getElementById('cl11View')).display}));
  await M.mode(p,'manage');await M.tab(p,'Identity');
  await p.fill('#f_name','Doji Ayame');await p.dispatchEvent('#f_name','input');await p.dispatchEvent('#f_name','change');await M.wait(2500);
  const after=await p.evaluate(()=>({keys:Object.keys(localStorage),index:localStorage.getItem('l5r_characters_index')||localStorage.getItem('cl11Index')}));
  console.log('first-use',JSON.stringify(before),JSON.stringify(after).slice(0,400));
  const row=await p.evaluate(()=>{const tb=document.querySelector('#carTopbar .titlebar');const r=e=>{const q=e.getBoundingClientRect();return [Math.round(q.x),Math.round(q.width),Math.round(q.height)]};
   return {tb:r(tb),kids:[...tb.children].map(e=>e.tagName+'#'+e.id+'.'+String(e.className).slice(0,40)+' '+r(e).join(',')+' ['+[...e.children].map(k=>k.id||k.className).join(' ')+']'),
    name:{font:getComputedStyle(document.getElementById('headerName')).fontSize,family:getComputedStyle(document.getElementById('headerName')).fontFamily.slice(0,40)},
    seal:document.getElementById('seal')&&document.getElementById('seal').outerHTML.slice(0,200),menu:document.getElementById('pm128Menu')&&[...document.getElementById('pm128Menu').children].map(e=>e.id+':'+e.textContent.trim())}});
  console.log(JSON.stringify(row,null,1));await c.close();}
 // The Initiative row on the Combat card.
 {const {c,p}=await M.open(b,true,null);
  const F=M.path.join(M.V,'Part H — Sheet UI-UX','PART H — Phase 16 Stats Header','qa','device','P16 Kakita Bushi (Initiative).json');
  await p.locator('#fileImport').setInputFiles(F);await p.waitForFunction(()=>document.getElementById('f_name').value.startsWith('P16'));await M.wait(500);
  await M.mode(p,'play');await M.tab(p,'Combat');
  const r=await p.evaluate(()=>{const f=document.getElementById('f_initiative'),row=f.parentElement;const g=e=>{const q=e.getBoundingClientRect();return [Math.round(q.width),Math.round(q.height)]};
   return {row:row.tagName+'.'+row.className+' '+getComputedStyle(row).display+' '+g(row),parent:row.parentElement.className,kids:[...row.children].map(e=>(e.id||e.className)+' '+g(e)),label:row.previousElementSibling&&row.previousElementSibling.outerHTML.slice(0,120),after:row.nextElementSibling&&row.nextElementSibling.outerHTML.slice(0,160)}});
  console.log(JSON.stringify(r,null,1));await c.close();}
 await b.close();
})().catch(e=>{console.error(e);process.exit(1);});
