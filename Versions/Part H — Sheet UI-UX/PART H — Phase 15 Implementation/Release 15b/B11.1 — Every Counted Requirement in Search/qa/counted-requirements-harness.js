'use strict';
// Release 15b, unit B11.1 (PART H PHASE 15.2.13.1): every counted requirement in Search (group 3 board, card "b11wide",
// "Approve, as its own unit (B11.1)" on 30 November 2026).
//   node counted-requirements-harness.js <sheet.html>
// Every check id is pinned in expected-checks.json before the first run; a check that never ran is a FAIL.
// Oracles are independent of the unit: the board's table of 23 entries (copied here from the board as approved), and
// the board's own reading of the live build on 30 November (G3's qa/mockup/probe-wide.json: each entry's Requirements,
// and what the picker's checks report on a blank character). The unit's own state is read only to say whether it is
// there (the seam). Search is opened on a blank sheet.
const fs = require('fs'), path = require('path'), {pathToFileURL} = require('url');
const {chromium} = require('playwright');
const pins = require('./expected-checks.json');
const sheet = path.resolve(process.argv[2]);
const PROBE = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'G3 — Reference Text', 'qa', 'mockup', 'probe-wide.json'), 'utf8'));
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
// The board's table, as approved (card b11wide).
const ADVANCED = {
  "The Lion's Pride": '4 different Weapon Skills at Rank 3',
  'Storm Riders': 'Elemental Blessing (Water) (Advantage)',
  'Elemental Guard': 'a chosen Element (Air, Earth, Fire or Water) with its Ring at 6, and casting Mastery Level 4 spells of it',
  'Minor Clan Defender': 'a Weapon Skill at Rank 5; membership in a Minor Clan; Paragon with a chosen and confirmed Bushido tenet',
  'Imperial Scion': 'membership in an Imperial family; Status Rank 4',
  'The Dark Paragons': 'any Trait at 5',
  'Berserkers (Chitatachikkan)': 'a Weapon Skill or Jiujutsu at Rank 5',
  'Disciples of Sun Tao': '2 different Weapon Skills at Rank 4; Battle (Mass Combat / Mass Battle) 4',
  'Children of Doji': 'an Artisan or Perform Skill at Rank 4',
  'Kakita Master Artisan': 'a chosen art at Rank 8, with Great Potential in it; Kakita Artisan training, or Crane membership with Prodigy',
  'Tamori Master of the Mountain': 'one Ring at 4 and two other Rings at 3',
  'Akodo Tactical Master': 'Games: Shogi or Games: Go at Rank 4; Battle (Mass Combat / Mass Battle) 5',
  'Asako Inquisitors': 'two non-Void Rings at 3; casting Mastery Level 4 spells, or the Phoenix Sacred Weapon (Inquisitor’s Strike)',
};
const PATHS = {
  'Asahina Fetishist [Shugenja]': 'one Craft or Artisan Skill at Rank 3',
  'Tamori Warrior Priest [Shugenja]': 'one Weapon Skill at Rank 3',
  'Yoritomo Sculptors [Artisan]': 'Artisan: Sculpture or Craft: Sculpture 4',
  'Asahina Fire Sculptors [Shugenja/Artisan]': 'Artisan (Sculpture) 2',
  'Tortoise Guard [Bushi]': 'one Weapon Skill at Rank 4',
  'Tortoise Killer [Bushi]': 'two Weapon Skills at Rank 4',
  'Kitsune Artisan': 'one Artisan or Craft Skill at Rank 3',
  'Water Hammer Smith': 'one Craft Skill at Rank 3',
  'Scorpion Weaponmaster [Bushi]': 'three Weapon Skills at Rank 2',
  'Imperial Observer [Courtier]': 'Battle 4 or Lore: War 4',
};
const RECORDED = {};
PROBE.advanced.forEach(x => { RECORDED['advanced:' + x.name] = x; });
PROBE.paths.forEach(x => { RECORDED['paths:' + x.name] = x; });
// What Search should say: the 30 November words, then the table's (or the table's alone where there were none).
const expected = (cat, name, words) => { const was = RECORDED[cat + ':' + name].requirements; return was ? was + '; ' + words : words; };
const NOTES = ['Also required', 'Note', 'On this sheet'];

