'use strict';
// Release 15b group 3, round 4: the Affinity and Deficiency badges without their i (the owner's device-round comment
// on B06.1, 3 December 2026). Drawn on the B06.1 build the owner checked (given as the first argument), with the test
// character imported from a file; "after" hides each badge's i in the test browser only. Also reads, sheet-wide, any
// other tappable control that carries an i inside itself. Usage: ../mockup/run.sh cards-r4.cjs <sheet.html> <character.json> <out folder>
const fs = require('fs'), path = require('path'), {pathToFileURL} = require('url');
const {chromium} = require('playwright');
const [sheet, fixture, outArg] = process.argv.slice(2).map(a => path.resolve(a));
const out = outArg; fs.mkdirSync(out, {recursive: true});
const NAME = JSON.parse(fs.readFileSync(fixture, 'utf8')).fields.f_name;
const R = {sheet_sha256: require('crypto').createHash('sha256').update(fs.readFileSync(sheet)).digest('hex'), captured_utc: new Date().toISOString(), cards: {b06noi: {places: []}}, errors: [], wide: {}};
const RING = '.g3-ring{outline:2.5px solid #1d4fd6!important;outline-offset:3px;border-radius:14px}';
const settle = p => p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
const wait = ms => new Promise(r => setTimeout(r, ms));
async function open(b, phone) {
  const c = await b.newContext(phone ? {viewport: {width: 375, height: 812}, isMobile: true, hasTouch: true, deviceScaleFactor: 2} : {viewport: {width: 1440, height: 1000}, deviceScaleFactor: 2});
  const p = await c.newPage(); p.errors = []; p.on('pageerror', e => p.errors.push(String(e)));
  await p.goto(pathToFileURL(sheet).href, {waitUntil: 'domcontentloaded'});
  await p.waitForFunction(() => window.__L5R_TEST__?.CL11?.ready, null, {timeout: 60000});
  await p.waitForFunction(() => !document.getElementById('l5rSplash'), null, {timeout: 30000});
  await p.evaluate(() => document.fonts.ready);
  await p.locator('#fileImport').setInputFiles(fixture); await p.waitForFunction(n => document.getElementById('f_name').value === n, NAME); await wait(500);
  return {c, p};
}
const go = async (p, m) => { await p.evaluate(m => window.__L5R_TEST__.MODES12.set(m), m); await p.evaluate(async () => { const C = window.__L5R_CAROUSEL__; C.goToTab('Clan & School'); await C.whenSettled(); }); await settle(p); await wait(150); };
const read = p => p.evaluate(() => [...document.querySelectorAll('#cfs_appliedAffinity .school-affinity-badge')].map(b => ({id: b.id, width: Math.round(b.getBoundingClientRect().width), height: Math.round(b.getBoundingClientRect().height)})));
const spoken = async p => [await p.getByRole('button', {name: 'Affinity Earth', exact: true}).count(), await p.getByRole('button', {name: 'Deficiency Air', exact: true}).count()];
async function shot(p, file) {
  const box = await p.evaluate(() => { const a = document.getElementById('sl15School') || document.getElementById('cfs_schoolInfo'); const b = document.getElementById('cfs_appliedAffinity'); a.scrollIntoView({block: 'center'});
    const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(), s = document.getElementById('cfsSection').getBoundingClientRect();
    const x = Math.max(0, s.left), y = Math.max(0, Math.min(ra.top, rb.top) - 8); return {x, y, width: Math.min(innerWidth, s.right) - x, height: Math.max(ra.bottom, rb.bottom) + 10 - y}; });
  await settle(p); await wait(80); await p.screenshot({path: path.join(out, file), clip: box});
}
(async () => {
  const b = await chromium.launch();
  try {
    for (const [dev, m] of [['phone', 'management'], ['phone', 'play'], ['laptop', 'management']]) {
      const {c, p} = await open(b, dev === 'phone');
      try {
        await go(p, m);
        const pl = {name: (m === 'play' ? 'Play' : 'Manage') + ', ' + (dev === 'phone' ? 'on a phone' : 'on a laptop'), device: dev, files: {}};
        await p.evaluate(css => { const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s); document.querySelectorAll('#cfs_appliedAffinity .school-affinity-badge').forEach(x => x.classList.add('g3-ring')); }, RING);
        pl.now = {badges: await read(p), spoken: await spoken(p)}; pl.files.now = `r4-${dev}-${m}-now.png`; await shot(p, pl.files.now);
        await p.evaluate(() => document.querySelectorAll('#cfs_appliedAffinity .badge-hint').forEach(h => { h.style.display = 'none'; }));
        pl.after = {badges: await read(p), spoken: await spoken(p)}; pl.files.after = `r4-${dev}-${m}-after.png`; await shot(p, pl.files.after);
        if (dev === 'phone' && m === 'management') {
          // A tap still opens the window: tap the badge's own words.
          await p.locator('#cfs_affinityBadgeBtn .badge-label').tap(); await settle(p); await wait(250);
          pl.tap = await p.evaluate(() => { const x = [...document.querySelectorAll('.roll-modal')].find(e => e.getClientRects().length); return x ? x.innerText.replace(/\s+/g, ' ').slice(0, 120) : null; });
          await p.evaluate(() => { const x = [...document.querySelectorAll('.roll-modal')].find(e => e.getClientRects().length); if (x) [...x.querySelectorAll('button')].pop().click(); });
          // The same job elsewhere: any control that is itself tapped and also holds an i inside it.
          const tabs = await p.evaluate(() => [...document.querySelectorAll('.car-page')].map(s => s.dataset.tabLabel));
          R.wide.iInsideControl = [];
          for (const mm of ['management', 'play']) {
            await p.evaluate(mm => window.__L5R_TEST__.MODES12.set(mm), mm);
            for (const t of tabs) {
              await p.evaluate(async t => { const C = window.__L5R_CAROUSEL__; C.goToTab(t); await C.whenSettled(); }, t);
              R.wide.iInsideControl.push(...await p.evaluate(([t, mm]) => { const page = [...document.querySelectorAll('.car-page')].find(s => s.dataset.tabLabel === t);
                return [...page.querySelectorAll('button,[role=button]')].filter(x => x.getClientRects().length && x.querySelector('.badge-hint,.adv-config-info,.sk-info-btn,.void-eye-btn'))
                  .map(x => ({tab: t, mode: mm, id: x.id, cls: String(x.className).slice(0, 50), text: x.innerText.replace(/\s+/g, ' ').trim().slice(0, 40)})); }, [t, mm]));
            }
          }
        }
        R.cards.b06noi.places.push(pl);
      } catch (e) { R.errors.push(`${dev}/${m}: ${String(e).split('\n')[0]}`); }
      R.errors.push(...p.errors.map(e => 'page: ' + e)); await c.close();
    }
  } finally { fs.writeFileSync(path.join(out, 'cards.json'), JSON.stringify(R, null, 1) + '\n'); await b.close(); }
  console.log('done', R.sheet_sha256.slice(0, 12), 'errors', R.errors.length, R.errors.join(' | '));
})().catch(e => { console.error(e); process.exit(1); });
