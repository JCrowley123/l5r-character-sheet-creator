'use strict';
// Release 15b, unit B08 (PART H PHASE 15.2.17): "More filters" (group 4's board, cards "b08cost", "b08item" and
// "b08keep", approved on 5 December 2026; card "b08skill" answered "Keep Skill’s names as they are").
//   node more-filters-harness.js <sheet.html>
// Every check id is pinned in expected-checks.json before the first run; a check that never ran is a FAIL.
// Oracles are independent of the unit: the board's words (which filter goes into "More filters" in which list, the
// button's words "More filters ▾ / ▴ / · 1", "Item type: any", Skill's names unchanged, the top the same height),
// Phase 14.1's own facets (FACETS141.query: the options, their counts and the totals) and its filter labels, Search's
// own state (SEARCHPAGE14.state) and the saved character. The unit's own state is read only to say whether it is there
// (the seam). Controls are found by their words and roles, not by the unit's names. A tap is a click with no focus left
// on the button (as on an iPhone, where a tap does not focus a button). Search is opened on a blank sheet.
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
// The board's lists: the filters left in the first row, and the one moved into More filters (by its label).
const BOARD = {skills: [['Trait', 'Type'], []], advantages: [['Type'], ['Cost']], disadvantages: [['Type'], ['Value']], schools: [['Clan'], []],
  advanced: [['Clan', 'Type'], []], paths: [['Technique Rank'], []], techniques: [['School', 'Rank'], []], kata: [['Ring', 'Mastery'], []],
  kiho: [['Ring', 'Mastery', 'Type'], []], spells: [['Element', 'Mastery', 'Maho'], []], weapons: [['Skill'], ['Item type']], clans: [['Clan'], []],
  ancestors: [['Clan'], ['Cost']]};

