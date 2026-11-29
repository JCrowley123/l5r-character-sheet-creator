'use strict';
// Release 15b, unit B18.4 (PART H PHASE 15.2.10.4): one look for Rank windows (the owner's device round, 27 November
// 2026; round-3 cards "unlucky", "imbalance" and "emptybar", approved as shown on 29 November 2026).
//   node rank-windows-harness.js <sheet.html>
// Every check id is pinned in expected-checks.json before the first run; a check that never ran is a FAIL.
// Oracles are independent of the unit: the cards' own words (the heading "Choose a Rank", "<name> — choose how many
// Ranks.", "Rank — 2 XP per rank" over the box, Unlucky's note, no note for Elemental Imbalance, its second step left as
// it is, the empty bar hidden until there is a message, "what you can choose, and what it costs, do not change");
// Perceived Honor's window, measured in the same page, for "matches Wealthy's and Perceived Honor's windows"; and the
// saved character for what is chosen. The unit's own state is read only to say whether it is there (the seam).
// Character: the B18 inventory's (qa/inventory/fixtures.cjs in B18's folder: Unlucky Rank 2), with Perceived Honor,
// Elemental Imbalance, Dependant and Antisocial added, opened by Import.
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
const UNLUCKY_NOTE = 'Once per session for each Rank, the GM may force a reroll of one of your rolls, keeping the second result.';
const LABEL = 'Rank — 2 XP per rank';
const NUMBER_MESSAGE = 'Enter a whole number of 1 or greater.';

function install() {
  const H = {};
  const $ = id => document.getElementById(id);
  H.entry = (list, name) => Array.from(document.querySelectorAll('#' + list + ' .entry')).find(d => d.querySelector('.en-name').value === name) || null;
  H.open = (list, name) => { H.entry(list, name).querySelector('.adv-config-btn').click(); };
  H.close = () => { if (getComputedStyle($('advConfigModalOverlay')).display !== 'none') $('advConfigX').click(); };
  const K = ['display', 'width', 'marginTop', 'marginBottom', 'paddingTop', 'paddingLeft', 'fontSize', 'fontWeight', 'fontFamily', 'lineHeight', 'textAlign',
    'textTransform', 'letterSpacing', 'color', 'borderTopWidth', 'borderTopStyle', 'borderTopColor', 'borderRadius', 'backgroundColor', 'boxSizing'];
  const style = el => { if (!el) return null; const s = getComputedStyle(el), o = {}; K.forEach(k => { o[k] = s[k]; }); o.h = Math.round(el.getBoundingClientRect().height); return o; };
  // The open window as a player meets it.
  H.window = () => {
    const g = $('advConfigGrid'), n = $('advConfigNote'), kids = Array.from(g.children);
    const label = g.querySelector('label'), input = g.querySelector('input');
    return {open: getComputedStyle($('advConfigModalOverlay')).display !== 'none', title: $('advConfigTitle').textContent, sub: $('advConfigSubtitle').textContent,
      kids: kids.map(k => k.tagName.toLowerCase()), label: label ? Array.from(label.childNodes).filter(x => x.nodeType === 3).map(x => x.nodeValue).join('').trim() : null,
      labelFor: label ? label.htmlFor : null, inputId: input ? input.id : null, type: input ? input.type : null, value: input ? input.value : null,
      focused: !!input && document.activeElement === input, options: Array.from(g.querySelectorAll('input[type=radio]')).map(r => r.value),
      note: n.textContent, noteShown: getComputedStyle(n).display !== 'none' && n.getBoundingClientRect().height > 0,
      button: $('advConfigConfirm').textContent, back: !!$('d45-back'), labelStyle: style(label), inputStyle: style(input)};
  };
  H.setValue = v => { const i = $('advConfigGrid').querySelector('input'); i.value = v; i.dispatchEvent(new Event('input', {bubbles: true})); };
  H.confirm = () => { $('advConfigConfirm').click(); };
  H.back = () => { $('d45-back').click(); };
  H.pick = () => { const r = Array.from($('advConfigGrid').querySelectorAll('input[type=radio]')).find(x => !x.disabled); r.click(); return r.value; };
  H.config = (list, name) => { const d = H.entry(list, name); try { return JSON.parse(d.dataset.advConfig || 'null'); } catch (e) { return 'bad'; } };
  H.mark = on => { document.body.classList.toggle('rw15-on', on); };
  H.mode = m => { window.__L5R_TEST__.MODES12.set(m); };
  window.RWH = H;
}
function fixture(dir) {
  const f = INV.sessions(); f.fields.f_name = 'B18.4 build';
  f.adv.push({name: 'Perceived Honor', cost: '2', desc: ''});
  f.disadv.push({name: 'Elemental Imbalance', cost: '2', desc: ''}, {name: 'Dependant', cost: '2', desc: ''}, {name: 'Antisocial', cost: '2', desc: ''});
  const file = path.join(dir, 'b184.l5r.json'); fs.writeFileSync(file, JSON.stringify(f)); return {file, name: f.fields.f_name};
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
  await page.evaluate(() => window.RWH.mode('management')); await settle(page);
  await page.evaluate(async () => { const C = window.__L5R_CAROUSEL__; C.goToTab('Adv & Disadv'); await C.whenSettled(); }); await settle(page);
  return {context, page, errors};
}
const act = async (page, fn, arg) => { const out = await page.evaluate(fn, arg); await settle(page); await wait(120); return out; };
const look = page => page.evaluate(() => window.RWH.window());
const noStep = w => !/step \d+ of \d+/.test(w.title + ' ' + w.sub);

