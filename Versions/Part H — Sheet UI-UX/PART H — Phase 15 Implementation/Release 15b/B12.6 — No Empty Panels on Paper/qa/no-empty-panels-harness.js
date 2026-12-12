'use strict';
// Release 15b, unit B12.6 (PART H PHASE 15.2.24): no empty panels on paper (group 5's board, card "b12empty", approved on
// 7 December 2026).   node no-empty-panels-harness.js <sheet.html>
// Oracles are the board's words: on paper the Combat page's Stance and Void panels (each a title over an empty box) do
// not show, Armor & TN and Weapons still do; a panel that holds something that prints is kept. On screen both panels are
// as before. Panels are found by their titles, not by the unit's names.
const L = require('../../G5 — Print and About/qa/build/print-lib.cjs');
const CLS = 'ep24-on';
L.run(require('./expected-checks.json'), async T => {
  for (const dev of ['LAPTOP', 'PHONE']) {
    const p = await T.open(dev, 'play');
    if (dev === 'LAPTOP') await T.check('EP-INSTALLED', async () => {
      const r = await p.evaluate(c => ({installed: !!(window.__L5R_TEST__.EP24 && window.__L5R_TEST__.EP24.installed), cls: document.body.classList.contains(c)}), CLS);
      return [r.installed && r.cls, r];
    });
    const read = () => p.evaluate(() => Object.fromEntries([...document.querySelectorAll('details')].filter(d => d.querySelector(':scope > summary'))
      .map(d => [H5.text(d.querySelector(':scope > summary')), H5.vis(d) ? H5.text(d).length : 0]).filter(([t]) => /^(Stance|Void|Armor|Weapons)/.test(t))));
    const s = await read(), sOff = await T.withoutClass(p, CLS, read);
    // Phase 17 (Part H), unit 17.1 (declared in its ROLLBACK.md): its Actions card takes the Void card's spends and round
    // controls, and the Void card is no longer drawn, on screen or on paper. While 17.1 is installed, Void is held to 0.
    const ac = await p.evaluate(() => !!(window.__L5R_TEST__.AC171 && window.__L5R_TEST__.AC171.installed));
    await T.check('EP-SCREEN-UNCHANGED-' + dev, async () => [JSON.stringify(s) === JSON.stringify(sOff) && s.Stance > 6 && (ac ? s.Void === 0 : s.Void > 4), {s, sOff, ac}]);
    await T.paper(p);
    const m = await read();
    await T.check('EP-EMPTY-PANELS-OFF-' + dev, async () => [m.Stance === 0 && m.Void === 0, m]);
    await T.check('EP-OTHER-PANELS-STAY-' + dev, async () => { const k = Object.keys(m).filter(t => /^(Armor|Weapons)/.test(t)); return [k.length === 2 && k.every(t => m[t] > 10), m]; });
    if (dev === 'LAPTOP') {
      const without = await T.withoutClass(p, CLS, read);
      await T.check('EP-CLASS-IS-THE-CHANGE', async () => [without.Stance === 'Stance'.length && (ac ? without.Void === 0 : without.Void === 'Void'.length), {without, ac}]);
      // A panel that holds something that prints is kept.
      await T.check('EP-PANEL-WITH-CONTENT-KEPT', async () => {
        await p.evaluate(() => { const b = document.querySelector('#stanceDetails > .combat-details-body'); const d = document.createElement('div'); d.id = 'epProbe'; d.textContent = 'A printed line'; b.appendChild(d); });
        await T.settle(p);
        const r = await read();
        await p.evaluate(() => document.getElementById('epProbe').remove()); await T.settle(p);
        const back = await read();
        return [r.Stance > 6 && back.Stance === 0, {withLine: r.Stance, removed: back.Stance}];
      });
    }
    await T.screen(p);
    await T.check('EP-NO-ERRORS-' + dev, async () => [p.errors.length === 0, p.errors]);
  }
});
