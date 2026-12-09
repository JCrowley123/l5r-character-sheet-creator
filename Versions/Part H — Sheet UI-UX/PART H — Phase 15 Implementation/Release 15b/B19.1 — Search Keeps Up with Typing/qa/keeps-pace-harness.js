'use strict';
// Release 15b, unit B19.1 (PART H PHASE 15.2.15.1): Search keeps up with typing (step 1 after Phase 15, the
// keystroke-speed fix agreed on 9 December 2026). Nothing on screen changes; the work per keystroke does.
//   node keeps-pace-harness.js <sheet.html>
// Every check id is pinned in expected-checks.json before the first run; a check that never ran is a FAIL.
// Oracles are independent of the unit:
// - the rows and count the list must show come from Search's own data: SEARCH14.query (Phase 14) for a plain list,
//   FACETS141.query (Phase 14.1) with the filters the filters page holds once a known filter applies or the list is
//   grouped, which is the rule the filters page draws by;
// - rows put into the page are counted from the page itself (a MutationObserver on Search's page);
// - layouts and style work inside a keystroke are counted from the browser's own timeline (the input event's dispatch);
// - the bar's place is B19's board words (flush with the panel's top and sides, nothing above it showing through), read
//   as B19's own harness reads it: scrolled down, then a little up, so the bar sits at the panel's top. Scrolling
//   does not measure the bar again, so the bar is where the keystroke (or the panel's resize) left it;
// - the results' place is B19's revision-1 words (typing opens the results at their top).
// The unit's own state is read only to say whether it is there (the seam) and, in one check, that the path under
// test was taken. Keys are real key presses into the box, as a person types.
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
  H.page = () => document.querySelector('.s14-page');
  H.scroller = () => { for (let n = H.page().parentElement; n; n = n.parentElement) { const y = getComputedStyle(n).overflowY; if (y === 'auto' || y === 'scroll') return n; } return null; };
  H.bar = () => document.getElementById('sb15Bar');
  H.open = async (text, category) => { await T().SEARCHPAGE14.open({text, category: category || null}); };
  H.filter = (id, v) => T().FACETPAGE141.set(id, v);
  // What Search's own data says the list shows now: rows in order (a group heading as "# name") and the count line.
  H.expected = () => {
    const st = T().SEARCHPAGE14.state(), chosen = T().FACETPAGE141.filters();
    const fq = T().FACETS141.query({text: st.text, category: st.category, filters: chosen, limit: st.limit});
    const facetDrawn = Object.keys(fq.filters).length > 0 || !!fq.grouped;
    const res = facetDrawn ? fq : T().SEARCH14.query({text: st.text, category: st.category, limit: st.limit});
    const rows = [];
    let last = [];
    res.results.forEach(r => {
      if (facetDrawn) (r.group || []).forEach((g, i) => { if (last[i] === g) return; last = last.slice(0, i).concat(g); rows.push('# ' + g); });
      rows.push(r.id);
    });
    const count = res.total === 0 ? 'No matches.' : res.total + (st.text ? (res.total === 1 ? ' match' : ' matches') : (res.total === 1 ? ' entry' : ' entries'));
    return {rows, count, facetDrawn, grouped: !!fq.grouped, total: res.total, text: st.text, category: st.category, filters: chosen};
  };
  // What the list shows now.
  H.shown = () => {
    const list = H.page().querySelector('[data-s14="list"]'), rows = [];
    list.querySelectorAll('.s141-group, .s14-row').forEach(n => rows.push(n.classList.contains('s14-row') ? n.dataset.id : '# ' + n.textContent));
    return {rows, count: H.page().querySelector('[data-s14="count"]').textContent, listShown: vis(list)};
  };
  // Rows put into Search's page since the last call (every row added, kept or not). The observer's own callback
  // receives the records at each microtask checkpoint, so it does the counting; added() takes what is still queued.
  H.tally = records => {
    for (const rec of records) for (const node of rec.addedNodes) {
      if (node.nodeType !== 1) continue;
      H.count += (node.matches('.s14-row') ? 1 : 0) + node.querySelectorAll('.s14-row').length;
    }
  };
  H.watch = () => {
    if (H.observer) H.observer.disconnect();
    H.count = 0;
    H.observer = new MutationObserver(H.tally);
    H.observer.observe(H.page(), {childList: true, subtree: true});
  };
  H.added = () => { H.tally(H.observer.takeRecords()); const n = H.count; H.count = 0; return n; };
  H.view = () => {
    const bar = H.bar(), sc = H.scroller();
    const sr = sc.getBoundingClientRect(), br = bar ? bar.getBoundingClientRect() : null;
    return {state: T().SEARCHPAGE14.state(), scrollTop: Math.round(sc.scrollTop), scrollHeight: sc.scrollHeight, clientHeight: sc.clientHeight,
      scroller: {top: Math.round(sr.top), left: Math.round(sr.left), right: Math.round(sr.left + sc.clientWidth)},
      bar: br && {top: Math.round(br.top), bottom: Math.round(br.bottom), left: Math.round(br.left), right: Math.round(br.right), away: bar.classList.contains('sb15-away')},
      box: document.getElementById('s14Input').value, boxFocused: document.activeElement === document.getElementById('s14Input')};
  };
  // What shows right under the panel's top edge at the left, middle and right: the bar, or something else.
  H.under = () => { const sc = H.scroller(), r = sc.getBoundingClientRect(), y = r.top + 2, bar = H.bar();
    return [r.left + 2, r.left + sc.clientWidth / 2, r.left + sc.clientWidth - 2].map(x => { const e = document.elementFromPoint(x, y); return e && bar && bar.contains(e) ? 'bar' : (e ? e.tagName.toLowerCase() + '.' + String(e.className).split(' ')[0] : null); }); };
  H.scrollBy = async (dy, steps) => { const sc = H.scroller(); for (let i = 0; i < steps; i++) { sc.scrollTop += dy / steps; await new Promise(r => setTimeout(r, 60)); } };
  H.scrollTo = async y => { const sc = H.scroller(); sc.scrollTop = y; await new Promise(r => setTimeout(r, 120)); return Math.round(sc.scrollTop); };
  // In one moment, with no frame between: the panel moved down and a letter typed (the input event Phase 14 listens to).
  H.scrollAndType = (y, letter) => { const sc = H.scroller(), box = document.getElementById('s14Input');
    sc.scrollTop = y; const at = Math.round(sc.scrollTop);
    box.value += letter; box.dispatchEvent(new Event('input', {bubbles: true})); return at; };
  H.unit = () => { const K = T().KP151; return K ? {on: K.on(), listsDrawnAgain: K.listsDrawnAgain} : null; };
  // The panel's paper changed (as a new look would change it); the bar is to take the panel's colour, as B19 draws it.
  H.paint = colour => { H.scroller().style.backgroundColor = colour; };
  H.colours = () => ({bar: getComputedStyle(H.bar()).backgroundColor, panel: getComputedStyle(H.scroller()).backgroundColor});
  H.data = () => JSON.stringify(T().collectData()) + '|' + JSON.stringify(Object.entries(localStorage).filter(([k]) => !/^l5r.*(search|library)/i.test(k)).sort());
  window.KPH = H;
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
const go = async (page, text, category) => { await page.evaluate(([t, c]) => window.KPH.open(t, c), [text, category]); await settle(page); await wait(400); };
const filter = async (page, id, v) => { await page.evaluate(([i, x]) => window.KPH.filter(i, x), [id, v]); await settle(page); await wait(200); };
const focusBox = async page => { await page.locator('#s14Input').focus(); await settle(page); };
// One key pressed into the box; then the rows put into the page for it, and what the list shows against the data.
async function key(page, k) {
  await page.keyboard.press(k); await settle(page); await wait(60);
  return page.evaluate(() => ({added: window.KPH.added(), shown: window.KPH.shown(), expected: window.KPH.expected()}));
}
const same = s => JSON.stringify(s.shown.rows) === JSON.stringify(s.expected.rows) && s.shown.count === s.expected.count && s.shown.listShown;
const rowsShown = s => s.shown.rows.filter(r => !r.startsWith('# ')).length;
const brief = s => ({text: s.expected.text, filters: s.expected.filters, added: s.added, shown: rowsShown(s), expectedRows: s.expected.rows.length,
  shownRows: s.shown.rows.length, firstDiff: s.shown.rows.findIndex((r, i) => r !== s.expected.rows[i]), count: s.shown.count, expectedCount: s.expected.count});
