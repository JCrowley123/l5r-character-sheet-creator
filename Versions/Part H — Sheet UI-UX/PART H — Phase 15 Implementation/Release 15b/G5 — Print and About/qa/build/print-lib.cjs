'use strict';
// Release 15b group 5 (B12 browser print, B13 the colophon): what the nine units' harnesses share.
// A harness calls run(pins, body). body(T) opens the sheet with the dense test character (Release 15a A03's fixture, the
// one the board measured), imported through the sheet's own Import as a player would, and records checks with T.check.
// Every check id is pinned in the unit's expected-checks.json before the first run; a pinned check that never ran is a
// FAIL, and so is an unpinned one. Paper is the print as Chromium lays it out for A4 (printable width 703 px): print
// media at that width, between the sheet's own beforeprint and afterprint events, as page.pdf() fires them. T.pages()
// prints a real PDF and counts its pages. Usage of a harness: node <harness>.js <sheet.html>
const fs = require('fs'), path = require('path'), os = require('os'), {pathToFileURL} = require('url');
const {chromium} = require('playwright');
let V = __dirname; while (!fs.existsSync(path.join(V, 'BUILD-LEDGER.md'))) V = path.dirname(V);
const FIX = JSON.parse(fs.readFileSync(path.join(V, 'Part H — Sheet UI-UX', 'PART H — Phase 15 Implementation', 'Release 15a',
  'A03 — Top-Aligned Columns and Compact Skill Cards', 'qa', 'a03-fixtures.json'), 'utf8'));
const DEVICES = {PHONE: {viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true}, LAPTOP: {viewport: {width: 1440, height: 1000}}};
const settle = p => p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(r)))));
const wait = ms => new Promise(r => setTimeout(r, ms));

// Page-side helpers, installed once per page as window.H5.
function helpers() {
  const H = {};
  H.vis = e => { if (!e) return false; for (let n = e; n && n.nodeType === 1; n = n.parentElement) { const s = getComputedStyle(n); if (s.display === 'none' || s.visibility === 'hidden') return false; } const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  H.box = e => { const r = e.getBoundingClientRect(); return {left: Math.round(r.left), right: Math.round(r.right), top: Math.round(r.top + scrollY), width: Math.round(r.width), height: Math.round(r.height)}; };
  H.text = e => (e.innerText || e.textContent || '').replace(/\s+/g, ' ').trim();
  // A signature of where every matched element sits and how it looks, for "the screen is unchanged".
  H.sig = sel => [...document.querySelectorAll(sel)].map(e => { const s = getComputedStyle(e); const r = e.getBoundingClientRect();
    return [Math.round(r.left), Math.round(r.top + scrollY), Math.round(r.width), Math.round(r.height), s.display, s.visibility, s.color, s.gridTemplateColumns, s.padding, s.appearance].join('|'); });
  return H;
}

async function open(browser, device, mode) {
  const c = await browser.newContext(DEVICES[device]);
  const p = await c.newPage();
  p.errors = []; p.on('pageerror', e => p.errors.push(String(e)));
  p.on('dialog', d => d.accept().catch(() => {}));
  await p.goto(pathToFileURL(SHEET).href, {waitUntil: 'domcontentloaded'});
  await p.waitForFunction(() => window.__L5R_TEST__ && window.__L5R_TEST__.CL11 && window.__L5R_TEST__.CL11.ready, null, {timeout: 90000});
  await p.waitForFunction(() => !document.getElementById('l5rSplash'), null, {timeout: 60000});
  await p.evaluate(() => document.fonts.ready);
  const f = path.join(os.tmpdir(), `g5-harness-${process.pid}-${Date.now()}.json`);
  fs.writeFileSync(f, JSON.stringify(FIX.dense));
  await p.locator('#fileImport').setInputFiles(f);
  await p.waitForFunction(n => document.getElementById('f_name').value === n, FIX.dense.fields.f_name);
  await wait(500); fs.unlinkSync(f);
  if (mode) await p.evaluate(m => window.__L5R_TEST__.MODES12.set(m), mode);
  await p.evaluate('window.H5 = (' + helpers.toString() + ')()');
  await settle(p);
  p.device = device;
  return p;
}
// Paper: print media at the A4 printable width, after the sheet's beforeprint. screen() undoes it.
async function paper(p) {
  await p.setViewportSize({width: 703, height: 1000});
  await p.emulateMedia({media: 'print'});
  await p.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
  await settle(p);
}
async function screen(p) {
  await p.evaluate(() => window.dispatchEvent(new Event('afterprint')));
  await p.emulateMedia({media: null});
  await p.setViewportSize(DEVICES[p.device].viewport);
  await settle(p);
}
// A real print to A4; returns its page count.
async function pages(p) {
  const pdf = await p.pdf({format: 'A4'});
  return (pdf.toString('latin1').match(/\/Type\s*\/Page(?![s\w])/g) || []).length;
}
// The same reading with the unit's body class off and on (the class is the unit's whole effect). The class goes back
// only if the sheet had it: a sheet with the unit's switch off must stay without it, or every later reading would test
// the harness's class rather than the sheet's (found by qualification's variant discovery, 7 December 2026).
async function withoutClass(p, cls, read) {
  const had = await p.evaluate(c => { const h = document.body.classList.contains(c); document.body.classList.remove(c); return h; }, cls);
  await settle(p);
  try { return await read(); } finally { if (had) { await p.evaluate(c => document.body.classList.add(c), cls); await settle(p); } }
}

let SHEET = null;
async function run(pins, body) {
  SHEET = path.resolve(process.argv[2]);
  const seen = {};
  const set = (id, ok, detail) => {
    seen[id] = ok === true && seen[id] !== false;
    if (ok !== true) console.log('  detail ' + id + ': ' + JSON.stringify(detail === undefined ? ok : detail).slice(0, 2500));
  };
  const check = async (id, fn) => {
    try { const [ok, detail] = await fn(); set(id, ok, detail); }
    catch (e) { set(id, false, 'exception: ' + String(e && e.message || e).slice(0, 500)); }
  };
  const browser = await chromium.launch();
  try {
    await body({browser, open: (d, m) => open(browser, d, m), paper, screen, pages, withoutClass, check, settle, wait});
  } catch (e) {
    console.log('harness aborted: ' + String(e && e.stack || e).slice(0, 800));
  } finally { await browser.close(); }
  let passed = 0;
  for (const id of pins) { const ok = seen[id] === true; if (ok) passed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + (id in seen ? '' : ' (never ran)')); }
  const extra = Object.keys(seen).filter(id => !pins.includes(id));
  extra.forEach(id => console.log('FAIL ' + id + ' (not pinned)'));
  const total = pins.length + extra.length;
  console.log(`${passed}/${total} checks passed`);
  process.exit(passed === total ? 0 : 1);
}
module.exports = {run, DEVICES, FIX};
