'use strict';
// Release 15b, unit B06 (PART H PHASE 15.2.11): the School in one line (group 3 board, cards "b06hint" and "b06school",
// approved as shown on 30 November 2026).
//   node school-line-harness.js <sheet.html>
// Every check id is pinned in expected-checks.json before the first run; a check that never ran is a FAIL.
// Oracles are independent of the unit: the board's approved words (the instruction line; "Kuni Shugenja — Benefit +1
// Willpower · Honor 2.5"; the window as pictured), the card's own School paragraph as the trunk draws it (080's
// renderSchoolInfo, read from its DOM), print media, and the saved character. The unit's own state is read only to say
// whether it is there (the seam). Character: the audit's dense Kuni Shugenja (A03's fixture), opened by Import.
const path = require('path'), fs = require('fs'), os = require('os'), {pathToFileURL} = require('url');
const {chromium} = require('playwright');
const pins = require('./expected-checks.json');
const sheet = path.resolve(process.argv[2]);
const A03 = path.resolve(__dirname, '../../../Release 15a/A03 — Top-Aligned Columns and Compact Skill Cards/qa/a03-fixtures.json');
const seen = {};
const set = (id, ok, detail) => {
  seen[id] = ok === true && seen[id] !== false;
  if (ok !== true) console.log('  detail ' + id + ': ' + JSON.stringify(detail === undefined ? ok : detail).slice(0, 4000));
};
async function check(id, body) {
  try { const [ok, detail] = await body(); set(id, ok, detail); }
  catch (e) { set(id, false, 'exception: ' + String(e && e.message || e).slice(0, 500)); }
}
const DEVICES = {PHONE: {viewport: {width: 375, height: 812}, isMobile: true, hasTouch: true}, DESKTOP: {viewport: {width: 1440, height: 1000}}};
const settle = page => page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(r)))));
const wait = ms => new Promise(r => setTimeout(r, ms));
// The board's words (approved 30 November 2026).
const HINT = 'Choose, then Apply each. Apply fills in Traits, Honor, Skills and Outfit, and asks before it replaces anything.';
const LINE = 'Kuni Shugenja — Benefit +1 Willpower · Honor 2.5';
const WINDOW = {title: 'Kuni Shugenja', sub: 'Core Rulebook p.107', body: 'Benefit: +1 Willpower\nHonor: 2.5\nSkills: Calligraphy (Cipher), Defense, Lore: Shadowlands 2, Lore: Theology, Spellcraft, any one Weapon Skill\nOutfit: Robes, Wakizashi, Knife, Scroll Satchel, Traveling Pack, 3 koku\nTechniques: Gaze Into Shadow\n\nThought of as obsessive madmen who delve into forbidden secrets, the Kuni accept that as the price of fighting the Shadowlands. Their alliance with the Nezumi gives them insight into other nonhumans.'};

