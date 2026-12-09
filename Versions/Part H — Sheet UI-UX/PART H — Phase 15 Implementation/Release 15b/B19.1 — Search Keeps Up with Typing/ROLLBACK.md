# Rollback — Release 15b · B19.1 — Search Keeps Up with Typing

B19.1 is one independently removable unit: the Search keystroke-speed fix, step 1 of the order agreed after Phase 15 (9 December 2026). Marker `PART H PHASE 15.2.15.1`, tag `KP151`. Nothing on screen changes and nothing is saved, so removing it changes no character and no screen; Search goes back to doing the extra work per keystroke.

## Surgical removal (the method)

Run the unit's own remover against a **scratch copy** of the Phase 0 tree (it refuses the live tree), then rebuild:

```
python qa/remove-phase.py <scratch Phase 0 tree> --expect-sha 616f88cbb8e499f62d67b57ccb2a238993a52d7c64026e13a88a61516fc547fb
python <scratch Phase 0 tree>/build/recombine.py --verify
```

With nothing built after it, the rebuild is the build before this unit (B13.1, live since 9 December), byte for byte: `616f88cbb8e499f62d67b57ccb2a238993a52d7c64026e13a88a61516fc547fb`, 17,910,439 bytes. Measured by `qa/test-removal.py` (`qa/removal.log`). If later units have been built, remove them first; the removal chain registry (`QA — Removal Chain Registry/removal_chain.py`) does so newest first.

The remover deletes:

| What | Where |
|---|---|
| The unit's fragment | `src/sheet/209.9999999999999999999989-feat-search-keeps-pace.js` (the switch `SEARCH_KEEPS_PACE_ENABLED` and `KP151`) |
| Its manifest entry | `build/manifest.json`, the entry after B13.1's; `expect_sha256` set to the rebuild's hash |
| Block `keeps-pace-list` | `src/sheet/209.99999992-feat-search-page.js` (Phase 14, Part K), the first lines of `renderList`: the list is left undrawn when the filters page draws it in the same draw. Its END line hands the lines after it back to Phase 14 (`// PART K PHASE 14 (continued)`). |
| Block `keeps-pace-drawn` | `src/sheet/209.999999991-feat-search-facet-page.js` (Phase 14.1, Part K), before `refresh()`: notes whether the filters page drew the list. Hands back to Phase 14.1. |
| Block `keeps-pace-plan` | the same file, in the filters page's `render` wrapper before the draw: asks Search's page to leave the list when a known filter is chosen and the filters bar is shown. Hands back to Phase 14.1. |
| Block `keeps-pace-check` | the same file, after `refresh()`: where the list was left and the filters page did not draw it, Search's page draws it as before. Hands back to Phase 14.1. |
| Block `keeps-pace-top` | `src/sheet/209.999999999999999999994-feat-search-bar.js` (B19), in the box's input listener: the results are moved to their top only when they are not there already. Hands back to B19 (`// PART H PHASE 15.2.15 (continued)`). |
| Block `keeps-pace-measure` | the same file, before `api.install`: the panel found is kept; during a draw the bar's measuring waits for the next frame unless the bar, Search's page or the panel is new, or the panel has just been resized, hidden or shown. Hands back to B19. |
| Block `keeps-pace-seam` | `src/sheet/210-test-seam-and-init.js`, after B13.1's seam block: puts `KP151` and the switch on the test seam. |

No line inside a block names another unit's marker; the remover refuses a foreign or nested marker inside a block, a missing block, and an END line whose hand-back is not the declared one.

**Switching it off instead:** set `SEARCH_KEEPS_PACE_ENABLED = false`. Every block then does what the code did before: the list is drawn by Search's page and again by the filters page, the bar looks for its panel and measures during every draw, and the results are moved to their top on every key. Measured by `qa/breakages.py` (`switch-off`): the own harness fails exactly the checks the build without the unit fails.

## Dependencies (declared)

- **Phase 14, Search (Part K), hard:** block `keeps-pace-list` sits in Phase 14's `renderList`, and the other blocks call `SEARCHPAGE14.state()`. Phase 14's remover refuses while this unit's marker is in its fragment ("foreign marker in owned fragment"): remove this unit first. Declared in Phase 14's `ROLLBACK.md`.
- **Phase 14.1, Search Facets (Part K), hard:** three blocks sit in the filters page and call `FACETS141.has`; the plan block repeats `refresh()`'s own test (a new category clears the filters; only a shown bar draws). Phase 14.1's remover refuses while this unit's marker is in its fragment: remove this unit first. Declared in Phase 14.1's `ROLLBACK.md`.
- **Release 15b B19, Search's Bar at the Top, hard:** two blocks sit in B19's fragment and rebind its `findScroller`, `fit` and `api.sync` by name. B19's remover refuses while this unit's marker is in its fragment (measured: `qa/test-removal.py`, `B19-REFUSES-WHILE-B19.1-IS-PRESENT`): remove this unit first. Declared in B19's `ROLLBACK.md`.
- **Release 15b B13.1, none:** B13.1 is this unit's predecessor in build order only. Its remover runs with this unit kept and the rebuild verifies (measured, `B13.1-ALONE-REMOVES-WITH-B19.1-KEPT`).
- **Phase 11 and BUGFIX — Characters Screen Top Bar, none by name:** Search scrolls inside their panel; this unit listens to that panel's scroll events (passive) to know whether the results are at their top.
- **Load order:** the unit's fragment loads after all three fragments its blocks sit in. `KP151` is declared with `var`, so a block that runs before the fragment has run reads it as absent (`typeof` gives `"undefined"`) and does what it did before; a `const` there would throw.

## Harnesses that follow this unit (declared, test-only)

None. No other harness was changed.
