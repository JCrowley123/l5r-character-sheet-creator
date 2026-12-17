'use strict';
// Step 3.5 board: prints the Equipment page's card structure (ancestors of the Items table and of Koku, and the
// Phase 17.5/17.7 cards), so cards.cjs can outline the right element. Read-only.  sh run.sh probe.cjs
const C = require('./common.cjs'); const {chromium, tab, mode, open} = C;
(async () => {
  const b = await chromium.launch();
  const {c, p} = await open(b, true, null);
  await p.evaluate(() => { const v = document.getElementById('cl11View'); if (v && getComputedStyle(v).display !== 'none' && window.__L5R_TEST__.CL11.close) window.__L5R_TEST__.CL11.close(); });
  await mode(p, 'management'); await tab(p, 'Equipment');
  console.log(JSON.stringify(await p.evaluate(() => {
    const chain = id => { const out = []; let e = document.getElementById(id); while (e && e !== document.body && out.length < 7) { out.push(e.tagName + (e.id ? '#' + e.id : '') + (e.className && typeof e.className === 'string' ? '.' + e.className.split(' ').join('.') : '')); e = e.parentElement; } return out; };
    const cards = [...document.querySelectorAll('[id^="oe175"],[id^="ar177"],[class*="oe175-card"],[class*="ar177-card"]')].map(e => e.tagName + '#' + e.id + '.' + e.className).slice(0, 12);
    return {items: chain('equipTable'), koku: chain('f_koku'), cards};
  })));
  await c.close(); await b.close();
})();
