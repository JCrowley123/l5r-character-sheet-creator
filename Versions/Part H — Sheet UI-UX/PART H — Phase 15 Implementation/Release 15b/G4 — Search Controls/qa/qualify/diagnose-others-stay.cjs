'use strict';
// Group 4 investigation probe (6 December 2026, Claude), after the first qualification chain stopped at the 4x CPU screen
// (200/201 leaves; B18.2's info-row-end-harness.js 10/11, IE-OTHERS-STAY-PHONE). It runs no checks and decides nothing.
// It repeats the failed check's steps with the harness's own setup (fixture, open, install, goTo, mode and settle, copied
// from B18.2's qa/info-row-end-harness.js unchanged, and the checks before it that leave the page where the failed one
// started), and records what the check could not show: for every move between pages, whether the carousel's whenSettled()
// resolved true (the track came to rest) or false (its own 2-second timeout), how long it took, where the track was when
// the check measured (scrollLeft against the destination slot), and where it was 2 seconds later with the page kept
// awake, with the measured i positions (IEH.stay()) at both moments.
//   node --require <navigation-budget> --require <splash-fast> [--require <cpu-throttle>] diagnose-others-stay.cjs <sheet.html> <label> <out.json> [first-on]
const path = require('path'), fs = require('fs'), os = require('os'), {pathToFileURL} = require('url');
const {chromium} = require('playwright');
const B182 = path.resolve(__dirname, '../../../B18.2 — The i at the End of Its Row/qa');
const INV = require(path.resolve(__dirname, '../../../B18 — One Name per Button Job/qa/inventory/fixtures.cjs'));
const sheet = path.resolve(process.argv[2]), label = process.argv[3] || 'probe', outFile = process.argv[4];
const DEVICES = {PHONE: {viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true}};
const settle = page => page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(r)))));
const wait = ms => new Promise(r => setTimeout(r, ms));
// The harness's install(), unchanged in what it measures (stay, mark, mode); the moved-i helpers it does not need are left out.
function install() {
  const H = {};
  H.entry = (list, name) => Array.from(document.querySelectorAll('#' + list + ' .entry')).find(d => d.querySelector('.en-name').value === name) || null;
  H.gap = (d, el) => { if (!d || !el) return null; const c = d.getBoundingClientRect(), r = el.getBoundingClientRect();
    let prev = el.previousElementSibling;
    while (prev && !(prev.getBoundingClientRect().width > 0)) prev = prev.previousElementSibling;
    const p = prev ? prev.getBoundingClientRect() : r;
    return {gap: Math.round(c.right - r.right), level: Math.round(Math.abs((r.top + r.bottom) / 2 - (p.top + p.bottom) / 2)), w: Math.round(r.width), h: Math.round(r.height)}; };
  H.tie = () => { const d = H.entry('advList', 'Kharmic Tie'); return H.gap(d, d && d.querySelector('.kt15-info')); };
  H.stay = () => ({skills: Array.from(document.querySelectorAll('#skillsBody .sk-info-btn')).slice(0, 3).map(b => Math.round(b.getBoundingClientRect().left)),
    anc: (() => { const b = document.getElementById('anc48Info'); return b ? Math.round(b.getBoundingClientRect().left) : null; })(),
    tie: H.tie()});
  H.mark = on => { document.body.classList.toggle('ie15-on', on); };
  H.mode = m => { window.__L5R_TEST__.MODES12.set(m); };
  H.track = () => { const t = document.getElementById('carTrack'), C = window.__L5R_CAROUSEL__, a = C.getActiveTab();
    return {scrollLeft: Math.round(t.scrollLeft), width: t.clientWidth, active: a && a.label}; };
  window.IEH = H;
}
function fixture(dir) {
  const f = INV.sessions(); f.fields.f_name = 'B18.2 build';
  const file = path.join(dir, 'b182.l5r.json'); fs.writeFileSync(file, JSON.stringify(f)); return {file, name: f.fields.f_name};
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
  return {context, page, errors};
}
const mode = async (page, m) => { await page.evaluate(m => window.IEH.mode(m), m); await settle(page); };
// The harness's goTo, with whenSettled()'s answer and its time recorded; the steps themselves are the same.
const moves = [];
const goTo = async (page, l) => {
  const from = await page.evaluate(() => window.IEH.track());
  const r = await page.evaluate(async l => { const C = window.__L5R_CAROUSEL__, t0 = performance.now(); C.goToTab(l); const settled = await C.whenSettled();
    return {settled, ms: Math.round(performance.now() - t0)}; }, l);
  await settle(page);
  const atCheck = await page.evaluate(() => ({track: window.IEH.track(), stay: window.IEH.stay()}));
  moves.push({to: l, from: from.active, settled: r.settled, settle_ms: r.ms, at_check: atCheck});
  return moves[moves.length - 1];
};
// Two seconds later, the page kept awake (a no-op every 250 ms, as G5's probe did), to see where the track came to rest.
const later = async (page, move) => {
  for (let i = 0; i < 8; i++) { await page.evaluate(() => 0); await wait(250); }
  move.two_s_later = await page.evaluate(() => ({track: window.IEH.track(), stay: window.IEH.stay()}));
};

(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'l5r-15b-g4-probe-'));
  const F = fixture(dir);
  const browser = await chromium.launch();
  const report = {label, sheet, rate: process.env.L5R_CPU_RATE || null, throttled: !!require.cache[Object.keys(require.cache).find(k => /cpu-throttle\.cjs$/.test(k)) || ''],
                  started_utc: new Date().toISOString()};
  try {
    const {context, page, errors} = await open(browser, DEVICES.PHONE, F);
    // Where the harness's checks before IE-OTHERS-STAY-PHONE leave the page: Manage, then Play, on Adv & Disadv.
    await mode(page, 'management'); await goTo(page, 'Adv & Disadv');
    await mode(page, 'play'); await goTo(page, 'Adv & Disadv');
    moves.length = 0;
    // IE-OTHERS-STAY-PHONE's steps: Manage; mark off, read the three pages; mark on, read them again.
    await mode(page, 'management');
    const read = async which => { const out = {}; for (const t of ['Skills', 'Clan & School', 'Adv & Disadv']) { const m = await goTo(page, t); m.read = which; Object.assign(out, m.at_check.stay); } return out; };
    // first-on (optional 5th argument): the first read is made with the mark on as well, to see whether the mark matters.
    const firstOn = process.argv[5] === 'first-on'; report.first_read_mark = firstOn ? 'on' : 'off';
    await page.evaluate(on => window.IEH.mark(on), firstOn); const off = await read(firstOn ? 'on (first)' : 'off');
    await page.evaluate(() => window.IEH.mark(true)); const on = await read('on');
    report.as_the_check_read = {off, on, same: JSON.stringify(off) === JSON.stringify(on)};
    report.moves = moves.slice();
    // Then each of the three pages again, read at the check's moment and again two seconds later.
    report.resting = [];
    for (const t of ['Skills', 'Clan & School', 'Adv & Disadv']) { const m = await goTo(page, t); await later(page, m); report.resting.push(m); }
    report.errors = errors;
    await context.close();
  } finally {
    await browser.close();
    fs.rmSync(dir, {recursive: true, force: true});
  }
  report.finished_utc = new Date().toISOString();
  const text = JSON.stringify(report, null, 2) + '\n';
  if (outFile) fs.writeFileSync(outFile, text);
  console.log(label + ': check would read ' + (report.as_the_check_read.same ? 'SAME' : 'DIFFERENT') + '; moves ' +
    report.moves.map(m => m.from + '->' + m.to + ' ' + (m.settled ? 'settled' : 'TIMED OUT') + ' ' + m.settle_ms + 'ms' +
      ' at ' + m.at_check.track.scrollLeft).join(' | '));
})().catch(e => { console.error(e); process.exit(1); });
