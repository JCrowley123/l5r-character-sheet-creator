# Release 15b group 5 (B12 to B12.6, B13, B13.1): negative-variant pins, prepared before any run

7 December 2026 (Claude), on the owner's word after the device round: "I am happy to move to the qualify part and then the go live". **Behaviour tier**, as group 4: the print layout and the tab bar.

Frozen candidate `616f88cbb8e499f62d67b57ccb2a238993a52d7c64026e13a88a61516fc547fb`, 17,910,439 bytes, on `claude/release-15b-g5-build` (the build the owner checked on the previews). Every exact failed-check id is in `variants.json`.

## Baselines

Each unit's baseline is the stage before it, rebuilt from the frozen candidate by the removal chain and checked against its hash in `qa/build/stages.json`. `--dry-run` rebuilt all nine exactly (stage 0 is group 4 as live, `099e5041…24fb`, 17,887,824 bytes; stage 8 is B13, `d62605f8…538e`, 17,908,534 bytes).

## Cases and predictions

18 cases: the nine baselines, and each unit's kill switch turned off on the frozen candidate (`--dry-run`: all nine edits unique). Every prediction is the unit's own `qa/without-unit.log` from the build (the unit removed alone): with the switch off the unit's body class is never set, so its stylesheet's rules match nothing, which is the same effect on paper and screen as the unit being absent; its `*-INSTALLED` check fails either way (the seam reports it not installed, or not there).

| Unit | Pinned failures | of |
|---|---:|---:|
| B12 | 8 | 14 |
| B12.1 | 10 | 20 |
| B12.2 | 7 | 13 |
| B12.3 | 4 | 13 |
| B12.4 | 4 | 11 |
| B12.5 | 8 | 12 |
| B12.6 | 4 | 11 |
| B13 | 5 | 10 |
| B13.1 | 3 | 12 |

The same list is pinned for the unit's baseline and for its switch off.

## Discovery (trials, not qualification stages)

1. **First discovery** (`variants-discover.log`, `variants-discover-616f88cb/`): all nine baselines and three switch-offs (B12.3, B13, B13.1) matched. The other six switch-offs (B12, B12.1, B12.2, B12.4, B12.5, B12.6) failed only their `*-INSTALLED` check.
2. **Cause: the group's shared test helper, not the sheet.** `qa/build/print-lib.cjs`'s `withoutClass` took the unit's body class off for one reading and then always added it back, even when the sheet never had it. With a switch off, the first such reading turned the unit on, and every later print reading then tested the harness's class rather than the sheet's. The switch itself works: `*-INSTALLED` failed in every case, and with the unit removed the baselines failed as predicted. Of the three that matched first time, B13's harness never calls `withoutClass`; why B12.3's and B13.1's were unaffected was not traced (B12.3's class does nothing without the marks its fragment sets at print time), and all three are re-checked with the corrected helper in the third discovery.
3. **Correction (test only, before any stage):** `withoutClass` puts the class back only if the sheet had it. With the unit installed nothing changes. The nine own harnesses on the candidate with the corrected helper: **116/116** (`qa/own-g5-helper-fix.out`).
4. **Second discovery**, the six switch-offs with the corrected helper (`variants-discover-2.log`, `variants-discover-616f88cb-2-switches/`): **all six matched their predicted pins.**
5. **Third discovery**, the other twelve cases with the corrected helper (`variants-discover-3.log`, `variants-discover-616f88cb-3-rest/`): **all twelve matched.**

No pin was changed: every case now matches the prediction written from the build's evidence.
