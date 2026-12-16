# Phase 17 (Part H) — the Combat tab: actions and wounds

Step 3 after Phase 15 (the agreed work order of 9 December 2026). One Actions card on the Combat page lists what you
can do this turn, by kind of action; the Equipment page shows what you own and what you hold; a weapon attack's roll
window takes your Raises, and its result asks what the GM said. Built on branch `claude/step3-combat-tab-adb9ff`, cut
from `main` after Phase 16 went live.

- **Release 17a (units 17.1 to 17.10): built and checked, 12 December 2026; device round done 13 December** (all 56
  checks Pass; Accept 17.2, 17.4, 17.6, 17.9, 17.10; Revise 17.1, 17.3, 17.5, 17.7, 17.8; see "Device round results"
  below). Revision board round 1 published and answered 13 December: all ten cards as recommended
  (below). **The revisions are built and checked, 13 December** ("Revisions, round 1, built", below). Nothing is on
  `main`. The device re-check of the revisions is done (13 December, "Device re-check of the revisions", below): all
  seven revised units kept, 17.8 on the owner's word after a double check. **Qualified, 13 December 2026** (chain 1,
  17:27-21:54Z: every stage passed the first time, no failure allowed; "Qualification" below). **Live, 13 December
  2026** on the owner's word ("put 17a live now"): `main` fast-forwarded to `38abbab2`; production 7,804/7,804, smoke
  22/22 ("Production" below).