function install() {
  const H = {};
  const T = () => window.__L5R_TEST__;
  H.open = async (text, category) => { await T().SEARCHPAGE14.open({text, category: category || null}); };
  H.click = name => { const b = Array.from(document.querySelectorAll('.s14-row')).find(x => x.querySelector('.s14-name').textContent === name); if (!b) return false; b.click(); return true; };
  H.entry = () => {
    const d = document.querySelector('.s14-detail');
    if (!d || !d.getClientRects().length) return null;
    const f = {};
    d.querySelectorAll('.s14-fields dt').forEach(dt => { const dd = dt.nextElementSibling; f[dt.textContent] = dd ? dd.textContent : null; });
    return {name: (d.querySelector('.s14-detail-name') || {}).textContent, fields: f};
  };
  H.back = () => { const b = document.querySelector('[data-s14="back"]'); if (b) b.click(); };
  // A record by category and exact name, as Search gives it: its fields in order, and its citation.
  H.record = (cat, name) => {
    const S = T().SEARCH14, hit = S.query({category: cat, text: name, limit: 20}).results.find(r => r.name === name);
    if (!hit) return null;
    const r = S.get(hit.id);
    return {labels: r.fields.map(f => f.label), fields: Object.fromEntries(r.fields.map(f => [f.label, f.value])), source: r.source};
  };
  H.gates = () => {
    const X = T(), lion = X.AS47.find("The Lion's Pride");
    const wm = X.ALTERNATE_PATH_LIBRARY.find(e => e.name === 'Scorpion Weaponmaster [Bushi]');
    return {lion: lion ? X.AS47.unmet(lion) : null, weaponmaster: wm ? X.pathRequirementsUnmet(wm) : null};
  };
  H.data = () => JSON.stringify(T().collectData()) + '|' + JSON.stringify(Object.entries(localStorage).filter(([k]) => !/^l5r.*(search|library)/i.test(k)).sort());
  window.RQH = H;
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
const records = (page, cat, names) => page.evaluate(([c, n]) => Object.fromEntries(n.map(x => [x, window.RQH.record(c, x)])), [cat, names]);
const shown = async (page, text, category, name) => {
  await page.evaluate(([t, c]) => window.RQH.open(t, c), [text, category]); await settle(page); await wait(150);
  const clicked = await page.evaluate(n => window.RQH.click(n), name); await settle(page); await wait(250);
  const e = await page.evaluate(() => window.RQH.entry());
  await page.evaluate(() => window.RQH.back()); await settle(page);
  return {clicked, e};
};

(async () => {
  const browser = await chromium.launch();
  try {
    // ---------------- Phone ----------------
    let {context, page, errors} = await open(browser, DEVICES.PHONE);
    await check('RQ-SEAM-PHONE', async () => {
      const s = await page.evaluate(() => ({seam: !!(window.__L5R_TEST__.RQ15 && window.__L5R_TEST__.RQ15.installed), on: document.body.classList.contains('rq15-on'),
        enabled: window.__L5R_TEST__.COUNTED_REQUIREMENTS_ENABLED}));
      return [s.seam && s.on && s.enabled === true, s];
    });
    const before = await page.evaluate(() => window.RQH.data());
    const adv = await records(page, 'advanced', Object.keys(ADVANCED));
    const paths = await records(page, 'paths', Object.keys(PATHS));
    await check('RQ-ADVANCED-13-PHONE', async () => {
      const bad = Object.entries(ADVANCED).filter(([n, w]) => !adv[n] || adv[n].fields.Requirements !== expected('advanced', n, w))
        .map(([n, w]) => ({n, got: adv[n] && adv[n].fields.Requirements, want: expected('advanced', n, w)}));
      return [bad.length === 0, bad];
    });
    await check('RQ-PATHS-10-PHONE', async () => {
      const bad = Object.entries(PATHS).filter(([n, w]) => !paths[n] || paths[n].fields.Requirements !== expected('paths', n, w))
        .map(([n, w]) => ({n, got: paths[n] && paths[n].fields.Requirements, want: expected('paths', n, w)}));
      return [bad.length === 0, bad];
    });
    await check('RQ-ROW-BEFORE-NOTES-PHONE', async () => {
      const all = Object.assign({}, adv, paths);
      const bad = Object.entries(all).filter(([, r]) => {
        if (!r) return true;
        const at = r.labels.indexOf('Requirements'), notes = r.labels.map((l, i) => NOTES.includes(l) ? i : -1).filter(i => i >= 0);
        return at < 0 || r.labels.lastIndexOf('Requirements') !== at || notes.some(i => i < at);
      }).map(([n, r]) => ({n, labels: r && r.labels}));
      return [bad.length === 0, bad];
    });
    await check('RQ-ADDED-ONCE-PHONE', async () => {
      // Asked again, each record says the words once: nothing piles up between readings.
      const again = Object.assign({}, await records(page, 'advanced', Object.keys(ADVANCED)), await records(page, 'paths', Object.keys(PATHS)));
      const words = Object.assign({}, ADVANCED, PATHS);
      const bad = Object.entries(words).filter(([n, w]) => !again[n] || again[n].fields.Requirements.split(w).length !== 2).map(([n]) => ({n, got: again[n] && again[n].fields.Requirements}));
      return [bad.length === 0, bad];
    });
    await check('RQ-OTHERS-UNCHANGED-PHONE', async () => {
      // Every other entry the board read on 30 November says what it said then (the Instigator is B11's).
      const otherAdv = PROBE.advanced.map(x => x.name).filter(n => !(n in ADVANCED) && n !== 'Scorpion Instigator');
      const otherPaths = PROBE.paths.map(x => x.name).filter(n => !(n in PATHS));
      const got = Object.assign({}, await records(page, 'advanced', otherAdv), await records(page, 'paths', otherPaths));
      const bad = otherAdv.map(n => ['advanced', n]).concat(otherPaths.map(n => ['paths', n]))
        .filter(([c, n]) => !got[n] || (got[n].fields.Requirements || '') !== RECORDED[c + ':' + n].requirements)
        .map(([c, n]) => ({n, got: got[n] && got[n].fields.Requirements, was: RECORDED[c + ':' + n].requirements}));
      return [bad.length === 0 && otherAdv.length === 9 && otherPaths.length === 10, {bad, adv: otherAdv.length, paths: otherPaths.length}];
    });
    await check('RQ-CITATIONS-KEPT-PHONE', async () => {
      const all = Object.assign({}, adv, paths);
      const bad = Object.entries(all).filter(([, r]) => !r || !/\bpp?\.\s?\d/.test(r.source || '')).map(([n, r]) => ({n, source: r && r.source}));
      return [bad.length === 0 && all["The Lion's Pride"].source === 'Core Rulebook p.248', {bad, lion: all["The Lion's Pride"] && all["The Lion's Pride"].source}];
    });
    const lion = await shown(page, "Lion's Pride", 'advanced', "The Lion's Pride");
    await check('RQ-ENTRY-LIONS-PRIDE-PHONE', async () => {
      const r = lion.e && lion.e.fields.Requirements;
      return [lion.clicked && r === expected('advanced', "The Lion's Pride", ADVANCED["The Lion's Pride"]), lion];
    });
    const wm = await shown(page, 'Weaponmaster', 'paths', 'Scorpion Weaponmaster [Bushi]');
    await check('RQ-ENTRY-WEAPONMASTER-PHONE', async () => {
      const r = wm.e && wm.e.fields.Requirements;
      return [wm.clicked && r === PATHS['Scorpion Weaponmaster [Bushi]'], wm];
    });
    await check('RQ-NOTHING-SAVED-PHONE', async () => { const after = await page.evaluate(() => window.RQH.data()); return [after === before, {same: after === before}]; });
    await page.evaluate(() => { const T = window.__L5R_TEST__; if (typeof T.resetToBaseline === 'function') T.resetToBaseline(); });
    await settle(page); await wait(300);
    await check('RQ-PICKER-CHECKS-UNCHANGED-PHONE', async () => {
      const g = await page.evaluate(() => window.RQH.gates());
      const want = {lion: RECORDED["advanced:The Lion's Pride"].unmet, weaponmaster: RECORDED['paths:Scorpion Weaponmaster [Bushi]'].unmet};
      return [JSON.stringify(g) === JSON.stringify(want), {g, want}];
    });
    await check('RQ-NO-ERRORS-PHONE', async () => [errors.length === 0, errors]);
    await context.close();
    // ---------------- Laptop ----------------
    ({context, page, errors} = await open(browser, DEVICES.DESKTOP));
    const wide = await shown(page, "Lion's Pride", 'advanced', "The Lion's Pride");
    await check('RQ-ENTRY-LIONS-PRIDE-DESKTOP', async () => {
      const r = wide.e && wide.e.fields.Requirements;
      return [wide.clicked && r === expected('advanced', "The Lion's Pride", ADVANCED["The Lion's Pride"]), wide];
    });
    await check('RQ-NO-ERRORS-DESKTOP', async () => [errors.length === 0, errors]);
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
