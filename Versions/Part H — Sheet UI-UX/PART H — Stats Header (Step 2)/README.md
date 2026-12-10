# Step 2 after Phase 15 — the stats header (design stage)

Step 2 of the work order agreed on 9 December 2026: the stats header, designed with the Combat tab's status header,
with the Combat page's i's and the combat audit's questions 2 and 7. About 35 weekly points (25–50).

**Stage: design agreed (10 December 2026). Nothing is built.** The build brief is `KICKOFF-STEP2-BUILD.md`. Build,
device round, qualification and go-live each wait for the owner's word.

- **Board:** <https://claude.ai/artifact/EL8nz7hfz2MWWR3TyFKTz1> — private artifact
  `6bf2bc99-94e0-442f-a96b-62ce22e430c2`. Round 1 was version `1796866799-e9cf`; round 2 is `1796868815-4ee4` (same
  link). Answers save in its `answers` collection (owner-only `db`), one document per card id plus `NOTE`; "Copy my
  answers" works without it.
- **Copies:** `mockups/step2-stats-header-board.html` (round 1), `mockups/step2-stats-header-board-round2.html`.

## Round 1 answers (10 December 2026, read from the board's `answers` collection)

Every card as recommended except card 6: **Rest is a button in the header**, not first in the ⋯ menu. Question 2:
**(1) leave Initiative alone**. Question 7: **(1) add the always-on ones now**; no note, so the three conditional
bonuses (Ox Bushi mounted, Ujina, Yotsu) wait for step 6 as the card said. No notes on any card.

The owner's note the same day, with a D&D Beyond character header as the reference: mostly happy, but (1) the header
looked "too distinct", not a natural part of the sheet, and (2) a section for a picture of the character, a generic
person icon until one is chosen, perhaps later. Round 2 answers both.

## Round 2 (cards2.cjs, build_board2.py)

