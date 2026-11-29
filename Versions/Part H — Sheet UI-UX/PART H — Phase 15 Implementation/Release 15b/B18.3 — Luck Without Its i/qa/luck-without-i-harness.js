'use strict';
// Release 15b, unit B18.3 (PART H PHASE 15.2.10.3): Luck without its i (the owner's device round, 27 November 2026;
// round-3 card "lucki", approved as shown on 29 November 2026).   node luck-without-i-harness.js <sheet.html>
// Every check id is pinned in expected-checks.json before the first run; a check that never ran is a FAIL.
// Oracles are independent of the unit: the card's own words ("Luck's i goes"; "Kharmic Tie's and Dark Paragon's i's
// say how the Advantage works, and they stay"; "VoiceOver still reads the button 'Reset Luck for a new session'. On a
// laptop, resting the pointer on Reset still shows that line"). An i is any button heard "… information" on the card,
// whatever draws it, inside the Reset or beside it; Phase 4.54's own test (R454.isExplanatory, Part I) says which
// controls would have been given one, so the check that only Luck's Reset was passed over does not read this unit. The
// unit's own state is read only to say whether it is there (the seam). Character: the B18 inventory's
// (qa/inventory/fixtures.cjs in B18's folder: Luck Rank 3 with 2 of 3 uses left, Kharmic Tie, Dark Paragon, Wealthy
// and Zakyo Toshi Citizen still needing a choice), opened by Import.
const path = require('path'), fs = require('fs'), os = require('os'), {pathToFileURL} = require('url');
const {chromium} = require('playwright');
const pins = require('./expected-checks.json');
const INV = require('../../B18 — One Name per Button Job/qa/inventory/fixtures.cjs');
const sheet = path.resolve(process.argv[2]);
const seen = {};
const set = (id, ok, detail) => {
  seen[id] = ok === true && seen[id] !== false;
  if (ok !== true) console.log('  detail ' + id + ': ' + JSON.stringify(detail === undefined ? ok : detail).slice(0, 6000));
};
async function check(id, body) {
  try { const [ok, detail] = await body(); set(id, ok, detail); }
  catch (e) { set(id, false, 'exception: ' + String(e && e.message || e).slice(0, 500)); }
}
const DEVICES = {PHONE: {viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true}, DESKTOP: {viewport: {width: 1440, height: 1000}}};
const settle = page => page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(r)))));
const wait = ms => new Promise(r => setTimeout(r, ms));
const HOVER_LINE = 'Restore Luck to its per-session maximum';   // Phase 4.5's own words on Luck's Reset (Part I)

