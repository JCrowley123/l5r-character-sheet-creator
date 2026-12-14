# Remove Phase 4.5.35 Initiative Score

This release owns one script, one stylesheet, their two manifest entries and one guarded seam block. Removing it
removes the Initiative Score lines (Combat card, Quick Access, Quick's row) and the Set score field; Quick, Void and
the Initiative roll work exactly as before. Its two ledger entries ('Initiative', 'Initiative bonuses') live in the
trunk's round ledger, which is transient: nothing is saved in a character either way.

## Surgical removal (the method)

1. Copy the Phase 0 folder to a separate scratch directory (never the live tree; the remover refuses it).
2. From this folder: `python -B qa/remove-phase.py <absolute-scratch-folder> --dry-run`, and read the plan.
3. Run it without `--dry-run`, rebuild that copy with `build/recombine.py --verify`, and run the retained suites
   against the rebuilt HTML (`BUGFIX — Characters Screen Top Bar/qa/current-suite-runner.js`).
4. Apply the same removal to the working branch, delete this folder, and remove this release's entry from
   `QA — Removal Chain Registry/removal_chain.py`.

The remover deletes only `src/sheet/209.99999996-feat-initiative-score.js`, `src/css/59.999982-feat-initiative-score.css`,
their manifest entries and the `initiative-score-seam` block, and repins `expect_sha256`; it refuses on any leftover
`IS4535`, `IS4535UI`, `INITIATIVE_SCORE_ENABLED`, `is4535…` id or `is4535-` class in a retained source. With nothing later
present, `--expect-sha 8a7d72fc1d8cac7a63be96157ebe814c91bd48ce54f0ce99e89c103c25b3cfae` requires the exact pre-release
build: **3,740,458 bytes** (Phase 4.5.33's device correction, branch `claude/phase-4-5-33-device-correction`).

## Dependencies (declared)

- **On Feature 4.5.33 (guarded):** Quick's bonus reaches the score through 4.5.33's Initiative modifier (source
  `quick`), and the score is written on Quick's row (`VI4533.rows`, `.vi4533-row`). Without 4.5.33 there is no Quick
  and no line on its row; the roll, Void's +10, Center's +10 and a typed total still make the score (measured: the
  pinned variant "Quick entries switched off" fails only the Quick checks). Feature 4.5.33 gains a reader, not a
  dependent: removing 4.5.33 means removing this release first (the removal chain does so), and 4.5.33's row works as
  before without it (its own harness, 44/44, on the build with and without this release).
- **On the trunk:** `rollWithModifiers`, `refreshAllAdvConfigControls`, `renderCombatRoundUI` and
  `renderQuickAccessPanel` (wrapped; each wrapper keeps the previous binding and calls it), the round ledger
  (`getRoundLedger`, `recordRoundSpend`, `clearRoundSpend`), `getPreRollModifiers`, `makeRollContext`, `ROLL_KINDS`,
  `getTraitValueByName`, `#f_initiative`, `#qaInitiativeValue`, and `#rollModalOverlay` / `#rollTotalDisplay` (watched
  to follow dice the player re-keeps before closing the roll).

The removal chain registry gained one entry, at its end.

## Depended on by (Release 6a)

- **BUGFIX — Typed Initiative Is the Dice:** replaces `IS4535.set`, wraps `IS4535UI.line` and labels `#is4535Input`
  (guarded). Remove it first.

## Release 15b B12.3 — screen instructions stay on screen (7 December 2026)

**A later unit now keeps one of this release's sentences off the paper.** Release 15b B12.3 (`Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B12.3 — Screen Instructions Stay on Screen/`), on the owner's approval of group 5's card "b12hints", takes the Initiative line's "Roll Initiative, or type the total you rolled." off the printed sheet. Its fragment marks `.is4535-detail` with `si21-hint` between the browser's beforeprint and afterprint, only while the element's words are exactly that sentence (with a score set, the same element holds the score's arithmetic, which prints); its stylesheet hides the mark on paper under `body.si21-on`. It calls nothing here; the screen is unchanged. This release's remover finds `is4535-detail` in B12.3's fragment and stylesheet, so it refuses while B12.3 is present: **remove B12.3 first**; the removal chain does this in order. This release's harness needed no change.

## Checks made conditional by Phase 17 (Part H), release 17b (14 December 2026)

- `qa/initiative-score-harness.js`, `IS-NOTHING-SAVED`: with unit 17.14 (the fight kept) in the build, the save carries the fight under its own key (`fight1714`: the Round, its ledger and stance) while In a fight is ticked, and this harness rolls initiative in a fight, which is part of that Round. The check sets that one key aside (`FK1714.KEY`) and still requires the rest of the save to be unchanged. Without 17.14 the whole save is compared as before. Counts unchanged.