function install() {
  const H = {};
  const T = () => window.__L5R_TEST__;
  const vis = e => !!e && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden';
  const rect = e => { const r = e.getBoundingClientRect(); return {top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left), right: Math.round(r.right), width: Math.round(r.width), height: Math.round(r.height)}; };
  const look = e => { const s = getComputedStyle(e); return {border: s.borderTopColor, shadow: s.boxShadow, font: s.fontFamily, size: s.fontSize}; };
  H.group = () => document.querySelector('.s14-page [role="group"][aria-label="Filters"]');
  H.more = () => { const g = H.group(); return g ? [...g.querySelectorAll('button')].find(b => /^More filters/.test(b.textContent.trim())) || null : null; };
  H.select = label => { const g = H.group(); return g ? [...g.querySelectorAll('select[data-facet]')].find(s => s.getAttribute('aria-label') === label) || null : null; };
  H.view = () => {
    const g = H.group(), m = H.more();
    const selects = g ? [...g.querySelectorAll('select[data-facet]')] : [];
    return {state: T().SEARCHPAGE14.state(), group: g && Object.assign(rect(g), {shown: vis(g)}),
      shown: selects.filter(vis).map(s => s.getAttribute('aria-label')), hidden: selects.filter(s => !vis(s)).map(s => s.getAttribute('aria-label')),
      selects: selects.map(s => Object.assign(rect(s), look(s), {label: s.getAttribute('aria-label'), shown: vis(s), value: s.value, options: [...s.options].map(o => o.textContent)})),
      more: m && vis(m) ? Object.assign(rect(m), look(m), {text: m.textContent.trim(), expanded: m.getAttribute('aria-expanded'), label: m.getAttribute('aria-label') || m.textContent.trim()}) : null,
      clear: vis(g && g.querySelector('button.s141-clear')), count: parseInt((document.querySelector('.s14-page [data-s14="count"]') || {}).textContent, 10),
      inBar: !!g && !!g.closest('#sb15Bar'), detail: vis(document.querySelector('.s14-detail'))};
  };
  // Phase 14.1's own answer: the total, and each facet's words as its select shows them.
  H.oracle = (category, filters) => {
    const res = T().FACETS141.query({category, filters: filters || {}, limit: 1});
    const out = {total: res.total, options: {}};
    res.facets.forEach(f => { out.options[f.id] = f.options.map(o => o.label + ' (' + o.count + ')'); out.options[f.id + ':values'] = f.options.map(o => o.value); });
    return out;
  };
  H.open = async (text, category) => { await T().SEARCHPAGE14.open({text, category: category || null}); };
  H.tapMore = () => { const b = H.more(); if (!b) return false; b.click(); if (document.activeElement === b) b.blur(); return true; };
  H.tapText = re => { const b = [...document.querySelectorAll('.s14-page button')].find(x => vis(x) && new RegExp(re).test(x.textContent.trim())); if (!b) return false; b.click(); if (document.activeElement === b) b.blur(); return true; };
  H.choose = (label, value) => { const s = H.select(label); if (!s) return false; s.value = value; s.dispatchEvent(new Event('change', {bubbles: true})); return true; };
  // Search's own "‹ All categories" (Phase 14), pressed as B19's Back presses it: the list changes without open().
  H.up = () => { const u = document.querySelector('.s14-page [data-s14="up"]'); if (!u) return false; u.click(); return true; };
  H.clickFirst = () => { const b = [...document.querySelectorAll('.s14-row')].find(x => x.getClientRects().length); if (!b) return false; b.click(); return true; };
  H.scroller = () => { for (let n = document.querySelector('.s14-page').parentElement; n; n = n.parentElement) { const y = getComputedStyle(n).overflowY; if (y === 'auto' || y === 'scroll') return n; } return null; };
  H.scrollBy = async (dy, steps) => { const sc = H.scroller(); for (let i = 0; i < steps; i++) { sc.scrollTop += dy / steps; await new Promise(r => setTimeout(r, 60)); } };
  H.keep = label => { window.__mfKept = H.select(label); return !!window.__mfKept; };
  H.same = label => window.__mfKept === H.select(label);
  H.data = () => JSON.stringify(T().collectData()) + '|' + JSON.stringify(Object.entries(localStorage).filter(([k]) => !/^l5r.*(search|library)/i.test(k)).sort());
  window.MFH = H;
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
const view = page => page.evaluate(() => window.MFH.view());
const tapMore = async page => { const ok = await page.evaluate(() => window.MFH.tapMore()); await settle(page); await wait(250); return ok; };
const go = async (page, text, category) => { await page.evaluate(([t, c]) => window.MFH.open(t, c), [text, category]); await settle(page); await wait(400); };
const choose = async (page, label, value) => { const ok = await page.evaluate(([l, v]) => window.MFH.choose(l, v), [label, value]); await settle(page); await wait(250); return ok; };
const near = (a, b) => Math.abs(a - b) <= 1;