function install() {
  const H = {};
  const $ = id => document.getElementById(id);
  const vis = e => !!e && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden';
  const clean = s => String(s || '').replace(/\s+/g, ' ').trim();
  H.card = () => $('cfsSection');
  // The card's visible instruction lines (its direct .hint children), as a player sees them.
  H.hints = () => Array.from(H.card().children).filter(e => e.classList.contains('hint') && vis(e)).map(e => clean(e.textContent));
  // Visible text blocks between the School picker's Apply button and the Affinity row: what the card says about the School.
  H.schoolText = () => {
    const from = $('cfs_applySchool').getBoundingClientRect().bottom - 1, to = $('cfs_appliedAffinity').getBoundingClientRect().top + 1;
    const school = $('cfs_school').getBoundingClientRect().bottom - 1;
    const top = vis($('cfs_applySchool')) ? from : school;
    return Array.from(H.card().querySelectorAll(':scope > div, :scope > p')).filter(e => vis(e) && e.id !== 'cfs_appliedAffinity' && !e.classList.contains('hint') &&
      e.getBoundingClientRect().top >= top && e.getBoundingClientRect().bottom <= to && clean(e.innerText)).map(e => ({id: e.id, text: clean(e.innerText),
        buttons: Array.from(e.querySelectorAll('button')).filter(vis).map(b => {const r = b.getBoundingClientRect(), c = H.card().getBoundingClientRect();
          return {name: b.getAttribute('aria-label') || clean(b.textContent), fromRight: Math.round(c.right - r.right), w: Math.round(r.width)};})}));
  };
  H.para = () => vis($('cfs_schoolInfo'));
  // The trunk's paragraph, line by line (it breaks lines with <br>), whatever is shown.
  H.paraLines = () => { const out = []; let cur = ''; $('cfs_schoolInfo').childNodes.forEach(n => { if (n.nodeName === 'BR') { out.push(cur); cur = ''; } else cur += n.textContent; }); out.push(cur); return out.map(clean).filter(Boolean); };
  H.paraName = () => clean(($('cfs_schoolInfo').querySelector('strong') || {}).textContent);
  H.openI = () => { const b = Array.from(H.card().querySelectorAll('button')).find(x => vis(x) && /information$/.test(x.getAttribute('aria-label') || '') && x.id !== 'anc48Info' && !x.closest('#cfs_appliedAffinity')); if (!b) return false; b.click(); return true; };
  H.window = () => ({open: getComputedStyle($('stanceInfoOverlay')).display !== 'none', title: $('stanceInfoTitle').textContent, sub: $('stanceInfoRing').textContent, body: $('stanceInfoBody').textContent});
  H.closeWindow = () => { if (getComputedStyle($('stanceInfoOverlay')).display !== 'none') $('stanceInfoClose').click(); };
  H.stage = (selId, value) => { const s = $(selId); s.value = value; s.dispatchEvent(new Event('change', {bubbles: true})); return s.value; };
  H.options = selId => Array.from($(selId).options).map(o => o.value);
  H.affinity = () => ({shown: vis($('cfs_appliedAffinity')), text: clean($('cfs_appliedAffinity').innerText), buttons: Array.from($('cfs_appliedAffinity').querySelectorAll('button')).filter(vis).map(b => b.id)});
  H.mode = m => { window.__L5R_TEST__.MODES12.set(m); };
  H.data = () => JSON.stringify(window.__L5R_TEST__.collectData());
  window.SLH = H;
}
function fixture(dir) {
  const f = JSON.parse(fs.readFileSync(A03, 'utf8')).dense; f.fields.f_name = 'B06 build';
  const file = path.join(dir, 'b06.l5r.json'); fs.writeFileSync(file, JSON.stringify(f)); return {file, name: f.fields.f_name};
}
async function open(browser, opts, fx) {
  const context = await browser.newContext(opts);
  await context.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, route => route.abort('blockedbyclient'));
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  page.on('dialog', d => d.accept().catch(() => {}));
  await page.goto(pathToFileURL(sheet).href, {waitUntil: 'domcontentloaded'});
  await page.waitForFunction(() => window.__L5R_TEST__ && window.__L5R_TEST__.CL11 && window.__L5R_TEST__.CL11.ready);
  await page.waitForFunction(() => !document.getElementById('l5rSplash'));
  await page.locator('#fileImport').setInputFiles(fx.file);
  await page.waitForFunction(n => document.getElementById('f_name').value === n, fx.name);
  await wait(400);
  await page.evaluate(install);
  await page.evaluate(async () => { const C = window.__L5R_CAROUSEL__; C.goToTab('Clan & School'); await C.whenSettled(); });
  await settle(page);
  return {context, page, errors};
}
const mode = async (page, m) => { await page.evaluate(m => window.SLH.mode(m), m); await settle(page); };

