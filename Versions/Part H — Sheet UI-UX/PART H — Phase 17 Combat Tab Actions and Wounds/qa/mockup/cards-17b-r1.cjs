'use strict';
// Phase 17 (Part H) release 17b revision board, round 1 (14 December 2026): pictures for the owner's 17b device-round
// comments, one change per card. "Now" is the 17b build (7e069ceb) as checked; "After" has the change drawn in the test
// browser only. Read-only: the sheet is opened from its file and the device round's test characters are imported
// through its own Import, as a player would. Phone 390 x 844 (the owner's iPhone). Helpers copied from cards-r1.cjs.
// Usage: sh run.sh cards-17b-r1.cjs <out folder>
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
const state = p => p.evaluate(() => ({name: document.getElementById('f_name').value, active: document.getElementById('isCombatActive').value,
  toggle: document.getElementById('combatActiveToggle').checked, round: document.getElementById('combatRoundNumber').value,
  stance: document.getElementById('combatStance').value, ledger: document.getElementById('combatRoundLedger').value,
  banner: (e => e && !e.hidden ? e.innerText.replace(/\s+/g, ' ').trim() : null)(document.getElementById('fk1714Kept'))}));
const lines = (p, sel) => p.evaluate(sel => [...document.querySelectorAll(sel)].map(e => e.innerText.replace(/\s+/g, ' ').trim()), sel);
async function takeDamage(p, n, useVoid) {
  await p.evaluate(() => document.getElementById('wd1711OpenTake').click()); await wait(300); await p.fill('#wd1711Damage', String(n));
  if (useVoid) await p.evaluate(() => document.getElementById('wd1711Void').click());
  await wait(100); await p.evaluate(() => document.getElementById('wd1711Take').click()); await wait(400);
}
// The Wounds window with a third tab, Log, drawn from the sheet's own pieces: its own tab buttons and panes (WD1711.show
// switches any pane by its data-pane), and a copy of the wound log. withAdjust: the Adjust total link and the sheet's own
// −, slider, number box and + moved to the foot of the Log tab.
async function logTab(p, withAdjust) {
  await p.evaluate(() => document.getElementById('wd1711OpenTake').click()); await wait(300);
  return p.evaluate(withAdjust => {
    const T = window.__L5R_TEST__, win = document.querySelector('#stanceInfoBody .wd1711-win'), tabs = win.querySelector('.wd1711-tabs');
    const b = tabs.querySelector('.wd1711-tab').cloneNode(true); b.textContent = 'Log'; b.dataset.tab = 'log'; tabs.appendChild(b);
    const pane = document.createElement('div'); pane.className = 'wd1711-pane'; pane.dataset.pane = 'log';
    const log = document.getElementById('wl1712Log').cloneNode(true); log.id = 's17log';
    const head = log.querySelector('.wl1712-grp'); head.firstChild.textContent = 'Wound log'; const em = head.querySelector('em'); if (em) em.remove();
    log.style.marginTop = '0'; pane.appendChild(log);
    if (withAdjust) {
      const foot = document.createElement('div'); foot.className = 'wl1712-grp'; foot.style.marginTop = '14px'; foot.textContent = 'Correct the total';
      const e2 = document.createElement('em'); const link = document.getElementById('wl1712Adjust').cloneNode(true); link.id = 's17adjust'; link.textContent = 'Done';
      e2.appendChild(link); foot.appendChild(e2); pane.appendChild(foot);
      const ctl = document.querySelector('.wound-section .wound-controls'); pane.appendChild(ctl);
    }
    tabs.style.gridTemplateColumns = 'minmax(0,1.5fr) minmax(0,1fr) minmax(0,1fr)';
    win.appendChild(pane); T.WD1711.show(win, 'log');
    const tb = [...tabs.querySelectorAll('.wd1711-tab')].map(x => { const r = x.getBoundingClientRect(); return {t: x.textContent, w: Math.round(r.width), h: Math.round(r.height), top: Math.round(r.top), fits: x.scrollWidth <= x.clientWidth + 1}; });
    const box = win.getBoundingClientRect();
    return {tabs: tb, oneRow: new Set(tb.map(x => x.top)).size === 1, winW: Math.round(box.width), winH: Math.round(box.height),
      rows: [...pane.querySelectorAll('.wl1712-row')].map(r => r.innerText.replace(/\s+/g, ' ').trim()), undo: !!pane.querySelector('.wl1712-undo'),
      stepper: withAdjust ? !!pane.querySelector('#woundStepUp') : null, sideways: document.documentElement.scrollWidth > innerWidth};
  }, withAdjust);
}

