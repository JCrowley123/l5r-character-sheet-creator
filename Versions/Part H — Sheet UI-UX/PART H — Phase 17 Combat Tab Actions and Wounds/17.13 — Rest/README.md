# 17.13 — Rest

Phase 17 (Part H), the Combat tab (step 3 after Phase 15), unit 17.13: approved by the owner on 12 December 2026 (the step 3 board, round 1 cards 16 and 17, and round 2's icon).
Release: 17b (wounds and rest). Marker `PART H PHASE 17.13`, switch `REST_ENABLED`.

## What the player sees

A Rest button in the header, drawn like Manage, with a small campfire (a flame over two crossed logs, 18 px) before the word. On a phone it sits at the end of the stats' second row, beside Void; on a laptop it comes after the stats. It opens the Rest window (the campfire at 24 px in its title, "Nothing is spent until you press Rest"): A night (8 hours) lists Wounds (healed 2 × Stamina + Insight Rank, as the Wounds window says), Void Points (back to your Void Ring), Spell slots (every used one back, Bonus slots too, for a caster) and Not reset (uses once a session, Luck for example, keep their own Reset buttons); Cancel and Rest 8 hours. With Touch of the Spirit Realms (Yume-do) a Short (4 hours) tab brings back Void Points only. After a rest: what it did, with Undo rest. While In a fight is ticked the button is greyed; a tap says "Rest waits until the fight ends: untick In a fight first." under the header. The Wounds window's night's rest line ends "Rest ›".

## How it is built

The button is placed in 16.1's `SH161.stats` (phone, grid column 3) or after it in `SH161.band` (laptop), again on each `SH161.onRender`. Wounds go through unit 17.11's `WD1711.change()` (kind `rest`, so unit 17.12 logs it and its Undo takes all of the rest back through `WD1711.reverters.rest`); Void Points and spell slots are written to the trunk's own fields (`void_current`, `spell_used_<element>`, `spell_bonus_used_shared`, `spell_bonus_used_visual_<element>`) and redrawn with `renderVoidPips()`, `renderAllSpellSlots()` and `renderVoidPanel()`.

## Revision 1 (14 December 2026)

[Release 17b revision board](https://claude.ai/artifact/2zPeaFqzqeyGX9sJUT1DeC). Cards 3 and 4 use the same counts in the preview and the Rested summary. For example, Air 0 of 2 left → 2 of 2 and Void Points 2 of 3 left → 3 of 3. Bonus uses its own shared capacity.

Night, Short, restored totals, spell slots and the Log tab now have exact expectations for the new wording and location. Two extra checks cover the summary with Bonus and the Air and Void example on the Kuni.

## Checks

`qa/rest-harness.cjs` (24 checks, pinned in `qa/expected-checks.json`), phone 390 × 844 and laptop 1440 × 1000 on the Mirumoto Kenji (with Touch of the Spirit Realms, Yume-do, added for the short rest), and the dense test character (a caster) on a phone. Run with the QA
environment (Versions/CLAUDE.md): `node "qa/rest-harness.cjs" [sheet.html]`. Checks marked `// guard` in
`../qa/build/harness-core-17b.cjs` must also pass with the unit removed.

Removal proof, the device round and qualification follow the grouped QA process and are recorded in the phase README
when run.