async function unluckyLook(page) {
  await act(page, () => window.RWH.open('disadvList', 'Unlucky'));
  const w = await look(page);
  await act(page, () => window.RWH.close());
  return [w.open && w.title === 'Choose a Rank' && w.sub === 'Unlucky — choose how many Ranks.' && noStep(w) && w.label === LABEL &&
    same(w.kids, ['label', 'input']) && w.labelFor === w.inputId && w.type === 'number' && w.value === '2' && w.focused &&
    w.note === UNLUCKY_NOTE && w.noteShown && w.button === 'Confirm', w];
}
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
// The label and the box look as Perceived Honor's do (the same computed styles), in the same order.
async function likePerceivedHonor(page) {
  await act(page, () => window.RWH.open('advList', 'Perceived Honor')); const ph = await look(page); await act(page, () => window.RWH.close());
  await act(page, () => window.RWH.open('disadvList', 'Unlucky')); const un = await look(page); await act(page, () => window.RWH.close());
  const diff = k => Object.keys(ph[k] || {}).filter(p => ph[k][p] !== (un[k] || {})[p]).map(p => p + ': ' + ph[k][p] + ' / ' + (un[k] || {})[p]);
  const d = {label: diff('labelStyle'), input: diff('inputStyle')};
  return [!!ph.labelStyle && !!un.labelStyle && d.label.length === 0 && d.input.length === 0 && same(ph.kids.slice(0, 2), un.kids) &&
    ph.title === un.title && ph.label === un.label, {d, ph: {kids: ph.kids, label: ph.label}, un: {kids: un.kids, label: un.label}}];
}

