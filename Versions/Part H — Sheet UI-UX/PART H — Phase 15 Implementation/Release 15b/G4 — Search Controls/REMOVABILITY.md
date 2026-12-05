# Release 15b group 4: removability double-check (5 December 2026)

The owner accepted all four units after the device round, but asked for one more check first. Their words are recorded verbatim in `DEVICE-CHECKS.md`: double-check that any and all of the units can be removed cleanly and surgically, especially the filter units, because they may want to remove some of them later.

## The answer

**Yes.** Any of the four units can be removed on its own, or together with any of the others, in any order, with one exception that was declared up front:

- **B07 and B19.** B07's "Filters" button sits inside B19's bar, so B19 can only come out after B07, or together with it. B19's own remover refuses while B07 is still there, and writes nothing.
- **The filter units have no such tie.** B07 ("Filters" in the bar), B08 (More filters) and B08.1 (All, Clans or Families) are independent of each other. Any one, any two or all three can come out, and everything left keeps working.
- **None of the four adds a save field or a storage key**, so removing one does not touch any saved character.

## What was checked

### 1. Every combination, in every order

`qa/removal-matrix.py`, with its results in `qa/removal-matrix.out` and `qa/removal-matrix.json`.

The checks ran on scratch copies of the group's Phase 0 tree at `HEAD` `8ee6e5c0`, never on the live tree. Each step ran the unit's own `qa/remove-phase.py` and then `build/recombine.py --verify`, exactly as each unit's `ROLLBACK.md` says.

- **34 removal orders over 11 combinations.** These are all the combinations the B07-before-B19 rule allows.
- **5 refusals, every one of them B19 while B07 was still present.** Each refusal wrote nothing to the tree.
- **The order never mattered.** Every order of the same removals left the same tree, file for file and byte for byte, across `src/`, `build/` and the built page.
- **Combinations that match an earlier stage gave that stage's committed tree exactly**, including the manifest and the shared seam file.
- **All four removed gives the live app exactly.** That is `main` `c9e3e90b`, page `598a70f0…`, 17,849,809 bytes, reached the same way from 12 different orders.
- **No leftovers, and nothing kept was disturbed.** In every result, no removed unit left its marker, tag or names anywhere in `src/`, the manifest or the page. Every kept unit's own files were unchanged byte for byte, its block in the shared seam file was whole, and its marker was in the page.

| Removed | Kept | Orders | Page | Matches |
|---|---|---|---|---|
| nothing | B19, B07, B08, B08.1 | 1 | `8968c117…` 17,886,041 | the group (`HEAD`) |
| B07 | B19, B08, B08.1 | 1 | `dacc5a88…` 17,878,406 | never built (harnesses below) |
| B08 | B19, B07, B08.1 | 1 | `3ceaf586…` 17,877,307 | never built (harnesses below) |
| B08.1 | B19, B07, B08 | 1 | `90eb6d96…` 17,878,178 | B08's commit `6ac919f8` |
| B19 + B07 | B08, B08.1 | 1 | `957d1c9a…` 17,866,406 | never built (harnesses below) |
| B07 + B08 | B19, B08.1 | 2 | `e2993620…` 17,869,672 | never built (harnesses below) |
| B07 + B08.1 | B19, B08 | 2 | `f77666c9…` 17,870,543 | never built (harnesses below) |
| B08 + B08.1 | B19, B07 | 2 | `0bff9de7…` 17,869,444 | B07's commit `11c2cdec` |
| B19 + B07 + B08 | B08.1 | 3 | `d803b7d9…` 17,857,672 | never built (harnesses below) |
| B19 + B07 + B08.1 | B08 | 3 | `9119fbdc…` 17,858,543 | never built (harnesses below) |
| B07 + B08 + B08.1 | B19 | 6 | `2fc4e158…` 17,861,809 | B19's commit `92196353` |
| all four | none | 12 | `598a70f0…` 17,849,809 | `main` `c9e3e90b`, the live app |

### 2. The combinations never built before still work

