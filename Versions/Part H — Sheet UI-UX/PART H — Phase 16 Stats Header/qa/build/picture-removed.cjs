'use strict';
// Phase 16 (Part H), unit 16.9 (The Character Picture): how a save WITH a picture loads once the unit is removed (the
// owner asked for this to be checked at build, not assumed). Run it on a build without 16.9 (a removal-chain stage, or
// the scratch tree remove-phase.py leaves), or on one with the unit switched off (CHARACTER_PICTURE_ENABLED = false):
//   node picture-removed.cjs <sheet-without-16.9.html>
// Phone 390 x 844, Release 15a A03's dense test character imported twice through the sheet's own Import: once as it
// is, once carrying `characterPicture` (a JPEG the test browser draws). Read only.
const L = require('./lib.cjs');
const {fs, chromium, wait, mode, open} = L;
const sheet = process.argv[2];
if (!sheet || !fs.existsSync(sheet)) { console.error('usage: picture-removed.cjs <sheet-without-16.9.html>'); process.exit(2); }
const results = [];
const check = (id, ok, detail) => { results.push(ok); console.log((ok ? 'PASS ' : 'FAIL ') + id + (ok ? '' : ' ' + JSON.stringify(detail).slice(0, 400))); };
const importFixture = async (p, patch) => { const fx = L.fixtureFile('dense', patch); await p.locator('#fileImport').setInputFiles(fx.file);
  await p.waitForFunction(n => document.getElementById('f_name').value === n, fx.name); await wait(400); fs.unlinkSync(fx.file); };
const header = p => p.evaluate(() => { const r = e => { const q = e.getBoundingClientRect(); return [+q.x.toFixed(1), +q.y.toFixed(1), +q.width.toFixed(1), +q.height.toFixed(1)]; };
  return {top: r(document.getElementById('carTopbar')), stats: document.querySelector('.sh161-stats') ? r(document.querySelector('.sh161-stats')) : null,
    name: r(document.getElementById('headerName')), picture: !!document.getElementById('cp169Picture') || !!document.querySelector('.cp169')}; });
(async () => {
  const info = L.sheetInfo(sheet);
  console.log(`16.9 removed or switched off: ${info.file} ${info.sha256} ${info.bytes}`);
  const b = await chromium.launch();
  try {
    const {c, p} = await open(b, true, sheet, null);
    // Removed: no CP169 at all. Switched off: CP169 exists but never installed. Either way nothing of it is on the page.
    check('REMOVED-UNIT-ABSENT', await p.evaluate(() => !(window.__L5R_TEST__.CP169 && window.__L5R_TEST__.CP169.installed) &&
      !document.body.classList.contains('cp169-on') && !document.getElementById('cp169Picture')));
    const jpeg = await p.evaluate(() => { const c = document.createElement('canvas'); c.width = c.height = 160; const g = c.getContext('2d');
      g.fillStyle = 'rgb(200,40,40)'; g.fillRect(0, 0, 160, 160); return c.toDataURL('image/jpeg', 0.85); });
    for (const m of ['play', 'management']) {
      await importFixture(p, d => { d.fields.f_name = 'Kuni Plain'; }); await mode(p, m); const plain = await header(p);
      await importFixture(p, d => { d.fields.f_name = 'Kuni Pictured'; d.characterPicture = jpeg; }); await mode(p, m); const pictured = await header(p);
      check(`REMOVED-LOADS-WITH-NO-PICTURE-${m.toUpperCase()}`, !pictured.picture && JSON.stringify(plain.top) === JSON.stringify(pictured.top) &&
        JSON.stringify(plain.stats) === JSON.stringify(pictured.stats), {plain, pictured});
    }
    check('REMOVED-KEY-NOT-READ', !('characterPicture' in JSON.parse(await p.evaluate(() => window.__L5R_TEST__.CL11.snapshot()))));
    await p.evaluate(() => document.getElementById('btnSave').click()); await wait(800);
    const id = await p.evaluate(() => document.getElementById('charSelect').value);
    const s = await p.evaluate(id => JSON.parse(localStorage.getItem('l5r-sheet:local:l5r-char:' + id) || 'null'), id);
    check('REMOVED-NEXT-SAVE-DROPS-IT', !!s && s.fields.f_name === 'Kuni Pictured' && !('characterPicture' in s), s && s.fields.f_name);
    check('REMOVED-NO-ERRORS', p.errors.length === 0, p.errors);
    await c.close();
  } catch (e) { check('REMOVED-HARNESS-ERROR', false, String(e && e.stack || e).slice(0, 400)); }
  finally { await b.close(); }
  console.log(`${results.filter(Boolean).length}/${results.length} checks passed`);
  process.exit(results.every(Boolean) ? 0 : 1);
})();
