'use strict';
// Release 15b group 5 build: prints the dense test character (Release 15a A03's fixture, the one the board measured) to
// A4 with page.pdf(), as the print bugfix harnesses do, from any build of the sheet.
//   node print-pdf.cjs <sheet.html> <out.pdf> [phone|laptop] [play|manage]
// The mode is set after the import (the board printed in Play); without it the character stays in the mode the import leaves.
// Writes <out.pdf> and prints one JSON line: the page count and, under print media at the A4 printable width (703 px),
// how wide the page is (wider than 703 means the browser shrinks the print to fit) and the right edges of the Rings box
// and its Earth card.
const fs=require('fs'),path=require('path'),os=require('os'),{pathToFileURL}=require('url');const {chromium}=require('playwright');
let V=__dirname;while(!fs.existsSync(path.join(V,'BUILD-LEDGER.md')))V=path.dirname(V);
const FIX=JSON.parse(fs.readFileSync(path.join(V,'Part H — Sheet UI-UX','PART H — Phase 15 Implementation','Release 15a','A03 — Top-Aligned Columns and Compact Skill Cards','qa','a03-fixtures.json'),'utf8'));
const [sheet,out,dev='laptop',mode='']=process.argv.slice(2);
const DEV={phone:{viewport:{width:390,height:844},isMobile:true,hasTouch:true},laptop:{viewport:{width:1440,height:1000}}}[dev];
(async()=>{const b=await chromium.launch();const c=await b.newContext(DEV);const p=await c.newPage();const errors=[];p.on('pageerror',e=>errors.push(String(e)));
 p.on('dialog',d=>d.accept().catch(()=>{}));
 await p.goto(pathToFileURL(path.resolve(sheet)).href,{waitUntil:'domcontentloaded'});
 await p.waitForFunction(()=>window.__L5R_TEST__?.CL11?.ready,null,{timeout:90000});
 await p.waitForFunction(()=>!document.getElementById('l5rSplash'),null,{timeout:60000});
 await p.evaluate(()=>document.fonts.ready);
 const f=path.join(os.tmpdir(),`g5-print-${process.pid}.json`);fs.writeFileSync(f,JSON.stringify(FIX.dense));
 await p.locator('#fileImport').setInputFiles(f);await p.waitForFunction(n=>document.getElementById('f_name').value===n,FIX.dense.fields.f_name);
 await new Promise(r=>setTimeout(r,500));fs.unlinkSync(f);
 if(mode)await p.evaluate(m=>window.__L5R_TEST__.MODES12.set(m),mode);
 await p.setViewportSize({width:703,height:1000});await p.emulateMedia({media:'print'});
 await p.evaluate(()=>window.dispatchEvent(new Event('beforeprint')));
 const m=await p.evaluate(()=>{const r=e=>Math.round(e.getBoundingClientRect().right);const earth=[...document.querySelectorAll('#ringsWrap .ring-card')].find(c=>(c.querySelector('.ring-name')||{}).textContent.trim()==='Earth');
  return {pageWidth:document.documentElement.scrollWidth,ringsRight:r(document.getElementById('ringsWrap')),earthRight:r(earth)};});
 await p.evaluate(()=>window.dispatchEvent(new Event('afterprint')));await p.emulateMedia({media:null});
 await p.setViewportSize(DEV.viewport);
 const pdf=await p.pdf({path:out,format:'A4'});
 const pages=(pdf.toString('latin1').match(/\/Type\s*\/Page(?![s\w])/g)||[]).length;
 console.log(JSON.stringify(Object.assign({sheet:path.basename(sheet),device:dev,mode:mode||'as imported',pages,errors},m)));await b.close();})().catch(e=>{console.error(e);process.exit(1);});
