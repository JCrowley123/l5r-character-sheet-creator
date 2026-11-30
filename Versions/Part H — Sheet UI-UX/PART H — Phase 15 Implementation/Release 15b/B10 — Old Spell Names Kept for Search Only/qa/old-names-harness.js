'use strict';
// Release 15b, unit B10 (PART H PHASE 15.2.12): old spell names kept for Search only (group 3 board, card "b10",
// approved as shown on 30 November 2026).
//   node old-names-harness.js <sheet.html>
// Every check id is pinned in expected-checks.json before the first run; a check that never ran is a FAIL.
// Oracles are independent of the unit: the board's words (each row and entry shows "Spell · Void · Mastery 4" and
// "Spell · Fire · Mastery 2" with no "Formerly …"; typing an old name still finds the Spell), the Search record itself
// (SEARCH14, which the unit does not touch) and the saved character. The unit's own state is read only to say whether
// it is there (the seam). Search is opened on a blank sheet.
const path = require('path'), {pathToFileURL} = require('url');
const {chromium} = require('playwright');
const pins = require('./expected-checks.json');
const sheet = path.resolve(process.argv[2]);
const seen = {};
const set = (id, ok, detail) => {
  seen[id] = ok === true && seen[id] !== false;
  if (ok !== true) console.log('  detail ' + id + ': ' + JSON.stringify(detail === undefined ? ok : detail).slice(0, 3000));
};
async function check(id, body) {
  try { const [ok, detail] = await body(); set(id, ok, detail); }
  catch (e) { set(id, false, 'exception: ' + String(e && e.message || e).slice(0, 500)); }
}
const DEVICES = {PHONE: {viewport: {width: 375, height: 812}, isMobile: true, hasTouch: true}, DESKTOP: {viewport: {width: 1440, height: 1000}}};
const settle = page => page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(r)))));
const wait = ms => new Promise(r => setTimeout(r, ms));
const FILL = {now: 'Fill with Emptiness', was: 'Fill the Emptiness', meta: 'Spell · Void · Mastery 4', catMeta: 'Void · Mastery 4'};
const ENTICING = {now: 'Enticing Dance of the Flame', was: 'Enticing the Dance of Flame', meta: 'Spell · Fire · Mastery 2'};

function install() {
  const H = {};
  const T = () => window.__L5R_TEST__;
  H.open = async (text, category) => { await T().SEARCHPAGE14.open({text, category: category || null}); };
  H.rows = () => Array.from(document.querySelectorAll('.s14-row')).filter(b => b.getClientRects().length).map(b => ({name: b.querySelector('.s14-name').textContent, meta: (b.querySelector('.s14-meta') || {}).textContent}));
  H.click = name => { const b = Array.from(document.querySelectorAll('.s14-row')).find(x => x.querySelector('.s14-name').textContent === name); if (!b) return false; b.click(); return true; };
  H.entryMeta = () => { const m = document.querySelector('.s14-detail .s14-detail-meta'); return m && m.getClientRects().length ? m.textContent : null; };
  H.back = () => { const b = document.querySelector('[data-s14="back"]'); if (b) b.click(); };
  H.record = text => { const S = T().SEARCH14, r = S.query({category: 'spells', text, limit: 1}).results[0]; return r ? {name: r.name, tags: r.tags, type: r.type} : null; };
  H.data = () => JSON.stringify(T().collectData()) + '|' + JSON.stringify(Object.entries(localStorage).filter(([k]) => !/^l5r.*(search|library)/i.test(k)).sort());
  window.FNH = H;
}
async function open(browser, opts) {
  const context = await browser.newContext(opts);
  await context.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, route => route.abort('blockedbyclient'));
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  page.on('dialog', d => d.accept().catch(() => {}));
  await page.goto(pathToFileURL(sheet).href, {waitUntil: 'domcontentloaded'});
  await page.waitForFunction(() => window.__L5R_TEST__ && window.__L5R_TEST__.CL11 && window.__L5R_TEST__.CL11.ready);
  await page.waitForFunction(() => !document.getElementById('l5rSplash'));
  await page.evaluate(install);
  return {context, page, errors};
}
const search = async (page, text, category) => { await page.evaluate(([t, c]) => window.FNH.open(t, c), [text, category]); await settle(page); await wait(150); };

