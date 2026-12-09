# B19.1 qualification (behaviour tier)

The owner's word, 9 December 2026: "Yes run B19.1's two full qualification passes". Group 5's procedure: the chain
(the unit's removal proof, the removal-chain registry's test, the pinned negative variants, the dependency check, the
4x CPU screen), then two full passes, each of which must pass first time. A failed stage is kept and investigated,
never re-run. The application qualified is `33ac9cd3…110ea`, 17,918,876 bytes (`qualified-sha256.txt`), commit
`c27910b9`. `main` has not moved since group 5 went live (`e7d8f06b`, records `0b905290`, then `d562107f`), so the
candidate needs no merge.

## Pinned before any run

- **Counts**, by arithmetic and by the recorded leaf lists (`flat-suite-runner.js --list`):
  - candidate **7,929** in 238 leaves (`candidate-list.json`): group 5's 7,913 in 237, plus B19.1's own harness (16);
  - retained **7,840** in 235 leaves (`retained-list.json`): the tree with B19.1 removed, which is group 5 as live
    (`616f88cb`), less the two live-site leaves (73 checks): group 5's nine harnesses (116) plus group 5's retained
    7,724;
  - the 4x CPU screen **211** leaves (`run-under-load.py --count`): group 5's 210 and B19.1's own harness.
- **Variants** (`variants.json`), written from the build's own evidence (`../without-unit.log` and the switch-off case
  of `../breakages.log`, both 13/16): the build without B19.1 and the switch-off build each fail exactly
  `KP-EACH-ROW-DRAWN-ONCE`, `KP-NO-LAYOUT-WHILE-TYPING` and `KP-SEAM`.
- **Dependencies** (`dependencies.py`): exit 1 with exactly the six hand-back END lines reported, as the build
  recorded (`../dependencies.log`; the A17 precedent).

## The keystroke check

Phase 14.1's (Part K) `F141-UI-KEYSTROKE-UNDER-50MS` is unchanged. The candidate is B19.1, the keystroke fix, so it is
held to every check with no allowance: in both full passes and in the 4x CPU screen, where the facets harness measures
it. The owner's ruling of 8 December 2026 (group 5's `keystroke-ruling.json`, "Go with your recommendation": a known
failure shared with the live build) is carried to the **retained run only**, which is group 5 as live, the build the
ruling was given for: there, and only there, that one check in that harness at exactly 43/44 may be the one failure.
`allowance-proof.py` shows the scope, opening no browser: **25/25** (`allowance-proof.log`).

## Trials before the chain (not stages)

- The baseline rebuilt exactly by removal (`verify-variants.py --dry-run`): 1 removed, `616f88cb` exactly
  (`pre-run-variants-dry-run.log`).
- The dependency check: passed, exactly the six hand-back END lines (`pre-run-dependencies.log`).
- The one variant discovery: both cases matched their pins, 13/16 each (`variants-discover.log`).

## Launch

`qualify-before-full.py` (stages, in order: `removal-final`, `chain-final`, `variants-final`, `dependencies`,
`under-load-final`; record `qualification-33ac9cd3.json`; launch log `qualify-launch.log`), then, only if every stage
passed, `run-final-twice.py 1` (`run-final-twice.log`, `final-run-1/`, `final-run-2/`).
