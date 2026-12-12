'use strict';
// Phase 17 (Part H), release 17a: makes the device round's character, "P17 Mirumoto Kenji.json", with the LIVE sheet
// (Phase 16, build 3d01ae23, the file given first), so it loads in every preview the way a player's own saved character
// does (no Phase 17 fields in it). It is the step 3 board's Mirumoto Kenji (qa/build/mirumoto.json: Katana, Wakizashi,
// Yumi, Light Armor), with three things added for the round:
//   - the Kata Striking as Fire and the Kiho Soul of the Four Winds, written to the Techniques list exactly as the
//     sheet's own library add writes them (050-kiho-rules.js); the add list itself offers neither to a Rank 1 Mirumoto,
//     so they are written directly, for unit 17.3's checks only;
//   - 20 Willow Leaf arrows, as an Equipment row through the sheet's own Add (unit 17.10).
// Then it imports the file into the sheet given second (the 17a build) on phone and laptop and prints what shows.
//   node make-mirumoto.cjs <live sheet.html> <17a sheet.html>
const path = require('path'), fs = require('fs');
const L = require(path.join(__dirname, '..', 'build', 'lib.cjs'));
const OUT = path.join(__dirname, 'P17 Mirumoto Kenji.json');
const NAME = 'P17 Mirumoto Kenji';
const [LIVE, BUILD] = process.argv.slice(2);
if (!LIVE || !BUILD) { console.error('usage: node make-mirumoto.cjs <live sheet.html> <17a sheet.html>'); process.exit(2); }
(async () => {
  const b = await L.chromium.launch();
  console.log('live', JSON.stringify(L.sheetInfo(LIVE)));
  const {c, p} = await L.open(b, false, LIVE, 'mirumoto'); await L.mode(p, 'play');
  await p.evaluate(name => {
    const S = window.__L5R_TEST__, list = document.getElementById('techList');
    // The library add's own text (050-kiho-rules.js), word for word.
    list.appendChild(S.makeEntry({name: 'Striking as Fire', cost: 3,
      desc: '[Kata — Fire 3] Full Attack Stance: add your Fire Ring to one attack roll per round.'}, true, 'XP'));
    list.appendChild(S.makeEntry({name: 'Soul of the Four Winds', cost: 4,
      desc: '[Kiho — Air 4, Internal] Armor TN increases by your Insight Rank plus your Air Ring while active.' +
        ' Activation: Void Point (Free Action), or Meditation / Void vs. TN 15 (Complex Action) or TN 30 (Simple Action).'}, true, 'XP'));
    document.getElementById('addEquip').click();
    const tr = document.querySelector('#equipBody tr:last-child');
    const n = tr.querySelector('.eq-name'); n.value = 'Arrows — Willow Leaf'; n.dispatchEvent(new Event('input', {bubbles: true})); n.dispatchEvent(new Event('change', {bubbles: true}));
    const q = tr.querySelector('.eq-qty'); q.value = '20'; q.dispatchEvent(new Event('input', {bubbles: true})); q.dispatchEvent(new Event('change', {bubbles: true}));
    const f = document.getElementById('f_name'); f.value = name; f.dispatchEvent(new Event('input', {bubbles: true})); f.dispatchEvent(new Event('change', {bubbles: true}));
    S.recalcAll();
  }, NAME);
  await L.wait(500); await L.settle(p);
  const data = await p.evaluate(() => window.__L5R_TEST__.collectData());
  fs.writeFileSync(OUT, JSON.stringify(data, null, 1) + '\n');
  console.log('wrote', OUT, 'weapons', JSON.stringify(data.weapons.map(w => w.name + ':' + w.hand + (w.equipped === undefined ? '' : ':' + w.equipped))),
    'tech', JSON.stringify(data.tech.map(t => t.name)), 'equip', JSON.stringify(data.equip.map(e => e.name + ' x' + e.qty)), 'errors', JSON.stringify(p.errors), 'dialogs', JSON.stringify(p.dialogs));
  await c.close();
  // Imported fresh into the 17a build, as on the devices.
  console.log('17a', JSON.stringify(L.sheetInfo(BUILD)));
  for (const phone of [true, false]) {
    const n = await b.newContext(phone ? L.PHONE : L.LAPTOP), q = await n.newPage(); q.errors = []; q.on('pageerror', e => q.errors.push(String(e)));
    q.dialogs = []; q.on('dialog', d => { q.dialogs.push(d.message()); d.accept().catch(() => {}); });
    await q.goto(L.pathToFileURL(BUILD).href, {waitUntil: 'domcontentloaded'});
    await q.waitForFunction(() => window.__L5R_TEST__?.CL11?.ready, null, {timeout: 60000}); await q.waitForFunction(() => !document.getElementById('l5rSplash'), null, {timeout: 30000});
    await q.locator('#fileImport').setInputFiles(OUT); await q.waitForFunction(n => document.getElementById('f_name').value === n, NAME, {timeout: 20000}); await L.wait(500);
    await L.mode(q, 'play'); await L.tab(q, 'Combat');
    const shown = await q.evaluate(() => {
      const S = window.__L5R_TEST__, rows = g => [...document.querySelectorAll('#ac171Actions .ac171-rows[data-group="' + g + '"] .ac171-row')].map(r => r.innerText.replace(/\s+/g, ' ').trim());
      return {complex: rows('complex'), simple: rows('simple'), free: rows('free'),
        equipped: S.OE175 ? S.OE175.equipped().map(t => S.OE175.name(t) + ':' + S.getRowHand(t)) : null, armour: S.AR177 ? S.AR177.state : null};
    });
    console.log(phone ? 'phone' : 'laptop', JSON.stringify(shown, null, 1), 'errors', JSON.stringify(q.errors), 'dialogs', JSON.stringify(q.dialogs));
    await n.close();
  }
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
