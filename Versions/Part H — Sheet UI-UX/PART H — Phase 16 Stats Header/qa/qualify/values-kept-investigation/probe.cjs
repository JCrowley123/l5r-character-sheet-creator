// Values-kept investigation: does the test seam's applyData reach unit 16.10's wrapper (which ends "fresh")?
const {chromium} = require('playwright'), path = require('path'), fs = require('fs'), {pathToFileURL} = require('url');
const sheet = path.resolve(process.argv[2]);
const A03 = path.resolve(__dirname, '../../../../PART H — Phase 15 Implementation/Release 15a/A03 — Top-Aligned Columns and Compact Skill Cards/qa');
const FIX = JSON.parse(fs.readFileSync(path.join(A03, 'a03-fixtures.json'), 'utf8'));
(async () => {
  const b = await chromium.launch(); const c = await b.newContext(); const p = await c.newPage();
  await c.route(/^https:\/\/fonts\./, r => r.abort());
  await p.goto(pathToFileURL(sheet).href, {waitUntil: 'domcontentloaded'});
  await p.waitForFunction(() => window.__L5R_TEST__ && window.__L5R_TEST__.CL11 && window.__L5R_TEST__.CL11.ready && !document.getElementById('l5rSplash'));
  const r1 = await p.evaluate(d => { const T = window.__L5R_TEST__, S = T.SV1610;
    const out = {sv: !!S, freshBefore: S && S.fresh};
    T.CL11.close(); T.applyData(d); out.freshAfterSeamApply = S && S.fresh; out.currentId = window.currentId || null; return out; }, FIX.longSkills);
  const r2 = null;
  // One trusted tap after the seam load, then wait past AUTOSAVE_DELAY: does a first save happen?
  await p.reload({waitUntil: 'domcontentloaded'});
  await p.waitForFunction(() => window.__L5R_TEST__ && window.__L5R_TEST__.CL11 && window.__L5R_TEST__.CL11.ready && !document.getElementById('l5rSplash'));
  await p.evaluate(d => { const T = window.__L5R_TEST__; T.CL11.close(); T.applyData(d); }, FIX.longSkills);
  const note0 = await p.evaluate(() => 'givenSpellsNote' in window.__L5R_TEST__.collectData());
  await p.mouse.click(5, 300); await p.waitForTimeout(2500);
  const r3 = await p.evaluate(() => ({firstSaves: window.__L5R_TEST__.SV1610.firstSaves, note: 'givenSpellsNote' in window.__L5R_TEST__.collectData()}));
  console.log(JSON.stringify({r1, r2, note0, r3}));
  await b.close();
})();
