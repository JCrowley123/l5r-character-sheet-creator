'use strict';
// Release 15b group 3: each proposal drawn on today's live sheet inside the test browser. No application file is
// edited; each function changes only the page it is given, with the sheet's own elements, classes and windows.
// RING marks the place that changes, in "now" and "after" alike, so the eye finds it.
const RING_CSS='.g3-ring{outline:2.5px solid #1d4fd6!important;outline-offset:3px;border-radius:5px}';

// B06, card 1: the page's instructions become one line in Manage, and go in Play (Play applies nothing).
const HINT_AFTER='Choose, then Apply each. Apply fills in Traits, Honor, Skills and Outfit, and asks before it replaces anything.';
async function b06Hint(p,m){
 return p.evaluate(([m,text])=>{const h=document.querySelector('#cfsSection > .hint');
  if(m==='play'){h.style.display='none';return {shown:false,text:''};}
  h.textContent=text;return {shown:true,text:h.textContent};},[m,HINT_AFTER]);
}
// B06, card 2: the School's line keeps its name, Benefit and Honor; Skills, Outfit, Techniques and the School's own
// description go into the sheet's information window, behind one i at the right end of the line (B18.2's place).
async function b06School(p){
 return p.evaluate(()=>{
  const T=window.__L5R_TEST__,info=document.getElementById('cfs_schoolInfo');
  const name=(info.querySelector('strong')||{}).textContent||'';
  const first=info.innerHTML.split('<br>')[0].replace(/<[^>]+>/g,'');
  const head=first.split(' · Skills: ')[0].replace(name+' — ','');
  const skills=(first.split(' · Skills: ')[1]||'').trim();
  const lines=info.innerText.split('\n').map(s=>s.trim()).filter(Boolean);
  const outfit=(lines.find(l=>l.indexOf('Outfit: ')===0)||'').replace('Outfit: ','');
  const tech=(lines.find(l=>l.indexOf('Techniques (names only): ')===0)||'').replace('Techniques (names only): ','');
  const extra=[...info.querySelectorAll('em')].filter(e=>!e.closest('.cfs-school-flavour')).map(e=>e.textContent);
  const lore=T.SCHOOLLORE9?T.SCHOOLLORE9.entry(name):null;
  const parts=head.split(' · ');
  const body=parts.map(x=>x.replace(/^Benefit /,'Benefit: ').replace(/^Honor /,'Honor: ')).join('\n')+'\nSkills: '+skills+'\nOutfit: '+outfit+
   '\nTechniques: '+tech+(extra.length?'\n'+extra.join('\n'):'')+(lore?'\n\n'+lore.text:'');
  const sub=lore?lore.source:'';
  info.innerHTML='';
  const row=document.createElement('div');row.className='g3-school-row';row.style.cssText='display:flex;align-items:center;gap:10px;min-height:44px';
  const text=document.createElement('span');text.style.cssText='flex:1 1 auto;min-width:0';
  const strong=document.createElement('strong');strong.textContent=name;text.appendChild(strong);text.appendChild(document.createTextNode(' — '+head));
  const i=document.createElement('button');i.type='button';i.className='adv-config-info';i.setAttribute('aria-label',name+' information');
  i.addEventListener('click',()=>T.populateInfoOverlay(name,sub,body));
  row.appendChild(text);row.appendChild(i);info.appendChild(row);
  return {line:text.textContent,spoken:i.getAttribute('aria-label'),window:{title:name,subtitle:sub,body}};
 });
}
// B10: the "Formerly …" tag leaves the result row and the entry's line. (A build keeps the old name as a hidden
// search alias, so typing it still finds the spell; the picture searches by the old name to show that.)
async function b10(p){
 return p.evaluate(()=>{const out=[];document.querySelectorAll('.s14-meta,.s14-detail-meta').forEach(e=>{
  const t=e.textContent.replace(/ · Formerly [^·]+$/,'');if(t!==e.textContent){e.textContent=t;out.push(t);}});return out;});
}
// B11: Search's Requirements say what the School picker checks, in its words.
async function b11(p){
 return p.evaluate(()=>{const dd=[...document.querySelectorAll('.s14-fields dt')].find(d=>d.textContent==='Requirements').nextElementSibling;
  dd.textContent=dd.textContent.replace('Blackmail (Advantage)','Blackmail on 4 different people (Advantage)');return dd.textContent;});
}
// B11.1: the same for another School or Path: the picker's words added to Search's Requirements (a new row where
// Search has none today, placed where Search puts it).
async function requirementsAdd(p,add){
 return p.evaluate(add=>{const dl=document.querySelector('.s14-detail .s14-fields');
  let dt=[...dl.querySelectorAll('dt')].find(d=>d.textContent==='Requirements');
  if(dt){dt.nextElementSibling.textContent+='; '+add;return dt.nextElementSibling.textContent;}
  dt=document.createElement('dt');dt.textContent='Requirements';const dd=document.createElement('dd');dd.textContent=add;
  const before=[...dl.querySelectorAll('dt')].find(d=>['Also required','Note','On this sheet'].indexOf(d.textContent)>=0);
  if(before){dl.insertBefore(dt,before);dl.insertBefore(dd,before);}else{dl.appendChild(dt);dl.appendChild(dd);}
  return dd.textContent;},add);
}
// B16: the rest of the page range joins the link, so the Library badge comes after the whole citation. The link's
// page (the first) and what a tap does are untouched: the same button and listener.
async function b16(p){
 return p.evaluate(()=>{const out=[];
  document.querySelectorAll('.s14-detail .s14-source').forEach(node=>{
   const b=node.querySelector('.l13-nil-cite,.l13-cite');if(!b)return;const t=b.nextSibling;
   if(!t||t.nodeType!==3)return;const m=t.textContent.match(/^\s?[-–—]\s?\d{1,3}/);if(!m)return;
   t.textContent=t.textContent.slice(m[0].length);
   const tag=b.querySelector('.l13-nil');
   if(tag)b.insertBefore(document.createTextNode(m[0]),tag);else b.appendChild(document.createTextNode(m[0]));
   const label=b.getAttribute('aria-label');
   if(label)b.setAttribute('aria-label',label.replace(', not in your Library',m[0]+', not in your Library'));
   out.push({text:b.textContent,spoken:b.getAttribute('aria-label')||b.textContent});});
  return out;});
}
// The Library's state drawn as "this book is on your shelf", so a citation shows as an underlined link. Drawn only:
// LIB13.bookFor answers for any book; nothing is stored.
async function shelved(p){
 await p.evaluate(()=>{const L=window.__L5R_TEST__.LIB13;if(!L.__g3)L.__g3=L.bookFor;L.bookFor=id=>({id:'g3-drawn',name:'(drawn)',bookId:id});});
}
module.exports={RING_CSS,HINT_AFTER,b06Hint,b06School,b10,b11,requirementsAdd,b16,shelved};