function install() {
  const H = {};
  H.entry = (list, name) => Array.from(document.querySelectorAll('#' + list + ' .entry')).find(d => d.querySelector('.en-name').value === name) || null;
  // The i's on a card: every button heard "… information", nested or not (without Release 15a A04, Phase 4.54 puts
  // Luck's i inside its Reset), and every element drawn as Phase 4.54's i.
  H.is = d => d ? Array.from(d.querySelectorAll('button, .adv-config-info')).filter(b => / information$/.test(b.getAttribute('aria-label') || '') ||
    /^Explain: /.test(b.getAttribute('aria-label') || '') || b.classList.contains('adv-config-info')) : [];
  H.iNames = d => H.is(d).map(b => b.getAttribute('aria-label') || b.className);
  H.reset = () => { const d = H.entry('advList', 'Luck'); return d && d.querySelector('.adv-config-luck-controls .adv-config-reset-session'); };
  H.tieReset = () => { const d = H.entry('advList', 'Kharmic Tie'); return d && Array.from(d.querySelectorAll('button')).find(b => /^Reset /.test(b.getAttribute('aria-label') || '')); };
  H.luck = () => { const d = H.entry('advList', 'Luck'); const r = H.reset(); const pips = d && d.querySelector('.adv-config-pips');
    return {is: H.iNames(d), word: r && r.textContent.trim(), spoken: r && r.getAttribute('aria-label'), title: r && r.getAttribute('title'),
      shown: !!(r && r.getClientRects().length), pips: pips ? (pips.textContent.match(/●/g) || []).length : null, of: pips ? pips.textContent.trim().length : null}; };
  // Controls Phase 4.54 would explain (its own test) but passed over: each must be Luck's Reset.
  H.passedOver = () => { const R = window.__L5R_TEST__.R454 || (typeof R454 === 'object' ? R454 : null);
    const out = [];
    ['advList', 'disadvList'].forEach(id => document.getElementById(id).querySelectorAll('[title]').forEach(el => {
      if (el.dataset.uxInfo === 'skip' && R && R.isExplanatory(el)) out.push({luckReset: el.matches('.adv-config-luck-controls .adv-config-reset-session'), title: el.getAttribute('title')});
    }));
    return out; };
  H.mode = m => { window.__L5R_TEST__.MODES12.set(m); };
  window.LIH = H;
}
function fixture(dir) {
  const f = INV.sessions(); f.fields.f_name = 'B18.3 build';
  const file = path.join(dir, 'b183.l5r.json'); fs.writeFileSync(file, JSON.stringify(f)); return {file, name: f.fields.f_name};
}
async function open(browser, opts, fx) {
  const context = await browser.newContext(opts);
  await context.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, route => route.abort('blockedbyclient'));
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  page.on('dialog', d => d.accept().catch(() => {}));
  await page.goto(pathToFileURL(sheet).href, {waitUntil: 'domcontentloaded'});
  await page.waitForFunction(() => window.__L5R_TEST__ && window.__L5R_TEST__.CL11 && window.__L5R_TEST__.CL11.ready);
  await page.waitForFunction(() => !document.getElementById('l5rSplash'));
  await page.locator('#fileImport').setInputFiles(fx.file);
  await page.waitForFunction(n => document.getElementById('f_name').value === n, fx.name);
  await wait(300);
  await page.evaluate(install);
  return {context, page, errors};
}
const goTo = async (page, label) => { await page.evaluate(async l => { const C = window.__L5R_CAROUSEL__; C.goToTab(l); await C.whenSettled(); }, label); await settle(page); };
const mode = async (page, m) => { await page.evaluate(m => window.LIH.mode(m), m); await settle(page); };

// Luck's card has no i, in Play and in Manage; its Reset is still there.
async function noI(page, which) {
  await mode(page, which); await goTo(page, 'Adv & Disadv');
  const r = await page.evaluate(() => window.LIH.luck());
  return [r.is.length === 0 && r.shown, r];
}

