'use strict';
// Phase 17 (Part H) release 17a revision board, round 1 (13 December 2026): pictures for the owner's device-round
// comments, one change per card. "Now" is the 17a build (eb33f007) as built; "After" has the change drawn in the test
// browser only. Read-only: the sheet is opened from its file and the two device-round test characters are imported
// through its own Import, as a player would. Phone 390 x 844 (the owner's iPhone), with 375 and 360 measured.
// Usage: sh run.sh cards-r1.cjs <out folder>
const C = require('./common.cjs'); const {fs, path, chromium, sha, bytes, settle, wait, tab, mode, open} = C;
const out = path.resolve(process.argv[2]); fs.mkdirSync(out, {recursive: true});
const R = {source_sha256: sha, bytes, captured_utc: new Date().toISOString(), measured: {}, pictures: [], errors: []};
const M = R.measured; const BLUE = '#1d4fd6';
const DEV = path.join(__dirname, '..', 'device');
const MIRU = path.join(DEV, 'P17 Mirumoto Kenji.json'), KUNI = path.join(DEV, 'P17 Kuni Shugenja (dense).json');

async function shot(p, name, clip) { const f = path.join(out, name + '.png'); await p.screenshot(clip ? {path: f, clip} : {path: f}); R.pictures.push(name); }
async function tall(p, h) { await p.setViewportSize({width: p.viewportSize().width, height: h}); await wait(400); await settle(p); }
async function ring(p, sel, on) { await p.evaluate(({sel, on, BLUE}) => document.querySelectorAll(sel).forEach(e => { e.style.outline = on ? `3px solid ${BLUE}` : ''; e.style.outlineOffset = on ? '2px' : ''; }), {sel, on, BLUE}); }
// A crop around one or more elements (their union), in a tall window so it all fits. `wide` crops the full width.
async function crop(p, name, sels, opt) {
  opt = opt || {}; const pad = opt.pad == null ? 8 : opt.pad; await tall(p, opt.h || 2400);
  await p.evaluate(s => { const e = document.querySelector(s); if (e) e.scrollIntoView({block: 'start'}); }, sels[0]); await settle(p);
  const r = await p.evaluate(sels => { let x1 = 1e9, y1 = 1e9, x2 = -1e9, y2 = -1e9, n = 0;
    sels.forEach(s => document.querySelectorAll(s).forEach(e => { const b = e.getBoundingClientRect(); if (!b.width) return; n++;
      x1 = Math.min(x1, b.left); y1 = Math.min(y1, b.top); x2 = Math.max(x2, b.right); y2 = Math.max(y2, b.bottom); }));
    return n ? {x1, y1, x2, y2, vw: innerWidth} : null; }, sels);
  if (!r) throw new Error('nothing to crop: ' + sels.join(', '));
  const x = opt.wide ? 0 : Math.max(0, r.x1 - pad), y = Math.max(0, r.y1 - pad - (opt.above || 0));
  const w = opt.wide ? r.vw : Math.min(r.vw - x, r.x2 - r.x1 + 2 * pad);
  await shot(p, name, {x, y, width: w, height: Math.min(r.y2 + pad - y, 2400 - y, opt.maxH || 1e9)}); await tall(p, 844);
}
async function load(b, file, opts) {
  opts = opts || {}; const o = await open(b, opts.laptop ? false : true, null); const p = o.p; p.on('pageerror', e => R.errors.push(String(e)));
  if (file) { const name = JSON.parse(fs.readFileSync(file, 'utf8')).fields.f_name;
    await p.locator('#fileImport').setInputFiles(file); await p.waitForFunction(n => document.getElementById('f_name').value === n, name); await wait(500); }
  await p.evaluate(() => { const t = document.querySelector('#carTopbar .toolbar'); if (t) t.style.display = 'none'; });
  await mode(p, opts.manage ? 'manage' : 'play'); return o;
}
async function overlayShot(p, name, maxH) {
  const sel = await p.evaluate(() => { let e = document.getElementById('stanceInfoBody'); while (e && e.parentElement && e.parentElement.id !== 'stanceInfoOverlay') e = e.parentElement; e.id = e.id || 's17box'; return '#' + e.id; });
  await crop(p, name, [sel], {pad: 0, maxH}); }
