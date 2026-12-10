# Step 2 after Phase 15 — the stats header (design stage)

Step 2 of the work order agreed on 9 December 2026: the stats header, designed with the Combat tab's status header,
with the Combat page's i's and the combat audit's questions 2 and 7. About 35 weekly points (25–50).

**Stage: mock-up board, waiting for the owner's answers (10 December 2026). Nothing is built.** Build, device round,
qualification and go-live each wait for the owner's word.

- **Board (round 1):** <https://claude.ai/artifact/EL8nz7hfz2MWWR3TyFKTz1> — private artifact
  `6bf2bc99-94e0-442f-a96b-62ce22e430c2`, version `1796866799-e9cf`. Answers save in its `answers` collection
  (owner-only `db`), one document per card id plus `NOTE`; "Copy my answers" works without it.
- **A copy of the board:** `mockups/step2-stats-header-board.html`.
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
```

`probe.cjs`, `probe2.cjs` and `probe3.cjs` are the read-only probes the design started from. `board-template.html`
is 15b group 3's approved template (as groups 4 and 5 used it); `check-board.cjs` is group 5's.

## Folder name and rollback

The roadmap gives this work no phase number, so the folder is named for the step. The build folder's name (and its
`PART H PHASE <n>` marker) is settled when the build starts. Nothing here touches the sheet: removing this stage is
deleting this folder (and, if wanted, the private board).

## Usage

Weekly 28% at the start of this stage, 31% after the board was published (resets 16 December 01:00 UTC).
