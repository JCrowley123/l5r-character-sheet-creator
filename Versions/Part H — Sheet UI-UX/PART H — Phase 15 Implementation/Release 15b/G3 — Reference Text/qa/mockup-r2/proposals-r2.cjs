'use strict';
// Release 15b group 3, round 2: each proposal drawn on the build the owner checked (B16's), inside the test browser
// only. No application file is edited; each function changes only the page it is given.
const RING_CSS='.g3-ring{outline:2.5px solid #1d4fd6!important;outline-offset:3px;border-radius:5px}';

// Card 1 (B06 revision): the three pickers line up at the top in Manage (the grid's cells start at the top, as they
// already do in Play, where the Apply buttons are hidden).
async function clanTop(p){
 return p.evaluate(()=>{const g=document.querySelector('#cfsSection > .grid');g.style.alignItems='start';
  const top=id=>Math.round(document.getElementById(id).getBoundingClientRect().top);
  return {clan:top('cfs_clan'),family:top('cfs_family'),school:top('cfs_school')};});
}

// Card 2 (B06 revision): the badges' circled character goes; the agreed ring i (A04's look: a ring in the line's
// colour with an upright serif lower-case i) is drawn at the badge's end, sized to the badge so the badge keeps its
// height. Drawn by CSS, so the badge's text and spoken name lose the character.
const BADGE_CSS=`.g3r2-ring{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;width:18px;height:18px;
 margin-left:4px;border:1px solid currentColor;border-radius:50%;align-self:center;flex:0 0 auto}
.g3r2-ring::after{content:'i';font-family:Georgia,serif;font-style:normal;font-weight:400;font-size:12px;line-height:1;text-transform:none;letter-spacing:0}
.school-affinity-badge.g3r2-badge{align-items:center}`;
async function badgeRing(p){
 return p.evaluate(css=>{if(!document.getElementById('g3r2-badge-css')){const s=document.createElement('style');s.id='g3r2-badge-css';s.textContent=css;document.head.appendChild(s);}
  return [...document.querySelectorAll('#cfs_appliedAffinity .school-affinity-badge')].map(b=>{const h=b.querySelector('.badge-hint');
   if(h){const r=document.createElement('span');r.className='g3r2-ring';r.setAttribute('aria-hidden','true');h.replaceWith(r);}b.classList.add('g3r2-badge');
   const rr=b.getBoundingClientRect();return {text:b.innerText.replace(/\s+/g,' ').trim(),height:Math.round(rr.height)};});},BADGE_CSS);
}

// Card 3 (new unit): one bar at the top of Search that stays in view while Search scrolls: "‹ Back" (one step up:
// an entry goes back to its list, a category to all categories), the search box, and "Home" (Search's start: all
// categories, the box cleared). The page's own "‹ All categories" and the entry's "‹ Back" move into it. On Search's
// start there is nothing to go back to, so the bar holds the box alone, as today.
const BAR_CSS=`.g3r2-bar{position:sticky;top:0;z-index:6;display:flex;align-items:center;gap:8px;margin:0 -2px;padding:8px 2px;
 background:var(--paper,#f6efe2);border-bottom:1px solid var(--line,#d8ccb4);box-shadow:0 6px 8px -8px rgba(0,0,0,.25)}
.g3r2-bar .s14-input{flex:1 1 auto;min-width:0;width:auto}
.g3r2-bar button{flex:0 0 auto;min-height:44px;padding:8px 10px;background:none;border:none;border-radius:0;color:var(--shu-dark,#8c2c2c);
 font-size:.95rem;text-transform:none;letter-spacing:.02em;white-space:nowrap}
.g3r2-moved{display:none!important}`;
async function searchBar(p){
 return p.evaluate(css=>{if(!document.getElementById('g3r2-bar-css')){const s=document.createElement('style');s.id='g3r2-bar-css';s.textContent=css;document.head.appendChild(s);}
  const page=document.querySelector('.s14-page');const st=window.__L5R_TEST__.SEARCHPAGE14.state?window.__L5R_TEST__.SEARCHPAGE14.state():{};
  const input=page.querySelector('.s14-input');const inDetail=!!document.querySelector('.s14-detail:not([hidden])');
  const crumb=page.querySelector('.s14-crumb');const start=!inDetail&&!(input.value||'')&&(!crumb||crumb.hidden);
  let bar=page.querySelector('.g3r2-bar');
  if(!bar){bar=document.createElement('div');bar.className='g3r2-bar';input.parentNode.insertBefore(bar,input);
   // The bar takes the background of whatever Search is drawn on, so it reads as part of the page.
   for(let a=page;a;a=a.parentElement){const bg=getComputedStyle(a).backgroundColor;if(bg&&bg!=='rgba(0, 0, 0, 0)'&&bg!=='transparent'){bar.style.background=bg;break;}}}
  bar.textContent='';
  if(!start){const b=document.createElement('button');b.type='button';b.textContent='‹ Back';b.setAttribute('aria-label',inDetail?'Back to the list':'Back to all categories');bar.appendChild(b);}
  input.hidden=false;input.style.display='';bar.appendChild(input);
  if(!start){const h=document.createElement('button');h.type='button';h.textContent='Home';h.setAttribute('aria-label','Search home');bar.appendChild(h);}
  if(crumb){const up=crumb.querySelector('.s14-up');if(up)up.classList.add('g3r2-moved');}
  const back=document.querySelector('.s14-detail [data-s14="back"]');if(back)back.classList.add('g3r2-moved');
  const r=bar.getBoundingClientRect();return {start,inDetail,barHeight:Math.round(r.height),barTop:Math.round(r.top),
   items:[...bar.children].map(e=>e.tagName==='INPUT'?'[search box: '+(e.placeholder||'')+']':e.textContent)};},BAR_CSS);
}
module.exports={RING_CSS,clanTop,badgeRing,searchBar};