(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'b06-'));
  const fx = fixture(dir);
  const browser = await chromium.launch();
  try {
    // ---------------- Phone ----------------
    let {context, page, errors} = await open(browser, DEVICES.PHONE, fx);
    await check('SL-SEAM-PHONE', async () => {
      const s = await page.evaluate(() => ({seam: !!(window.__L5R_TEST__.SL15 && window.__L5R_TEST__.SL15.installed), on: document.body.classList.contains('sl15-on'),
        enabled: window.__L5R_TEST__.SCHOOL_ONE_LINE_ENABLED}));
      return [s.seam && s.on && s.enabled === true, s];
    });
    await mode(page, 'management');
    const before = await page.evaluate(() => window.SLH.data());
    await check('SL-HINT-MANAGE-PHONE', async () => { const h = await page.evaluate(() => window.SLH.hints()); return [h.length === 1 && h[0] === HINT, h]; });
    await check('SL-LINE-MANAGE-PHONE', async () => {
      const t = await page.evaluate(() => ({blocks: window.SLH.schoolText(), para: window.SLH.para()}));
      const b = t.blocks;
      return [!t.para && b.length === 1 && b[0].text === LINE && b[0].buttons.length === 1 && b[0].buttons[0].name === 'Kuni Shugenja information' &&
        b[0].buttons[0].fromRight <= 24, t];
    });
    await check('SL-WINDOW-PHONE', async () => {
      const opened = await page.evaluate(() => window.SLH.openI()); await settle(page);
      const w = await page.evaluate(() => window.SLH.window());
      await page.evaluate(() => window.SLH.closeWindow()); await settle(page);
      return [opened && w.open && w.title === WINDOW.title && w.sub === WINDOW.sub && w.body === WINDOW.body, {opened, w}];
    });
    await mode(page, 'play');
    await check('SL-HINT-PLAY-PHONE', async () => { const h = await page.evaluate(() => window.SLH.hints()); return [h.length === 0, h]; });
    await check('SL-LINE-PLAY-PHONE', async () => {
      const t = await page.evaluate(() => ({blocks: window.SLH.schoolText(), para: window.SLH.para()}));
      const b = t.blocks;
      return [!t.para && b.length === 1 && b[0].text === LINE && b[0].buttons.length === 1 && b[0].buttons[0].name === 'Kuni Shugenja information', t];
    });
    await check('SL-AFFINITY-STAYS-PHONE', async () => {
      const a = await page.evaluate(() => window.SLH.affinity());
      return [a.shown && /AFFINITY EARTH/i.test(a.text) && /DEFICIENCY AIR/i.test(a.text) && a.buttons.join() === 'cfs_affinityBadgeBtn,cfs_deficiencyBadgeBtn', a];
    });
    await mode(page, 'management');
    await check('SL-NOTHING-SAVED-PHONE', async () => { const after = await page.evaluate(() => window.SLH.data()); return [after === before, {same: after === before}]; });
    // Print: the card prints exactly what it prints without this unit's page class (the class is put back only if it
    // was there), and none of the unit's words reach paper.
    await check('SL-PRINT-UNCHANGED-PHONE', async () => {
      await page.emulateMedia({media: 'print'});
      const p = await page.evaluate(() => {
        const card = document.getElementById('cfsSection'), had = document.body.classList.contains('sl15-on');
        const read = () => card.innerText.replace(/\s+/g, ' ').trim();
        const withUnit = read();
        document.body.classList.remove('sl15-on'); const without = read();
        if (had) document.body.classList.add('sl15-on');
        return {had, same: withUnit === without, withUnit: withUnit.slice(0, 300)};
      });
      await page.emulateMedia({media: 'screen'});
      return [p.same && p.withUnit.indexOf(HINT) < 0 && p.withUnit.indexOf(LINE) < 0, p];
    });
    // The picker before Apply: another Crab School, then a Brotherhood School (monk notes), each staged only.
    await check('SL-FOLLOWS-PICKER-PHONE', async () => {
      const opts = await page.evaluate(() => window.SLH.options('cfs_school'));
      const other = opts.find(o => o && o !== 'Kuni Shugenja');
      await page.evaluate(o => window.SLH.stage('cfs_school', o), other); await settle(page);
      const t = await page.evaluate(() => ({blocks: window.SLH.schoolText(), name: window.SLH.paraName()}));
      return [!!other && t.name === other && t.blocks.length === 1 && t.blocks[0].text.indexOf(other + ' — ') === 0 && t.blocks[0].buttons[0].name === other + ' information', {other, t}];
    });
    await check('SL-NOTHING-LOST-MONK-PHONE', async () => {
      await page.evaluate(() => window.SLH.stage('cfs_clan', 'Brotherhood of Shinsei')); await settle(page);
      const r = await page.evaluate(() => {
        const H = window.SLH, lines = H.paraLines(), name = H.paraName(), blocks = H.schoolText();
        const opened = H.openI(); const w = H.window(); H.closeWindow();
        return {name, lines, blocks, opened, w};
      });
      const norm = s => String(s).replace(/\(names only\)/g, '').replace(/[:·—]/g, ' ').replace(/\s+/g, ' ').trim();
      const shown = norm((r.blocks[0] || {}).text + ' ' + r.w.title + ' ' + r.w.sub + ' ' + r.w.body);
      // The description's page is the window's subtitle (as approved), so a line's trailing "(page)" is looked for there.
      const missing = r.lines.map(l => norm(l.replace(r.name, '').replace(/ \(([^()]*)\)$/, (m, src) => src === r.w.sub ? '' : m))).filter(l => l && shown.indexOf(l) < 0);
      return [r.opened && r.w.open && r.lines.some(l => /^Monk: /.test(l)) && missing.length === 0, {missing, r}];
    });
    await check('SL-NO-ERRORS-PHONE', async () => [errors.length === 0, errors]);
    await context.close();
    // ---------------- Laptop ----------------
    ({context, page, errors} = await open(browser, DEVICES.DESKTOP, fx));
    await mode(page, 'management');
    await check('SL-LINE-DESKTOP', async () => {
      const t = await page.evaluate(() => ({hints: window.SLH.hints(), blocks: window.SLH.schoolText(), para: window.SLH.para()}));
      const b = t.blocks;
      return [t.hints.length === 1 && t.hints[0] === HINT && !t.para && b.length === 1 && b[0].text === LINE && b[0].buttons.length === 1 && b[0].buttons[0].fromRight <= 40, t];
    });
    await check('SL-NO-ERRORS-DESKTOP', async () => [errors.length === 0, errors]);
    await context.close();
  } finally {
    await browser.close();
    fs.rmSync(dir, {recursive: true, force: true});
  }
  let passed = 0;
  for (const id of pins.checks) { const ok = seen[id] === true; if (ok) passed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + (id in seen ? '' : ' (never ran)')); }
  const extra = Object.keys(seen).filter(id => !pins.checks.includes(id));
  if (extra.length) console.log('UNPINNED ' + extra.join(', '));
  console.log(passed + '/' + pins.checks.length + ' checks passed');
  process.exit(passed === pins.checks.length && !extra.length ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });
