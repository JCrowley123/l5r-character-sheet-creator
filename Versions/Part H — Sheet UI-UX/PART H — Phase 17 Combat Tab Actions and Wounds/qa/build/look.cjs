'use strict';
// Phase 17 (Part H): a look at the build while building. node look.cjs <out folder> [fixture] [script.js to run in the page first]
// LOOK_TAB=Equipment looks at another page (default Combat).
const L = require('./lib.cjs'); const {fs, path, chromium, settle, wait, tab, mode, open} = L;
const out = path.resolve(process.argv[2]); fs.mkdirSync(out, {recursive: true});
const fx = process.argv[3] || 'mirumoto'; const pre = process.argv[4] ? fs.readFileSync(process.argv[4], 'utf8') : '';
(async () => {
  const b = await chromium.launch();
  for (const dev of ['phone', 'laptop']) {
    const {c, p} = await open(b, dev === 'phone', null, fx); await mode(p, 'play'); const T = process.env.LOOK_TAB || 'Combat'; await tab(p, T);
    if (pre) { await p.evaluate(pre); await wait(400); await settle(p); }
    const g = await p.evaluate((T) => { const g = document.querySelector('.car-page[data-tab-label="' + T + '"]:not([data-clone])'); return {scroll: g.scrollHeight, client: g.clientHeight}; }, T);
    await p.setViewportSize({width: dev === 'phone' ? 390 : 1440, height: Math.min(g.scroll + 300, 4000)}); await wait(500); await settle(p);
    await p.screenshot({path: path.join(out, dev + '.png')});
    console.log(dev, JSON.stringify(g), 'errors', JSON.stringify(p.errors), 'dialogs', JSON.stringify(p.dialogs));
    await c.close();
  }
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
