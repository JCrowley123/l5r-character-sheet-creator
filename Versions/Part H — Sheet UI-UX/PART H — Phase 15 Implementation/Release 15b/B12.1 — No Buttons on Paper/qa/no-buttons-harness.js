'use strict';
// Release 15b, unit B12.1 (PART H PHASE 15.2.19): no buttons on paper (group 5's board, card "b12controls": the owner, 7
// December 2026, "Change it", none of the buttons print unless it is a picker, then "Value only").
//   node no-buttons-harness.js <sheet.html>
// Oracles are the owner's words: on paper no button in the sheet's sections shows except the Void and spell-slot circles
// (for a pen) and the Affinity and Deficiency badges (values), whose i does not show; a chosen picker shows its value in
// ink with no arrow; a picker with nothing chosen shows as an empty line (its underline kept, its words not inked). Run
// in Play (as the board printed) and Manage (where Choose… and Change show). On screen nothing changes. Words are read as
// they show (the badges' are in capitals), so the badge test ignores case (corrected after run 1).
const L = require('../../G5 — Print and About/qa/build/print-lib.cjs');
const CLS = 'pc19-on';
const KEEP = '.void-pip, .spell-pip, .spell-bonus-pip, .school-affinity-badge';
L.run(require('./expected-checks.json'), async T => {
  for (const [dev, mode] of [['LAPTOP', 'play'], ['LAPTOP', 'manage'], ['PHONE', 'play']]) {
    const tag = dev + '-' + mode.toUpperCase();
    const p = await T.open(dev, mode);
    if (tag === 'LAPTOP-PLAY') await T.check('PC-INSTALLED', async () => {
      const r = await p.evaluate(c => ({installed: !!(window.__L5R_TEST__.PC19 && window.__L5R_TEST__.PC19.installed), cls: document.body.classList.contains(c)}), CLS);
      return [r.installed && r.cls, r];
    });
    const read = () => p.evaluate(keep => {
      const buttons = [...document.querySelectorAll('.section button')].filter(H5.vis);
      return {
        actions: buttons.filter(b => !b.matches(keep)).map(b => H5.text(b) || b.getAttribute('aria-label')),
        pips: buttons.filter(b => b.matches('.void-pip, .spell-pip, .spell-bonus-pip')).length,
        badges: buttons.filter(b => b.matches('.school-affinity-badge')).map(b => H5.text(b)),
        badgeHints: [...document.querySelectorAll('.school-affinity-badge .badge-hint')].filter(H5.vis).length,
        selects: [...document.querySelectorAll('.section select')].filter(H5.vis).map(s => { const c = getComputedStyle(s);
          return {value: s.value, text: (s.selectedOptions[0] || {}).textContent, color: c.color, appearance: c.appearance, underline: c.borderBottomStyle !== 'none' && parseFloat(c.borderBottomWidth) > 0}; })
      };
    }, KEEP);
    const screenOn = await read();
    const screenOff = await T.withoutClass(p, CLS, read);
    await T.check('PC-SCREEN-UNCHANGED-' + tag, async () => [screenOn.actions.length > 5 && JSON.stringify(screenOn) === JSON.stringify(screenOff), {on: screenOn.actions, off: screenOff.actions}]);
    await T.paper(p);
    const m = await read();
    await T.check('PC-NO-BUTTONS-' + tag, async () => [m.actions.length === 0, m.actions]);
    await T.check('PC-CIRCLES-AND-BADGES-STAY-' + tag, async () => [m.pips === screenOn.pips && m.pips === 31 && m.badges.length === 2 &&
      m.badges.every(b => /^(Affinity|Deficiency) \w+$/i.test(b)) && m.badgeHints === 0, {pips: m.pips, badges: m.badges, badgeHints: m.badgeHints}]);
    await T.check('PC-PICKER-VALUE-ONLY-' + tag, async () => {
      const chosen = m.selects.filter(s => s.value !== '');
      return [chosen.length >= 2 && chosen.every(s => s.appearance === 'none' && s.color === 'rgb(0, 0, 0)'), chosen];
    });
    await T.check('PC-UNCHOSEN-EMPTY-LINE-' + tag, async () => {
      const blank = m.selects.filter(s => s.value === '');
      // At least one unchosen picker, the Ancestor picker (Phase 4.8, in every build) among them, and every one an empty line.
      // Not a fixed number: without Release 15a the test character shows one fewer (qualification, 7 December 2026).
      return [blank.length >= 1 && blank.some(s => s.text === '— No Ancestor —') &&
        blank.every(s => s.appearance === 'none' && s.color === 'rgba(0, 0, 0, 0)' && s.underline), blank];
    });
    if (tag === 'LAPTOP-MANAGE') {
      const without = await T.withoutClass(p, CLS, read);
      await T.check('PC-CLASS-IS-THE-CHANGE', async () => [without.actions.length >= 14 && without.selects.filter(s => s.value === '').every(s => s.color !== 'rgba(0, 0, 0, 0)'), without.actions]);
    }
    await T.screen(p);
    await T.check('PC-NO-ERRORS-' + tag, async () => [p.errors.length === 0, p.errors]);
  }
});
