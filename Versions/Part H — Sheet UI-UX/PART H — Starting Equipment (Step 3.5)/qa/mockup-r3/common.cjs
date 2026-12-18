'use strict';
// Step 3.5 round 2 (one weapons list) board: shared helpers, copied unchanged from round 1's (itself step 3's board, Phase 16's fixes board, step 2's and 15b group 5's). Nothing here edits an
// application file: the live sheet is opened from the file and the dense test character (Release 15a A03's fixture, the
// one A03's print note was measured on) is imported from a file, as a player would.
// The repository root is found by walking up to build.py, so the scripts run from any worktree.
// Phone 390 x 844 (touch, scale 2: the audit's phone); laptop 1440 x 1000 (scale 2 for sharper close-ups).
// Paper: A4 through page.pdf(), as the print bugfix harnesses do (Chromium fires beforeprint and afterprint around it).
const fs=require('fs'),path=require('path'),os=require('os'),crypto=require('crypto'),{pathToFileURL}=require('url');
const {chromium}=require('playwright');
let ROOT=__dirname;while(!fs.existsSync(path.join(ROOT,'build.py')))ROOT=path.dirname(ROOT);
const V=path.join(ROOT,'Versions');
const PF=path.join(V,'Part F — Cross-Platform Delivery','PART F — Phase 0 Source Reorganization for Maintainability');
const sheet=path.join(PF,'l5r-character-sheet.html');
const SRC=path.join(PF,'src');
const FIX=JSON.parse(fs.readFileSync(path.join(V,'Part H — Sheet UI-UX','PART H — Phase 15 Implementation','Release 15a','A03 — Top-Aligned Columns and Compact Skill Cards','qa','a03-fixtures.json'),'utf8'));
const DENSE=FIX.dense;
const sha=crypto.createHash('sha256').update(fs.readFileSync(sheet)).digest('hex');
const bytes=fs.statSync(sheet).size;
const settle=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function tab(p,label){await p.evaluate(async l=>{const C=window.__L5R_CAROUSEL__;C.goToTab(l);await C.whenSettled();},label);await settle(p);}
async function mode(p,m){await p.evaluate(m=>window.__L5R_TEST__.MODES12.set(m),m);await settle(p);}
const PHONE={viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2};
const LAPTOP={viewport:{width:1440,height:1000},deviceScaleFactor:2};
// A fixture written to a scratch file so it can be imported through the sheet's own Import, as a player would.
function fixtureFile(key){const f=path.join(os.tmpdir(),`s2-${key}-${process.pid}.json`);fs.writeFileSync(f,JSON.stringify(FIX[key]));return {file:f,name:FIX[key].fields.f_name};}
async function open(b,phone,fixtureKey){
 const c=await b.newContext(phone?PHONE:LAPTOP);
 const p=await c.newPage();p.errors=[];p.on('pageerror',e=>p.errors.push(String(e)));
 p.dialogs=[];p.on('dialog',d=>{p.dialogs.push(d.message());d.accept().catch(()=>{});});
 await p.goto(pathToFileURL(sheet).href,{waitUntil:'domcontentloaded'});
 await p.waitForFunction(()=>window.__L5R_TEST__?.CL11?.ready,null,{timeout:60000});
 await p.waitForFunction(()=>!document.getElementById('l5rSplash'),null,{timeout:30000});
 await p.evaluate(()=>document.fonts.ready);
 if(fixtureKey){const fx=fixtureFile(fixtureKey);await p.locator('#fileImport').setInputFiles(fx.file);await p.waitForFunction(n=>document.getElementById('f_name').value===n,fx.name);await wait(500);}
 return {c,p};
}
module.exports={fs,path,os,chromium,ROOT,V,PF,SRC,sheet,FIX,DENSE,sha,bytes,settle,wait,tab,mode,open,fixtureFile,PHONE,LAPTOP,pathToFileURL};
