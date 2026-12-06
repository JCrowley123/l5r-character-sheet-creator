'use strict';
// Group 4 investigation probe 2 (6 December 2026, Claude), after the scoped proof of the corrected IE-OTHERS-STAY-PHONE
// wait failed 2/6 (others-stay-wait-validation/): the wait timed out at 30 s on the candidate and on group 3 as live,
// at normal speed and at 4x CPU. It runs no checks and decides nothing. With the harness's own setup (as
// diagnose-others-stay.cjs) it repeats the check's moves and, after each, samples on 40 frames the values the corrected
// wait tests: the active page's label and left edge, the track's left edge and scrollLeft, and the page's own position
// against the track's scroll (offsetLeft). Second form: the check's own order (mark off, then on) and 90 timed frames.
//   node --require <navigation-budget> --require <splash-fast> [--require <cpu-throttle>] diagnose-rest-wait.cjs <sheet.html> <label> <out.json>
const path = require('path'), fs = require('fs'), os = require('os'), {pathToFileURL} = require('url');
const {chromium} = require('playwright');
const INV = require(path.resolve(__dirname, '../../../B18 — One Name per Button Job/qa/inventory/fixtures.cjs'));
const sheet = path.resolve(process.argv[2]), label = process.argv[3] || 'probe', outFile = process.argv[4];
const DEVICES = {PHONE: {viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true}};
const settle = page => page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(r)))));
const wait = ms => new Promise(r => setTimeout(r, ms));
function fixture(dir) {
  const f = INV.sessions(); f.fields.f_name = 'B18.2 build';
  const file = path.join(dir, 'b182.l5r.json'); fs.writeFileSync(file, JSON.stringify(f)); return {file, name: f.fields.f_name};
}
(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'l5r-15b-g4-probe2-'));
  const F = fixture(dir);
  const browser = await chromium.launch();
  const report = {label, sheet, rate: process.env.L5R_CPU_RATE || null, started_utc: new Date().toISOString(), moves: []};
  try {
    const context = await browser.newContext(DEVICES.PHONE);
    await context.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, route => route.abort('blockedbyclient'));
    const page = await context.newPage();
    page.on('dialog', d => d.accept().catch(() => {}));
    await page.goto(pathToFileURL(sheet).href, {waitUntil: 'domcontentloaded'});
    await page.waitForFunction(() => window.__L5R_TEST__ && window.__L5R_TEST__.CL11 && window.__L5R_TEST__.CL11.ready);
    await page.waitForFunction(() => !document.getElementById('l5rSplash'));
    await page.locator('#fileImport').setInputFiles(F.file);
    await page.waitForFunction(n => document.getElementById('f_name').value === n, F.name);
    await wait(300);
    await page.evaluate(() => window.__L5R_TEST__.MODES12.set('management')); await settle(page);
    // The failed check's order: Manage, mark off, three pages; mark on, the same three (B18.2's own mark, body.ie15-on).
    const order = [['Adv & Disadv', null], ['Skills', false], ['Clan & School', false], ['Adv & Disadv', false], ['Skills', true], ['Clan & School', true], ['Adv & Disadv', true]];
    for (const [l, mark] of order) {
      if (mark !== null) await page.evaluate(m => document.body.classList.toggle('ie15-on', m), mark);
      const settled = await page.evaluate(async l => { const C = window.__L5R_CAROUSEL__, t = document.getElementById('carTrack'); window.__moveT0 = performance.now();
        C.goToTab(l); const ok = await C.whenSettled(); return {ok, ms: Math.round(performance.now() - window.__moveT0), scrollLeft: t.scrollLeft}; }, l);
      await settle(page);
      const samples = await page.evaluate(() => new Promise(resolve => {
        const out = [], t = document.getElementById('carTrack'), C = window.__L5R_CAROUSEL__;
        const one = () => { const a = C.getActiveTab(), p = a.panel, pr = p.getBoundingClientRect(), tr = t.getBoundingClientRect();
          out.push({t: Math.round(performance.now() - window.__moveT0), label: a.label, panelLeft: pr.left, trackLeft: tr.left, scrollLeft: t.scrollLeft});
          if (out.length < 90) requestAnimationFrame(one); else resolve(out); };
        requestAnimationFrame(one);
      }));
      // Runs of the same scrollLeft: [value, first frame's time, last frame's time, frames].
      const runs = []; for (const x of samples) { const r = runs[runs.length - 1]; if (r && r[0] === x.scrollLeft) { r[2] = x.t; r[3]++; } else runs.push([x.scrollLeft, x.t, x.t, 1]); }
      const distinct = Array.from(new Set(samples.map(s => JSON.stringify({label: s.label, panelLeft: s.panelLeft, scrollLeft: s.scrollLeft}))));
      // Then the corrected harness's own rest() wait, character for character, with a 5-second deadline and a count of
      // how often its predicate ran and what it last saw.
      await page.evaluate(() => { window.IEH = window.IEH || {}; window.IEH.restAt = null; window.__probeCalls = 0; window.__probeLast = null; });
      let waitResult;
      try {
        await page.waitForFunction(() => { window.__probeCalls++; const t = document.getElementById('carTrack'), p = window.__L5R_CAROUSEL__.getActiveTab().panel, s = t.scrollLeft;
          const on = Math.abs(p.getBoundingClientRect().left - t.getBoundingClientRect().left) < 0.5, steady = on && window.IEH.restAt === s;
          window.__probeLast = {on, s, restAt: window.IEH.restAt, steady};
          window.IEH.restAt = on ? s : null; return steady; }, null, {polling: 'raf', timeout: 5000});
        waitResult = 'resolved';
      } catch (e) { waitResult = 'threw: ' + String(e && e.message || e).slice(0, 200); }
      const seen = await page.evaluate(() => ({calls: window.__probeCalls, last: window.__probeLast, ieh: typeof window.IEH}));
      report.moves.push({to: l, mark, whenSettled: settled, frames: samples.length, runs, samples, rest_wait: waitResult, rest_wait_seen: seen});
      console.log(l + (mark === null ? '' : ' mark ' + (mark ? 'on' : 'off')) + ': settled ' + JSON.stringify(settled) + ' runs ' + JSON.stringify(runs) +
        ' | rest(): ' + (waitResult === 'resolved' ? 'resolved' : 'TIMED OUT') + ' ' + JSON.stringify(seen.last));
    }
    await context.close();
  } finally {
    await browser.close();
    fs.rmSync(dir, {recursive: true, force: true});
  }
  report.finished_utc = new Date().toISOString();
  if (outFile) fs.writeFileSync(outFile, JSON.stringify(report, null, 2) + '\n');
})().catch(e => { console.error(e); process.exit(1); });
