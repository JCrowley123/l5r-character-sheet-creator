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
- **Release 18b (units 18.8 to 18.10: Stolen Identity sorted the same way, Ascetic, Daikoku):** agreed, not built.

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

## Found by rehearsing the device round (17 December 2026)

`qa/build/rehearse.cjs` walks the checklist's steps on each preview's build and prints what the screen shows, so each
check is worded from the screen. It found three defects, each fixed with a check that fails on the build before the
fix and passes after:

| Unit | What was wrong | Fix | Check |
|---|---|---|---|
| 18.3 | Applying a Hida Bushi said "6 outfit items added." though the outfit was placed: its +1 Stamina makes Apply School's recalculation write a status first, which used up the summary | only Apply School's own message takes the summary; the next Apply School clears it | `OP183-STATUS-AFTER-RECALC` |
| 18.5 | A choice left for later in the wizard was not in the character check after Finish: the check had last been drawn while the wizard was open (when it leaves the line out) | the check is drawn again when the wizard closes (`CW112.close`, by property) | `OC185-AFTER-WIZARD` |
| 18.6 | A character made before Phase 18 had two check lines for one outfit: "1 outfit choice still open" (Choose outfit) and "Your starting outfit is in Belongings as plain lines" (Sort my outfit), both able to choose the weapon | one reminder per thing (Release 15a's A01): while Sort my outfit is offered, its window holds the choice and 18.5's line waits | `SO186-ONE-REMINDER`, `SO186-THEN-THE-CHOICE` |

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
   Armour you own has. Release 18b = 18.11 to 18.15, about 26 points; to build on the owner's word.
4. The outfit's Advantages (18.8 to 18.10), now release 18c (round 2, card 6: the weapons list goes first, as 18b).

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
