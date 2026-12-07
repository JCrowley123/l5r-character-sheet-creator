'use strict';
// Release 15b group 5 build: B13.1's harness reading on the phone, with the element it counts named.
const L=require('./print-lib.cjs');
L.run(['PROBE'],async T=>{const p=await T.open('PHONE','play');
 const r=await p.evaluate(()=>{const bar=document.querySelector('nav.car-tabbar');
  const painted=[...document.querySelectorAll('body *')].filter(e=>{const s=getComputedStyle(e);return (s.maskImage&&s.maskImage!=='none')||(s.webkitMaskImage&&s.webkitMaskImage!=='none');});
  return {bars:document.querySelectorAll('nav.car-tabbar').length,inBar:painted.filter(e=>bar.contains(e)&&H5.vis(e)).map(e=>({tag:e.tagName,id:e.id,cls:String(e.className),box:H5.box(e),parent:String(e.parentElement.className)}))};});
 console.log(JSON.stringify(r,null,1));await T.check('PROBE',async()=>[true]);});
