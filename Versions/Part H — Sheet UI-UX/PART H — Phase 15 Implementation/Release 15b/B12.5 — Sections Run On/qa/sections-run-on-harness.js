'use strict';
// Release 15b, unit B12.5 (PART H PHASE 15.2.23): sections run on (group 5's board, card "b12flow", approved on 7
// December 2026).   node sections-run-on-harness.js <sheet.html>
// Oracles are the board's words, read from the print's own rules for breaking pages: on paper a section may break across
// pages; one entry or table row, a Ring card or the Rings row, the Honour, Glory, Status and Taint boxes, a Combat panel,
// a spell-slot row, the Void Points and a field may not; a heading may not be left at a page's foot; and the dense
// character's real A4 print takes fewer pages than with sections kept whole (the board: 7 with every card, 8 today).
// Where the pages actually break is read from real PDFs by the group's keep check (G5's qa/build/keep-check.py).
const L = require('../../G5 — Print and About/qa/build/print-lib.cjs');
const CLS = 'ro23-on';
const WHOLE = ['.entry', 'tr', '.ring-card', '#ringsWrap', '.rank-block', '.cp7-card', '.field', '.combat-details', '.spell-slot-row', '.void-pts-block'];
L.run(require('./expected-checks.json'), async T => {
  for (const dev of ['LAPTOP', 'PHONE']) {
    const p = await T.open(dev, 'play');
    if (dev === 'LAPTOP') await T.check('RO-INSTALLED', async () => {
      const r = await p.evaluate(c => ({installed: !!(window.__L5R_TEST__.RO23 && window.__L5R_TEST__.RO23.installed), cls: document.body.classList.contains(c)}), CLS);
      return [r.installed && r.cls, r];
    });
    const read = () => p.evaluate(whole => {
      const style = (sel, prop) => [...new Set([...document.querySelectorAll(sel)].filter(H5.vis).map(e => getComputedStyle(e)[prop]))];
      return {sections: style('.section', 'breakInside'), whole: whole.map(s => [s, style(s, 'breakInside')]),
        headings: style('.section h2, .section h3, .combat-summary', 'breakAfter'), lists: style('#advList, #disadvList, .entry-list', 'breakBefore'),
        labels: style('.grid.g-2 > div > label', 'breakAfter')};
    }, WHOLE);
    const sOn = await read(), sOff = await T.withoutClass(p, CLS, read);
    await T.check('RO-SCREEN-UNCHANGED-' + dev, async () => [JSON.stringify(sOn) === JSON.stringify(sOff), {sOn, sOff}]);
    await T.paper(p);
    const m = await read();
    await T.check('RO-SECTIONS-MAY-BREAK-' + dev, async () => [JSON.stringify(m.sections) === '["auto"]', m.sections]);
    await T.check('RO-NOTHING-SPLIT-' + dev, async () => [m.whole.every(([s, v]) => v.length === 0 || (v.length === 1 && /^avoid/.test(v[0]))) &&
      m.whole.filter(([s, v]) => v.length).length >= 8, m.whole]);
    await T.check('RO-NO-HEADING-ALONE-' + dev, async () => [JSON.stringify(m.headings) === '["avoid-page"]' && JSON.stringify(m.lists) === '["avoid"]' && JSON.stringify(m.labels) === '["avoid"]', m]);
    await T.screen(p);
    if (dev === 'LAPTOP') {
      const withIt = await T.pages(p);
      const without = await T.withoutClass(p, CLS, () => T.pages(p));
      await T.check('RO-FEWER-PAGES', async () => [withIt < without, {with: withIt, without}]);
    }
    await T.check('RO-NO-ERRORS-' + dev, async () => [p.errors.length === 0, p.errors]);
  }
});
