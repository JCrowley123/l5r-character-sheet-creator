'use strict';
// Release 15b, unit B07 (PART H PHASE 15.2.16): "Filters" in Search's bar (group 4's board, card "b07filters", approved
// on 5 December 2026).
//   node filters-bar-harness.js <sheet.html>
// Every check id is pinned in expected-checks.json before the first run; a check that never ran is a FAIL.
// Oracles are independent of the unit: the board's words ("Filters" between the box and "Home" in a list that has
// filters; tapped, the list's own filters, same counts, open under the bar; tapped again, they close), the facets'
// own answers (FACETS141.query, Phase 14.1), Search's own state (SEARCHPAGE14.state, Phase 14) and the saved
// character. The unit's own state is read only to say whether it is there (the seam). Search is opened on a blank
// sheet. A tap is a click with no focus left on the button (as on an iPhone, where a tap does not focus a button). The
// phone has no scroll anchoring, as on an iPhone's Safari (Chromium's own would hide a list that moves).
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
  const rect = e => { const r = e.getBoundingClientRect(); return {top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left), right: Math.round(r.right), height: Math.round(r.height)}; };
  H.scroller = () => { for (let n = document.querySelector('.s14-page').parentElement; n; n = n.parentElement) { const y = getComputedStyle(n).overflowY; if (y === 'auto' || y === 'scroll') return n; } return null; };
  H.bar = () => document.getElementById('sb15Bar');
  // The bar's button named "Filters" (with or without a count), found by its words, not by the unit's names.
  H.button = () => { const b = H.bar(); return b ? [...b.querySelectorAll('button')].find(x => vis(x) && /^Filters\b/.test(x.textContent.trim())) || null : null; };
  H.filters = () => document.querySelectorAll('[role="group"][aria-label="Filters"]');
  H.view = () => {
    const bar = H.bar(), sc = H.scroller(), f = H.filters()[0], btn = H.button(), list = document.querySelector('.s14-list');
    const crumb = document.querySelector('.s14-page [data-s14="crumb"]');
    return {state: T().SEARCHPAGE14.state(), scrollTop: Math.round(sc.scrollTop), scrollerTop: Math.round(sc.getBoundingClientRect().top),
      inBar: bar ? [...bar.children].filter(vis).filter(e => !e.contains(f) || e === f).map(e => e.tagName === 'INPUT' ? '[box]' : e.textContent.trim()) : [],
      rowTops: bar ? [...bar.children].filter(vis).filter(e => !(f && e.contains(f))).map(e => Math.round(e.getBoundingClientRect().top)) : [],
      bar: bar && Object.assign(rect(bar), {away: bar.classList.contains('sb15-away')}),
      button: btn && Object.assign(rect(btn), {text: btn.textContent.trim(), expanded: btn.getAttribute('aria-expanded'), label: btn.getAttribute('aria-label')}),
      groups: H.filters().length, selects: document.querySelectorAll('.s14-page select[data-facet]').length,
      filters: f && Object.assign(rect(f), {shown: vis(f), inBar: !!bar && bar.contains(f), afterCrumb: !!crumb && f.previousElementSibling === crumb}),
      list: list && vis(list) ? rect(list) : null, count: parseInt((document.querySelector('.s14-page [data-s14="count"]') || {}).textContent, 10),
      detail: vis(document.querySelector('.s14-detail')), page: vis(document.querySelector('.s14-page')), active: document.activeElement === btn ? 'button' : (document.activeElement && document.activeElement.tagName)};
  };
  // The facets' own answer for a category and filters (Phase 14.1), and the option words the list's filters show.
  H.oracle = (category, filters) => {
    const res = T().FACETS141.query({category, filters: filters || {}, limit: 1});
    // Release 15b B08 ("More filters"), while installed, names Weapons' Type "Item type" (test-only; declared in B08's ROLLBACK.md).
    const named = f => category === 'weapons' && f.id === 'type' && T().MF17 && T().MF17.installed ? 'Item type' : f.label;
    return {total: res.total, options: res.facets.map(f => [named(f) + ': any'].concat(f.options.map(o => o.label + ' (' + o.count + ')')))};
  };
  H.shownOptions = () => [...document.querySelectorAll('.s14-page select[data-facet]')].map(s => [...s.options].map(o => o.textContent));
  H.open = async (text, category) => { await T().SEARCHPAGE14.open({text, category: category || null}); };
  H.tap = () => { const b = H.button(); if (!b) return false; b.click(); if (document.activeElement === b) b.blur(); return true; };
  H.clickFirst = () => { const b = [...document.querySelectorAll('.s14-row')].find(x => x.getClientRects().length); if (!b) return false; b.click(); return true; };
  H.scrollBy = async (dy, steps) => { const sc = H.scroller(); for (let i = 0; i < steps; i++) { sc.scrollTop += dy / steps; await new Promise(r => setTimeout(r, 60)); } };
  H.data = () => JSON.stringify(T().collectData()) + '|' + JSON.stringify(Object.entries(localStorage).filter(([k]) => !/^l5r.*(search|library)/i.test(k)).sort());
  window.SFH = H;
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
  if (opts.isMobile) await page.addStyleTag({content: '* { overflow-anchor: none !important; }'});
  return {context, page, errors};
}
const view = page => page.evaluate(() => window.SFH.view());
const tap = async page => { const ok = await page.evaluate(() => window.SFH.tap()); await settle(page); await wait(300); return ok; };
const go = async (page, text, category) => { await page.evaluate(([t, c]) => window.SFH.open(t, c), [text, category]); await settle(page); await wait(500); };
const deep = async page => { await page.evaluate(() => window.SFH.scrollBy(2000, 10)); await settle(page); await wait(250); await page.evaluate(() => window.SFH.scrollBy(-100, 2)); await settle(page); await wait(450); };
const oneRow = v => v.rowTops.length > 0 && v.rowTops.every(t => Math.abs(t - v.rowTops[0]) <= 1);

