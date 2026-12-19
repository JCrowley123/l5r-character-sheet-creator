# Phase 18 (Part H) — Starting Equipment

Step 3.5 of the work order after Phase 15: the School's starting outfit goes where it belongs. From the owner's idea
of 13 December 2026 (notes 1 to 6) and the step 3.5 design board, answered by the owner on 17 December 2026
(`../PART H — Starting Equipment (Step 3.5)/README.md` has the board, every answer, the options weighed and the
outfit read). "Number this as Phase 18 in Part H"; "Yes, build 18a" (17 December 2026).

## Status

- **Release 18a (units 18.1 to 18.7): built 17 December 2026**, branch `claude/step3-5-starting-equipment-cdf32e`.
  Own checks 86/86 on the full build (`451c53e4`) and on each unit's own stage; removal chain byte-identical to the
  live build. Three defects found by rehearsing the device round were fixed the same day (below). The device round
  is done (17 December, 70/70). **Qualified 18 December 2026** (chain 2, every stage the first time, after chain 1
  failed on a set-up fault; `qa/qualify-18a/README.md`). **Live, 18 December 2026** on the owner's word ("Yes, go
  live"): `main` fast-forwarded to `49cfd311`; production 7,983/7,983, smoke 22/22 ("Production (release 18a)" below).
