'use strict';
// Chain 2's failure, CP169-FIRST-BLANK-SAVES-PICTURE at CPU x4: the same steps as that check (16.9's harness, the
// "first blank sheet whose first change is a picture" section), with times. When does 16.10's first save start and end,
// measured from the end of choosing, against the check's fixed 2,200 ms wait?
//   node probe.cjs <sheet.html>      (run with the suite's preloads; L5R_CPU_RATE for the slowdown)
const path = require('path');
const L = require(path.join(__dirname, '..', '..', 'build', 'lib.cjs'));
const sheet = path.resolve(process.argv[2]);
(async () => {
  const b = await L.chromium.launch();
  const {c, p} = await L.open(b, true, sheet, null); await L.mode(p, 'management'); await L.wait(400);
  await p.evaluate(() => { const S = window.__L5R_TEST__.SV1610, T = window.__L5R_TEST__; window.__probe = {arms: [], checks: []};
    const orig = S.check;
    S.check = async function(){ const r = {start: performance.now()}; window.__probe.checks.push(r);
      try { r.result = await orig.apply(this, arguments); } finally { r.end = performance.now(); } return r.result; };
    });
  const png = Buffer.from(await p.evaluate(() => { const c = document.createElement('canvas'); c.width = 300; c.height = 400;
    const g = c.getContext('2d'); [['rgb(200,40,40)', 0, 100], ['rgb(40,120,200)', 100, 200], ['rgb(40,160,60)', 300, 100]].forEach(([s, y, h]) => { g.fillStyle = s; g.fillRect(0, y, 300, h); });
    return c.toDataURL('image/png').split(',')[1]; }), 'base64');
  const t0 = await p.evaluate(() => performance.now());
  await p.locator('#cp169File').setInputFiles({name: 'tall.png', mimeType: 'image/png', buffer: png});
  await p.waitForFunction(() => { const T = window.__L5R_TEST__.CP169; return !!T.cropEl || !T.busy; }, null, {timeout: 15000});
  const tCrop = await p.evaluate(() => performance.now());
  if (await p.evaluate(() => !!window.__L5R_TEST__.CP169.cropEl)) { await L.wait(100); await p.locator('.cp169-crop-ok').click(); }
  const tOk = await p.evaluate(() => performance.now());
  await p.waitForFunction(() => !window.__L5R_TEST__.CP169.busy, null, {timeout: 10000}); await L.settle(p);
  const tChosen = await p.evaluate(() => performance.now());
  await L.wait(2200);
  const tCheck = await p.evaluate(() => performance.now());
  const atCheck = await p.evaluate(() => Object.keys(localStorage).filter(k => k.indexOf('l5r-sheet:local:l5r-char:') === 0).length);
  await L.wait(6000);
  const later = await p.evaluate(() => Object.keys(localStorage).filter(k => k.indexOf('l5r-sheet:local:l5r-char:') === 0).length);
  const pr = await p.evaluate(() => window.__probe);
  const rel = x => Math.round(x - tChosen);
  console.log(JSON.stringify({cpu: process.env.L5R_CPU_RATE || '1', chooseToCrop: Math.round(tCrop - t0), okToChosen: Math.round(tChosen - tOk),
    checkAt: rel(tCheck), savedAtCheck: atCheck, savedLater: later,
    checks: pr.checks.map(r => ({start: rel(r.start), end: r.end === undefined ? null : rel(r.end), took: r.end === undefined ? null : Math.round(r.end - r.start), result: r.result})),
    errors: p.errors}));
  await c.close(); await b.close();
})().catch(e => { console.log('PROBE-ERROR ' + e); process.exitCode = 2; });
