// Release 15b B19.1 retained: the tree with B19.1 removed, which is group 5 as live (616f88cb), less the 73 live-site
// checks. Group 5's nine harnesses (116), plus group 5's own retained runner (group 4 as live less the same 73) 7,724
// = 7,840. B19.1 changed no older harness.
'use strict';
const path = require('path'), {spawnSync} = require('child_process');
if (!process.argv[2]) throw new Error('Pass the built sheet path.');
const sheet = path.resolve(process.argv[2]);
let passed = 0, total = 0, failed = 0;
const R15B = path.resolve(__dirname, '../../..');
const suites = [
  [path.join(R15B, "B12 — The Rings Row Fits the Page/qa/rings-fit-harness.js"), 14],
  [path.join(R15B, "B12.1 — No Buttons on Paper/qa/no-buttons-harness.js"), 20],
  [path.join(R15B, "B12.2 — No Roll Column on Paper/qa/no-roll-column-harness.js"), 13],
  [path.join(R15B, "B12.3 — Screen Instructions Stay on Screen/qa/screen-hints-harness.js"), 13],
  [path.join(R15B, "B12.4 — Advantages Beside Disadvantages/qa/advantages-top-harness.js"), 11],
  [path.join(R15B, "B12.5 — Sections Run On/qa/sections-run-on-harness.js"), 12],
  [path.join(R15B, "B12.6 — No Empty Panels on Paper/qa/no-empty-panels-harness.js"), 11],
  [path.join(R15B, "B13 — The Footer Goes/qa/no-footer-harness.js"), 10],
  [path.join(R15B, "B13.1 — The Mon Leaves the Tab Bar/qa/no-tab-bar-mon-harness.js"), 12],
  [path.join(R15B, "G5 — Print and About/qa/qualify/retained-suite-runner.js"), 7724]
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
process.exitCode = total === 7840 && passed === total && failed === 0 ? 0 : 1;

module.exports.changedHarnesses = {
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B12 — The Rings Row Fits the Page/qa/rings-fit-harness.js": 14,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B12.1 — No Buttons on Paper/qa/no-buttons-harness.js": 20,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B12.2 — No Roll Column on Paper/qa/no-roll-column-harness.js": 13,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B12.3 — Screen Instructions Stay on Screen/qa/screen-hints-harness.js": 13,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B12.4 — Advantages Beside Disadvantages/qa/advantages-top-harness.js": 11,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B12.5 — Sections Run On/qa/sections-run-on-harness.js": 12,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B12.6 — No Empty Panels on Paper/qa/no-empty-panels-harness.js": 11,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B13 — The Footer Goes/qa/no-footer-harness.js": 10,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B13.1 — The Mon Leaves the Tab Bar/qa/no-tab-bar-mon-harness.js": 12,
  // Release 15b group 5's retained pinned counts, unchanged:
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B19 — Search's Bar at the Top/qa/search-bar-harness.js": 21,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B07 — Filters in Search's Bar/qa/filters-bar-harness.js": 17,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B08 — More Filters/qa/more-filters-harness.js": 18,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B08.1 — Clans or Families/qa/clans-families-harness.js": 21,
  // Release 15b group 4's retained pinned counts, unchanged:
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B06 — The School in One Line/qa/school-line-harness.js": 14,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B10 — Old Spell Names Kept for Search Only/qa/old-names-harness.js": 11,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B11 — Blackmail on Four Different People/qa/blackmail-words-harness.js": 10,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B11.1 — Every Counted Requirement in Search/qa/counted-requirements-harness.js": 14,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B16 — One Link for a Page Range/qa/page-range-harness.js": 12,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B06.1 — The Clan Picker in Line and the Badges' Ring i/qa/line-ring-harness.js": 15,
  // The older harnesses group 4 changed test-only, run without it (Search Facets' dependency harness pinned below):
  "BUGFIX — Characters Screen Top Bar/qa/topbar-harness.js": 30,
  "BUGFIX — Gift of the Lady per School and Imperial Histories Volumes/qa/gift-ih-harness.js": 20,
  "BUGFIX — Search Focus on Close/qa/dependency-harness.js": 15,
  "BUGFIX — Search Focus on Close/qa/search-focus-harness.js": 12,
  "PART K — Phase 14 Search/qa/search-harness.js": 62,
  "PART K — Phase 14.1 Search Facets/qa/facets-harness.js": 44,
  "PART K — Phase 14.2 Kata and Kiho References/qa/references-harness.js": 30,
  "PART K — Phase 14.3a Skill, Weapon and Spell References/qa/references-harness.js": 32,
  "PART K — Phase 14.3b School, Technique, Clan and Family References/qa/references-harness.js": 40,
  "Part H — Sheet UI-UX/PART H — Phase 9.1 School Flavour Text/qa/flavour-harness.js": 19,
  // Release 15b group 3's pinned counts, unchanged:
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B18 — One Name per Button Job/qa/button-names-harness.js": 35,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B18.1 — One Size for Reset/qa/reset-size-harness.js": 11,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B18.2 — The i at the End of Its Row/qa/info-row-end-harness.js": 11,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B18.3 — Luck Without Its i/qa/luck-without-i-harness.js": 12,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B18.4 — One Look for Rank Windows/qa/rank-windows-harness.js": 13,
  "BUGFIX — Spell Names Match the Books/qa/spell-names-harness.js": 16,
  "PART K — Phase 14.1 Search Facets/qa/dependency-harness.js": 14,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/A03 — Top-Aligned Columns and Compact Skill Cards/qa/compact-skills-harness.js": 37,
  // The B18 group's retained pinned counts, unchanged:
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B01 — Check Buttons Named for What They Do/qa/check-names-harness.js": 23,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B03 — Lead an Ally/qa/lead-an-ally-harness.js": 15,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B05 — You Remain in Control/qa/remain-in-control-harness.js": 10,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B09 — Skill Picker Traits from the Final List/qa/picker-traits-harness.js": 9,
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
