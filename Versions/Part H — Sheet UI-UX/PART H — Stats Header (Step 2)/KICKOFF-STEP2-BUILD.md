# Kickoff: build step 2 after Phase 15 — the stats header

Design agreed by the owner on 10 December 2026 over two board rounds
(<https://claude.ai/artifact/EL8nz7hfz2MWWR3TyFKTz1>; answers in its `answers` collection). This folder's `README.md`
has every card, answer and measurement; the board copies are in `mockups/`, and the drawing code in
`qa/mockup/cards.cjs` (round 1) and `cards2.cjs` (round 2) shows the agreed look in CSS. Estimate: about 35 points for
step 2 plus about 11 for the picture (my estimate, not measured).

## What to build (as agreed)

1. **The header** on every page: phone = name and its buttons on one line (long names end in "…"), then two lines of
   stats drawn in the sheet's own materials (round 2, card 1): Wounds (level, red once hurt, with a small copy of the
   Combat page's own `#woundBar` track), Armor TN in an ink shield, Initiative (Score once set, else the dice), Void
   as the Void card's dots, Spell slots (casters only; every slot left, Bonus included). Laptop = the same in the name
   row (card 2). Targets measured on the mock-up: phone header 142 px, laptop 85 px.
2. **Tap a stat to reach its card:** Void → Rings & Traits' Void card; Wounds → Combat's Wounds; Armor TN and
   Initiative → Combat's Armor & TN, opened; Spell slots → Spell Slots.
3. **Quick Access goes** (Part H Phase 2's floating button and panel); the dice stays. Check first what depends on
   it (A15's Armor TN i lives in its panel) and declare it; Phase 2's own ROLLBACK.md is the starting point.
4. **In a fight** (Combat active ticked): one more line, "In a fight · Round N · {Stance} stance" (phone 169 px,
   laptop 112 px). Step 4 adds conditions to this line later.
5. **Rest:** a button in the header, beside the stats, drawn like Manage (owner's round 1 answer). Rest itself is not
   built yet (the Combat tab builds it), so settle with the owner at kickoff whether step 2 leaves the place empty or
   ships the button with step 3.
6. **Combat page i's:** Armor & TN's and Weapons' i at the right end of their headings; Stance gets one i on its
   heading (one window, all five stances, the current one marked) in place of the five under the tiles.
7. **Question 2, (1):** stop taking wound penalties off Initiative rolls (audit row I02).
8. **Question 7, (1):** the Initiative roll and the header add the always-on bonuses the sheet can see: Kakita Bushi
   R1, Bayushi Bushi R1, Tsuruchi Archer R1; Inner Gift: Foresight; Battle mastery R5; Hiruma Scout; Utaku Mounted
   Infantry; Polearms mastery R3 and Swift weapons while held; Striking as Void while active (rows I11–I13). Each
   with a line saying why. Choices made in play, and Ox Bushi (mounted), Ujina and Yotsu, wait for step 6.
9. **The character picture, ring-fenced** (owner's round 2 note): its own removable part (own fragment, marker,
   kill-switch, save field); the header must not depend on it. Shown only once chosen: with none, Play shows card 1's
   header unchanged; Manage shows a dashed "Add picture" frame in the same place (phone: left of the stats; laptop:
   before the name). Choose or remove it in Manage; saved small with the character; goes with Export JSON. Prove
   removal leaves the header as approved, and test how a save with a picture loads once the part is removed.

## Open at kickoff (for the owner) — answered 10 December 2026

- The build folder's name and `PART H PHASE <n>` marker: the roadmap gives this work no phase number (CLAUDE.md
  says to raise such a clash, not settle it silently). **Answer: "Yes, Phase 16"** — the build folder is
  `PART H — Phase 16 Stats Header` (in `Part H — Sheet UI-UX/`), marker `PART H PHASE 16`, each removable part its
  own sub-number (16.1, 16.2, …), the picture last.
- Rest in step 2 or step 3 (item 5). **Answer: "Yes, with step 3"** — step 2's header leaves Rest out completely
  (no button and no empty place); the button arrives with Rest itself in step 3. (Confirmed the same day in the design
  session: "The Rest button arrives with step 3".)
- One release or two (the picture as its own release after the header). **Answer: "Yes, two releases"** — the
  header goes live first; the picture follows with its own device check and qualification.

## Standing rules

The project's removability rules (Versions/CLAUDE.md) for every part; records reach `main` only on the owner's word,
by fast-forward; book text only in our own words; "Phase 3 (Part G)" style in comments; device round, qualification
and go-live each on the owner's word.
