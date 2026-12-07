'use strict';
// Release 15b group 5, read-only probe of the live sheet: what B12 (browser print) and B13 (the colophon) start from.
//  - the sheet's ⋯ menu, the footer ("Saved locally … build …") and the Clan mon colophon in the tab bar, on every tab,
//    at phone and laptop size;
//  - the browser print (⋯ → Print is window.print()): A4 PDFs from a laptop window (1280 wide, as the print harnesses do)
//    and from a phone window, Play mode, with the page-by-page text and the print layout measured in the page.
// Usage: run.sh probe.cjs <out folder>     (then render-pdf.py <out folder> draws the pages)
const C=require('./common.cjs');const {fs,path,chromium,sha,bytes,settle,wait,tab,mode,open}=C;
const out=path.resolve(process.argv[2]);fs.mkdirSync(out,{recursive:true});
const R={source_sha256:sha,bytes,captured_utc:new Date().toISOString(),phone:{},laptop:{},print:{},errors:[]};

// What the screen shows: the menu, the footer and the colophon, on each carousel page.
async function screen(p){
 const tabs=await p.evaluate(()=>[...document.querySelectorAll('#carTabbarInner [role=tab], #carTabbarInner button')].map(b=>b.textContent.trim()).filter(Boolean));
 const S={tabs,perTab:[]};
 for(const t of tabs){
  await tab(p,t);await wait(150);
  S.perTab.push(Object.assign({tab:t},await p.evaluate(()=>{
   const r=e=>{if(!e)return null;const b=e.getBoundingClientRect();const cs=getComputedStyle(e);return {x:Math.round(b.x),y:Math.round(b.y),w:Math.round(b.width),h:Math.round(b.height),display:cs.display,opacity:cs.opacity,visibility:cs.visibility};};
   const foot=document.querySelector('footer.note');
   const page=document.querySelector('.car-page:not([inert])');
   return {colophon:r(document.getElementById('clanMonColophon')),tabbar:r(document.getElementById('carTabbar')),
    activeTab:r(document.querySelector('#carTabbarInner [aria-selected=true]')),footer:r(foot),
    footerInPage:!!(foot&&page&&page.contains(foot)),footerParent:foot?foot.parentElement.className||foot.parentElement.id:null,
    monUrl:getComputedStyle(document.documentElement).getPropertyValue('--clan-mon-url').slice(0,40)};})));
 }
 S.footerText=await p.evaluate(()=>{const f=document.querySelector('footer.note');return f?f.innerText:null;});
 // The ⋯ menu.
 await p.locator('#pm128More').click();await wait(200);
 S.menu=await p.evaluate(()=>[...document.querySelectorAll('#pm128Menu [role=menuitem]')].filter(b=>b.offsetParent).map(b=>({id:b.id,text:b.textContent.trim()})));
 S.moreLabel=await p.evaluate(()=>document.getElementById('pm128More').getAttribute('aria-label'));
 await p.keyboard.press('Escape');
 // The Characters list's per-row menu.
 return S;
}

