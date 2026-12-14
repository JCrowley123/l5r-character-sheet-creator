# Removing 17.8 — Raises Before the Roll

17.8 is one independently removable unit of Phase 17 (Part H), the Combat tab: Raises and manoeuvres chosen in a weapon attack's roll window, capped by the Void Ring.

- **Marker:** `PART H PHASE 17.8`.
- **Tag:** `RA178`.
- **Switch:** `RAISES_ENABLED`.

## What it owns

| Kind | Item |
|---|---|
| Fragment | `src/sheet/209.9999999999999999999999208-feat-raises.js`. Holds `RA178` and the switch `RAISES_ENABLED`. |
| Stylesheet | `src/css/1188-raises.css` (every rule under `html body.ra178-on`). |
| Manifest | The entries naming those files, after the previous unit's. |
| Shared block | `src/sheet/210-test-seam-and-init.js`, block `raises-seam` (a guarded `Object.assign`), before the Init line. |
| Registry | Its `CHAIN` entry in `QA — Removal Chain Registry/removal_chain.py`. |

It adds no save field and no storage key. Its names: `RAISES_ENABLED`, `RA178`, `ra178-on`, the `ra178-*` classes; the provider id `"raises"`; `RA178.last`, `context.raises178`.

## How to remove it

1. Copy the Phase 0 tree to an external scratch folder (never the live tree).
2. From this folder, run `python -B qa/remove-phase.py <scratch copy>` (later units come off first, through the removal
   chain registry).
3. Run the scratch copy's `build/recombine.py --verify`.

**Switching it off instead:** set `RAISES_ENABLED = false` in its fragment. Nothing installs and the sheet is as before, except as noted under Dependencies.

## Dependencies (declared)

- **Trunk:** `#ring_void`, `ROLL_KINDS`, `#rollPreviewBody`.

**What it needs from other removable work:**

- Feature 4.5.15 (Part I), the roll declaration registry (`RD4515`): without it this unit installs nothing.

**Who depends on this unit:**

- 17.9 reads `RA178.last` (guarded): without 17.8 the result shows Hit or Miss with no Raises line.
- 17.14 (release 17b) keeps `RA178.last`'s called Raises with a kept fight and puts them back (guarded): without 17.8 the fight is kept without them.

## Checks in other phases' harnesses made conditional on this unit (declared)

Each asks the seam whether this unit is installed (`window.__L5R_TEST__.RA178`); if not, it runs exactly as before. None
is relaxed: the provider list must still be exactly the expected one, with this unit's `raises` set aside as the older
providers already are.

| Harness | Check | With this unit installed |
|---|---|---|
| Feature 4.5.15 (Part I), `roll-declarations-harness.js` | `RD-NO-PRODUCTION-PROVIDER` | `raises` is set aside from the provider list |
| Feature 4.5.16 (Part I), `heart-vengeance-harness.js` | its provider-list check | `raises` is set aside from the provider list |
