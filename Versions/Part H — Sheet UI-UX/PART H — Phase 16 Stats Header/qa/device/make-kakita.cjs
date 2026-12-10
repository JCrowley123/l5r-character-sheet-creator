'use strict';
// Phase 16 (Part H): makes the 16.8 device-round character, "P16 Kakita Bushi (Initiative).json", through the sheet's own
// controls (Clan, Family and School pickers with their Apply buttons, the Skills and Weapons "add" lists), then saves
// collectData() as an importable file. Also prints what 16.8 shows for it.   node make-kakita.cjs [sheet.html]
const path = require('path'), fs = require('fs');
const L = require(path.join(__dirname, '..', 'build', 'lib.cjs'));
const OUT = path.join(__dirname, 'P16 Kakita Bushi (Initiative).json');
(async () => {
  const b = await L.chromium.launch();
  const {c, p} = await L.open(b, false, process.argv[2] || L.BUILD, null);
  await p.evaluate(() => { const v = document.getElementById('cl11View'); if (v && getComputedStyle(v).display !== 'none') window.__L5R_TEST__.CL11.close && window.__L5R_TEST__.CL11.close(); });
  await L.mode(p, 'manage'); await L.tab(p, 'Clan & School');
  const confirm = async () => { await L.wait(300); const ok = p.locator('#appConfirmOk'); if (await ok.isVisible().catch(() => false)) { await ok.click(); await L.wait(300); } };
  const pick = async (id, label) => { const v = await p.evaluate(([id, label]) => { const s = document.getElementById(id); const o = [...s.options].find(o => o.textContent.trim() === label || o.value === label); return o ? o.value : null; }, [id, label]); if (v === null) throw new Error('no option ' + label + ' in ' + id); await p.selectOption('#' + id, v); await L.wait(300); };
  await pick('cfs_clan', 'Crane'); await pick('cfs_family', 'Kakita');
  await p.click('#cfs_applyFamily'); await confirm();
  await pick('cfs_school', 'Kakita Bushi');
  await p.click('#cfs_applySchool'); await confirm();
  await p.fill('#f_name', 'P16 Kakita Bushi (Initiative)'); await p.dispatchEvent('#f_name', 'input');
  // Skills: Iaijutsu (a Kakita School Skill) to Rank 3; Polearms added and set to Rank 3.
  await L.tab(p, 'Skills');
  const hasPole = await p.evaluate(() => [...document.querySelectorAll('#skillsBody .sk-name')].some(e => e.value === 'Polearms'));
  if (!hasPole) { await p.evaluate(() => { const s = document.getElementById('skillQuickAdd'); s.value = 'Polearms'; s.dispatchEvent(new Event('change', {bubbles: true})); }); await L.wait(300); }
  await p.evaluate(() => { for (const tr of document.querySelectorAll('#skillsBody tr')) { const n = tr.querySelector('.sk-name'), r = tr.querySelector('.sk-rank');
    if (n && r && (n.value === 'Iaijutsu' || n.value === 'Polearms')) { r.value = '3'; r.dispatchEvent(new Event('input', {bubbles: true})); r.dispatchEvent(new Event('change', {bubbles: true})); } } });
  await L.tab(p, 'Combat');
  await p.evaluate(() => { const s = document.getElementById('weaponQuickAdd'); s.value = 'Nagamaki'; s.dispatchEvent(new Event('change', {bubbles: true})); window.__L5R_TEST__.recalcAll(); });
  await L.tab(p, 'Identity');
  await p.evaluate(() => { const n = document.getElementById('f_name'); n.value = 'P16 Kakita Bushi (Initiative)'; n.dispatchEvent(new Event('input', {bubbles: true})); n.dispatchEvent(new Event('change', {bubbles: true})); });
  await L.mode(p, 'play'); await L.settle(p);
  const shown = await p.evaluate(() => { const T = window.__L5R_TEST__, l = document.getElementById('ib168Line');
    const sk = n => { const tr = [...document.querySelectorAll('#skillsBody tr')].find(tr => (tr.querySelector('.sk-name') || {}).value === n); return tr ? tr.querySelector('.sk-rank').value : null; };
    return {name: document.getElementById('f_name').value, school: document.getElementById('f_school').value, iaijutsu: sk('Iaijutsu'), polearms: sk('Polearms'),
      weapons: [...document.querySelectorAll('#weaponsBody tr .wp-skill')].map(e => e.value), initiative: document.getElementById('f_initiative').value,
      line: l && getComputedStyle(l).display !== 'none' ? l.textContent : null, header: (document.querySelector('#sh161Header [data-stat="initiative"] .sh161-v') || {}).textContent,
      data: T.collectData()}; });
  fs.writeFileSync(OUT, JSON.stringify(shown.data, null, 1) + '\n');
  delete shown.data; console.log(JSON.stringify(shown, null, 1));
  // The file imports cleanly into a fresh sheet and shows the same line (laptop and phone).
  for (const phone of [false, true]) {
    const n = await b.newContext(phone ? L.PHONE : L.LAPTOP), q = await n.newPage(); q.errors = []; q.on('pageerror', e => q.errors.push(String(e)));
    await q.goto(L.pathToFileURL(process.argv[2] || L.BUILD).href, {waitUntil: 'domcontentloaded'});
    await q.waitForFunction(() => window.__L5R_TEST__?.CL11?.ready, null, {timeout: 60000}); await q.waitForFunction(() => !document.getElementById('l5rSplash'), null, {timeout: 30000});
    await q.locator('#fileImport').setInputFiles(OUT); await q.waitForFunction(() => document.getElementById('f_name').value === 'P16 Kakita Bushi (Initiative)', null, {timeout: 20000}); await L.wait(500);
    console.log(phone ? 'phone' : 'laptop', JSON.stringify(await q.evaluate(() => ({line: (document.getElementById('ib168Line') || {}).textContent, init: document.getElementById('f_initiative').value}))), 'errors', JSON.stringify(q.errors));
    await n.close();
  } console.log('errors', JSON.stringify(p.errors), 'dialogs', JSON.stringify(p.dialogs)); console.log('wrote', OUT);
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
