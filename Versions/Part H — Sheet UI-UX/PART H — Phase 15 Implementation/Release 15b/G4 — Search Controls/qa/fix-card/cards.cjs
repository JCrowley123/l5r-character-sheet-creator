'use strict';
// Release 15b group 4, the check-8 fix card (6 December 2026): the pictures and every value the card quotes.
// "Now" is the group's build (8968c117…f384, all four units, as on the previews the owner checked). Each "After" is a
// scratch copy from make_after.py with only that card's change, so each card shows one change:
//   card 1 (scroll)  : --no-focus  (the results open at their top);
//   card 2 (focus)   : --no-scroll (every letter goes in);
//   card 3 (filters) : --no-scroll (the list's filters are kept; it is the focus fix's way of leaving the entry).
// Nothing is edited in the live tree; the scratch pages are opened from files in the project's test browser.
// Usage: run.sh cards.cjs <now.html> <scroll-only.html> <focus-only.html> <out folder>
const fs = require('fs'), path = require('path'), crypto = require('crypto'), {pathToFileURL} = require('url');
const {chromium} = require('playwright');
const [nowFile, scrollFile, focusFile, outDir] = process.argv.slice(2).map(f => path.resolve(f));
fs.mkdirSync(outDir, {recursive: true});
const hash = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const PAGES = {now: nowFile, scroll: scrollFile, focus: focusFile};
const R = {captured_utc: new Date().toISOString(), pages: {}, cards: {}, measured: {}, errors: []};
for (const [k, f] of Object.entries(PAGES)) R.pages[k] = {file: path.basename(f), sha256: hash(f), bytes: fs.statSync(f).size};
const PHONE = {viewport: {width: 375, height: 812}, isMobile: true, hasTouch: true, deviceScaleFactor: 2};
const LAPTOP = {viewport: {width: 1440, height: 1000}, deviceScaleFactor: 2};
const settle = p => p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(r)))));
const wait = ms => new Promise(r => setTimeout(r, ms));
const place = (card, o) => { (R.cards[card] = R.cards[card] || {places: []}).places.push(o); return o; };

function helpers() {
  const H = {};
  H.scroller = () => { for (let n = document.querySelector('.s14-page').parentElement; n; n = n.parentElement) { const y = getComputedStyle(n).overflowY; if (y === 'auto' || y === 'scroll') return n; } return null; };
  H.open = c => window.__L5R_TEST__.SEARCHPAGE14.open({category: c, text: ''});
  H.scrollBy = async (dy, steps) => { const sc = H.scroller(); for (let i = 0; i < steps; i++) { sc.scrollTop += dy / steps; await new Promise(r => setTimeout(r, 50)); } };
  H.click = name => { const b = [...document.querySelectorAll('.s14-row')].find(x => x.querySelector('.s14-name').textContent === name); if (!b) return false; b.click(); return true; };
  H.choose = (facet, v) => { const s = document.querySelector('#s141Bar select[data-facet="' + facet + '"]'); s.value = v; s.dispatchEvent(new Event('change', {bubbles: true})); return s.value; };
  H.shown = n => !!n && !n.hidden && n.getClientRects().length > 0;
  H.where = () => {
    const sc = H.scroller(), st = window.__L5R_TEST__.SEARCHPAGE14.state(), s = sc.getBoundingClientRect();
    const bar = document.getElementById('sb15Bar'), barBottom = bar ? bar.getBoundingClientRect().bottom : s.top;
    const rows = [...document.querySelectorAll('.s14-row .s14-name')].filter(n => { const r = n.getBoundingClientRect(); return r.top >= barBottom - 2 && r.bottom <= s.bottom; }).map(n => n.textContent);
    const count = document.querySelector('[data-s14="count"]'), input = document.getElementById('s14Input'), f = document.querySelector('[data-sbf16="filters"]');
    const a = document.activeElement;
    return {category: st.category, text: st.text, detailId: st.detailId, scrollTop: Math.round(sc.scrollTop), max: sc.scrollHeight - sc.clientHeight,
      shownRows: rows, count: H.shown(count) ? count.textContent : null, countInView: H.shown(count) && count.getBoundingClientRect().top >= barBottom - 2,
      box: input.value, boxFocused: a === input, focus: a ? a.tagName + (a.id ? '#' + a.id : '') : null,
      filtersButton: H.shown(f) ? f.textContent : null};
  };
  H.ring = sel => { const n = document.querySelector(sel); if (n) n.classList.add('fx-ring'); return !!n; };
  if (!document.getElementById('fx-css')) { const s = document.createElement('style'); s.id = 'fx-css'; s.textContent = '.fx-ring{outline:3px solid #1d4fd6!important;outline-offset:2px}'; document.head.appendChild(s); }
  window.FX = H;
}

async function open(browser, laptop, file) {
  const c = await browser.newContext(laptop ? LAPTOP : PHONE);
  await c.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, r => r.abort('blockedbyclient'));
  const p = await c.newPage(); p.errors = []; p.on('pageerror', e => p.errors.push(String(e)));
  await p.goto(pathToFileURL(file).href, {waitUntil: 'domcontentloaded'});
  await p.waitForFunction(() => window.__L5R_TEST__ && window.__L5R_TEST__.CL11 && window.__L5R_TEST__.CL11.ready, null, {timeout: 60000});
  await p.waitForFunction(() => !document.getElementById('l5rSplash'), null, {timeout: 30000});
  await p.evaluate(helpers);
  return {c, p};
}
const shot = async (p, file) => { await settle(p); await wait(150); await p.screenshot({path: path.join(outDir, file)}); return file; };
async function tapBox(p) { await p.evaluate(() => FX.scrollBy(-60, 3)); await settle(p); await wait(300); await p.locator('#s14Input').click(); }

(async () => {
  const browser = await chromium.launch();
  const M = R.measured;
  try {
    // Card 1, phone: the owner's case. Schools, well down; Kakita Bushi's entry read part way down; "fire" in the box.
    // The word goes in at once (as all four letters did on the owner's iPhone), so only the scroll shows here.
    const c1p = place('b19top', {device: 'phone', name: 'Phone: in Kakita Bushi’s entry, read part way down, then “fire” in the box', figs: []});
    for (const [k, cls, cap] of [['now', 'now', 'Now'], ['scroll', 'after', 'After']]) {
      const {c, p} = await open(browser, false, PAGES[k]);
      await p.evaluate(() => FX.open('schools')); await settle(p); await wait(400);
      await p.evaluate(() => FX.scrollBy(2500, 10)); await wait(300);
      if (!await p.evaluate(() => FX.click('Kakita Bushi'))) R.errors.push('card 1 phone: no Kakita Bushi');
      await settle(p); await wait(400);
      await p.evaluate(() => FX.scrollBy(560, 6)); await wait(300);
      const inEntry = await p.evaluate(() => FX.where());
      await tapBox(p); await p.locator('#s14Input').fill('fire'); await settle(p); await wait(700);
      const w = await p.evaluate(() => FX.where());
      if (k === 'scroll') await p.evaluate(() => FX.ring('[data-s14="count"]'));
      await p.evaluate(() => document.activeElement && document.activeElement.blur());
      M['c1phone_' + k] = {inEntry, after: w};
      c1p.figs.push({cls, cap: k === 'now' ? 'Now: the end of the results' : 'After: the top of the results', file: await shot(p, 'c1-phone-' + k + '.png')});
      R.errors.push(...p.errors.map(e => 'card 1 phone ' + k + ': ' + e)); await c.close();
    }
    // Card 1, laptop: well down the Schools list, "fire" typed letter by letter in the bar's box.
    const c1l = place('b19top', {device: 'laptop', name: 'Laptop: well down the Schools list, then “fire” typed in the box', figs: []});
    for (const [k, cls] of [['now', 'now'], ['scroll', 'after']]) {
      const {c, p} = await open(browser, true, PAGES[k]);
      await p.evaluate(() => FX.open('schools')); await settle(p); await wait(400);
      await p.evaluate(() => FX.scrollBy(2560, 10)); await wait(300);
      const inList = await p.evaluate(() => FX.where());
      await tapBox(p); await p.keyboard.type('fire', {delay: 120}); await settle(p); await wait(700);
      const w = await p.evaluate(() => FX.where());
      if (k === 'scroll') await p.evaluate(() => FX.ring('[data-s14="count"]'));
      await p.evaluate(() => document.activeElement && document.activeElement.blur());
      M['c1laptop_' + k] = {inList, after: w};
      c1l.figs.push({cls, cap: k === 'now' ? 'Now: the end of the results' : 'After: the top of the results', file: await shot(p, 'c1-laptop-' + k + '.png')});
      R.errors.push(...p.errors.map(e => 'card 1 laptop ' + k + ': ' + e)); await c.close();
    }
    // Card 2, laptop: from an entry opened at the top of the Schools list (Akodo Bushi), "fire" typed letter by letter.
    // An entry near the list's top, so that leaving it lands at the top with or without card 1: only the focus shows.
    // (From Kakita Bushi, well down the list, the focus fix alone would return to the list's place: M.c2kakita.)
    const c2l = place('b19focus', {device: 'laptop', name: 'Laptop: in Akodo Bushi’s entry, then “fire” typed in the box', figs: []});
    for (const [k, cls] of [['now', 'now'], ['focus', 'after']]) {
      const {c, p} = await open(browser, true, PAGES[k]);
      await p.evaluate(() => FX.open('schools')); await settle(p); await wait(400);
      if (!await p.evaluate(() => FX.click('Akodo Bushi'))) R.errors.push('card 2: no Akodo Bushi');
      await settle(p); await wait(400);
      await p.locator('#s14Input').click(); await p.keyboard.type('fire', {delay: 120}); await settle(p); await wait(700);
      const w = await p.evaluate(() => FX.where());
      await p.evaluate(() => FX.ring('#s14Input'));
      M['c2laptop_' + k] = w;
      c2l.figs.push({cls, cap: k === 'now' ? 'Now: the box holds “f”' : 'After: the box holds “fire”', file: await shot(p, 'c2-laptop-' + k + '.png')});
      R.errors.push(...p.errors.map(e => 'card 2 laptop ' + k + ': ' + e)); await c.close();
    }
    // The focus fix alone, from Kakita Bushi well down the list: it leaves through the entry's Back, which returns to the
    // list's place, so without card 1 the results open at that place (here their end).
    {
      const {c, p} = await open(browser, true, PAGES.focus);
      await p.evaluate(() => FX.open('schools')); await settle(p); await wait(400);
      await p.evaluate(() => FX.scrollBy(2560, 10)); await wait(300);
      await p.evaluate(() => FX.click('Kakita Bushi')); await settle(p); await wait(400);
      await tapBox(p); await p.keyboard.type('fire', {delay: 120}); await settle(p); await wait(700);
      M.c2kakita = await p.evaluate(() => FX.where());
      R.errors.push(...p.errors.map(e => 'card 2 kakita: ' + e)); await c.close();
    }
    // Card 3, phone: Weapons with Skill Kenjutsu, Katana's entry, then "blade" in the box.
    const c3p = place('b19filters', {device: 'phone', name: 'Phone: Weapons with Skill Kenjutsu, in Katana’s entry, then “blade” in the box', figs: []});
    for (const [k, cls] of [['now', 'now'], ['focus', 'after']]) {
      const {c, p} = await open(browser, false, PAGES[k]);
      await p.evaluate(() => FX.open('weapons')); await settle(p); await wait(400);
      const chosen = await p.evaluate(() => FX.choose('skill', 'Kenjutsu')); await settle(p); await wait(300);
      const onList = await p.evaluate(() => FX.where());
      if (!await p.evaluate(() => FX.click('Katana'))) R.errors.push('card 3: no Katana');
      await settle(p); await wait(400);
      await tapBox(p); await p.locator('#s14Input').fill('blade'); await settle(p); await wait(700);
      await p.evaluate(() => document.activeElement && document.activeElement.blur());
      const w = await p.evaluate(() => FX.where());
      await p.evaluate(() => { FX.ring('[data-sbf16="filters"]'); FX.ring('[data-s14="count"]'); });
      M['c3phone_' + k] = {chosen, onList, after: w};
      c3p.figs.push({cls, cap: k === 'now' ? 'Now: the filter is cleared' : 'After: the filter is kept', file: await shot(p, 'c3-phone-' + k + '.png')});
      R.errors.push(...p.errors.map(e => 'card 3 phone ' + k + ': ' + e)); await c.close();
    }
    // Card 3's other side: a word outside the filter. On the list today, and from an entry after the fix, "yari" with
    // Kenjutsu chosen finds nothing until the filter is cleared.
    for (const k of ['now', 'focus']) {
      const {c, p} = await open(browser, false, PAGES[k]);
      await p.evaluate(() => FX.open('weapons')); await settle(p); await wait(400);
      await p.evaluate(() => FX.choose('skill', 'Kenjutsu')); await settle(p); await wait(300);
      await tapBox(p); await p.locator('#s14Input').fill('yari'); await settle(p); await wait(500);
      const onList = await p.evaluate(() => FX.where());
      await p.locator('#s14Input').fill(''); await settle(p);
      await p.evaluate(() => FX.click('Katana')); await settle(p); await wait(400);
      await tapBox(p); await p.locator('#s14Input').fill('yari'); await settle(p); await wait(700);
      M['c3yari_' + k] = {onList, fromEntry: await p.evaluate(() => FX.where())};
      R.errors.push(...p.errors.map(e => 'card 3 yari ' + k + ': ' + e)); await c.close();
    }
  } catch (e) { R.errors.push(String(e && e.stack || e)); }
  await browser.close();
  fs.writeFileSync(path.join(outDir, 'cards.json'), JSON.stringify(R, null, 1) + '\n');
  console.log(JSON.stringify(R.measured, null, 1));
  console.log('errors', R.errors.length, R.errors.join('\n'));
})().catch(e => { console.error(e); process.exit(1); });
