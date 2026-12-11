'use strict';
// Release 15b, unit B08.1 (PART H PHASE 15.2.17.1): All, Clans or Families in Search's Clans & Families list (group 4's
// board, card "b08clans", with card "b08keep", approved on 5 December 2026).
//   node clans-families-harness.js <sheet.html>
// Every check id is pinned in expected-checks.json before the first run; a check that never ran is a FAIL.
// Oracles are independent of the unit: the board's words (three buttons, "All (93)", "Clans (25)", "Families (68)", at
// the start of the filters; opens on All; the Clan filter still narrows, the numbers follow it; "Clear filters" clears
// it), Search's own records and their types (SEARCH14.query, Phase 14) and Phase 14.1's own answer with no kind chosen
// (FACETS141.query: which entries a Clan filter and a text leave). The unit's own state is read only to say whether it
// is there (the seam). Controls are found by their words and roles, not by the unit's names. A tap is a click with no
// focus left on the button (as on an iPhone). Search is opened on a blank sheet.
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
  const ALL = 1000000;
  const vis = e => !!e && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden';
  const rect = e => { const r = e.getBoundingClientRect(); return {top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left), right: Math.round(r.right), width: Math.round(r.width), height: Math.round(r.height)}; };
  H.group = () => document.querySelector('.s14-page [role="group"][aria-label="Filters"]');
  H.show = () => { const g = H.group(); return g ? [...g.querySelectorAll('[role="group"]')].find(x => vis(x) && [...x.querySelectorAll('button')].some(b => /^All \(\d+\)$/.test(b.textContent.trim()))) || null : null; };
  H.kindButton = word => { const s = H.show(); return s ? [...s.querySelectorAll('button')].find(b => new RegExp('^' + word + ' \\(\\d+\\)$').test(b.textContent.trim())) || null : null; };
  H.clan = () => { const g = H.group(); return g ? [...g.querySelectorAll('select[data-facet]')].find(s => s.getAttribute('aria-label') === 'Clan') || null : null; };
  H.view = () => {
    const g = H.group(), s = H.show(), c = H.clan();
    const rows = [...document.querySelectorAll('.s14-list .s14-row')].filter(vis);
    return {state: T().SEARCHPAGE14.state(), group: g && vis(g) ? rect(g) : null, inBar: !!g && !!g.closest('#sb15Bar'),
      show: s ? Object.assign(rect(s), {first: !!g && g.firstElementChild === s, buttons: [...s.querySelectorAll('button')].map(b => Object.assign(rect(b),
        {text: b.textContent.trim(), pressed: b.getAttribute('aria-pressed'), bg: getComputedStyle(b).backgroundColor, font: getComputedStyle(b).fontFamily,
          cut: b.scrollWidth > b.clientWidth}))}) : null,
      clan: c ? Object.assign(rect(c), {value: c.value, font: getComputedStyle(c).fontFamily, options: [...c.options].map(o => o.textContent)}) : null,
      count: parseInt((document.querySelector('.s14-page [data-s14="count"]') || {}).textContent, 10), rows: rows.map(b => b.dataset.id),
      clear: vis(g && [...g.querySelectorAll('button')].find(b => b.textContent.trim() === 'Clear filters')), detail: vis(document.querySelector('.s14-detail'))};
  };
  // Search's own records of the list (Phase 14), with their types; Phase 14.1's answer for a Clan filter (no kind chosen).
  H.oracle = (text, clan) => {
    const recs = T().SEARCH14.query({category: 'clans', text: text || '', limit: ALL}).results;
    const keep = clan ? new Set(T().FACETS141.query({category: 'clans', text: text || '', filters: {clan: [clan]}, limit: ALL}).results.map(r => r.id)) : null;
    const hits = recs.filter(r => !keep || keep.has(r.id));
    const by = t => hits.filter(r => r.type === t).map(r => r.id);
    return {all: hits.length, Clan: by('Clan').length, Family: by('Family').length, ids: {Clan: by('Clan'), Family: by('Family')}};
  };
  // For each Clan option (by value), how many of a kind's entries it would leave (Phase 14.1's answer, no kind chosen).
  H.clanCounts = (text, kind) => {
    const opts = T().FACETS141.query({category: 'clans', text: text || '', limit: 0}).facets.find(f => f.id === 'clan').options;
    const types = {}; T().SEARCH14.query({category: 'clans', text: '', limit: ALL}).results.forEach(r => { types[r.id] = r.type; });
    return opts.map(o => o.label + ' (' + T().FACETS141.query({category: 'clans', text: text || '', filters: {clan: [o.value]}, limit: ALL}).results.filter(r => types[r.id] === kind).length + ')');
  };
  H.open = async (text, category) => { await T().SEARCHPAGE14.open({text, category: category || null}); };
  H.tap = word => { const b = H.kindButton(word); if (!b) return false; b.click(); if (document.activeElement === b) b.blur(); return true; };
  H.tapText = re => { const b = [...document.querySelectorAll('.s14-page button')].find(x => vis(x) && new RegExp(re).test(x.textContent.trim())); if (!b) return false; b.click(); if (document.activeElement === b) b.blur(); return true; };
  H.chooseClan = value => { const s = H.clan(); if (!s) return false; s.value = value; s.dispatchEvent(new Event('change', {bubbles: true})); return true; };
  H.clickFirst = () => { const b = [...document.querySelectorAll('.s14-row')].find(x => x.getClientRects().length); if (!b) return false; b.click(); return true; };
  H.scroller = () => { for (let n = document.querySelector('.s14-page').parentElement; n; n = n.parentElement) { const y = getComputedStyle(n).overflowY; if (y === 'auto' || y === 'scroll') return n; } return null; };
  H.scrollBy = async (dy, steps) => { const sc = H.scroller(); for (let i = 0; i < steps; i++) { sc.scrollTop += dy / steps; await new Promise(r => setTimeout(r, 60)); } };
  H.data = () => JSON.stringify(T().collectData()) + '|' + JSON.stringify(Object.entries(localStorage).filter(([k]) => !/^l5r.*(search|library)/i.test(k)).sort());
  window.CFH = H;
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
const view = page => page.evaluate(() => window.CFH.view());
const tap = async (page, word) => { const ok = await page.evaluate(w => window.CFH.tap(w), word); await settle(page); await wait(250); return ok; };
const go = async (page, text, category) => { await page.evaluate(([t, c]) => window.CFH.open(t, c), [text, category]); await settle(page); await wait(400); };
const near = (a, b) => Math.abs(a - b) <= 1;
const words = (o, pressed) => ({texts: ['All (' + o.all + ')', 'Clans (' + o.Clan + ')', 'Families (' + o.Family + ')'], pressed});
const shows = (v, o, chosen) => !!v.show && JSON.stringify(v.show.buttons.map(b => b.text)) === JSON.stringify(words(o).texts) &&
  JSON.stringify(v.show.buttons.map(b => b.pressed)) === JSON.stringify(['All', 'Clans', 'Families'].map(w => w === chosen ? 'true' : 'false'));
