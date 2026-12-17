'use strict';
// Phase 18 (Part H): reads every School's outfit through unit 18.1 (OR181) in the built sheet and writes reader.json:
// each line's kind and what it reads to. A line that reads as an item but names a weapon or armour is listed.
const L=require('./lib.cjs');
(async()=>{
 const b=await L.chromium.launch();const {c,p}=await L.open(b,false,process.argv[2]);
 const out=await p.evaluate(()=>{
  const T=window.__L5R_TEST__;const R=T.OR181;const seen=new Set();const rows=[];
  const walk=(v,where)=>{if(!v||typeof v!=='object')return;if(Array.isArray(v)){v.forEach((x,i)=>walk(x,where+'['+i+']'));return;}
   if(typeof v.name==='string'&&typeof v.outfit==='string'){if(!seen.has(v.name+'|'+v.outfit)){seen.add(v.name+'|'+v.outfit);rows.push({school:v.name,outfit:v.outfit});}return;}
   Object.keys(v).forEach(k=>walk(v[k],where+'.'+k));};
  ['SCHOOL_LIBRARY','MINOR_CLAN_SCHOOL_LIBRARY','BROTHERHOOD_SCHOOL_LIBRARY','MISSING_BASIC_SCHOOL_DATA'].forEach(k=>walk(T[k],k));
  return {installed:R.installed,schools:rows.map(s=>({school:s.school,lines:R.readOutfit(s.outfit).map(x=>{
   const o={line:x.line,kind:x.kind};
   if(x.weapons)o.weapons=x.weapons.map(w=>w.name+(w.key!==w.name?'['+w.key+']':'')+(w.notes?' ('+w.notes+')':''));
   if(x.arrows)o.arrows=x.arrows;if(x.armour)o.armour=x.armour.name+' +'+x.armour.tn+'/R'+x.armour.red;if(x.n!==undefined)o.n=x.n;
   if(x.choice)o.choice={count:x.choice.count,skills:x.choice.skills,other:x.choice.other,fixed:x.choice.fixed.map(f=>f.label),
     pool:R.pool(x.choice).map(g=>g.skill+':'+g.weapons.length).join(' ')};
   return o;})}))};
 });
 L.fs.writeFileSync(require('path').join(__dirname,'reader.json'),JSON.stringify(out,null,1)+'\n');
 const all=out.schools.flatMap(s=>s.lines.map(l=>Object.assign({school:s.school},l)));
 const by={};all.forEach(l=>{by[l.kind]=(by[l.kind]||0)+1;});
 console.log('installed',out.installed,'schools',out.schools.length,JSON.stringify(by),'errors',p.errors.length);
 const odd=all.filter(l=>l.kind==='item'&&/weapon|knife|knives|bow|armou?r|katana|wakizashi|daisho|spear|polearm|yari|jo\b|bo\b|shuriken|tsubute|fan|kama|tanto|ninja/i.test(l.line));
 console.log('items that look like gear:',JSON.stringify(odd.map(l=>l.school+': '+l.line)));
 const ch=all.filter(l=>l.kind==='choice');const uniq={};ch.forEach(l=>{uniq[l.line]=l.choice;});
 Object.entries(uniq).forEach(([k,v])=>console.log('CHOICE',k,'=>',JSON.stringify(v)));
 const w=all.filter(l=>l.kind==='weapons');const uw={};w.forEach(l=>{uw[l.line]=(l.weapons||[]).join(' + ')+(l.arrows?' + '+l.arrows+' arrows':'');});
 Object.entries(uw).forEach(([k,v])=>console.log('WEAPON',k,'=>',v));
 await b.close();
})();
