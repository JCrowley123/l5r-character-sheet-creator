'use strict';
// Release 15b, unit B12.3 (PART H PHASE 15.2.21): screen instructions stay on screen (group 5's board, card "b12hints",
// approved on 7 December 2026).   node screen-hints-harness.js <sheet.html>
// Oracles are the board's six sentences, found by their words, not by the unit's names: on paper none of them shows;
// the rules text the card keeps (each Ring's "Ring = lower of its two traits (auto)", Hotei's own line) still shows; on
// screen nothing changes (four show in their places; Hotei's two notes are behind its i on screen, as before: run 1
// expected all six in place and was corrected). The Initiative line's element holds the score's arithmetic once a score
// is set, so a line that is not the instruction must not be hidden, and the print's marks are gone after the print.
const L = require('../../G5 — Print and About/qa/build/print-lib.cjs');
const CLS = 'si21-on';
const SIX = [/^Click a filled circle to spend a Void Point\./, /^Purchase the Multiple Schools Advantage to enable this\.$/,
  /^Roll Initiative, or type the total you rolled\.$/, /^Custom weapon — rolls whatever you type/, /^Void card: “.+” takes 2 points at once/,
  /^Where the sheet spends the Void Point itself/];
L.run(require('./expected-checks.json'), async T => {
  for (const dev of ['LAPTOP', 'PHONE']) {
    const p = await T.open(dev, 'play');
    if (dev === 'LAPTOP') await T.check('SI-INSTALLED', async () => {
      const r = await p.evaluate(c => ({installed: !!(window.__L5R_TEST__.SI21 && window.__L5R_TEST__.SI21.installed), cls: document.body.classList.contains(c)}), CLS);
      return [r.installed && r.cls, r];
    });
    // The smallest visible element whose own words are the sentence (found by words; never by class).
    const read = () => p.evaluate(six => {
      const all = [...document.querySelectorAll('.section *')];
      const found = six.map(src => { const re = new RegExp(src); const hits = all.filter(e => re.test(H5.text(e)) && ![...e.children].some(c => re.test(H5.text(c)))); return hits.filter(H5.vis).length; });
      const rings = [...document.querySelectorAll('.section *')].filter(e => H5.text(e) === 'Ring = lower of its two traits (auto)' && H5.vis(e)).length;
      const hotei = [...document.querySelectorAll('#disadvList .entry')].filter(e => /Hotei — The Fortune of Contentment burdens you/.test(H5.text(e))).map(e => [...e.querySelectorAll('*')].some(c => /^Hotei — The Fortune of Contentment burdens you/.test(H5.text(c)) && H5.vis(c)));
      return {found, rings, hotei, marks: document.querySelectorAll('.si21-hint').length};
    }, SIX.map(r => r.source));
    const s = await read();
    const sOff = await T.withoutClass(p, CLS, read);
    // Phase 18 (Part H), unit 18.15, declared in its ROLLBACK.md: while it is installed the Weapons card is not drawn on
    // screen, so its custom weapon's line (the fourth sentence) is not on screen with or without this unit; a weapon of
    // your own says the same in its own window (units 18.12 and 18.14). Without 18.15 all four show, as before.
    const oneList = await p.evaluate(() => !!(window.__L5R_TEST__.WL1815 && window.__L5R_TEST__.WL1815.installed));
    await T.check('SI-SCREEN-UNCHANGED-' + dev, async () => [JSON.stringify(s) === JSON.stringify(sOff) &&
      s.found.slice(0, 4).every((n, i) => n === (oneList && i === 3 ? 0 : 1)) && s.rings === 4, {s, sOff, oneList}]);
    await T.paper(p);
    const m = await read();
    await T.check('SI-SIX-OFF-PAPER-' + dev, async () => [m.found.every(n => n === 0), m.found]);
    await T.check('SI-RULES-TEXT-STAYS-' + dev, async () => [m.rings === 4 && m.hotei.length === 1 && m.hotei[0] === true, m]);
    if (dev === 'LAPTOP') {
      const without = await T.withoutClass(p, CLS, read);
      await T.check('SI-CLASS-IS-THE-CHANGE', async () => [without.found.every(n => n === 1), without.found]);
    }
    await T.screen(p);
    const after = await read();
    await T.check('SI-MARKS-CLEARED-AFTER-PRINT-' + dev, async () => [after.marks === 0 && JSON.stringify(after.found) === JSON.stringify(s.found), {after, before: s}]);
    if (dev === 'LAPTOP') {
      // A line in the same element that is not the instruction (the score's arithmetic, once a score is set) is not
      // marked; the instruction itself is.
      await T.check('SI-ONLY-THE-INSTRUCTION-MARKED', async () => {
        const r = await p.evaluate(() => {
          const d = document.querySelector('.is4535-detail'), api = window.__L5R_TEST__.SI21, keep = d.textContent;
          api.mark(); const instruction = d.classList.contains('si21-hint');
          d.textContent = '25 before bonuses, +1 Strength of the Earth'; api.mark(); const arithmetic = d.classList.contains('si21-hint');
          d.textContent = keep; api.unmark();
          return {instruction, arithmetic, left: document.querySelectorAll('.si21-hint').length};
        });
        return [r.instruction === true && r.arithmetic === false && r.left === 0, r];
      });
    }
    await T.check('SI-NO-ERRORS-' + dev, async () => [p.errors.length === 0, p.errors]);
  }
});
