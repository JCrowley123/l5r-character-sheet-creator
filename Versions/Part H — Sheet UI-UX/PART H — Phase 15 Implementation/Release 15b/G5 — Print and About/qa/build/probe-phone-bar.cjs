'use strict';
// Release 15b group 5 build: on the phone, which elements in the tab bar are painted with a mask (B13.1's harness found one).
const L=require('./print-lib.cjs');
L.run(['PROBE'],async T=>{const p=await T.open('PHONE','play');
 const out={};for(const tab of ['Identity','Clan & School','Combat','Background']){await p.evaluate(async l=>{const C=window.__L5R_CAROUSEL__;C.goToTab(l);await C.whenSettled();},tab).catch(e=>{out[tab+'-err']=String(e).slice(0,200);});await T.settle(p);
 out[tab]=await p.evaluate(()=>{const bar=document.querySelector('nav.car-tabbar');return [...bar.querySelectorAll('*')].filter(e=>{const s=getComputedStyle(e);return (s.maskImage&&s.maskImage!=='none')||(s.webkitMaskImage&&s.webkitMaskImage!=='none');}).map(e=>({tag:e.tagName,id:e.id,cls:e.className,vis:H5.vis(e),box:H5.box(e),mask:(getComputedStyle(e).webkitMaskImage||'').slice(0,60),display:getComputedStyle(e).display,parent:e.parentElement.className}));});}
 console.log(JSON.stringify(out,null,1));await T.check('PROBE',async()=>[true]);});
