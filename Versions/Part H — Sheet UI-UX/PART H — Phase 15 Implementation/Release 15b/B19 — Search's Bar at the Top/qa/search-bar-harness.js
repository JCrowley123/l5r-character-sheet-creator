'use strict';
// Release 15b, unit B19 (PART H PHASE 15.2.15): Search's bar at the top (group 3 round-3 board, card "s14nav2",
// approved on 3 December 2026).
//   node search-bar-harness.js <sheet.html>
// Every check id is pinned in expected-checks.json before the first run; a check that never ran is a FAIL.
// Oracles are independent of the unit: the board's words (one bar with "‹ Back", the search box and "Home"; the search
// box alone on Search's start; one Back on screen; hidden while scrolling down, back on scrolling up or on focus; no
// gap above or beside it; Back one step up, keeping the list's place; Home to Search's start; typing in an entry leaves
// it for the results), Search's own state (SEARCHPAGE14.state, Phase 14) and the saved character. The unit's own
// state is read only to say whether it is there (the seam). Search is opened on a blank sheet.
// Revision 1 (6 December 2026, the owner's check-8 card): the SB-TYPE-* checks type one key at a time, as a person
// does (page.fill puts a word in at once and never showed either fault). Their oracles are the card's words: every
// letter goes in and the box keeps focus; the results open at their top; from an entry the list's filters are kept,
// so the results are the ones typing the same word on the filtered list gives (Search's own behaviour).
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
const DEVICES = {PHONE: {viewport: {width: 375, height: 812}, isMobile: true, hasTouch: true}, LAPTOP: {viewport: {width: 1440, height: 1000}}};
const settle = page => page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(r)))));
const wait = ms => new Promise(r => setTimeout(r, ms));