// The print layout, measured in the page with print media at the A4 printable width (210 mm − 2 × 12 mm ≈ 703 px).
async function printLayout(p){
 await p.setViewportSize({width:703,height:1000});
 await p.emulateMedia({media:'print'});
 await p.evaluate(()=>window.dispatchEvent(new Event('beforeprint')));await settle(p);
 const M=await p.evaluate(()=>{
  const vis=e=>{const s=getComputedStyle(e);if(s.display==='none'||s.visibility==='hidden')return false;const b=e.getBoundingClientRect();return b.width>0&&b.height>0;};
  const box=e=>{const b=e.getBoundingClientRect();return {x:Math.round(b.x),y:Math.round(b.y+scrollY),w:Math.round(b.width),h:Math.round(b.height)};};
  const docW=document.documentElement.clientWidth;
  // Anything a reader would take for a control.
  const controls=[...document.querySelectorAll('button,[role=button],summary,select:not(.field),input[type=checkbox],input[type=radio],input[type=file]')].filter(vis)
   .map(e=>({tag:e.tagName.toLowerCase(),cls:String(e.className).slice(0,60),text:(e.textContent||e.value||e.getAttribute('aria-label')||'').trim().slice(0,40),page:(e.closest('.car-page')||{}).dataset?.tab||'',box:box(e)}));
  // Sections: each one's top, height and whether it holds anything but its heading.
  const sections=[...document.querySelectorAll('.section')].filter(vis).map(s=>{
   const h=s.querySelector('h2');const fields=[...s.querySelectorAll('input,select,textarea,.pdf111-print-text,td,li,.entry')].filter(vis);
   const filled=fields.filter(f=>(f.value!==undefined&&f.tagName!=='LI'?String(f.value).trim():f.textContent.trim())!=='').length;
   const cs=getComputedStyle(s);
   return {title:h?h.textContent.trim().slice(0,40):'(no heading)',id:s.id,box:box(s),fields:fields.length,filled,breakBefore:cs.breakBefore,breakAfter:cs.breakAfter,breakInside:cs.breakInside};});
  // Forced page breaks anywhere.
  const forced=[...document.querySelectorAll('body *')].filter(e=>{const cs=getComputedStyle(e);return ['page','always','left','right'].includes(cs.breakBefore)||['page','always','left','right'].includes(cs.breakAfter);})
   .map(e=>({tag:e.tagName.toLowerCase(),id:e.id,cls:String(e.className).slice(0,60),before:getComputedStyle(e).breakBefore,after:getComputedStyle(e).breakAfter}));
  // Elements wider than the paper.
  const wide=[...document.querySelectorAll('body *')].filter(e=>vis(e)&&e.getBoundingClientRect().right>docW+2).slice(0,15).map(e=>({tag:e.tagName.toLowerCase(),id:e.id,cls:String(e.className).slice(0,60),box:box(e)}));
  // Skills table: the Roll column.
  const skillTable=[...document.querySelectorAll('table')].find(t=>/SKILL/i.test((t.querySelector('thead')||{}).textContent||'')&&/ROLL/i.test((t.querySelector('thead')||{}).textContent||''));
  let roll=null;
  if(skillTable){const ths=[...skillTable.querySelectorAll('thead th')];const i=ths.findIndex(th=>/roll/i.test(th.textContent));
   const cells=[...skillTable.querySelectorAll('tbody tr')].map(tr=>tr.children[i]).filter(Boolean);
   roll={index:i,header:ths[i]?box(ths[i]):null,cells:cells.length,cellsWithText:cells.filter(c=>c.innerText.trim()).length,cellsWithVisible:cells.filter(c=>[...c.querySelectorAll('*')].some(vis)).length,tableW:box(skillTable).w};}
  // The Adv & Disadv columns.
  const adv=document.getElementById('advList'),dis=document.getElementById('disadvList');
  const advCol=adv&&adv.closest('.section, .col, .card, div');
  const ad={adv:adv?box(adv):null,disadv:dis?box(dis):null,advHead:null,disHead:null};
  // Footer.
  const foot=document.querySelector('footer.note');
  // Rings.
  const rings=[...document.querySelectorAll('[class*=ring]')].filter(e=>vis(e)&&e.getBoundingClientRect().width>docW*0.6).slice(0,8).map(e=>({cls:String(e.className).slice(0,60),id:e.id,box:box(e)}));
  return {docW,docH:document.documentElement.scrollHeight,controls,sections,forced,wide,roll,ad,footer:foot&&vis(foot)?{text:foot.innerText,box:box(foot)}:null,rings};
 });
 await p.evaluate(()=>window.dispatchEvent(new Event('afterprint')));
 await p.emulateMedia({media:null});
 return M;
}

(async()=>{
 const b=await chromium.launch();
 try{
  for(const dev of ['phone','laptop']){
   const {c,p}=await open(b,dev==='phone','dense');
   await mode(p,'play');
   R[dev]=await screen(p);
   await p.screenshot({path:path.join(out,`${dev}-top.png`)});
   R[dev].errors=p.errors;await c.close();
  }
  // Paper: from a laptop window (1280 × 900, Play) and from a phone window (390 × 844, Play).
  for(const [dev,vp] of [['laptop',{width:1280,height:900}],['phone',null]]){
   const {c,p}=await open(b,dev==='phone','dense');
   await mode(p,'play');
   if(vp)await p.setViewportSize(vp);
   await p.emulateMedia({media:null});
   const file=path.join(out,`print-${dev}.pdf`);
   await p.pdf({path:file,format:'A4'});
   R.print[dev]={pdf:path.basename(file),bytes:fs.statSync(file).size};
   R.print[dev].layout=await printLayout(p);
   R.print[dev].errors=p.errors;await c.close();
  }
 }catch(e){R.errors.push(String(e&&e.stack||e));}
 finally{fs.writeFileSync(path.join(out,'probe.json'),JSON.stringify(R,null,1)+'\n');await b.close();}
 console.log('errors',R.errors.length,R.errors[0]||'');
})();
