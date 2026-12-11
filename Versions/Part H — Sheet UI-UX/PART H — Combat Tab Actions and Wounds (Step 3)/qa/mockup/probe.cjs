'use strict';
// Step 3 mock-ups: a read-only probe of today's Combat page (live sheet, s3-mirumoto.json imported through Import) on a
// phone, in Play: where each part sits, how long the page is, and a tall picture of it.   sh run.sh probe.cjs <out>
const C = require('./common.cjs'); const {fs, path, chromium, settle, wait, tab, mode, open} = C;
const out = path.resolve(process.argv[2] || 'probe-out'); fs.mkdirSync(out, {recursive: true});
(async () => {
  const b = await chromium.launch();
  const {c, p} = await open(b, true, null);
  await p.locator('#fileImport').setInputFiles(path.join(__dirname, 's3-mirumoto.json'));
  await p.waitForFunction(() => document.getElementById('f_name').value === 'Mirumoto Kenji'); await wait(500);
  await mode(p, 'play'); await tab(p, 'Combat');
  const info = await p.evaluate(() => {
    const pg = document.querySelector('.car-page[data-tab-label="Combat"]:not([data-clone])');
    const sc = pg.querySelector('.car-page-inner') || pg;
    const r = e => { const b = e.getBoundingClientRect(); return {y: Math.round(b.y), h: Math.round(b.height)}; };
    const parts = {};
    for (const id of ['armorTnDetails', 'weaponsDetails', 'stanceDetails', 'voidDetails']) parts[id] = Object.assign(r(document.getElementById(id)), {open: document.getElementById(id).open});
    parts.wounds = r(document.querySelector('.wound-section'));
    return {scrollH: pg.scrollHeight, clientH: pg.clientHeight, innerH: sc.scrollHeight, topbar: Math.round(document.getElementById('carTopbar').getBoundingClientRect().height), parts,
      header: (document.getElementById('sh161Header') || {}).outerHTML ? document.getElementById('sh161Header').innerText.replace(/\s+/g, ' ') : null,
      classes: [...new Set([...pg.querySelectorAll('[class]')].flatMap(e => [...e.classList]))].slice(0, 80)};
  });
  fs.writeFileSync(path.join(out, 'probe.json'), JSON.stringify(info, null, 1));
  await p.screenshot({path: path.join(out, 'combat-phone-top.png')});
  await p.setViewportSize({width: 390, height: 2600}); await wait(600); await settle(p);
  await p.screenshot({path: path.join(out, 'combat-phone-tall.png')});
  console.log(JSON.stringify(info, null, 1).slice(0, 3000), 'errors', JSON.stringify(p.errors));
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
