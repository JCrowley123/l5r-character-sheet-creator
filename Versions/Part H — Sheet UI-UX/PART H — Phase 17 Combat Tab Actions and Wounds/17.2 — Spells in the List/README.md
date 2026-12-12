# 17.2 — Spells in the List

Phase 17 (Part H), the Combat tab (step 3 after Phase 15), unit 17.2: approved by the owner on 12 December 2026 (the step 3 board, round 1 card 3).
Release: 17a (actions). Marker `PART H PHASE 17.2`, switch `SPELLS_IN_LIST_ENABLED`.

## What the player sees

A caster's spells in the Actions card, each a Complex action with a Cast button, after the weapons and before Use a Skill. The line under each name gives the Element, Mastery and "uses a slot" (Maho: "no spell slot"). With more than five spells, only the ones marked Memorised are listed, then "All spells ›", which opens the Techniques page.

## How it is built

One provider registered with 17.1 (`group: 'complex'`, before Use a Skill). Cast presses the spell entry's own Cast button on the Techniques page, so casting is exactly today's (the same slot and Ring questions). The list follows `#techList` through a MutationObserver and its input and change events.

## Checks

`qa/spells-in-list-harness.cjs` (6 checks, pinned in `qa/expected-checks.json`), phone 390 × 844 on Release 15a A03's dense test character (a Kuni Shugenja with spells). Run with the QA
environment (Versions/CLAUDE.md): `node "qa/spells-in-list-harness.cjs" [sheet.html]`. Checks marked `// guard` in
`../qa/build/harness-core.cjs` must also pass with the unit removed.

Removal proof, the device round and qualification follow the grouped QA process and are recorded in the phase README
when run.