function install() {
  const H = {};
  const T = () => window.__L5R_TEST__;
  const vis = e => !!e && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden';
  H.scroller = () => { for (let n = document.querySelector('.s14-page').parentElement; n; n = n.parentElement) { const y = getComputedStyle(n).overflowY; if (y === 'auto' || y === 'scroll') return n; } return null; };
  H.bar = () => document.getElementById('sb15Bar');
  H.view = () => {
    const bar = H.bar(), sc = H.scroller();
    const sr = sc.getBoundingClientRect(), br = bar ? bar.getBoundingClientRect() : null;
    const buttons = [...document.querySelectorAll('.s14-page button')].filter(vis).map(b => b.textContent.trim());
    return {state: T().SEARCHPAGE14.state(), scrollTop: Math.round(sc.scrollTop), scroller: {top: Math.round(sr.top), left: Math.round(sr.left), right: Math.round(sr.left + sc.clientWidth)},
      bar: br && {top: Math.round(br.top), bottom: Math.round(br.bottom), left: Math.round(br.left), right: Math.round(br.right), away: bar.classList.contains('sb15-away')},
      inBar: bar ? [...bar.children].filter(vis).map(e => e.tagName === 'INPUT' ? '[box]' : e.textContent.trim()) : [],
      boxInBar: !!bar && bar.contains(document.getElementById('s14Input')), boxShown: vis(document.getElementById('s14Input')),
      box: document.getElementById('s14Input').value, boxFocused: document.activeElement === document.getElementById('s14Input'),
      names: [...document.querySelectorAll('.s14-list .s14-row .s14-name')].filter(vis).map(n => n.textContent),
      backs: buttons.filter(t => /Back/.test(t)).length, allCategories: buttons.filter(t => /All categories/.test(t)).length,
      home: vis(document.querySelector('.s14-home')), list: vis(document.querySelector('.s14-list')), detail: vis(document.querySelector('.s14-detail'))};
  };
  // What shows right under the scroller's top edge at the left, middle and right: the bar, or something else.
  H.under = () => { const sc = H.scroller(), r = sc.getBoundingClientRect(), y = r.top + 2, bar = H.bar();
    return [r.left + 2, r.left + sc.clientWidth / 2, r.left + sc.clientWidth - 2].map(x => { const e = document.elementFromPoint(x, y); return e && bar && bar.contains(e) ? 'bar' : (e ? e.tagName.toLowerCase() + '.' + String(e.className).split(' ')[0] : null); }); };
  H.open = async (text, category) => { await T().SEARCHPAGE14.open({text, category: category || null}); };
  H.click = name => { const b = [...document.querySelectorAll('.s14-row')].find(x => x.querySelector('.s14-name').textContent === name); if (!b) return false; b.click(); return true; };
  H.clickFirst = () => { const n = [...document.querySelectorAll('.s14-row .s14-name')].find(x => x.getClientRects().length); return n ? H.click(n.textContent) : false; };
  // A filter chosen in Phase 14.1's facets bar (its own select, whether or not a later unit shows the bar in a panel).
  H.choose = (facet, v) => { const s = document.querySelector('#s141Bar select[data-facet="' + facet + '"]'); if (!s) return null; s.value = v; s.dispatchEvent(new Event('change', {bubbles: true})); return s.value; };
  H.chosen = facet => { const s = document.querySelector('#s141Bar select[data-facet="' + facet + '"]'); return s ? s.value : null; };
  H.scrollBy = async (dy, steps) => { const sc = H.scroller(); for (let i = 0; i < steps; i++) { sc.scrollTop += dy / steps; await new Promise(r => setTimeout(r, 60)); } };
  H.data = () => JSON.stringify(T().collectData()) + '|' + JSON.stringify(Object.entries(localStorage).filter(([k]) => !/^l5r.*(search|library)/i.test(k)).sort());
  window.SBH = H;
}
async function open(browser, opts) {
  const context = await browser.newContext(opts);
  await context.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, route => route.abort('blockedbyclient'));
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  await page.goto(pathToFileURL(sheet).href, {waitUntil: 'domcontentloaded'});
  await page.waitForFunction(() => window.__L5R_TEST__ && window.__L5R_TEST__.CL11 && window.__L5R_TEST__.CL11.ready);
  await page.waitForFunction(() => !document.getElementById('l5rSplash'));
  await page.evaluate(install);
  return {context, page, errors};
}
const view = page => page.evaluate(() => window.SBH.view());
// A tap on the bar's button for `job`, or false when there is no such button (the build without the unit).
const tapBar = async (page, job) => { const l = page.locator('#sb15Bar [data-sb15="' + job + '"]'); if (!(await l.count())) return false; await l.click({timeout: 5000}); return true; };
const go = async (page, text, category) => { await page.evaluate(([t, c]) => window.SBH.open(t, c), [text, category]); await settle(page); await wait(500); };
// Revision 1: a tap on the box (after a short scroll up, which brings the bar back, as a person does), then the word
// typed one key at a time. False when the box cannot be tapped (the build without the unit: it is hidden in an entry).
const typeInBox = async (page, text) => {
  await page.evaluate(() => window.SBH.scrollBy(-60, 3)); await settle(page); await wait(300);
  try { await page.locator('#s14Input').click({timeout: 5000}); } catch (e) { return false; }
  await page.keyboard.type(text, {delay: 120}); await settle(page); await wait(700);
  return true;
};
const flushOk = (v, u) => !!v.bar && !v.bar.away && Math.abs(v.bar.top - v.scroller.top) <= 1 && Math.abs(v.bar.left - v.scroller.left) <= 1 && Math.abs(v.bar.right - v.scroller.right) <= 1 && u.every(x => x === 'bar');

