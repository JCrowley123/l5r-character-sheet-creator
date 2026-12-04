// Release 15b group 3 (B06, B10, B11, B11.1, B16, B06.1 revision 1): B06 14 + B10 11 + B11 10 + B11.1 14 + B16 12 + B06.1 15 + the B18 group's 7,644 = 7,720; older counts unchanged.
'use strict';
// The B18 group's own runner is reached as a child and flattened (it lists B18 to B18.4 and group 2's 7,562).
// Two older harnesses follow B10's switch (FN15), declared in B10's and those layers' ROLLBACK.md: the Spell Names fix's
// spell-names-harness.js (16) and Search Facets' dependency-harness.js (14, test-only). Each keeps its ids and its count,
// so no older count changes with the group present; changedHarnesses below pins those two counts as well as the six units'.
// A third follows B06.1's (body.lr15-on), found by run 1 of the full pass (4 December 2026): Release 15a A03's
// compact-skills-harness.js, OTHER-GRIDS-UNCHANGED, with the same ids and count (37), pinned below too.
const path = require('path'), {spawnSync} = require('child_process');
if (!process.argv[2]) throw new Error('Pass the built sheet path.');
const sheet = path.resolve(process.argv[2]);
let passed = 0, total = 0, failed = 0;
const R15B = path.resolve(__dirname, '../../..');
const suites = [
  [path.join(R15B, 'B06 — The School in One Line/qa/school-line-harness.js'), 14],
  [path.join(R15B, 'B10 — Old Spell Names Kept for Search Only/qa/old-names-harness.js'), 11],
  [path.join(R15B, 'B11 — Blackmail on Four Different People/qa/blackmail-words-harness.js'), 10],
  [path.join(R15B, 'B11.1 — Every Counted Requirement in Search/qa/counted-requirements-harness.js'), 14],
  [path.join(R15B, 'B16 — One Link for a Page Range/qa/page-range-harness.js'), 12],
  [path.join(R15B, "B06.1 — The Clan Picker in Line and the Badges' Ring i/qa/line-ring-harness.js"), 15],
  [path.join(R15B, 'B18 — One Name per Button Job/qa/qualify/current-suite-runner.js'), 7644]
];
for (const [file, expected] of suites) {
  const run = spawnSync(process.execPath, [file, sheet], {
    env: process.env, encoding: 'utf8', timeout: 7200000, maxBuffer: 64 * 1024 * 1024
  });
  const output = (run.stdout || '') + (run.stderr || '');
  process.stdout.write(output);
  const count = [...output.matchAll(/(?:COMBINED )?(\d+)\/(\d+) checks passed/g)].at(-1);
  if (!count || Number(count[2]) !== expected) {
    console.error('Unexpected check count for ' + file + ': expected ' + expected);
    failed++;
  }
  if (count) { passed += Number(count[1]); total += Number(count[2]); }
  if (run.status !== 0 || run.error) failed++;
}
console.log('COMBINED ' + passed + '/' + total + ' checks passed');
process.exitCode = total === 7720 && passed === total && failed === 0 ? 0 : 1;

module.exports.changedHarnesses = {
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B06 — The School in One Line/qa/school-line-harness.js": 14,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B10 — Old Spell Names Kept for Search Only/qa/old-names-harness.js": 11,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B11 — Blackmail on Four Different People/qa/blackmail-words-harness.js": 10,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B11.1 — Every Counted Requirement in Search/qa/counted-requirements-harness.js": 14,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B16 — One Link for a Page Range/qa/page-range-harness.js": 12,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B06.1 — The Clan Picker in Line and the Badges' Ring i/qa/line-ring-harness.js": 15,
  "BUGFIX — Spell Names Match the Books/qa/spell-names-harness.js": 16,
  "PART K — Phase 14.1 Search Facets/qa/dependency-harness.js": 14,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/A03 — Top-Aligned Columns and Compact Skill Cards/qa/compact-skills-harness.js": 37,
  // The B18 group's pinned counts, unchanged:
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B18 — One Name per Button Job/qa/button-names-harness.js": 35,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B18.1 — One Size for Reset/qa/reset-size-harness.js": 11,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B18.2 — The i at the End of Its Row/qa/info-row-end-harness.js": 11,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B18.3 — Luck Without Its i/qa/luck-without-i-harness.js": 12,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B18.4 — One Look for Rank Windows/qa/rank-windows-harness.js": 13,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/A14 — One Net Wound Penalty/qa/net-wound-harness.js": 17,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B04 — One Armor TN Breakdown/qa/armor-tn-harness.js": 12,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B17 — One Row for Kharmic Tie/qa/kharmic-row-harness.js": 13,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/A08 — One Undo for Quick Taps/qa/quick-tap-undo-harness.js": 21,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/A09 — Phone Text Entry and Repeated Taps/qa/phone-text-entry-harness.js": 20,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/A04 — One Information Pattern/qa/info-pattern-harness.js": 35,
  "BUGFIX — Ancestor Gifts Used and Favour/qa/ancestor-gifts-harness.js": 12,
  "PART I — Phase 4.5 Modal-Configured Advantages-Disadvantages/qa/adv-config-expansion-harness.js": 48,
  "PART I — Phase 4.5.4 Configuration UX Pass/qa/adv-config-ux-harness.js": 28,
  "PART I — Phase 4.5.7 Unlucky/qa/disadv-unlucky-harness.js": 32,
  "PART K — Phase 11 Characters List and Save Model/qa/characters-harness.js": 70,
  "PART I — Phase 4.8 Ancestors/qa/ancestors-harness.js": 349,
  "PART I — Phase 4.5.32 Damage, Sessions and XP/qa/damage-sessions-xp-harness.js": 69,
  "PART K — Phase 11.1 Export to PDF/qa/pdf-harness.js": 33,
  "PART I — Phase 4.5.23 Dark Paragon/qa/dark-paragon-harness.js": 67
};
