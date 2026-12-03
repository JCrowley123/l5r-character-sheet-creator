'use strict';
// Release 15b, unit B06.1 (PART H PHASE 15.2.11.1): B06's revision, the Clan picker in line and the badges' ring i
// (group 3 round-2 board, cards "b06clan" and "b06ring", approved on 3 December 2026).
//   node line-ring-harness.js <sheet.html>
// Every check id is pinned in expected-checks.json before the first run; a check that never ran is a FAIL.
// Oracles are independent of the unit: the board's words and measures (the three pickers level in Manage on a laptop;
// the Apply buttons under Family and School; Play and the phone as they were; each badge with no i (revision 1), read
// by its words alone, no taller than today, opening its window when tapped; paper unchanged) and the
// saved character. The unit's own state is read only to say whether it is there (the seam). The test character is the
// audit's dense Kuni Shugenja (A03's a03-fixtures.json), imported from a file as a player would.
const fs = require('fs'), os = require('os'), path = require('path'), {pathToFileURL} = require('url');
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
let V = __dirname;
while (!(fs.existsSync(path.join(V, 'BUILD-LEDGER.md')) && fs.existsSync(path.join(V, 'CLAUDE.md')))) V = path.dirname(V);
const DENSE = JSON.parse(fs.readFileSync(path.join(V, 'Part H — Sheet UI-UX', 'PART H — Phase 15 Implementation', 'Release 15a', 'A03 — Top-Aligned Columns and Compact Skill Cards', 'qa', 'a03-fixtures.json'), 'utf8')).dense;
const NAME = 'B06.1 Kuni Shugenja';
const FIXTURE = path.join(os.tmpdir(), 'b06-1-kuni-' + process.pid + '.l5r.json');
fs.writeFileSync(FIXTURE, JSON.stringify(Object.assign({}, DENSE, {fields: Object.assign({}, DENSE.fields, {f_name: NAME})})));
const DEVICES = {PHONE: {viewport: {width: 375, height: 812}, isMobile: true, hasTouch: true}, LAPTOP: {viewport: {width: 1440, height: 1000}}};
const settle = page => page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(r)))));
const wait = ms => new Promise(r => setTimeout(r, ms));

async function open(browser, opts) {
  const context = await browser.newContext(opts);
  await context.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, route => route.abort('blockedbyclient'));
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  await page.goto(pathToFileURL(sheet).href, {waitUntil: 'domcontentloaded'});
  await page.waitForFunction(() => window.__L5R_TEST__ && window.__L5R_TEST__.CL11 && window.__L5R_TEST__.CL11.ready);
  await page.waitForFunction(() => !document.getElementById('l5rSplash'));
  await page.locator('#fileImport').setInputFiles(FIXTURE);
  await page.waitForFunction(n => document.getElementById('f_name').value === n, NAME);
  await wait(400);
  return {context, page, errors};
}
const tabTo = async (page, label) => { await page.evaluate(async l => { const C = window.__L5R_CAROUSEL__; C.goToTab(l); await C.whenSettled(); }, label); await settle(page); };
const modeTo = async (page, m) => { await page.evaluate(m => window.__L5R_TEST__.MODES12.set(m), m); await settle(page); await wait(150); };
const pickers = page => page.evaluate(() => {
  const r = id => { const e = document.getElementById(id); const b = e.getBoundingClientRect(); const l = e.parentElement.closest('.field').querySelector('label').getBoundingClientRect();
    return {top: Math.round(b.top), bottom: Math.round(b.bottom), left: Math.round(b.left), right: Math.round(b.right), label: Math.round(l.top)}; };
  const btn = id => { const e = document.getElementById(id); if (!e || !e.getClientRects().length) return null; const b = e.getBoundingClientRect(); return {top: Math.round(b.top), left: Math.round(b.left), right: Math.round(b.right)}; };
  return {clan: r('cfs_clan'), family: r('cfs_family'), school: r('cfs_school'), applyFamily: btn('cfs_applyFamily'), applySchool: btn('cfs_applySchool')};
});
const badges = page => page.evaluate(() => [...document.querySelectorAll('#cfs_appliedAffinity .school-affinity-badge')].map(b => {
  const h = b.querySelector('.badge-hint'); const hs = h ? getComputedStyle(h) : null; const as = h ? getComputedStyle(h, '::after') : null; const hr = h ? h.getBoundingClientRect() : null;
  return {id: b.id, height: Math.round(b.getBoundingClientRect().height), hintFont: hs && hs.fontSize, ring: hs && {w: Math.round(hr.width), h: Math.round(hr.height), radius: hs.borderTopLeftRadius, border: hs.borderTopWidth, style: hs.borderTopStyle},
    after: as && {content: as.content, transform: as.textTransform, style: as.fontStyle}, hidden: h && h.getAttribute('aria-hidden'), shown: !!h && h.getClientRects().length > 0};
}));
// Revision 1 (round-4 board, 3 December 2026, "Approve: no i on the badges"): no i shows on either badge, ring or
// character (the recipe changed from "a ring with an upright i" to "nothing shown"; the ids are unchanged).
const ringOk = b => b.length === 2 && b.every(x => x.shown === false && x.hidden === 'true');

