'use strict';
// Release 15b group 3 (B06, B10, B11, B16): the board's pictures. Today's live sheet is opened from the file in the
// project's test browser; "now" is the sheet as it is, "after" has one proposal drawn on it (proposals.cjs). Phone
// 375 x 812 (touch, scale 2); laptop 1440 x 1000 (scale 2). Close-ups are clipped to the place that changes.
// Scratch only: no application file is edited. Usage: run.sh cards.cjs <out folder>
const C=require('./common.cjs');const {fs,path,chromium,sha,bytes,settle,tab,mode,wait}=C;
const P=require('./proposals.cjs');
const out=path.resolve(process.argv[2]);fs.mkdirSync(out,{recursive:true});
const R={source_sha256:sha,bytes,captured_utc:new Date().toISOString(),cards:{},errors:[],wide:{}};
const clone=o=>JSON.parse(JSON.stringify(o));
function fixture(){const f=clone(C.DENSE);f.fields.f_name='G3 Kuni Shugenja';const file=path.join(out,'g3-kuni.l5r.json');fs.writeFileSync(file,JSON.stringify(f));return {file,name:f.fields.f_name};}
const rec=(card,place)=>{(R.cards[card]=R.cards[card]||{places:[]}).places.push(place);return place;};
// B11.1: what each School's or Path's requirement check counts that Search does not say, in the check's own words
// (read on 30 November from AS47.unmet and pathRequirementsUnmet on a blank character; "(0 recorded)" and "1 different
// Weapon Skills" put plainly).
const WIDE=[
 ['advanced',"The Lion's Pride",'4 different Weapon Skills at Rank 3'],
 ['advanced','Storm Riders','Elemental Blessing (Water) (Advantage)'],
 ['advanced','Elemental Guard','a chosen Element (Air, Earth, Fire or Water) with its Ring at 6, and casting Mastery Level 4 spells of it'],
 ['advanced','Minor Clan Defender','a Weapon Skill at Rank 5; membership in a Minor Clan; Paragon with a chosen and confirmed Bushido tenet'],
 ['advanced','Imperial Scion','membership in an Imperial family; Status Rank 4'],
 ['advanced','The Dark Paragons','any Trait at 5'],
 ['advanced','Berserkers (Chitatachikkan)','a Weapon Skill or Jiujutsu at Rank 5'],
 ['advanced','Disciples of Sun Tao','2 different Weapon Skills at Rank 4; Battle (Mass Combat / Mass Battle) 4'],
 ['advanced','Children of Doji','an Artisan or Perform Skill at Rank 4'],
 ['advanced','Kakita Master Artisan','a chosen art at Rank 8, with Great Potential in it; Kakita Artisan training, or Crane membership with Prodigy'],
 ['advanced','Tamori Master of the Mountain','one Ring at 4 and two other Rings at 3'],
 ['advanced','Akodo Tactical Master','Games: Shogi or Games: Go at Rank 4; Battle (Mass Combat / Mass Battle) 5'],
 ['advanced','Asako Inquisitors','two non-Void Rings at 3; casting Mastery Level 4 spells, or the Phoenix Sacred Weapon (Inquisitor’s Strike)'],
 ['paths','Asahina Fetishist [Shugenja]','one Craft or Artisan Skill at Rank 3'],
 ['paths','Tamori Warrior Priest [Shugenja]','one Weapon Skill at Rank 3'],
 ['paths','Yoritomo Sculptors [Artisan]','Artisan: Sculpture or Craft: Sculpture 4'],
 ['paths','Asahina Fire Sculptors [Shugenja/Artisan]','Artisan (Sculpture) 2'],
 ['paths','Tortoise Guard [Bushi]','one Weapon Skill at Rank 4'],
 ['paths','Tortoise Killer [Bushi]','two Weapon Skills at Rank 4'],
 ['paths','Kitsune Artisan','one Artisan or Craft Skill at Rank 3'],
 ['paths','Water Hammer Smith','one Craft Skill at Rank 3'],
 ['paths','Scorpion Weaponmaster [Bushi]','three Weapon Skills at Rank 2'],
 ['paths','Imperial Observer [Courtier]','Battle 4 or Lore: War 4'],
];
async function ring(p,sels){await p.evaluate(([css,sels])=>{if(!document.getElementById('g3-ring-css')){const s=document.createElement('style');s.id='g3-ring-css';s.textContent=css;document.head.appendChild(s);}
 document.querySelectorAll('.g3-ring').forEach(e=>e.classList.remove('g3-ring'));sels.forEach(s=>{const e=typeof s==='string'?document.querySelector(s):null;if(e)e.classList.add('g3-ring');});},[P.RING_CSS,sels]);}