- **Release 18b (units 18.11 to 18.15, one weapons list): built 18 December 2026** on the owner's word ("Yes, build
  18b"), from the round 2 and round 3 boards (`../PART H — Starting Equipment (Step 3.5)/README.md`). Own checks 60/60
  on the full build (`5acd0dd4`) and on each unit's own stage; removal chain byte-identical through the live 18a build
  (`451c53e4`) to 17b's (`bc6fff00`). Older checks 8,457/8,457 on the final build, after ten checks in six older
  harnesses were made conditional on 18.13 to 18.15 ("Older checks" below). Device round STARTED 18 December on the
  owner's word ("Yes, start the round"): five previews, checklist Doc https://claude.ai/artifact/BpQsagBCR8GDsigwTaHcnF
  (24 checks, mirrored in `DEVICE-CHECKS-18B.md`). Round DONE 18 December: 44 of 48 Pass, check 13 Fail on the iPhone
  (the Yumi's ")" broke off its fact in 18.13's narrow column beside the buttons), check 14 left blank with a question;
  Accept 18.11, 18.12, 18.15; Revise 18.13, 18.14; comments on checks 7 and 16, and in the chat (Edit, Equip and Remove
  beside the name on wide screens, weapons and armour). Revision board made 18 December on the owner's word ("Yes,
  make the board"): https://claude.ai/artifact/6F4XPA3H53SuB5vAqbyCS2, four cards; ANSWERED 18 December, all four as
  recommended (below). **Revisions BUILT 18 December** on the owner's word ("Yes, build them"): 18.12, 18.13 and 18.14
  revised, and a new unit 18.16 (buttons beside the name from 768 px, both lists; Armour you own's facts kept whole).
  Own checks 75/75 on the full build (`20396fa0`) and on each unit's own stage; removal chain byte-identical through
  18a (`451c53e4`) to 17b (`bc6fff00`); older checks 8,457/8,457 on the final build after two more checks were made to follow 18.13's
  revision and 18.16 ("Measured at build, release 18b revision 1" and "Older checks" below). Next, on the owner's word:
  a device re-check of the changed units. **Device re-check STARTED 18 December** on the owner's word ("yes"): four
  previews, `claude/p18br-12`, `-13`, `-14` and `-16` (new names, so the round's branches stay as they were; nothing
  force-pushed; main untouched), each build checked against its stage before the push; checklist Doc
  https://claude.ai/artifact/SoaH75ZaSVJDvSmEXHSWoF, 19 checks, mirrored in `DEVICE-CHECKS-18B-REVISION-1.md`; steps
  rehearsed on the builds by `qa/build/rehearse-18b-r1.cjs` (no defect; with the armour worn, "Take off" is 89 px against
  88, so that row's buttons sit 1 px left on the laptop, too small to see). **Re-check DONE 18 December**: 31 of 38 Pass, no
  Fail, 7 Not run (the five one-device rows and the optional check 19), no comments; **Accept for 18.12, 18.13, 18.14
  and 18.16**. **Qualification STARTED 18 December** on the owner's word ("Yes, qualify 18b"; `qa/qualify-18b`,
  candidate `20396fa0`, 8,532 checks in 275 files; restored 18a 8,384 in 267). **Chain 1 FAILED** at the slowdown
  stage on a set-up fault, before any file ran; the correction was approved 19 December and **chain 2** launched.
  **Chain 2 FAILED** at the slowdown stage, 246 of 248, with the computer in standby; chain 3 awaiting the owner's word.
- **Release 18c (units 18.8 to 18.10: Stolen Identity sorted the same way, Ascetic, Daikoku):** agreed, not built
  (round 2, card 6: the weapons list first).

## Units (release 18a)

| Unit | Folder | Tag · switch | What the player sees | Checks |
|---|---|---|---|---|
| 18.1 | `18.1 — The Outfit Reader` | `OR181` · `OUTFIT_READER_ENABLED` | Nothing by itself: the reading every other unit uses (Daisho = Katana + Wakizashi, Knife = Tanto, Bow = Yumi with arrows counted, magari-yari = Yari, counts in Notes, pairs as two, armour with the book's numbers) | 16 |
| 18.2 | `18.2 — Ashigaru and Riding Armour` | `AT182` · `MORE_ARMOUR_TYPES_ENABLED` | Armour you own's Type list: Light, Heavy, Ashigaru (+3/1), Riding (+4/4, counts as heavy), Other | 9 |
| 18.3 | `18.3 — The Outfit Where It Belongs` | `OP183` · `OUTFIT_PLACED_ENABLED` | Apply School puts weapons in Weapons you own, armour in Armour you own, koku in Koku, zeni in Zeni; nothing equipped or worn; arrows as Belongings rows; another School takes it back | 16 |
| 18.4 | `18.4 — The Outfit Step in the Wizard` | `WO184` · `WIZARD_OUTFIT_ENABLED` | The wizard's Outfit step, just before Review: what to choose, and what is already on the sheet | 19 |
| 18.5 | `18.5 — Outfit Choices in the Check` | `OC185` · `OUTFIT_CHOICES_ENABLED` | A choice left for later in the character check, with Choose outfit in Manage | 8 |
| 18.6 | `18.6 — Sort My Outfit` | `SO186` · `SORT_OUTFIT_ENABLED` | An older character: "Your starting outfit is in Belongings as plain lines", with Sort my outfit | 11 |
| 18.7 | `18.7 — Ruined City Survivor Follows the Outfit` | `RS187` · `SURVIVOR_OUTFIT_ENABLED` | Ruined City Survivor's two lost lines taken wherever they went, and put back | 7 |

## Units (release 18b)

| Unit | Folder | Tag · switch | What the player sees | Checks |
|---|---|---|---|---|
| 18.11 | `18.11 — The Add Weapon Window` | `AW1811` · `ADD_WEAPON_WINDOW_ENABLED` | + Add Weapon opens a window, as + Add Armour does: Search, a Skill list, then every weapon with its Skill, size and dice; choosing one adds it owned, not equipped | 16 |
| 18.12 | `18.12 — A Weapon of Your Own` | `OW1812` · `OWN_WEAPON_ENABLED` | Something else… at the foot of that list: Name, Skill, Attack, Damage, Size, Notes; revision 1: "Give it a name." centred, larger, in the wizard's maroon; Notes grows to show the whole note | 10 |
| 18.13 | `18.13 — Each Weapon's Facts on Its Row` | `WF1813` · `WEAPON_FACTS_ENABLED` | No i on the rows: "Kenjutsu · Attack 4k3 · Damage 5k2 · Medium" under each weapon (a bow's arrow, a range, "Damage flat"); each weapon's own rule in the Attack & Damage window; revision 1: each fact drawn whole, breaking only before its bracket in a narrow column | 14 |
| 18.14 | `18.14 — Edit on Each Weapon` | `EW1814` · `EDIT_WEAPON_ENABLED` | Edit, Equip and Remove on a line under each weapon, as armour has; Edit's window changes name, Skill, dice, size and notes; revision 1: Notes grows to show the whole note | 14 |
| 18.15 | `18.15 — One Weapons List` | `WL1815` · `ONE_WEAPON_LIST_ENABLED` | One list on screen: the Weapons card is not drawn (print keeps it), its i at the end of the Weapons you own heading, its window's last sentence saying where adding and typing dice are now | 11 |
| 18.16 | `18.16 — Buttons Beside the Name on Wider Screens` | `BB1816` · `BUTTONS_BESIDE_ENABLED` | From 768 px wide (an iPad held upright, a laptop), Edit, Equip and Remove beside the name in Weapons you own and Armour you own, the three in one width so they form columns; the phone keeps them under the line. Armour you own's facts kept whole, as 18.13's | 10 |

Each unit's folder has its README (what the player sees, how it is built) and ROLLBACK.md (what it owns, how to
remove it, its declared dependencies both ways).

## How it is built

One fragment per unit after Phase 17's last (`src/sheet/209.99999999999999999999993NN-feat-*.js`), three stylesheets
(`src/css/1214-wizard-outfit.css`, `1215-outfit-choices.css`, `1216-sort-outfit.css`, every rule under its unit's body
class), and one guarded seam block per unit in `src/sheet/210-test-seam-and-init.js`. No trunk line is edited:
everything hooks by property (`saveSchoolApplied`, `revertSchoolApplied`, `setStatus`, `applyData`,
`resetToBaseline`; 17.7's `AR177`; the wizard's `CW112.steps`, `CW1122.openFor`/`allOpen`; Phase 5's check;
`MODES12.set`; 4.5.40's `SUPP4540`). One save field, `f_outfit183` (18.3's receipt of what moved, so another School
takes back exactly that); everything else is the sheet's own rows and numbers.

The owner's answers as built: nothing equipped or worn (card 6: the wizard says "Light Armor", not "worn"; Sort's
tick says "Move to Armour you own"; 18.3 takes off armour 17.7's `put` would have worn); Daisho as two swords;
koku and zeni into the money boxes, remembered; Knife a Tanto; Bow a Yumi with arrows counted (as Belongings arrow
rows); counts in Notes, pairs as two; a magari-yari as a Yari; "any 1 weapon" every weapon but Unarmed, and
Something else…; two new armour types; older characters offered Sort from the check; Ruined City Survivor every
outfit line.

**Release 18b** adds fragments `…9311` to `…9315` and three stylesheets (`1217-add-weapon-window.css`,
`1218-weapon-facts.css`, `1219-one-weapon-list.css`), again one guarded seam block each and no trunk line edited. It
builds on 17.5's Weapons you own card by property (`OE175.addWeapon`, `ownLine`, `ownedRow`, `askRemove`; a
capture-phase click for + Add Weapon, whose button holds 17.5's own function) and draws its windows with 17.7's window
and classes. Adding goes through the Weapons card's own quick add and row factory, so a weapon is exactly the row the
card would have made; the card stays in the page, so saves, Export, the PDF and print are unchanged. One choice the
boards left open, made here and recorded in 18.14's README: in Edit, a new name that is not a weapon in the list only
renames the weapon (a named katana stays a katana and its dice are still worked out), where typing it in the Weapons
card made it a weapon of your own. A second, found by reading the build's pictures and recorded in 18.15's README: the
Attack & Damage window ended "Pick a weapon from the dropdown… typing over the Attack or Damage box…", neither of which
is on screen with one list, so with 18.15 it ends "A weapon added with + Add Weapon fills its DR, Size and Skill
automatically; a number typed in Edit's Attack or Damage box is rolled exactly as typed." (`WL1815-WINDOW-SAYS-ONE-LIST`).

## Tooling (`qa/build/`)

| File | What it does |
|---|---|
| `units.py` | The units (ids, tags, switches, files); `apply` adds a unit to the manifest and seam, rebuilds, pins the build and records the stage; `rebuild` after an edit. |
| `chain.py` | Copies the Phase 0 tree to a scratch folder and removes the units newest first, each with its own `qa/remove-phase.py`; the last rebuild must be byte-identical to the live build. Writes `stages.json`. |
| `stages-check.py` | Runs each unit's own harness on its own stage (units 18.1 to 18.n), in a scratch copy. |
| `dependencies.py` | Phase 0's `qa/feature-dependencies.py` for each unit, with the names its ROLLBACK.md lists. |
| `make_removers.py`, `make_unitdocs.py` | Write each unit's `qa/remove-phase.py` (from Release 15b B13's) and its README/ROLLBACK. |
| `harness-core.cjs`, `lib.cjs`, `flow.cjs` | The checks (one section per unit), opening the sheet, and the player's own flows (Clan & School pickers, the wizard). |
| `kakita-old.json`, `make-fixture.cjs` | The older-save fixture: a Kakita Bushi made by hand on the live sheet (bc6fff00) before Phase 18. |
| `probe-18b.cjs` | Release 18b's first look: each unit installed, the rows, the windows, with pictures to a folder given. |
| `rehearse-18b.cjs`, `make-device-18b.cjs` | Release 18b's device round: walks the checklist's steps on stages 7 to 12 and prints the screen; writes the test character (a Kakita Bushi made on release 18a as live). |
| `probe-reader.cjs` → `reader.json` | Every School's outfit as the reader reads it. `probe-wizard.cjs`, `probe-check.cjs`, `probe-sort.cjs` take look screenshots. |

## Measured at build (17 December 2026)

- **Own checks:** 86/86 on the full build `451c53e4` (18,282,670 bytes): 18.1 16, 18.2 9, 18.3 16, 18.4 19, 18.5 8,
  18.6 11, 18.7 7. **Stages:** each unit's checks pass on its own stage, without the units after it (`stages-check.py`:
  STAGES PASSED).