async function closeOverlays(p) { await p.evaluate(() => { ['stanceInfoOverlay', 'rollPreviewOverlay', 'untrainedSkillsModalOverlay', 'rollModalOverlay'].forEach(id => { const o = document.getElementById(id); if (o) o.style.display = 'none'; }); }); }
const actRow = (p, re) => p.evaluate(re => { const r = [...document.querySelectorAll('#ac171Actions .ac171-row')].find(x => new RegExp(re).test(x.textContent)); if (!r) return null; r.id = r.id || ('s17row' + Math.random().toString(36).slice(2, 7)); return '#' + r.id; }, re);
const visible = (p, id) => p.evaluate(id => { const o = document.getElementById(id); return !!o && getComputedStyle(o).display !== 'none'; }, id);
// Answer the dual-wielding "Attack with" question with the main hand, as a player would.
async function mainHand(p) { await wait(400); await p.evaluate(() => { const b = [...document.querySelectorAll('button')].find(x => x.offsetParent && /main hand/i.test(x.innerText) && !/off hand/i.test(x.innerText)); if (b) b.click(); }); await wait(500); }

// ---- Card 1: the Actions card's top line fits one row on a phone ----
const TOPLINE_CSS = `@media (max-width: 480px){
html body.ac171-on .ac171-turn{column-gap:clamp(4px,1.6vw,10px)}
html body.ac171-on .ac171-turn #btnNextRound,html body.ac171-on .ac171-turn #btnResetRounds{padding:2px clamp(4px,1.5vw,10px);font-size:clamp(10px,2.75vw,12.48px);letter-spacing:.04em;white-space:nowrap}
}`;
async function topRow(p) { return p.evaluate(() => { const ids = ['.ac171-turn .ac171-fight', '#combatRoundLabel', '#btnNextRound', '#btnResetRounds'];
  const b = ids.map(s => document.querySelector(s).getBoundingClientRect()); const mid = b.map(r => r.top + r.height / 2);
  return {vw: innerWidth, oneRow: Math.max(...mid) - Math.min(...mid) < 6, widths: b.map(r => Math.round(r.width)), nextFont: getComputedStyle(document.querySelector('#btnNextRound')).fontSize,
    nextH: Math.round(b[2].height), right: Math.round(Math.max(...b.map(r => r.right))), lineRight: Math.round(document.querySelector('.ac171-turn').getBoundingClientRect().right)}; }); }
async function card1(b) {
  for (const w of [390, 375, 360]) {
    const {c, p} = await load(b, MIRU); await p.setViewportSize({width: w, height: 844}); await settle(p); await tab(p, 'Combat');
    M['top' + w + 'now'] = await topRow(p);
    if (w !== 360) { await ring(p, '.ac171-turn', true); await crop(p, 'c1-now-' + w, ['.ac171-turn', '.ac171-this'], {above: 44}); await ring(p, '.ac171-turn', false); }
    await p.addStyleTag({content: TOPLINE_CSS}); await settle(p);
    M['top' + w + 'after'] = await topRow(p);
    await p.evaluate(() => { document.getElementById('combatRoundLabel').dataset.was = document.getElementById('combatRoundLabel').textContent; document.getElementById('combatRoundLabel').textContent = 'Round 10'; });
    M['top' + w + 'round10'] = await topRow(p);
    await p.evaluate(() => { const l = document.getElementById('combatRoundLabel'); l.textContent = l.dataset.was; });
    if (w !== 360) { await ring(p, '.ac171-turn', true); await crop(p, 'c1-after-' + w, ['.ac171-turn', '.ac171-this'], {above: 44}); }
    await c.close();
  }
}

