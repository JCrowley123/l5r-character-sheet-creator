'use strict';
// Release 15b, unit B16 (PART H PHASE 15.2.14): one link for a page range (group 3 board, card "b16", approved as shown
// on 30 November 2026).
//   node page-range-harness.js <sheet.html>
// Every check id is pinned in expected-checks.json before the first run; a check that never ran is a FAIL.
// Oracles are independent of the unit: the board's words ("pp.249-250 [not in Library]", spoken "Core Rulebook
// pp.249-250, not in your Library"; the tap asks the same question as before; the cited page stays the first; all 46
// ranges the board counted follow) and the Search records themselves. The unit's own state is read only to say whether
// it is there (the seam). Search is opened on a blank sheet with an empty Library.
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
const INSTIGATOR = {name: 'Scorpion Instigator', category: 'advanced', text: 'Instigator', cite: 'Core Rulebook pp.249-250'};
const WEAPONMASTER = {name: 'Scorpion Weaponmaster [Bushi]', category: 'paths', text: 'Weaponmaster'};

function install() {
  const H = {};
  const T = () => window.__L5R_TEST__;
  H.open = async (text, category) => { await T().SEARCHPAGE14.open({text, category: category || null}); };
  H.click = name => { const b = Array.from(document.querySelectorAll('.s14-row')).find(x => x.querySelector('.s14-name').textContent === name); if (!b) return false; b.click(); return true; };
  H.back = () => { const b = document.querySelector('[data-s14="back"]'); if (b) b.click(); };
  // How a citation node is drawn: its text, its links in order, and what follows the last link.
  H.drawn = node => {
    if (!node) return null;
    const links = Array.from(node.querySelectorAll('.l13-cite, .l13-nil-cite'));
    const last = links[links.length - 1];
    let after = '';
    for (let n = last ? last.nextSibling : null; n; n = n.nextSibling) after += n.textContent;
    return {text: node.textContent, linked: node.dataset.l13Linked === '1', links: links.map(a => ({cls: a.className, text: a.textContent, label: a.getAttribute('aria-label')})), after};
  };
  H.entrySource = () => H.drawn(document.querySelector('.s14-detail .s14-source'));
  H.rowSource = name => { const b = Array.from(document.querySelectorAll('.s14-row')).find(x => x.querySelector('.s14-name').textContent === name); return b ? H.drawn(b.querySelector('.s14-source')) : null; };
  H.cites = text => T().LIB13.citations(text).map(c => ({text: c.text, page: c.page, start: c.start, end: c.end, bookId: c.bookId}));
  // The board's count: every record citation and section note in Search naming a page range or a list of pages.
  H.ranges = () => {
    const S = T().SEARCH14, L = T().LIB13, RE = /pp?\.\s?\d{1,3}\s*([-–—]|,\s*|\band\b)\s*\d/;
    let ranges = 0, split = 0, whole = 0;
    const splits = [];
    S.query({text: '', limit: 100000}).results.forEach(s => {
      const rec = S.get(s.id);
      [rec.source].concat(...rec.sections.map(x => x.items.map(i => i.note))).filter(Boolean).forEach(t => {
        if (!RE.test(t)) return;
        ranges++;
        L.citations(t).forEach(c => {
          if (/^ ?[-–—] ?\d/.test(t.slice(c.end))) { split++; splits.push(t); }
          if (/[-–—] ?\d+$/.test(c.text)) whole++;
        });
      });
    });
    return {ranges, split, whole, splits: splits.slice(0, 8)};
  };
  H.dialog = () => { const d = document.querySelector('.l13-alert'); return d && d.getClientRects().length ? d.innerText : null; };
  H.notNow = () => { const b = Array.from(document.querySelectorAll('.l13-alert button')).find(x => /Not now/.test(x.textContent)); if (b) b.click(); return !!b; };
  H.data = () => JSON.stringify(T().collectData()) + '|' + JSON.stringify(Object.entries(localStorage).filter(([k]) => !/^l5r.*(search|library)/i.test(k)).sort());
  window.PRH = H;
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
const search = async (page, item) => { await page.evaluate(([t, c]) => window.PRH.open(t, c), [item.text, item.category]); await settle(page); await wait(150); };
const linked = (page, sel) => page.waitForFunction(s => { const n = document.querySelector(s); return n && n.dataset.l13Linked === '1'; }, sel, {timeout: 15000}).catch(() => null);
const entry = async (page, item) => {
  await search(page, item);
  const clicked = await page.evaluate(n => window.PRH.click(n), item.name); await settle(page);
  await linked(page, '.s14-detail .s14-source'); await settle(page);
  return {clicked, s: await page.evaluate(() => window.PRH.entrySource())};
};
const oneLink = (s, cite) => !!s && s.linked && s.text === cite && s.links.length === 1 && s.links[0].text === cite && s.after === '';

(async () => {
  const browser = await chromium.launch();
  try {
    // ---------------- Phone ----------------
    let {context, page, errors} = await open(browser, DEVICES.PHONE);
    await check('PR-SEAM-PHONE', async () => {
      const s = await page.evaluate(() => ({seam: !!(window.__L5R_TEST__.PR15 && window.__L5R_TEST__.PR15.installed), on: document.body.classList.contains('pr15-on'),
        enabled: window.__L5R_TEST__.PAGE_RANGE_LINK_ENABLED}));
      return [s.seam && s.on && s.enabled === true, s];
    });
    const before = await page.evaluate(() => window.PRH.data());
    await check('PR-PARSER-RANGES-PHONE', async () => {
      const got = await page.evaluate(() => [window.PRH.cites('Core Rulebook pp.249-250'), window.PRH.cites('Core Rulebook pp. 242–243'),
        window.PRH.cites('Cliff’s Edge Student, Book of Water pp.176-177')]);
      const want = [[{text: 'Core Rulebook pp.249-250', page: 249, start: 0, end: 24, bookId: got[0][0] && got[0][0].bookId}],
        [{text: 'Core Rulebook pp. 242–243', page: 242, start: 0, end: 25, bookId: got[1][0] && got[1][0].bookId}],
        [{text: 'Book of Water pp.176-177', page: 176, start: 22, end: 46, bookId: got[2][0] && got[2][0].bookId}]];
      return [JSON.stringify(got) === JSON.stringify(want) && got.every(g => g[0].bookId), {got, want}];
    });
    await check('PR-NOT-RANGES-PHONE', async () => {
      // One page, and a list of pages, stay as they were: the link is the citation as written up to its first page.
      const got = await page.evaluate(() => [window.PRH.cites('Core Rulebook p.249'), window.PRH.cites('Core Rulebook pp.249, 252'),
        window.PRH.cites('Core Rulebook p.249 and Core Rulebook p.252')].map(l => l.map(c => c.text)));
      const want = [['Core Rulebook p.249'], ['Core Rulebook pp.249'], ['Core Rulebook p.249', 'Core Rulebook p.252']];
      return [JSON.stringify(got) === JSON.stringify(want), {got, want}];
    });
    await check('PR-ALL-46-FOLLOW-PHONE', async () => {
      const r = await page.evaluate(() => window.PRH.ranges());
      return [r.ranges === 46 && r.split === 0 && r.whole > 0, r];
    });
    const shown = await entry(page, INSTIGATOR);
    await check('PR-ENTRY-LINK-PHONE', async () => {
      const s = shown.s;
      return [shown.clicked && oneLink(s, INSTIGATOR.cite) && /l13-nil-cite/.test(s.links[0].cls) &&
        s.links[0].label === INSTIGATOR.cite + ', not in your Library', shown];
    });
    await check('PR-TAP-ASKS-THE-SAME-PHONE', async () => {
      await page.click('.s14-detail .s14-source .l13-nil-cite'); await settle(page); await wait(200);
      const text = await page.evaluate(() => window.PRH.dialog());
      const closed = await page.evaluate(() => window.PRH.notNow()); await settle(page);
      return [!!text && text.includes('Core Rulebook is not in your Library') && text.includes('this link opens it at p.249.') && !/250/.test(text) && closed, {text, closed}];
    });
    await check('PR-SHELVED-OPENS-FIRST-PAGE-PHONE', async () => {
      // A book on the shelf (stood in for here: the shelf's own lookup answers for the Core Rulebook), drawn again,
      // and the link's tap captured: it opens the Core Rulebook at the first page.
      const r = await page.evaluate(async () => {
        const T = window.__L5R_TEST__, L = T.LIB13, P = T.LIBPAGE13;
        const bookFor = L.bookFor, offerOpen = P.offerOpen;
        const core = L.citations('Core Rulebook p.1')[0].bookId;
        let got = null;
        L.bookFor = id => id === core ? {id: 'test-shelf', bookId: core, name: 'Core Rulebook'} : bookFor.call(L, id);
        P.offerOpen = async c => { got = {text: c.text, page: c.page, bookId: c.bookId}; return true; };
        try {
          const node = document.querySelector('.s14-detail .s14-source');
          await P.linkSearch(document.querySelector('.s14-detail'));
          const drawn = window.PRH.drawn(node);
          const a = node.querySelector('.l13-cite');
          if (a) a.click();
          await new Promise(r => setTimeout(r, 50));
          return {drawn, got, core};
        } finally { L.bookFor = bookFor; P.offerOpen = offerOpen; }
      });
      const s = r.drawn;
      return [!!s && s.links.length === 1 && /l13-cite/.test(s.links[0].cls) && !/nil/.test(s.links[0].cls) && s.links[0].text === INSTIGATOR.cite && s.after === '' &&
        !!r.got && r.got.page === 249 && r.got.text === INSTIGATOR.cite && r.got.bookId === r.core, r];
    });
    await page.evaluate(() => window.PRH.back()); await settle(page);
    // The board's second range: Scorpion Weaponmaster's entry on a phone (a result row is a button, which the Library
    // never links, so the entry is where the range is drawn). Pinned as PR-ROW-LINK-PHONE until 5 December 2026.
    const wm = await entry(page, WEAPONMASTER);
    await check('PR-WEAPONMASTER-ENTRY-LINK-PHONE', async () => {
      const s = wm.s;
      return [wm.clicked && !!s && s.linked && s.links.length === 1 && s.links[0].text === s.text && /pp\.152\s?[-–]\s?153$/.test(s.text) && s.after === '', wm];
    });
    await check('PR-NOTHING-SAVED-PHONE', async () => { const after = await page.evaluate(() => window.PRH.data()); return [after === before, {same: after === before}]; });
    await check('PR-NO-ERRORS-PHONE', async () => [errors.length === 0, errors]);
    await context.close();
    // ---------------- Laptop ----------------
    ({context, page, errors} = await open(browser, DEVICES.DESKTOP));
    const wide = await entry(page, INSTIGATOR);
    await check('PR-ENTRY-LINK-DESKTOP', async () => [wide.clicked && oneLink(wide.s, INSTIGATOR.cite), wide]);
    await check('PR-NO-ERRORS-DESKTOP', async () => [errors.length === 0, errors]);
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
