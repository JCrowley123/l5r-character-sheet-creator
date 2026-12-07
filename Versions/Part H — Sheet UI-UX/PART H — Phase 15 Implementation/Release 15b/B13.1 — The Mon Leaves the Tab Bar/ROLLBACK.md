# Removing B13.1 (Release 15b)

B13.1 is one independently removable unit of Release 15b, group 5 (the browser print and the colophon): the Clan mon leaves the tab bar.

- **Marker:** `PART H PHASE 15.2.26`. The number is a marker only; the unit keeps its identifier. It depends on no other unit of the group.
- **Tag:** `TM26`.
- **Switch:** `TAB_BAR_MON_REMOVED_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999988-feat-no-tab-bar-mon.js`. Holds `TM26` (`installed`, `enabled()`, `install()`) and the switch; `install()` adds `tm26-on` to the body. |
| Stylesheet | `src/css/1173-no-tab-bar-mon.css`: `#clanMonColophon` not drawn (no media query). |
| Manifest | The two entries naming those files: the stylesheet after B13's, the script after B13's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `no-tab-bar-mon-seam` (a guarded `Object.assign`), right after B13's. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`, after B13's. |

It adds no save field and no storage key. Its names: `TAB_BAR_MON_REMOVED_ENABLED`, `TM26`, `tm26-on`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder.
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units of the group come off first, through the removal chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

With the later units off, the rebuild is exactly B13's build: 17,908,534 bytes, SHA-256 `d62605f8de342ec9abd70790e17e363f01127bc8d353cbe42eab5a1a4378538e`. `qa/test-removal.py` proves that rebuild, that B13 removed next gives B12.6's build (`77f6f686…02c9`) exactly, and that B13's remover runs with this unit kept.

**Switching it off instead:** set `TAB_BAR_MON_REMOVED_ENABLED = false`. The class is not added and the page is as before.

## Dependencies (declared)

- **Phase 9, Clan-Themed Look (Part H):** it owns `#clanMonColophon`; this unit's stylesheet hides it and the harness reads it (and Phase 9's own `hidden` attribute, which this unit leaves as it is). Phase 9's show and hide and the watermark are untouched. Phase 9's remover does not name this unit's surface, but removing Phase 9 first would leave this unit's harness reading an element that no longer exists: **remove this unit first**, or both together. Declared in Phase 9's `ROLLBACK.md`.
- **The other units of group 5: none.** This unit names none of them; each removes with the others kept (`qa/build/without-each.json`).

## Harnesses that follow this unit (declared, test-only)

None changed.
