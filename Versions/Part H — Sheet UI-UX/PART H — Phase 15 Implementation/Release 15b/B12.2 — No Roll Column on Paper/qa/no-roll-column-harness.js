'use strict';
// Release 15b, unit B12.2 (PART H PHASE 15.2.20): no Roll column on paper (group 5's board, card "b12roll", approved on 7
// December 2026).   node no-roll-column-harness.js <sheet.html>
// Oracles are the board's words: on paper the Skills table has no "Roll" heading and no die cell, every other heading
// (Skill, Trait, Rank, Emphases, School, XP) and every row's other cells still show, and the table stays inside the page.
// On screen the column and its dice are as before. Headings are read from the page's own words, not as they show in
// capitals (corrected after run 1).
const L = require('../../G5 — Print and About/qa/build/print-lib.cjs');
const CLS = 'rc20-on';
L.run(require('./expected-checks.json'), async T => {
  for (const dev of ['LAPTOP', 'PHONE']) {
    const p = await T.open(dev, 'play');
    if (dev === 'LAPTOP') await T.check('RC-INSTALLED', async () => {
      const r = await p.evaluate(c => ({installed: !!(window.__L5R_TEST__.RC20 && window.__L5R_TEST__.RC20.installed), cls: document.body.classList.contains(c)}), CLS);
      return [r.installed && r.cls, r];
    });
    const read = () => p.evaluate(() => {
      const t = document.getElementById('skillsTable');
      const rows = [...t.querySelectorAll('tbody > tr')];
      return {heads: [...t.querySelectorAll('thead th')].filter(H5.vis).map(th => th.textContent.trim()).filter(Boolean),
        dice: rows.filter(r => H5.vis(r.querySelector('td:has(> .sk-roll)'))).length, rows: rows.length,
        cells: rows.map(r => [...r.children].filter(H5.vis).length), names: rows.map(r => (r.querySelector('input, select') || {}).value),
        right: Math.round(t.getBoundingClientRect().right), page: document.documentElement.clientWidth};
    });
    const onScreen = await read();
    const offScreen = await T.withoutClass(p, CLS, read);
    await T.check('RC-SCREEN-UNCHANGED-' + dev, async () => [JSON.stringify(onScreen) === JSON.stringify(offScreen) && onScreen.dice === onScreen.rows, {onScreen, offScreen}]);
    await T.paper(p);
    const m = await read();
    await T.check('RC-NO-ROLL-HEADING-' + dev, async () => [JSON.stringify(m.heads) === JSON.stringify(['Skill', 'Trait', 'Rank', 'Emphases', 'School', 'XP']), m.heads]);
    await T.check('RC-NO-DIE-CELLS-' + dev, async () => [m.rows === 6 && m.dice === 0, m]);
    await T.check('RC-OTHER-CELLS-STAY-' + dev, async () => {
      const without = await T.withoutClass(p, CLS, read);
      return [m.cells.every((n, i) => n === without.cells[i] - 1) && JSON.stringify(m.names) === JSON.stringify(without.names) && without.dice === without.rows && without.heads.includes('Roll'), {with: m.cells, without: without.cells}];
    });
    await T.check('RC-TABLE-ON-PAGE-' + dev, async () => [m.right <= m.page, m]);
    await T.screen(p);
    await T.check('RC-NO-ERRORS-' + dev, async () => [p.errors.length === 0, p.errors]);
  }
});