const view = page => page.evaluate(() => window.KPH.view());
const under = page => page.evaluate(() => window.KPH.under());
// After a key: scrolled down, then a little up (the bar back at the panel's top), then the bar and what shows under it.
async function stuck(page, down) {
  await page.evaluate(d => window.KPH.scrollBy(d, 6), down); await settle(page); await wait(300);
  await page.evaluate(() => window.KPH.scrollBy(-120, 3)); await settle(page); await wait(350);
  return {view: await view(page), under: await under(page)};
}
const flushOk = (v, u) => !!v.bar && !v.bar.away && Math.abs(v.bar.top - v.scroller.top) <= 1 && Math.abs(v.bar.left - v.scroller.left) <= 1 && Math.abs(v.bar.right - v.scroller.right) <= 1 && u.every(x => x === 'bar');
// Layouts the browser ran inside the input event of each key (the browser's own timeline).
async function layoutsWhileTyping(context, page, keys) {
  const cdp = await context.newCDPSession(page);
  const events = [];
  cdp.on('Tracing.dataCollected', d => events.push(...d.value));
  const done = new Promise(r => cdp.on('Tracing.tracingComplete', r));
  await cdp.send('Tracing.start', {categories: 'devtools.timeline,disabled-by-default-devtools.timeline', transferMode: 'ReportEvents'});
  for (const k of keys) { await page.keyboard.press(k); await settle(page); await wait(60); }
  await cdp.send('Tracing.end'); await done; await cdp.detach();
  const inputs = events.filter(e => e.ph === 'X' && e.name === 'EventDispatch' && e.args && e.args.data && e.args.data.type === 'input');
  const inside = e => inputs.some(d => d.pid === e.pid && d.tid === e.tid && e.ts >= d.ts && e.ts <= d.ts + d.dur);
  const count = name => events.filter(e => e.name === name && (e.ph === 'X' || e.ph === 'B') && inside(e)).length;
  return {inputs: inputs.length, layouts: count('Layout'), styleRecalcs: count('UpdateLayoutTree')};
}