(async () => {
  const browser = await chromium.launch();
  try {
    // ---------------- Phone ----------------
    let {context, page, errors} = await open(browser, DEVICES.PHONE);
    await check('MF-SEAM-PHONE', async () => {
      const s = await page.evaluate(() => ({seam: !!(window.__L5R_TEST__.MF17 && window.__L5R_TEST__.MF17.installed), enabled: window.__L5R_TEST__.MORE_FILTERS_ENABLED}));
      return [s.seam && s.enabled === true, s];
    });
    const before = await page.evaluate(() => window.MFH.data());
    // Advantages, shut: Type and "More filters ▾" side by side on the one row, in Cost's place; the top the same height.
    await go(page, '', 'advantages');
    let v = await view(page);
    await check('MF-FIRST-ROW-PHONE', async () => {
      const type = v.selects.find(s => s.label === 'Type');
      return [!!type && !!v.more && v.more.text === 'More filters ▾' && v.more.expanded === 'false' && JSON.stringify(v.shown) === '["Type"]' &&
        near(v.more.top, type.top) && near(v.more.height, type.height) && near(v.more.width, type.width) && v.group.height <= type.height + 1,
        {shown: v.shown, more: v.more, type, group: v.group}];
    });
    // Each list: the board's filters in the first row, the board's one in More filters, and no More filters elsewhere.
    const lists = {};
    for (const c of Object.keys(BOARD)) { await go(page, '', c); const w = await view(page); lists[c] = [w.shown, w.hidden, !!w.more]; }
    await check('MF-EACH-LIST-PHONE', async () => {
      const want = {}; Object.keys(BOARD).forEach(c => { want[c] = [BOARD[c][0], BOARD[c][1], BOARD[c][1].length > 0]; });
      return [JSON.stringify(lists) === JSON.stringify(want), {got: lists, want}];
    });
    // Tapped: "More filters ▴", and Cost under the row, a row of its own, with Phase 14.1's own options and counts.
    await go(page, '', 'advantages');
    await page.evaluate(() => window.MFH.keep('Cost'));
    await tapMore(page);
    v = await view(page);
    let oracle = await page.evaluate(() => window.MFH.oracle('advantages'));
    await check('MF-OPENS-PHONE', async () => {
      const cost = v.selects.find(s => s.label === 'Cost');
      return [!!cost && !!v.more && v.more.text === 'More filters ▴' && v.more.expanded === 'true' && cost.shown && cost.top >= v.more.bottom &&
        near(cost.left, v.group.left) && near(cost.right, v.group.right) && JSON.stringify(cost.options) === JSON.stringify(['Cost: any'].concat(oracle.options.cost)),
        {more: v.more, cost, group: v.group, oracle: oracle.options.cost}];
    });
    // The same select, moved, not copied: one Cost filter on the page, the one that was there before the tap, out of the
    // first row (tightened after run 1, which passed without the unit).
    await check('MF-ONE-SELECT-PHONE', async () => {
      const r = await page.evaluate(() => ({n: document.querySelectorAll('.s14-page select[data-facet="cost"]').length, same: window.MFH.same('Cost'),
        inGroup: !!window.MFH.select('Cost') && window.MFH.group().contains(window.MFH.select('Cost')),
        moved: !!window.MFH.select('Cost') && window.MFH.select('Cost').parentElement !== window.MFH.group()}));
      return [r.n === 1 && r.same && r.inGroup && r.moved, r];
    });
    // Card b08keep: Social with 3 points combine as today; the button counts the one on inside.
    await choose(page, 'Type', 'Social');
    await choose(page, 'Cost', '3');
    v = await view(page);
    oracle = await page.evaluate(() => window.MFH.oracle('advantages', {type: ['Social'], cost: ['3']}));
    await check('MF-COMBINE-COUNT-PHONE', async () => [v.count === oracle.total && oracle.total > 0 && v.more.text === 'More filters · 1 ▴' && v.selects.find(s => s.label === 'Cost').shown,
      {count: v.count, oracle: oracle.total, more: v.more && v.more.text}]);
    // Shut again: the count stays on the button, outlined as a select that is on.
    await tapMore(page);
    v = await view(page);
    await check('MF-SHUT-SHOWS-COUNT-PHONE', async () => {
      const type = v.selects.find(s => s.label === 'Type');
      return [v.more.text === 'More filters · 1 ▾' && /\b1 on\b/.test(v.more.label) && v.more.expanded === 'false' && JSON.stringify(v.hidden) === '["Cost"]' &&
        v.more.border === type.border && v.more.shadow === type.shadow && type.value === 'Social' && v.count === oracle.total,
        {more: v.more, type, hidden: v.hidden, count: v.count}];
    });
    // "Clear filters" clears all, the one inside More filters too.
    await page.evaluate(() => window.MFH.tapText('^Clear filters$')); await settle(page); await wait(250);
    v = await view(page);
    oracle = await page.evaluate(() => window.MFH.oracle('advantages'));
    await check('MF-CLEAR-PHONE', async () => {
      const type = v.selects.find(s => s.label === 'Type');
      return [v.count === oracle.total && v.selects.every(s => s.value === '') && v.more.text === 'More filters ▾' && v.more.border === type.border && v.more.shadow === type.shadow,
        {count: v.count, oracle: oracle.total, values: v.selects.map(s => s.value), more: v.more, type}];
    });
    // Weapons: Weapon or Arrow is "Item type", in More filters, with the same options and counts.
    await go(page, '', 'weapons');
    await tapMore(page);
    v = await view(page);
    oracle = await page.evaluate(() => window.MFH.oracle('weapons'));
    const item = v.selects.find(s => s.label === 'Item type');
    await choose(page, 'Item type', 'Arrow');
    const arrows = await view(page);
    const arrowOracle = await page.evaluate(() => window.MFH.oracle('weapons', {type: ['Arrow']}));
    await check('MF-ITEM-TYPE-PHONE', async () => [!!item && item.shown && JSON.stringify(item.options) === JSON.stringify(['Item type: any'].concat(oracle.options.type)) &&
      oracle.options['type:values'].indexOf('Arrow') >= 0 && arrows.count === arrowOracle.total && arrowOracle.total > 0 && arrows.more.text === 'More filters · 1 ▴',
      {item, oracle: oracle.options.type, count: arrows.count, total: arrowOracle.total, more: arrows.more && arrows.more.text}]);
    // Card b08skill: Skill's names as they are.
    await check('MF-SKILL-NAMES-KEPT-PHONE', async () => {
      const skill = v.selects.find(s => s.label === 'Skill');
      return [!!skill && skill.shown && JSON.stringify(skill.options) === JSON.stringify(['Skill: any'].concat(oracle.options.skill)), {skill, oracle: oracle.options.skill}];
    });
    // Open, it stays open while the list is redrawn (a filter chosen in the first row), and after an entry and Back.
    await choose(page, 'Item type', '');
    await choose(page, 'Skill', oracle.options['skill:values'][0]);
    const redrawn = await view(page);
    await page.evaluate(() => window.MFH.clickFirst()); await settle(page); await wait(400);
    const entry = await view(page);
    await page.evaluate(() => window.MFH.tapText('^‹ Back$')); await settle(page); await wait(400);
    const back = await view(page);
    await check('MF-STAYS-OPEN-ON-REDRAW-PHONE', async () => [redrawn.more && redrawn.more.expanded === 'true' && redrawn.shown.indexOf('Item type') >= 0 && entry.detail &&
      !back.detail && back.state.category === 'weapons' && back.more && back.more.expanded === 'true' && back.shown.indexOf('Item type') >= 0,
      {redrawn: redrawn.more, shown: redrawn.shown, entry: entry.detail, back: [back.state, back.more, back.shown]}]);
    // Another list; Search's start (its own "‹ All categories") and the same list again; or the same list opened afresh
    // (as a link into Search opens it): it starts shut each time.
    await go(page, '', 'ancestors');
    const other = await view(page);
    await tapMore(page);
    await page.evaluate(() => window.MFH.up()); await settle(page); await wait(400);
    const startView = await view(page);
    await page.click('.s14-cat[data-category="ancestors"]', {timeout: 5000}).catch(() => {}); await settle(page); await wait(400);
    const again = await view(page);
    await tapMore(page);
    await go(page, '', 'ancestors');
    const afresh = await view(page);
    await check('MF-SHUTS-ON-LIST-CHANGE-PHONE', async () => [other.more && other.more.expanded === 'false' && JSON.stringify(other.hidden) === '["Cost"]' &&
      startView.state.category === null && again.state.category === 'ancestors' && again.more && again.more.expanded === 'false' && JSON.stringify(again.hidden) === '["Cost"]' &&
      afresh.state.category === 'ancestors' && afresh.more && afresh.more.expanded === 'false' && JSON.stringify(afresh.hidden) === '["Cost"]',
      {other: [other.more, other.hidden], start: startView.state, again: [again.state, again.more, again.hidden], afresh: [afresh.more, afresh.hidden]}]);
    // With "Filters" in Search's bar (Release 15b B07): More filters works where the filters open, in the bar.
    const hasBarFilters = await page.evaluate(() => !!(window.__L5R_TEST__.SBF16 && window.__L5R_TEST__.SBF16.installed));
    if (hasBarFilters) {
      await go(page, '', 'advantages');
      await page.evaluate(() => window.MFH.scrollBy(2000, 10)); await settle(page); await wait(250);
      await page.evaluate(() => window.MFH.scrollBy(-100, 2)); await settle(page); await wait(450);
      await page.evaluate(() => window.MFH.tapText('^Filters\\b')); await settle(page); await wait(300);
      await tapMore(page);
      const inBar = await view(page);
      const barRect = await page.evaluate(() => { const r = document.getElementById('sb15Bar').getBoundingClientRect(); return {top: r.top, bottom: r.bottom}; });
      await check('MF-IN-SEARCH-BAR-PHONE', async () => {
        const cost = inBar.selects.find(s => s.label === 'Cost');
        return [inBar.inBar && !!cost && cost.shown && inBar.more.expanded === 'true' && cost.top >= inBar.more.bottom && cost.bottom <= barRect.bottom + 1,
          {inBar: inBar.inBar, cost, more: inBar.more, bar: barRect}];
      });
      await page.evaluate(() => window.MFH.tapText('^Filters\\b')); await settle(page); await wait(300);
    } else {
      await check('MF-IN-SEARCH-BAR-PHONE', async () => [true, 'no Filters in Search\'s bar in this build']);
    }
    await check('MF-NOTHING-SAVED-PHONE', async () => { const after = await page.evaluate(() => window.MFH.data()); return [after === before, {same: after === before}]; });
    await check('MF-NO-ERRORS-PHONE', async () => [errors.length === 0, errors]);
    await context.close();
    // ---------------- Laptop ----------------
    ({context, page, errors} = await open(browser, DEVICES.LAPTOP));
    await go(page, '', 'advantages');
    v = await view(page);
    await check('MF-FIRST-ROW-LAPTOP', async () => {
      const type = v.selects.find(s => s.label === 'Type');
      return [!!type && !!v.more && near(v.more.top, type.top) && near(v.more.width, type.width) && near(v.more.height, type.height) && v.more.height >= 44 &&
        v.more.font === type.font && v.more.size === '16px' && type.size === '16px' && v.group.height <= type.height + 1, {more: v.more, type, group: v.group}];
    });
    // By keyboard: Tab from Type reaches More filters, Enter opens it, Tab reaches Cost, Shift+Tab and Space shut it.
    await page.focus('.s14-page [role="group"][aria-label="Filters"] select[aria-label="Type"]');
    await page.keyboard.press('Tab');
    const k1 = await page.evaluate(() => document.activeElement === window.MFH.more());
    await page.keyboard.press('Enter'); await settle(page); await wait(200);
    const k2 = (await view(page)).more;
    await page.keyboard.press('Tab');
    const k3 = await page.evaluate(() => document.activeElement === window.MFH.select('Cost'));
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Space'); await settle(page); await wait(200);
    const k4 = await view(page);
    await check('MF-KEYBOARD-LAPTOP', async () => [k1 && k2 && k2.expanded === 'true' && k3 && k4.more.expanded === 'false' && JSON.stringify(k4.hidden) === '["Cost"]',
      {tabToMore: k1, enter: k2 && k2.expanded, tabToCost: k3, space: k4.more && k4.more.expanded}]);
    await check('MF-NO-ERRORS-LAPTOP', async () => [errors.length === 0, errors]);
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