// ---- Cards 1 and 2: the wound log, and Adjust total, move into the Wounds window ----
async function card12(b) {
  const {c, p} = await load(b, MIRU); await tab(p, 'Combat');
  await takeDamage(p, 20, false);
  await p.evaluate(() => document.getElementById('combatActiveToggle').click()); await wait(300);
  await takeDamage(p, 15, true);
  M.logNow = await lines(p, '#wl1712Log .wl1712-row');
  M.sectionNowH = await p.evaluate(() => Math.round(document.querySelector('.wound-section').getBoundingClientRect().height));
  await ring(p, '#wl1712Log', true); await crop(p, 'c1-now', ['.wound-section']); await ring(p, '#wl1712Log', false);
  // Card 1, after: the window has a Log tab; the Combat page keeps Take damage, Heal and the Adjust total link (card 2's question).
  M.logTab = await logTab(p, false); await overlayShot(p, 'c1-after-window'); await closeOverlays(p);
  await p.evaluate(() => { const L = document.getElementById('wl1712Log'); L.querySelector('.wl1712-rows').style.display = 'none'; L.querySelector('.wl1712-note').style.display = 'none';
    const h = L.querySelector('.wl1712-grp'); h.firstChild.textContent = ''; });
  M.sectionAfter1H = await p.evaluate(() => Math.round(document.querySelector('.wound-section').getBoundingClientRect().height));
  await crop(p, 'c1-after-combat', ['.wound-section']);
  await c.close();
  // Card 2: Adjust total, now open on the Combat page; after, at the foot of the Log tab.
  const o = await load(b, MIRU); const q = o.p; await tab(q, 'Combat');
  await takeDamage(q, 20, false);
  await q.evaluate(() => document.getElementById('wl1712Adjust').click()); await wait(300);
  await ring(q, '#wl1712Adjust', true); await ring(q, '.wound-section .wound-controls', true); await crop(q, 'c2-now', ['.wound-section']);
  await ring(q, '#wl1712Adjust', false); await ring(q, '.wound-section .wound-controls', false);
  M.adjTab = await logTab(q, true); await overlayShot(q, 'c2-after-window'); await closeOverlays(q);
  await q.evaluate(() => { document.getElementById('wl1712Log').style.display = 'none'; });
  M.sectionAfter2H = await q.evaluate(() => Math.round(document.querySelector('.wound-section').getBoundingClientRect().height));
  await crop(q, 'c2-after-combat', ['.wound-section']);
  await o.c.close();
}

// ---- Cards 3 and 4: the Rest window's spell slot and Void Points lines (the Kuni, as in the owner's screenshot) ----
const SLOT_AFTER = 'Air 0 of 2 left → 2 of 2 · the others are already full';
async function card34(b) {
  const {c, p} = await load(b, KUNI); await tab(p, 'Combat');
  await p.evaluate(() => { document.getElementById('spell_used_air').value = '2'; window.__L5R_TEST__.renderAllSpellSlots(); });
  M.voidSpent = await p.evaluate(() => { const e = document.getElementById('void_current'); const was = +e.value; e.value = String(was - 1); e.dispatchEvent(new Event('input', {bubbles: true}));
    if (typeof renderVoidPanel === 'function') renderVoidPanel(); return {was, now: +e.value}; });
  await wait(300);
  await p.evaluate(() => document.getElementById('rs1713Rest').click()); await wait(400);
  const read = () => p.evaluate(() => [...document.querySelectorAll('.rs1713-pane[data-pane="night"] .rs1713-line')].map(l => ({k: l.querySelector('.rs1713-k').innerText.trim(), v: l.querySelector('.rs1713-v').innerText.trim(),
    rows: Math.round(l.querySelector('.rs1713-v').getBoundingClientRect().height / parseFloat(getComputedStyle(l.querySelector('.rs1713-v')).lineHeight || 20))})));
  M.restNow = await read();
  const mark = (k, on) => p.evaluate(({k, on}) => { const l = [...document.querySelectorAll('.rs1713-pane[data-pane="night"] .rs1713-line')].find(x => x.querySelector('.rs1713-k').innerText.trim().toUpperCase() === k);
    l.style.outline = on ? '3px solid #1d4fd6' : ''; l.style.outlineOffset = on ? '2px' : ''; }, {k, on});
  await mark('SPELL SLOTS', true); await overlayShot(p, 'c3-now'); await mark('SPELL SLOTS', false);
  await mark('VOID POINTS', true); await overlayShot(p, 'c4-now'); await mark('VOID POINTS', false);
  const voidNow = M.restNow.find(x => /void/i.test(x.k)).v; const m = voidNow.match(/^(\d+) → (\d+) of (\d+)$/);
  M.voidAfterText = m ? `${m[1]} of ${m[3]} left → ${m[2]} of ${m[3]}` : null;
  await p.evaluate(t => { const l = [...document.querySelectorAll('.rs1713-pane[data-pane="night"] .rs1713-line')].find(x => /spell/i.test(x.querySelector('.rs1713-k').innerText)); l.querySelector('.rs1713-v').textContent = t; }, SLOT_AFTER);
  await mark('SPELL SLOTS', true); await overlayShot(p, 'c3-after'); await mark('SPELL SLOTS', false);
  M.restAfter3 = await read();
  await p.evaluate(t => { const l = [...document.querySelectorAll('.rs1713-pane[data-pane="night"] .rs1713-line')].find(x => /void/i.test(x.querySelector('.rs1713-k').innerText)); l.querySelector('.rs1713-v').textContent = t; }, M.voidAfterText);
  await mark('VOID POINTS', true); await overlayShot(p, 'c4-after'); await mark('VOID POINTS', false);
  M.restAfter4 = await read();
  await c.close();
}