(async () => {
  const browser = await chromium.launch();
  const allErrors = [];
  try {
    // ---------------- Phone ----------------
    let {context, page, errors} = await open(browser, DEVICES.PHONE);
    await check('KP-SEAM', async () => {
      const s = await page.evaluate(() => ({unit: !!window.__L5R_TEST__.KP151, enabled: window.__L5R_TEST__.SEARCH_KEEPS_PACE_ENABLED, bar: !!(window.__L5R_TEST__.SB15 && window.__L5R_TEST__.SB15.installed)}));
      return [s.unit && s.enabled === true && s.bar, s];
    });
    const before = await page.evaluate(() => window.KPH.data());

    // A filtered list, typed key by key: Spells with Fire, then Techniques with Rank 2 (the keystroke check's own lists).
    await go(page, '', 'spells'); await filter(page, 'element', 'Fire'); await focusBox(page);
    await page.evaluate(() => window.KPH.watch());
    const fire = [];
    for (const k of ['t', 'h', 'e']) fire.push(await key(page, k));
    const grouped = [];
    for (let i = 0; i < 3; i++) grouped.push(await key(page, 'Backspace'));
    await go(page, '', 'techniques'); await filter(page, 'rank', '2'); await focusBox(page);
    await page.evaluate(() => window.KPH.watch());
    const rank2 = [];
    for (const k of ['t', 'h']) rank2.push(await key(page, k));
    await check('KP-FILTERED-RESULTS-AS-THE-DATA', async () => {
      const steps = fire.concat(rank2);
      return [steps.every(s => same(s) && s.expected.facetDrawn && !s.expected.grouped) && steps.some(s => rowsShown(s) > 0), steps.map(brief)];
    });
    await check('KP-GROUPED-LIST-AS-THE-DATA', async () => {
      const last = grouped[grouped.length - 1];
      return [grouped.every(same) && last.expected.grouped && last.expected.text === '' && last.shown.rows.some(r => r.startsWith('# ')) && rowsShown(last) > 0, grouped.map(brief)];
    });
    await check('KP-EACH-ROW-DRAWN-ONCE', async () => {
      const steps = fire.concat(grouped, rank2);
      return [steps.every(s => s.added === rowsShown(s)) && steps.some(s => s.added > 0), steps.map(brief)];
    });

    // A plain list, typed key by key: Spells with no filter.
    await go(page, '', 'spells'); await focusBox(page);
    await page.evaluate(() => window.KPH.watch());
    const plain = [];
    for (const k of ['t', 'h', 'e']) plain.push(await key(page, k));
    await check('KP-UNFILTERED-RESULTS-AS-THE-DATA', async () => [plain.every(s => same(s) && !s.expected.facetDrawn) && plain.every(s => s.added === rowsShown(s)) && rowsShown(plain[0]) > 0, plain.map(brief)]);

    // A filter the filters page does not know: it applies to nothing, so the list is Search's own and must still show.
    await go(page, '', 'spells'); await filter(page, 'no-such-filter', 'x'); await focusBox(page);
    await page.evaluate(() => window.KPH.watch());
    const unitBefore = await page.evaluate(() => window.KPH.unit());
    const unknown = await key(page, 'a');
    const unitAfter = await page.evaluate(() => window.KPH.unit());
    await check('KP-UNKNOWN-FILTER-LIST-STILL-DRAWN', async () => {
      // With the unit there and on, the path under test (the list left to the filters page, which did not draw it) ran.
      const taken = !unitBefore || !unitBefore.on || unitAfter.listsDrawnAgain > unitBefore.listsDrawnAgain;
      return [same(unknown) && !unknown.expected.facetDrawn && rowsShown(unknown) > 0 && taken, {step: brief(unknown), unitBefore, unitAfter}];
    });

    // The results' place: scrolled down, a key opens them at their top; at the top they stay there; scrolled in the
    // same moment as a key, they still open at their top.
    await go(page, '', 'schools');
    const deep = await page.evaluate(() => window.KPH.scrollTo(900)); await settle(page); await wait(200);
    await focusBox(page);
    await page.keyboard.press('a'); await settle(page); await wait(200);
    const afterDeep = await view(page);
    await check('KP-TOP-WHEN-SCROLLED', async () => [deep >= 900 && afterDeep.box === 'a' && afterDeep.state.text === 'a' && afterDeep.scrollTop === 0, {deep, after: afterDeep}]);
    const stays = [];
    for (const k of ['k', 'o']) { await page.keyboard.press(k); await settle(page); await wait(120); stays.push(await view(page)); }
    await check('KP-TOP-STAYS-AT-TOP', async () => [stays.every(v => v.scrollTop === 0) && stays[1].state.text === 'ako', stays.map(v => ({text: v.state.text, scrollTop: v.scrollTop}))]);
    await go(page, '', 'schools'); await focusBox(page); await settle(page); await wait(200);
    const atTop = await view(page);
    const moved = await page.evaluate(() => window.KPH.scrollAndType(900, 'a'));
    await settle(page); await wait(200);
    const afterSame = await view(page);
    await check('KP-TOP-SCROLLED-IN-THE-SAME-MOMENT', async () => [atTop.scrollTop === 0 && moved >= 900 && afterSame.state.text === 'a' && afterSame.scrollTop === 0, {atTop: atTop.scrollTop, moved, after: afterSame}]);

    // No layout inside a keystroke, at the results' top, in the keystroke check's first list.
    await go(page, '', 'spells'); await filter(page, 'element', 'Fire'); await focusBox(page);
    const traced = await layoutsWhileTyping(context, page, ['t', 'h', 'e', 'Backspace']);
    console.log('  info timeline inside the four keys input events: ' + JSON.stringify(traced));
    await check('KP-NO-LAYOUT-WHILE-TYPING', async () => [traced.inputs === 4 && traced.layouts === 0 && traced.styleRecalcs === 0, traced]);

    // Turned on its side: the panel changes size, then a key; the bar is still flush.
    await page.setViewportSize({width: 812, height: 375}); await settle(page); await wait(400);
    await go(page, '', 'schools'); await focusBox(page);
    await page.keyboard.press('b'); await settle(page); await wait(300);
    let f = await stuck(page, 1200);
    await check('KP-FLUSH-AFTER-RESIZE-PHONE', async () => [flushOk(f.view, f.under) && f.view.scrollTop > 300 && f.view.state.text === 'b' && f.view.scroller.right === 812, f]);
    await page.setViewportSize(DEVICES.PHONE.viewport); await settle(page); await wait(300);

    const after = await page.evaluate(() => window.KPH.data());
    await check('KP-NOTHING-SAVED', async () => [before === after, {same: before === after}]);
    allErrors.push(...errors);
    await context.close();

    // ---------------- Laptop ----------------
    ({context, page, errors} = await open(browser, DEVICES.LAPTOP));
    await go(page, '', 'spells'); await filter(page, 'element', 'Fire'); await focusBox(page);
    const flush = [];
    for (const k of ['t', 'h', 'e']) { await page.keyboard.press(k); await settle(page); await wait(200); flush.push(await stuck(page, 600)); }
    await check('KP-BAR-FLUSH-AFTER-TYPING', async () => [flush.every(x => flushOk(x.view, x.under) && x.view.scrollTop > 100) && flush[2].view.state.text === 'the',
      flush.map(x => ({text: x.view.state.text, scrollTop: x.view.scrollTop, bar: x.view.bar, scroller: x.view.scroller, under: x.under}))]);
    await page.evaluate(() => window.KPH.paint('rgb(1, 2, 3)'));
    await page.keyboard.press('Backspace'); await settle(page); await wait(200);
    const colours = await page.evaluate(() => window.KPH.colours());
    await page.evaluate(() => window.KPH.paint(''));
    await check('KP-BAR-COLOUR-FOLLOWS', async () => [colours.panel === 'rgb(1, 2, 3)' && colours.bar === colours.panel, colours]);
    await page.setViewportSize({width: 1000, height: 800}); await settle(page); await wait(400);
    await go(page, '', 'schools'); await focusBox(page);
    await page.keyboard.press('c'); await settle(page); await wait(300);
    f = await stuck(page, 1200);
    await check('KP-FLUSH-AFTER-RESIZE-LAPTOP', async () => [flushOk(f.view, f.under) && f.view.scrollTop > 300 && f.view.state.text === 'c' && f.view.scroller.right === 1000, f]);
    allErrors.push(...errors);
    await check('KP-NO-ERRORS', async () => [allErrors.length === 0, allErrors]);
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
