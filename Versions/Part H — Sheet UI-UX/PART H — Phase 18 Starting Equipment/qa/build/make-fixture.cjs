'use strict';
// Phase 18 (Part H): writes kakita-old.json, the older-save fixture: a Kakita Bushi made by hand (Crane, Kakita,
// Apply Family, Apply School) on the live sheet BEFORE Phase 18 (bc6fff00, Phase 17 release 17b as live), named
// Kakita Aiko, saved through the sheet's own collectData(). Its outfit is six "Starting outfit" lines in Belongings
// (Light Armor, Sturdy Clothing, Daisho, any 1 weapon, Traveling Pack, 10 koku); Koku 0; nothing owned.
// Run: sh run.sh make-fixture.cjs <the live sheet, e.g. from git show main:...>
const L=require('./lib.cjs'),F=require('./flow.cjs');const path=require('path');
(async()=>{const sheet=process.argv[2];if(!sheet)throw new Error('give the live sheet');
 const b=await L.chromium.launch();const {c,p}=await L.open(b,true,sheet);await F.closeList(p);
 const sha=require('crypto').createHash('sha256').update(L.fs.readFileSync(sheet)).digest('hex');
 if(!sha.startsWith('bc6fff00'))throw new Error('not the live sheet: '+sha);
 await F.apply(p,'Crane','Kakita','Kakita Bushi');
 const data=await p.evaluate(()=>{const e=document.getElementById('f_name');e.value='Kakita Aiko';e.dispatchEvent(new Event('input',{bubbles:true}));return window.__L5R_TEST__.collectData();});
 L.fs.writeFileSync(path.join(__dirname,'kakita-old.json'),JSON.stringify(data,null,1)+'\n');
 console.log('equip',JSON.stringify(data.equip.map(e=>e.name+'|'+e.notes+'|'+(e.schoolGranted||''))),'weapons',data.weapons.length,'koku',data.fields.f_koku,'armour',data.fields.f_armour177,'errors',p.errors.length);
 await b.close();})();