const unring=p=>p.evaluate(()=>document.querySelectorAll('.g3-ring').forEach(e=>e.classList.remove('g3-ring')));
// A clip around the given elements (the first is scrolled into view), widened to `wide`'s box when given.
async function region(p,file,sels,{pad=12,wide=null,block='center'}={}){
 const box=await p.evaluate(([sels,pad,wide,block])=>{const els=sels.map(s=>document.querySelector(s)).filter(e=>e&&e.getClientRects().length);
  els[0].scrollIntoView({block});const rs=els.map(e=>e.getBoundingClientRect());
  let l=Math.min(...rs.map(r=>r.left)),r=Math.max(...rs.map(r=>r.right));const t=Math.min(...rs.map(r=>r.top)),b=Math.max(...rs.map(r=>r.bottom));
  if(wide){const w=document.querySelector(wide).getBoundingClientRect();l=Math.min(l,w.left);r=Math.max(r,w.right);}
  const x=Math.max(0,l-pad),y=Math.max(0,t-pad);return {x,y,width:Math.min(innerWidth,r+pad)-x,height:Math.min(innerHeight,b+pad)-y};},[sels,pad,wide,block]);
 await settle(p);await wait(80);await p.screenshot({path:path.join(out,file),clip:box});return {width:Math.round(box.width),height:Math.round(box.height)};
}
const H=(p,sel)=>p.evaluate(s=>{const e=document.querySelector(s);return e?Math.round(e.getBoundingClientRect().height):null;},sel);

