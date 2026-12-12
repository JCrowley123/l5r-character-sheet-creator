# Phase 17 (Part H) — the Combat tab: actions and wounds

Step 3 after Phase 15 (the agreed work order of 9 December 2026). One Actions card on the Combat page lists what you
can do this turn, by kind of action; the Equipment page shows what you own and what you hold; a weapon attack's roll
window takes your Raises, and its result asks what the GM said. Built on branch `claude/step3-combat-tab-adb9ff`, cut
from `main` after Phase 16 went live.

- **Release 17a (units 17.1 to 17.10): built and checked, 12 December 2026; device round started the same day** (owner:
  "start the device round for 17a"). Nothing is on `main`. Qualification and going live each wait for the owner's word.
- **Release 17b (units 17.11 to 17.14: the Wounds window, the wound log, Rest, the fight kept): not started.**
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
| [17.1](17.1%20—%20The%20Actions%20Card/) The Actions card | Second on Combat, under Armor & TN: In a fight, the round, Next Round and Reset on its top line; "This turn: 1 Complex action, or 2 Simple, and any Free actions" with one i; Complex (each weapon's Attack and Damage, Use a Skill), Simple (Draw or put away a weapon, Guard someone), Free (the Void card's spends, moved; Draw a small weapon, or drop something). The Void card is no longer drawn | 24 |
| [17.2](17.2%20—%20Spells%20in%20the%20List/) Spells in the list | Each spell a Complex action with Cast (today's casting); more than five spells: the Memorised ones, then "All spells ›" | 6 |
| [17.3](17.3%20—%20Kata%20and%20Kiho%20in%20the%20List/) Kata and Kiho | A Kata in Simple with Activate (your active Kata, one at a time, cleared when the fight ends); a Kiho in Free with Use (a Void Point, or a Meditation roll) | 7 |
| [17.4](17.4%20—%20Move/) Move | Simple: up to Water × 10 ft; Free: Water × 5 ft, at most Water × 20 ft a Round; Lame, Blind and Small applied and named | 7 |
| [17.5](17.5%20—%20Owned%20and%20Equipped/) Owned and equipped | Equipment opens with Equipped and Weapons you own (Equip/Unequip, + Add Weapon); the Weapons table moves there, closed; only equipped weapons reach Combat | 15 |
| [17.6](17.6%20—%20Hand%20Slots/) Hand slots | Main hand and Off hand lines with Change; a bow or two-handed weapon takes both hands; Equip fills a free hand or asks which to replace; the Hand box is hidden | 13 |
| [17.7](17.7%20—%20Armour%20With%20a%20Type/) Armour with a type | Armour you own (Light, Heavy, Other), Wear or Take off, edited in a window; a Worn line in Equipped; Light: Athletics and Stealth TN +5; Heavy: Agility and Reflexes Skill rolls TN +5, shown as −5 to the total | 12 |
| [17.8](17.8%20—%20Raises%20Before%20the%20Roll/) Raises before the roll | A Raises section in a weapon attack's roll window: Knockdown, Feint, Called Shot, Increased Damage, Disarm, Extra Attack, each with its cost, capped by your Void Ring; too dear ones greyed with the reason | 13 |
| [17.9](17.9%20—%20Hit%20or%20Miss/) Hit or miss | Under the total, "N rolled, −X for k Raises (names)"; "What did the GM say?" Hit rolls the damage at once (Increased Damage's dice in it, Feint's bonus added, Disarm 2k1) and lists what comes next; Miss closes | 11 |
| [17.10](17.10%20—%20Ranged%20in%20the%20List/) Ranged in the list | A bow's row: "Bow · Willow Leaf · 20 left · range asked when you attack"; greyed in Full Attack with the reason | 7 |

**Declared dependencies.** 17.2, 17.3, 17.4 and 17.10 need 17.1 (each installs nothing without it). 17.6 and 17.7 need
17.5. 17.5 uses 17.1 softly (the Combat filter and the Hands › target) and replaces Phase 16.8's (Part H) Polearm test
by property, softly. 17.7 wraps Phase 4.5's (Part I) adv-config seat (the registry stays at seven seats). 17.8 needs
Feature 4.5.15 (Part I), the roll declaration registry, and draws its own section by wrapping `rd4515PreviewHtml`.
17.9 reads 17.8's `RA178.last` softly. Each is declared in both sides' `ROLLBACK.md` (16.8, Phase 4.5 and 4.5.15 gained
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
all ten off rebuilds **byte-identical to Phase 16 as live** (`3d01ae23`, 18,015,070 bytes). Measured 12 December on
the build below:

| Stage | Units in, up to | SHA-256 | Bytes |
|---|---|---|---|
| 0 | none (Phase 16 as live) | `3d01ae23de51` | 18,015,070 |
| 1 | 17.1 | `7b57ecac0080` | 18,034,570 |
| 2 | 17.2 | `343d369be39c` | 18,038,521 |
| 3 | 17.3 | `3f110a303f6f` | 18,046,827 |
| 4 | 17.4 | `8c45f0ba86ec` | 18,050,455 |
| 5 | 17.5 | `016086db489e` | 18,066,188 |
| 6 | 17.6 | `153f6d71272d` | 18,077,729 |
| 7 | 17.7 | `d440cfa891ea` | 18,095,028 |
| 8 | 17.8 | `df16acc9e86a` | 18,108,968 |
| 9 | 17.9 | `49ffd9dea622` | 18,120,953 |
| 10 | 17.10 (the build) | `eb33f00715b2` | 18,125,856 |

The first chain run refused 17.10: its comments named Part C's features in marker order ("Part C Feature 6"), which
the remover reads as another phase's marker. They now read "Feature 6 (Part C)" (in 17.5, 17.6 and 17.10); the
second run passed.

`qa/build/dependencies.py` runs Phase 0's `qa/feature-dependencies.py` per unit with the names its `ROLLBACK.md` lists:

- 17.2, 17.3, 17.4, 17.6, 17.7, 17.9 and 17.10 exit 0.
- 17.1 exits 1, with 25 lines, every one inside 17.2's, 17.3's, 17.4's or 17.5's blocks: the declared dependencies.
- 17.5 exits 1, with 46 lines, every one inside 17.6's or 17.7's blocks: the declared hard dependencies.
- 17.8 exits 1, with 3 lines, all inside 17.9's block: the declared soft dependency.
- **A limit of the checker, not a gap:** it treats a block as a unit's own when the block's marker *starts with* the
  unit's, so 17.10's blocks count as 17.1's and 17.10's uses of `AC171` do not appear in 17.1's report. 17.10's need for
  17.1 is declared in both `ROLLBACK.md` files, and the removers match markers exactly (the chain above removes 17.10
  and 17.1 separately). Changing the shared checker is left for its own fix.

## Checks in other phases' harnesses (declared)

Each change below asks the seam whether the Phase 17 unit is installed; without it the check runs exactly as before.
None is relaxed. Each is listed in the unit's `ROLLBACK.md` and in the older phase's own `ROLLBACK.md`.

| Older harness | Check(s) | Unit | Why, and what it now requires while the unit is installed |
|---|---|---|---|
| Feature 4.5.15 (Part I), `roll-declarations-harness.js` | `RD-NO-PRODUCTION-PROVIDER` | 17.8 | sets aside the new `raises` provider, as it already sets aside every earlier one |
| Feature 4.5.16 (Part I), `heart-vengeance-harness.js` | its provider-list check | 17.8 | the same |
| Phase 16 (Part H) 16.8, `qa/build/harness-core.cjs` | `IB168-POLEARMS-ROUND-1` | 17.5 | only a held polearm counts: the added Nagamaki gives no bonus while only owned, then +5 in Round 1 once equipped as a player does |
| Release 15b B12.6, `no-empty-panels-harness.js` | `EP-SCREEN-UNCHANGED-LAPTOP`, `-PHONE`, `EP-CLASS-IS-THE-CHANGE` | 17.1 | the Void card is no longer drawn (its spends moved to the Actions card): the Void panel at exactly 0 characters |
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
- Phase 17's own 116 checks are not yet in the flat suite; they join it at qualification.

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
