# Removing 16.3 — Quick Access Goes

16.3 is one independently removable unit of Phase 16 (Part H), the stats header: Quick Access leaves the screen while the header shows the same.

- **Marker:** `PART H PHASE 16.3`.
- **Tag:** `QG163`.
- **Switch:** `QUICK_ACCESS_GONE_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999993-feat-quick-access-goes.js`. Holds `QG163` and the switch `QUICK_ACCESS_GONE_ENABLED`. |
| Stylesheet | `src/css/1176-quick-access-goes.css` (every rule under `html body.qg163-on`). |
| Manifest | The entries naming those files, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `quick-access-goes-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds no save field and no storage key. Its names: `QUICK_ACCESS_GONE_ENABLED`, `QG163`, `qg163-on`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `QUICK_ACCESS_GONE_ENABLED = false` in its fragment. Nothing installs and the sheet is as before.

## Dependencies (declared)

- **Hard, on unit 16.1** (`SH161.installed`).
- **On Phase 2 (Part H)** (`#quickAccessToggleBtn`, `#quickAccessPanel`, `isQuickAccessPanelOpen()`, `closeQuickAccessPanel()`, all guarded): without Phase 2 this unit hides nothing and changes nothing. Declared in Phase 2's ROLLBACK.md as well.

**Who depends on this unit:**

- None.

## What lived in the Quick Access panel, and where it is now

| In the panel | Owner | Where it is now |
|---|---|---|
| Wounds, Armor TN, Initiative, Void, Spell slots (and the Bonus pool) | Phase 2 (Part H) | The header (16.1), every page |
| Initiative Score line | Feature 4.5.35 (Part I) | The header's Initiative (the Score once set) and the Combat card's own line |
| "+ the moon’s" on Void | the Lord Moon's Curse fix | The header's Void (16.1) and the Void card |
| Net wound penalty i | Release 15b A14 | The i on the Combat page's Wounds line (A14 puts one there as well) |
| Armor TN breakdown i | Release 15b B04 | The Combat card's own TN i, which shows the same breakdown |
| Blind note under Armor TN | Feature 4.5.34 (Part I) | The Combat card's line under Base TN |
| Session Resources (Luck, Kharmic Tie uses) | Phase 4.5 (Part I) | Each entry's own row on Adv & Disadv (its pips and Reset); Unlucky's uses (4.5.7) likewise |

The layers that place or style the button and panel (Release 15a A02's corner placement, 1128-floating-strip.css; the app bar's clearance, 59.999983-feat-app-bar.css; Phase 2's own styles) are unchanged and simply have nothing to show. The corner on the bottom left is empty.

## Checks in other phases' harnesses made conditional on this unit (declared)

Each check below pressed Quick Access open. Each now asks the seam whether this unit is installed (`window.__L5R_TEST__.QG163.installed`). If it is, the check holds the new state exactly: Quick Access's button and panel not drawn, and the same information where it now lives. If it is not, the check runs exactly as before. None is relaxed, and each passes both with this unit in the build and with it removed.

| Harness | Checks | With this unit installed, the check requires |
|---|---|---|
| Release 15a A02, `floating-strip-harness.js` | `QA-OPENS-UPWARD`, `QA-PANEL-BESIDE-BUTTON`, `QA-CLOSES`, `SMALL-PHONE-CLEAR` (both phone sizes), `OVERLAYS-ABOVE` | button and panel not drawn, the panel closed (also after Escape), the header drawn, nothing in the bottom-left corner; the small-phone sweep unchanged; the Characters screen covers the dice and the stats header (two things, as before) |
| Release 15b A14, `net-wound-harness.js` | `WP-QA-NET-AND-I-PHONE` | Quick Access not drawn, the header's Wounds reads "Nicked", and the Combat Wounds line's i opens the same Nicked window |
| Release 15b B04, `armor-tn-harness.js` | `AT-QA-I-PHONE`, `AT-QA-WINDOW-PHONE`, `AT-SIGHTED-ARMOR-AND-STANCE-PHONE`, `AT-QA-WINDOW-DESKTOP` | Quick Access not drawn, the header's Armor TN equal to Current TN, and the same breakdown rows in the Combat card's own window |
| Release 15b B18, `button-names-harness.js` | `BN-INFO-PHONE` | the Armor TN i keeps its name "Armor TN information"; it and the Quick Access button are not drawn |
| Phase 11.3 (Part K), `appbar-harness.js` | `AB-QUICK-ACCESS-CLEAR` | Quick Access not drawn after the click, and the stats header clear of the app bar |