// ---------------- B06: the Clan & School page ----------------
async function b06(b,dev,fx){
 const phone=dev==='phone';const {c,p}=await C.open(b,phone,fx.file,fx.name);
 try{
  for(const m of (phone?['management','play']:['management'])){
   // Card 1: the instructions.
   await mode(p,m);await tab(p,'Clan & School');
   let r=rec('b06hint',{name:(m==='play'?'Play':'Manage')+', '+(phone?'on a phone':'on a laptop'),device:dev,mode:m,files:{}});
   const sels=['#cfsSection > h2','#cfs_clan'];
   r.now={hint:await p.evaluate(()=>document.querySelector('#cfsSection > .hint').innerText),hintHeight:await H(p,'#cfsSection > .hint'),section:await H(p,'#cfsSection')};
   await ring(p,['#cfsSection > .hint']);r.files.now=`b06hint-${dev}-${m}-now.png`;await region(p,r.files.now,sels,{wide:'#cfsSection',pad:4,block:'start'});
   const a=await P.b06Hint(p,m);await ring(p,a.shown?['#cfsSection > .hint']:[]);
   r.after=Object.assign(a,{section:await H(p,'#cfsSection')});r.files.after=`b06hint-${dev}-${m}-after.png`;await region(p,r.files.after,sels,{wide:'#cfsSection',pad:4,block:'start'});
   await unring(p);
   // Card 2: the School's line (on the page as card 1 leaves it, so the two read together).
   r=rec('b06school',{name:(m==='play'?'Play':'Manage')+', '+(phone?'on a phone':'on a laptop'),device:dev,mode:m,files:{}});
   const s2=phone?['#cfs_school','#cfs_appliedAffinity']:['#cfs_family','#cfs_appliedAffinity'];
   r.now={text:await p.evaluate(()=>document.getElementById('cfs_schoolInfo').innerText),height:await H(p,'#cfs_schoolInfo'),section:await H(p,'#cfsSection')};
   await ring(p,['#cfs_schoolInfo']);r.files.now=`b06school-${dev}-${m}-now.png`;await region(p,r.files.now,s2,{wide:'#cfsSection',pad:4});
   r.after=await P.b06School(p);r.after.height=await H(p,'#cfs_schoolInfo');r.after.section=await H(p,'#cfsSection');
   await ring(p,['#cfs_schoolInfo']);r.files.after=`b06school-${dev}-${m}-after.png`;await region(p,r.files.after,s2,{wide:'#cfsSection',pad:4});
   await unring(p);
   if(phone&&m==='management'){
    // What the i shows: the sheet's own information window, opened by the drawn i.
    const w=rec('b06school',{name:'What the i opens (the sheet’s information window)',device:dev,mode:m,files:{}});
    await p.locator('#cfs_schoolInfo .adv-config-info').tap();await settle(p);await wait(200);
    w.files.after=`b06school-${dev}-window.png`;await p.locator('#stanceInfoOverlay .roll-modal').screenshot({path:path.join(out,w.files.after)});
    w.after=await p.evaluate(()=>({title:document.getElementById('stanceInfoTitle').textContent,sub:document.getElementById('stanceInfoRing').textContent,body:document.getElementById('stanceInfoBody').textContent}));
    w.only='after';await p.evaluate(()=>document.getElementById('stanceInfoClose').click());await settle(p);
   }
   // Reload the page between modes, so each mode starts from today's sheet.
   if(phone&&m==='management'){R.errors.push(...p.errors.map(e=>'b06 page: '+e));await c.close();return b06play(b,dev,fx);}
  }
 }catch(e){R.errors.push(`b06/${dev}: ${String(e).split('\n')[0]}`);}
 R.errors.push(...p.errors.map(e=>'b06 page: '+e));await c.close().catch(()=>{});
}
async function b06play(b,dev,fx){
 const {c,p}=await C.open(b,true,fx.file,fx.name);
 try{
  await mode(p,'play');await tab(p,'Clan & School');
  let r=rec('b06hint',{name:'Play, on a phone',device:dev,mode:'play',files:{}});
  const sels=['#cfsSection > h2','#cfs_clan'];
  r.now={hint:await p.evaluate(()=>document.querySelector('#cfsSection > .hint').innerText),section:await H(p,'#cfsSection')};
  await ring(p,['#cfsSection > .hint']);r.files.now='b06hint-phone-play-now.png';await region(p,r.files.now,sels,{wide:'#cfsSection',pad:4,block:'start'});
  r.after=await P.b06Hint(p,'play');await unring(p);r.after.section=await H(p,'#cfsSection');
  r.files.after='b06hint-phone-play-after.png';await region(p,r.files.after,sels,{wide:'#cfsSection',pad:4,block:'start'});
  r=rec('b06school',{name:'Play, on a phone',device:dev,mode:'play',files:{}});
  const s2=['#cfs_school','#cfs_appliedAffinity'];
  r.now={text:await p.evaluate(()=>document.getElementById('cfs_schoolInfo').innerText),height:await H(p,'#cfs_schoolInfo'),section:await H(p,'#cfsSection')};
  await ring(p,['#cfs_schoolInfo']);r.files.now='b06school-phone-play-now.png';await region(p,r.files.now,s2,{wide:'#cfsSection',pad:4});
  r.after=await P.b06School(p);r.after.height=await H(p,'#cfs_schoolInfo');r.after.section=await H(p,'#cfsSection');
  await ring(p,['#cfs_schoolInfo']);r.files.after='b06school-phone-play-after.png';await region(p,r.files.after,s2,{wide:'#cfsSection',pad:4});
  await unring(p);
  // The same job elsewhere: instructions for Manage that also show in Play (today only).
  for(const [t,key] of [['Skills','skills'],['Adv & Disadv','advdis']]){
   await tab(p,t);
   const w=rec('b06wide',{name:t==='Skills'?'Skills page, in Play':'Advantages & Disadvantages page, in Play',device:dev,mode:'play',files:{},only:'now'});
   w.now=await p.evaluate(t=>{const page=[...document.querySelectorAll('.car-page')].find(s=>s.dataset.tabLabel===t);
    const hs=[...page.querySelectorAll('.hint')].filter(e=>e.getClientRects().length&&e.innerText.trim());hs.forEach((h,i)=>h.setAttribute('data-g3h',String(i)));
    const sec=hs[0].closest('.section');sec.setAttribute('data-g3sec','1');const h2=sec.querySelector('h2');if(h2)h2.setAttribute('data-g3h2','1');
    return hs.map(h=>({text:h.innerText,height:Math.round(h.getBoundingClientRect().height)}));},t);
   await ring(p,['[data-g3h="0"]']);
   const sels=['[data-g3h2="1"]'].concat(w.now.map((_,i)=>`[data-g3h="${i}"]`));
   await p.evaluate(()=>document.querySelectorAll('[data-g3h]').forEach(e=>e.classList.add('g3-ring')));
   w.files.now=`b06wide-${key}.png`;await region(p,w.files.now,sels,{wide:'[data-g3sec="1"]',pad:4,block:'start'});
   await p.evaluate(()=>document.querySelectorAll('[data-g3h],[data-g3h2],[data-g3sec]').forEach(e=>{e.classList.remove('g3-ring');e.removeAttribute('data-g3h');e.removeAttribute('data-g3h2');e.removeAttribute('data-g3sec');}));
  }
 }catch(e){R.errors.push(`b06play: ${String(e).split('\n')[0]}`);}
 R.errors.push(...p.errors.map(e=>'b06play page: '+e));await c.close().catch(()=>{});
}

