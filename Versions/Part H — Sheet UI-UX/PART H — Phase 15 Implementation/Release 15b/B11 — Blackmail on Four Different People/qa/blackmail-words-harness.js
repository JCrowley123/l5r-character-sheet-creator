'use strict';
// Release 15b, unit B11 (PART H PHASE 15.2.13): the Scorpion Instigator's Blackmail on four different people in Search
// (group 3 board, card "b11", approved as shown on 30 November 2026).
//   node blackmail-words-harness.js <sheet.html>
// Every check id is pinned in expected-checks.json before the first run; a check that never ran is a FAIL.
// Oracles are independent of the unit: the board's words ("Blackmail on 4 different people (Advantage)" in the
// entry's Requirements, its citation "Core Rulebook pp.249-250"), the School picker's own check (the board's reading
// of 30 November: "Blackmail on 4 different people (0 recorded)" on a blank character) and the saved character. The
// unit's own state is read only to say whether it is there (the seam). Search is opened on a blank sheet.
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
const NAME = 'Scorpion Instigator';
const WORDS = 'Blackmail on 4 different people (Advantage)';
const OLD = 'Blackmail (Advantage)';
const CITATION = 'Core Rulebook pp.249-250';
const GATE = 'Blackmail on 4 different people (0 recorded)';

function install() {
  const H = {};
  const T = () => window.__L5R_TEST__;
  H.open = async (text, category) => { await T().SEARCHPAGE14.open({text, category: category || null}); };
  H.rows = () => Array.from(document.querySelectorAll('.s14-row')).filter(b => b.getClientRects().length).map(b => b.querySelector('.s14-name').textContent);
  H.click = name => { const b = Array.from(document.querySelectorAll('.s14-row')).find(x => x.querySelector('.s14-name').textContent === name); if (!b) return false; b.click(); return true; };
  H.entry = () => {
    const d = document.querySelector('.s14-detail');
    if (!d || !d.getClientRects().length) return null;
    const f = {};
    d.querySelectorAll('.s14-fields dt').forEach(dt => { const dd = dt.nextElementSibling; f[dt.textContent] = dd ? dd.textContent : null; });
    const s = d.querySelector('.s14-source');
    return {name: (d.querySelector('.s14-detail-name') || {}).textContent, fields: f, source: s ? s.textContent : null};
  };
  H.back = () => { const b = document.querySelector('[data-s14="back"]'); if (b) b.click(); };
  // Every Advanced School and Path record as Search gives it, by the words the board names.
  H.mentions = () => {
    const S = T().SEARCH14, out = [];
    ['advanced', 'paths'].forEach(c => S.query({category: c, text: '', limit: 100000}).results.forEach(s => {
      const r = S.get(s.id);
      if (/different people/.test(JSON.stringify(r.fields))) out.push(r.name);
    }));
    return out;
  };
  H.gate = () => { const A = T().AS47, e = A.find('Scorpion Instigator'); return e ? A.unmet(e) : null; };
  H.data = () => JSON.stringify(T().collectData()) + '|' + JSON.stringify(Object.entries(localStorage).filter(([k]) => !/^l5r.*(search|library)/i.test(k)).sort());
  window.IBH = H;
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
const search = async (page, text, category) => { await page.evaluate(([t, c]) => window.IBH.open(t, c), [text, category]); await settle(page); await wait(150); };
const entry = async page => {
  const clicked = await page.evaluate(n => window.IBH.click(n), NAME); await settle(page); await wait(250);
  const e = await page.evaluate(() => window.IBH.entry());
  return {clicked, e};
};

(async () => {
  const browser = await chromium.launch();
  try {
    // ---------------- Phone ----------------
    let {context, page, errors} = await open(browser, DEVICES.PHONE);
    await check('IB-SEAM-PHONE', async () => {
      const s = await page.evaluate(() => ({seam: !!(window.__L5R_TEST__.IB15 && window.__L5R_TEST__.IB15.installed), on: document.body.classList.contains('ib15-on'),
        enabled: window.__L5R_TEST__.BLACKMAIL_FOUR_PEOPLE_ENABLED}));
      return [s.seam && s.on && s.enabled === true, s];
    });
    const before = await page.evaluate(() => window.IBH.data());
    await search(page, 'Instigator', 'advanced');
    await check('IB-STILL-FOUND-PHONE', async () => {
      const rows = await page.evaluate(() => window.IBH.rows());
      return [rows[0] === NAME, rows.slice(0, 3)];
    });
    const shown = await entry(page);
    await check('IB-ENTRY-WORDS-PHONE', async () => {
      const r = shown.e && shown.e.fields.Requirements;
      return [shown.clicked && !!r && r.includes(WORDS) && !r.replace(WORDS, '').includes(OLD) && !r.includes(OLD), shown];
    });
    await check('IB-ENTRY-CITATION-PHONE', async () => [!!shown.e && shown.e.name === NAME && shown.e.source === CITATION, shown.e]);
    await page.evaluate(() => window.IBH.back()); await settle(page);
    await check('IB-ONLY-THE-INSTIGATOR-PHONE', async () => {
      const names = await page.evaluate(() => window.IBH.mentions());
      return [names.length === 1 && names[0] === NAME, names];
    });
    await page.evaluate(() => { const T = window.__L5R_TEST__; if (typeof T.resetToBaseline === 'function') T.resetToBaseline(); });
    await settle(page);
    await check('IB-PICKER-GATE-UNCHANGED-PHONE', async () => {
      const unmet = await page.evaluate(() => window.IBH.gate());
      return [Array.isArray(unmet) && unmet.includes(GATE) && !unmet.some(u => u === 'Blackmail' || u === OLD), unmet];
    });
    await check('IB-NOTHING-SAVED-PHONE', async () => {
      // The reset above is the harness's own; compare a fresh page's data with the first reading instead.
      const fresh = await open(browser, DEVICES.PHONE);
      await fresh.page.evaluate(([t, c]) => window.IBH.open(t, c), ['Instigator', 'advanced']); await settle(fresh.page);
      await fresh.page.evaluate(n => window.IBH.click(n), NAME); await settle(fresh.page); await wait(200);
      const after = await fresh.page.evaluate(() => window.IBH.data());
      await fresh.context.close();
      return [after === before, {same: after === before}];
    });
    await check('IB-NO-ERRORS-PHONE', async () => [errors.length === 0, errors]);
    await context.close();
    // ---------------- Laptop ----------------
    ({context, page, errors} = await open(browser, DEVICES.DESKTOP));
    await search(page, 'Instigator', 'advanced');
    const wide = await entry(page);
    await check('IB-ENTRY-WORDS-DESKTOP', async () => {
      const r = wide.e && wide.e.fields.Requirements;
      return [wide.clicked && !!r && r.includes(WORDS) && !r.includes(OLD), wide];
    });
    await check('IB-NO-ERRORS-DESKTOP', async () => [errors.length === 0, errors]);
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
