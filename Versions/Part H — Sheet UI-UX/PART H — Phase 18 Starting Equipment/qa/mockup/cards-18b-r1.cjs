'use strict';
// Phase 18 (Part H) release 18b revision board, round 1 (18 December 2026): pictures and measurements for the owner's
// 18b device-round comments, one change per card. "Now" is the 18b build (5acd0dd4, all five units) or, for card 2,
// stage 10 (fec55ff7, release 18a and units 18.11 to 18.13 only, the preview claude-p18-13); "After" has the change
// drawn in the test browser only. Read-only towards the application: the sheet is opened from its file and the test
// character is made through the sheet's own Clan & School pickers (as the device round's Kakita Aiko was).
// Phone 390 x 844 (the owner's iPhone); laptop 1440 x 1000; an iPad held upright 768 x 1024. Helpers from ../build.
//   sh run.sh cards-18b-r1.cjs <out folder> <stage 10 build>
const L = require('../build/lib.cjs'), F = require('../build/flow.cjs');
const {fs, path, chromium, settle, wait, tab, mode} = L;
const out = path.resolve(process.argv[2]); fs.mkdirSync(out, {recursive: true});
const STAGE10 = path.resolve(process.argv[3]);
L.LAPTOP.deviceScaleFactor = 2; // sharper close-ups (the board shrinks them to 640 wide)
const full = L.sheetInfo(L.BUILD), s10 = L.sheetInfo(STAGE10);
if (!full.sha256.startsWith('5acd0dd4')) throw new Error('not the 18b build: ' + full.sha256);
if (!s10.sha256.startsWith('fec55ff7')) throw new Error('not stage 10: ' + s10.sha256);
const R = {build: {sha256: full.sha256, bytes: full.bytes}, stage10: {sha256: s10.sha256, bytes: s10.bytes},
  captured_utc: new Date().toISOString(), measured: {}, pictures: [], errors: [], dialogs: []};
const M = R.measured; const BLUE = '#1d4fd6';
const MAROON = '#7c2620'; // the sheet's own error colour: the wizard's messages (.cw112-error, "the real maroon")

async function shot(p, name, clip) { const f = path.join(out, name + '.png'); await p.screenshot(clip ? {path: f, clip} : {path: f}); R.pictures.push(name); }
async function tall(p, h) { await p.setViewportSize({width: p.viewportSize().width, height: h}); await wait(300); await settle(p); }
async function ring(p, sel, on) { await p.evaluate(({sel, on, BLUE}) => document.querySelectorAll(sel).forEach(e => { e.style.outline = on ? `3px solid ${BLUE}` : ''; e.style.outlineOffset = on ? '2px' : ''; }), {sel, on, BLUE}); }
// A crop around elements (their union) in a tall window so it all fits.
async function crop(p, name, sels, opt) {
  opt = opt || {}; const pad = opt.pad == null ? 8 : opt.pad; const h0 = p.viewportSize().height; await tall(p, opt.h || 2400);
  await p.evaluate(s => { const e = document.querySelector(s); if (e) e.scrollIntoView({block: 'start'}); }, sels[0]); await settle(p);
  const r = await p.evaluate(sels => { let x1 = 1e9, y1 = 1e9, x2 = -1e9, y2 = -1e9, n = 0;
    sels.forEach(s => document.querySelectorAll(s).forEach(e => { const b = e.getBoundingClientRect(); if (!b.width) return; n++;
      x1 = Math.min(x1, b.left); y1 = Math.min(y1, b.top); x2 = Math.max(x2, b.right); y2 = Math.max(y2, b.bottom); }));
    return n ? {x1, y1, x2, y2, vw: innerWidth} : null; }, sels);
  if (!r) throw new Error('nothing to crop: ' + sels.join(', '));
  const x = Math.max(0, r.x1 - pad), y = Math.max(0, r.y1 - pad);
  await shot(p, name, {x, y, width: Math.min(r.vw - x, r.x2 - r.x1 + 2 * pad), height: r.y2 + pad - y}); await tall(p, h0);
}
// Fixed and sticky layers (the d10, scroll-to-top, the stats header) hidden for the pictures only.
async function hideFloating(p) {
  await p.evaluate(() => document.querySelectorAll('body *').forEach(e => { if (e.closest('#stanceInfoOverlay') || e.closest('#appConfirmOverlay')) return;
    const cs = getComputedStyle(e); if (cs.position === 'fixed' || cs.position === 'sticky') e.style.visibility = 'hidden'; }));
}
const win = '#stanceInfoOverlay .roll-modal';
const closeWin = p => p.evaluate(() => { const T = window.__L5R_TEST__; if (typeof T.closeStanceInfo === 'function') T.closeStanceInfo(); else document.getElementById('stanceInfoOverlay').style.display = 'none'; });
async function ringRow(p, name, on) { await p.evaluate(({name, on, BLUE}) => document.querySelectorAll('#oe175Owned .oe175-own').forEach(r => { if (r.querySelector('.oe175-nm').firstChild.textContent.trim() !== name) return; r.style.outline = on ? `3px solid ${BLUE}` : ''; r.style.outlineOffset = on ? '2px' : ''; }), {name, on, BLUE}); }
const row = (p, name) => p.locator('#oe175Owned .oe175-own').filter({has: p.locator('.oe175-nm', {hasText: new RegExp('^' + name)})}).first();
// Each owned row's grey line as it breaks on screen (one string per line), its width, and the row's size.
const lines = p => p.evaluate(() => [...document.querySelectorAll('#oe175Owned .oe175-own, #ar177Armour .oe175-own')].map(r => {
  const sm = r.querySelector('.oe175-nm small'), R = r.getBoundingClientRect(); const rg = document.createRange(); const out = []; let cur = '', top = null;
  const walk = n => { if (n.nodeType === 3) { for (let i = 0; i < n.length; i++) { rg.setStart(n, i); rg.setEnd(n, i + 1); const b = rg.getBoundingClientRect(); if (!b.width && !b.height) continue;
      const y = Math.round(b.top); if (top !== null && y > top + 3) { out.push(cur); cur = ''; } if (top === null || y > top + 3) top = y; cur += n.data[i]; } } else n.childNodes.forEach(walk); };
  if (sm) walk(sm); out.push(cur);
  const btn = r.querySelector('button'); const bb = btn ? btn.getBoundingClientRect() : null;
  return {list: r.parentElement.closest('[id]').id, name: r.querySelector('.oe175-nm').firstChild.textContent.trim(), w: Math.round(R.width), h: Math.round(R.height),
    textW: sm ? Math.round(sm.getBoundingClientRect().width) : 0, lines: out.map(s => s.replace(/\u00a0/g, ' ').trim()),
    buttonsBeside: bb ? bb.top < R.top + 30 : null, buttons: [...r.querySelectorAll('button')].filter(b => b.getClientRects().length).map(b => b.textContent.trim())};
}));
const listsH = p => p.evaluate(() => ['oe175Owned', 'ar177Armour'].reduce((o, id) => { const e = document.getElementById(id); o[id] = e ? Math.round(e.getBoundingClientRect().height) : 0; return o; }, {}));

