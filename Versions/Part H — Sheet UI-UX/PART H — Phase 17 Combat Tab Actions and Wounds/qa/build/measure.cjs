'use strict';
// Phase 17 (Part H), release 17a: the measurements quoted in the phase README. Read only.
//   node measure.cjs [sheet.html]
// 1. The kickoff's target: the first Attack button on the phone's first screen (Combat page, scrolled to the top), on
//    the Mirumoto Kenji and on the dense test character; where the Actions card starts.
// 2. The Actions card, Equipped and the owned lists fit (no sideways scroll, no row wider than its card) on the phone
//    and at every laptop-layout width from 821 to 1,440 px.
const L = require('./lib.cjs');
const {chromium, settle, tab, mode, open} = L;
const sheet = process.argv[2] || L.BUILD;
const fits = p => p.evaluate(() => {
  const out = {};
  for (const id of ['ac171Actions', 'oe175Equipped', 'oe175Owned', 'ar177Armour']) {
    const e = document.getElementById(id); if (!e) { out[id] = 'absent'; continue; }
    const r = e.getBoundingClientRect();
    const wide = [...e.querySelectorAll('.ac171-row, .oe175-slot, .oe175-own, .ar177-own')].filter(x => x.getBoundingClientRect().right > r.right + 0.5 || x.scrollWidth > x.clientWidth + 1).length;
    out[id] = {w: Math.round(r.width), over: e.scrollWidth > e.clientWidth + 1, wide};
  }
  out.page = document.documentElement.scrollWidth > document.documentElement.clientWidth + 1;
  return out;
});
(async () => {
  const info = L.sheetInfo(sheet);
  console.log(`Phase 17 (Part H) measurements: ${info.file} ${info.sha256} ${info.bytes}`);
  const b = await chromium.launch();
  try {
    for (const fx of ['mirumoto', 'dense']) {
      const {c, p} = await open(b, true, sheet, fx); await mode(p, 'play'); await tab(p, 'Combat');
      await p.evaluate(() => window.scrollTo(0, 0)); await settle(p);
      const m = await p.evaluate(() => {
        const card = document.getElementById('ac171Actions');
        const atk = [...card.querySelectorAll('.ac171-rows[data-group="complex"] .ac171-row button')][0];
        const r = atk ? atk.getBoundingClientRect() : null, cr = card.getBoundingClientRect();
        return {viewport: innerHeight, cardTop: Math.round(cr.top), firstAttackBottom: r ? Math.round(r.bottom) : null, onFirstScreen: !!r && r.bottom <= innerHeight};
      });
      console.log('phone', fx, JSON.stringify(m), JSON.stringify(await fits(p)));
      await tab(p, 'Equipment'); console.log('phone', fx, 'Equipment', JSON.stringify(await fits(p)));
      await c.close();
    }
    for (const w of [821, 844, 926, 1024, 1100, 1180, 1280, 1440]) {
      const {c, p} = await open(b, false, sheet, 'mirumoto'); await p.setViewportSize({width: w, height: 1000}); await mode(p, 'play'); await tab(p, 'Combat');
      const a = await fits(p); await tab(p, 'Equipment'); const e = await fits(p);
      console.log('laptop', w, 'Combat', JSON.stringify(a), 'Equipment', JSON.stringify(e));
      await c.close();
    }
  } finally { await b.close(); }
})();
