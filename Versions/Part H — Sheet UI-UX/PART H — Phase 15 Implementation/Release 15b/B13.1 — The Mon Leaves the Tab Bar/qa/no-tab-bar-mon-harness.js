'use strict';
// Release 15b, unit B13.1 (PART H PHASE 15.2.26): the mon leaves the tab bar (group 5's board, card "b13mon", approved on
// 7 December 2026, with "Both just go" when About was left out).   node no-tab-bar-mon-harness.js <sheet.html>
// Oracles are the owner's words: with a Clan applied (the dense character is Crab), the small mon in the tab bar does not
// show, on any page, and is shown nowhere else; the pages' large mon watermark still shows; the tabs do not move; Phase 9
// (Part H) still shows and hides its mon as before (its hidden attribute); the paper is unchanged (it never printed).
const L = require('../../G5 — Print and About/qa/build/print-lib.cjs');
const CLS = 'tm26-on';
L.run(require('./expected-checks.json'), async T => {
  for (const dev of ['LAPTOP', 'PHONE']) {
    const p = await T.open(dev, 'play');
    if (dev === 'LAPTOP') await T.check('TM-INSTALLED', async () => {
      const r = await p.evaluate(c => ({installed: !!(window.__L5R_TEST__.TM26 && window.__L5R_TEST__.TM26.installed), cls: document.body.classList.contains(c)}), CLS);
      return [r.installed && r.cls, r];
    });
    // Every element painted with the mon's own image as its mask, wherever it is (the phone's tab bar has a mask of its
    // own, a fade, which run 1 counted as the mon; corrected).
    const read = () => p.evaluate(() => {
      const bar = document.querySelector('nav.car-tabbar');
      const monUrl = getComputedStyle(document.documentElement).getPropertyValue('--clan-mon-url').trim() || getComputedStyle(document.body).getPropertyValue('--clan-mon-url').trim();
      const key = u => { const i = String(u).indexOf('base64,'); return i < 0 ? null : String(u).slice(i + 7, i + 127); };
      const mon = key(monUrl);
      const painted = [...document.querySelectorAll('body *')].filter(e => { const s = getComputedStyle(e); return !!mon && (key(s.maskImage) === mon || key(s.webkitMaskImage) === mon); });
      return {monSet: !!monUrl && monUrl !== 'none',
        inBar: painted.filter(e => bar.contains(e) && H5.vis(e)).length,
        elsewhere: painted.filter(e => !bar.contains(e) && H5.vis(e)).map(e => e.className),
        phase9Hidden: document.getElementById('clanMonColophon').hidden,
        tabs: [...bar.querySelectorAll('button, [role="tab"]')].filter(H5.vis).map(t => H5.box(t))};
    });
    const pages = ['Identity', 'Clan & School', 'Combat', 'Background'];
    const seen = [];
    for (const t of pages) {
      await p.evaluate(async l => { const C = window.__L5R_CAROUSEL__; C.goToTab(l); await C.whenSettled(); }, t).catch(() => {});
      await T.settle(p);
      seen.push(Object.assign({page: t}, await read()));
    }
    await T.check('TM-NOT-IN-TAB-BAR-' + dev, async () => [seen.every(s => s.monSet && s.inBar === 0 && s.phase9Hidden === false), seen.map(s => [s.page, s.monSet, s.inBar, s.phase9Hidden])]);
    await T.check('TM-WATERMARK-STAYS-' + dev, async () => [seen.some(s => s.elsewhere.some(c => /watermark/.test(c))) && seen.every(s => s.elsewhere.every(c => !/colophon/.test(c))), seen.map(s => s.elsewhere)]);
    const now = seen[seen.length - 1];
    const without = await T.withoutClass(p, CLS, read);
    await T.check('TM-TABS-DO-NOT-MOVE-' + dev, async () => [JSON.stringify(now.tabs) === JSON.stringify(without.tabs) && now.tabs.length > 3, {now: now.tabs.slice(0, 3), without: without.tabs.slice(0, 3)}]);
    if (dev === 'LAPTOP') await T.check('TM-CLASS-IS-THE-CHANGE', async () => [without.inBar === 1, without]);
    await T.paper(p);
    const paperNow = await read();
    const paperWithout = await T.withoutClass(p, CLS, read);
    await T.check('TM-PAPER-UNCHANGED-' + dev, async () => [paperNow.inBar === 0 && paperWithout.inBar === 0, {paperNow: paperNow.inBar, paperWithout: paperWithout.inBar}]);
    await T.screen(p);
    await T.check('TM-NO-ERRORS-' + dev, async () => [p.errors.length === 0, p.errors]);
  }
});