async function kakita(b, phone, sheet) {
  const {c, p} = await L.open(b, phone, sheet); p.on('pageerror', e => R.errors.push(String(e))); p.on('dialog', d => R.dialogs.push(d.message()));
  await F.closeList(p); await F.apply(p, 'Crane', 'Kakita', 'Kakita Bushi');
  await p.evaluate(() => { const e = document.getElementById('f_name'); e.value = 'Kakita Aiko'; e.dispatchEvent(new Event('input', {bubbles: true})); window.__L5R_TEST__.recalcAll(); });
  await mode(p, 'play'); await tab(p, 'Equipment'); await hideFloating(p);
  return {c, p};
}
async function addYumi(p) {
  await p.evaluate(() => document.getElementById('oe175Owned').scrollIntoView({block: 'center'}));
  await p.locator('#oe175Owned .oe175-add').first().click(); await wait(400);
  await p.fill('.aw1811-search', 'yumi'); await wait(200);
  await p.locator('#stanceInfoBody .aw1811-choice', {hasText: 'Yumi'}).first().click(); await wait(400);
}
// Card 2's After: each fact in its own box that moves to the next line whole; inside a fact, the only place it may
// break is before a bracket (the Yumi's arrow), and only when the fact alone is wider than its column. Each "·" stays
// with the fact before it, so no line starts with one.
async function wholeFacts(p, which) {
  await p.evaluate(which => document.querySelectorAll(which).forEach(sm => {
    const parts = sm.textContent.split(' · ').map(s => s.trim()).filter(Boolean); sm.textContent = '';
    parts.forEach((t, i) => { const s = document.createElement('span'); s.style.display = 'inline-block'; s.style.maxWidth = '100%';
      s.textContent = t.replace(/ /g, '\u00a0').replace(/\u00a0\(/g, ' (') + (i < parts.length - 1 ? '\u00a0·' : ''); sm.appendChild(s);
      if (i < parts.length - 1) sm.appendChild(document.createTextNode(' ')); });
  }), which);
  await settle(p);
}

(async () => {
  const b = await chromium.launch();
  try {
    // ---- Card 1 (18.12): "Give it a name." ----
    {
      const {c, p} = await kakita(b, true, L.BUILD);
      await p.evaluate(() => document.getElementById('oe175Owned').scrollIntoView({block: 'center'}));
      await p.locator('#oe175Owned .oe175-add').first().click(); await wait(400);
      await p.locator('#stanceInfoBody .ow1812-other').first().click(); await wait(300);
      await p.locator('#stanceInfoBody .ar177-save').first().click(); await wait(300);
      const need = () => p.evaluate(() => { const e = document.querySelector('.ow1812-need'), s = getComputedStyle(e), r = e.getBoundingClientRect(), box = document.querySelector('#stanceInfoOverlay .roll-modal').getBoundingClientRect();
        return {text: e.textContent, shown: !e.hidden && r.height > 0, fontSize: s.fontSize, color: s.color, weight: s.fontWeight, align: s.textAlign, left: Math.round(r.left - box.left), width: Math.round(r.width), focused: document.activeElement && document.activeElement.className}; });
      M.needNow = await need();
      await ring(p, '.ow1812-need', true); await crop(p, 'n1-need', [win], {pad: 6}); await ring(p, '.ow1812-need', false);
      await p.addStyleTag({content: `html body .ow1812-need{text-align:center!important;font-size:15px!important;font-weight:600!important;color:${MAROON}!important;margin:6px 0 10px!important}`});
      await settle(p); M.needAfter = await need();
      await crop(p, 'a1-need', [win], {pad: 6});
      await p.addStyleTag({content: `html body .ow1812-name{border-color:${MAROON}!important;box-shadow:0 0 0 1px ${MAROON}!important}`});
      await settle(p); await crop(p, 'a1-need-outline', [win], {pad: 6});
      await c.close();
    }
    // ---- Card 2 (18.13): each fact kept whole in a narrow column; and Armour you own's line ----
    {
      const {c, p} = await kakita(b, true, STAGE10);
      await addYumi(p);
      M.s10Now = await lines(p);
      await ringRow(p, 'Yumi', true); await crop(p, 'n2-s10', ['#oe175Owned .oe175-own'], {pad: 6}); await ringRow(p, 'Yumi', false);
      await wholeFacts(p, '#oe175Owned .oe175-own .oe175-nm small');
      M.s10After = await lines(p);
      await crop(p, 'a2-s10', ['#oe175Owned .oe175-own'], {pad: 6});
      await c.close();
    }
    {
      const {c, p} = await kakita(b, true, L.BUILD);
      await addYumi(p);
      M.fullPhoneNow = await lines(p);
      await crop(p, 'b2-full', ['#oe175Owned .oe175-own'], {pad: 6});
      await ring(p, '#ar177Armour .oe175-own', true); await crop(p, 'n2-armour', ['#ar177Armour .oe175-own'], {pad: 6}); await ring(p, '#ar177Armour .oe175-own', false);
      await wholeFacts(p, '#ar177Armour .oe175-own .oe175-nm small');
      M.armourAfter = await lines(p);
      await crop(p, 'a2-armour', ['#ar177Armour .oe175-own'], {pad: 6});
      await c.close();
    }
    // ---- Card 3 (18.14): the Edit window's Notes ----
    {
      const {c, p} = await kakita(b, true, L.BUILD);
      await p.evaluate(() => document.getElementById('oe175Owned').scrollIntoView({block: 'center'}));
      await row(p, 'Katana').locator('button', {hasText: 'Edit'}).first().click(); await wait(400);
      const notes = () => p.evaluate(() => { const e = document.querySelector('.ew1814-notes'), r = e.getBoundingClientRect(), box = document.querySelector('#stanceInfoOverlay .roll-modal').getBoundingClientRect();
        return {tag: e.tagName, value: e.value, w: Math.round(r.width), h: Math.round(r.height), scrollW: e.scrollWidth, clientW: e.clientWidth, cutOff: e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1, windowH: Math.round(box.height)}; });
      M.notesNow = await notes();
      await ring(p, '.ew1814-notes', true); await crop(p, 'n3-notes', [win], {pad: 6}); await ring(p, '.ew1814-notes', false);
      await p.evaluate(() => { const i = document.querySelector('.ew1814-notes'), t = document.createElement('textarea'), s = getComputedStyle(i);
        ['fontFamily', 'fontSize', 'lineHeight', 'color', 'background', 'border', 'borderRadius', 'padding', 'boxSizing', 'width'].forEach(k => { t.style[k] = s[k]; });
        t.className = i.className; t.value = i.value; t.rows = 1; t.style.resize = 'none'; t.style.overflow = 'hidden'; t.style.display = 'block'; t.style.lineHeight = '1.35';
        i.replaceWith(t); t.style.height = 'auto'; t.style.height = t.scrollHeight + 2 + 'px'; });
      await settle(p); M.notesAfter = await notes();
      await crop(p, 'a3-notes', [win], {pad: 6});
      await c.close();
    }
    // ---- Card 4 (new 18.16): Edit, Equip and Remove beside the name on wide screens, weapons and armour ----
    const BESIDE = '@media (min-width:768px){html body.ar177-on .ar177-own{flex-wrap:nowrap}html body.ar177-on .ar177-own .oe175-nm{flex:1 1 auto}' +
      'html body.ar177-on .ar177-btns{width:auto;flex:none;flex-wrap:nowrap;margin-top:0}' +
      // one width for the three buttons, so Edit, Equip and Remove form columns down the list (Unequip is the widest)
      'html body.ar177-on .ar177-btns .oe175-btn{min-width:88px}}';
    for (const [size, phone, vp] of [['laptop', false, null], ['ipad', false, {width: 768, height: 1024}], ['phone', true, null]]) {
      const {c, p} = await kakita(b, phone, L.BUILD);
      if (vp) { await p.setViewportSize(vp); await settle(p); }
      await addYumi(p);
      await row(p, 'Katana').locator('button', {hasText: 'Equip'}).first().click(); await wait(400);
      M['rows_' + size + '_now'] = await lines(p); M['lists_' + size + '_now'] = await listsH(p);
      if (size !== 'ipad') await crop(p, 'n4-' + size, ['#oe175Owned', '#ar177Armour'], {pad: 8});
      // With card 2's facts kept whole as well (both lists), so a wrapped line breaks between facts on an iPad.
      await p.addStyleTag({content: BESIDE}); await wholeFacts(p, '#oe175Owned .oe175-own .oe175-nm small, #ar177Armour .oe175-own .oe175-nm small');
      M['rows_' + size + '_after'] = await lines(p); M['lists_' + size + '_after'] = await listsH(p);
      if (size !== 'phone') await crop(p, 'a4-' + size, ['#oe175Owned', '#ar177Armour'], {pad: 8});
      await c.close();
    }
  } catch (e) { R.errors.push('CAPTURE ' + (e && e.stack || e)); console.error(e); }
  finally { await b.close(); }
  fs.writeFileSync(path.join(__dirname, 'cards-18b-r1.json'), JSON.stringify(R, null, 1) + '\n');
  console.log(R.pictures.length + ' pictures; errors ' + R.errors.length + '; dialogs ' + R.dialogs.length);
})();
