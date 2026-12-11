'use strict';
// Step 3 after Phase 15 (the Combat tab: actions and wounds), mock-ups: makes the board's test characters through the
// sheet's own controls (Clan, Family and School pickers with their Apply buttons, the Skills and Weapons add lists, the
// Armor & TN boxes), as make-kakita.cjs did for Phase 16 (Part H), then saves collectData() as importable files.
// Read-only towards the application: the live sheet is opened from its file and nothing is written back.
//   sh run.sh make-chars.cjs
const C = require('./common.cjs'); const {fs, path, chromium, settle, wait, tab, mode, open} = C;
const OUT = __dirname;
async function make(b, spec) {
  const {c, p} = await open(b, false, null);
  await p.evaluate(() => { const v = document.getElementById('cl11View'); if (v && getComputedStyle(v).display !== 'none' && window.__L5R_TEST__.CL11.close) window.__L5R_TEST__.CL11.close(); });
  await mode(p, 'management'); await tab(p, 'Clan & School');
  const confirm = async () => { await wait(300); const ok = p.locator('#appConfirmOk'); if (await ok.isVisible().catch(() => false)) { await ok.click(); await wait(300); } };
  const pick = async (id, label) => { const v = await p.evaluate(([id, label]) => { const s = document.getElementById(id); const o = [...s.options].find(o => o.textContent.trim() === label || o.value === label); return o ? o.value : null; }, [id, label]); if (v === null) throw new Error('no option ' + label + ' in ' + id); await p.selectOption('#' + id, v); await wait(300); };
  await pick('cfs_clan', spec.clan); await pick('cfs_family', spec.family); await p.click('#cfs_applyFamily'); await confirm();
  await pick('cfs_school', spec.school); await p.click('#cfs_applySchool'); await confirm();
  await tab(p, 'Skills');
  for (const [sk, r] of Object.entries(spec.skills || {})) {
    const has = await p.evaluate(n => [...document.querySelectorAll('#skillsBody .sk-name')].some(e => e.value === n), sk);
    if (!has) { await p.evaluate(n => { const s = document.getElementById('skillQuickAdd'); s.value = n; s.dispatchEvent(new Event('change', {bubbles: true})); }, sk); await wait(300); }
    await p.evaluate(([n, r]) => { for (const tr of document.querySelectorAll('#skillsBody tr')) { const a = tr.querySelector('.sk-name'), b = tr.querySelector('.sk-rank');
      if (a && b && a.value === n) { b.value = String(r); b.dispatchEvent(new Event('input', {bubbles: true})); b.dispatchEvent(new Event('change', {bubbles: true})); } } }, [sk, r]);
  }
  await mode(p, 'play'); await tab(p, 'Combat');
  await p.evaluate(() => { document.getElementById('weaponsDetails').open = true; document.getElementById('armorTnDetails').open = true; });
  for (const w of spec.weapons || []) {
    await p.evaluate(n => { const s = document.getElementById('weaponQuickAdd'); s.value = n; s.dispatchEvent(new Event('change', {bubbles: true})); }, w.name); await wait(250);
    if (w.hand) await p.evaluate(([n, h]) => { const tr = [...document.querySelectorAll('#weaponsBody tr')].reverse().find(t => t.querySelector('.wp-name').value === n);
      const s = tr.querySelector('.wp-hand'); s.value = h; s.dispatchEvent(new Event('change', {bubbles: true})); }, [w.name, w.hand]);
  }
  if (spec.armor) await p.evaluate(a => { for (const [id, v] of Object.entries({f_armorName: a.name, f_armorTN: a.tn, f_armorRed: a.red})) { const e = document.getElementById(id); e.value = String(v); e.dispatchEvent(new Event('input', {bubbles: true})); e.dispatchEvent(new Event('change', {bubbles: true})); } }, spec.armor);
  await tab(p, 'Identity');
  await p.evaluate(n => { const e = document.getElementById('f_name'); e.value = n; e.dispatchEvent(new Event('input', {bubbles: true})); e.dispatchEvent(new Event('change', {bubbles: true})); }, spec.name);
  await p.evaluate(() => window.__L5R_TEST__.recalcAll());
  const data = await p.evaluate(() => window.__L5R_TEST__.collectData());
  const file = path.join(OUT, spec.file); fs.writeFileSync(file, JSON.stringify(data, null, 1) + '\n');
  const seen = await p.evaluate(() => ({name: document.getElementById('f_name').value, school: document.getElementById('f_school').value,
    weapons: [...document.querySelectorAll('#weaponsBody tr')].map(t => [t.querySelector('.wp-name').value, t.querySelector('.wp-hand').value, t.querySelector('.wp-roll').value || t.querySelector('.wp-roll').placeholder]),
    tn: document.getElementById('f_currentTN').value, init: document.getElementById('f_initiative').value}));
  console.log(spec.file, JSON.stringify(seen), 'errors', JSON.stringify(p.errors), 'dialogs', JSON.stringify(p.dialogs));
  await c.close();
}
(async () => {
  const b = await chromium.launch();
  await make(b, {file: 's3-mirumoto.json', name: 'Mirumoto Kenji', clan: 'Dragon', family: 'Mirumoto', school: 'Mirumoto Bushi',
    skills: {Kenjutsu: 3, Defense: 1}, weapons: [{name: 'Katana', hand: 'main'}, {name: 'Wakizashi', hand: 'off'}, {name: 'Yumi'}],
    armor: {name: 'Light Armor', tn: 5, red: 3}});
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
