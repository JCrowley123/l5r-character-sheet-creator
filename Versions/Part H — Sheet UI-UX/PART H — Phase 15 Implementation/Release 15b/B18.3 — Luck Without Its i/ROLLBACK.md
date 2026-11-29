# Removing B18.3 (Release 15b)

B18.3 is one independently removable unit of Release 15b, built on B18.2, B18.1 and B18 (one name per button job, round 3): Luck without its i.

- **Marker:** `PART H PHASE 15.2.10.3`. The number is a marker only; the unit keeps its identifier.
- **Tag:** `LI15`.
- **Switch:** `LUCK_WITHOUT_I_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.99999999999999999995-feat-luck-without-i.js`. Holds `LI15` and the switch; it wraps Phase 4.54's `R454.decorate` (Part I) by property, outermost, to mark Luck's Reset as already considered. |
| Manifest | The one entry naming that file, right after B18.2's script. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `luck-without-i-seam` (a guarded `Object.assign`), right after B18.2's. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`, after B18.2's. |

No stylesheet, deliberately: it draws nothing. It adds no save field, no storage key, no element and no class. On Luck's Reset it sets Phase 4.54's own `data-ux-info="skip"`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder.
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (B18.4 comes off first: `removal_chain.strip_later` does that).
3. Run the scratch copy's `build/recombine.py --verify`.

The rebuild is exactly the group's tip as the owner checked it on the iPhone and the laptop (B18, B18.1, B18.2): 17,813,266 bytes, SHA-256 `56b280e2c99ef956195b30b6da259bdb415cf17e08b92e2ca960ef8f6b44aab1`. `qa/test-removal.py` proves that rebuild, that B18.2 removed next gives B18 + B18.1 exactly (`a85cb648…c429`), and that B18.2 can be removed with this unit kept.

**Switching it off instead:** set `LUCK_WITHOUT_I_ENABLED = false`. Nothing is wrapped and Luck's i is drawn again.

## Dependencies (declared)

- **Phase 4.5.4, Configuration UX Pass (Part I), soft:** its `R454.decorate` is what draws Luck's i, and the only thing this unit wraps. The wrap is guarded (`typeof R454 === 'object'`), so without that release this unit does nothing. That release's remover does not name this unit's file (`qa/surface-hits.log`: no older remover names it), so it can still be removed; remove B18.3 first all the same, as the chain does.
- **Phase 4.5 (Part I):** Luck's row (`.adv-config-luck-controls`, `.adv-config-reset-session`) is read by its classes. Not a removable feature's surface the other way: Phase 4.5's remover does not name this unit.
- **Release 15a A04 (one information pattern), soft:** with A04, Phase 4.54's i is moved out of Luck's Reset; without it, the i sits inside the Reset. This unit marks the Reset before either happens, so Luck has no i in both cases, and takes away one drawn before it was installed in either place.
- **B18 (one name per button job):** B18 heads Luck's i window "Reset" (its `HEADINGS` table) and names the i "Luck information". With B18.3 there is no such i; B18's table entry is then unused and harmless. B18 does not depend on this unit, nor this unit on B18.

## Harnesses that follow this unit (declared)

Changed so they keep their ids and counts with this unit present or removed (each reads `window.__L5R_TEST__.LI15`):

| Unit | Harness | Checks |
|---|---|---|
| Release 15b B18 | `qa/button-names-harness.js` | `BN-I-WINDOW-HEADING-PHONE` (opens the window by `R454.show` when Luck has no i), `BN-INFO-PHONE` (no i on Luck's card) |
| Release 15b B18.2 | `qa/info-row-end-harness.js` | its list of moved i's leaves Luck out; `IE-STILL-OPENS-PHONE` opens Dark Paragon's i |

Both pass with this unit and without it (35/35, 11/11: `qa/light/tip-own/`, `qa/light/without-b183/`). Found by reading which harnesses use Luck's i, then confirmed by running every harness of the live suite on the tip (213/213, 7,562/7,562: no other harness reads it). Reciprocal notes in B18's and B18.2's ROLLBACK.

## This unit's harness with B18 removed (29 November 2026)

Found by the group's qualification pre-run (`../B18 — One Name per Button Job/qa/qualify/pre-run-group-removal.log`): with B18 removed and this unit kept, `LI-RESET-KEPT-PHONE` expected B18's spoken name for Luck's Reset (“Reset Luck for a new session”); without B18 the button is heard by its own words. Now either is accepted; the word is still compared with Kharmic Tie's Reset and the hover line is checked as before. The unit itself does not depend on B18. The harness now finds its controls either way, with the same ids and count, and passes with B18 removed, on the tip and with all of Release 15a removed.