(async () => {
  const browser = await chromium.launch();
  try {
    // ---------------- Phone ----------------
    let {context, page, errors} = await open(browser, DEVICES.PHONE);
    await check('FN-SEAM-PHONE', async () => {
      const s = await page.evaluate(() => ({seam: !!(window.__L5R_TEST__.FN15 && window.__L5R_TEST__.FN15.installed), on: document.body.classList.contains('fn15-on'),
        enabled: window.__L5R_TEST__.OLD_SPELL_NAMES_HIDDEN_ENABLED}));
      return [s.seam && s.on && s.enabled === true, s];
    });
    const before = await page.evaluate(() => window.FNH.data());
    await search(page, FILL.was);
    await check('FN-OLD-NAME-ROW-FILL-PHONE', async () => {
      const rows = await page.evaluate(() => window.FNH.rows());
      return [rows.length >= 1 && rows[0].name === FILL.now && rows[0].meta === FILL.meta, rows.slice(0, 3)];
    });
    await check('FN-ENTRY-PHONE', async () => {
      const clicked = await page.evaluate(n => window.FNH.click(n), FILL.now); await settle(page); await wait(200);
      const meta = await page.evaluate(() => window.FNH.entryMeta());
      await page.evaluate(() => window.FNH.back()); await settle(page);
      return [clicked && meta === FILL.meta, {clicked, meta}];
    });
    await search(page, ENTICING.was);
    await check('FN-OLD-NAME-ROW-ENTICING-PHONE', async () => {
      const rows = await page.evaluate(() => window.FNH.rows());
      return [rows.length >= 1 && rows[0].name === ENTICING.now && rows[0].meta === ENTICING.meta, rows.slice(0, 3)];
    });
    // A category's own list (the Spells page, drawn by the facets layer): the row shows its tags without "Formerly …".
    await search(page, 'Emptiness', 'spells');
    await check('FN-CATEGORY-ROW-PHONE', async () => {
      const rows = await page.evaluate(() => window.FNH.rows());
      const row = rows.find(r => r.name === FILL.now);
      return [!!row && row.meta === FILL.catMeta && rows.every(r => !/Formerly/.test(r.meta || '')), rows.slice(0, 4)];
    });
    await check('FN-ALIAS-KEPT-IN-RECORD-PHONE', async () => {
      const r = await page.evaluate(([a, b]) => [window.FNH.record(a), window.FNH.record(b)], [FILL.was, ENTICING.was]);
      return [!!r[0] && r[0].name === FILL.now && r[0].tags.includes('Formerly ' + FILL.was) && !!r[1] && r[1].name === ENTICING.now && r[1].tags.includes('Formerly ' + ENTICING.was), r];
    });
    // Another Spell's row: exactly its record's type and tags.
    await search(page, 'Touch the Emptiness');
    await check('FN-OTHER-SPELL-UNCHANGED-PHONE', async () => {
      const r = await page.evaluate(() => ({rows: window.FNH.rows(), rec: window.FNH.record('Touch the Emptiness')}));
      const row = r.rows.find(x => x.name === 'Touch the Emptiness');
      return [!!row && !!r.rec && row.meta === [r.rec.type].concat(r.rec.tags).filter(Boolean).join(' · '), r];
    });
    await check('FN-NOTHING-SAVED-PHONE', async () => { const after = await page.evaluate(() => window.FNH.data()); return [after === before, {same: after === before}]; });
    await check('FN-NO-ERRORS-PHONE', async () => [errors.length === 0, errors]);
    await context.close();
    // ---------------- Laptop ----------------
    ({context, page, errors} = await open(browser, DEVICES.DESKTOP));
    await search(page, FILL.was);
    await check('FN-OLD-NAME-ROW-DESKTOP', async () => {
      const rows = await page.evaluate(() => window.FNH.rows());
      return [rows.length >= 1 && rows[0].name === FILL.now && rows[0].meta === FILL.meta, rows.slice(0, 3)];
    });
    await check('FN-NO-ERRORS-DESKTOP', async () => [errors.length === 0, errors]);
    await context.close();
  } finally {
    await browser.close();
  }
  let passed = 0;
  for (const id of pins.checks) { const ok = seen[id] === true; if (ok) passed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + (id in seen ? '' : ' (never ran)')); }
  const extra = Object.keys(seen).filter(id => !pins.checks.includes(id));
  if (extra.length) console.log('UNPINNED ' + extra.join(', '));
  console.log(passed + '/' + pins.checks.length + ' checks passed');
  process.exit(passed === pins.checks.length && !extra.length ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });
