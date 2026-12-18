// 18b candidate suite (Phase 18 (Part H), starting equipment, release 18b with revision 1): the six units' 75 checks, then
// release 18a's candidate suite (8,457), 8,532 in all. Every changed harness keeps its full count: 18a's 100, A20's harness
// (made conditional on 18.15 in 18b) and the six units' own.
'use strict';
const path = require('path'), {spawnSync} = require('child_process');
if (!process.argv[2]) throw new Error('Pass the built sheet path.');
const sheet = path.resolve(process.argv[2]);
let passed = 0, total = 0, failed = 0;
const P18 = path.resolve(__dirname, '../..');
const suites = [
  [path.join(P18, "18.11 — The Add Weapon Window/qa/add-weapon-window-harness.cjs"), 16],
  [path.join(P18, "18.12 — A Weapon of Your Own/qa/own-weapon-harness.cjs"), 10],
  [path.join(P18, "18.13 — Each Weapon's Facts on Its Row/qa/weapon-facts-harness.cjs"), 14],
  [path.join(P18, "18.14 — Edit on Each Weapon/qa/edit-weapon-harness.cjs"), 14],
  [path.join(P18, "18.15 — One Weapons List/qa/one-weapon-list-harness.cjs"), 11],
  [path.join(P18, "18.16 — Buttons Beside the Name on Wider Screens/qa/buttons-beside-harness.cjs"), 10],
  [path.join(P18, "qa/qualify-18a/current-suite-runner.js"), 8457]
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
process.exitCode = total === 8532 && passed === total && failed === 0 ? 0 : 1;

module.exports.changedHarnesses = {
  "PART I — Phase 4.5.35 Initiative Score/qa/initiative-score-harness.js": 20,
  "Part H — Sheet UI-UX/PART H — Phase 1.6 Combat Tab Streamlining/qa/wound-bar-harness.js": 23,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/A19 — Undo the Last Void Spend/qa/void-spend-undo-harness.js": 25,
  "Part H — Sheet UI-UX/PART H — Phase 17 Combat Tab Actions and Wounds/17.14 — The Fight Kept/qa/fight-kept-harness.cjs": 27,
  "Part H — Sheet UI-UX/PART H — Phase 17 Combat Tab Actions and Wounds/17.13 — Rest/qa/rest-harness.cjs": 24,
  "Part H — Sheet UI-UX/PART H — Phase 17 Combat Tab Actions and Wounds/17.12 — The Wound Log/qa/wound-log-harness.cjs": 23,
  "Part H — Sheet UI-UX/PART H — Phase 17 Combat Tab Actions and Wounds/17.11 — The Wounds Window/qa/wounds-window-harness.cjs": 19,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B19.1 — Search Keeps Up with Typing/qa/keeps-pace-harness.js": 16,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B12 — The Rings Row Fits the Page/qa/rings-fit-harness.js": 14,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B12.1 — No Buttons on Paper/qa/no-buttons-harness.js": 20,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B12.2 — No Roll Column on Paper/qa/no-roll-column-harness.js": 13,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B12.3 — Screen Instructions Stay on Screen/qa/screen-hints-harness.js": 13,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B12.4 — Advantages Beside Disadvantages/qa/advantages-top-harness.js": 11,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B12.5 — Sections Run On/qa/sections-run-on-harness.js": 12,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B12.6 — No Empty Panels on Paper/qa/no-empty-panels-harness.js": 11,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B13 — The Footer Goes/qa/no-footer-harness.js": 10,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B13.1 — The Mon Leaves the Tab Bar/qa/no-tab-bar-mon-harness.js": 12,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B19 — Search's Bar at the Top/qa/search-bar-harness.js": 21,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B07 — Filters in Search's Bar/qa/filters-bar-harness.js": 17,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B08 — More Filters/qa/more-filters-harness.js": 18,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B08.1 — Clans or Families/qa/clans-families-harness.js": 21,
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
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B06 — The School in One Line/qa/school-line-harness.js": 14,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B10 — Old Spell Names Kept for Search Only/qa/old-names-harness.js": 11,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B11 — Blackmail on Four Different People/qa/blackmail-words-harness.js": 10,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B11.1 — Every Counted Requirement in Search/qa/counted-requirements-harness.js": 14,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B16 — One Link for a Page Range/qa/page-range-harness.js": 12,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B06.1 — The Clan Picker in Line and the Badges' Ring i/qa/line-ring-harness.js": 15,
  "BUGFIX — Spell Names Match the Books/qa/spell-names-harness.js": 16,
  "PART K — Phase 14.1 Search Facets/qa/dependency-harness.js": 14,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/A03 — Top-Aligned Columns and Compact Skill Cards/qa/compact-skills-harness.js": 37,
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
  "PART I — Phase 4.5.23 Dark Paragon/qa/dark-paragon-harness.js": 67,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/A02 — Floating Controls Above the Tabs/qa/floating-strip-harness.js": 23,
  "BUGFIX — Dependant Inline Typing/qa/dependant-typing-harness.js": 73,
  "PART K — Phase 12.8 Play Mode Toolbar/qa/toolbar-harness.js": 37,
  "BUGFIX — Manage Button Clipping/qa/manage-toggle-harness.js": 36,
  "PART K — Phase 11.3 App Bar/qa/appbar-harness.js": 25,
  "Part H — Sheet UI-UX/PART H — Phase 16 Stats Header/16.1 — Your Stats Under Your Name/qa/stats-header-harness.cjs": 34,
  "Part H — Sheet UI-UX/PART H — Phase 16 Stats Header/16.2 — Tap a Stat to Reach Its Card/qa/stat-tap-harness.cjs": 16,
  "Part H — Sheet UI-UX/PART H — Phase 16 Stats Header/16.3 — Quick Access Goes/qa/quick-access-goes-harness.cjs": 10,
  "Part H — Sheet UI-UX/PART H — Phase 16 Stats Header/16.4 — In a Fight/qa/fight-line-harness.cjs": 13,
  "Part H — Sheet UI-UX/PART H — Phase 16 Stats Header/16.5 — The Combat i's at the End of Their Headings/qa/combat-i-end-harness.cjs": 8,
  "Part H — Sheet UI-UX/PART H — Phase 16 Stats Header/16.6 — One Stance i/qa/one-stance-i-harness.cjs": 12,
  "Part H — Sheet UI-UX/PART H — Phase 16 Stats Header/16.7 — Wounds Leave Initiative Alone/qa/initiative-without-wounds-harness.cjs": 7,
  "Part H — Sheet UI-UX/PART H — Phase 16 Stats Header/16.8 — Always-On Initiative Bonuses/qa/initiative-bonuses-harness.cjs": 16,
  "Part H — Sheet UI-UX/PART H — Phase 16 Stats Header/16.10 — Save in the Menu/qa/save-in-menu-harness.cjs": 23,
  "Part H — Sheet UI-UX/PART H — Phase 16 Stats Header/16.9 — The Character Picture/qa/character-picture-harness.cjs": 70,
  "PART I — Phase 4.5.15 Roll Declaration Registry/qa/roll-declarations-harness.js": 53,
  "PART I — Phase 4.5.16 Heart of Vengeance/qa/heart-vengeance-harness.js": 91,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/A19.1 — The Damage Row Fits a Phone/qa/damage-row-harness.js": 9,
  "BUGFIX — Printed Weapon Text/qa/printed-weapons-harness.js": 15,
  "BUGFIX — Printed Weapon Columns/qa/printed-weapon-columns-harness.js": 17,
  "Part H — Sheet UI-UX/PART H — Phase 17 Combat Tab Actions and Wounds/17.1 — The Actions Card/qa/actions-card-harness.cjs": 29,
  "Part H — Sheet UI-UX/PART H — Phase 17 Combat Tab Actions and Wounds/17.2 — Spells in the List/qa/spells-in-list-harness.cjs": 6,
  "Part H — Sheet UI-UX/PART H — Phase 17 Combat Tab Actions and Wounds/17.3 — Kata and Kiho in the List/qa/kata-kiho-in-list-harness.cjs": 9,
  "Part H — Sheet UI-UX/PART H — Phase 17 Combat Tab Actions and Wounds/17.4 — Move/qa/move-in-list-harness.cjs": 7,
  "Part H — Sheet UI-UX/PART H — Phase 17 Combat Tab Actions and Wounds/17.5 — Owned and Equipped/qa/owned-equipped-harness.cjs": 21,
  "Part H — Sheet UI-UX/PART H — Phase 17 Combat Tab Actions and Wounds/17.6 — Hand Slots/qa/hand-slots-harness.cjs": 18,
  "Part H — Sheet UI-UX/PART H — Phase 17 Combat Tab Actions and Wounds/17.7 — Armour With a Type/qa/armour-type-harness.cjs": 16,
  "Part H — Sheet UI-UX/PART H — Phase 17 Combat Tab Actions and Wounds/17.8 — Raises Before the Roll/qa/raises-harness.cjs": 14,
  "Part H — Sheet UI-UX/PART H — Phase 17 Combat Tab Actions and Wounds/17.9 — Hit or Miss/qa/hit-or-miss-harness.cjs": 11,
  "Part H — Sheet UI-UX/PART H — Phase 17 Combat Tab Actions and Wounds/17.10 — Ranged in the List/qa/ranged-in-list-harness.cjs": 9,
  "PART K — Phase 11.2.1 Wizard Skills and Advantages/qa/wizard2-harness.js": 32,
  "PART K — Phase 11.2.2 Wizard Free Choices Spells and Kiho/qa/wizard3-harness.js": 52,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/A01 — One Reminder per School Choice/qa/review-reminder-harness.js": 31,
  "Part H — Sheet UI-UX/PART H — Phase 18 Starting Equipment/18.1 — The Outfit Reader/qa/outfit-reader-harness.cjs": 16,
  "Part H — Sheet UI-UX/PART H — Phase 18 Starting Equipment/18.2 — Ashigaru and Riding Armour/qa/more-armour-types-harness.cjs": 9,
  "Part H — Sheet UI-UX/PART H — Phase 18 Starting Equipment/18.3 — The Outfit Where It Belongs/qa/outfit-placed-harness.cjs": 16,
  "Part H — Sheet UI-UX/PART H — Phase 18 Starting Equipment/18.4 — The Outfit Step in the Wizard/qa/wizard-outfit-harness.cjs": 19,
  "Part H — Sheet UI-UX/PART H — Phase 18 Starting Equipment/18.5 — Outfit Choices in the Check/qa/outfit-choices-harness.cjs": 8,
  "Part H — Sheet UI-UX/PART H — Phase 18 Starting Equipment/18.6 — Sort My Outfit/qa/sort-outfit-harness.cjs": 11,
  "Part H — Sheet UI-UX/PART H — Phase 18 Starting Equipment/18.7 — Ruined City Survivor Follows the Outfit/qa/survivor-outfit-harness.cjs": 7,
  "Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/A20 — A Trait for One Skill Roll/qa/skill-trait-choice-harness.js": 18,
  "Part H — Sheet UI-UX/PART H — Phase 18 Starting Equipment/18.11 — The Add Weapon Window/qa/add-weapon-window-harness.cjs": 16,
  "Part H — Sheet UI-UX/PART H — Phase 18 Starting Equipment/18.12 — A Weapon of Your Own/qa/own-weapon-harness.cjs": 10,
  "Part H — Sheet UI-UX/PART H — Phase 18 Starting Equipment/18.13 — Each Weapon's Facts on Its Row/qa/weapon-facts-harness.cjs": 14,
  "Part H — Sheet UI-UX/PART H — Phase 18 Starting Equipment/18.14 — Edit on Each Weapon/qa/edit-weapon-harness.cjs": 14,
  "Part H — Sheet UI-UX/PART H — Phase 18 Starting Equipment/18.15 — One Weapons List/qa/one-weapon-list-harness.cjs": 11,
  "Part H — Sheet UI-UX/PART H — Phase 18 Starting Equipment/18.16 — Buttons Beside the Name on Wider Screens/qa/buttons-beside-harness.cjs": 10
};
