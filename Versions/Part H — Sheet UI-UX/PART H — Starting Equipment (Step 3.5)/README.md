# Step 3.5 after Phase 15 — starting equipment (design)

**Status, 17 December 2026:** design round 1 out for the owner's answers. The outfit read is done
(`OUTFIT-READ.md`); the board (19 cards) is made; the units below are **provisional**, written to the board's
recommendations, and are revised once the answers are in. Nothing is built. Building starts only on the owner's word.

This folder follows steps 2 and 3 (`PART H — Stats Header (Step 2)`, `PART H — Combat Tab Actions and Wounds
(Step 3)`): it is a design record, not a build folder. The build gets its own folder and phase number at kickoff.
Work order: step 3.5, placed by the owner on 13 December as its own phase straight after Phase 17 (memory
`starting-equipment-idea-2026-12-13.md`; ledger and roadmap, main `cfec2496`), first estimate 40 points (25–60).

Where it comes from: the owner's notes 1 to 6 from release 17a's device round (13 December). The wizard offers the
School outfit's choices (the Kakita Bushi's "any 1 weapon"), like its Skills and Spells sections; a choice may be left
blank and the check on Identity then names it, put right in Manage mode; outfit lines go where they belong (armour to
Armour you own, koku to Koku, weapons to Weapons you own: Phase 17's 17.5–17.7 Equipment cards); a Daisho gives a
Katana and a Wakizashi; older characters are put right. Note 1 is the bug that started it: an imported character's
light armour was missed, because Apply School (`080-identity-build-ui.js`) has always put every outfit line into
Belongings as "Starting outfit", and 17.7 only turns the Armor & TN fields into owned armour.

## The board

- Artifact `cd44b64f-17bd-4a06-b8ca-c2e9f9f6842c`, <https://claude.ai/artifact/SM9iRBDdufUGNzB7L9gyZM>, private to
  the owner. Version `1797472981-8f43` (the page `1797472976-bcdf` with its `db` declared). Answers in its `answers`
  collection (one document per card id, plus `NOTE`), empty when checked after declaring; "Copy my answers" as the
  fallback.
- Copies: `mockups/step35-board.html` (the board) and `mockups/step35-board-page.html` (the page as made).
- Pictures from the live sheet (step 3.4 live, application sha256 `bc6fff00…168ebdf`, the same bytes as
  `recombine.py --verify` on this branch) in the project's test browser at 390 × 844, captured 17 December 01:58 UTC.
  "After" pictures are drawn in that browser only, with the sheet's own controls and cards; the After state of the
  Equipment cards was made through the sheet's own functions (weapon quick add, `OE175.equip`, `AR177.put`).
- Test character: **Kakita Aiko**, a Kakita Bushi, made twice by `qa/mockup/cards.cjs`: through the wizard (Name,
  Clan, Family, School) and through the sheet's own Clan & School pickers and Apply buttons in Manage mode. Today's
  Belongings after Apply School: Light Armor, Sturdy Clothing, Daisho, any 1 weapon, Traveling Pack, 10 koku (each
  quantity 1, "Starting outfit"); Koku 0; nothing in Weapons you own or Armour you own.
- Rebuild: `sh qa/mockup/run.sh qa/mockup/cards.cjs` (pictures to the folder named inside it), then
  `python -X utf8 qa/mockup/build_board.py <pictures> mockups/step35-board.html`. Every count a card quotes is
  asserted against `qa/outfit-read/classified.json` and `qa/mockup/cards.json`. `check-board.cjs`: no errors, no
  sideways scroll, all 17 pictures loaded, 19 answer boxes, on phone and laptop, light and dark
  (`qa/mockup/board-checks.json`, passed).
- Cards with words in place of pictures ask about a rule with nothing new on screen (14 of the 19 cards are
  questions; 5 ask to approve one change).

## Round 1: cards and answers (answers pending)

| # | Card | Recommended | Owner's answer |
|---|---|---|---|
| 1 | The wizard gets an Outfit step: its choices, and where everything else went | Approve | |
| 2 | Which Schools see the Outfit step | Every School | |
| 3 | Where the Outfit step sits | Just before Review | |
| 4 | A choice left for later: the check on Identity names it, and Manage has Choose outfit | Approve | |
| 5 | Weapons go into Weapons you own and armour into Armour you own, not Belongings | Approve | |
| 6 | What the outfit puts in your hands and on your body | Armour worn, first weapon in hand | |
| 7 | A Daisho gives a Katana and a Wakizashi | Approve | |
| 8 | The outfit's koku goes into Koku, and a temple's 2 zeni into Zeni | Approve | |
| 9 | "Knife" becomes a Tanto | Tanto | |
| 10 | "Bow" becomes a Yumi, and "20 arrows" are counted | Yumi, arrows counted | |
| 11 | Counts and pairs ("ten nage-yari", "6 Shuriken or Tsubute", "2 Knives", "pair of jo") | Count in Notes, pairs as two | |
| 12 | A weapon the sheet does not have: "spear (magari-yari)" | As a Yari | |
| 13 | What "any 1 weapon" offers | Every weapon, and Something else | |
| 14 | Ashigaru and Riding armour become armour types, with the book's numbers | Two new types | |
| 15 | An older character: the check offers to sort the outfit, and nothing moves until you say | Offer to sort, from the check | |
| 16 | Stolen Identity's outfit is sorted the same way | Sorted the same way | |
| 17 | Ruined City Survivor marks outfit lines Missing wherever they went | Every outfit line | |
| 18 | Ascetic: the outfit's koku and Traveling Pack are left out | Leave koku and Pack out | |
| 19 | The curse of Daikoku takes one koku off the outfit's | Take the koku off | |

The options on each question card, each with its case for and against, are on the board and in
`qa/mockup/build_board.py` (`CARDS`). Once the owner answers, the options not chosen are copied here with their
pros and cons (memory `record-options-weighed.md`).

## Measured

- **The outfit read** (`OUTFIT-READ.md`, scripts and data in `qa/outfit-read/`): 106 outfit entries, 105 Schools
  (61 `SCHOOL_LIBRARY`, 21 Minor Clan, 22 Brotherhood, 2 from Phase 4.7.2; the Toritaka Bushi is listed twice).
  73 Schools have something to choose (54 one thing, 18 two, the Moto Bushi three); 32 have nothing. Koku in 82
  Schools (1 to 10), 2 zeni in all 22 temples; a Daisho in 36; "Knife" in 20, and in 6 more as "or Knife" or
  "2 Knives"; "Bow" in 7; Ashigaru or Riding armour offered by 11; one weapon the sheet lacks (magari-yari).
- **The book, for the new readings** (owner's Core Rulebook PDF): Ashigaru Armor +3 Armor TN, Reduction 1; Riding
  Armor +4 (+12 on horseback), Reduction 4, counts as heavy armour, Agility and Reflexes rolls TN +5 unless mounted
  (p.198); the Yumi "the basic bow" (p.200); the Willow Leaf the standard arrow (p.199); the daisho stand holds the
  daisho and tanto (p.205); Ascetic's outfit (p.156). The magari-yari is named in The Great Clans (p.138, the Lion
  Elite Spearmen's technique) with no numbers found.
- **Today, after Apply School** (Kakita Aiko): six Belongings lines, Koku 0, nothing owned or equipped, Armor TN
  without armour.

## Found while designing

- **Ruined City Survivor reads the koku line.** Its Missing mark finds the outfit's koku as a Belongings line
  `N koku` on a School row (`isKokuRow` in `209.99999999997-feat-supplement-identity-outfit.js`). Once koku goes into
  Koku that line is gone, so card 17 is not optional: the entry must follow the koku wherever it goes, or it breaks.
- **Zakyo Toshi Citizen and Daikoku** read the School's starting koku from the outfit string, not from Belongings;
  both keep working. Daikoku's reminder says the sheet "does not change your koku" because there was nothing
  idempotent to debit (Feature 4.5.11); this phase gives it one (card 19).
- **The Hiruma Scout has no outfit** (Imperial Histories 1 p.147, "no outfit specified"): the Outfit step says so.
- **The Toritaka Bushi is in two libraries** with the same outfit; counted once.
- **Book and sheet differ on two horses**: the book's Moto Bushi has a "Unicorn riding horse" and the Utaku Battle
  Maiden an "Utaku Warhorse" (Core pp.133, 135); the sheet says "Horse". Not changed here.

## Noticed, not proposed

- Mounts (Horse, Steed; 10 Schools) stay in Belongings: the sheet has no mount. Mounted combat is FT-54, which is
  also where Riding armour's +12 on horseback belongs.
- "tools for chosen specialty" (Shiba Artisan) stays a Belongings line, as written.
- Wealthy and Zakyo Toshi Citizen work as now, on a Koku that now also holds the outfit's koku.
- Print, Search and the Library show the outfit text as today.

## Provisional units (to the recommendations; revised after the answers)

Proposed as **Phase 18 (Part H)**, after Phases 16 and 17 (steps 2 and 3), one build folder
`PART H — Phase 18 Starting Equipment`. The alternative is Part K (the wizard's Part, e.g. Phase 11.2.7): most of the
work lands on Phase 17's Equipment cards, so Part H fits better; **the owner's call**. Each unit is its own fragment
with its own marker (`PART H PHASE 18.n`), kill switch, `ROLLBACK.md` section, harness and Removal Chain Registry
entry, per `Versions/CLAUDE.md`; dependencies declared both ways.

| Unit | What | Cards | Depends on | Points |
|---|---|---|---|---|
| 18.1 | The outfit reader: one pure function turns an outfit string into weapons, armour, money, choices and belongings (Daisho, Knife, Bow and arrows, counts and pairs, magari-yari, armour types). No screen. Its harness reads all 105 Schools | 7, 9–12 | trunk libraries | 5 |
| 18.2 | Ashigaru and Riding armour types | 14 | 17.7 | 3 |
| 18.3 | Apply School puts the outfit where it belongs, wears the armour and equips the first weapon, adds koku and zeni with a receipt; another School takes it all back | 5–8 | 18.1, 18.2, 17.5, 17.7, Feature 6 (arrows) | 8 |
| 18.4 | The wizard's Outfit step: the choices, Leave for later, and where everything went | 1–3, 13 | 18.3, 11.2.1/11.2.2 | 6 |
| 18.5 | Open outfit choices in the character check, Choose outfit in Manage | 4 | 18.4, 11.2.5 (SC8) | 4 |
| 18.6 | Older characters: Sort my outfit, from the check | 15 | 18.3, 18.5 | 6 |
| 18.7 | Stolen Identity's outfit sorted the same way | 16 | 18.3, 4.5.40 | 3 |
| 18.8 | Ruined City Survivor across every outfit line | 17 | 18.3, 4.5.40 | 3 |
| 18.9 | Ascetic leaves out the koku and Traveling Pack | 18 | 18.3, Ascetic (trunk) | 3 |
| 18.10 | Daikoku takes one koku off, with a receipt | 19 | 18.3, 4.5.11 | 2 |

Releases: **18a** = 18.1–18.6 (the owner's notes), **18b** = 18.7–18.10 (the other rules), each with its own device
round (checklist in the standard Claude Doc style) and qualification. 18.8 must ship with 18.3 or before it goes
live, because routing koku breaks Ruined City Survivor's koku mark (above): if 18b follows later, 18a carries a
one-line holding fix for it.

**Re-estimate:** design round about 5 points (meter 29% at the start, 33% with the board made); build 43, device
rounds, qualification, go-live and records about 10: **about 58 points (45–75)**, over the first 40 (25–60) because
the old-character sorting and the four other rules (about 17 together) were not costed then. Without 18b: about 45.

## Files

- `OUTFIT-READ.md` — the outfit read.
- `qa/outfit-read/` — `dump-outfits.cjs` (every outfit, the weapon, arrow and armour libraries, from the live app),
  `classify.cjs` (forms), `pdfgrep.py` (book look-ups), `outfits.json`, `classified.json`.
- `qa/mockup/` — `cards.cjs` (pictures and facts), `probe.cjs` (Equipment page layout), `build_board.py`,
  `board-template.html` (15b group 3's, as steps 2 and 3 used it), `check-board.cjs`, `common.cjs`, `run.sh`,
  `cards.json`, `board-checks.json`.
- `mockups/` — the board.
