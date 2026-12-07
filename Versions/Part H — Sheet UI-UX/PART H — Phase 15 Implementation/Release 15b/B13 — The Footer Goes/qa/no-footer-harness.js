'use strict';
// Release 15b, unit B13 (PART H PHASE 15.2.25): the footer goes (group 5's board, card "b13footer", approved on 7
// December 2026, with "Both just go" when About was left out).   node no-footer-harness.js <sheet.html>
// Oracles are the owner's words, the footer found by its own words ("Saved locally…", the build line): on the Background
// page, on screen and on paper, no copy of it shows; the page's own content above it still does; nothing else takes its
// place. The build line's element stays in the page (anything reading it still can). Without the unit a laptop shows
// both copies (run 1 expected one; corrected).
const L = require('../../G5 — Print and About/qa/build/print-lib.cjs');
const CLS = 'ft25-on';
L.run(require('./expected-checks.json'), async T => {
  for (const dev of ['LAPTOP', 'PHONE']) {
    const p = await T.open(dev, 'play');
    if (dev === 'LAPTOP') await T.check('FT-INSTALLED', async () => {
      const r = await p.evaluate(c => ({installed: !!(window.__L5R_TEST__.FT25 && window.__L5R_TEST__.FT25.installed), cls: document.body.classList.contains(c)}), CLS);
      return [r.installed && r.cls, r];
    });
    await p.evaluate(async () => { const C = window.__L5R_CAROUSEL__; C.goToTab('Background'); await C.whenSettled(); });
    await T.settle(p);
    const read = () => p.evaluate(() => {
      const words = [...document.querySelectorAll('body *')].filter(e => /^Saved locally to this character sheet tool/.test(H5.text(e)) && ![...e.children].some(c => /^Saved locally/.test(H5.text(c))));
      const page = document.querySelector('.car-page.is-active, .car-page[aria-hidden="false"]') || document.getElementById('car-panel-8');
      const last = [...page.querySelectorAll('.section')].filter(H5.vis).pop();
      return {copies: words.length, shown: words.filter(H5.vis).length, stamp: !!document.getElementById('buildStamp') && /build/.test(document.getElementById('buildStamp').textContent),
        lastSection: last ? H5.text(last.querySelector('h2') || last).slice(0, 30) : null};
    });
    const s = await read();
    await T.check('FT-NOT-ON-SCREEN-' + dev, async () => [s.copies === 2 && s.shown === 0 && s.stamp, s]);
    await T.check('FT-PAGE-CONTENT-STAYS-' + dev, async () => [!!s.lastSection, s]);
    await T.paper(p);
    const m = await read();
    await T.check('FT-NOT-ON-PAPER-' + dev, async () => [m.shown === 0 && !!m.lastSection, m]);
    await T.screen(p);
    if (dev === 'LAPTOP') {
      const without = await T.withoutClass(p, CLS, read);
      await T.check('FT-CLASS-IS-THE-CHANGE', async () => [without.shown >= 1, without]);
    }
    await T.check('FT-NO-ERRORS-' + dev, async () => [p.errors.length === 0, p.errors]);
  }
});
