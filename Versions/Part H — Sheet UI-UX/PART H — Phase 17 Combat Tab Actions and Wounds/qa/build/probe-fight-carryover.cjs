'use strict';
// Phase 17 (Part H) 17b device round, check 32: the probe behind the revision board's card 5 (14 December 2026).
// Kenji in a fight (Round 3, Defense, a Void Point spent), then another saved character opened from the Characters list:
// what it shows, what a save of it holds, and Kenji opened again. Usage: sh run.sh probe-fight-carryover.cjs [build | <sheet.html>]
const L = require('./lib.cjs');
const sheet = process.argv[2] && process.argv[2] !== 'build' ? process.argv[2] : null;
const T = (p, f, a) => p.evaluate(f, a);
const until = (p, f, a) => p.waitForFunction(f, a, {timeout: 20000});
const state = p => T(p, () => ({name: document.getElementById('f_name').value, active: document.getElementById('isCombatActive').value,
  toggle: document.getElementById('combatActiveToggle').checked, round: document.getElementById('combatRoundNumber').value,
  stance: document.getElementById('combatStance').value, ledger: document.getElementById('combatRoundLedger').value,
  wounds: document.getElementById('f_woundsTaken').value,
  log: [...document.querySelectorAll('#wl1712Log .wl1712-row, #wl1712Log li')].map(e => e.textContent.trim().slice(0, 60)),
  banner: (e => e && !e.hidden ? e.textContent.trim().slice(0, 80) : null)(document.getElementById('fk1714Kept'))}));
(async () => {
  const b = await L.chromium.launch();
  const {c, p} = await L.open(b, true, sheet, 'dense');
  await T(p, () => document.getElementById('btnSave').click()); await until(p, () => !!document.getElementById('charSelect').value);
  const idA = await T(p, () => document.getElementById('charSelect').value);
  await T(p, () => window.__L5R_TEST__.CL11.createNew()); await L.wait(800);
  await T(p, d => window.__L5R_TEST__.applyData(d), L.FIX.mirumoto); await L.wait(600);
  await T(p, () => document.getElementById('btnSave').click()); await L.wait(800);
  const idB = await T(p, () => document.getElementById('charSelect').value);
  console.log('ids', idA, idB, idA !== idB);
  await L.mode(p, 'play'); await L.tab(p, 'Combat');
  await T(p, () => document.getElementById('combatActiveToggle').click()); await L.wait(300);
  await T(p, () => { document.getElementById('btnNextRound').click(); document.getElementById('btnNextRound').click(); }); await L.wait(300);
  await T(p, () => document.querySelector('.stance-tile-btn[data-stance="defense"]').click()); await L.wait(300);
  const wd = await T(p, () => !!(window.__L5R_TEST__.WD1711 && window.__L5R_TEST__.WD1711.installed));
  if (wd) { await T(p, () => document.getElementById('wd1711OpenTake').click()); await L.wait(300); await p.fill('#wd1711Damage', '20');
    await T(p, () => document.getElementById('wd1711Void').click()); await L.wait(100); await T(p, () => document.getElementById('wd1711Take').click()); await L.wait(400); }
  else await T(p, () => window.__L5R_TEST__.spendVoid('+1k1'));
  console.log('Kenji in a fight :', JSON.stringify(await state(p)));
  await T(p, () => window.__L5R_TEST__.CL11.flush()); await L.wait(300);
  await T(p, id => window.__L5R_TEST__.CL11.openCharacter(id), idA); await until(p, () => /dense audit/.test(document.getElementById("f_name").value)); await L.wait(800);
  console.log('Kuni opened     :', JSON.stringify(await state(p)));
  await T(p, () => window.__L5R_TEST__.CL11.flush()); await L.wait(300);
  await p.locator('#combatActiveToggle').scrollIntoViewIfNeeded(); console.log('Kuni would save  :', JSON.stringify(await T(p, () => { const f = window.__L5R_TEST__.collectData().fight1714; return f ? {active: f.active, round: f.round, stance: f.stance, ledger: f.ledger} : null; }))); await T(p, () => document.getElementById('btnSave').click()); await L.wait(800); await T(p, () => window.__L5R_TEST__.CL11.flush()); await L.wait(300);
  await T(p, () => window.__L5R_TEST__.CL11.load());
  console.log('Kuni as saved   :', JSON.stringify(await T(p, id => { const e = window.__L5R_TEST__.CL11.find(id); const d = e && e.data; return d ? {fight: d.fight1714 ? {active: d.fight1714.active, round: d.fight1714.round} : null, isCombat: (d.fields || {}).isCombatActive, round: (d.fields || {}).combatRoundNumber} : 'no entry'; }, idA)));
  await T(p, id => window.__L5R_TEST__.CL11.openCharacter(id), idB); await until(p, () => /Kenji/.test(document.getElementById('f_name').value)); await L.wait(800);
  console.log('Kenji reopened  :', JSON.stringify(await state(p)));
  await T(p, () => window.__L5R_TEST__.CL11.flush()); await L.wait(300);
  await T(p, id => window.__L5R_TEST__.CL11.openCharacter(id), idA); await until(p, () => /dense audit/.test(document.getElementById("f_name").value)); await L.wait(800);
  console.log('Kuni again      :', JSON.stringify(await state(p)));
  console.log('errors', p.errors.length, p.dialogs.length);
  await c.close(); await b.close();
})().catch(e => { console.error('FAILED', e.message.slice(0, 400)); process.exit(1); });
