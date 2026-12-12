'use strict';
// Phase 17 (Part H), release 17a: makes the device round's two characters with the LIVE sheet (Phase 16, build
// 3d01ae23, the file given first), so they load in every preview the way a player's own saved character does (no
// Phase 17 fields in them):
//   "P17 Mirumoto Kenji.json": the step 3 board's Mirumoto Kenji (qa/build/mirumoto.json: Katana, Wakizashi, Yumi,
//     Light Armor) with the Kata Striking as Fire (unit 17.3) and 20 Willow Leaf arrows, an Equipment row made through
//     the sheet's own Add (unit 17.10);
//   "P17 Kuni Shugenja (dense).json": the dense character earlier rounds used (Release 15a A03's: a Kuni Shugenja,
//     Blind, with Sense, Commune and Summon) with the Kiho Soul of the Four Winds (unit 17.3). The sheet lets only a
//     Monk or Shugenja activate Kiho, so the Kiho goes on the Shugenja.
// The Kata and Kiho are written to the Techniques list exactly as the sheet's own library add writes them
// (050-kiho-rules.js, word for word); the add list offers neither to these characters, so they are written directly,
// for 17.3's checks only. Then each file is imported into the sheet given second (the 17a build) on phone and laptop,
// and what the Actions card shows is printed.
//   node make-characters.cjs <live sheet.html> <17a sheet.html>
const path = require('path'), fs = require('fs');
const L = require(path.join(__dirname, '..', 'build', 'lib.cjs'));
const [LIVE, BUILD] = process.argv.slice(2);
if (!LIVE || !BUILD) { console.error('usage: node make-characters.cjs <live sheet.html> <17a sheet.html>'); process.exit(2); }
const KATA = {name: 'Striking as Fire', cost: 3,
  desc: '[Kata — Fire 3] Full Attack Stance: add your Fire Ring to one attack roll per round.'};
const KIHO = {name: 'Soul of the Four Winds', cost: 4,
  desc: '[Kiho — Air 4, Internal] Armor TN increases by your Insight Rank plus your Air Ring while active.' +
    ' Activation: Void Point (Free Action), or Meditation / Void vs. TN 15 (Complex Action) or TN 30 (Simple Action).'};
const MADE = [
  {fixture: 'mirumoto', name: 'P17 Mirumoto Kenji', tech: [KATA], arrows: 20},
  {fixture: 'dense', name: 'P17 Kuni Shugenja (dense)', tech: [KIHO], arrows: 0}
];
(async () => {
  const b = await L.chromium.launch();
  console.log('live', JSON.stringify(L.sheetInfo(LIVE)));
  for (const m of MADE) {
    const out = path.join(__dirname, m.name + '.json');
    const {c, p} = await L.open(b, false, LIVE, m.fixture); await L.mode(p, 'play');
    await p.evaluate(m => {
      const S = window.__L5R_TEST__, list = document.getElementById('techList');
      m.tech.forEach(t => list.appendChild(S.makeEntry(t, true, 'XP')));
      if (m.arrows) {
        document.getElementById('addEquip').click();
        const tr = document.querySelector('#equipBody tr:last-child');
        const n = tr.querySelector('.eq-name'); n.value = 'Arrows — Willow Leaf'; n.dispatchEvent(new Event('input', {bubbles: true})); n.dispatchEvent(new Event('change', {bubbles: true}));
        const q = tr.querySelector('.eq-qty'); q.value = String(m.arrows); q.dispatchEvent(new Event('input', {bubbles: true})); q.dispatchEvent(new Event('change', {bubbles: true}));
      }
      const f = document.getElementById('f_name'); f.value = m.name; f.dispatchEvent(new Event('input', {bubbles: true})); f.dispatchEvent(new Event('change', {bubbles: true}));
      S.recalcAll();
    }, m);
    await L.wait(500); await L.settle(p);
    const data = await p.evaluate(() => window.__L5R_TEST__.collectData());
    fs.writeFileSync(out, JSON.stringify(data, null, 1) + '\n');
    console.log('wrote', out, 'weapons', JSON.stringify(data.weapons.map(w => w.name + ':' + w.hand + (w.equipped === undefined ? '' : ':' + w.equipped))),
      'tech', JSON.stringify(data.tech.map(t => t.name)), 'errors', JSON.stringify(p.errors), 'dialogs', JSON.stringify(p.dialogs));
    await c.close();
  }
  // Imported fresh into the 17a build, as on the devices.
  console.log('17a', JSON.stringify(L.sheetInfo(BUILD)));
  for (const m of MADE) for (const phone of [true, false]) {
    const out = path.join(__dirname, m.name + '.json');
    const n = await b.newContext(phone ? L.PHONE : L.LAPTOP), q = await n.newPage(); q.errors = []; q.on('pageerror', e => q.errors.push(String(e)));
    q.dialogs = []; q.on('dialog', d => { q.dialogs.push(d.message()); d.accept().catch(() => {}); });
    await q.goto(L.pathToFileURL(BUILD).href, {waitUntil: 'domcontentloaded'});
    await q.waitForFunction(() => window.__L5R_TEST__?.CL11?.ready, null, {timeout: 60000}); await q.waitForFunction(() => !document.getElementById('l5rSplash'), null, {timeout: 30000});
    await q.locator('#fileImport').setInputFiles(out); await q.waitForFunction(n => document.getElementById('f_name').value === n, m.name, {timeout: 20000}); await L.wait(500);
    await L.mode(q, 'play'); await L.tab(q, 'Combat');
    const shown = await q.evaluate(() => {
      const S = window.__L5R_TEST__, rows = g => [...document.querySelectorAll('#ac171Actions .ac171-rows[data-group="' + g + '"] .ac171-row')].map(r => r.innerText.replace(/\s+/g, ' ').trim());
      return {complex: rows('complex'), simple: rows('simple'), free: rows('free'),
        voidKiho: ((() => { const v = [...document.querySelectorAll('#voidSpendButtons button')].find(x => /activate a kiho/i.test(x.textContent)); return v ? (v.disabled ? 'disabled' : 'enabled') : 'none'; })()),
        equipped: S.OE175 ? S.OE175.equipped().map(t => S.OE175.name(t) + ':' + S.getRowHand(t)) : null, armour: S.AR177 ? S.AR177.state : null};
    });
    console.log(m.name, phone ? 'phone' : 'laptop', JSON.stringify(shown), 'errors', JSON.stringify(q.errors), 'dialogs', JSON.stringify(q.dialogs));
    await n.close();
  }
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