`qa/combo-checks.py`, with its results in `qa/combo-checks.out` and `qa/combo-checks.json`.

Seven of the combinations above had never been built or tested. Each of them got two kinds of check:

- **Each kept unit's own harness**, which had to reach its pinned count.
- **The group's light set** (24 harnesses): the 23 suite harnesses that touch Search's page, plus Release 15a A03's page-wide layout harness. Each had to pass in full, with the same count it had on the group's build.

One browser job ran at a time.

| Removed | Kept | Own harnesses | Light set |
|---|---|---|---|
| B07 | B19, B08, B08.1 | B19 16/16, B08 18/18, B08.1 21/21 | 24/24, 742/742 |
| B19 + B07 | B08, B08.1 | B08 18/18, B08.1 21/21 | 24/24, 742/742 |
| B19 + B07 + B08 | B08.1 | B08.1 21/21 | 24/24, 742/742 |
| B19 + B07 + B08.1 | B08 | B08 18/18 | 24/24, 742/742 |
| B07 + B08 | B19, B08.1 | B19 16/16, B08.1 21/21 | 24/24, 742/742 |
| B07 + B08.1 | B19, B08 | B19 16/16, B08 18/18 | 24/24, 742/742 |
| B08 | B19, B07, B08.1 | B19 16/16, B07 17/17, B08.1 21/21 | 24/24, 742/742 |

**All seven passed** (`COMBINATIONS PASSED: 7 builds`). That is 18 own-harness runs and 168 light-set harness runs, with no failure.

The other five combinations were tested when they were built:
- the three earlier stages, at the build stage (each unit's README);
- the whole group, at the build stage and on its preview;
- the live app, which already runs as `main`.

The light set includes the older Search harnesses that B19 changed to "click whichever Back is on screen". They passed both with B19 and without it.

## Removing a unit for real, later

Each unit's `ROLLBACK.md` gives the source steps. In full, to remove unit X from the live sheet:

1. **Remove it from a copy.**
   1. Copy the Phase 0 tree to a scratch folder outside it.
   2. Run `python -B "<X's folder>/qa/remove-phase.py" <scratch copy>`.
   3. Run `python -B build/recombine.py --verify` inside the copy.

   The remover refuses the live tree, so it always works on a copy.
2. **Bring the result back.** Replace the live Phase 0 tree's `build/`, `src/` and `l5r-character-sheet.html` with the copy's. They differ only by X:
   - X's two deleted fragments (its script and its stylesheet);
   - `build/manifest.json` and `src/sheet/210-test-seam-and-init.js`, edited;
   - the rebuilt page.
3. **Delete X's folder** under `Release 15b/`.
4. **Delete X's entry** from `CHAIN` in `QA — Removal Chain Registry/removal_chain.py`. The registry stops with an error if a folder it lists is missing.
5. **Delete X's "Depended on by Release 15b X" paragraph** from each of these:
   - `PART K — Phase 14 Search/ROLLBACK.md`, for all four units;
   - `PART K — Phase 14.1 Search Facets/ROLLBACK.md`, for B07, B08 and B08.1;
   - B19's own `ROLLBACK.md`, for B07 only.
6. **Once group 4 has been qualified**, its suite runner will list X's harness and count. Delete that line too.
7. **Other harnesses need no change.** The ones that follow X are B19's (follows B07) and B07's (follows B08), plus the older Search harnesses that B19 changed. Each checks whether X is installed, keeps its count, and passed in every combination above.

**Order:** B07 before B19. There is no other ordering rule within the group.

**Turning a unit off instead:** each unit has a switch:
- `SEARCH_BAR_ENABLED` (B19);
- `SEARCH_BAR_FILTERS_ENABLED` (B07);
- `MORE_FILTERS_ENABLED` (B08);
- `CLANS_OR_FAMILIES_ENABLED` (B08.1).

Setting a switch to `false` turns the unit off but leaves its code in place. Switch B07 off whenever B19 is off. Switching B19 off while B07 stays on has not been checked.