| # | Card | Recommended | Other answers |
|---|---|---|---|
| 1 | On a phone, the header looks like part of the sheet: no boxes; the sheet's small capitals and hairlines; Armor TN in an ink shield; Void as the Void card's dots; Wounds with a small copy of the Combat page's own wound track; the Rest button beside the stats, drawn like Manage. Two lines. | Approve | Change it · Keep round 1's look |
| 2 | On a laptop, the same look in the name row | Approve | Change it · Keep round 1's look |
| 3 | A picture of your character, a person outline (in the seal's brown frame) until one is chosen; chosen in Manage, saved small with the character, goes with Export JSON; about 10 more points (estimate) | Approve, in step 2 | Later, as its own step · Change it · Leave it out |
| 4 | In a fight, with cards 1 to 3 | Approve | Change it |

Measured: the phone header is **142 px** with round 2's look (round 1: 101; today: 99), page 598 of 641 px; **169 px**
in a fight (round 1: 120), page 571. The picture adds no height (54 px square beside the two stat lines). Laptop: 85 px
(round 1 and today: 81), 112 px in a fight (round 1: 100). Every stat fits at 390 px; no sideways scroll; "Hida Yakamo
no Kazuhiro" still ends in "…". Board checks (`qa/mockup/board-checks2.json`): phone and laptop, light and dark, no
errors, 11 of 11 pictures.

Noticed, not proposed: the Characters screen shows each character's Clan mon; whether it should show the picture is
for later.

## Round 2 answers (10 December 2026)

Cards 1, 2 and 4 approved: the header's new look on phone and laptop, and in a fight. Card 3 (the picture): **Change
it**, with two points in the owner's note:

1. **Ring-fenced.** The picture must be removable or changeable later without affecting anything else.
2. **Shown only when chosen.** With no picture the header has no icon and looks exactly like card 1 (phone) or card 2
   (laptop); once a picture is added, it appears as card 3 drew it. The owner asked whether this is worth it or
   overcomplicated.

Answer given in the session: both points are worth it and cheap together.

- The picture is built as its own removable part: its own fragment, marker, kill-switch and save field. The header
  itself knows nothing about it; the picture adds itself to the header when one is saved. Removing it leaves card 1's
  header, which is already the approved look. How an old save with a picture loads once the feature is removed gets
  checked at build, not assumed.
- Showing it only when chosen costs about 1 point on top of the picture's ~10. The one thing it needs is a place to
  add a picture when none shows. Recommended: in **Manage** only, the same spot shows a dashed "Add picture" frame. In
  Play, with no picture, nothing shows. On a phone the stats then move right to make room (round 2 measured that all
  five still fit), and the height does not change.

**Owner, 10 December 2026: go with the picture shown only once chosen, with the "Add picture" frame in Manage.** With
that, every card on both rounds is answered.

## Round 1 (below as published)
- **Pictures from:** the live sheet, `l5r-character-sheet.html` sha256 `33ac9cd3…f2110ea` (B19.1 live, main
  `4ccaa838`), in the project's QA Chromium at 390 × 844 (phone, touch) and 1440 × 1000 (laptop), as the dense test
  character (15a A03's fixture) unless a card says otherwise. Each "after" is drawn in that browser only.

## The cards and the recommendations

| # | Card (one change each) | Recommended | Other answers |
|---|---|---|---|
| 1 | On a phone, your key stats sit under your name on every page (name and buttons on one line; tiles Void, Wounds, Armor TN, Initiative, Spell slots for casters) | Approve | Change it · Keep as now |
| 2 | On a laptop, the same tiles fill the name row's empty middle | Approve | Change it · Keep as now |
| 3 | Tap a stat to go to its card (Void → Rings & Traits' Void; Wounds → Combat's Wounds; Armor TN and Initiative → Combat's Armor & TN, opened; Spell slots → Spell Slots) | Approve | Change it · Keep as now |
| 4 | Quick Access goes: the header shows the same (the dice stays bottom right) | Approve | Change it · Keep as now |
| 5 | In a fight, the header adds the Round and your Stance — this is the Combat tab's status header; step 4 adds conditions such as Dazed to that line | Approve | Only on the Combat page · Change it · Leave it out |
| 6 | Rest's place: first in the ⋯ menu ("Rest…"); Rest itself is built with the Combat tab | Approve | A Rest button in the header · Change it |
| 7 | Armor & TN's and Weapons' i move to the right end of their headings (B18.2's rule) | Approve | Change it · Keep as now |
| 8 | Stance: one i on its heading (one window, all five stances, the current one marked) instead of five under the tiles | Approve | An i in each tile's corner · Change it · Keep as now |
| 9 | Question 2: should wounds lower your Initiative roll? (audit row I02) | (1) Leave Initiative alone, as the book | (2) Keep taking wound penalties off · Something else |
| 10 | Question 7: should the header count what changes Initiative? (rows I11–I14) | (1) Add the always-on ones the sheet can see now; choices made in play wait for step 6 | (2) Everything waits for step 6 · Something else |

Card 10's option (1) is the audit's list: Kakita Bushi R1, Bayushi Bushi R1, Tsuruchi Archer R1; Inner Gift:
Foresight; Battle mastery R5; Hiruma Scout; Utaku Mounted Infantry (the audit's "Utaku Infantryman"); Polearms mastery
R3 and Swift weapons while held; the Striking as Void kata while active. The three other conditional ones in row I13
(Ox Bushi R1 mounted, Ujina with two knives, Yotsu in Round 1) are named on the card as waiting for step 6 unless the
owner's note says otherwise; the audit's question did not place them.

## What was measured (cards.json)

- **Phone, today:** app nav 45 px, header 99 px (name on one line, Save/⋯/Manage/seal on a second), page 641 px tall.
- **Phone, after:** header 101 px, page 639 px. Tiles 40 px tall; all five fit at 390 px (Wounds a little wider). The
  name gets 162 px: "Kuni Tetsuya" and "Bayushi Kachiko" fit, "Phase 15 dense audit" and "Hida Yakamo no Kazuhiro"
  end in "…".
- **Phone, in a fight:** header 120 px, page 620 px.
- **Laptop:** header 81 px before and after (tiles at x 526–969, Save at 1166); 100 px in a fight.
- **Stance card on a phone:** 482 px → 404 px with one i.
- **⋯ menu:** Print, Export JSON, History → Rest…, Print, Export JSON, History.
- **Question 2:** a Hurt character (20 of 38 Wounds) rolls Initiative 3k2 with "−10 to total" today.
- **Question 7:** a new Bayushi Bushi made with the sheet's own Clan, Family and School shows Initiative 3k2; with
  the Rank 1 Technique (+1k1) it would be 4k3.
- **Board checks** (`qa/mockup/board-checks.json`): phone and laptop, light and dark — no errors, no failed loads, no
  sideways scroll, 21 of 21 pictures, 10 answer blocks.

## Noticed, not proposed (also on the board)

- Armor & TN and Weapons start closed on the Combat page in Play, hiding the Initiative and attack buttons; whether
  they start open is for the Combat tab (step 3).
- Quick Access says "TN of all rolls +3" where the roll preview says "−3 to total": two wordings for one penalty.
- The Bayushi Bushi's R1 also gives +5 Armor TN against a slower opponent; the sheet cannot see the opponent.
- The stance window's text reads close to the book's wording; check it with the Combat tab.

## Reproducing

From `qa/mockup/` (run.sh sets the QA tools' NODE_PATH and PLAYWRIGHT_BROWSERS_PATH; put the 3.14 Python first on
PATH):

```bash
sh run.sh cards.cjs <out>                              # 21 pictures + cards.json, from the live sheet, read-only
python -X utf8 build_board.py <out> <out>/board.html   # asserts every quoted number, writes board.html and board-page.html
sh run.sh check-board.cjs <out>/board.html <out>/check # phone/laptop, light/dark
# round 2 (needs round 1's pictures for its "Now")
sh run.sh cards2.cjs <out2>
python -X utf8 build_board2.py <out> <out2> <out2>/board2.html
FOCUS='#r2pic' sh run.sh check-board.cjs <out2>/board2.html <out2>/check
```

`probe.cjs`, `probe2.cjs` and `probe3.cjs` are the read-only probes the design started from. `board-template.html`
is 15b group 3's approved template (as groups 4 and 5 used it); `check-board.cjs` is group 5's.

## Folder name and rollback

The roadmap gives this work no phase number, so the folder is named for the step. The build folder's name (and its
`PART H PHASE <n>` marker) is settled when the build starts. Nothing here touches the sheet: removing this stage is
deleting this folder (and, if wanted, the private board).

**Settled at the build's kickoff, 10 December 2026 (the owner's answers):** the build is **Phase 16**, folder
`Part H — Sheet UI-UX/PART H — Phase 16 Stats Header`, marker `PART H PHASE 16` with one sub-number per removable
part (the picture last); **Rest arrives with step 3** (step 2's header has no Rest button and no empty place for
one); **two releases**, the header first and the picture after it.

## Usage

Weekly 28% at the start of this stage, 31% after round 1 was published, 33% when round 2 started (resets 16 December
01:00 UTC).