- **Release 17b (units 17.11 to 17.14: the Wounds window, the wound log, Rest, the fight kept): built and checked,
  14 December 2026**, on branch `claude/p17-release-17b-cf0a4e` ("Release 17b", at the end). Nothing is on `main`.
  **Device round done 14 December 2026** (17.9's Feint check fixed first): 31 of 32 checks Pass on both devices,
  check 32 Fail; Accept 17.11, Revise 17.12, 17.13 and 17.14 ("Device round results (release 17b)"). **Revision
  board published 14 December** (five cards, "Revision board (release 17b), round 1"): **cards 1 to 4 answered as
  recommended; card 5 answered later the same day, also as recommended.** Revision 1 is built on
  `codex/p17-17b-rev1` and passed the device re-check on 14 December. **All four 17b units accepted.**
  **Qualification stopped on 15 December.** The Unlucky isolation check failed under CPU slowdown.
  See [chain 1 and diagnosis](qa/qualify-17b/README.md). **Qualified, 16 December 2026** (chain 2, after the owner
  approved correcting the older Unlucky check: every stage passed the first time, no failure allowed; "Qualification
  of release 17b, chain 2" below). **Live, 16 December 2026** on the owner's word ("Put 17b live"): `main`
  fast-forwarded to `98176f0c`; production 7,897/7,897, smoke 22/22 ("Production (release 17b)" below).
- Design: `../PART H — Combat Tab Actions and Wounds (Step 3)/` (its `README.md` has every card, answer and option
  weighed; `KICKOFF-STEP3-BUILD.md` the agreed list). Board: https://claude.ai/artifact/6AY3QMRoKWmj6g4Udztbkr

## The owner's answers (12 December 2026)

| Question | Answer |
|---|---|
| Is this its own phase? | Yes: "Yes, start building as Phase 17 in two releases". Folder `PART H — Phase 17 Combat Tab Actions and Wounds`, marker `PART H PHASE 17.N`. |
| One release or two? | Two: 17a is units 1 to 10 (the list, equipment, attacks); 17b is units 11 to 14 (wounds, Rest, the fight kept). Each has its own device round and qualification. |
| When to build 17.5 to 17.10? | "carry on with parts 17.5 to 17.10 once the limit resets", then "Resume now". |
| Start the checks? | "Yes, start checks". |

## The units (release 17a)

Each is removable on its own: its own fragment, marker, switch, body class, seam block, harness and `ROLLBACK.md`.

| Unit | What the player sees | Own checks |
|---|---|---|
| [17.1](17.1%20—%20The%20Actions%20Card/) The Actions card | Second on Combat, under Armor & TN: In a fight, the round, Next Round and Reset on its top line; "This turn: 1 Complex action, or 2 Simple, and any Free actions" with one i; Complex (each weapon's Attack and Damage, Use a Skill), Simple (Draw or put away a weapon, Guard someone), Free (the Void card's spends, moved; Draw a small weapon, or drop something). The Void card is no longer drawn | 29 |
| [17.2](17.2%20—%20Spells%20in%20the%20List/) Spells in the list | Each spell a Complex action with Cast (today's casting); more than five spells: the Memorised ones, then "All spells ›" | 6 |
| [17.3](17.3%20—%20Kata%20and%20Kiho%20in%20the%20List/) Kata and Kiho | A Kata in Simple with Activate (your active Kata, one at a time, cleared when the fight ends); a Kiho in Free with Use (a Void Point, or a Meditation roll) | 9 |
| [17.4](17.4%20—%20Move/) Move | Simple: up to Water × 10 ft; Free: Water × 5 ft, at most Water × 20 ft a Round; Lame, Blind and Small applied and named | 7 |
| [17.5](17.5%20—%20Owned%20and%20Equipped/) Owned and equipped | Equipment opens with Equipped and Weapons you own (Equip/Unequip, + Add Weapon); the Weapons table moves there, closed; only equipped weapons reach Combat | 21 |
| [17.6](17.6%20—%20Hand%20Slots/) Hand slots | Main hand and Off hand lines with Change; a bow or two-handed weapon takes both hands; Equip fills a free hand or asks which to replace; the Hand box is hidden | 18 |
| [17.7](17.7%20—%20Armour%20With%20a%20Type/) Armour with a type | Armour you own (Light, Heavy, Other), Wear or Take off, edited in a window; a Worn line in Equipped; Light: Athletics and Stealth TN +5; Heavy: Agility and Reflexes Skill rolls TN +5, shown as −5 to the total | 16 |
| [17.8](17.8%20—%20Raises%20Before%20the%20Roll/) Raises before the roll | A Raises section in a weapon attack's roll window: Knockdown, Feint, Called Shot, Increased Damage, Disarm, Extra Attack, each with its cost, capped by your Void Ring; too dear ones greyed with the reason | 14 |
| [17.9](17.9%20—%20Hit%20or%20Miss/) Hit or miss | Under the total, "N rolled, −X for k Raises (names)"; "What did the GM say?" Hit rolls the damage at once (Increased Damage's dice in it, Feint's bonus added, Disarm 2k1) and lists what comes next; Miss closes | 11 |
| [17.10](17.10%20—%20Ranged%20in%20the%20List/) Ranged in the list | A bow's row: "Bow · Willow Leaf · 20 left · range asked when you attack"; greyed in Full Attack with the reason | 9 |

**Declared dependencies.** 17.2, 17.3, 17.4 and 17.10 need 17.1 (each installs nothing without it). 17.6 and 17.7 need
17.5. 17.5 uses 17.1 softly (the Combat filter and the Hands › target) and replaces Phase 16.8's (Part H) Polearm test
by property, softly. 17.7 wraps Phase 4.5's (Part I) adv-config seat (the registry stays at seven seats). 17.8 needs
Feature 4.5.15 (Part I), the roll declaration registry, and draws its own section by wrapping `rd4515PreviewHtml`.
17.9 reads 17.8's `RA178.last` softly. From revision 1, 17.3 calls 17.1's `AC171.rollUntrained` (guarded) and 17.6 sets
17.5's `OE175.handLines` and `OE175.canDraw` for the Hands window. Each is declared in both sides' `ROLLBACK.md` (16.8, Phase 4.5 and 4.5.15 gained
a note). All ten units are entered in `QA — Removal Chain Registry`.

## Where the build differs from the kickoff (to confirm at the device round)

1. **Old saves are read as they load, not by a Phase 7 (Part J) format step** (unit 5). A weapon row saved before
   17.5 has no `equipped` flag and loads equipped; with 17.6 its Hand box decides the hand, and a weapon whose hand is
   taken loads as owned. Armour saved before 17.7 becomes one worn armour from the Armor & TN fields. A save made with
   17a keeps loading the same way, so no format step is needed; Phase 7's chain is unchanged.
2. **The Weapons table moves to the Equipment page, closed, under the two new cards** (unit 5): weapon editing (name,
   Skill, dice, notes) stays in the sheet's own table rather than a new editor.
3. **A new weapon goes into a free main hand, otherwise it is owned only** (unit 6), so adding a weapon never starts
   dual-wielding by itself.
4. **"Takes both hands" covers the library's two-handed weapons too** (unit 6): bows (any weapon that uses arrows),
   Kyujutsu weapons, and the weapons whose library notes start "Two-handed" (Dai Tsuchi, Ono, Tetsubo, Yari and the
   like).
5. **Heavy armour's +5 counts on attacks as well as Skill rolls** (unit 7): a weapon attack is a Skill roll using
   Agility (or Reflexes), so Core p.198's "all Skill Rolls using Agility or Reflexes" includes it. Never on damage.
6. **Armour is edited in a window** (unit 7): Edit opens name, type and, for Other, the numbers (Light and Heavy show
   the book's numbers, fixed). The Worn line in Equipped shows the numbers only ("+5 Armor TN · Reduction 3"); the type
   and rule are on the owned line.
7. **Raises are drawn as their own section of the roll window** (unit 8), above the sheet's other options, so the cap
   and each move's cost read together.
8. **Disarm rolls (2 + N)k1** (unit 9), N being any Increased Damage called with it; Core gives 2k1 with no Strength.
9. **Feint asks for the target's Armor TN** (unit 9), typed into the result before Hit: the sheet does not know it. With
   no TN typed, Hit's result says how to work out the bonus instead.

## Measurements (12 December 2026, build `eb33f007`)

| What | Measured | Target |
|---|---|---|
| First Attack button, phone 390 × 844, Combat at the top, Mirumoto Kenji | bottom at 602 px (Actions card starts at 324 px) | on the first screen (kickoff) |
| The same, the dense test character | bottom at 636 px (card at 340 px) | on the first screen |
| Actions card, Equipped, Weapons you own, Armour you own: phone, both characters | 344 px wide; no sideways scroll, no row wider than its card | fit |
| The same at every laptop-layout width: 821, 844, 926, 1,024, 1,100, 1,180, 1,280, 1,440 px | 735 to 1,134 px wide; no sideways scroll, no row wider than its card | fit |

From `qa/build/measure.cjs`.

## Removal

`qa/build/chain.py` copies the Phase 0 tree to a scratch folder and takes the units off newest first, each with its own
`qa/remove-phase.py` (generated from Release 15b B13's by `qa/build/make_removers.py`), rebuilding after each. Taking
all ten off rebuilds **byte-identical to Phase 16 as live** (`3d01ae23`, 18,015,070 bytes). Measured 13 December on
the revised build (revision 1, below):

| Stage | Units in, up to | SHA-256 | Bytes |
|---|---|---|---|
| 0 | none (Phase 16 as live) | `3d01ae23de51` | 18,015,070 |
| 1 | 17.1 | `f2099067a2a9` | 18,040,730 |
| 2 | 17.2 | `62dd0127ff36` | 18,044,681 |
| 3 | 17.3 | `a80def03f1b4` | 18,053,692 |
| 4 | 17.4 | `fffb1a4154b2` | 18,057,320 |
| 5 | 17.5 | `7f0bd1fe9f3b` | 18,078,139 |
| 6 | 17.6 | `b6b545a34a75` | 18,091,147 |
| 7 | 17.7 | `e24d51a808c8` | 18,109,976 |
| 8 | 17.8 | `0f3f3818593f` | 18,124,349 |
| 9 | 17.9 | `1a7b626c7674` | 18,136,334 |
| 10 | 17.10 (the build) | `6f47ff282c62` | 18,143,514 |

On the 17a build (`eb33f007`, 18,125,856 bytes, 12 December) the same chain also reached `3d01ae23`; its stages are
in this file's history (commit `7c8eef16`).

The first chain run refused 17.10: its comments named Part C's features in marker order ("Part C Feature 6"), which
the remover reads as another phase's marker. They now read "Feature 6 (Part C)" (in 17.5, 17.6 and 17.10); the
second run passed.

`qa/build/dependencies.py` runs Phase 0's `qa/feature-dependencies.py` per unit with the names its `ROLLBACK.md` lists:

- 17.2, 17.3, 17.4, 17.6, 17.7, 17.9 and 17.10 exit 0.
- 17.1 exits 1, with 27 lines, every one inside 17.2's, 17.3's, 17.4's or 17.5's blocks: the declared dependencies
  (25 on the 17a build; the two new lines are 17.3's guarded use of `AC171.rollUntrained`, from revision 1).
- 17.5 exits 1, with 50 lines, every one inside 17.6's or 17.7's blocks: the declared hard dependencies (46 on the 17a
  build; the four new lines are 17.6 setting `OE175.handLines` and `OE175.canDraw` and 17.7's Remove button).
- 17.8 exits 1, with 3 lines, all inside 17.9's block: the declared soft dependency.
- **A limit of the checker, not a gap:** it treats a block as a unit's own when the block's marker *starts with* the
  unit's, so 17.10's blocks count as 17.1's and 17.10's uses of `AC171` do not appear in 17.1's report. 17.10's need for
  17.1 is declared in both `ROLLBACK.md` files, and the removers match markers exactly (the chain above removes 17.10
  and 17.1 separately). Changing the shared checker is left for its own fix.

## Checks in other phases' harnesses (declared)

Each change below asks the seam whether the Phase 17 unit is installed; without it the check runs exactly as before.
None is relaxed; B18.1's row follows a behaviour the owner changed (13 December). Each is listed in the unit's
`ROLLBACK.md` and in the older phase's own `ROLLBACK.md`.

| Older harness | Check(s) | Unit | Why, and what it now requires while the unit is installed |
|---|---|---|---|
| Feature 4.5.15 (Part I), `roll-declarations-harness.js` | `RD-NO-PRODUCTION-PROVIDER` | 17.8 | sets aside the new `raises` provider, as it already sets aside every earlier one |
| Feature 4.5.16 (Part I), `heart-vengeance-harness.js` | its provider-list check | 17.8 | the same |
| Phase 16 (Part H) 16.8, `qa/build/harness-core.cjs` | `IB168-POLEARMS-ROUND-1` | 17.5 | only a held polearm counts: the added Nagamaki gives no bonus while only owned, then +5 in Round 1 once equipped as a player does |
| Release 15b B12.6, `no-empty-panels-harness.js` | `EP-SCREEN-UNCHANGED-LAPTOP`, `-PHONE`, `EP-CLASS-IS-THE-CHANGE` | 17.1 | the Void card is no longer drawn (its spends moved to the Actions card): the Void panel at exactly 0 characters |
| Release 15b B18.1, `reset-size-harness.js` | `RS-ONE-SIZE-PHONE` | 17.1 (revision 1) | the owner's ruling of 13 December: on a phone (480 px wide or less) the round counter's Next Round and Reset are held to each other (28 px tall, capitals, the same letters, at least 10 px) instead of to the other Resets; every other Reset as before; the laptop unchanged |
| Release 15a A19.1, `damage-row-harness.js` | every check (its measure) | 17.1 | the damage row is measured inside the Actions card's Void section, where it now sits; every bound as before |
| Phase 11.1 (Part K), `pdf-harness.js` | `PDF-COMBAT-EXPANDED` | 17.1 | five Combat cards opened for print (the Actions card is the fifth) instead of four |
| BUGFIX — Printed Weapon Text, `printed-weapons-harness.js` | `PW-DATA-UNCHANGED` | 17.6 | the data snapshot is taken after 17.6 settles the added rows (held or owned), before any print; the print still changes nothing |
| BUGFIX — Printed Weapon Columns, `printed-weapon-columns-harness.js` | `PWC-DATA-UNCHANGED` | 17.6 | the same |

## QA so far

- Each unit's own harness: all pass and are pinned (116 checks; counts above).
- Removal chain: byte-identical to Phase 16 as live (above).
- Dependency check: every reported line is a declared dependency (above).
- Every older check (Phase 16's flat suite runner, candidate mode, 248 files, 8,138 checks) on build `eb33f007`,
  12 December 2026: 8,121 / 8,138. The 17 failures were all in the six files in the table above (16.8 2, B12.6 3,
  A19.1 9 (it stopped at its first measure), Phase 11.1 1, Printed Weapon Text 1, Printed Weapon Columns 1); every one
  was the unit working as designed. That run is kept as it was. After the declared changes, the six files were run
  again with the suite's own preloads (`navigation-budget.cjs`, `splash-fast.cjs`): 101 / 101 on `eb33f007` and
  101 / 101 on Phase 16 as live (`3d01ae23`), so each passes with the units and exactly as before without them.
  (Run without the suite's preloads, Phase 11.1's harness times out behind the opening splash on both builds alike;
  that is how the suite is meant to run it, not a Phase 17 matter.)
- Each unit's harness on its own stage (`qa/build/stages-check.py`, 12 December 2026): a scratch copy of the tree,
  units removed newest first; before each removal the build holds 17.1 to 17.n and unit n's harness runs on it. Stage
  10 7/7, 9 11/11, 8 13/13, 7 12/12, 6 13/13, 5 15/15, 4 7/7, 3 7/7, 2 6/6, 1 24/24: STAGES PASSED. So each unit's
  checks hold without the units after it.
- Phase 17's own checks (116 at build, 140 after revision 1) joined the flat suite at qualification ("Qualification",
  below).

## The device round (release 17a)

Started 12 December 2026 on the owner's word. The checklist is a Claude Doc, in the standard style (intro, How to
check, one section per unit with Pass / Fail / Not run per device and a Decision): **Phase 17 Combat Tab Release 17a
Device Round Checklist**, https://claude.ai/artifact/KDRyfpx3sGLRYfCH1mhgpZ, 56 checks (9 optional). `DEVICE-CHECKS.md`
only mirrors it. Each of the nine "built differently" points above is a note under its unit's Decision.

The owner found the first version did not match the agreed format (it followed Phase 16's checklist, which had
drifted from the standard), so the same day it was rewritten in place to 15b group 4's: a short intro, the standard's
three-sentence How to check, each "compared with" a link, one-line checks with no full stop, "(optional)" at the end,
"(on the laptop: mark Not run)" on a one-device row, and short notes. The checks, their numbers and the link stay the same.

- **Previews.** One branch per unit, each holding every unit up to its own (`qa/build/previews.py`, Phase 16's, which
  checks each build against `stages.json`): `claude/p17-1` … `claude/p17-10`, served at
  `https://claude-p17-<n>.l5r-character-sheet-creator.pages.dev/` (all within Cloudflare's 28-character address).
  Checked 12 December 2026 once deployed: each address serves its stage build plus the deploy's own 6,777 bytes
  (17.1 18,041,347 … 17.10 18,132,633), and holds the markers of units 17.1 to 17.n and none after.
- **Test characters** (`qa/device/`, made by `qa/device/make-characters.cjs` with Phase 16's live build `3d01ae23`, so
  they load in every preview the way a player's own saved character does): **P17 Mirumoto Kenji.json**, the design
  board's Mirumoto with the Kata Striking as Fire and 20 Willow Leaf arrows; **P17 Kuni Shugenja (dense).json**, the
  dense character with the Kiho Soul of the Four Winds. The Kata and Kiho are written as the sheet's own library add
  writes them; the add list offers neither to a Rank 1 character. The Kiho is on the Shugenja because the sheet lets
  only a Monk or Shugenja activate Kiho (its Void spends say so for the Mirumoto).
- **Checked before sending** (the 17a build, phone): both files import with no errors; the Kuni's Kiho window offers
  Spend a Void Point in a fight (greyed out of one, as the Void card always has); an Athletics roll in Light armour
  lists "Light armour −5 to total — Athletics roll (TN +5)"; the Yumi, attacked after the range and arrow questions,
  goes from 20 to 19 arrows left.

## Device round results (13 December 2026)

The owner filled in the Doc (revision 1503; `DEVICE-CHECKS.md` mirrors it). **Every one of the 56 checks passed on both
the iPhone and the laptop** (row 9's laptop column Not run, as the row asks). Decisions: **Accept** 17.2, 17.4, 17.6,
17.9 and 17.10; **Revise** 17.1, 17.3, 17.5, 17.7 and 17.8. The comments, and what was found looking into each:

| Row | Unit | The owner's comment, in short | Found |
|---|---|---|---|
| 2 | 17.1 | On the iPhone, Reset drops to a second line; size the buttons to the screen so the top line fits one row | The top line wraps at the iPhone's width (the owner's screenshot) |
| 18 | 17.3 | "Roll Meditation" should open a roll window, not the Skills page | It opens the Meditation row's own roll when the character has the Skill; without it, it goes to Skills. An untrained Meditation roll is the fix |
| 26 | 17.5 | A newly added weapon should not be equipped straight away | 17.6 (accepted) already narrowed it to "a free main hand, otherwise owned only"; the owner asks for owned only |
| 27 | 17.5 (and 17.1) | "Hands ›" should open a window on Combat listing your weapons to draw or put away, refusing a third when both hands are full; "Skills ›" likewise a window of Skills (trained and untrained) that open their roll window; players should not have to leave Combat in a fight | Both buttons change page today (Equipment, Skills) |
| 35 | 17.7 | Armour should be removable from the list (sold, say) | A Remove button exists, but only inside the armour's Edit window, so it is easy to miss |
| 40 | 17.8 | Check the rules: can two different manoeuvres be called on one attack? And a picked Raise turns solid black | Rules: Core p.79 caps the Raises on one roll at the Void Ring and says nothing else limits them; pp.85–87 never make a manoeuvre exclusive, and a search of nine books (Core, the Books of Earth and Fire, Sword and Fan, Emerald Empire, Great Clans, Secrets, Enemies and Strongholds of the Empire) for wording on several manoeuvres in one attack found none. So combining stays, as built. The black is a bug: a picked choice's label disappears (dark on dark, the owner's four screenshots) |
| 54 | 17.10 (accepted) | Pick the arrow, then Cancel the roll window: the arrow stays spent | Not new in 17.10: the live app does the same. Part C Feature 6 spends the arrow when it is picked, which was the last step a player could back out of until Phase 3's (Part G) roll window added a Cancel after it; nothing gives the arrow back |

**Outside the checks**, the owner also noted (13 December 2026):

1. An older character, imported, did not show its light armour in Armour you own. Found: **Apply School has always put
   the whole starting outfit into Items as plain lines** (`080-identity-build-ui.js`, "Starting outfit"), so "Light
   Armor" sits in Items and the Armor & TN card's fields stay empty; 17.7 turns only those fields into owned armour.
2. to 6. **Starting equipment** (a new idea, not part of 17a): the wizard should offer the outfit's choices (a Kakita's
   "any 1 weapon"), as it does for Skills and Spells; a choice can be left open, and then the validation on Identity
   names it, to be put right in Manage mode; outfit lines should land where they belong (armour in Armour you own, koku
   in money, weapons in Weapons you own); and a Daisho should give a Katana and a Wakizashi in the weapons list. Item 1
   is the same work seen from an older save. Where it goes is the owner's call.

## Revision board, round 1 (13 December 2026)

Made on the owner's word ("Make the board"). **Phase 17 Release 17a Revisions Board**,
https://claude.ai/artifact/2RCS72aRKB4C3fteBQ1i7n (artifact `0b7a08ed-3422-49f7-a614-73351ba6fdbd`; answers save to its
`answers` collection). One change per card, Now beside After, as the owner asked of boards; "Now" is the 17a build
(`eb33f007`) and "After" is drawn in the test browser only. Nothing is built until the owner answers.

| Card | Unit | The change (recommended: Approve, unless said) |
|---|---|---|
| 1 | 17.1 | Next Round and Reset size themselves to the screen: one row at 390, 375 and 360 px, also at "Round 10"; height kept at 28 px |
| 2 | 17.3 | Roll Meditation without the Skill rolls it untrained (the Untrained Skills list's own roll: Void rolled and kept, no exploding 10s), staying on Combat |
| 3 | 17.5 | A weapon added with + Add Weapon is owned only (17.6's "free main hand" rule goes) |
| 4 | 17.5 | Hands › opens a Hands window on Combat: each hand with Put away, other weapons with Draw, Draw greyed when both hands are full |
| 5 | 17.1 | Skills › opens a Skills window on Combat: your Skills with their dice, then the Untrained Skills list |
| 6 | 17.7 | Remove on each armour row (asks first); with three buttons the buttons sit under the name |
| 7 | 17.5 | The same Remove on Weapons you own (one job, one look) |
| 8 | 17.8 | A picked Raise takes the picked stance's look (measured from the page: Clan-coloured outline, light tint, bold name) |
| 9 | 17.10 | Cancel in the roll window gives the arrow back (pre-existing); options: with these revisions (recommended), later on its own, keep |
| 10 | — | Where starting equipment goes: its own phase after Phase 17 (recommended), before 17b, later, or something else |

Files: `qa/mockup/cards-r1.cjs` (pictures and measurements, kept in `cards-r1.json`), `qa/mockup/build_board_r1.py`
(asserts every claim on the cards against those measurements before drawing), `mockups/17a-revisions-board.html`.
Light checks (`check-board.cjs`, `board-checks-r1.json`): phone and laptop, light and dark, no errors, no sideways
scroll, 26 pictures, 10 answer sets.

**Answers, 13 December 2026** (read from the board's `answers` collection; no notes, no general note): every card
answered as recommended. Cards 1 to 8 **Approve**. Card 9 **Fix it with these revisions**: the arrow given back on
Cancel joins this round of revisions, although the bug is older than Phase 17. Card 10 **Its own phase, after Phase
17**: starting equipment (the wizard's outfit choices, outfit lines routed to armour, koku and weapons, a Daisho as a
Katana and a Wakizashi, older characters put right) becomes its own phase straight after Phase 17, with its own
design round first; 17b is not held up, and step 4 (turn order and conditions) moves back by one. The roadmap and
ledger take that order at this phase's records step. Building the revisions waits for the owner's word.

## Revisions, round 1, built (13 December 2026)

On the owner's word ("start building the approved revisions now"). Each approved card is built into the unit it
belongs to; each unit's README has a "Revision 1" section (its text is kept in `qa/build/make_unitdocs.py`).

| Card | Unit | Built |
|---|---|---|
| 1 | 17.1 | Next Round and Reset sized to the screen at 480 px wide or less: one row at 390 and 360 px, also at "Round 10"; 28 px high; the laptop unchanged |
| 2 | 17.3 | Roll Meditation: the Skill's own roll with a Rank, otherwise the Untrained Skills list's own roll (through `AC171.rollUntrained`); the roll window opens over Combat |
| 3 | 17.5, 17.6 | A weapon added outside a load is owned only; a load keeps each weapon as saved |
| 4 | 17.5, 17.6 | Hands › opens a Hands window on Combat: In your hands, each with Put away; Also yours, each with Draw, off with the reason when no hand is free |
| 5 | 17.1 | Use a Skill › opens a Use a Skill window on Combat: your Skills with their dice and Roll, then Untrained with its note and the sheet's own list |
| 6 | 17.7 | Remove on each armour row, asking first (the worn piece: "it is taken off too"); Edit's Remove asks too; the buttons on a line under the name |
| 7 | 17.5 | Remove on each row of Weapons you own, asking first, then the Weapons card's own remove |
| 8 | 17.8 | A picked Raise in the picked stance tile's look |
| 9 | 17.10 | Cancel in the roll window gives the spent arrow back; a rolled attack keeps it spent |
| 10 | — | Nothing to build here: starting equipment is its own phase after Phase 17 (the records step writes it into the roadmap) |

**Choices made while building** (none changes what the cards showed):

- "Added" means added outside a load: + Add Weapon, the quick add, Sacred Weapon's weapon, anything that makes a
  weapon row while no save, import or undo is loading. A save without the field still loads every weapon equipped, as
  in 17a.
- The Hand box in the Weapons table (hidden by 17.6) still equips a weapon when it is set, as before.
- The arrow is given back only when the roll window is cancelled: Feature 6 (Part C) spends it once it is picked,
  just before that window opens. A rolled attack, hit or miss, keeps it spent.
- The windows reuse the sheet's own parts: the info window (`populateInfoOverlay`), the confirm window (`appConfirm`,
  with the red Remove the sheet's other deletes use), the Skills table's d10 and the Untrained Skills list's chips.

**Checks.** The own checks go from 116 to 140 (17.1 29, 17.3 9, 17.5 21, 17.6 18, 17.7 16, 17.8 14, 17.10 9; 17.2,
17.4 and 17.9 unchanged), all passing and pinned. Two checks were replaced because the owner changed the behaviour
they held; neither was relaxed:

- `AC171-SKILL-GOES-TO-SKILLS` (Use a Skill went to the Skills page) by `AC171-SKILL-WINDOW`, `-SKILL-WINDOW-ROLLS`
  and `-SKILL-UNTRAINED-ROLLS`;
- `OE175-HANDS-GOES-TO-EQUIPMENT` (Hands went to the Equipment page) by `OE175-HANDS-WINDOW`, `-HANDS-PUT-AWAY` and
  `-HANDS-DRAW`.

In 17.5's and 17.6's checks, the clicks on a row's Equip or Unequip now name that button, since each row also has
Remove.

- The build: `6f47ff28` (18,143,514 bytes), pinned in the manifest.
- Removal: all ten off, byte-identical to Phase 16 as live (`3d01ae23`); the stages are in "Removal" above.
- Dependency check: every reported line is a declared dependency ("Removal" above).
- Each unit's checks on its own stage (`qa/build/stages-check.py`): stage 10 9/9, 9 11/11, 8 14/14, 7 16/16, 6 18/18,
  5 21/21, 4 7/7, 3 9/9, 2 6/6, 1 29/29: STAGES PASSED.
- Every older check (Phase 16's flat suite runner, candidate mode, 248 files) on `6f47ff28`: **8,137 / 8,138**. Every
  declared change from 17a still holds, and "a weapon you add is owned only" broke no older check. The one failure is
  below; the run is kept as it was.

**The one older check that fails: B18.1's `RS-ONE-SIZE-PHONE` (Release 15b, "One Size for Reset").** On 25 November
the owner ruled that every Reset on the sheet is one size: 28 px tall, in capitals, in the letters of the Change
button on its card, every Reset the same width, and the round counter's Next Round in the same letters. Revision
card 1 makes the round counter's Next Round and Reset smaller on a phone (10 to 10.7 px letters instead of 12.48 px),
so on a phone they no longer match the Reset buttons on the Adv & Disadv and Clan & School tabs (the laptop check still passes). Card 1
said the two buttons get smaller; it did not say this parts them from B18.1's rule. That was missed when the card was
drawn, so the choice goes back to the owner. Nothing is changed in B18.1's harness until the owner answers.

Measured in the test browser on `6f47ff28` with the Mirumoto Kenji (`probe-top2.cjs` in the scratch folder): at the
one size the two buttons alone take 170 px of a 292 to 314 px line, and "In a fight" with "Round 10" need about 130 px
more, so the line cannot be one row at 375 or 360 px, nor at 390 px once the round reaches 10, even with the two
labels made smaller and the gaps tightened. The options weighed:

| Option | What changes | For | Against |
|---|---|---|---|
| 1. Keep card 1 as approved (recommended) | B18.1's phone check excepts the round counter's two buttons while 17.1 is in: they keep 28 px and capitals and still match each other; declared in both units' `ROLLBACK.md` | what the owner saw and approved; one row on every phone; the other Resets untouched | on a phone, Combat's Reset reads a little smaller than the other Reset buttons |
| 2. Two tidy rows on a phone | "In a fight" and the round on the first row, Next Round and Reset together under them, at the one size | B18.1 kept whole; nothing wraps raggedly | two rows, where the owner asked for one |
| 3. Every Reset smaller on a phone | B18.1's whole family (every Reset, and the buttons beside them) takes the smaller size on narrow screens | one size kept everywhere, one row | changes seven Reset buttons on two other tabs (six Advantage and Disadvantage cards, the Ancestor card) and the buttons beside them, which nobody asked to change; its own board card first |

**The owner's answer, 13 December 2026:** "On phones, have the fight counter's Next Round and Reset stay smaller than
the other Reset buttons" (option 1). B18.1's `RS-ONE-SIZE-PHONE` now holds those two buttons to each other on a phone
while 17.1 is installed, declared in both units' `ROLLBACK.md` and in "Checks in other phases' harnesses" above; every
other Reset is held as before. B18.1's harness, run with the suite's preloads: 11 / 11 on `6f47ff28` and 11 / 11 on
Phase 16 as live (`3d01ae23`). With that, every older check passes: the suite's 8,137 plus B18.1's re-run.

## Device re-check of the revisions (13 December 2026)

Started on the owner's word ("start the device re-check"). The checklist is a Claude Doc in the standard style: **Phase
17 Combat Tab Release 17a Revision 1 Device Check**, https://claude.ai/artifact/SMvmNxMSXi2qvZcSF8g6Aj, 21 checks
(3 optional), one section per revised unit (17.1, 17.3, 17.5, 17.6, 17.7, 17.8, 17.10). `DEVICE-CHECKS-REVISION-1.md`
mirrors it; the 17a round's `DEVICE-CHECKS.md` is left as that round's record. Test characters: the 17a round's two,
in `qa/device/`.

Previews: `qa/build/previews.py --rev1` makes `claude/p17r-<n>` for each revised unit n (units 17.1 to 17.n, later
units taken off by their removers, each build checked against its stage in `qa/build/stages.json`), so the 17a
round's `claude/p17-<n>` stay as they were; each row compares a revision with its 17a preview. Only these seven
preview branches were pushed; `main` is untouched.

Checked once deployed, 13 December: each `claude-p17r-<n>` address serves stage n's build plus the deploy's 6,777
bytes, with units 17.1 to 17.n only and that unit's revision in it (all seven). Check 7 (the Kuni's untrained
Meditation) was also run in the test browser on `6f47ff28` with the device file: "Meditation (Unskilled)", 3k3 on
Void, still on Combat, no page errors.

**Results (13 December, Doc revision 286), mirrored in `DEVICE-CHECKS-REVISION-1.md`:** 20 of 21 checks Pass (rows 1-3
Not run on the device each names, as asked); check 19 Fail on both devices. Accept 17.1, 17.3, 17.5, 17.6, 17.7,
17.10; Revise 17.8, with the owner's comments: "The test should have been for called shots etc." "Their pips are
correct but feint seems broken": rolling with Feint did not ask for the TN and the roll could not go on (screenshots in
the Doc, on preview 8). The owner then found Feint asking for the TN and Hit or Miss with the Yumi on preview 10, and
wrote: if preview 10 is the latest build and Feint works there, keep 17.8 and treat the Feint question as resolved,
after a double check.

The double check (13 December):

| What | Result |
|---|---|
| Why the two previews differ | Feint's Armor TN box and Hit or Miss are unit 17.9's (Hit or miss). Preview 8 holds units 17.1-17.8 only, so a Feint attack ends at the total there (reproduced on the deployed preview 8: no TN box, no Hit or Miss, no page errors). Not a fault: the stage build is right. The check was wrong twice: it named Feint, which has a tick box (the picked look is for the chips, such as Called Shot), and it did not say where preview 8's roll stops |
| Preview 10 is the full build | The deployed file is the local build `6f47ff28` with only Phase 0.6's (Part F) installable-web-app block added (6,777 bytes, one insertion; every other byte identical) |
| Feint on preview 10, as played | The device file's Mirumoto, the Actions card. Katana: "20 rolled, −10 for 2 Raises (Feint)", "What did the GM say?" with the Armor TN box, Hit rolls 6k2 with the Feint line. Yumi: the range and arrow questions, the same result, Hit rolls 4k2, Willow Leaf 20 to 19. No page errors |
| All 140 of the phase's own checks on the deployed preview 10 | 140/140 (17.1 29, 17.2 6, 17.3 9, 17.4 7, 17.5 21, 17.6 18, 17.7 16, 17.8 14, 17.9 11, 17.10 9), including HM179-RAISES-LINE and HM179-FEINT-ADDED (Feint's bonus worked out) and RA178-PICKED-LOOKS-LIKE-STANCE |
| The 17a round | Feint with the Katana was checked then on preview 9 (checks 46, 47 and 52): Pass on both devices |

Outcome: 17.8 kept as built on the owner's word; every revised unit is now Accept. Noticed, not changed (trunk
wording, not this phase): an unskilled weapon's damage window is titled "(Kyujutsu 0)" while its attack says
"Unskilled". Wording only (the Skill rank never changes the damage dice, which still explode). Parked on the owner's
word as a tidy-up for later, in the ledger's part 4 ("Left from step 3"), for step 10 after Phase 15, the small-fixes
pack.

## Qualification (13 December 2026)

The owner's word, 13 December: "start qualification for 17a now". It followed Phase 16's procedure
(`qa/qualify/README.md` has the pins, the trials and the full results). The build qualified is `6f47ff28`
(18,143,514 bytes), chain 1. Every stage passed the first time, and no failure was allowed anywhere:

- **Removal:** all ten units removed newest first, every rebuild verified; all ten off byte-identical to Phase 16 as
  live (`3d01ae23`). **Registry test:** 11 tests OK. **Variants:** all 20 matched their pins, every baseline exact.
  **Dependencies:** every unit matches its pin (17.1 27 lines, 17.5 50, 17.8 3: the declared dependencies).
- **The 4x CPU screen:** 231/231 test files (Phase 16's 221 plus the ten units').
- **Two full passes:** each 8,278/8,278 checks in 258 test files with the units, then 8,065/8,065 in 246 with them
  removed (Phase 16 as live, restored exactly).

Going live was a fast-forward of `main` (`d8a579c1`, this branch's merge base) to this branch, on the owner's word
("Production", below).

## Production

**13 December 2026 · Release 17a live (Claude).** On the owner's word ("put 17a live now"), `main` was fast-forwarded
from `d8a579c1` to `38abbab2` at 22:00:48 UTC (34 commits, no new merge commit, no force). `38abbab2` adds only this
phase's live check (`qa/verify-live.py`) to the qualified records; the application is unchanged.

- **Files:** all seven deployed files match the qualified build (`qa/live-17a/files-only.json`; `qa/live-17a/verify-live-files.log`).
  The deploy was current at 22:03:14 UTC, about two and a half minutes after the push; the check's first four fetches
  still found the old page (four "waiting" lines).
  - Application `6f47ff28…ce9ce3c`; deployed page `bdf06f9d…10de9d`, 18,150,291 bytes (the application plus the
    installable web app's 6,777); service worker build `5b4f3445b699a724`.
- **Harnesses:** 234 application harnesses passed **7,804/7,804** on the downloaded production files: Phase 16's
  go-live set (224 harnesses, 7,664 checks; its lists read from the earlier folders, as Phase 16's script reads them)
  and the ten units' own harnesses (140 checks). The nine older harnesses Phase 17 changed were all already in the set,
  and all passed (4.5.15 53/53, 4.5.16 91/91, 16.8 16/16, B12.6 11/11, B18.1 11/11, A19.1 9/9, 11.1 33/33, Printed
  Weapon Text 15/15, Printed Weapon Columns 17/17). The keystroke checks passed (14.1 44/44, B19.1 16/16).
- **Browser/offline smoke:** **22/22**, no page errors.

**Evidence:** [qa/live-17a/live-verification.json](qa/live-17a/live-verification.json), [qa/live-17a/live-qa.log](qa/live-17a/live-qa.log),
[qa/live-17a/live-browser-smoke.json](qa/live-17a/live-browser-smoke.json); `qa/live-17a/verify-live.log`, `qa/live-17a/browser-smoke.log`
(moved from `qa/live/` and `qa/` on 16 December 2026, when release 17b's live check took those places).

**How they ran:** `qa/verify-live.py` (Phase 16's script with Phase 17 added) and the Older School Choices browser
smoke (`BUGFIX — Older School Choices/qa/live-browser-smoke.cjs`).

The ledger, the roadmap and `Versions/CLAUDE.md` took these records on 13 December 2026, on the owner's word
("Update records"), and they reached `main` with them.

## Release 17b (units 17.11 to 17.14), built 14 December 2026

Branch `claude/p17-release-17b-cf0a4e`, cut from `main` at `618a1899` (17a live, build `6f47ff28`). Built as 17a was:
each unit has its own fragment under Phase 0's `src/sheet/` (with its stylesheet), marker `PART H PHASE 17.1x`, switch,
body class, guarded seam block, harness with pinned `expected-checks.json`, `ROLLBACK.md`, remover and removal chain
registry entry. Its checks live in `qa/build/harness-core-17b.cjs` (17a's `harness-core.cjs` is kept as it was
qualified). Build **`7e069ceb94732ba3624f6d6026f7e204bfe157e3a787896a812f370df4de8bd5`**, 18,205,745 bytes.

### The units (release 17b)

| Unit | What the player sees | Own checks |
|---|---|---|
| [17.11](17.11%20—%20The%20Wounds%20Window/) The Wounds window | Take damage and Heal buttons in the Wounds section open the Wounds window ("N of 38 · Level"). Take damage: type the damage; Reduction comes off, a Void Point is offered (10 fewer, once a Round in a fight, greyed with the reason), the track shows where the hit leaves you, a hit past the end says it would kill you (with Great Destiny's button when you have it). Heal: type how much; a night's rest under it, "Heals 7 (2 × Stamina 3 + Insight Rank 1)". Wounds in the header and the Void card's Reduce damage by 10 open the same window over the page you are on | 18 |
| [17.12](17.12%20—%20The%20Wound%20Log/) The wound log | Under the buttons, newest first: "Round 2 · took 9 (12 − Reduction 3) → Hurt". Undo on the latest line only (gives back a Void Point it spent). "Adjust total" opens today's −, slider and +, logged as one line on Done. Back to no Wounds it keeps only the line that brought you there; at most 10 lines. The slider is no longer shown on screen (print keeps it) | 16 |
| [17.13](17.13%20—%20Rest/) Rest | A Rest button in the header with an 18 px campfire, drawn like Manage (phone: end of the stats' second row, beside Void; laptop: after the stats). The Rest window (campfire in its title) says what a night (8 hours) brings back before anything is spent: Wounds, Void Points, every used spell slot (Bonus too), and what is not reset; Cancel and Rest 8 hours; Undo rest straight afterwards. A Short (4 hours) tab, Void Points only, with Touch of the Spirit Realms (Yume-do). Greyed in a fight; a tap says why | 22 |
| [17.14](17.14%20—%20The%20Fight%20Kept/) The fight kept | Close the app or reload in a fight: opening the character brings back the Round, stance, Full Defense, the Void spent this Round, In a fight, the wound log and the called Raises, with "Your fight was kept" and a ✕ at the top of Combat | 15 |

Dependencies, declared in both units' `ROLLBACK.md`: 17.12 and 17.13 need 17.11 (hard); 17.13 needs 16.1's header
(hard); 17.11 wraps 16.2's `TS162.go` (soft) and offers 4.5.32's Great Destiny (soft); 17.13 reads 4.5.24's Yume-do
(soft); 17.14 keeps 17.12's log and 17.8's called Raises (both soft). 16.1's, 16.2's, 4.5.24's, 4.5.32's and 17.8's
`ROLLBACK.md` files name them.

### Where the build differs from the kickoff (to confirm at the device round)

1. **No Phase 7 (Part J) format step for the kept fight** (unit 17.14). The kickoff says "with a format step for old
   saves". The save gains one optional key, `fight1714`, written only while In a fight is ticked or the log has lines; a
   save from before 17b has no key and loads exactly as today, so a format step would have nothing to change (16.9's
   picture key set the same precedent). Phase 7's chain is unchanged.
2. **The kept called Raises come back but are not shown** (17.14): the attack's result window is not kept, so after
   reopening nothing on screen reads them; they are there for the duel (FT-53).
3. **Back to no Wounds, the log keeps the line that brought you there** (17.12), with its Undo, so a heal to zero can
   still be taken back; the next Wound starts a new log. The kickoff says it "clears itself".
4. **Adjust total is one line on Done** (or before the next Take damage or Heal), "total set to 11 (was 9)", not one
   line per tap of − or +.
5. **A hit past the track's end says it would kill you** and the Wounds stop at the track's last box (38 for Earth 2).
6. **Rest gives back the shared Bonus slots too** (Core p.163: slots are a day's casting) and **counts Quick Healer**
   (Stamina two higher for recovering Wounds, Core p.152), in the Heal tab's line and the Rest window alike.
7. **A rest is also a line in the wound log** ("a night’s rest: healed 7"), whose Undo puts back the Void Points and
   spell slots as well as the Wounds. The Rest window's own Undo rest does the same straight afterwards.
8. **The Short (4 hours) tab shows only with Touch of the Spirit Realms (Yume-do)**; without it the Rest window has
   the night alone.
9. **Opening a save that kept a log but no fight** brings back the log only, with no note.
10. **Wounds in the header opens the window where you are** (no turn to Combat); the other stats still turn the page.
11. **The Rest button is the same ghost button round 2's card copied from Manage** (its class, not its ID), so on a
    phone its lettering is the sheet's own button size rather than Manage's smaller phone size.
12. **While In a fight is ticked, the save changes as the fight goes on** (17.14): an initiative roll, a stance or a Void
    Point spent is part of the Round it keeps. Out of a fight nothing new is saved. (4.5.35's "nothing saved" check
    now sets 17.14's key aside, declared above.)

### Removal (release 17b)

`qa/build/chain.py` (14 December 2026, build `7e069ceb`): the four units come off newest first, then 17a's ten, each
with its own `qa/remove-phase.py`; the last rebuild is **byte-identical to Phase 16 as live** (`3d01ae23`). Taking the
four 17b units off gives **`6f47ff28`, 18,143,514 bytes: exactly 17a as live**.

| Stage | Units in, up to | SHA-256 | Bytes |
|---|---|---|---|
| 10 | 17.10 (17a as live) | `6f47ff282c62` | 18,143,514 |
| 11 | 17.11 | `61bf1d6d` | 18,166,793 |
| 12 | 17.12 | `15853ce5` | 18,176,824 |
| 13 | 17.13 | `d4b74b75` | 18,195,540 |
| 14 | 17.14 (the build) | `7e069ceb94732ba3` | 18,205,745 |

Stages 0 to 10 are unchanged from 17a's table above. `qa/build/stages.json` holds every stage.

`qa/build/dependencies.py` (with `errors='replace'` added: the checker's Windows output is not UTF-8):

- 17.11 exits 1, with 19 lines, all inside 17.12's (12) and 17.13's (7) blocks: the declared hard dependents.
- 17.12 exits 1, with 2 lines inside 17.14's block: the declared soft dependency (the log kept with the fight).
- 17.8 exits 1, with 5 lines: 3 inside 17.9's block (as in 17a) and 2 inside 17.14's (the called Raises kept): declared.
- 17.13 and 17.14 exit 0. 17.1's and 17.5's reports are as in 17a.

### Checks in other phases' harnesses (release 17b, declared)

Each asks the seam whether the 17b unit is installed; without it the check runs exactly as before. None is relaxed.
Each is listed in the unit's `ROLLBACK.md` and in the older phase's own.

| Harness | Checks | With the unit installed |
|---|---|---|
| Release 15a A19, `void-spend-undo-harness.js` (17.11) | `VU-TOUCH-SAVE-KEEPS-UNDO-PHONE`, `VU-DAMAGE-UNDO-DESKTOP` | the old damage row opened through the seam (`WD1711.showOldRow()`); "Reduce damage by 10" now opens the Wounds window |
| Release 15a A19.1, `damage-row-harness.js` (17.11) | every check (`openRow()`) | the same |
| Phase 16's `qa/build/harness-core.cjs`, 16.2 (17.11) | `TS162-PHONE-WOUNDS`, `TS162-LAPTOP-WOUNDS` | Wounds opens the Wounds window over the page you are on, not a turn to Combat |
| Phase 1.6, `wound-bar-harness.js` (17.12) | its + step | Adjust total opened first (`WL1712.adjust(true)`) |
| Release 15a A02, `floating-strip-harness.js` (17.12) | `COMBAT-WOUND-PLUS-REACHABLE` | the same |
| Feature 4.5.35 (Part I), `initiative-score-harness.js` (17.14) | `IS-NOTHING-SAVED` | the save unchanged by an initiative roll apart from 17.14's own key (`fight1714`), set aside: the harness rolls in a fight, which 17.14 keeps |

Each of the six files: all checks pass on the 17b build and on 17a as live (`6f47ff28`), with the suite's preloads
(16.2 16/16, A19 25/25, A19.1 9/9, Phase 1.6 23/23, A02 23/23, 4.5.35 20/20).

### QA (release 17b)

- Each unit's own harness: all pass and are pinned: 17.11 18, 17.12 16, 17.13 22, 17.14 15 (71). While writing them
  a flaw was found in the shared helper (its `check()` takes a yes/no, so a value passed as "got" always counted as a
  pass): the 40 value checks now use `is()`, an exact comparison, and were pinned only after that.
- Removal chain and dependency check: above.
- **Every older check, run 1 (kept as it was), 14 December 00:25-01:45Z, Phase 17's nested `current-suite-runner.js`:
  5,806 / 5,838, not 8,278.** Two things happened. (1) About a hundred older runners start one another in a chain;
  near the bottom Windows refused to start more ("AssignProcessToJobObject: (50) The request is not supported"), so
  the Kitsune bugfix chain and 11.2.4's wizard harness printed nothing and about 2,440 checks never ran. 17a ran the
  flat runner, which avoids this; that is the run that counts (below). (2) Of the 32 failures: 22 were in five of the six
  files above (16.2 2, A19 9, A19.1 9, A02 1, 4.5.35 1: 17b working as designed; Phase 1.6's never ran); 9 came from running without the flat runner's test switches (Phase 12.5 2, the
  Dependant Inline Typing fix 6, the App Bar 1): each of those files passes in full on both builds when run with them
  (212/212, 73/73, 25/25); and 1 was 17.9's `HM179-FEINT-ADDED` (next point).
- **17.9's Feint check floored at 0, on the owner's word (14 December 2026: "fix 17a's Feint check so it stops at
  0").** When the attack itself rolls very low (8, then −10 for two Raises = −2) the check expected a Feint bonus of
  −1; the sheet correctly adds +0 (you cannot beat the TN by less than nothing). 17b does not touch 17.9's code. The
  expected value in `qa/build/harness-core.cjs` is now `Math.max(0, …)` of the same expression; nothing else in the
  check changed (id and count unchanged; declared in 17.9's `ROLLBACK.md`). Shown: 11/11 on the 17b build and on 17a
  as live, both with ordinary dice and with every die forced to 1 (a scratch preload fixing `Math.random`: the attack
  totals −7); under the same forced dice the old check fails (`HM179-FEINT-ADDED`, expected −3, the sheet's +0).
- **Every older check, run 2, flat runner (`qa/qualify/flat-suite-runner.js`, candidate mode), 01:45-02:36Z, on
  `7e069ceb`: 8,278 / 8,278**, 258 files, no failures (fingerprint `d39f088dd0bd`). The 17b units' own 71 are not in
  that total; as in 17a, they join the flat suite at qualification.
- The runs' records are in `qa/build/older-runs-17b/`: run 1's log (`nested-run-1.log`), run 2's log and per-file
  results (`flat-run-2.log`, `flat-run-2-cache/`, moved out of `qa/qualify/final/` so qualification cannot reuse them),
  the nine files on both builds (`nine-files-both-builds.log`: before 4.5.35's change it shows that file's one
  failure on 17b only) and the stage check (`stages-check.log`).
- Each unit's harness on its own stage (`qa/build/stages-check.py`, 14 December 2026, all fourteen units): stage 14
  15/15, 13 22/22, 12 16/16, 11 18/18, then 17a's ten as before (9, 11, 14, 16, 18, 21, 7, 9, 6, 29 checks, all
  passed): STAGES PASSED.

### Measurements (release 17b, 14 December 2026, build `7e069ceb`)

From `qa/build/measure-17b.cjs`, on the Mirumoto Kenji in a fight with three log lines and the kept-fight note:

| What | Phone 390 × 844 | Every laptop width: 821, 844, 926, 1,024, 1,100, 1,180, 1,280, 1,440 |
|---|---|---|
| Rest button | 79 × 36 px (round 2's card: 79 × 36), inside the header (299-378 of 12-378) | 79 × 36, inside the header band |
| Take damage / Heal buttons | 44 px high, 344 px wide | 44 px high, 735 to 1,134 px wide |
| Wound log, "Your fight was kept" | inside their card; no line wider than it | the same |
| Wounds window (30 damage typed) | 350 px wide, 20-370; 617 px high from 114 | 420 px wide, 617 high, centred |
| Rest window | inside the screen, no row wider than it | the same |
| Sideways scroll, page errors | none | none |

### The device round (release 17b)

Started 14 December 2026 on the owner's word ("start the 17b device round and have it fix 17a's Feint check so it
stops at 0"; the Feint fix is in "QA (release 17b)" above). The checklist is a Claude Doc in the standard style:
**Phase 17 Combat Tab Release 17b Device Round Checklist**, https://claude.ai/artifact/4Ct8AQ54X2AgPv8FEzUiRT, 32
checks (2 optional). `DEVICE-CHECKS-17B.md` only mirrors it; `DEVICE-CHECKS.md` and `DEVICE-CHECKS-REVISION-1.md` stay
17a's record. The "built differently" points above are notes under each unit's Decision. The checks' wording was
taken from the screen (the 17b build, phone), not from the kickoff.

- **Previews.** One branch per unit, each holding 17a and every 17b unit up to its own (`qa/build/previews.py --r17b`,
  which checks each build against its stage): `claude/p17-11` (`cfee7c26`, build `61bf1d6d`), `claude/p17-12`
  (`8115b1c9`, `15853ce5`), `claude/p17-13` (`e56b58e6`, `d4b74b75`), `claude/p17-14` (`1b582f15`, `7e069ceb`), served
  at `https://claude-p17-<n>.l5r-character-sheet-creator.pages.dev/`. 17.11 is compared with the live app (17a).
  Checked 14 December 2026 once deployed (03:21Z): each address serves its stage build plus the deploy's own 6,777
  bytes (17.11 18,173,570, 17.12 18,183,601, 17.13 18,202,317, 17.14 18,212,522) and holds the markers of units
  17.11 to 17.n and none after.
  Each check on an earlier preview says where its flow stops: preview 11 has no wound log and no Rest; preview 12 no
  Rest (so no "Rest ›" on the night's rest line); preview 13 does not keep the fight.
- **Test characters** (`qa/device/`): 17a's **P17 Mirumoto Kenji.json** and **P17 Kuni Shugenja (dense).json**, and a
  new **P17 Mirumoto Kenji (Yume-do).json**, the Mirumoto with Touch of the Spirit Realms (Yume-do), the one thing
  that offers 17.13's Short tab.
- **Checked before sending** (the 17b build, phone): all three files import with no errors. On the Mirumoto, a 20
  damage roll reads "− Reduction 3 = 17 Wounds", with the Void Point "− Void 10 = 7 Wounds"; 60 says "This hit takes
  you past 38 Wounds: it would kill you"; the log reads "Round 1 · took 2 (15 − Reduction 3 − Void 10) → Hurt" in a
  fight; a second Void Point that Round is refused in the window; Adjust total writes "total set to 19 (was 17)"; Rest
  in a fight says "Rest waits until the fight ends: untick In a fight first."; out of one it lists "Heals 7 (2 ×
  Stamina 3 + Insight Rank 1): 19 → 12, Hurt → Nicked" and "Void Points 1 → 2 of 2", and after it "Rested: healed 7
  Wounds · Void Points 2 of 2." The Yume-do file's Rest window has the tabs "A night · 8 hours" and "Short · 4 hours";
  the Kuni's lists "Spell slots All full".

### Device round results (release 17b, 14 December 2026)

The owner filled in the Doc (revision 534; `DEVICE-CHECKS-17B.md` mirrors it). **31 of the 32 checks passed on both
the iPhone and the laptop; check 32 failed on both.** Decisions: **Accept** 17.11; **Revise** 17.12, 17.13 and 17.14.
The comments, and what was found looking into each:

| Row | Unit | The owner's comment, in short | Found |
|---|---|---|---|
| 25 | 17.13 | The Rest window's spell slot line ("Air 0 → 2 · the rest are full", the owner's screenshot) is confusing: it reads as the spells going up by 2 | The numbers are slots left, before and after (`213-feat-rest.js`, the Spell slots line), but nothing says so; the Void Points line beside it says "1 → 2 of 2". "The rest are full" also reads oddly in a window called Rest |
| 32 | 17.14 | Opening the Shugenja after Kenji's fight showed Round 3; characters opened must not pull across another's fight data, rounds included | **Not new in 17.14:** on 17a as live (`6f47ff28`), opening another character keeps In a fight, the Round, the stance and the Round's Void record on screen (measured: Kenji in a fight at Round 3, then the dense character opened from the Characters list, shows In a fight, Round 3, Defense). **17.14 makes it stick:** the other character's next save then holds Kenji's fight, and opening it again shows "Your fight was kept: Round 3, Defense stance and the Void you spent this Round", a fight it never had. The trunk's combat state is page state; 17.14's load step puts back a kept fight but clears nothing when the opened character has none. Wounds and the wound log do not carry over (the log clears on every load) |

**Outside the checks**, the owner also asked (14 December 2026, through the Step 3 session): "move the wound log. I
think having it on the main combat tab of the sheet is adding too much noise and information. The information is useful
to have but maybe have it as an extra menu inside the wounds window" (17.12's Revise).

### Revision board (release 17b), round 1 (14 December 2026)

Made on the owner's word (relayed by the Step 3 session). **Phase 17 Release 17b Revisions Board**,
https://claude.ai/artifact/2zPeaFqzqeyGX9sJUT1DeC (artifact `101c7da2-a567-47af-8839-838d17f8f8dd`, declared `db`
as 17a's board; answers save to its `answers` collection). One change per card, Now beside After; "Now" is the 17b
build (`7e069ceb`) and "After" is drawn in the test browser only. Nothing is built until the owner answers.

| Card | Unit | The change (recommended first) | Options weighed, kept for the record |
|---|---|---|---|
| 1 | 17.12 | The wound log moves into the Wounds window as a third tab, **Log** (Take damage · Heal · Log): lines newest first, Undo on the latest, the 10 latest kept. The Combat page keeps the track and Take damage and Heal (measured on Kenji with two lines: the Wounds section 419 → 299 px high, 249 with card 2). The three tabs fit one row at 390 px (124 / 83 / 83 px, 40 px high) | A **Log button** on Combat beside Take damage and Heal (one tap to the log; a third button brings some of the noise back). The log **under Take damage and Heal** in the window, no tab (the latest line seen straight after a hit; the window grows by up to 10 lines and scrolls on a phone). **Keep it on Combat** |
| 2 | 17.12 | **Adjust total** moves to the foot of the Log tab ("Correct the total": the sheet's own −, slider, number box and +; Done logs one line) | **Keep it on Combat** (one tap to correct, no other change; a lone link stays under the buttons). If card 1 puts the log elsewhere, Adjust total goes with it |
| 3 | 17.13 | The Rest window's spell slot line says what it counts: "Air 0 of 2 left → 2 of 2 · the others are already full" ("the rest" read two ways in a window called Rest); still one line at 390 px | "**Air: 2 slots back**" (shorter; no longer shows how many were left). Keep as now |
| 4 | 17.13 | The Void Points line matches card 3 (one way of saying it for one job): "2 of 3 left → 3 of 3" for "2 → 3 of 3" | Keep as now (follows card 3) |
| 5 | 17.14 | **Each character keeps its own fight:** opening one (from Characters, by Import, or New) puts its own kept fight on screen, or none (out of a fight, Round 1, Attack, nothing spent this Round); built into 17.14's loading step | **Its own small bugfix** (holds even without 17.14; one more piece to keep in step). **Ask first** ("Kenji is in a fight: keep it and open …?"; an extra question every time, the fix still needed behind it) |

**Answers, 14 December 2026** (read from the board's `answers` collection at 10:53Z; no notes, no general note):
cards 1 to 4 answered as recommended. Card 1 **A Log tab in the Wounds window**: the wound log leaves the Combat page
for a third tab, Take damage · Heal · Log. Card 2 **Move it into the Log tab**: Adjust total sits at the foot of the
Log tab, so the Combat page's Wounds section is the track, Take damage and Heal. Card 3 **Approve**: "Air 0 of 2 left
→ 2 of 2 · the others are already full". Card 4 **Approve**: "2 of 3 left → 3 of 3" on the Void Points line. **Card
5 (each character keeps its own fight) had no saved answer**, so it was asked again: the owner answered **"Fix it in
17.14"** (14 December 2026, through the Step 3 session). Opening any character (from Characters, by Import, or New)
shows only that character's own kept fight, or none, and the fix lives in 17.14's loading step. Not chosen, kept for
the record: **its own small bugfix** (holds even without 17.14, but one more piece to keep in step), and **ask before
switching** (an extra question every time, with the fix still needed behind it). The options not chosen on cards 1 to
4 stay in the table above with their pros and cons. Building the revisions waits for the owner's word, after the
weekly reset (16 December 2026, 01:00 UTC).

**What the wound-log move touches** (cards 1 and 2), checked before the board was made:

- **17.11** gains a small hook so a later unit can add a tab to the Wounds window (today `WD1711.open` draws its two
  tabs from a fixed list); 17.11 alone keeps its two tabs. 17.12's dependency on 17.11, already declared, grows by it.
- **17.12** moves its log box (`#wl1712Log`, today placed after `#wd1711Buttons` on the Combat page) into the Log tab;
  its own checks that read the log on the Combat page are re-pinned. Its entries, Undo (`WD1711.revert`), the 10-line
  cap and the clearing on every load (`wl1712Fresh`) are unchanged.
- **17.13** writes its rest lines (with their Undo) to the same log, now seen in the Log tab; its "Rest ›" link on
  the Heal tab is unchanged.
- **17.14** brings the log back through `WL1712.load` as now; its check FK1714-LOG-BACK reads the log in the window
  instead. The note "Your fight was kept … and the wound log" stays.
- **The six older checks made conditional for 17b:** A19, A19.1 (`WD1711.showOldRow`), 16.2 (the header's Wounds
  opens the window) and 4.5.35 (the kept-fight key) are not touched by the move. Phase 1.6's wound bar and A02's
  floating controls press the sheet's own + on the Combat page after `WL1712.adjust(true)`: with card 2 as
  recommended that + is in the Log tab, so those two change again (declared in both ROLLBACKs, passing with and
  without 17.12); with card 2 kept, they are untouched.

**Card 5's finding**, measured in the test browser (`qa/build/probe-fight-carryover.cjs`, run on 7e069ceb and on 17a as live):
on 17a as live and on 17b, Kenji in a fight (Round 3, Defense, a Void Point spent), then the dense character opened
from the Characters list, shows In a fight, Round 3, Defense and Kenji's Round record; on 17b a save of that character
then holds Kenji's fight (`fight1714` active, Round 3), and opening it again shows "Your fight was kept: Round 3,
Defense stance and the Void you spent this Round." Wounds and the wound log do not carry over.

Files: `qa/mockup/cards-17b-r1.cjs` (pictures and measurements, kept in `cards-17b-r1.json`),
`qa/mockup/build_board_17b_r1.py` (asserts every claim on the cards against those measurements before drawing; copied
from 17a's), `mockups/17b-revisions-board.html` (and `-page.html`, the published form). Light checks
(`check-board.cjs`, `board-checks-17b-r1.json`): phone and laptop, light and dark, no errors, no sideways scroll, 13
pictures, 5 answer sets.

### Found, not fixed (for the owner)

- **Importing a file into a character that is already saved, then opening it from the Characters list, crashed the
  test browser's page.** The same happens on 17a as live (`6f47ff28`), so it predates 17b; 17.14's checks avoid it.
  It may be the test browser only or a real fault; it wants its own look.

### Revisions, round 1, built (release 17b)

14 December 2026. Branch `codex/p17-17b-rev1` starts from `1d67e21a`. Application commit `1f0d9239` implements the
five choices recorded above. The verified build is **`bc6fff009a98606b7344d031ab0482c1d742de28fca744156c556c58d168ebdf`**,
18,211,009 bytes. The original device round, comparisons and options remain above.

| Cards | Unit | What changed |
|---|---|---|
| 1 | 17.11 and 17.12 | The Wounds window accepts another tab. 17.12 adds Log after Take damage and Heal. The Combat page keeps the track and its two buttons. Log shows the latest ten entries, newest first. Only the latest has Undo. |
| 2 | 17.12 | Correct the total sits below the log. Adjust total moves the existing controls into the window. Done, switching tabs or closing the window records one changed total. The original controls return to the sheet for print. |
| 3 and 4 | 17.13 | The preview and Rested summary give both counts, for example “Air 0 of 2 left → 2 of 2 · the others are already full” and “Void Points 2 of 3 left → 3 of 3”. Bonus uses its own count. The other-slots message is omitted when every pool changes. |
| 5 | 17.14 | Characters, Import and New restore a valid active fight or start out of combat at Round 1 in Attack. They clear the Round ledger, Full Defense, pending Void effects, the initiative flag and called Raises. A log alone returns without a fight or note. |

**Implementation choices.** Undo is disabled while editing a correction. After Done or Undo the window recalculates
both previews with the new Wounds and Void while keeping any amounts already typed. Removing 17.12 leaves the
two original tabs. A malformed active record with a missing or invalid Round or stance cannot borrow the previous
character’s state. A fight already saved to the wrong character on an old preview cannot be told apart from a genuine
fight. Use the supplied clean files in the new previews.

**Checks and review.** 93/93 checks on the candidate, up from 71. Every original ID remains pinned. New IDs were
specified before testing. 17.11 has 19, 17.12 has 23, 17.13 has 24 and 17.14 has 27. The log checks, including
`FK1714-LOG-BACK` and Rest Undo, read the Log tab. The Rest checks require the new counts and exact examples.
The first test run revealed two uppercase labels and two attempts to open Combat in Manage mode after Import.
Those checks now compare the displayed capitals and explicitly return to Play. The timeouts are unchanged.

The read-only code review found that moving the number field changed JSON key order. The pinned
`WL1712-NO-EMPTY-SAVE` check reproduced two unnecessary autosaves without editing the total. Keeping that field
in its original save position during adjustment reduced the count to zero. The test compares the complete save and
the number of writes, both with Adjust total open and after closing.

Only two older harnesses changed. Phase 1.6 and A02 open Log, tap Adjust total and close the window after checking
the original controls. Each passed 23/23 on 17a and on the revision before the save-order change, then again on
the final candidate in the complete suite. The change is declared in both older ROLLBACKs and 17.12’s. A19, A19.1,
16.2 and 4.5.35 are unchanged from `1d67e21a`.

**Removal and stages.** Recombination matched the manifest. The removal chain verified each rebuild. All fourteen
harnesses also passed on their own stage. Stages 0 to 10 are unchanged. The complete hashes are in
[stages.json](qa/build/stages.json).

| Last unit | SHA-256 prefix | Bytes |
|---|---|---|
| Phase 16 | `3d01ae23de51` | 18,015,070 |
| 17.10, exactly 17a as live | `6f47ff282c62` | 18,143,514 |
| 17.11 | `4e84ce1ffbdf` | 18,168,233 |
| 17.12 | `8337b54cc955` | 18,181,012 |
| 17.13 | `410dd0421f1f` | 18,200,011 |
| 17.14 | `bc6fff009a98` | 18,211,009 |

The dependency report has 26 references to 17.11, all from 17.12 (16) and 17.13 (10). Both references to 17.12
come from 17.14. The five references to 17.8 remain in 17.9 (three) and 17.14 (two). There are no outside references
to 17.13 or 17.14. The reports for 17.1 and 17.5 match the earlier declared dependencies.

**Earlier checks.** The first candidate run of qa/qualify/flat-suite-runner.js (16:18 to 17:10 UTC) reported
8,018 of 8,205 with 258 files attempted. Windows resolved python to the Store shortcut in three subprocesses.
The Library stopped before its 187 checks. Service worker and update notice could not build their fixtures, so their
73 checks were absent. The run and three errors remain in the evidence. For the test processes only, the installed
Python 3.14 directory was put first on PATH and L5R_PYTHON was set to its full executable path. All three files
passed on their own. No source, expectation or timeout changed. The fresh full run finished at
18:10 UTC. All 8,278/8,278 passed. The 258 files match the first 17b flat run in order and name,
all executed fresh, fingerprint `abf300b1579f`. The 93 revision checks are counted separately. Full release
qualification and going live await the owner’s decisions.

**Measurements.** Both light and dark browser preferences passed at 390 × 844 and at widths 821, 844, 926, 1,024,
1,100, 1,180, 1,280 and 1,440. No sideways scroll, clipped rows, dialogs or page errors. On the phone the three
tabs measured 124, 83 and 83 px in one row, 40 px high. The Log window with three entries and Adjust total open
measured 350 × 434 px. Each of the Kuni’s example lines fitted on one line. The test used Chromium emulation.
The owner’s results on iPhone Safari and laptop Edge follow below.

**Evidence.** [Revision results](qa/build/17b-revision-1/) include the original character switch, the failing
autosave check, the final check logs, measurements and per-file suite results. Import JSON in Characters was also
tested with the three supplied files and repeated switches. The earlier crash reported above concerns a separate
import sequence and remains outside these revisions.

### Device re-check of the revisions (release 17b)

The [24-row checklist](DEVICE-CHECKS-17B-REVISION-1.md) compares each revised stage with its original 17b preview.
17.12 stops before Rest. 17.13 stops before keeping a fight on reload. 17.14 includes the whole group.

**Device results, 14 December 2026.** The owner returned the completed interactive checklist in this chat.
All 47 applicable device checks passed, including both optional Rest checks on both devices. The owner
marked the laptop cell for the iPhone-only row 3 "Not run" as requested. There were no comments.

| Unit | iPhone Safari | Laptop Edge | Decision |
|---|---|---|---|
| 17.12 The wound log | 9/9 | 8/8 applicable | Accept |
| 17.13 Rest | 7/7 | 7/7 | Accept |
| 17.14 The fight kept | 8/8 | 8/8 | Accept |

The original round’s failed check 32 is resolved on both devices. In rows 17–24, the Shugenja opened
out of combat at Round 1 and stayed that way. Kenji retained his own Round 3, Defense stance, 7 Wounds,
Void spend and log. The owner also confirmed reload, Import JSON and Create New Character.
The separate crash involving the older import sequence remains an open observation.

The owner already accepted 17.11 in the first round. All four units now have device acceptance.
The next decision is whether to begin qualification. Deploying to production is a separate decision.

Only the three new preview branches were pushed, with the owner’s approval. The remote `main` stayed at
`618a1899`. Each served page matched the verified stage plus the 6,777-byte deployment header, with exactly
the markers through its own unit. Each service worker matched its expected build. See the
[deployment checks](qa/build/17b-revision-1/published.json).

| Preview | Git commit | Served bytes | Service worker | Verified UTC |
|---|---|---|---|---|
| [17.12](https://claude-p17br-12.l5r-character-sheet-creator.pages.dev/) | `9d4c05d1` | 18,187,789 | `0c73037461d665c5` | 18:14 |
| [17.13](https://claude-p17br-13.l5r-character-sheet-creator.pages.dev/) | `44b6cad6` | 18,206,788 | `81836c45fbf9522a` | 18:16 |
| [17.14](https://claude-p17br-14.l5r-character-sheet-creator.pages.dev/) | `54b2c613` | 18,217,786 | `d5b733aebfeda45a` | 18:18 |

The accompanying offline form in the handover includes the three fixture downloads, both device columns,
decisions, comments and a Markdown results download. A fresh test browser verified local drafts, reload,
all three files and export at 390 and 1,440 px. The form does not sync between devices.

**Codex usage.** Account-wide readings on 14 December 2026, separate from Claude usage. GPT-6 Codex, effort setting
unavailable. At 15:51 UTC the five-hour meter showed 1% used and the weekly meter 79%. Before the older run at
16:18 UTC they showed 56% and 87%. At 17:10 UTC, before testing with the corrected Python path, they showed 61% and 88%. At 18:18 UTC after preview verification they showed 69% and 89%. At 19:15 UTC when recording the owner’s results, the readings were 90% and 92%. Other sessions can contribute to these readings.

### Qualification of release 17b, chain 1

On 14 December the owner asked to start qualification. The accepted build `bc6fff00` was frozen.
From 23:39 UTC on 14 December to 01:59 UTC on 15 December, the rollback, registry, eight negative cases
and dependency comparison all passed. At fourfold CPU slowdown, 234 of 235 files passed. The four new
units passed all 93 checks. The older Unlucky test found the new History entry at index 1 when it expected
History to be empty beforehand. Neither full pass started.

A separate diagnostic reproduced that exact result on both the live 17a build and the 17b candidate
when autosave read the sheet during rank selection. The reroll spent one use and changed no unrelated
field. See the [failed run and comparison](qa/qualify-17b/README.md). No live change was made.

**Codex usage during qualification.** GPT-6 Codex, effort setting unavailable. The five-hour and weekly
meters showed 93% and 93% at 19:16 UTC on 14 December, 99% and 94% during preparation at 19:20,
1% and 94% when the formal run began at 23:39 after resuming, and 8% and 95% at 02:02 on 15 December
during the investigation. At 02:04 UTC the meters showed 11% and 96%. These are account-wide readings.

### The Unlucky check's correction (16 December 2026)

Claude reviewed Codex's diagnosis and agreed. The owner approved correcting the older Unlucky check so that it no
longer assumes when History takes its first look. It still compares the whole character, and it now also requires
the earlier History lines unchanged and exactly one new line, "Unlucky uses left" going to 3. The candidate and
17a are unchanged. See [the correction and its evidence](qa/qualify-17b/correction-chain2/README.md). A fresh
chain 2 follows on the same frozen build.

### Qualification of release 17b, chain 2

From 04:15 to 09:05 UTC on 16 December, chain 2 ran on the same frozen build `bc6fff00`, with the corrected Unlucky
check. Every stage passed the first time, and no failure was allowed anywhere:

- **Removal:** all fourteen units removed newest first; 17b off restored 17a (`6f47ff28`) exactly, all fourteen off
  restored Phase 16 as live (`3d01ae23`) exactly. **Registry test:** 11 tests OK. **Missing-feature checks:** all
  eight matched their pins. **Dependencies:** all fourteen units match their pins.
- **The 4x CPU screen:** 235/235 test files, 7,719/7,719 checks. Unlucky passed 32/32.
- **Two full passes:** each 8,371/8,371 checks in 262 test files with the units, then 8,205/8,205 in 256 with them
  removed (17a restored exactly).

The results are in [the qualification notes](qa/qualify-17b/README.md). Going live is a fast-forward of `main`
(`618a1899`, an ancestor of this branch) to this branch, on the owner's word only.

### Production (release 17b)

**16 December 2026 · Release 17b live (Claude).** On the owner's word ("Put 17b live"), `main` was fast-forwarded
from `618a1899` to `98176f0c` at 15:58:51 UTC (22 commits, no new merge commit, no force). `98176f0c` adds only the
live check's four 17b units (`qa/verify-live.py`) to the qualified records; the application is unchanged.

- **Files:** all seven deployed files match the qualified build (`qa/live/files-only.json`; `qa/verify-live-files.log`).
  The deploy was current by 16:01:31 UTC, about two and a half minutes after the push; the check's first four fetches
  still found 17a's page (four "waiting" lines).
  - Application `bc6fff00…168ebdf`; deployed page `aad8e06e…e31f0d`, 18,217,786 bytes (the application plus the
    installable web app's 6,777); service worker build `d5b733aebfeda45a`.
- **Harnesses:** 238 application harnesses passed **7,897/7,897** on the downloaded production files: 17a's go-live set
  (234 harnesses, 7,804 checks) and the four 17b units' own harnesses (17.11 19/19, 17.12 23/23, 17.13 24/24,
  17.14 27/27). The six older harnesses 17b changed were all already in the set, and all passed (A19 25/25, A19.1 9/9,
  16.2 16/16, Phase 1.6 23/23, A02 23/23, 4.5.35 20/20), as did the corrected Unlucky check (32/32) and 17.9 with its
  Feint check floored at 0 (11/11). The keystroke checks passed (14 Search 62/62, B19.1 16/16).
- **Browser/offline smoke:** **22/22**, no page errors.

**Evidence:** [qa/live/live-verification.json](qa/live/live-verification.json), [qa/live/live-qa.log](qa/live/live-qa.log),
[qa/live/live-browser-smoke.json](qa/live/live-browser-smoke.json); `qa/verify-live.log`, `qa/browser-smoke.log`.
17a's are in `qa/live-17a/`.

**How they ran:** `qa/verify-live.py` (17a's script with the four 17b units added) and the Older School Choices
browser smoke (`BUGFIX — Older School Choices/qa/live-browser-smoke.cjs`).

The ledger, the roadmap and `Versions/CLAUDE.md` took these records on 16 December 2026, on the owner's word
("Please update the records"), with the ledger reorganised at the same time, and they reached `main` with them.
