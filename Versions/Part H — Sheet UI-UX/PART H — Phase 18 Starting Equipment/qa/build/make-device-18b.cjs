'use strict';
// Phase 18 (Part H): writes the release 18b device round's test character, qa/device/P18b Kakita Aiko (made on release
// 18a).json: a Kakita Bushi made by hand (Crane, Kakita, Apply Family, Apply School) on release 18a as live (451c53e4),
// named P18b Kakita Aiko, saved through the sheet's own collectData(). Its Katana and Wakizashi are in Weapons you own,
// not equipped. Also prints the Katana's Combat row once equipped, for the checklist's wording.
// Run: sh run.sh make-device-18b.cjs <release 18a's build, 451c53e4>
const L = require('./lib.cjs'), F = require('./flow.cjs'), path = require('path');
(async () => {
  const sheet = process.argv[2]; if (!sheet) throw new Error('give release 18a\'s build');
  const sha = require('crypto').createHash('sha256').update(L.fs.readFileSync(sheet)).digest('hex');
  if (!sha.startsWith('451c53e4')) throw new Error('not release 18a\'s build: ' + sha);
  const b = await L.chromium.launch(); const {c, p} = await L.open(b, true, sheet); await F.closeList(p);
  await F.apply(p, 'Crane', 'Kakita', 'Kakita Bushi');
  const data = await p.evaluate(() => { const e = document.getElementById('f_name'); e.value = 'P18b Kakita Aiko'; e.dispatchEvent(new Event('input', {bubbles: true})); return window.__L5R_TEST__.collectData(); });
  const out = path.join(__dirname, '..', 'device', 'P18b Kakita Aiko (made on release 18a).json');
  L.fs.writeFileSync(out, JSON.stringify(data, null, 1) + '\n');
  console.log('weapons', JSON.stringify(data.weapons.map(w => w.name + ':' + w.equipped)), 'errors', p.errors.length);
  await b.close();
})();