(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'l5r-b183-'));
  const F = fixture(dir);
  const browser = await chromium.launch();
  try {
    {
      const {context, page, errors} = await open(browser, DEVICES.PHONE, F);
      await check('LI-SEAM-PHONE', async () => {
        const r = await page.evaluate(() => { const T = window.__L5R_TEST__; return {li: !!T.LI15 && T.LI15.installed === true && T.LI15.parts.decorate === true, on: T.LUCK_WITHOUT_I_ENABLED}; });
        return [r.li && r.on === true, r];
      });
      await check('LI-NO-I-PLAY-PHONE', () => noI(page, 'play'));
      await check('LI-NO-I-MANAGE-PHONE', () => noI(page, 'management'));
      await check('LI-OTHER-I-STAY-PHONE', async () => {
        // Manage: Kharmic Tie's and Dark Paragon's i's, and the i on each card that still needs a choice.
        await mode(page, 'management'); await goTo(page, 'Adv & Disadv');
        const r = await page.evaluate(() => Object.fromEntries(['Kharmic Tie', 'Dark Paragon', 'Wealthy', 'Zakyo Toshi Citizen'].map(n => [n, window.LIH.iNames(window.LIH.entry('advList', n))])));
        return [Object.values(r).every(a => a.length === 1), r];
      });
      await check('LI-ONLY-LUCK-MARKED-PHONE', async () => {
        const r = await page.evaluate(() => window.LIH.passedOver());
        return [r.length >= 1 && r.every(x => x.luckReset), r];
      });
      await check('LI-RESET-KEPT-PHONE', async () => {
        await mode(page, 'play'); await goTo(page, 'Adv & Disadv');
        const r = await page.evaluate(() => { const L = window.LIH.luck(), t = window.LIH.tieReset(); return Object.assign(L, {tieWord: t && t.textContent.trim()}); });
        // The same word as Kharmic Tie's Reset (one name for the job), a spoken name that is that word and Luck's (B18's;
        // with B18 removed the button is heard by its own words), and the hover line the card says stays.
        return [!!r.tieWord && r.word === r.tieWord && (r.spoken === null || new RegExp('^' + r.word + ' Luck\\b').test(r.spoken)) && r.title === HOVER_LINE, r];
      });
      await check('LI-RESET-WORKS-PHONE', async () => {
        const before = await page.evaluate(() => window.LIH.luck());
        await page.evaluate(() => { window.LIH.reset().dataset.lih = 'press'; });
        const reset = page.locator('[data-lih="press"]');
        await reset.scrollIntoViewIfNeeded(); await reset.tap(); await settle(page); await wait(150);
        const after = await page.evaluate(() => window.LIH.luck());
        return [before.pips < before.of && after.pips === after.of && after.is.length === 0, {before, after}];
      });
      await check('LI-STILL-NO-I-AFTER-CHANGE-PHONE', async () => {
        // Choose Rank 2 in Luck's window; the card is drawn again, still without an i.
        await mode(page, 'management'); await goTo(page, 'Adv & Disadv');
        await page.evaluate(() => window.LIH.entry('advList', 'Luck').querySelector('.adv-config-btn').click()); await settle(page);
        const picked = await page.evaluate(() => { const item = Array.from(document.querySelectorAll('#advConfigGrid .affinity-pick-item')).find(i => /^Rank 2/.test(i.textContent.trim()));
          if (!item) return false; item.querySelector('input').click(); document.getElementById('advConfigConfirm').click(); return true; });
        await settle(page); await wait(150);
        const r = await page.evaluate(() => Object.assign(window.LIH.luck(), {summary: (window.LIH.entry('advList', 'Luck').querySelector('.adv-config-summary') || {}).textContent}));
        return [picked && /^Rank 2/.test(r.summary || '') && r.of === 2 && r.is.length === 0 && r.shown, Object.assign(r, {picked})];
      });
      await check('LI-NO-ERRORS-PHONE', async () => [errors.length === 0, errors]);
      await context.close();
    }
    {
      const {context, page, errors} = await open(browser, DEVICES.DESKTOP, F);
      await check('LI-NO-I-PLAY-DESKTOP', () => noI(page, 'play'));
      await check('LI-NO-I-MANAGE-DESKTOP', () => noI(page, 'management'));
      await check('LI-NO-ERRORS-DESKTOP', async () => [errors.length === 0, errors]);
      await context.close();
    }
  } finally {
    await browser.close();
    fs.rmSync(dir, {recursive: true, force: true});
  }
  let passed = 0;
  for (const id of pins.checks) {
    const ok = seen[id] === true;
    if (ok) passed++;
    console.log((ok ? 'PASS ' : 'FAIL ') + id + (id in seen ? '' : ' (never ran)'));
  }
  const extra = Object.keys(seen).filter(id => !pins.checks.includes(id));
  for (const id of extra) console.log('FAIL ' + id + ' (not pinned)');
  const total = pins.checks.length + extra.length;
  console.log(`${passed}/${total} checks passed`);
  process.exit(passed === total ? 0 : 1);
})().catch(e => { console.error(e); console.log(`0/${pins.checks.length} checks passed`); process.exit(1); });