(async () => {
  const browser = await chromium.launch();
  try {
    // ---------------- Phone ----------------
    let {context, page, errors} = await open(browser, DEVICES.PHONE);
    await check('SBF-SEAM-PHONE', async () => {
      const s = await page.evaluate(() => ({seam: !!(window.__L5R_TEST__.SBF16 && window.__L5R_TEST__.SBF16.installed), enabled: window.__L5R_TEST__.SEARCH_BAR_FILTERS_ENABLED, bar: !!(window.__L5R_TEST__.SB15 && window.__L5R_TEST__.SB15.installed)}));
      return [s.seam && s.enabled === true && s.bar, s];
    });
    const before = await page.evaluate(() => window.SFH.data());
    // No Filters on Search's start or in a search across categories (no list filters there).
    await go(page, '', null);
    const start = await view(page);
    await go(page, 'fire', null);
    const search = await view(page);
    await check('SBF-NOT-ON-START-OR-SEARCH-PHONE', async () => [!start.button && JSON.stringify(start.inBar) === '["[box]"]' && !search.button && search.list && !search.filters.shown, {start: start.inBar, search: search.inBar}]);
    // In a list with filters: "Filters" between the box and "Home", on the bar's one row.
    await go(page, '', 'weapons');
    const list = await view(page);
    await check('SBF-IN-LIST-ONE-ROW-PHONE', async () => [JSON.stringify(list.inBar) === '["‹ Back","[box]","Filters","Home"]' && oneRow(list) && list.button.height >= 44 && list.filters.shown && list.filters.afterCrumb, {inBar: list.inBar, rowTops: list.rowTops, button: list.button}]);
    // Deep in the list, a tap opens the list's own filters under the bar's row; the list does not move.
    await deep(page);
    const deepView = await view(page);
    const oracle = await page.evaluate(() => window.SFH.oracle('weapons'));
    await tap(page);
    let v = await view(page);
    await check('SBF-OPENS-UNDER-BAR-PHONE', async () => [deepView.scrollTop > 1500 && v.filters.inBar && v.filters.shown && v.groups === 1 && v.button.expanded === 'true' && oneRow(v) &&
      v.filters.top >= v.button.bottom && v.filters.bottom <= v.bar.bottom && v.bar.top <= v.scrollerTop + 1 && !v.bar.away && Math.abs(v.list.top - deepView.list.top) <= 2,
      {deep: {scrollTop: deepView.scrollTop, list: deepView.list}, open: {filters: v.filters, button: v.button, bar: v.bar, list: v.list, rowTops: v.rowTops, groups: v.groups}}]);
    await check('SBF-SAME-FILTERS-PHONE', async () => { const shown = await page.evaluate(() => window.SFH.shownOptions());
      return [v.filters.inBar && v.selects === oracle.options.length && JSON.stringify(shown) === JSON.stringify(oracle.options), {inBar: v.filters.inBar, shown, oracle: oracle.options}]; });
    // A second tap closes them: back at the top of the list, the bar its own height, and it stays (a tap is not a scroll).
    await tap(page); await wait(300);
    let w = await view(page);
    await check('SBF-CLOSES-ON-TAP-PHONE', async () => [w.filters.afterCrumb && !w.filters.inBar && w.button.expanded === 'false' && Math.abs(w.bar.height - deepView.bar.height) <= 1 && !w.bar.away && Math.abs(w.list.top - deepView.list.top) <= 2,
      {filters: w.filters, button: w.button, bar: w.bar, closedHeight: deepView.bar.height, list: w.list, was: deepView.list}]);
    // Open, the filters go with the bar: away while scrolling down, back (still open) on scrolling up.
    await tap(page);
    await page.evaluate(() => window.SFH.scrollBy(600, 6)); await settle(page); await wait(350);
    const away = await view(page);
    await page.evaluate(() => window.SFH.scrollBy(-120, 3)); await settle(page); await wait(350);
    const back = await view(page);
    await check('SBF-SLIDES-WITH-BAR-PHONE', async () => [away.bar.away && away.bar.bottom <= away.scrollerTop + 1 && away.filters.inBar && !back.bar.away && back.filters.inBar && back.button.expanded === 'true' && back.filters.top >= back.scrollerTop,
      {away: {bar: away.bar, filters: away.filters, scrollerTop: away.scrollerTop}, back: {bar: back.bar, filters: back.filters, button: back.button}}]);
    // Escape from inside the open filters closes them, focus to "Filters", and Search stays open.
    await page.evaluate(() => document.querySelector('.s14-page select[data-facet]').focus());
    await page.keyboard.press('Escape'); await settle(page); await wait(300);
    w = await view(page);
    await check('SBF-ESCAPE-CLOSES-PHONE', async () => [w.page && w.filters.afterCrumb && w.button && w.button.expanded === 'false' && w.active === 'button', {page: w.page, filters: w.filters, button: w.button, active: w.active}]);
    // A filter chosen inside the bar applies as at the top of the list, and the button says how many are on.
    await page.evaluate(() => document.activeElement && document.activeElement.blur());
    await tap(page);
    const first = await page.evaluate(() => { const s = document.querySelector('#sb15Bar select[data-facet]'); return s ? {facet: s.dataset.facet, value: s.options[1].value} : null; });
    if (first) { await page.selectOption('#sb15Bar select[data-facet="' + first.facet + '"]', first.value); await settle(page); await wait(400); }
    const filtered = await view(page);
    const want = first ? await page.evaluate(f => window.SFH.oracle('weapons', {[f.facet]: [f.value]}).total, first) : null;
    await check('SBF-FILTER-APPLIES-PHONE', async () => [!!first && filtered.count === want && filtered.count < oracle.total && filtered.button.text === 'Filters · 1' && /1/.test(filtered.button.label || '') && filtered.filters.inBar && filtered.button.expanded === 'true',
      {first, count: filtered.count, want, button: filtered.button, filters: filtered.filters}]);
    // Opening an entry closes them; Back returns to the list with the filter kept and the filters at its top.
    await page.evaluate(() => window.SFH.clickFirst()); await settle(page); await wait(400);
    const entry = await view(page);
    await page.locator('#sb15Bar button', {hasText: 'Back'}).click({timeout: 5000}).catch(() => {}); await settle(page); await wait(400);
    const returned = await view(page);
    await check('SBF-CLOSES-ON-ENTRY-PHONE', async () => [entry.detail && !entry.button && !entry.filters.inBar && !returned.detail && returned.filters.afterCrumb && returned.button && returned.button.text === 'Filters · 1' && returned.button.expanded === 'false' && returned.count === want,
      {entry: {detail: entry.detail, button: entry.button, filters: entry.filters}, returned: {filters: returned.filters, button: returned.button, count: returned.count}}]);
    // Straight from one list to another (as a link into Search can): they close, and are at the new list's top.
    await tap(page);
    const wasOpen = (await view(page)).filters.inBar;
    await go(page, '', 'advantages');
    const other = await view(page);
    await check('SBF-CLOSES-ON-LIST-CHANGE-PHONE', async () => [wasOpen && other.state.category === 'advantages' && other.filters.afterCrumb && !other.filters.inBar && other.button && other.button.expanded === 'false' && other.button.text === 'Filters',
      {wasOpen, state: other.state, filters: other.filters, button: other.button}]);
    await go(page, '', 'weapons');
    // "Clear filters" inside the bar clears them all, and the button's count with them.
    await page.evaluate(([f, v]) => window.__L5R_TEST__.FACETPAGE141.set(f, v), [first ? first.facet : '', first ? first.value : '']); await settle(page); await wait(300);
    await tap(page);
    await page.locator('#sb15Bar button', {hasText: 'Clear filters'}).click({timeout: 5000}).catch(() => {}); await settle(page); await wait(400);
    const cleared = await view(page);
    await check('SBF-CLEAR-PHONE', async () => [cleared.count === oracle.total && cleared.button && cleared.button.text === 'Filters' && Object.keys(cleared.state).length > 0,
      {count: cleared.count, total: oracle.total, button: cleared.button}]);
    // Home: Search's start, no Filters, the filters not left in the bar.
    await page.locator('#sb15Bar button', {hasText: 'Home'}).click({timeout: 5000}).catch(() => {}); await settle(page); await wait(500);
    const home = await view(page);
    await check('SBF-HOME-PHONE', async () => [home.state.category === null && !home.button && home.filters && !home.filters.inBar && JSON.stringify(home.inBar) === '["[box]"]', {state: home.state, inBar: home.inBar, filters: home.filters}]);
    await check('SBF-NOTHING-SAVED-PHONE', async () => { const after = await page.evaluate(() => window.SFH.data()); return [after === before, {same: after === before}]; });
    await check('SBF-NO-ERRORS-PHONE', async () => [errors.length === 0, errors]);
    await context.close();
    // ---------------- Laptop ----------------
    ({context, page, errors} = await open(browser, DEVICES.LAPTOP));
    await go(page, '', 'advantages');
    await deep(page);
    await tap(page);
    v = await view(page);
    await check('SBF-ALIGNED-LAPTOP', async () => [v.filters.inBar && oneRow(v) && Math.abs(v.filters.left - v.list.left) <= 1 && Math.abs(v.filters.right - v.list.right) <= 1 && !v.bar.away,
      {filters: v.filters, list: v.list, rowTops: v.rowTops}]);
    await check('SBF-NO-ERRORS-LAPTOP', async () => [errors.length === 0, errors]);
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
