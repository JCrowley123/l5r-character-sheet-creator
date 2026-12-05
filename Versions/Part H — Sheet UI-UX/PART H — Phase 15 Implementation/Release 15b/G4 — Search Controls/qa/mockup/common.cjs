'use strict';
// Release 15b group 4 (B07, B08: Search's controls) mock-ups: shared helpers, copied from group 3's. Nothing here edits an application file: the live
// sheet is opened from the file and each test character is imported from a file, as a player would.
// The repository root is found by walking up to build.py, so the scripts run from any worktree.
// Phone 375 x 812 (touch, scale 2); laptop 1440 x 1000 (scale 2 for sharper close-ups).
const fs=require('fs'),path=require('path'),crypto=require('crypto'),{pathToFileURL}=require('url');
const {chromium}=require('playwright');
let ROOT=__dirname;while(!fs.existsSync(path.join(ROOT,'build.py')))ROOT=path.dirname(ROOT);
const V=path.join(ROOT,'Versions');
const PF=path.join(V,'Part F — Cross-Platform Delivery','PART F — Phase 0 Source Reorganization for Maintainability');
const sheet=path.join(PF,'l5r-character-sheet.html');
const SRC=path.join(PF,'src');
const DENSE=JSON.parse(fs.readFileSync(path.join(V,'Part H — Sheet UI-UX','PART H — Phase 15 Implementation','Release 15a','A03 — Top-Aligned Columns and Compact Skill Cards','qa','a03-fixtures.json'),'utf8')).dense;
const sha=crypto.createHash('sha256').update(fs.readFileSync(sheet)).digest('hex');
const bytes=fs.statSync(sheet).size;
const settle=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function tab(p,label){await p.evaluate(async l=>{const C=window.__L5R_CAROUSEL__;C.goToTab(l);await C.whenSettled();},label);await settle(p);}
async function mode(p,m){await p.evaluate(m=>window.__L5R_TEST__.MODES12.set(m),m);await settle(p);}
const PHONE={viewport:{width:375,height:812},isMobile:true,hasTouch:true,deviceScaleFactor:2};
const LAPTOP={viewport:{width:1440,height:1000},deviceScaleFactor:2};
async function open(b,phone,fixtureFile,name){
 const c=await b.newContext(phone?PHONE:LAPTOP);
 const p=await c.newPage();p.errors=[];p.on('pageerror',e=>p.errors.push(String(e)));
 p.dialogs=[];p.on('dialog',d=>{p.dialogs.push(d.message());d.accept().catch(()=>{});});
 await p.goto(pathToFileURL(sheet).href,{waitUntil:'domcontentloaded'});
 await p.waitForFunction(()=>window.__L5R_TEST__?.CL11?.ready,null,{timeout:60000});
 await p.waitForFunction(()=>!document.getElementById('l5rSplash'),null,{timeout:30000});
 await p.evaluate(()=>document.fonts.ready);
 if(fixtureFile){await p.locator('#fileImport').setInputFiles(fixtureFile);await p.waitForFunction(n=>document.getElementById('f_name').value===n,name);await wait(500);}
 return {c,p};
}
module.exports={fs,path,chromium,ROOT,V,PF,SRC,sheet,DENSE,sha,bytes,settle,wait,tab,mode,open,PHONE,LAPTOP,pathToFileURL};
