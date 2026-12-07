'use strict';
// Release 15b, unit B12 (PART H PHASE 15.2.18): the Rings row fits the page (group 5's board, card "b12rings", approved
// on 7 December 2026).   node rings-fit-harness.js <sheet.html>
// Oracles are the board's words, not the unit's: on paper the page is no wider than A4's printable 703 px (wider, and the
// browser shrinks the whole print), the five Ring cards are equal and inside the Rings box, every trait name is whole on
// one line inside its card, and every trait value prints. On screen nothing moves. The unit's own state is read only to
// say whether it is there (the seam), and its body class is taken off once to show the change is the unit's.
const L = require('../../G5 — Print and About/qa/build/print-lib.cjs');
const CLS = 'rf18-on';
const SCREEN = '#ringsWrap, #ringsWrap .ring-card, #ringsWrap .trait-row label, #ringsWrap .trait-row input';
L.run(require('./expected-checks.json'), async T => {
  for (const dev of ['LAPTOP', 'PHONE']) {
    const p = await T.open(dev, 'play');
    if (dev === 'LAPTOP') await T.check('RF-INSTALLED', async () => {
      const r = await p.evaluate(c => ({installed: !!(window.__L5R_TEST__.RF18 && window.__L5R_TEST__.RF18.installed), cls: document.body.classList.contains(c)}), CLS);
      return [r.installed && r.cls, r];
    });
    const on = await p.evaluate(s => H5.sig(s), SCREEN);
    const off = await T.withoutClass(p, CLS, () => p.evaluate(s => H5.sig(s), SCREEN));
    await T.check('RF-SCREEN-UNCHANGED-' + dev, async () => [on.length > 20 && JSON.stringify(on) === JSON.stringify(off), {n: on.length, on: on.slice(0, 2), off: off.slice(0, 2)}]);
    await T.paper(p);
    const read = () => p.evaluate(() => {
      const wrap = document.getElementById('ringsWrap'), w = H5.box(wrap);
      const cards = [...wrap.querySelectorAll('.ring-card')].filter(H5.vis).map(c => H5.box(c));
      const labels = [...wrap.querySelectorAll('.trait-row label')].filter(H5.vis).map(l => {
        const r = l.getBoundingClientRect(), fs = parseFloat(getComputedStyle(l).fontSize);
        return {t: H5.text(l), oneLine: r.height < fs * 2, right: Math.round(r.right), cardRight: Math.round(l.closest('.ring-card').getBoundingClientRect().right)};
      });
      const inputs = [...wrap.querySelectorAll('.trait-row input')].filter(H5.vis).map(i => ({v: i.value, w: Math.round(i.getBoundingClientRect().width)}));
      return {pageWidth: document.documentElement.scrollWidth, wrap: w, cards, labels, inputs};
    });
    const m = await read();
    await T.check('RF-PAGE-FITS-' + dev, async () => [m.pageWidth <= 703, m.pageWidth]);
    await T.check('RF-FIVE-EQUAL-CARDS-' + dev, async () => {
      const ws = m.cards.map(c => c.width);
      return [m.cards.length === 5 && Math.max(...ws) - Math.min(...ws) <= 1 && m.cards.every(c => c.left >= m.wrap.left && c.right <= m.wrap.right), {wrap: m.wrap, cards: m.cards}];
    });
    await T.check('RF-TRAIT-NAMES-WHOLE-' + dev, async () => [m.labels.length === 8 && m.labels.every(l => l.t && l.oneLine && l.right <= l.cardRight), m.labels]);
    await T.check('RF-TRAIT-VALUES-PRINT-' + dev, async () => [m.inputs.length === 8 && m.inputs.every(i => i.v !== '' && i.w === 30), m.inputs]);
    if (dev === 'LAPTOP') {
      const without = await T.withoutClass(p, CLS, read);
      await T.check('RF-CLASS-IS-THE-CHANGE', async () => [without.pageWidth > 703 && m.pageWidth <= 703, {without: without.pageWidth, with: m.pageWidth}]);
    }
    await T.screen(p);
    await T.check('RF-NO-ERRORS-' + dev, async () => [p.errors.length === 0, p.errors]);
  }
});