- **Removal chain** (`chain.py`), newest first, every rebuild verified byte-identical to its sources:

  | Stage | After | SHA-256 | Bytes |
  |---|---|---|---|
  | 0 | Phase 17 (release 17b) as live | `bc6fff00…68ebdf` | 18,211,009 |
  | 1 | 18.1 | `b6454220…` | 18,222,322 |
  | 2 | 18.2 | `1b4b129d…` | 18,226,686 |
  | 3 | 18.3 | `6bbb3fcc…` | 18,239,969 |
  | 4 | 18.4 | `e825d682…` | 18,251,458 |
  | 5 | 18.5 | `6613ae8b…` | 18,259,360 |
  | 6 | 18.6 | `edd39a61…` | 18,275,312 |
  | 7 | 18.7 | `451c53e4…` | 18,282,670 |

  Removing all seven gives `bc6fff00`, byte-identical to the live build.
- **Dependencies** (`dependencies.py`): 18.2, 18.6 and 18.7 exit 0. 18.1, 18.3, 18.4 and 18.5 exit 1, and every line
  reported is a later Phase 18 unit using them, as declared (18.3 to 18.7 read through 18.1; 18.4 to 18.7 through
  18.3; 18.5 draws with 18.4's `WO184.slot`; 18.6 wraps 18.5's `OC185.findings`).
