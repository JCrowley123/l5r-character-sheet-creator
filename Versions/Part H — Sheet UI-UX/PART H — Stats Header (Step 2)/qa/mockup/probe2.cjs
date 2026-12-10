'use strict';
// Step 2, second read-only probe: does the top of the sheet stay on screen while a page scrolls; the name row's parts
// and heights; the ⋯ menu; what Quick Access's controls do; the Combat page's closed headings; the stance i's.
// Usage: run.sh probe2.cjs <out folder>
const C=require('./common.cjs');const {fs,path,chromium,settle,wait,tab,mode,open}=C;
const out=path.resolve(process.argv[2]);fs.mkdirSync(out,{recursive:true});
const R={};
(async()=>{
 const b=await chromium.launch();
 for(const dev of ['phone','laptop']){
  const {c,p}=await open(b,dev==='phone','dense');
  const D=R[dev]={};
  await mode(p,'play');
  // Dismiss the import notice the way a player would not need to: read it, then measure without it too.
  D.chrome=await p.evaluate(()=>{
   const r=e=>{if(!e)return null;const b=e.getBoundingClientRect();return {tag:e.tagName.toLowerCase(),id:e.id,cls:String(e.className).slice(0,70),x:Math.round(b.x),y:Math.round(b.y),w:Math.round(b.width),h:Math.round(b.height),label:e.getAttribute&&e.getAttribute('aria-label')||'',title:e.getAttribute&&e.getAttribute('title')||'',text:(e.innerText||'').trim().replace(/\s+/g,' ').slice(0,80)};};
   const h1=document.querySelector('h1');
   const chain=[];let e=h1;while(e&&e!==document.body){chain.push(r(e));e=e.parentElement;}
   const btns=['pm128More','btnSave'].map(id=>r(document.getElementById(id)));
   const near=[...document.querySelectorAll('button')].filter(x=>{const b=x.getBoundingClientRect();return b.y<200&&b.height>0;}).map(r);
   const nav=[...document.querySelectorAll('nav')].map(r);
   return {h1chain:chain,btns,near,nav};
  });
  // Which element scrolls the page?
  await tab(p,'Combat');await wait(300);
  D.scroller=await p.evaluate(()=>{
   const cands=[...document.querySelectorAll('*')].filter(e=>{const cs=getComputedStyle(e);return /(auto|scroll)/.test(cs.overflowY)&&e.scrollHeight>e.clientHeight+20&&e.clientHeight>200;});
   const docScrolls=document.scrollingElement.scrollHeight>innerHeight+20;
   return {docScrolls,docH:document.scrollingElement.scrollHeight,inner:innerHeight,cands:cands.slice(0,6).map(e=>({tag:e.tagName.toLowerCase(),id:e.id,cls:String(e.className).slice(0,60),sh:e.scrollHeight,ch:e.clientHeight}))};
  });
  const h1y0=await p.evaluate(()=>Math.round(document.querySelector('h1').getBoundingClientRect().y));
  await p.mouse.move(dev==='phone'?195:720,dev==='phone'?500:600);
  await p.mouse.wheel(0,700);await wait(600);
  D.afterScroll=await p.evaluate(()=>({h1y:Math.round(document.querySelector('h1').getBoundingClientRect().y),winY:scrollY,
   scrolled:[...document.querySelectorAll('*')].filter(e=>e.scrollTop>0).slice(0,5).map(e=>({tag:e.tagName.toLowerCase(),id:e.id,cls:String(e.className).slice(0,50),top:e.scrollTop}))}));
  D.h1y0=h1y0;
  await p.screenshot({path:path.join(out,`${dev}-combat-scrolled.png`)});
  // The Combat page's closed headings.
  D.details=await p.evaluate(()=>[...document.querySelectorAll('.car-page:not([inert]) details')].map(d=>({open:d.open,id:d.id,cls:String(d.className).slice(0,50),summary:(d.querySelector('summary')||{}).innerText?.trim().slice(0,40),inner:d.innerText.trim().replace(/\s+/g,' ').slice(0,200)})));
  // Quick Access: what can be done there.
  await p.evaluate(()=>{const s=[...document.querySelectorAll('*')].find(e=>e.scrollTop>0);if(s)s.scrollTop=0;});
  await p.locator('#quickAccessToggleBtn').click();await wait(300);
  D.quickCtrls=await p.evaluate(()=>{const pnl=document.getElementById('quickAccessPanel');return {html:pnl.innerHTML.replace(/data:image[^"]+/g,'IMG').slice(0,3000),ctrls:[...pnl.querySelectorAll('button,input,select,[role=button],[tabindex]')].map(e=>({tag:e.tagName.toLowerCase(),id:e.id,cls:String(e.className).slice(0,50),label:e.getAttribute('aria-label')||'',text:(e.innerText||'').trim().slice(0,30),disabled:!!e.disabled}))};});
  await p.keyboard.press('Escape');await p.locator('#quickAccessCloseBtn').click({timeout:800}).catch(()=>{});await wait(200);
  // The ⋯ menu.
  await p.locator('#pm128More').click();await wait(250);
  D.menu=await p.evaluate(()=>[...document.querySelectorAll('[role=menuitem]')].filter(e=>e.offsetParent).map(e=>e.textContent.trim()));
  await p.screenshot({path:path.join(out,`${dev}-menu.png`)});
  await p.keyboard.press('Escape');await wait(200);
  // The 記 button.
  D.kanji=await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.trim()==='記');return b?{id:b.id,label:b.getAttribute('aria-label'),title:b.title}:null;});
  // Combat active, round, stance and the Initiative line: where they live.
  D.combatState=await p.evaluate(()=>{const t=[...document.querySelectorAll('.car-page:not([inert]) input[type=checkbox]')].map(e=>({id:e.id,checked:e.checked,label:(e.closest('label')||{}).innerText?.trim().slice(0,40)}));
   const ini=[...document.querySelectorAll('*')].filter(e=>e.children.length===0&&/initiative/i.test(e.textContent)&&e.offsetParent).slice(0,12).map(e=>({tag:e.tagName.toLowerCase(),id:e.id,cls:String(e.className).slice(0,40),text:e.textContent.trim().slice(0,80),page:(e.closest('.car-page')||{}).dataset?.tab||''}));
   return {checks:t,ini};});
  await c.close();
 }
 await b.close();
 fs.writeFileSync(path.join(out,'probe2.json'),JSON.stringify(R,null,1));
 console.log('done');
})().catch(e=>{console.error(e);process.exit(1);});