// ---- Card 2: Roll Meditation opens the roll window (a character without Meditation) ----
async function card2(b) {
  const {c, p} = await load(b, KUNI); await tab(p, 'Combat');
  await p.evaluate(() => document.getElementById('combatActiveToggle').click()); await wait(400);
  const kiho = await actRow(p, 'Soul of the Four Winds'); M.kihoRow = !!kiho;
  await p.click(kiho + ' button'); await wait(500);
  M.kihoWindow = await p.evaluate(() => document.getElementById('stanceInfoBody').innerText.replace(/\s+/g, ' ').slice(0, 300));
  await p.evaluate(BLUE => { const x = [...document.querySelectorAll('#stanceInfoBody button')].find(e => /roll meditation/i.test(e.textContent)); x.id = 's17med'; x.style.outline = `3px solid ${BLUE}`; x.style.outlineOffset = '2px'; }, BLUE);
  await overlayShot(p, 'c2-kiho-window');
  await p.evaluate(() => { const x = document.getElementById('s17med'); x.style.outline = ''; x.click(); }); await wait(900); await settle(p);
  M.medNowTab = await p.evaluate(() => (window.__L5R_CAROUSEL__.current && window.__L5R_CAROUSEL__.current()) || [...document.querySelectorAll('.car-tab.active,[aria-selected=true]')].map(e => e.textContent.trim()).join('|'));
  await shot(p, 'c2-now-skills', {x: 0, y: 0, width: 390, height: 700});
  // After: back on Combat, the sheet's own Untrained Skills list rolls Meditation (Void) unskilled.
  await tab(p, 'Combat'); await closeOverlays(p);
  await p.evaluate(() => document.getElementById('btnUntrainedSkills').click()); await wait(300);
  const chip = await p.evaluate(() => { const x = document.querySelector('#untrainedSkillsBody .untrained-chip[data-skill-name="Meditation"]'); return x ? x.dataset.traitName : null; }); M.medTrait = chip;
  p.evaluate(() => document.querySelector('#untrainedSkillsBody .untrained-chip[data-skill-name="Meditation"]').click()).catch(() => {});
  await p.waitForFunction(() => { const o = document.getElementById('rollPreviewOverlay'); return o && getComputedStyle(o).display !== 'none'; }, null, {timeout: 8000});
  await p.evaluate(() => { const u = document.getElementById('untrainedSkillsModalOverlay'); if (u) u.style.display = 'none'; }); await wait(300);
  M.medPreview = await p.evaluate(() => document.getElementById('rollPreviewBody').innerText.replace(/\s+/g, ' ').slice(0, 300));
  const box = await p.evaluate(() => { const b = document.getElementById('rollPreviewBody'); let e = b; while (e.parentElement && e.parentElement.id !== 'rollPreviewOverlay') e = e.parentElement; e.id = e.id || 's17pv'; return '#' + e.id; });
  await crop(p, 'c2-after-roll', [box], {pad: 0});
  await p.evaluate(() => document.getElementById('rollPreviewCancel').click()).catch(() => {}); await wait(300);
  await c.close();
}

// ---- Card 3: a new weapon is owned only ----
async function card3(b) {
  const {c, p} = await load(b, MIRU); await tab(p, 'Equipment');
  await p.evaluate(() => { const T = window.__L5R_TEST__; const k = T.OE175.rows().find(tr => T.OE175.name(tr) === 'Katana'); T.OE175.unequip(k); }); await wait(500);
  M.addOptions = await p.evaluate(() => [...document.getElementById('weaponQuickAdd').options].map(o => o.value).filter(v => /tant/i.test(v)));
  await p.evaluate(v => { const s = document.getElementById('weaponQuickAdd'); s.value = v; s.dispatchEvent(new Event('change', {bubbles: true})); }, M.addOptions[0] || 'Tanto'); await wait(800);
  M.newNow = await p.evaluate(() => { const T = window.__L5R_TEST__; const r = T.OE175.rows().find(tr => /tant/i.test(T.OE175.name(tr))); return r ? {name: T.OE175.name(r), on: T.OE175.isEquipped(r), hand: T.OE175.handLabel(r)} : null; });
  await ring(p, '#oe175Owned .oe175-own:last-child', true);
  await crop(p, 'c3-now', ['#oe175Equipped', '#oe175Owned']);
  await p.evaluate(() => { const T = window.__L5R_TEST__; const r = T.OE175.rows().find(tr => /tant/i.test(T.OE175.name(tr))); T.OE175.unequip(r); }); await wait(500);
  M.newAfter = await p.evaluate(() => { const T = window.__L5R_TEST__; const r = T.OE175.rows().find(tr => /tant/i.test(T.OE175.name(tr))); return {on: T.OE175.isEquipped(r)}; });
  await ring(p, '#oe175Owned .oe175-own:last-child', true);
  await crop(p, 'c3-after', ['#oe175Equipped', '#oe175Owned']);
  await c.close();
}