// ---- Card 5: each character keeps its own fight (the owner's check 32) ----
async function card5(b) {
  const {c, p} = await load(b, KUNI);
  await p.evaluate(() => document.getElementById('btnSave').click()); await p.waitForFunction(() => !!document.getElementById('charSelect').value);
  const kuni = await p.evaluate(() => document.getElementById('charSelect').value);
  await p.evaluate(() => window.__L5R_TEST__.CL11.createNew()); await wait(800);
  // New character opens the creation wizard (Phase 11.2) over the sheet; close it, keeping the new saved entry.
  M.wizardClosed = await p.evaluate(() => { const W = window.__L5R_TEST__.CW112; if (W && W.isOpen()) W.close(); return !(W && W.isOpen()); }); await wait(300);
  await p.evaluate(d => window.__L5R_TEST__.applyData(d), JSON.parse(fs.readFileSync(MIRU, 'utf8'))); await wait(600);
  await p.evaluate(() => document.getElementById('btnSave').click()); await wait(800);
  const kenji = await p.evaluate(() => document.getElementById('charSelect').value);
  M.twoCharacters = kuni !== kenji;
  await mode(p, 'play'); await tab(p, 'Combat');
  await p.evaluate(() => document.getElementById('combatActiveToggle').click()); await wait(300);
  await p.evaluate(() => { document.getElementById('btnNextRound').click(); document.getElementById('btnNextRound').click(); }); await wait(300);
  await p.evaluate(() => document.querySelector('.stance-tile-btn[data-stance="defense"]').click()); await wait(300);
  await takeDamage(p, 20, true);
  M.kenjiFight = await state(p);
  await p.evaluate(() => window.__L5R_TEST__.CL11.flush()); await wait(300);
  await p.evaluate(id => window.__L5R_TEST__.CL11.openCharacter(id), kuni); await p.waitForFunction(() => /Kuni/.test(document.getElementById('f_name').value)); await wait(800);
  await mode(p, 'play'); await tab(p, 'Combat'); await p.evaluate(() => scrollTo(0, 0)); await settle(p);
  M.kuniNow = await state(p);
  await ring(p, '.ac171-turn', true); await shot(p, 'c5-now'); await ring(p, '.ac171-turn', false);
  // After, drawn: the Kuni's own (no) fight: out of a fight, Round 1, Attack, nothing spent this Round.
  await p.evaluate(() => { if (document.getElementById('combatActiveToggle').checked) document.getElementById('combatActiveToggle').click(); }); await wait(200);
  await p.evaluate(() => document.getElementById('btnResetRounds').click()); await wait(400);
  await p.evaluate(() => { const a = document.querySelector('.stance-tile-btn[data-stance="attack"]'); if (a) a.click(); }); await wait(300);
  await p.evaluate(() => scrollTo(0, 0)); await settle(p);
  M.kuniAfter = await state(p);
  M.kuniAfterShown = await p.evaluate(() => ({label: document.getElementById('combatRoundLabel').textContent.trim(),
    line: (document.querySelector('.ac171-this') || {innerText: ''}).innerText.replace(/\s+/g, ' ').trim(),
    strip: (document.querySelector('.sh161-fight, .sh161-strip') || {innerText: ''}).innerText.replace(/\s+/g, ' ').trim()}));
  await ring(p, '.ac171-turn', true); await shot(p, 'c5-after'); await ring(p, '.ac171-turn', false);
  // Kenji's own fight stays kept with Kenji (now and after).
  await p.evaluate(() => window.__L5R_TEST__.CL11.flush()); await wait(300);
  await p.evaluate(id => window.__L5R_TEST__.CL11.openCharacter(id), kenji); await p.waitForFunction(() => /Kenji/.test(document.getElementById('f_name').value)); await wait(800);
  await mode(p, 'play'); await tab(p, 'Combat'); await p.evaluate(() => scrollTo(0, 0)); await settle(p);
  M.kenjiBack = await state(p);
  await shot(p, 'c5-kenji');
  await c.close();
}

(async () => {
  const b = await chromium.launch();
  for (const [n, f] of [['card12', card12], ['card34', card34], ['card5', card5]]) {
    try { await f(b); } catch (e) { R.errors.push(n + ': ' + String(e).slice(0, 300)); }
  }
  await b.close();
  fs.writeFileSync(path.join(out, 'cards-17b-r1.json'), JSON.stringify(R, null, 1));
  console.log(JSON.stringify(R.measured, null, 0).slice(0, 6000)); console.log('errors', R.errors); console.log(R.pictures.join(' '));
})().catch(e => { console.error(e); process.exit(1); });
