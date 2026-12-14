'use strict';
// Phase 17 (Part H), release 17b: measurements at the phone width (390 x 844) and every laptop-layout width (821, 844,
// 926, 1,024, 1,100, 1,180, 1,280, 1,440) on the Mirumoto Kenji: the Rest button in the header (inside the screen, the
// header on one band, no sideways scroll), the Wounds section's buttons and log, the Wounds window and the Rest window
// (inside the screen, no row wider than the window), and "Your fight was kept" (inside its page). Read only.
//   sh run.sh measure-17b.cjs [sheet.html]
const L = require('./lib.cjs');
const sheet = process.argv[2] || null;
const WIDTHS = [390, 821, 844, 926, 1024, 1100, 1180, 1280, 1440];
(async () => {
  const b = await L.chromium.launch();
  const rows = [];
  for (const w of WIDTHS) {
    const phone = w === 390;
    const c = await b.newContext(phone ? L.PHONE : {viewport: {width: w, height: 900}, deviceScaleFactor: 1});
    const p = await c.newPage(); p.errors = []; p.on('pageerror', e => p.errors.push(String(e))); p.dialogs = []; p.on('dialog', d => { p.dialogs.push(d.message()); d.accept().catch(() => {}); });
    await p.goto(L.pathToFileURL(sheet || L.BUILD).href, {waitUntil: 'domcontentloaded'});
    await p.waitForFunction(() => window.__L5R_TEST__?.CL11?.ready, null, {timeout: 60000});
    await p.waitForFunction(() => !document.getElementById('l5rSplash'), null, {timeout: 30000});
    const fx = L.fixtureFile('mirumoto'); await p.locator('#fileImport').setInputFiles(fx.file);
    await p.waitForFunction(n => document.getElementById('f_name').value === n, fx.name); L.fs.unlinkSync(fx.file);
    await L.mode(p, 'play'); await L.tab(p, 'Combat');
    // A few log lines and a kept-fight note, so the measured things hold text.
    await p.evaluate(() => { const S = window.__L5R_TEST__; document.getElementById('combatActiveToggle').click();
      [12, 8, 15].forEach(n => S.WD1711.change(S.WD1711.taken() + n - 3, {kind: 'take', text: 'took ' + (n - 3) + ' (' + n + ' − Reduction 3)'}));
      S.applyData(S.collectData()); });
    await L.settle(p);
    const box = sel => p.evaluate(s => { const e = document.querySelector(s); if (!e || !e.getClientRects().length) return null; const r = e.getBoundingClientRect(); return {l: Math.round(r.left), r: Math.round(r.right), w: Math.round(r.width), h: Math.round(r.height), t: Math.round(r.top)}; }, sel);
    const wide = (root) => p.evaluate(rs => { const root = document.querySelector(rs); if (!root) return null; const R = root.getBoundingClientRect();
      return [...root.querySelectorAll('*')].filter(e => e.getClientRects().length && e.getBoundingClientRect().right > R.right + 1).map(e => e.className || e.tagName).slice(0, 4); }, root);
    const side = () => p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
    const m = {w, rest: await box('#rs1713Rest'), header: await box('#sh161Header'), buttons: await box('#wd1711Buttons'), log: await box('#wl1712Log'), logOver: await wide('#wl1712Log'),
      kept: await box('#fk1714Kept'), keptOver: await wide('#fk1714Kept'), sideways: await side()};
    await p.click('#wd1711OpenTake'); await p.waitForFunction(() => getComputedStyle(document.getElementById('stanceInfoOverlay')).display !== 'none');
    await p.fill('#wd1711Damage', '30'); await L.settle(p);
    m.wounds = await box('#stanceInfoBody'); m.woundsOver = await wide('#stanceInfoBody'); m.woundsWin = await box('#stanceInfoOverlay .stance-info-modal, #stanceInfoOverlay > div');
    await p.evaluate(() => document.getElementById('stanceInfoClose').click());
    await p.evaluate(() => document.getElementById('combatActiveToggle').click()); await L.settle(p);
    await p.click('#rs1713Rest'); await p.waitForFunction(() => document.getElementById('stanceInfoTitle').textContent === 'Rest');
    m.restWin = await box('#stanceInfoBody'); m.restOver = await wide('#stanceInfoBody');
    m.errors = p.errors.length + p.dialogs.length;
    rows.push(m);
    console.log(JSON.stringify(m));
    await c.close();
  }
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
