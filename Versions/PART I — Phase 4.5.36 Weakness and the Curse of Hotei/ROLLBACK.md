# Remove PART I — Phase 4.5.36 Weakness and the Curse of Hotei

Set `WEAKNESS_HOTEI_ENABLED` (in `src/sheet/209.9999999999-feat-weakness-hotei.js`) to `false` and reload: Weakness is
a plain entry again (no pick, nothing lowered), Hotei's row shows Feature 4.5.11's "not yet automated" note and the
Void card has no two-point spend. Saves are untouched (a Weakness row keeps its `traitPick` setting).

## Surgical removal

| Location | Owned item |
|---|---|
| `src/sheet/209.9999999999-feat-weakness-hotei.js` | whole fragment and its `build/manifest.json` entry |
| `src/css/59.9999891-feat-weakness-hotei.css` | whole stylesheet and its manifest entry |
| `src/sheet/080-identity-build-ui.js` | `weakness-trait-roll` |
| `src/sheet/110-modals-trackers.js` | `weakness-rings`, `weakness-insight`, `weakness-tn-initiative`, `weakness-initiative-roll` |
| `src/sheet/120-persistence.js` | `weakness-save` |
| `src/sheet/210-test-seam-and-init.js` | `weakness-hotei-seam` |

Each block begins `// PART I PHASE 4.5.36 BEGIN <slug>` and ends `// END WEAK4536 <slug>`.

1. Copy the Phase 0 folder to a scratch directory (the remover refuses the live tree).
2. Remove later releases first, newest first (`QA — Removal Chain Registry/removal_chain.py`).
3. `python -B qa/remove-phase.py <scratch> --dry-run`, inspect, then run it without `--dry-run`. With no later
   releases present, add `--expect-sha 820443923217991eeafa8907ff6ac82bdcaa522b6b04b2f9134096820ff09777`
   (BUGFIX — Gift of the Lady per School and Imperial Histories Volumes, 3,912,042 bytes).
4. Rebuild with `build/recombine.py --verify` and run the Gift of the Lady fix's suite (5,466). Then apply the same
   removal to the working branch, delete this layer's entry from `CHAIN`, and delete this folder.

The switch-guarded lines in Feature 4.5.11's and 4.5.12's harnesses (README, "Retained test changes") can stay:
without this layer they assert the original expectations. Their pre-change copies are in `originals/`.

## Dependencies

- **Feature 4.5.2 (Disadvantage configuration, `D45`)** installs the Weakness pick; without it Weakness is a plain
  entry and nothing is lowered.
- **Feature 4.5.11 (Seven Fortunes' Curse, `F4511`)** owns the Hotei row; without it the Void card offers nothing.
- **Feature 4.5.33 (`VI4533`)**: Momoku closes the two-point spend as it closes the whole card (read guarded).
- **Feature 4.5.12 (Bishamon), 4.5.29 (Bad Health), 4.5.31 (Blind)** read the lowered values through the trunk; no
  edit to any of them.

- **Release 15a A04 — One Information Pattern** (7 November 2026, `Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/A04 — One Information Pattern/`) folds this phase's `.hotei4536-note` behind Hotei's row i, word for word. It calls nothing here. This phase's remover matches `hotei4536-` as its surface, so it refuses while A04 is present: remove A04 first (the removal chain does so in order). No edit to this phase's fragment is required.

## Release 15b B04 — one Armor TN breakdown (20 November 2026)

**A later unit now reads this release.** Release 15b B04 (`Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B04 — One Armor TN Breakdown/`) calls `weakness4536Reflexes` (guarded) to say in its Armor TN breakdown that Weakness lowered Reflexes. This release's remover matches `weakness4536…` as its surface, so it refuses while B04 is present: **remove B04 first**; the removal chain does this in order.

## Release 15b B12.3 — screen instructions stay on screen (7 December 2026)

**A later unit now keeps one of this release's notes off the paper.** Release 15b B12.3 (`Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B12.3 — Screen Instructions Stay on Screen/`), on the owner's approval of group 5's card "b12hints", takes Hotei's row note about its Void button (`.hotei4536-note`, "Void card: … takes 2 points at once; tap a blank pip to give both back.") off the printed sheet, from its stylesheet under `body.si21-on`. It calls nothing here; the screen is unchanged, and Hotei's own line still prints. This release's remover finds `hotei4536-` in B12.3's stylesheet, so it refuses while B12.3 is present: **remove B12.3 first**; the removal chain does this in order. This release's harness needed no change.
