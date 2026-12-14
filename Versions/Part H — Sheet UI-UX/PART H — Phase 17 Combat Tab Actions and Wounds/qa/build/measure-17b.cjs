'use strict';
// Phase 17 (Part H), release 17b: measurements at the phone width (390 x 844) and every laptop-layout width (821, 844,
// 926, 1,024, 1,100, 1,180, 1,280, 1,440) on the Mirumoto Kenji: the Rest button in the header (inside the screen, the
// header on one band, no sideways scroll), the Wounds section's buttons, the Log tab with Adjust total open, the Wounds window and the Rest window
// (inside the screen, no row wider than the window), and "Your fight was kept" (inside its page). Read only.
//   sh run.sh measure-17b.cjs [sheet.html]
const L = require('./lib.cjs');
const sheet = process.argv[2] || null;
const WIDTHS = [390, 821, 844, 926, 1024, 1100, 1180, 1280, 1440];
(async () => {
  const b = await L.chromium.launch();
  const rows = [];
  for (const scheme of ['light', 'dark']) for (const w of WIDTHS) {
    const phone = w === 390;
    const {c, p} = await L.open(b, phone, sheet, 'mirumoto');
    await p.emulateMedia({colorScheme: scheme});
    if (!phone) { await p.setViewportSize({width: w, height: 900}); await L.settle(p); }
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
    const m = {w, scheme, rest: await box('#rs1713Rest'), header: await box('#sh161Header'), buttons: await box('#wd1711Buttons'), onCombat: await box('.wound-section #wl1712Log, .wound-section .wound-controls'),
      kept: await box('#fk1714Kept'), keptOver: await wide('#fk1714Kept'), sideways: await side()};
    await p.click('#wd1711OpenTake'); await p.waitForFunction(() => getComputedStyle(document.getElementById('stanceInfoOverlay')).display !== 'none');
    await p.fill('#wd1711Damage', '30'); await L.settle(p);
    m.wounds = await box('#stanceInfoBody'); m.woundsOver = await wide('#stanceInfoBody'); m.woundsWin = await box('#stanceInfoOverlay .stance-info-modal, #stanceInfoOverlay > div');
    await p.click('.wd1711-tab[data-tab="log"]'); await p.click('#wl1712Adjust'); await L.settle(p);
    m.tabs = await p.evaluate(() => [...document.querySelectorAll('.wd1711-tab')].map(e => {
      const r = e.getBoundingClientRect();
      return [e.textContent, Math.round(r.width), Math.round(r.height), Math.round(r.top), e.scrollWidth <= e.clientWidth + 1];
    }));
    m.log = await box('#wl1712Log'); m.logOver = await wide('#wl1712Log');
    m.controls = await box('#wl1712Log .wound-controls'); m.logWin = await box('#stanceInfoOverlay > div');
    m.sideways ||= await side();
    if (phone && process.env.P17_SHOTS) await p.screenshot({path:L.path.join(process.env.P17_SHOTS, 'log-' + scheme + '.png')});
    await p.evaluate(() => document.getElementById('stanceInfoClose').click());
    await p.evaluate(() => document.getElementById('combatActiveToggle').click()); await L.settle(p);
    await p.click('#rs1713Rest'); await p.waitForFunction(() => document.getElementById('stanceInfoTitle').textContent === 'Rest');
    m.restWin = await box('#stanceInfoBody'); m.restOver = await wide('#stanceInfoBody');
    await p.click('#stanceInfoClose');
    await p.evaluate(data => {
      const S = window.__L5R_TEST__;
      S.applyData(data);
      document.getElementById('spell_used_air').value = '2';
      document.getElementById('void_current').value = '2';
      S.renderAllSpellSlots(); S.renderVoidPips(); S.renderVoidPanel();
    }, L.FIX.dense);
    await p.click('#rs1713Rest'); await L.settle(p);
    m.caster = await box('#stanceInfoOverlay > div'); m.casterOver = await wide('#stanceInfoBody');
    m.casterLines = await p.evaluate(() => [...document.querySelectorAll('.rs1713-v')].slice(1, 3).map(e =>
      [e.textContent, Math.round(e.getBoundingClientRect().height / parseFloat(getComputedStyle(e).lineHeight))]));
    m.sideways ||= await side();
    if (phone && process.env.P17_SHOTS) await p.screenshot({path:L.path.join(process.env.P17_SHOTS, 'rest-' + scheme + '.png')});
    m.errors = p.errors.length + p.dialogs.length;
    const inside = r => r && r.l >= 0 && r.r <= w && r.t >= 0 && r.t + r.h <= (phone ? 844 : 900);
    m.ok = !m.onCombat && !m.sideways && !m.errors && inside(m.rest) && m.rest.l >= m.header.l && m.rest.r <= m.header.r &&
      m.buttons.h >= 44 && m.kept && m.controls && m.log && [m.woundsWin, m.logWin, m.caster, m.restWin].every(inside) &&
      [m.keptOver, m.logOver, m.woundsOver, m.restOver, m.casterOver].every(v => v && v.length === 0) &&
      m.tabs.map(t => t[0]).join('|') === 'Take damage|Heal|Log' && m.tabs.every(t => t[2] >= 40 && t[3] === m.tabs[0][3] && t[4]) &&
      m.casterLines[0][0] === '2 of 3 left → 3 of 3' && m.casterLines[1][0] === 'Air 0 of 2 left → 2 of 2 · the others are already full';
    rows.push(m);
    console.log(JSON.stringify(m));
    await c.close();
  }
  await b.close();
  if (rows.length !== WIDTHS.length * 2 || rows.some(r => !r.ok)) process.exitCode = 1;
})().catch(e => { console.error(e); process.exit(1); });