// ---------------- Search: B10, B11, B11.1, B16 ----------------
async function openEntry(p,text,category,name){
 await p.evaluate(([t,c])=>window.__L5R_TEST__.SEARCHPAGE14.open({text:t,category:c}),[text,category]);await settle(p);await wait(250);
 const ok=await p.evaluate(n=>{const b=[...document.querySelectorAll('.s14-row')].find(x=>x.querySelector('.s14-name').textContent===n);if(!b)return false;b.click();return true;},name);
 if(!ok)throw new Error('no Search row '+name);await settle(p);await wait(500);
}
const back=async p=>{await p.evaluate(()=>{const b=document.querySelector('[data-s14="back"]');if(b)b.click();});await settle(p);};
const detailSource=p=>p.evaluate(()=>{const s=document.querySelector('.s14-detail > .s14-source');const b=s&&s.querySelector('button');
 return s?{text:s.innerText.replace(/\s+/g,' ').trim(),html:s.innerHTML,spoken:b?(b.getAttribute('aria-label')||b.textContent):null,linkText:b?b.textContent:null}:null;});
const fields=p=>p.evaluate(()=>[...document.querySelectorAll('.s14-detail .s14-fields dt')].map(d=>[d.textContent,d.nextElementSibling.textContent]));
async function search(b,dev){
 const phone=dev==='phone';const {c,p}=await C.open(b,phone,null,null);
 const DETAIL=['.s14-detail-name','.s14-detail > .s14-source'];
 try{
  // B10: the old name typed in Search, the result, and the entry.
  for(const [old,now,key] of (phone?[['Fill the Emptiness','Fill with Emptiness','fill'],['Enticing the Dance of Flame','Enticing Dance of the Flame','enticing']]:[['Fill the Emptiness','Fill with Emptiness','fill']])){
   await p.evaluate(t=>window.__L5R_TEST__.SEARCHPAGE14.open({text:t,category:null}),old);await settle(p);await wait(250);
   let r=rec('b10',{name:`Searching “${old}” (the old name), ${phone?'on a phone':'on a laptop'}`,device:dev,files:{}});
   const read=()=>p.evaluate(()=>[...document.querySelectorAll('.s14-row')].map(b=>({name:b.querySelector('.s14-name').textContent,meta:b.querySelector('.s14-meta').textContent})));
   r.now=await read();await ring(p,['.s14-row .s14-meta']);r.files.now=`b10-${dev}-${key}-list-now.png`;await region(p,r.files.now,['.s14-input','.s14-row'],{block:'start'});
   r.after=await P.b10(p);r.afterRows=await read();r.files.after=`b10-${dev}-${key}-list-after.png`;await region(p,r.files.after,['.s14-input','.s14-row'],{block:'start'});
   await unring(p);
   if(phone&&key==='fill'){
    await openEntry(p,old,null,now);
    r=rec('b10',{name:'The spell’s entry, on a phone',device:dev,files:{}});
    r.now=await p.evaluate(()=>document.querySelector('.s14-detail-meta').textContent);await ring(p,['.s14-detail-meta']);
    r.files.now=`b10-${dev}-detail-now.png`;await region(p,r.files.now,DETAIL,{block:'start'});
    await P.b10(p);r.after=await p.evaluate(()=>document.querySelector('.s14-detail-meta').textContent);
    r.files.after=`b10-${dev}-detail-after.png`;await region(p,r.files.after,DETAIL,{block:'start'});await unring(p);await back(p);
   }
  }
  // B11: the Scorpion Instigator's Requirements.
  await openEntry(p,'Scorpion Instigator',null,'Scorpion Instigator');
  let r=rec('b11',{name:'The Scorpion Instigator in Search, '+(phone?'on a phone':'on a laptop'),device:dev,files:{}});
  r.now=await fields(p);r.source=await detailSource(p);
  await p.evaluate(()=>{const dt=[...document.querySelectorAll('.s14-fields dt')].find(d=>d.textContent==='Requirements');dt.nextElementSibling.classList.add('g3-ring');});await ring(p,['.s14-fields dd.g3-ring']);
  r.files.now=`b11-${dev}-now.png`;await region(p,r.files.now,['.s14-detail-name','.s14-fields'],{block:'start'});
  r.after=await P.b11(p);r.files.after=`b11-${dev}-after.png`;await region(p,r.files.after,['.s14-detail-name','.s14-fields'],{block:'start'});
  await unring(p);
  // B16: the citation under the name, on the same entry.
  r=rec('b16',{name:'The Scorpion Instigator, book not in your Library, '+(phone?'on a phone':'on a laptop'),device:dev,files:{}});
  await p.reload({waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.__L5R_TEST__?.CL11?.ready,null,{timeout:60000});await p.waitForFunction(()=>!document.getElementById('l5rSplash'),null,{timeout:30000});
  await openEntry(p,'Scorpion Instigator',null,'Scorpion Instigator');
  r.now=await detailSource(p);await ring(p,['.s14-detail > .s14-source']);r.files.now=`b16-${dev}-nil-now.png`;await region(p,r.files.now,DETAIL,{block:'start'});
  r.change=await P.b16(p);r.after=await detailSource(p);r.files.after=`b16-${dev}-nil-after.png`;await region(p,r.files.after,DETAIL,{block:'start'});await unring(p);
  if(phone){
   // A tap on the citation asks the same question after as now (the destination is unchanged).
   const q=rec('b16',{name:'What a tap on it asks (unchanged)',device:dev,files:{}});
   await back(p);await openEntry(p,'Scorpion Instigator',null,'Scorpion Instigator');
   const ask=async(file)=>{await p.locator('.s14-detail > .s14-source button').tap();await p.waitForSelector('.l13-alert');await settle(p);
    const t=await p.evaluate(()=>document.querySelector('.l13-alert').innerText.replace(/\s+/g,' ').trim());await p.locator('.l13-alert').screenshot({path:path.join(out,file)});
    await p.locator('.l13-alert .l13-btn-s').tap();await settle(p);await wait(150);return t;};
   q.now=await ask(q.files.now='b16-phone-ask-now.png');await P.b16(p);q.after=await ask(q.files.after='b16-phone-ask-after.png');
   // The other 45 citations with a page range follow by themselves; one where today the second page falls onto a
   // line of its own on a phone: an Alternate Path from Strongholds of the Empire.
   await back(p);
   const a=rec('b16',{name:'Another range: Scorpion Weaponmaster (Strongholds of the Empire pp.152-153)',device:dev,files:{}});
   await openEntry(p,'Scorpion Weaponmaster','paths','Scorpion Weaponmaster [Bushi]');a.now=await detailSource(p);await ring(p,['.s14-detail > .s14-source']);
   a.files.now='b16-phone-path-now.png';await region(p,a.files.now,DETAIL,{block:'start'});
   a.change=await P.b16(p);a.after=await detailSource(p);a.files.after='b16-phone-path-after.png';await region(p,a.files.after,DETAIL,{block:'start'});await unring(p);await back(p);
   // With the book on your shelf (drawn): the link is underlined; today it stops at the first page.
   const s=rec('b16',{name:'The same citation with the book in your Library (drawn)',device:dev,files:{}});
   await P.shelved(p);await openEntry(p,'Scorpion Instigator',null,'Scorpion Instigator');
   s.now=await detailSource(p);await ring(p,['.s14-detail > .s14-source']);s.files.now='b16-phone-shelf-now.png';await region(p,s.files.now,DETAIL,{block:'start'});
   s.change=await P.b16(p);s.after=await detailSource(p);s.files.after='b16-phone-shelf-after.png';await region(p,s.files.after,DETAIL,{block:'start'});await unring(p);
   await p.evaluate(()=>{const L=window.__L5R_TEST__.LIB13;if(L.__g3){L.bookFor=L.__g3;delete L.__g3;}});await back(p);
   // B11.1: two of the 23 other entries.
   for(const [cat,name,add,label] of [['advanced',"The Lion's Pride",'4 different Weapon Skills at Rank 3','The Lion’s Pride (an Advanced School)'],['paths','Scorpion Weaponmaster [Bushi]','three Weapon Skills at Rank 2','Scorpion Weaponmaster (an Alternate Path)']]){
    const w=rec('b11wide',{name:label+', on a phone',device:dev,files:{}});
    await openEntry(p,name.replace(/ \[.*$/,''),cat,name);w.now=await fields(p);
    await p.evaluate(()=>{const dl=document.querySelector('.s14-detail .s14-fields');dl.classList.add('g3-ring');});await ring(p,['.s14-detail .s14-fields']);
    w.files.now=`b11wide-${cat}-now.png`;await region(p,w.files.now,['.s14-detail-name','.s14-fields'],{block:'start'});
    await P.requirementsAdd(p,add);w.after=await fields(p);w.files.after=`b11wide-${cat}-after.png`;await region(p,w.files.after,['.s14-detail-name','.s14-fields'],{block:'start'});
    await unring(p);await back(p);
   }
   // Every row of the B11.1 table, with what Search's Requirements say today.
   R.wide.b11=await p.evaluate(W=>{const S=window.__L5R_TEST__.SEARCH14;return W.map(([cat,name,add])=>{
    const hit=S.query({text:name.replace(/ \[.*$/,''),category:cat,limit:5}).results.find(r=>r.name===name);const rec=hit?S.get(hit.id):null;
    const f={};(rec?rec.fields:[]).forEach(x=>f[x.label]=x.value);return {category:cat,name,found:!!rec,source:rec?rec.source:'',requirementsNow:f['Requirements']||'',adds:add};});},WIDE);
   // B16's reach: every Search citation with a page range.
   R.wide.b16=await p.evaluate(()=>{const S=window.__L5R_TEST__.SEARCH14;const all=S.query({text:'',limit:100000}).results;const RE=/pp?\.\s?\d{1,3}\s?[-–—]\s?\d/;let n=0;const byCat={};
    all.forEach(s=>{const r=S.get(s.id);[r.source].concat(...r.sections.map(x=>x.items.map(i=>i.note))).filter(Boolean).forEach(t=>{if(RE.test(t)){n++;const k=r.category;byCat[k]=(byCat[k]||0)+1;}});});
    return {records:all.length,citations:n,byCategory:byCat};});
  }
 }catch(e){R.errors.push(`search/${dev}: ${String(e).split('\n')[0]}`);}
 R.errors.push(...p.errors.map(e=>'search page: '+e));await c.close().catch(()=>{});
}
(async()=>{
 const b=await chromium.launch();const fx=fixture();
 try{for(const dev of ['phone','laptop']){await b06(b,dev,fx);await search(b,dev);}}
 finally{fs.writeFileSync(path.join(out,'cards.json'),JSON.stringify(R,null,1)+'\n');await b.close();}
 for(const [k,v] of Object.entries(R.cards))console.log(k,v.places.length,'places');
 console.log('done',sha,'errors',R.errors.length);for(const e of R.errors)console.log(' !',e);
})().catch(e=>{console.error(e);process.exit(1);});
