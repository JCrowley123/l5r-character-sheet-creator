'use strict';
// Phase 17 (Part H), unit 17.11 (The Wounds Window): its own checks, from the phase's shared engine
// (../../qa/build/harness-core-17b.cjs), pinned by expected-checks.json in this folder.
//   node wounds-window-harness.cjs [sheet.html]          default: the Phase 0 build
//   node wounds-window-harness.cjs --pin [sheet.html]    run without the pins and write them from this run (only when every check passed)
const path = require('path'), fs = require('fs');
const core = require(path.join(__dirname, '..', '..', 'qa', 'build', 'harness-core-17b.cjs'));
const args = process.argv.slice(2), pin = args.includes('--pin'), sheet = args.find(a => !a.startsWith('--'));
const pins = path.join(__dirname, 'expected-checks.json');
if (pin) {
  const log = console.log, ids = []; let failed = 0;
  console.log = (...a) => { const s = a.join(' '); const m = /^(PASS|FAIL) (\S+)/.exec(s); if (m) { ids.push(m[2]); if (m[1] === 'FAIL') failed++; } log(...a); };
  fs.writeFileSync(pins + '.tmp', JSON.stringify({checks: []}));
  core.run('17.11', pins + '.tmp', sheet).then(() => {
    fs.unlinkSync(pins + '.tmp');
    const own = ids.filter(i => i !== 'EXPECTED-IDS');
    if (failed > (ids.includes('EXPECTED-IDS') ? 1 : 0)) { log('Not pinned: a check failed.'); process.exitCode = 1; return; }
    fs.writeFileSync(pins, JSON.stringify({unit: '17.11', marker: 'PART H PHASE 17.11', checks: own}, null, 1) + '\n');
    log('Pinned ' + own.length + ' checks.'); process.exitCode = 0;
  });
} else core.run('17.11', pins, sheet);