(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'l5r-b184-'));
  const F = fixture(dir);
  const browser = await chromium.launch();
  try {
    {
      const {context, page, errors} = await open(browser, DEVICES.PHONE, F);
      await check('RW-SEAM-PHONE', async () => {
        const r = await page.evaluate(() => { const T = window.__L5R_TEST__; return {rw: !!T.RW15 && T.RW15.installed === true && T.RW15.parts.window === true, on: T.RANK_WINDOWS_ALIKE_ENABLED, body: document.body.classList.contains('rw15-on')}; });
        return [r.rw && r.on === true && r.body, r];
      });
      await check('RW-UNLUCKY-LOOK-PHONE', () => unluckyLook(page));
      await check('RW-SAME-AS-PERCEIVED-HONOR-PHONE', () => likePerceivedHonor(page));
      await check('RW-UNLUCKY-REFUSES-BAD-PHONE', async () => {
        const before = await page.evaluate(() => window.RWH.config('disadvList', 'Unlucky'));
        await act(page, () => window.RWH.open('disadvList', 'Unlucky'));
        await act(page, () => { window.RWH.setValue('0'); window.RWH.confirm(); });
        const w = await look(page);
        await act(page, () => window.RWH.close());
        const after = await page.evaluate(() => window.RWH.config('disadvList', 'Unlucky'));
        return [w.open && w.note === NUMBER_MESSAGE && w.noteShown && same(before, after) && before && before.rank === 2, {w: {open: w.open, note: w.note, shown: w.noteShown}, before, after}];
      });
      await check('RW-UNLUCKY-SAVES-PHONE', async () => {
        await act(page, () => window.RWH.open('disadvList', 'Unlucky'));
        await act(page, () => { window.RWH.setValue('3'); window.RWH.confirm(); });
        const closed = !(await look(page)).open;
        const c = await page.evaluate(() => Object.assign({config: window.RWH.config('disadvList', 'Unlucky')}, {summary: (window.RWH.entry('disadvList', 'Unlucky').querySelector('.adv-config-row') || {}).textContent}));
        await act(page, () => window.RWH.open('disadvList', 'Unlucky'));
        const again = await look(page);
        await act(page, () => window.RWH.close());
        return [closed && c.config && c.config.rank === 3 && c.config.type === 'rankPick' && /^Rank 3 /.test((c.summary || '').trim()) && again.value === '3' && again.title === 'Choose a Rank',
          {closed, c, again: {value: again.value, title: again.title}}];
      });
      await check('RW-IMBALANCE-RANK-STEP-PHONE', async () => {
        await act(page, () => window.RWH.open('disadvList', 'Elemental Imbalance'));
        const w = await look(page);
        return [w.open && w.title === 'Choose a Rank' && w.sub === 'Elemental Imbalance — choose how many Ranks.' && noStep(w) && w.label === LABEL &&
          same(w.kids, ['label', 'input']) && w.type === 'number' && !w.noteShown && w.button === 'Next' && !w.back, w];
      });
      await check('RW-IMBALANCE-ELEMENT-STEP-PHONE', async () => {
        await act(page, () => { window.RWH.setValue('1'); window.RWH.confirm(); });
        const two = await look(page);
        await act(page, () => window.RWH.back());
        const backAgain = await look(page);
        await act(page, () => window.RWH.confirm());
        const element = await act(page, () => window.RWH.pick());
        await act(page, () => window.RWH.confirm());
        const closed = !(await look(page)).open;
        const c = await page.evaluate(() => window.RWH.config('disadvList', 'Elemental Imbalance'));
        // The second step is left as it is (its heading and step count), without the empty bar.
        return [two.title === 'Elemental Imbalance' && /step 2 of 2$/.test(two.sub) && two.options.length >= 4 && !two.noteShown && two.back &&
          backAgain.title === 'Choose a Rank' && backAgain.value === '1' && closed && c && c.rank === 1 && c.element === element,
          {two: {title: two.title, sub: two.sub, options: two.options, note: two.noteShown, back: two.back}, backAgain: {title: backAgain.title, value: backAgain.value}, closed, c}];
      });
      await check('RW-EMPTY-BAR-GONE-PHONE', async () => {
        await act(page, () => window.RWH.open('disadvList', 'Dependant'));
        const dep = await look(page);
        await act(page, () => window.RWH.confirm());
        const message = await look(page);
        await act(page, () => window.RWH.close());
        await act(page, () => window.RWH.open('disadvList', 'Antisocial'));
        const anti = await look(page);
        await act(page, () => window.RWH.close());
        // Their own headings are unchanged; the bar is hidden while empty and shows the message when there is one.
        return [dep.title === 'Dependant' && /step 1 of 1$/.test(dep.sub) && !dep.noteShown && message.open && message.note === NUMBER_MESSAGE && message.noteShown &&
          anti.title === 'Antisocial' && /step 1 of 1$/.test(anti.sub) && !anti.noteShown,
          {dep: {title: dep.title, sub: dep.sub, shown: dep.noteShown}, message: {note: message.note, shown: message.noteShown}, anti: {title: anti.title, sub: anti.sub, shown: anti.noteShown}}];
      });
      await check('RW-OTHER-WINDOWS-UNCHANGED-PHONE', async () => {
        // Luck's window keeps its Rank cards; Perceived Honor's and Wealthy's keep their own label and box, styled the
        // same with and without the page's mark.
        await act(page, () => window.RWH.open('advList', 'Luck'));
        const luck = await page.evaluate(() => ({title: document.getElementById('advConfigTitle').textContent, cards: document.querySelectorAll('#advConfigGrid .affinity-pick-item').length}));
        await act(page, () => window.RWH.close());
        const read = async name => { await act(page, n => window.RWH.open('advList', n), name); const w = await look(page); await act(page, () => window.RWH.close()); return w; };
        const on = {ph: await read('Perceived Honor'), we: await read('Wealthy')};
        await page.evaluate(() => window.RWH.mark(false));
        const off = {ph: await read('Perceived Honor'), we: await read('Wealthy')};
        await page.evaluate(() => window.RWH.mark(true));
        const pick = w => [w.title, w.sub, w.label, w.labelStyle, w.inputStyle, w.noteShown];
        return [luck.title === 'Choose a Rank' && luck.cards === 3 && same(pick(on.ph), pick(off.ph)) && same(pick(on.we), pick(off.we)) && on.we.label === 'Rank — 1 XP per rank',
          {luck, on: {ph: on.ph.label, we: on.we.label}}];
      });
      await check('RW-NO-ERRORS-PHONE', async () => [errors.length === 0, errors]);
      await context.close();
    }
    {
      const {context, page, errors} = await open(browser, DEVICES.DESKTOP, F);
      await check('RW-UNLUCKY-LOOK-DESKTOP', () => unluckyLook(page));
      await check('RW-SAME-AS-PERCEIVED-HONOR-DESKTOP', () => likePerceivedHonor(page));
      await check('RW-NO-ERRORS-DESKTOP', async () => [errors.length === 0, errors]);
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
