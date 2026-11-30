'use strict';
// Release 15b group 3: the sheet-wide question for each unit, read from today's live sheet (read-only).
//  B06: every instruction or reference paragraph (.hint and the Clan & School summary) on every page, Play and Manage,
//       on a phone, with its height: is the same job done elsewhere, and does it show in Play?
//  B10: every Search record that shows a former name, in any tag, field or text.
//  B11: for every Advanced School, what its gate (AS47.unmet, on a blank character) asks for that Search's
//       Requirements and "Also required" do not say.
// Usage: run.sh probe-wide.cjs <out folder>
const C=require('./common.cjs');const {fs,path,chromium,sha,bytes,settle,tab,mode,wait}=C;
const out=path.resolve(process.argv[2]);fs.mkdirSync(out,{recursive:true});
const clone=o=>JSON.parse(JSON.stringify(o));
const R={source_sha256:sha,bytes,captured_utc:new Date().toISOString()};
(async()=>{
 const b=await chromium.launch();
 try{
  const f=clone(C.DENSE);f.fields.f_name='G3 wide';const file=path.join(out,'g3-wide.l5r.json');fs.writeFileSync(file,JSON.stringify(f));
  const {c,p}=await C.open(b,true,file,f.fields.f_name);
  try{
   const tabs=await p.evaluate(()=>[...document.querySelectorAll('.car-page')].map(s=>s.dataset.tabLabel));
   R.hints={};
   for(const m of ['management','play']){
    await mode(p,m);R.hints[m]=[];
    for(const t of tabs){
     await tab(p,t);
     R.hints[m].push(...await p.evaluate(t=>{const page=[...document.querySelectorAll('.car-page')].find(s=>s.dataset.tabLabel===t);
      return [...page.querySelectorAll('.hint,#cfs_schoolInfo')].filter(e=>e.getClientRects().length>0&&e.innerText.trim()).map(e=>({tab:t,
       id:e.id||'',cls:(e.className||'').slice(0,60),h:Math.round(e.getBoundingClientRect().height),text:e.innerText.replace(/\s+/g,' ').trim().slice(0,220)}));},t));
    }
   }
   R.former=await p.evaluate(()=>{const S=window.__L5R_TEST__.SEARCH14;const all=S.query({text:'',limit:100000}).results;const hits=[];
    all.forEach(s=>{const r=S.get(s.id);const blob=JSON.stringify([r.tags,r.fields,r.text]);if(/formerly|former name|previously|renamed|old name/i.test(blob))hits.push({id:r.id,tags:r.tags});});
    return {records:all.length,hits};});
   // B10's alias: what a search for each former name finds today, by name.
   R.aliases=await p.evaluate(()=>{const S=window.__L5R_TEST__.SEARCH14;return ['Fill the Emptiness','Enticing the Dance of Flame','emptiness','dance of flame'].map(q=>({q,results:S.query({text:q,limit:5}).results.map(r=>r.name)}));});
   // A blank character, so the gate reports every requirement.
   await p.evaluate(()=>{const T=window.__L5R_TEST__;if(typeof T.resetToBaseline==='function')T.resetToBaseline();});await settle(p);await wait(300);
   R.advanced=await p.evaluate(()=>{const T=window.__L5R_TEST__,S=T.SEARCH14;const norm=s=>S.normalise(s);
    return T.ADVANCED_SCHOOL_LIBRARY.map(e=>{const rec=S.get('advanced:'+norm(e.name).replace(/ /g,'-'))||{};const f={};(rec.fields||[]).forEach(x=>f[x.label]=x.value);
     const said=norm((f['Requirements']||'')+' '+(f['Also required']||'')+' '+(f['On this sheet']||''));
     const unmet=T.AS47.unmet(e);return {name:e.name,special:Object.keys(e.special||{}),unmet,missing:unmet.filter(u=>{const w=norm(u).split(' ').filter(x=>x.length>3&&!/^\d+$/.test(x));return w.length&&!w.every(x=>said.indexOf(x)>=0);}),
      requirements:f['Requirements']||'',also:f['Also required']||''};});});
   // The same question for the Alternate Paths: what their requirement check names that Search does not say.
   R.paths=await p.evaluate(()=>{const T=window.__L5R_TEST__,S=T.SEARCH14;const norm=s=>S.normalise(s);
    return T.ALTERNATE_PATH_LIBRARY.filter(e=>!e.unreachable).map(e=>{const hit=S.query({text:e.name,category:'paths',limit:3}).results.find(r=>r.name===e.name);
     const rec=hit?S.get(hit.id):{};const f={};(rec.fields||[]).forEach(x=>f[x.label]=x.value);
     const said=norm((f['Requirements']||'')+' '+(f['Also required']||'')+' '+(f['Note']||''));
     let unmet=[];try{unmet=T.pathRequirementsUnmet(e)||[];}catch(err){unmet=['ERROR '+err.message];}
     return {name:e.name,unmet,missing:unmet.filter(u=>{const w=norm(u).split(' ').filter(x=>x.length>3&&!/^\d+$/.test(x));return w.length&&!w.every(x=>said.indexOf(x)>=0);}),
      requirements:f['Requirements']||'',also:f['Also required']||''};});});
   R.pathsSummary={checked:R.paths.length,withRequirements:R.paths.filter(x=>x.unmet.length).length,withGaps:R.paths.filter(x=>x.missing.length).length};R.paths=R.paths.filter(x=>x.missing.length);
   R.instigatorGate=await p.evaluate(()=>{const T=window.__L5R_TEST__;const e=T.AS47.find('Scorpion Instigator');return {unmet:T.AS47.unmet(e),narrative:e.narrative,special:e.special,source:e.source};});
   R.errors=p.errors.slice();
  }finally{await c.close();}
 }finally{fs.writeFileSync(path.join(out,'probe-wide.json'),JSON.stringify(R,null,1)+'\n');await b.close();}
 console.log('done',sha,'errors',R.errors);
})().catch(e=>{console.error(e);process.exit(1);});
