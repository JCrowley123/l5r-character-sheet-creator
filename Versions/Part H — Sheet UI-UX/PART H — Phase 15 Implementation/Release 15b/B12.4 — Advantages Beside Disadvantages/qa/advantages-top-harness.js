'use strict';
// Release 15b, unit B12.4 (PART H PHASE 15.2.22): Advantages beside Disadvantages (group 5's board, card "b12adv",
// approved on 7 December 2026).   node advantages-top-harness.js <sheet.html>
// Oracle is the board's words: on paper the Advantages list starts at the same height as the Disadvantages list (today
// 911 px below it), with their labels level too, in Play and Manage. On screen nothing moves.
const L = require('../../G5 — Print and About/qa/build/print-lib.cjs');
const CLS = 'at22-on';
L.run(require('./expected-checks.json'), async T => {
  for (const [dev, mode] of [['LAPTOP', 'play'], ['LAPTOP', 'manage'], ['PHONE', 'play']]) {
    const tag = dev + '-' + mode.toUpperCase();
    const p = await T.open(dev, mode);
    if (tag === 'LAPTOP-PLAY') await T.check('AT-INSTALLED', async () => {
      const r = await p.evaluate(c => ({installed: !!(window.__L5R_TEST__.AT22 && window.__L5R_TEST__.AT22.installed), cls: document.body.classList.contains(c)}), CLS);
      return [r.installed && r.cls, r];
    });
    const read = () => p.evaluate(() => {
      const a = document.getElementById('advList'), d = document.getElementById('disadvList');
      const lab = l => H5.box(l.parentElement.querySelector(':scope > label')).top;
      return {adv: H5.box(a).top, disadv: H5.box(d).top, advLabel: lab(a), disadvLabel: lab(d), advLeft: H5.box(a).left, disadvLeft: H5.box(d).left, sig: H5.sig('#advList, #disadvList, #advList .entry, #disadvList .entry')};
    });
    const onScreen = await read();
    const offScreen = await T.withoutClass(p, CLS, read);
    await T.check('AT-SCREEN-UNCHANGED-' + tag, async () => [JSON.stringify(onScreen) === JSON.stringify(offScreen), {onScreen: [onScreen.adv, onScreen.disadv], offScreen: [offScreen.adv, offScreen.disadv]}]);
    await T.paper(p);
    const m = await read();
    await T.check('AT-SIDE-BY-SIDE-AT-TOP-' + tag, async () => [Math.abs(m.adv - m.disadv) <= 1 && Math.abs(m.advLabel - m.disadvLabel) <= 1 && m.advLeft < m.disadvLeft, m]);
    if (tag === 'LAPTOP-PLAY') {
      const without = await T.withoutClass(p, CLS, read);
      await T.check('AT-CLASS-IS-THE-CHANGE', async () => [without.adv - without.disadv > 300, {without: [without.adv, without.disadv]}]);
    }
    await T.screen(p);
    await T.check('AT-NO-ERRORS-' + tag, async () => [p.errors.length === 0, p.errors]);
  }
});
