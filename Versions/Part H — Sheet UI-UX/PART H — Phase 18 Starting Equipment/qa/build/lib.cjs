'use strict';
// Phase 18 (Part H), starting equipment: shared helpers for the units' harnesses and the build's probes, from Phase 17's
// lib.cjs. A sheet file is passed in (default: the Phase 0 build), opened from disk; a fixture is imported through the
// sheet's own Import, as a player would. Fixture 'kakitaOld' (kakita-old.json here) is a Kakita Bushi made on the live
// sheet before Phase 18 (bc6fff00): its whole outfit is Belongings lines, Koku 0, Light Armor not owned. Fixtures from
// Release 15a A03 (the dense test character) stay available. Phone 390 x 844 (touch, scale 2); laptop 1440 x 1000.
// Writes nothing to the tree.
const fs=require('fs'),path=require('path'),os=require('os'),crypto=require('crypto'),{pathToFileURL}=require('url');
const {chromium}=require('playwright');
let ROOT=__dirname;while(!fs.existsSync(path.join(ROOT,'build.py')))ROOT=path.dirname(ROOT);
const V=path.join(ROOT,'Versions');
const PF=path.join(V,'Part F — Cross-Platform Delivery','PART F — Phase 0 Source Reorganization for Maintainability');
const BUILD=path.join(PF,'l5r-character-sheet.html');
const FIX=JSON.parse(fs.readFileSync(path.join(V,'Part H — Sheet UI-UX','PART H — Phase 15 Implementation','Release 15a','A03 — Top-Aligned Columns and Compact Skill Cards','qa','a03-fixtures.json'),'utf8'));
if(fs.existsSync(path.join(__dirname,'kakita-old.json')))FIX.kakitaOld=JSON.parse(fs.readFileSync(path.join(__dirname,'kakita-old.json'),'utf8'));
const settle=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function tab(p,label){await p.evaluate(async l=>{const C=window.__L5R_CAROUSEL__;C.goToTab(l);await C.whenSettled();},label);await settle(p);}
async function mode(p,m){await p.evaluate(m=>window.__L5R_TEST__.MODES12.set(m),m);await settle(p);}
const PHONE={viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2};
const LAPTOP={viewport:{width:1440,height:1000},deviceScaleFactor:1};
function sheetInfo(file){const b=fs.readFileSync(file);return {file,sha256:crypto.createHash('sha256').update(b).digest('hex'),bytes:b.length};}
function fixtureFile(key,patch){const data=JSON.parse(JSON.stringify(FIX[key]));if(patch)patch(data);const f=path.join(os.tmpdir(),`p18-${key}-${process.pid}-${Date.now()}.json`);fs.writeFileSync(f,JSON.stringify(data));return {file:f,name:data.fields.f_name};}
async function open(b,phone,sheet,fixtureKey,patch){
 const c=await b.newContext(phone?PHONE:LAPTOP);
 const p=await c.newPage();p.errors=[];p.on('pageerror',e=>p.errors.push(String(e)));
 p.dialogs=[];p.on('dialog',d=>{p.dialogs.push(d.message());d.accept().catch(()=>{});});
 await p.goto(pathToFileURL(sheet||BUILD).href,{waitUntil:'domcontentloaded'});
 await p.waitForFunction(()=>window.__L5R_TEST__?.CL11?.ready,null,{timeout:60000});
 await p.waitForFunction(()=>!document.getElementById('l5rSplash'),null,{timeout:30000});
 await p.evaluate(()=>document.fonts.ready);
 if(fixtureKey){const fx=fixtureFile(fixtureKey,patch);await p.locator('#fileImport').setInputFiles(fx.file);await p.waitForFunction(n=>document.getElementById('f_name').value===n,fx.name);await wait(400);fs.unlinkSync(fx.file);}
 return {c,p};
}
// A tiny check runner: check(id, ok, detail). Prints PASS/FAIL lines and a final "N/M checks passed".
function checker(expectedIds){
 const R={passed:0,failed:0,ids:[]};
 const check=(id,ok,detail)=>{R.ids.push(id);if(ok){R.passed++;console.log('PASS '+id);}else{R.failed++;console.log('FAIL '+id+(detail!==undefined?' '+JSON.stringify(detail).slice(0,400):''));}};
 const done=()=>{const total=R.passed+R.failed;
  if(expectedIds){const want=new Set(expectedIds);const have=new Set(R.ids);const missing=[...want].filter(x=>!have.has(x));const extra=[...have].filter(x=>!want.has(x));
   if(missing.length||extra.length||R.ids.length!==expectedIds.length){console.log('FAIL EXPECTED-IDS '+JSON.stringify({missing,extra,count:R.ids.length,want:expectedIds.length}));R.failed++;}}
  console.log(`${R.passed}/${R.passed+R.failed} checks passed`);process.exitCode=R.failed?1:0;};
 return {check,done,R};
}
module.exports={fs,path,os,chromium,ROOT,V,PF,BUILD,FIX,settle,wait,tab,mode,open,fixtureFile,sheetInfo,checker,PHONE,LAPTOP,pathToFileURL};