(async () => {
  const browser = await chromium.launch();
  try {
    // ---------------- Laptop ----------------
    let {context, page, errors} = await open(browser, DEVICES.LAPTOP);
    await check('LR-SEAM-LAPTOP', async () => {
      const s = await page.evaluate(() => ({seam: !!(window.__L5R_TEST__.LR15 && window.__L5R_TEST__.LR15.installed), on: document.body.classList.contains('lr15-on'),
        enabled: window.__L5R_TEST__.CLAN_LINE_BADGE_RING_ENABLED}));
      return [s.seam && s.on && s.enabled === true, s];
    });
    await modeTo(page, 'management'); await tabTo(page, 'Clan & School');
    const m = await pickers(page);
    await check('LR-CLAN-LEVEL-MANAGE-LAPTOP', async () => [Math.abs(m.clan.top - m.family.top) <= 1 && Math.abs(m.family.top - m.school.top) <= 1 && Math.abs(m.clan.label - m.family.label) <= 1, m]);
    await check('LR-APPLY-UNDER-LAPTOP', async () => [!!m.applyFamily && !!m.applySchool && m.applyFamily.top >= m.family.bottom && m.applySchool.top >= m.school.bottom &&
      Math.abs(m.applyFamily.left - m.family.left) <= 1 && Math.abs(m.applySchool.left - m.school.left) <= 1, m]);
    await modeTo(page, 'play'); await tabTo(page, 'Clan & School');
    await check('LR-PLAY-LEVEL-LAPTOP', async () => { const p = await pickers(page); return [Math.abs(p.clan.top - p.family.top) <= 1 && Math.abs(p.family.top - p.school.top) <= 1, p]; });
    await check('LR-NO-ERRORS-LAPTOP', async () => [errors.length === 0, errors]);
    await context.close();
    // ---------------- Phone ----------------
    ({context, page, errors} = await open(browser, DEVICES.PHONE));
    const before = await page.evaluate(() => JSON.stringify(window.__L5R_TEST__.collectData()));
    await modeTo(page, 'management'); await tabTo(page, 'Clan & School');
    await check('LR-PHONE-STACK-UNCHANGED', async () => { const p = await pickers(page);
      return [p.clan.bottom < p.family.top && p.family.bottom < p.school.top && p.clan.left === p.family.left && p.family.left === p.school.left, p]; });
    const b = await badges(page);
    await check('LR-RING-DRAWN-PHONE', async () => [ringOk(b), b]);
    await check('LR-RING-SPOKEN-PHONE', async () => {
      const names = [await page.getByRole('button', {name: 'Affinity Earth', exact: true}).count(), await page.getByRole('button', {name: 'Deficiency Air', exact: true}).count()];
      return [names[0] === 1 && names[1] === 1 && b.every(x => x.hidden === 'true'), {names, hidden: b.map(x => x.hidden)}];
    });
    await check('LR-BADGE-HEIGHT-PHONE', async () => {
      // The board's "the badges stay 30 px tall" was measured with the web fonts, which this harness blocks: the oracle
      // is each badge's height on this page as it would be drawn today (the page class off for one reading).
      const today = await page.evaluate(() => { document.body.classList.remove('lr15-on'); const h = [...document.querySelectorAll('#cfs_appliedAffinity .school-affinity-badge')].map(x => Math.round(x.getBoundingClientRect().height));
        document.body.classList.add('lr15-on'); return h; });
      return [b.length === 2 && b.every((x, i) => x.height === today[i]), {now: b.map(x => x.height), today}];
    });
    await check('LR-BADGE-OPENS-PHONE', async () => {
      // A tap opens the sheet's notice window (appAlert, a .roll-modal) with the Affinity's details, as before.
      await page.locator('#cfs_affinityBadgeBtn').tap(); await settle(page); await wait(250);
      const shown = await page.evaluate(() => { const m = [...document.querySelectorAll('.roll-modal')].find(x => x.getClientRects().length);
        return m ? {text: (m.innerText || '').replace(/\s+/g, ' ').slice(0, 200), buttons: [...m.querySelectorAll('button')].map(x => x.textContent.trim())} : null; });
      if (shown) { await page.evaluate(() => { const m = [...document.querySelectorAll('.roll-modal')].find(x => x.getClientRects().length); const ok = [...m.querySelectorAll('button')].pop(); ok.click(); }); await settle(page); }
      return [!!shown && /Earth/.test(shown.text), shown];
    });
    await modeTo(page, 'play'); await tabTo(page, 'Clan & School');
    await check('LR-RING-PLAY-PHONE', async () => { const p = await badges(page); return [ringOk(p), p]; });
    await check('LR-RING-AFTER-REDRAW-PHONE', async () => {
      // The badges are drawn again on every recalculation; the ring follows the new ones.
      const fresh = await page.evaluate(() => { const old = document.getElementById('cfs_affinityBadgeBtn'); window.__L5R_TEST__.renderAppliedSchoolAffinity(); return old !== document.getElementById('cfs_affinityBadgeBtn'); });
      await settle(page); const p = await badges(page); return [fresh && ringOk(p), {fresh, p}];
    });
    await check('LR-PRINT-UNCHANGED-PHONE', async () => {
      await page.emulateMedia({media: 'print'});
      const r = await page.evaluate(() => ({align: getComputedStyle(document.querySelector('#cfsSection > .grid')).alignItems,
        hint: [...document.querySelectorAll('#cfs_appliedAffinity .badge-hint')].map(h => getComputedStyle(h).fontSize)}));
      await page.emulateMedia({media: 'screen'});
      return [r.align !== 'start' && r.hint.every(f => f !== '0px'), r];
    });
    await check('LR-NOTHING-SAVED-PHONE', async () => { const after = await page.evaluate(() => JSON.stringify(window.__L5R_TEST__.collectData())); return [after === before, {same: after === before}]; });
    await check('LR-NO-ERRORS-PHONE', async () => [errors.length === 0, errors]);
    await context.close();
  } finally {
    await browser.close();
    try { fs.unlinkSync(FIXTURE); } catch (e) {}
  }
  let passed = 0;
  for (const id of pins.checks) { const ok = seen[id] === true; if (ok) passed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + (id in seen ? '' : ' (never ran)')); }
  const extra = Object.keys(seen).filter(id => !pins.checks.includes(id));
  if (extra.length) console.log('UNPINNED ' + extra.join(', '));
  console.log(passed + '/' + pins.checks.length + ' checks passed');
  process.exit(passed === pins.checks.length && !extra.length ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });
