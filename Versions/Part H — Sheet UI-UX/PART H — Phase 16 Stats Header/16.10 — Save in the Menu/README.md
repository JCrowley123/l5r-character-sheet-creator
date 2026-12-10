# 16.10 — Save in the Menu

Phase 16 (Part H), the stats header (step 2 after Phase 15), unit 16.10: approved by the owner on 10 December 2026 (the device-round fixes board, cards 2 and 3, answered 10 December 2026).
Release: 16a (the header). Marker `PART H PHASE 16.10`, switch `SAVE_IN_MENU_ENABLED`.

## What the player sees

Save leaves the header for the top of the ⋯ menu, on phones and laptops alike: the name's row keeps Characters, ⋯, Manage/Done and the 記 seal, so a long name has room (with 16.1's shrink to fit, about 26 letters on a phone). A brand-new blank sheet, with no characters saved yet, saves itself the first time the player changes it, one autosave pause later (1.2 seconds), as "Create New Character" would; from then on the sheet's autosave follows it. The seal stamps on every save, a pressed Save and an autosave alike, so the player can see the sheet has saved.

## How it is built

Installed from Phase 11 (Part K)'s toolbar hook, once Phase 12.8 (Part K) has built its ⋯ menu. `#btnSave` itself is moved (not copied) to the top of `#pm128Menu` and given the menu items' role and classes, so its listeners, the trunk's `saveCharacter()` and every wrapper on it keep working; the menu's own click handler closes the menu. The first save: a capture listener on input, change, click and contextmenu notes a person's own change (`event.isTrusted`; a change made by code never counts) while the sheet is fresh and no character is open. Fresh means nothing loaded or imported over it since it opened (`applyData` is wrapped to clear the flag; `resetToBaseline` to set it again). 1.2 seconds later, if the sheet differs from the untouched one and the characters list is empty, it calls `saveCharacter(true)` with the trunk's `setStatus()` wrapped for that one call so its "Saved …" message is held back (the seal says it) and whatever the status line already shows is left as it was; any other message, a failed save's included, still shows. The seal: `CL11.write` is wrapped so each successful autosave write calls the trunk's `stampSeal()`.

## Checks

`qa/save-in-menu-harness.cjs` (23 checks, pinned in `qa/expected-checks.json`), phone 390 × 844 and
laptop 1440 × 1000 on Release 15a A03's dense test character. Run with the QA environment (Versions/CLAUDE.md):
`node "qa/save-in-menu-harness.cjs" [sheet.html]`. The phase's light check (`../qa/build/light.cjs`) covers units 16.1-16.7 together.

Removal proof, the group QA, the device round and qualification follow the grouped QA process and are recorded in
the phase README when run.
