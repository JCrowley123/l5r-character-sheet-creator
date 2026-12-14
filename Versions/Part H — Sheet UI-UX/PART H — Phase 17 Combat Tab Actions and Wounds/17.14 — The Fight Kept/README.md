# 17.14 — The Fight Kept

Phase 17 (Part H), the Combat tab (step 3 after Phase 15), unit 17.14: approved by the owner on 12 December 2026 (the step 3 board, round 1 card 18).
Release: 17b (wounds and rest). Marker `PART H PHASE 17.14`, switch `FIGHT_KEPT_ENABLED`.

## What the player sees

A fight survives the app closing or the page reloading. Opening the character again brings back the Round, the stance, Full Defense's bonus, the Void spent this Round, the Void effects waiting for a roll, In a fight, the wound log and the Raises called for the latest attack, with "Your fight was kept" at the top of the Combat page ("Round 3, Defense stance, the Void you spent this Round and the wound log.") and a ✕. The note goes on ✕, when the fight ends, or when another character is opened.

## How it is built

It wraps `collectData()`, `applyData()` and `resetToBaseline()` (as 16.9 does for the picture): while In a fight is ticked, or while unit 17.12's log has lines, the save carries `fight1714` (version 1); the sheet's own autosave (Phase 11 (Part K)) writes it as you play. Loading a save with an active kept fight writes the trunk's own hidden fight fields back (`#combatRoundNumber`, `#combatRoundLedger`, `#combatStance`, `#fullDefenseBonus`, `#fullDefenseRound`, `#voidPendingEffects`, `#voidInitSkirmish`, `setCombatActive(true)`) and redraws. It also wraps `setCombatActive()` (the fight ending hides the note).

## Revision 1 (14 December 2026)

[Release 17b revision board](https://claude.ai/artifact/2zPeaFqzqeyGX9sJUT1DeC). Card 5 fixes device check 32. Characters, Import and New clear the previous fight when there is no valid active fight to restore. That includes the Round ledger, stance, Full Defense, pending Void effects and called Raises. A saved log alone returns without a fight or banner.

The Log tab now supplies `FK1714-LOG-BACK` and the old-save check. Twelve new checks include saving and reopening the Kuni, returning to Kenji, Import, New, invalid data and a log without an active fight.

## Checks

`qa/fight-kept-harness.cjs` (27 checks, pinned in `qa/expected-checks.json`), phone 390 × 844 on the Mirumoto Kenji: saved into the Characters list, the page reloaded, opened from the list. Run with the QA
environment (Versions/CLAUDE.md): `node "qa/fight-kept-harness.cjs" [sheet.html]`. Checks marked `// guard` in
`../qa/build/harness-core-17b.cjs` must also pass with the unit removed.

Removal proof, the device round and qualification follow the grouped QA process and are recorded in the phase README
when run.