(async () => {
  const browser = await chromium.launch();
  try {
    // ---------------- Phone ----------------
    let {context, page, errors} = await open(browser, DEVICES.PHONE);
    await check('SB-SEAM-PHONE', async () => {
      const s = await page.evaluate(() => ({seam: !!(window.__L5R_TEST__.SB15 && window.__L5R_TEST__.SB15.installed), on: document.body.classList.contains('sb15-on'), enabled: window.__L5R_TEST__.SEARCH_BAR_ENABLED}));
      return [s.seam && s.on && s.enabled === true, s];
    });
    const before = await page.evaluate(() => window.SBH.data());
    await go(page, '', null);
    await check('SB-START-BOX-ALONE-PHONE', async () => { const v = await view(page); return [v.home && JSON.stringify(v.inBar) === '["[box]"]' && v.boxInBar, v]; });
    await go(page, '', 'schools');
    let v = await view(page);
    // With Release 15b B07 the bar also holds "Filters" between the box and Home in a list that has filters.
    const filtersInBar = await page.evaluate(() => !!(window.__L5R_TEST__.SBF16 && window.__L5R_TEST__.SBF16.installed));
    await check('SB-LIST-BAR-PHONE', async () => [v.list && JSON.stringify(v.inBar) === (filtersInBar ? '["‹ Back","[box]","Filters","Home"]' : '["‹ Back","[box]","Home"]') && v.boxInBar && v.boxShown, v]);
    await check('SB-ONE-BACK-PHONE', async () => [v.backs === 1 && v.allCategories === 0, {backs: v.backs, allCategories: v.allCategories}]);
    await page.evaluate(() => window.SBH.scrollBy(2400, 12)); await settle(page); await wait(300);
    await check('SB-HIDES-SCROLLING-DOWN-PHONE', async () => { const w = await view(page); return [w.scrollTop > 2000 && !!w.bar && w.bar.away && w.bar.bottom <= w.scroller.top + 1, w]; });
    await page.evaluate(() => window.SBH.scrollBy(-120, 3)); await settle(page); await wait(350);
    const up = await view(page), under = await page.evaluate(() => window.SBH.under());
    await check('SB-RETURNS-SCROLLING-UP-PHONE', async () => [!!up.bar && !up.bar.away && Math.abs(up.bar.top - up.scroller.top) <= 1, up]);
    await check('SB-FLUSH-PHONE', async () => [flushOk(up, under), {bar: up.bar, scroller: up.scroller, under}]);
    await page.evaluate(() => window.SBH.scrollBy(600, 6)); await settle(page); await wait(350);
    await check('SB-FOCUS-SHOWS-PHONE', async () => {
      const away = (await view(page)).bar.away;
      await page.evaluate(() => document.querySelector('#sb15Bar [data-sb15="back"]').focus()); await settle(page); await wait(300);
      const w = await view(page); await page.evaluate(() => document.activeElement.blur());
      return [away && !w.bar.away && Math.abs(w.bar.top - w.scroller.top) <= 1, {away, after: w.bar}];
    });
    // Back from an entry: the list again, at the place left.
    const listScroll = (await view(page)).scrollTop;
    await page.evaluate(() => window.SBH.click('Bayushi Courtier') || window.SBH.clickFirst()); await settle(page); await wait(400);
    const inEntry = await view(page);
    await tapBar(page, 'back'); await settle(page); await wait(400);
    await check('SB-BACK-FROM-ENTRY-PHONE', async () => { const w = await view(page);
      return [inEntry.detail && w.list && !w.detail && w.state.category === 'schools' && Math.abs(w.scrollTop - listScroll) <= 2, {inEntry: inEntry.state, after: w.state, listScroll, scrollTop: w.scrollTop}]; });
    // The box in an entry: shown, and typing leaves the entry for the results.
    await page.evaluate(() => window.SBH.clickFirst()); await settle(page); await wait(400);
    await check('SB-BOX-IN-ENTRY-PHONE', async () => {
      const e = await view(page);
      await page.fill('#s14Input', 'fire'); await settle(page); await wait(400);
      const w = await view(page);
      return [e.detail && e.boxShown && JSON.stringify(e.inBar) === '["‹ Back","[box]","Home"]' && e.backs === 1 && !w.detail && w.list && w.state.text === 'fire', {entry: {inBar: e.inBar, backs: e.backs}, after: w.state}];
    });
    // Home from an entry: Search's start.
    await page.evaluate(() => window.SBH.clickFirst()); await settle(page); await wait(400);
    await tapBar(page, 'home'); await settle(page); await wait(500);
    await check('SB-HOME-FROM-ENTRY-PHONE', async () => { const w = await view(page);
      return [w.home && !w.detail && !w.list && w.state.text === '' && w.state.category === null && w.scrollTop === 0 && JSON.stringify(w.inBar) === '["[box]"]', w]; });
    // Back from a category: all categories.
    await go(page, '', 'spells');
    await tapBar(page, 'back'); await settle(page); await wait(400);
    await check('SB-BACK-FROM-CATEGORY-PHONE', async () => { const w = await view(page); return [w.home && w.state.category === null && !w.detail, w]; });
    // Revision 1, the owner's case: well down the Schools list, Kakita Bushi's entry read part way down, then "fire".
    await go(page, '', 'schools');
    await page.evaluate(() => window.SBH.scrollBy(2500, 10)); await settle(page); await wait(300);
    await page.evaluate(() => window.SBH.click('Kakita Bushi') || window.SBH.clickFirst()); await settle(page); await wait(400);
    await page.evaluate(() => window.SBH.scrollBy(500, 5)); await settle(page); await wait(300);
    const deep = await view(page);
    const tapped = await typeInBox(page, 'fire'), typed = await view(page);
    await check('SB-TYPE-FROM-ENTRY-EVERY-LETTER-PHONE', async () => [deep.detail && tapped && typed.box === 'fire' && typed.boxFocused && typed.state.text === 'fire' && !typed.detail && typed.list,
      {deep: deep.state, tapped, box: typed.box, boxFocused: typed.boxFocused, after: typed.state}]);
    await check('SB-TYPE-FROM-ENTRY-AT-TOP-PHONE', async () => [deep.detail && deep.scrollTop > 100 && typed.state.text === 'fire' && !typed.detail && typed.scrollTop === 0,
      {deepScroll: deep.scrollTop, tapped, after: typed.state, scrollTop: typed.scrollTop}]);
    // Revision 1, the filters kept: Weapons with Skill Kenjutsu. "blade" typed on the list gives the oracle; then from
    // Katana's entry the same word must give the same results, with Kenjutsu still chosen.
    await go(page, '', 'weapons');
    const chose = await page.evaluate(() => window.SBH.choose('skill', 'Kenjutsu')); await settle(page); await wait(300);
    const onListTapped = await typeInBox(page, 'blade'), onList = await view(page);
    await page.locator('#s14Input').fill(''); await settle(page); await wait(400);
    const entered = await page.evaluate(() => window.SBH.click('Katana')); await settle(page); await wait(400);
    const inKatana = await view(page);
    const fromEntryTapped = await typeInBox(page, 'blade'), fromEntry = await view(page), still = await page.evaluate(() => window.SBH.chosen('skill'));
    await check('SB-TYPE-FROM-ENTRY-KEEPS-FILTERS-PHONE', async () => [chose === 'Kenjutsu' && onListTapped && onList.state.text === 'blade' && onList.names.length > 0 &&
      entered && inKatana.detail && fromEntryTapped && fromEntry.state.text === 'blade' && !fromEntry.detail && still === 'Kenjutsu' &&
      JSON.stringify(fromEntry.names) === JSON.stringify(onList.names), {chose, onList: onList.names, entered, fromEntry: fromEntry.names, still, after: fromEntry.state}]);
    await check('SB-NOTHING-SAVED-PHONE', async () => { const after = await page.evaluate(() => window.SBH.data()); return [after === before, {same: after === before}]; });
    await check('SB-NO-ERRORS-PHONE', async () => [errors.length === 0, errors]);
    await context.close();
    // ---------------- Laptop ----------------
    ({context, page, errors} = await open(browser, DEVICES.LAPTOP));
    await go(page, '', 'schools');
    await page.evaluate(() => window.SBH.scrollBy(1500, 10)); await settle(page); await wait(300);
    await page.evaluate(() => window.SBH.scrollBy(-120, 3)); await settle(page); await wait(350);
    await check('SB-FLUSH-LAPTOP', async () => {
      const w = await view(page), u = await page.evaluate(() => window.SBH.under());
      const inner = await page.evaluate(() => { const r = document.getElementById('s14Input').getBoundingClientRect(), g = document.querySelector('.s14-list').getBoundingClientRect(); return {box: [Math.round(r.left), Math.round(r.right)], list: [Math.round(g.left), Math.round(g.right)]}; });
      return [flushOk(w, u) && inner.box[0] >= inner.list[0] - 120 && inner.box[1] <= inner.list[1] + 120, {bar: w.bar, scroller: w.scroller, u, inner}];
    });
    // Revision 1 on the laptop: well down the Schools list, "fire" typed; then from Akodo Bushi's entry (near the
    // list's top, so only the letters can differ), "fire" typed.
    await go(page, '', 'schools');
    await page.evaluate(() => window.SBH.scrollBy(2560, 10)); await settle(page); await wait(300);
    const deepList = await view(page);
    const listTapped = await typeInBox(page, 'fire'), typedList = await view(page);
    await check('SB-TYPE-ON-LIST-AT-TOP-LAPTOP', async () => [deepList.list && deepList.scrollTop > 1000 && listTapped && typedList.box === 'fire' && typedList.state.text === 'fire' && typedList.scrollTop === 0,
      {deepScroll: deepList.scrollTop, listTapped, box: typedList.box, after: typedList.state, scrollTop: typedList.scrollTop}]);
    await go(page, '', 'schools');
    await page.evaluate(() => window.SBH.click('Akodo Bushi') || window.SBH.clickFirst()); await settle(page); await wait(400);
    const akodo = await view(page);
    const entryTapped = await typeInBox(page, 'fire'), typedEntry = await view(page);
    await check('SB-TYPE-FROM-ENTRY-EVERY-LETTER-LAPTOP', async () => [akodo.detail && entryTapped && typedEntry.box === 'fire' && typedEntry.boxFocused && typedEntry.state.text === 'fire' && !typedEntry.detail && typedEntry.list,
      {akodo: akodo.state, entryTapped, box: typedEntry.box, boxFocused: typedEntry.boxFocused, after: typedEntry.state}]);
    await check('SB-NO-ERRORS-LAPTOP', async () => [errors.length === 0, errors]);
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