- **The older phases' ROLLBACK.md files** now name Phase 18 where it builds on them: 17.5, 17.7, Phase 5 (Part J),
  Phase 11.2, 11.2.1 (look only), 11.2.2 and 12 (Part K), Feature 4.5.40 (Part I).
- **Removal Chain Registry:** the seven units added after 17.14 (212 releases).

**Release 18b, revision 1** (18 December 2026, on the owner's word "Yes, build them", from the revision board's four
answers): 18.12, 18.13 and 18.14 change in their own fragments, 18.12 and 18.14 gain a stylesheet each
(`1217.5-own-weapon.css`, `1218.5-edit-weapon.css`, each under its unit's body class), and a new unit, **18.16**, adds
fragment `…9316` and `1220-buttons-beside.css`, with one guarded seam block. Still no trunk line edited. 18.13 now also
wraps `OE175.ownedRow` (each row's grey line drawn fact by fact); `OE175.ownLine` returns the same string as before, so
the Hands window and the redraw signature are unchanged. 18.16 wraps `AR177.render` by property (each armour line drawn
fact by fact) and, under `@media screen and (min-width: 768px)`, keeps both lists' rows on one line. Two choices made
while building, each kept small: the Notes boxes hold one line of text, as the Weapons card's own Notes box does (Enter
adds nothing, a pasted line break becomes a space), since that box cannot keep a line break; and the facts are drawn
whole only in the two lists the board named (the Hands window keeps its plain line, where each fact already stays whole
unless it is wider than the column).

## Measured at build, release 18b (18 December 2026)

- **Own checks:** 60/60 on the full build `5acd0dd4` (18,316,591 bytes): 18.11 16, 18.12 8, 18.13 13, 18.14 12,
  18.15 11. **Stages:** each of the twelve units' checks passes on its own stage, without the units after it
  (`stages-check.py` on the final tree: STAGES PASSED, 18 December 2026; release 18a's units again on stages 1 to 7).
- **Removal chain** (`chain.py`), newest first, every rebuild verified byte-identical to its sources:

  | Stage | After | SHA-256 | Bytes |
  |---|---|---|---|
  | 7 | 18.7 (release 18a, as live) | `451c53e4…` | 18,282,670 |
  | 8 | 18.11 | `e7c2be39…` | 18,290,174 |
  | 9 | 18.12 | `22322efc…` | 18,295,667 |
  | 10 | 18.13 | `fec55ff7…` | 18,301,716 |
  | 11 | 18.14 | `dc99b3ec…` | 18,311,554 |
  | 12 | 18.15 | `5acd0dd4…` | 18,316,591 |

  Removing the five gives `451c53e4`, byte-identical to the live build; removing all twelve gives `bc6fff00` (17b).
- **Dependencies** (`dependencies.py`): 18.12, 18.13 and 18.15 exit 0. 18.11 exits 1 with 7 lines, all in 18.12 and
  18.15 (each needs `AW1811`); 18.14 exits 1 with 2 lines, both in 18.15 (it needs `EW1814`); as declared.
- **The older phases' ROLLBACK.md files** name release 18b where it builds on them or follows it: 17.5 (what 18b uses,
  and two of its checks that follow 18.13 and 18.14), 17.7 (look only), 16.5, Release 15b B12.3 and B18, Release 15a
  A20, and BUGFIX — Printed Weapon Columns (one or two checks each that follow 18.15).
- **Removal Chain Registry:** the five units added after 18.7 (217 releases).

## Measured at build, release 18b revision 1 (18 December 2026)

- **Own checks:** 75/75 on the full build `20396fa0` (18,328,030 bytes): 18.11 16, 18.12 10 (+2: `OW1812-NAME-MESSAGE-STANDS-OUT`,
  `OW1812-NOTES-GROWS`), 18.13 14 (+1: `WF1813-NARROW-COLUMN`; `WF1813-EACH-FACT-KEPT-WHOLE` now asks for whole pieces),
  18.14 14 (+2: `EW1814-NOTES-SHOWS-ALL`, `EW1814-NOTES-ONE-LINE-AND-SHRINKS`), 18.15 11, 18.16 10 (phone, laptop and an
  iPad held upright, 768 × 1024); release 18a's 86 again; 161 in all. **Stages:** each of the thirteen units' checks
  passes on its own stage, without the units after it (`stages-check.py`: STAGES PASSED).
- **The new checks catch what the device round found.** Run on the builds before the revision: `WF1813-NARROW-COLUMN`
  fails on stage 10 as it was (`fec55ff7`) with the iPhone's own lines ("Damage 4k2 (Willow Leaf", then ") · Range 250
  ft · Large"), as does `WF1813-EACH-FACT-KEPT-WHOLE`; `OW1812-NAME-MESSAGE-STANDS-OUT` (13 px, grey, at the left),
  `OW1812-NOTES-GROWS` and `EW1814-NOTES-SHOWS-ALL` (a one-line box) fail on `5acd0dd4`. All pass on `20396fa0`.
- **Removal chain** (`chain.py`), newest first, every rebuild verified byte-identical to its sources:

  | Stage | After | SHA-256 | Bytes |
  |---|---|---|---|
  | 7 | 18.7 (release 18a, as live) | `451c53e4…` | 18,282,670 |
  | 8 | 18.11 | `e7c2be39…` (unchanged) | 18,290,174 |
  | 9 | 18.12 | `5186b15e…` | 18,297,898 |
  | 10 | 18.13 | `45ca7ead…` | 18,306,063 |
  | 11 | 18.14 | `8777f0e4…` | 18,317,702 |
  | 12 | 18.15 | `44310b7c…` | 18,322,739 |
  | 13 | 18.16 | `20396fa0…` | 18,328,030 |

  Removing the six gives `451c53e4`, byte-identical to the live build; removing all thirteen gives `bc6fff00` (17b).
- **Dependencies** (`dependencies.py`): 18.12, 18.13, 18.15 and 18.16 exit 0; 18.11 (7 lines, in 18.12 and 18.15) and
  18.14 (2 lines, in 18.15) exit 1 exactly as before, as declared. 17.5's and 17.7's `ROLLBACK.md` now name 18.16 (and
  18.13's new wrap of `OE175.ownedRow`) among the units that build on them.
- **Removal Chain Registry:** 18.16 added after 18.15 (218 releases).
- **Looked at** (`20396fa0`, the test browser): on the laptop each row is one line with the buttons in columns; on an
  iPad held upright the same, the Yumi's and the armour's lines wrapping between facts; on the iPhone the buttons under
  the line, the Katana's whole note in Edit's Notes, "Give it a name." centred in maroon above Save.

## Found by rehearsing the device round (17 December 2026)

`qa/build/rehearse.cjs` walks the checklist's steps on each preview's build and prints what the screen shows, so each
check is worded from the screen. It found three defects, each fixed with a check that fails on the build before the
fix and passes after:

| Unit | What was wrong | Fix | Check |
|---|---|---|---|
| 18.3 | Applying a Hida Bushi said "6 outfit items added." though the outfit was placed: its +1 Stamina makes Apply School's recalculation write a status first, which used up the summary | only Apply School's own message takes the summary; the next Apply School clears it | `OP183-STATUS-AFTER-RECALC` |
| 18.5 | A choice left for later in the wizard was not in the character check after Finish: the check had last been drawn while the wizard was open (when it leaves the line out) | the check is drawn again when the wizard closes (`CW112.close`, by property) | `OC185-AFTER-WIZARD` |
| 18.6 | A character made before Phase 18 had two check lines for one outfit: "1 outfit choice still open" (Choose outfit) and "Your starting outfit is in Belongings as plain lines" (Sort my outfit), both able to choose the weapon | one reminder per thing (Release 15a's A01): while Sort my outfit is offered, its window holds the choice and 18.5's line waits | `SO186-ONE-REMINDER`, `SO186-THEN-THE-CHOICE` |

## Revision board (release 18b), round 1 (18 December 2026)

Made on the owner's word ("Yes, make the board"). **Phase 18 Release 18b Revisions Board**,
https://claude.ai/artifact/6F4XPA3H53SuB5vAqbyCS2 (artifact `2a744718-6264-4157-9777-fed4b1f11dd7`, version
`1797622083-415a` with `db` declared as round 3's board; answers save to its `answers` collection, empty when checked).
One change per card, Now beside After; "Now" is the 18b build (`5acd0dd4`) or, for card 2's first pair, stage 10
(`fec55ff7`, 18.11 to 18.13 only: preview claude-p18-13); "After" is drawn in the test browser only. Nothing is built
until the owner answers.

| Card | Unit | The change (recommended first) | Options weighed, kept for the record |
|---|---|---|---|
| 1 | 18.12 | "Give it a name." centred above Save, 13 → 15 px, semibold, in the wizard's error maroon (#7c2620, the real maroon, not the Clan colour) | **Also outline the Name box** in the same maroon (points at the box; one more red thing in a small window). Something else |
| 2 | 18.13, and Armour you own | **A fact never splits across two lines, in both lists**: each fact moves to the next line whole; only a fact wider than its column breaks, and only before its bracket; each "·" stays with the fact before it. Weapons in 18.13; armour in card 4's new unit (or its own, if card 4 is not chosen) | **Weapons only** (armour's line keeps splitting "Athletics" / "and Stealth TN +5" on the iPhone). Something else |
| 3 | 18.14 | Notes in Edit (and in Something else…'s form) a box that wraps and grows to fit the note | Something else |
| 4 | new 18.16 | **Edit, Equip and Remove beside the name from 768 px wide, both lists**; one button width (88 px) so they form columns; the iPhone keeps them under the line | **Weapons only** (the two lists stop matching). Something else |

Measured (`qa/mockup/cards-18b-r1.json`): check 13's break is 18.13's 148 px column beside Equip and Remove ("Damage 4k2
(Willow Leaf" then ")"); from 18.14 the line has 318 px and stays whole. The Katana's note is 103 characters in a
176 px box; the growing box is 144 px and the window 565 → 665 px. With three weapons and the Light Armor on the laptop:
rows 110 → 55 px, Weapons you own 437 → 273 px, Armour you own 205 → 150 px (219 px less); iPad upright 288 and 165;
the facts keep 366 px beside the buttons at 768. Size: cards 1 to 3 about 1 point each, card 4 about 3; about 6 in all.
Noticed, not proposed: check 14's pictures are what it expected (a pass); the Weapons card's own Notes box also cuts
its note, but from 18.15 that card is not on screen; Edit with Name emptied keeps the old name, with no message.

**Answers, 18 December 2026** (saved 19:31 to 19:32 UTC; read from the board's `answers` collection, kept in
`qa/mockup/answers-18b-r1.json`; no notes, no general note): all four as recommended.

| Card | Answer | Not chosen, and its case as the board put it |
|---|---|---|
| 1 "Give it a name." easier to see | **Approve, as drawn**: centred above Save, 15 px, semibold, the wizard's error maroon | Also outline the Name box (points at the box; one more red thing in a small window) |
| 2 A fact never splits across two lines | **Both lists**: weapons in 18.13, Armour you own's line in the new unit 18.16 | Weapons only (armour's line keeps splitting "Athletics" / "and Stealth TN +5" on the iPhone) |
| 3 Notes shows the whole note | **Approve**: a box that wraps and grows, in Edit and in Something else…'s form | — |
| 4 Edit, Equip and Remove beside the name | **Wider screens, both lists**: from 768 px, one button width (88 px); the iPhone keeps them under | Weapons only (the two lists stop matching) |

So the revisions are: 18.12 (the message), 18.13 (facts whole in a narrow column), 18.14 (Notes, and 18.12's form's
Notes), and a new unit **18.16** (Armour you own's facts whole; the buttons beside the name from 768 px, both lists),
about 6 points. Building waits for the owner's word.

Files: `qa/mockup/cards-18b-r1.cjs` (pictures and measurements), `qa/mockup/build_board_18b_r1.py` (asserts every claim
before drawing; step 3.5 round 3's builder), `qa/mockup/board-template.html`, `check-board.cjs`, `run.sh` (copied from
step 3.5's round 3), `qa/mockup/board-checks-18b-r1.json` (light checks: phone and laptop, light and dark, no errors,
no sideways scroll, 14 pictures, 4 answer sets: pass), `mockups/18b-revisions-board.html` and `-page.html`.

## Older checks

The first run of every older check (Phase 17's 17b flat suite runner, on the first build `057a6c30`): 8,282 of
8,297. Fifteen failures, all wizard checks written before the Outfit step existed: Phase 11.2.1's (Part K) step list,
six of Phase 11.2.2's (Part K) and eight of Release 15a A01's (Part H). Each is now conditional on unit 18.4, declared
in 18.4's ROLLBACK.md and in the three phases' own: with 18.4 installed it expects the Outfit step; without it, exactly
as before. Measured: each of the three harnesses passes in full on `451c53e4` and on stage 3 (no Outfit step):
32/32, 52/52, 31/31. Two harnesses (Cycle 5's `sw-checks.js` and `notice-checks.js`) refused to run because the Phase 0
tree was rebuilt during the run; they compare the sheet with the tree's build.

**Again on the final build `451c53e4` (17 December 2026): 8,371 of 8,371**, 262 harnesses, none failing
(`qa/build/older-suite-451c53e4.log`).

**Release 18b (18 December 2026).** The first run of every older check (release 18a's qualification runner, 17b's
8,371 and 18a's 86) on the first full build: 8,447 of 8,457. Ten failures in six harnesses, every one a check of
something 18b changes on purpose: the line and buttons on each weapon (17.5's `OE175-OWNED-LIST` and
`OE175-REMOVE-ON-EACH-ROW`, following 18.13 and 18.14) and the Weapons card leaving the screen (16.5's two
`ATTACK-I-AT-END`, B12.3's two `SI-SCREEN-UNCHANGED`, B18's two `BN-COMBAT-I`, A20's `TC-NOT-ON-ATTACK-DESKTOP` and
Printed Weapon Columns' `PWC-SCREEN-UNCHANGED`, following 18.15). Each is now conditional on its unit, declared in that
unit's ROLLBACK.md and in the owning phase's: with the unit installed it expects the new screen; without it, exactly as
before. None is relaxed. Measured: each of the six harnesses passes in full on the full build, on 18b without 18.15
(`dc99b3ec`) and on 18a's build (`451c53e4`): 21/21, 8/8, 13/13, 35/35, 18/18, 17/17 on each.

**Again on the final build `5acd0dd4` (18 December 2026): 8,457 of 8,457**, 269 harnesses, none failing
(`qa/build/older-suite-5acd0dd4.log`).

**Release 18b, revision 1 (18 December 2026).** The first run on the revised build `20396fa0`: 8,455 of 8,457. Two
failures, each a check of the exact text of a grey line that the revision changes on purpose: 17.5's `OE175-OWNED-LIST`
(its 18.13 branch expected " · " between facts, where each "·" is now joined to the fact before it) and 17.7's
`AR177-OWN-LINE` (the armour line, now drawn fact by fact by 18.16). The first now expects the joined "·" while 18.13
is installed; the second is conditional on 18.16, expecting the same words drawn fact by fact. Without the unit each
runs exactly as before; none is relaxed. Declared in 18.13's and 18.16's `ROLLBACK.md` and in 17.5's and 17.7's.
Measured: 17.5's harness 21/21 and 17.7's 16/16 on `20396fa0`, on 18b without 18.16 (`44310b7c`), on 18b without
18.13 to 18.16 (`5186b15e`) and on 18a's build (`451c53e4`).

**Again on the final build `20396fa0` (18 December 2026): 8,457 of 8,457**, 269 harnesses, none failing
(`qa/build/older-suite-20396fa0.log`).

## Still to do

1. The device round. DONE 17 December 2026: 70 of 70 Pass, Accept for all seven units (`DEVICE-CHECKS.md` mirrors the
   Doc). STARTED the same day: the six preview branches were pushed when the owner went to open the
   previews; each preview serves its stage build plus the 6,777 bytes the deploy adds (the live site: `bc6fff00`'s
   18,211,009 + 6,777 = 18,217,786), so each holds exactly its own units. Earlier plan: push the six preview branches (`qa/build/previews.py --push`; made
   locally from `40d9eaed`, each build checked against `stages.json`) and send the test character. The checklist
   is ready: Claude Doc https://claude.ai/artifact/5iqaH4Qzg3u6ySiM1P98sX, 35 checks, mirrored in
   `DEVICE-CHECKS.md`; test character `qa/device/P18 Kakita Aiko (made before Phase 18).json`.
2. Qualification (every stage first time) and going live, on the owner's word. STARTED 17 December 2026 ("Yes,
   qualify 18a"; `qa/qualify-18a`). Chain 1 FAILED in full pass 1: the five stages passed (fourfold slowdown 242/242,
   7,805 checks) and 18a passed 8,457/8,457, but the retained pass stopped at 8,298 because it was given 17b's whole
   candidate list, which holds the two live-site files (Cycle 5's `sw-checks.js` and `notice-checks.js`) that only run
   on the live tree's own build. A set-up fault, not a fault in 18a or 17b. The correction (retained = 17b's four
   units plus 17b's retained runner, 8,298, as every release since 7a) was approved with a full chain 2 the same day
   ("Yes, full chain 2"). Chain 2 PASSED, 19:13Z on 17 December to 00:38Z on 18 December, every stage the first
   time: slowdown 242/242 (7,805 checks); in each of two full passes 18a 8,457/8,457 in 269 files, 17b restored
   exactly, retained 8,298/8,298 in 260 files. 18a is QUALIFIED (`qa/qualify-18a/README.md`). DONE: LIVE 18 December
   2026 on the owner's word ("Production (release 18a)" below).
3. The owner's note after the device round (17 December 2026, outside the checklist): one weapons list, with + Add
   Weapon opening a window like Add armour. Mock-up board made the same day (round 2 in the design folder,
   https://claude.ai/artifact/8uKk2SvtW7kznXrSRtjLMC): units 18.11 to 18.15, about 25 points, proposed as the next
   release. Answered 18 December (design folder, "Round 2 answered"): weapons first, as 18b; card 4 (an i on each
   weapon) to change. Round 3, one card of alternatives (https://claude.ai/artifact/LAJTsqLgrHyBWibJCtHk81), made
   18 December, with a second card on the owner's question about longer weapons; answered the same day, both as
   recommended (design folder, "Round 3 answered"): B, each weapon's Attack and Damage on its row, on one line as
   Armour you own has. Release 18b = 18.11 to 18.15, about 26 points; to build on the owner's word. BUILT 18 December
   2026 on the owner's word ("Yes, build 18b"; "Measured at build, release 18b" above).
4. The outfit's Advantages (18.8 to 18.10), now release 18c (round 2, card 6: the weapons list goes first, as 18b).
5. Release 18b's device round, then its qualification and going live, each on the owner's word. Device round STARTED
   18 December 2026 ("Yes, start the round"): `qa/build/rehearse-18b.cjs` walked every step on stages 7 to 12 (no
   defect found); the five preview branches `claude/p18-11` to `claude/p18-15` were made from `333539ac` (each build
   checked against `stages.json`) and pushed (`previews.py --only 18.11,…,18.15`, then `--push`); checklist Doc
   https://claude.ai/artifact/BpQsagBCR8GDsigwTaHcnF, 24 checks, mirrored in `DEVICE-CHECKS-18B.md`; test character
   `qa/device/P18b Kakita Aiko (made on release 18a).json`. Round DONE 18 December 2026 (result in
   `DEVICE-CHECKS-18B.md`): Revise 18.13 and 18.14; four changes to put on a revision board. Board answered 18
   December, all four as recommended; revisions BUILT the same day (18.12, 18.13, 18.14 revised; new unit 18.16). Next,
   on the owner's word: a device re-check of 18.12, 18.13, 18.14 and 18.16, then qualification and going live. Re-check
   DONE 18 December (`DEVICE-CHECKS-18B-REVISION-1.md`): all four accepted, 31 of 38 Pass, no Fail. Qualification
   STARTED 18 December 2026 ("Yes, qualify 18b"; `qa/qualify-18b`): every pre-launch check passed, chain 1
   launched 23:09Z. Chain 1 FAILED at the fourfold slowdown before any file ran: a set-up fault (two harness names
   written twice in the screen's named list, so its self-check counted 38 against 40); removal, registry, negative
   tests and dependencies had passed. Correction proposed in `qa/qualify-18b/README.md`; approved 19 December 2026
   ("make the correction and run a full chain 2"), made, and chain 2 launched 08:27Z on 19 December. Chain 2 FAILED
   at the fourfold slowdown, 246 of 248 (A17's splash file and Phase 4.5's Advantages file, each one timing check):
   the computer was in connected standby with the lid closed from 23:02Z on 18 December to 11:08Z, and both files pass
   in full on 18b and on 18a when it is awake (investigation in `qa/qualify-18b/README.md`). Chain 3, unchanged and
   with the computer awake, proposed; awaiting the owner's word.

## Production (release 18a)

**18 December 2026 · Release 18a live (Claude).** On the owner's word ("Yes, go live"), `main` was fast-forwarded
from `55ba6bab` to `49cfd311` at 12:03:18 UTC (16 commits, no new merge commit, no force). `49cfd311` adds only the
live check's seven 18a units (`qa/verify-live.py`) to the qualified records; the application is unchanged.

- **Files:** all seven deployed files match the qualified build. The deploy was current by about 12:05 UTC, about two
  minutes after the push; the check's first three fetches still found 17b's page (three "waiting" lines).
  - Application `451c53e4…ba06ee`; deployed page `91e9a8cc…c33e24`, 18,289,447 bytes (the application plus the
    installable web app's 6,777); service worker build `0f476dee709045cd`.
- **Harnesses:** 245 application harnesses passed **7,983/7,983** on the downloaded production files: 17b's go-live set
  (238 harnesses, 7,897 checks) and the seven 18a units' own harnesses (18.1 16/16, 18.2 9/9, 18.3 16/16, 18.4 19/19,
  18.5 8/8, 18.6 11/11, 18.7 7/7). The three older harnesses 18a made conditional on 18.4 were already in the set, and
  passed at their full counts (Phase 11.2.1 32/32, Phase 11.2.2 52/52, Release 15a A01 31/31). The keystroke checks
  passed (14 Search 62/62, B19.1 16/16).
- **Browser/offline smoke:** **22/22**, no page errors.

**Evidence:** [qa/live/live-verification.json](qa/live/live-verification.json), [qa/live/live-qa.log](qa/live/live-qa.log),
[qa/live/live-browser-smoke.json](qa/live/live-browser-smoke.json); `qa/verify-live.log`, `qa/browser-smoke.log`.

**How they ran:** `qa/verify-live.py` (Phase 17's script with the seven 18a units added; before the push, its seven new
harnesses passed on `451c53e4` as it runs them, and `--local --files-only` matched all seven files and counted 245
harnesses and 7,983 checks) and the Older School Choices browser smoke (`BUGFIX — Older School Choices/qa/live-browser-smoke.cjs`).

The ledger, the roadmap and `Versions/CLAUDE.md` took these records on 18 December 2026, on the owner's word.