const sameIds = (a, b) => a.length === b.length && a.slice().sort().join('|') === b.slice().sort().join('|');

(async () => {
  const browser = await chromium.launch();
  try {
    // ---------------- Phone ----------------
    let {context, page, errors} = await open(browser, DEVICES.PHONE);
    await check('CF-SEAM-PHONE', async () => {
      const s = await page.evaluate(() => ({seam: !!(window.__L5R_TEST__.CF171 && window.__L5R_TEST__.CF171.installed), enabled: window.__L5R_TEST__.CLANS_OR_FAMILIES_ENABLED}));
      return [s.seam && s.enabled === true, s];
    });
    const before = await page.evaluate(() => window.CFH.data());
    await go(page, '', 'clans');
    let v = await view(page);
    const all = await page.evaluate(() => window.CFH.oracle(''));
    // Three buttons at the start of the filters, a row of their own above the Clan filter, with the numbers they show.
    await check('CF-THREE-BUTTONS-PHONE', async () => [shows(v, all, 'All') && v.show.first && v.show.bottom <= v.clan.top && near(v.show.left, v.group.left) &&
      near(v.show.right, v.group.right) && v.show.buttons.every(b => b.height >= 44 && near(b.top, v.show.buttons[0].top)) && all.Clan > 0 && all.Family > 0,
      {show: v.show, clan: v.clan, group: v.group, oracle: words(all)}]);
    await check('CF-OPENS-ON-ALL-PHONE', async () => [v.count === all.all && !v.clear && v.clan.value === '', {count: v.count, all: all.all, clear: v.clear}]);
    // Families: only the Families, and the button chosen.
    await tap(page, 'Families');
    v = await view(page);
    await check('CF-FAMILIES-PHONE', async () => [shows(v, all, 'Families') && v.count === all.Family && v.rows.every(id => all.ids.Family.includes(id)) && v.rows.length > 0 && v.clear,
      {count: v.count, want: all.Family, buttons: v.show && v.show.buttons.map(b => [b.text, b.pressed]), strays: v.rows.filter(id => !all.ids.Family.includes(id)).slice(0, 5)}]);
    // Within Families, each Clan option counts the Families it would leave.
    const famCounts = await page.evaluate(() => window.CFH.clanCounts('', 'Family'));
    await check('CF-CLAN-COUNTS-WITHIN-KIND-PHONE', async () => [JSON.stringify(v.clan.options.slice(1)) === JSON.stringify(famCounts), {shown: v.clan.options.slice(1), want: famCounts}]);
    await tap(page, 'Clans');
    v = await view(page);
    await check('CF-CLANS-PHONE', async () => [shows(v, all, 'Clans') && v.count === all.Clan && v.rows.every(id => all.ids.Clan.includes(id)) && v.rows.length > 0,
      {count: v.count, want: all.Clan, buttons: v.show && v.show.buttons.map(b => [b.text, b.pressed])}]);
    // The Clan filter still narrows the list, and the buttons' numbers follow it.
    await tap(page, 'Families');
    const crab = await page.evaluate(() => window.CFH.oracle('', 'Crab'));
    await page.evaluate(() => window.CFH.chooseClan('Crab')); await settle(page); await wait(250);
    v = await view(page);
    await check('CF-CLAN-FILTER-NARROWS-PHONE', async () => [v.count === crab.Family && sameIds(v.rows, crab.ids.Family) && crab.Family > 0 && v.clan.value === 'Crab',
      {count: v.count, want: crab.Family, rows: v.rows}]);
    await check('CF-BUTTON-COUNTS-FOLLOW-PHONE', async () => [shows(v, crab, 'Families') && crab.all < all.all, {buttons: v.show && v.show.buttons.map(b => b.text), want: words(crab).texts}]);
    // Typed text: the numbers and the list follow it too.
    await page.evaluate(() => window.CFH.chooseClan('')); await settle(page); await wait(200);
    const input = await page.$('#s14Input');
    await input.fill('ka'); await settle(page); await wait(400);
    v = await view(page);
    const ka = await page.evaluate(() => window.CFH.oracle('ka'));
    await check('CF-TEXT-PHONE', async () => [v.state.text === 'ka' && shows(v, ka, 'Families') && v.count === ka.Family && sameIds(v.rows.slice(0, ka.Family), ka.ids.Family.slice(0, v.rows.length)) && ka.Family > 0,
      {text: v.state.text, buttons: v.show && v.show.buttons.map(b => b.text), want: words(ka).texts, count: v.count}]);
    await input.fill(''); await settle(page); await wait(400);
    // An entry opened and closed keeps the choice; "Clear filters" goes back to All.
    await page.evaluate(() => window.CFH.clickFirst()); await settle(page); await wait(400);
    const entry = await view(page);
    await page.evaluate(() => window.CFH.tapText('^‹ Back$')); await settle(page); await wait(400);
    v = await view(page);
    await check('CF-KEPT-AFTER-ENTRY-PHONE', async () => [entry.detail && !v.detail && shows(v, all, 'Families') && v.count === all.Family, {entry: entry.detail, buttons: v.show && v.show.buttons.map(b => [b.text, b.pressed]), count: v.count}]);
    await page.evaluate(() => window.CFH.tapText('^Clear filters$')); await settle(page); await wait(250);
    v = await view(page);
    await check('CF-CLEAR-PHONE', async () => [shows(v, all, 'All') && v.count === all.all && !v.clear && v.clan.value === '', {buttons: v.show && v.show.buttons.map(b => [b.text, b.pressed]), count: v.count}]);
    // Another list and back: it opens on All again.
    await tap(page, 'Clans');
    await go(page, '', 'schools');
    const schools = await view(page);
    const schoolsTotal = await page.evaluate(() => [window.__L5R_TEST__.FACETS141.query({category: 'schools', filters: {kind: ['Clan']}, limit: 0}).total,
      window.__L5R_TEST__.FACETS141.query({category: 'schools', limit: 0}).total]);
    await go(page, '', 'clans');
    v = await view(page);
    await check('CF-NEW-LIST-ALL-PHONE', async () => [shows(v, all, 'All') && v.count === all.all, {buttons: v.show && v.show.buttons.map(b => [b.text, b.pressed]), count: v.count}]);
    await check('CF-ONLY-CLANS-LIST-PHONE', async () => [!schools.show && schoolsTotal[0] === schoolsTotal[1], {show: !!schools.show, totals: schoolsTotal}]);
    // With "Filters" in Search's bar (Release 15b B07): the buttons work where the filters open, in the bar.
    const hasBarFilters = await page.evaluate(() => !!(window.__L5R_TEST__.SBF16 && window.__L5R_TEST__.SBF16.installed));
    if (hasBarFilters) {
      await page.evaluate(() => window.CFH.scrollBy(2000, 10)); await settle(page); await wait(250);
      await page.evaluate(() => window.CFH.scrollBy(-100, 2)); await settle(page); await wait(450);
      await page.evaluate(() => window.CFH.tapText('^Filters\\b')); await settle(page); await wait(300);
      await tap(page, 'Families');
      v = await view(page);
      await check('CF-IN-SEARCH-BAR-PHONE', async () => [v.inBar && shows(v, all, 'Families') && v.count === all.Family, {inBar: v.inBar, buttons: v.show && v.show.buttons.map(b => [b.text, b.pressed]), count: v.count}]);
      await page.evaluate(() => window.CFH.tapText('^Filters\\b')); await settle(page); await wait(300);
    } else {
      await check('CF-IN-SEARCH-BAR-PHONE', async () => [true, 'no Filters in Search\'s bar in this build']);
    }
    // The words fit, unclipped, on a 375 px and a 320 px phone.
    await go(page, '', 'clans');
    const fit375 = (await view(page)).show;
    await page.setViewportSize({width: 320, height: 700}); await settle(page); await wait(300);
    const fit320 = (await view(page)).show;
    await page.setViewportSize(DEVICES.PHONE.viewport); await settle(page); await wait(200);
    await check('CF-WORDS-FIT-PHONE', async () => [!!fit375 && !!fit320 && fit375.buttons.concat(fit320.buttons).every(b => !b.cut),
      {375: fit375 && fit375.buttons.map(b => [b.text, b.width, b.cut]), 320: fit320 && fit320.buttons.map(b => [b.text, b.width, b.cut])}]);
    await check('CF-NOTHING-SAVED-PHONE', async () => { const after = await page.evaluate(() => window.CFH.data()); return [after === before, {same: after === before}]; });
    await check('CF-NO-ERRORS-PHONE', async () => [errors.length === 0, errors]);
    await context.close();
    // ---------------- Laptop ----------------
    ({context, page, errors} = await open(browser, DEVICES.LAPTOP));
    await go(page, '', 'clans');
    v = await view(page);
    await check('CF-ROW-LAPTOP', async () => {
      const b = v.show && v.show.buttons;
      return [!!b && b.length === 3 && b.every(x => near(x.width, b[0].width) && x.height >= 44 && x.font === v.clan.font) && v.show.first &&
        near(v.show.left, v.group.left) && near(v.show.right, v.group.right) && b[0].bg !== b[1].bg && b[1].bg === b[2].bg,
        {show: v.show, clan: v.clan, group: v.group}];
    });
    // By keyboard: Tab reaches the buttons, Enter chooses one, and the focus stays on it after the list is redrawn.
    await page.evaluate(() => document.getElementById('s14Input').focus());
    let reached = null;
    for (let i = 0; i < 6 && !reached; i++) { await page.keyboard.press('Tab'); reached = await page.evaluate(() => { const a = document.activeElement; return a && /^Families \(\d+\)$/.test(a.textContent.trim()) ? a.textContent.trim() : null; }); }
    await page.keyboard.press('Enter'); await settle(page); await wait(250);
    const k = await page.evaluate(() => ({focus: document.activeElement && document.activeElement.textContent.trim(), pressed: document.activeElement && document.activeElement.getAttribute('aria-pressed')}));
    v = await view(page);
    await check('CF-KEYBOARD-LAPTOP', async () => [!!reached && /^Families/.test(k.focus) && k.pressed === 'true' && v.count === all.Family, {reached, k, count: v.count}]);
    // Fast enough to type in: each keystroke, with Families and a Clan chosen, under 50 ms on a 4x slower processor.
    await page.evaluate(() => window.CFH.chooseClan('Crab')); await settle(page); await wait(200);
    const cdp = await context.newCDPSession(page);
    await cdp.send('Emulation.setCPUThrottlingRate', {rate: 4});
    const ms = await page.evaluate(() => {
      const input = document.getElementById('s14Input'), times = [];
      for (const t of ['h', 'hi', 'hid', 'hi', 'h', '']) { const s = performance.now(); input.value = t; input.dispatchEvent(new Event('input', {bubbles: true})); times.push(performance.now() - s); }
      return times.map(t => Math.round(t * 10) / 10);
    });
    console.log('  times ' + JSON.stringify(ms));
    await cdp.send('Emulation.setCPUThrottlingRate', {rate: 1});
    await check('CF-KEYSTROKE-UNDER-50MS-LAPTOP', async () => [Math.max(...ms) < 50, ms]);
    await check('CF-NO-ERRORS-LAPTOP', async () => [errors.length === 0, errors]);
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