// ---- Cards 4 and 5: Hands and Skills open a window on Combat ----
async function card45(b) {
  const {c, p} = await load(b, MIRU); await tab(p, 'Combat');
  const draw = await actRow(p, 'Draw or put away a weapon'), skill = await actRow(p, 'Use a Skill');
  await ring(p, draw + ' button', true); await crop(p, 'c4-now-row', [draw]); await ring(p, draw + ' button', false);
  await ring(p, skill + ' button', true); await crop(p, 'c5-now-row', [skill]); await ring(p, skill + ' button', false);
  await p.click(draw + ' button'); await wait(900); await settle(p);
  await shot(p, 'c4-now-goes', {x: 0, y: 0, width: 390, height: 700});
  await tab(p, 'Combat'); await p.click(skill + ' button'); await wait(900); await settle(p);
  await shot(p, 'c5-now-goes', {x: 0, y: 0, width: 390, height: 700});
  await tab(p, 'Combat'); await settle(p);
  // The Hands window: the sheet's own info window, holding copies of the Equipment page's own lines.
  M.hands = await p.evaluate(() => { const T = window.__L5R_TEST__;
    T.populateInfoOverlay('Hands', 'Draw or put away a weapon', '');
    const body = document.getElementById('stanceInfoBody'); body.textContent = '';
    const el = (t, cls, txt) => { const e = document.createElement(t); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
    const head = t => { const h = el('div', 'oe175-head', t); h.style.marginTop = '10px'; return h; };
    body.appendChild(el('p', 'oe175-note', 'Medium or large: a Simple action. Small: a Free action.'));
    body.appendChild(head('In your hands'));
    const eq = document.getElementById('oe175Equipped');
    [...eq.querySelectorAll('.oe175-slot')].filter(e => e.dataset.slot !== 'worn').forEach(line => {
      const k = line.cloneNode(true); k.querySelectorAll('button').forEach(x => { x.textContent = 'Put away'; }); body.appendChild(k); });
    body.appendChild(head('Also yours'));
    const full = T.OE175.rows().filter(tr => T.OE175.isEquipped(tr)).length >= 2;
    T.OE175.rows().forEach((tr, i) => { if (T.OE175.isEquipped(tr)) return; const r = T.OE175.ownedRow(tr, i); const btn = r.querySelector('button'); btn.textContent = 'Draw';
      if (full) { btn.disabled = true; btn.style.opacity = '.45'; const nm = r.querySelector('.oe175-nm'); const s = el('small', '', 'Both hands are full: put one away first'); s.style.color = '#8f2e24'; nm.appendChild(s); }
      body.appendChild(r); });
    return {full, lines: body.innerText.replace(/\s+/g, ' ').slice(0, 300)}; });
  await settle(p); await overlayShot(p, 'c4-after-window'); await closeOverlays(p);
  // The Skills window: your Skills with their dice, then the sheet's own Untrained Skills list.
  await p.evaluate(() => document.getElementById('btnUntrainedSkills').click()); await wait(300);
  M.skills = await p.evaluate(() => { const T = window.__L5R_TEST__;
    const untrained = document.getElementById('untrainedSkillsBody').cloneNode(true); untrained.removeAttribute('id');
    document.getElementById('untrainedSkillsModalOverlay').style.display = 'none';
    T.populateInfoOverlay('Use a Skill', 'Pick a Skill: its roll window opens', '');
    const body = document.getElementById('stanceInfoBody'); body.textContent = '';
    const el = (t, cls, txt) => { const e = document.createElement(t); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
    const head = t => { const h = el('div', 'ac171-grp', t); return h; };
    body.appendChild(head('Your Skills'));
    const rows = [...document.querySelectorAll('#skillsBody tr')].map(tr => ({n: (tr.querySelector('.sk-name') || {}).value || '', r: +((tr.querySelector('.sk-rank') || {}).value || 0), t: (tr.querySelector('.sk-trait') || {}).value || ''})).filter(s => s.n && s.r > 0);
    rows.forEach(s => { const tv = T.getTraitValueByName(s.t) || 0; const row = el('div', 'ac171-row');
      const nm = el('div', 'ac171-nm', s.n); nm.appendChild(el('small', '', s.t + ' · Rank ' + s.r)); row.appendChild(nm);
      const btn = el('button', 'ac171-d'); btn.type = 'button'; btn.appendChild(el('span', '', 'Roll')); btn.appendChild(el('b', '', (s.r + tv) + 'k' + tv)); row.appendChild(btn); body.appendChild(row); });
    const u = head('Untrained'); u.style.marginTop = '16px'; body.appendChild(u);
    const note = el('p', 'oe175-note', 'Rolled on the Trait alone: 10s are not rolled again, and no Raises.'); body.appendChild(note);
    untrained.querySelectorAll('.untrained-group').forEach(g => { g.style.margin = '10px 0 0'; g.style.padding = '0'; g.style.minHeight = '0'; });
    untrained.querySelectorAll('.untrained-group-title').forEach(t => { t.style.margin = '0 0 6px'; });
    body.appendChild(untrained);
    return {trained: rows.map(s => s.n), untrainedGroups: untrained.querySelectorAll('.untrained-group').length}; });
  await settle(p); await overlayShot(p, 'c5-after-window', 900);
  await c.close();
}

// ---- Cards 6 and 7: Remove on the armour and weapon rows ----
async function card67(b) {
  const {c, p} = await load(b, MIRU); await tab(p, 'Equipment');
  await p.evaluate(() => { const T = window.__L5R_TEST__; T.AR177.put(-1, {name: 'Lacquered Plate', type: 'Heavy'}); }); await wait(400);
  const hts = sel => p.evaluate(sel => [...document.querySelectorAll(sel)].map(r => Math.round(r.getBoundingClientRect().height)), sel);
  M.armourNowH = await hts('#ar177Armour .ar177-own'); M.weaponNowH = await hts('#oe175Owned .oe175-own');
  await crop(p, 'c6-now', ['#ar177Armour']); await crop(p, 'c7-now', ['#oe175Owned']);
  await p.evaluate(BLUE => { const T = window.__L5R_TEST__;
    const add = (sel) => document.querySelectorAll(sel).forEach(r => { const nm = (r.querySelector('.oe175-nm') || {}).firstChild; const b = T.OE175.button('Remove', function(){}, 'Remove ' + (nm ? nm.textContent : '')); b.classList.add('s17-remove'); b.style.outline = `3px solid ${BLUE}`; b.style.outlineOffset = '2px'; r.appendChild(b); });
    add('#ar177Armour .ar177-own'); add('#oe175Owned .oe175-own');
    document.querySelectorAll('#ar177Armour .ar177-own').forEach(r => { r.style.display = 'flex'; r.style.flexWrap = 'wrap'; const nm = r.querySelector('.oe175-nm'); nm.style.flex = '1 1 100%';
      const bar = document.createElement('div'); bar.style.cssText = 'display:flex;gap:8px;justify-content:flex-end;width:100%;margin-top:6px';
      [...r.children].filter(x => x.tagName === 'BUTTON').forEach(x => bar.appendChild(x)); r.appendChild(bar); }); }, BLUE); await settle(p);
  M.armourAfterH = await hts('#ar177Armour .ar177-own'); M.weaponAfterH = await hts('#oe175Owned .oe175-own');
  M.removeFits = await p.evaluate(() => [...document.querySelectorAll('.s17-remove')].every(x => { const r = x.getBoundingClientRect(), row = x.parentElement.getBoundingClientRect(); return r.right <= row.right + 1; }));
  await crop(p, 'c6-after', ['#ar177Armour']); await crop(p, 'c7-after', ['#oe175Owned']);
  await c.close();
}

// ---- Card 8: a picked Raise reads clearly ----
async function picked(p) { return p.evaluate(() => [...document.querySelectorAll('.ra178-s.ra178-son')].map(x => { const s = getComputedStyle(x); return {t: x.innerText.trim(), color: s.color, bg: s.backgroundColor}; })); }
async function card8(b) {
  const {c, p} = await load(b, MIRU); await tab(p, 'Combat');
  M.stanceLook = await p.evaluate(() => { const t = document.querySelector('.stance-tile.selected .stance-tile-btn'); if (!t) return null; const s = getComputedStyle(t), n = getComputedStyle(t.querySelector('.stance-name'));
    t.closest('.stance-tile').id = 's17stance'; return {border: s.borderTopColor, bg: s.backgroundColor, shadow: s.boxShadow, name: n.color}; });
  if (M.stanceLook) await crop(p, 'c8-stance', ['#s17stance']);
  const L = M.stanceLook; const PICKED_CSS = `html body.ra178-on #rollPreviewBody .ra178-s.ra178-son{border-color:${L.border};background:${L.bg};box-shadow:${L.shadow};color:${L.name};font-weight:700}`;
  const k = await actRow(p, '^\\s*Katana'); M.katanaRow = !!k;
  p.click(k + ' button').catch(() => {}); await mainHand(p);
  await p.waitForFunction(() => { const o = document.getElementById('rollPreviewOverlay'); return o && getComputedStyle(o).display !== 'none'; }, null, {timeout: 8000});
  await p.evaluate(() => { const pick = re => { const x = [...document.querySelectorAll('#rollPreviewBody .ra178-s')].find(e => re.test(e.innerText)); if (x) x.click(); return !!x; }; return [pick(/^\s*Limb/), pick(/^\s*\+1k0/)]; }); await wait(400);
  M.pickedNow = await picked(p);
  await crop(p, 'c8-now', ['#rollPreviewBody .ra178-raises'], {h: 1600});
  await p.addStyleTag({content: PICKED_CSS}); await settle(p);
  M.pickedAfter = await picked(p);
  await crop(p, 'c8-after', ['#rollPreviewBody .ra178-raises'], {h: 1600});
  // The stance tiles on the same page, for the record: the look the After copies.
  await closeOverlays(p); await c.close();
}

// ---- Card 9: Cancel in the roll window gives the arrow back ----
async function card9(b) {
  const {c, p} = await load(b, MIRU); await tab(p, 'Equipment');
  await p.locator('#oe175Owned .oe175-own').filter({hasText: 'Yumi'}).locator('button').click(); await wait(500);
  await tab(p, 'Combat');
  const text = async () => { const s = await actRow(p, 'Yumi'); return p.evaluate(s => document.querySelector(s).innerText.replace(/\s+/g, ' '), s); };
  M.arrowBefore = await text();
  p.click((await actRow(p, 'Yumi')) + ' button').catch(() => {}); await wait(800);
  for (let i = 0; i < 5; i++) {
    if (await visible(p, 'rollPreviewOverlay')) break;
    await p.evaluate(() => { const ovs = [...document.querySelectorAll('[id$="Overlay"]')].filter(o => getComputedStyle(o).display !== 'none'); const o = ovs[ovs.length - 1]; if (!o) return;
      const bt = [...o.querySelectorAll('button')].filter(x => x.offsetParent && !/cancel|close|×|✕/i.test(x.textContent) && !/in melee/i.test(x.textContent)); if (bt.length) bt[0].click(); }); await wait(800);
  }
  M.previewOpened = await visible(p, 'rollPreviewOverlay');
  await p.evaluate(() => document.getElementById('rollPreviewCancel').click()); await wait(600);
  M.arrowAfterCancel = await text(); M.quiverAfterCancel = await p.evaluate(() => window.__L5R_TEST__.getArrowQuantity('Willow Leaf'));
  const yumi = await actRow(p, 'Yumi'); await ring(p, yumi, true); await crop(p, 'c9-now', [yumi]); await ring(p, yumi, false);
  // After: the arrow put back (drawn by adding one to the quiver, which the row follows).
  await p.evaluate(() => { const T = window.__L5R_TEST__; T.addArrowToEquipment('Willow Leaf', 1); }); await wait(600); await settle(p);
  M.quiverAfter = await p.evaluate(() => window.__L5R_TEST__.getArrowQuantity('Willow Leaf'));
  const yumi2 = await actRow(p, 'Yumi'); M.arrowAfter = await p.evaluate(s => document.querySelector(s).innerText.replace(/\s+/g, ' '), yumi2);
  await ring(p, yumi2, true); await crop(p, 'c9-after', [yumi2]);
  await c.close();
}

// ---- Card 10: where the starting outfit lands today (a Kakita Bushi, Apply School on a new character) ----
async function card10(b, laptop) {
  const {c, p} = await load(b, null, {manage: true, laptop}); await tab(p, 'Clan & School').catch(async () => { await tab(p, 'Clan'); });
  M.kakita = await p.evaluate(async () => { const set = (id, v) => { const s = document.getElementById(id); s.value = v; s.dispatchEvent(new Event('change', {bubbles: true})); return s.value === v; };
    const okClan = set('cfs_clan', 'Crane'); await new Promise(r => setTimeout(r, 300)); const okSchool = set('cfs_school', 'Kakita Bushi');
    document.getElementById('cfs_applySchool').click(); await new Promise(r => setTimeout(r, 1500)); return {okClan, okSchool}; });
  await wait(800); await tab(p, 'Equipment');
  M.items = await p.evaluate(() => [...document.querySelectorAll('#equipBody tr')].map(tr => { const i = tr.querySelector('input'); return i ? i.value : tr.innerText.trim(); }));
  M.kakitaArmour = await p.evaluate(() => document.querySelector('#ar177Armour').innerText.replace(/\s+/g, ' ').slice(0, 120));
  M.kakitaWeapons = await p.evaluate(() => document.querySelector('#oe175Owned').innerText.replace(/\s+/g, ' ').slice(0, 120));
  const items = await p.evaluate(() => { const t = document.getElementById('equipBody'); let e = t; while (e && e.tagName !== 'DETAILS' && !(e.classList && e.classList.contains('card'))) e = e.parentElement; e = e || t.closest('table'); e.id = e.id || 's17items'; if (e.tagName === 'DETAILS') e.open = true; return '#' + e.id; });
  if (laptop) { await crop(p, 'c10-items-laptop', [items], {maxH: 760}); await c.close(); return; }
  await crop(p, 'c10-cards', ['#oe175Equipped', '#oe175Owned', '#ar177Armour']);
  await c.close();
}

(async () => {
  const b = await chromium.launch();
  for (const [n, f] of [['card1', card1], ['card2', card2], ['card3', card3], ['card45', card45], ['card67', card67], ['card8', card8], ['card9', card9], ['card10', card10], ['card10laptop', b => card10(b, true)]]) {
    try { await f(b); } catch (e) { R.errors.push(n + ': ' + String(e).slice(0, 300)); }
  }
  await b.close();
  fs.writeFileSync(path.join(out, 'cards-r1.json'), JSON.stringify(R, null, 1));
  console.log(JSON.stringify(R.measured, null, 0).slice(0, 5000)); console.log('errors', R.errors); console.log(R.pictures.join(' '));
})().catch(e => { console.error(e); process.exit(1); });
