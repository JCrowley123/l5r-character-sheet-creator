# Step 3 after Phase 15 — the Combat tab: actions and wounds (design)

**Status, 12 December 2026:** design stage. Round 1 (18 cards) answered by the owner on 12 December; round 2 (one
card, the Rest button's campfire icon) published the same day, answer pending. Nothing is built. The build brief is
`KICKOFF-STEP3-BUILD.md`; building starts only on the owner's word.

This folder follows step 2's (`PART H — Stats Header (Step 2)`): it is a design record, not a build folder. The build
gets its own folder and phase number at kickoff (see the brief). Work order: step 3 of the order agreed on 9 December
(ledger part 6), 75 points (50–110).

## The board

- Artifact `29d28466-66d5-45e6-a9e8-4d8b0a2ffaff`, <https://claude.ai/artifact/6AY3QMRoKWmj6g4Udztbkr>, private to
  the owner. Answers in its `answers` collection (one document per card id, plus `NOTE`); "Copy my answers" as the
  fallback. Version `1797032837-f927` = round 1, `1797034774-4a77` = round 2.
- Copies: `mockups/step3-board.html` (round 1), `mockups/step3-board-round2.html` (round 2).
- Pictures from the live sheet (Phase 16 live, sha256 `3d01ae23…10fdc5`) in the project's test browser, phone
  390 × 844 and laptop 1440 × 1000. "After" pictures are drawn in that browser only, in the sheet's own materials.
- Test characters: **Mirumoto Kenji** (`qa/mockup/s3-mirumoto.json`), made by `make-chars.cjs` through the sheet's own
  Clan, Family and School pickers, Apply buttons, Skills and weapon quick add: Katana (main) 6k3/6k2, Wakizashi (off)
  6k3/5k2, Yumi 2k2/4k2, Light Armor (+5, Reduction 3), Armor TN 22, Water 2, Void 2. And Release 15a A03's **dense
  Kuni Shugenja** (Sense, Commune and Summon only).
- Rebuild: `sh qa/mockup/run.sh qa/mockup/cards.cjs <pics>`, then
  `python -X utf8 qa/mockup/build_board.py <pics> mockups/step3-board.html`; round 2 with `cards2.cjs` and
  `build_board2.py <round 1 pics> <round 2 pics> <out>`. Every number the cards quote is asserted against
  `cards.json` / `cards2.json`. `check-board.cjs`: no errors, no sideways scroll, every picture loaded, on phone and
  laptop, light and dark (`board-checks.json`; round 2 passed the same checks).

## Round 1: cards and answers (answered 12 December 2026)

| # | Card | Recommended | Owner's answer |
|---|---|---|---|
| 1 | Everything you can do in a fight, in one list on the Combat page | Approve | Approve |
| 2 | No filter buttons above the list | Leave them out | Leave them out |
| 3 | A caster's spells in the list, each with a Cast button | Approve | Approve |
| 4 | Kata and Kiho in the list, under their own kind of action | Approve | Approve |
| 5 | Question 9: Move in the list, with your distances | Show Move with distances | Show Move with distances |
| 6 | The Equipment page shows what you own and what you have equipped | Approve | Approve |
| 7 | Main hand and off hand come from what you equip, not a Hand box on each weapon | Approve | Approve |
| 8 | Question 8: armour you wear has a type, so the sheet applies it | Armour as an item with a type | Armour as an item with a type |
| 9 | Raises and manoeuvres are chosen in the roll window, before the attack roll | Approve | Approve |
| 10 | The attack result shows your total with the Raises taken off, then Hit or Miss | Approve | Approve |
| 11 | A bow in the list shows its arrows, and Full Attack greys it before you tap | Approve | Approve |
| 12 | Take damage: type the damage; Reduction off; Void offered | Approve | Approve |
| 13 | Heal: type how much, with a night's rest one tap away | Approve | Approve |
| 14 | A wound log, with Undo for the latest entry | Approve | Approve |
| 15 | Question 4, part 2: when the wound log clears itself | When you are back to no Wounds | **Change it:** as recommended (clears at no Wounds, Undo covers the latest entry), **and the log keeps no more than 10 entries** ("any more than that feels like too much old" information) |
| 16 | Rest is a button in the header; its window shows what a rest brings back | Approve | **Change it:** "I approve of this card", and the Rest button needs an icon, like D&D Beyond's little line-art campfire → round 2 |
| 17 | Question 4, part 1: Rest during a fight | Greyed out in a fight | Greyed out in a fight |
| 18 | Your fight is kept if the app closes or the page reloads | Approve | Approve |

No "Anything else" note.

## Round 2 (published 12 December 2026)

| # | Card | Recommended | Owner's answer |
|---|---|---|---|
| 1 | The Rest button carries a small campfire, drawn in the sheet's ink (our own drawing: a flame over two crossed logs, 18 px, the Armor TN shield's ink and line weight; greyed with the button in a fight; also in the Rest window's title) | Approve | *pending* |

## The options weighed (the owner's choices, with the others kept)

- **Filter buttons (card 2).** Chosen: leave them out. *Add All/Complex/Simple/Free buttons* (the 4 November design):
  quicker to narrow a long list, but one more permanent bar on a phone, which the owner asked us to avoid, and the
  list already has a heading per kind.
- **Question 9, Move Actions.** Chosen: show Free Move (Water × 5 ft) and Simple Move (Water × 10 ft), at most
  Water × 20 ft a Round, with Lame, Small and Blind applied; no terrain. *Leave movement out*: nothing to build and
  the book calls Move Actions optional (Core p.86), but players then work distances out themselves, and a few
  Techniques and spells refer to Move Actions.
- **Question 8, armour.** Chosen: armour as an item with a type (Light: +5 Armor TN, Reduction 3, TN +5 on Athletics
  and Stealth; Heavy: +10, Reduction 5, TN +5 on Agility and Reflexes Skill rolls; Other: typed numbers). *Keep the
  two typed numbers and use Reduction only in Take damage*: smaller, but the Skill penalties stay the player's to
  remember, against "remind, not remember".
- **Question 4, part 2, clearing the wound log.** Chosen: clears itself at no Wounds, Undo covers the latest entry,
  plus the owner's cap of 10 entries. *Clears when a fight ends*: tidy, but wounds outlast fights, so the log would
  forget how you got hurt while you still are. *Only with a Clear button*: never loses anything, but one more thing to
  remember to do, and the log grows.
- **Question 4, part 1, Rest in a fight.** Chosen: greyed out while In a fight is ticked, the reason shown on tap.
  *Allowed after a confirm*: flexible for unusual scenes, but the book's rest is a night's sleep and Void returns after
  rest, not mid-fight; a confirm is easy to click through.
- **Card 16's icon (round 2).** Proposed: icon and word together. *Icon only* saves width but is less clear on a
  phone; *no icon* is what round 1 drew.

## Measured (round 1, `qa/mockup/cards.json`)

- Combat page today: 1,509 px tall on a phone (598 px visible); with the Actions card 1,926 px, the first Attack
  button 340 px down, on the first screen. Today the weapons are inside the closed Weapons card.
- Mirumoto's Water 2: Free Move 10 ft, Simple Move 20 ft, at most 40 ft a Round.
- Attack: Katana 6k3 rolled 25 with seeded dice; with 2 Raises (Knockdown) the result would read 15.
- Take damage: 12 Wounds (Nicked) + 12 rolled − Reduction 3 = 9 → 21 (Hurt). The track (Earth 2): Healthy 0–10,
  Nicked 11–14 (+3), Grazed 15–18 (+5), Hurt 19–22 (+10), Injured 23–26 (+15), Crippled 27–30 (+20), Down 31–34
  (+40), Out 35–38, read from the sheet's own summary line.
- Heal: a night's rest for Mirumoto = 2 × Stamina 3 + Insight Rank 1 = 7. For the dense Kuni = 5 (16 → 11, Grazed →
  Nicked, an example day).
- A save (`collectData()`) keeps the wounds (21) and no fight state: Round 3 in Defense stance, in a fight, comes back
  as Round 1, Attack stance, not in a fight.
- Header with Rest (round 2): button 79 × 36 px with the icon; on a phone it sits in the stats grid's third column on
  Void's row and fits (right edge 378 of 390 px); on a laptop after the stats in the band.

## Found while designing (facts the build relies on)

- `f_armorRed` (Reduction) is saved but read by no code today.
- Great Destiny and Dark Fate already have a Use button (Feature 4.5.32, `api.useDestiny`), so Take damage can offer
  it rather than rebuild it.
- Kiho activation in the sheet's own rules text (`050-kiho-rules.js`): a Void Point is a Free Action; a Meditation /
  Void roll is TN 15 as a Complex Action or TN 30 as a Simple one; an atemi Kiho is part of its attack.
- Yume-do's short rest is Touch of the Spirit Realms (Feature 4.5.24, `209.92992`), "four hours of rest recover all
  your expended Void Points", today a reminder only. Small (Feature 4.5.32): Move counts Water one lower (reminder).
- Today a Yumi in the main hand with a Wakizashi in the off hand is offered "Both weapons"; Full Attack refuses a
  ranged attack only after the hand question, by an alert.
- The work order's step 3 row lists the reload and the manoeuvre picker under step 4; the step's brief and the
  10 December duel record (FT-53) put them in step 3, so they are cards 9 and 18.

## Noticed, not proposed (as on the board)

- The 4 November attack mock-up offered a Void Point for +1k1 on damage; Core p.78 forbids Void on damage rolls, so it
  is not carried over.
- Raises on Skill rolls and spells are not in this step (the Raises list is for weapon attacks).
- Stance limits on actions, turn order, Center Stance and conditions such as Dazed are step 4.
- Grappling and mounted combat stay with FT-54. Falling damage (1k1 per 10 ft) could be a Take damage line later.
