'use strict';
// Step 2, third read-only probe: the controls the board's pictures drive (the import notice, the Initiative roll and
// typed total, Wounds taken, Combat active, Next round) and the stance window's words.
const C=require('./common.cjs');const {fs,path,chromium,wait,tab,mode,open}=C;
const out=path.resolve(process.argv[2]);fs.mkdirSync(out,{recursive:true});
(async()=>{
 const b=await chromium.launch();const {c,p}=await open(b,true,'dense');await mode(p,'play');
 const R={};
 R.topbar=await p.evaluate(()=>[...document.querySelectorAll('#carTopbar > *')].map(e=>({tag:e.tagName.toLowerCase(),id:e.id,cls:String(e.className).slice(0,60),h:Math.round(e.getBoundingClientRect().height),display:getComputedStyle(e).display,text:(e.innerText||'').trim().slice(0,60)})));
 R.titlebar=await p.evaluate(()=>{const t=document.querySelector('#carTopbar .titlebar');const cs=getComputedStyle(t);return {display:cs.display,wrap:cs.flexWrap,gap:cs.gap,pad:cs.padding,kids:[...t.children].map(e=>({tag:e.tagName.toLowerCase(),id:e.id,cls:String(e.className).slice(0,50),r:(b=>[Math.round(b.x),Math.round(b.y),Math.round(b.width),Math.round(b.height)])(e.getBoundingClientRect())}))};});
 await tab(p,'Combat');await wait(300);
 R.combat=await p.evaluate(()=>{const page=document.querySelector('.car-page:not([inert])');
  const btn=[...page.querySelectorAll('button')].filter(e=>/initiative|round|reset/i.test((e.innerText||'')+' '+(e.getAttribute('aria-label')||''))).map(e=>({id:e.id,cls:String(e.className).slice(0,50),text:e.innerText.trim().slice(0,40),label:e.getAttribute('aria-label')||''}));
  const inputs=[...page.querySelectorAll('input,select')].map(e=>({id:e.id,type:e.type,cls:String(e.className).slice(0,40),value:e.value,label:e.getAttribute('aria-label')||'',ph:e.placeholder||''})).slice(0,40);
  const wounds=[...page.querySelectorAll('*')].filter(e=>e.children.length===0&&/^wounds$/i.test(e.textContent.trim())).map(e=>({tag:e.tagName.toLowerCase(),id:e.id,cls:String(e.className).slice(0,40),parentId:e.parentElement.id,parentCls:String(e.parentElement.className).slice(0,40)}));
  const stanceTiles=[...page.querySelectorAll('[class*=stance]')].slice(0,12).map(e=>({tag:e.tagName.toLowerCase(),id:e.id,cls:String(e.className).slice(0,50)}));
  return {btn,inputs,wounds,stanceTiles};});
 // The stance i's window.
 await p.locator('.stance-info-btn').first().click();await wait(300);
 R.stanceWindow=await p.evaluate(()=>{const d=[...document.querySelectorAll('[role=dialog],dialog,.modal,.overlay')].filter(e=>e.offsetParent||getComputedStyle(e).position==='fixed').map(e=>({id:e.id,cls:String(e.className).slice(0,50),text:(e.innerText||'').trim().slice(0,600)}));return d;});
 await p.screenshot({path:path.join(out,'stance-window.png')});
 await p.keyboard.press('Escape');await wait(200);
 fs.writeFileSync(path.join(out,'probe3.json'),JSON.stringify(R,null,1));await c.close();await b.close();console.log('done');
})().catch(e=>{console.error(e);process.exit(1);});
