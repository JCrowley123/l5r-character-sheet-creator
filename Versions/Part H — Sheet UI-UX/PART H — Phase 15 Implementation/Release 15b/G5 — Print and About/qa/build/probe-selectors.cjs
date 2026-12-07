'use strict';
// Release 15b group 5 build: confirms, on today's build and the dense character, the elements each print change names.
// Read-only. Usage: ../mockup/run.sh probe-selectors.cjs > probe-selectors.json
const C=require('../mockup/common.cjs');
(async()=>{const b=await C.chromium.launch();const {p}=await C.open(b,false,'dense');
 await p.setViewportSize({width:703,height:1000});await p.emulateMedia({media:'print'});
 await p.evaluate(()=>window.dispatchEvent(new Event('beforeprint')));await C.settle(p);
 const r=await p.evaluate(()=>{const vis=e=>{if(!e)return false;const s=getComputedStyle(e);if(s.display==='none'||s.visibility==='hidden')return false;const b=e.getBoundingClientRect();return b.width>0&&b.height>0;};
  const d=e=>e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(e.className&&typeof e.className==='string'?'.'+e.className.trim().split(/\s+/).join('.'):'');
  const anc=e=>{const a=[];for(let n=e.parentElement;n&&a.length<4;n=n.parentElement)a.push(d(n));return a.join(' < ');};
  return {
   buttons:[...document.querySelectorAll('button')].filter(vis).map(e=>({el:d(e),text:(e.textContent.trim()||e.getAttribute('aria-label')||'').slice(0,40),inSection:!!e.closest('.section'),anc:anc(e)})),
   badgeHints:[...document.querySelectorAll('.badge-hint')].filter(vis).map(e=>({el:d(e),anc:anc(e)})),
   selects:[...document.querySelectorAll('select')].filter(vis).map(e=>({el:d(e),value:e.value,checkedHasValueAttr:e.selectedOptions[0]?e.selectedOptions[0].hasAttribute('value'):null,text:(e.selectedOptions[0]||{}).textContent,inSection:!!e.closest('.section')})),
   rollTh:[...document.querySelectorAll('#skillsTable thead th')].map(th=>th.textContent.trim()),
   rollTd:[...document.querySelectorAll('#skillsTable tbody tr')].map(tr=>({cells:tr.children.length,roll:!!tr.querySelector('td > .sk-roll'),cls:tr.className})),
   voidNotes:[...document.querySelectorAll('.void-note')].map(e=>({text:e.textContent.trim().slice(0,50),vis:vis(e),prev:e.previousElementSibling&&d(e.previousElementSibling)})),
   hints:['#addSchoolHint','.is4535-detail','.wp-note-custom','.hotei4536-note','.ht7-note'].map(s=>[...document.querySelectorAll(s)].map(e=>({s,text:e.textContent.trim().slice(0,70),vis:vis(e),anc:anc(e)}))),
   panels:['stanceDetails','voidDetails'].map(id=>{const e=document.getElementById(id);return {id,vis:vis(e),text:e.innerText.replace(/\s+/g,' ').trim().slice(0,80),visibleBodyChildren:[...e.querySelector('.combat-details-body').children].filter(vis).map(d)};}),
   advGrid:anc(document.getElementById('advList')),
   footers:[...document.querySelectorAll('footer')].map(e=>({el:d(e),vis:vis(e),anc:anc(e)})),
   colophon:(()=>{const e=document.getElementById('clanMonColophon');return {el:d(e),hidden:e.hidden,anc:anc(e)};})(),
   tags:{advList:!!document.getElementById('advList')}
  };});
 console.log(JSON.stringify(r,null,1));await b.close();})().catch(e=>{console.error(e);process.exit(1);});
