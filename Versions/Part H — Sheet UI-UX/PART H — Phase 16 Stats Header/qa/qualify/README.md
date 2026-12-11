# Phase 16 qualification (releases 16a and 16b)

The owner's word, 11 December 2026: "start Phase 16's qualification now". This follows B19.1's procedure. First the
chain runs: the ten units' removal chain, the removal-chain registry's test, the pinned negative variants, the
dependency check, and the 4x CPU screen. Then two full passes run. Every stage must pass the first time. A failed stage
is kept and investigated, never re-run, and corrections need the owner's OK.

The application qualified is now `3d01ae23…10fdc5`, 18,015,070 bytes (`qualified-sha256.txt`), for chain 2. That is
the accepted build `2eef9d22` plus correction 1, the owner's choice after chain 1 failed (see Results). The branch is
`claude/step2-stats-header-build-9192e6`, with `main` (`9dd9497f`) merged in at `dedea1e5`. Going live stays a
fast-forward.

## Pinned before any run

- **Counts.** Each count is checked two ways: by arithmetic, and by the recorded test-file lists from
  `flat-suite-runner.js --list`.
  - **Candidate: 8,138 checks in 248 test files** (`candidate-list.json`). That is the ten units' own harnesses
    (209 checks: 16.1 34, 16.2 16, 16.3 10, 16.4 13, 16.5 8, 16.6 12, 16.7 7, 16.8 16, 16.10 23, 16.9 70) plus
    B19.1's 7,929 in 238.
  - **Retained: 7,856 checks in 236 test files** (`retained-list.json`). This is the tree with the ten units removed,
    which is B19.1 as live (`33ac9cd3`), less the two live-site test files (73 checks). It is B19.1's own harness
    (16) plus B19.1's retained 7,840.
  - **The 4x CPU screen: 221 test files** (`run-under-load.py --count`). That is B19.1's 211 plus the ten units' own
    harnesses. The Phase 16 names added to the screen's pattern pick no older test file that it did not already pick.
  - Phase 16 changed ten older harnesses: declared test-only terms or conditional checks, each recorded in its own
    ROLLBACK.md. Their counts are unchanged, and the candidate runner pins them with the units'
    (`changedHarnesses`).
- **No allowed failure** in either full pass or in the screen. B19.1, the keystroke fix, is live, so the owner's ruling
  of 8 December 2026 no longer applies to anything here.
- **Variants** (`variants.json`, `VARIANT-PINS.md`). There are two per unit: its baseline and its switch turned off.
  - The baseline is the frozen candidate with that unit and every later one removed by the removal chain. It must
    equal the stage `qa/build/chain.py` recorded before the unit: 16.1's is B19.1 as live.
  - The switch-off case is the frozen candidate with the unit's `*_ENABLED` constant set to false.
  - Each runs through the unit's own harness. Phase 16 kept no per-unit "without the unit" logs at build, so the pins
    are the one discovery's exact FAIL lists, written before the chain.
- **Dependencies** (`dependencies.py`, `dependencies-pins.json`). Phase 0's checker runs once per unit, with the names
  that unit's ROLLBACK.md lists. Each unit's exit code and every line reported outside its blocks must equal the pins
  from the one trial:
  - **16.1: exit 1, 14 lines.** These are 16.2's, 16.3's, 16.4's and 16.9's uses of `SH161`: the hard dependencies
    declared in both sides' ROLLBACK.md.
  - **16.10: exit 1, 4 lines.** These are 16.9's guarded use of `SV1610`: the soft dependency declared in both
    ROLLBACK.md files.
  - **Every other unit: exit 0.**

## Trials before the chain (not stages)

- **Every baseline rebuilt exactly by removal** (`verify-variants.py --dry-run`, `pre-run-variants-dry-run.log`).
  All 10 mutations are unique. 16.1 removes 10 units to reach `33ac9cd3`, and so on down to 16.9, which removes 1 to
  reach `b8a059a8`. Every baseline matched exactly.
- **The removal-chain registry's test:** 11 tests OK in 416 seconds.
- **The dependency check:** every unit matches its pin, exit 0 (`pre-run-dependencies.log`).
- **The one variant discovery** (`variants-discover.log`, `variants-discover-2eef9d22/`): all 20 cases fail, so each
  unit's harness notices its unit missing or switched off. The pins were written from it (`VARIANT-PINS.md`).
  - Five harnesses stop early on the build without their unit: 16.1, 16.4, 16.6, 16.9, and 16.10's baseline. Each
    stop is structural, either a seam object that is not there or 16.6's stance button that does not exist.
  - The harness core prints a stop as one uncounted `FAIL HARNESS-ERROR` line, and counts the unreached checks through
    `FAIL EXPECTED-IDS`. `verify-variants.py`'s `matches()` therefore expects exactly that: the FAIL lines, less that
    one line, equal passed-to-total, and a stop must come with `EXPECTED-IDS`. The units' harnesses are unchanged.

## Launch

First `qualify-before-full.py` runs the stages, in this order:

| Stage | What it runs |
|---|---|
| `removal-final` | Phase 16's own `qa/build/chain.py`: each unit removed newest first, every rebuild verified, all ten off byte-identical to B19.1 as live |
| `chain-final` | The registry's `test-chain.py` |
| `variants-final` | `verify-variants.py` |
| `dependencies` | `dependencies.py` |
| `under-load-final` | The 4x CPU screen |

That writes the record `qualification-2eef9d22.json` and the launch log `qualify-launch.log`. Then, only if every stage
passed, `run-final-twice.py 1` runs both full passes (`run-final-twice.log`, `final-run-1/`, `final-run-2/`).

## Results

### Chain 1 (`qualification-2eef9d22.json`): failed at the 4x CPU screen, 11 December 2026 (UTC)

| Stage | Result | Record |
|---|---|---|
| `removal-final` | 10 units removed newest first, every rebuild verified; all ten off byte-identical to `33ac9cd3` | `removal-final-2eef9d22.log` |
| `chain-final` | 11 tests OK | `chain-final-2eef9d22.log` |
| `variants-final` | every baseline exact; all 20 variants failed exactly their pinned checks | `variants-final-2eef9d22.log`, `negative-2eef9d22/` |
| `dependencies` | every unit matched its pin | `dependencies-2eef9d22.log` |
| `under-load-final` | **220/221** at CPU x4: A03's `compact-skills-harness.js` 36/37, `VALUES-KEPT` | `under-load-final-2eef9d22.log`, `under-load-final-2eef9d22/` |

The chain ran 01:04 to 02:38. The two full passes did not start. The failure is kept, and the stage is not re-run.
`VALUES-KEPT-INVESTIGATION.md` gives the cause and the two fixes put to the owner. In short: a test page's load through
the test seam does not end unit 16.10's "blank first sheet" state, so its first save fires mid-check. People are not
affected. A correction needs the owner's OK, and then a second chain under its own record name.

### Correction 1 (owner, 11 December 2026: "Fix 16.10's hook"), then chain 2

**What changed:** 16.10's own block in the test seam now wraps the seam's `applyData` to end the blank first sheet, as
16.10's real wrapper does. The build is `3d01ae23`.

**Pins changed:**
- `qualified-sha256.txt`.
- 16.9's variant baseline: stage 9, now `32c7cf61`, 17,981,314 bytes.

**Unchanged:** every count, list and other pin.

**Checks before chain 2** (`correction-1/`; the Phase 16 README has the table):
- The units' harnesses, A02 and the Manage button all pass.
- A03 passes 4 of 4 at CPU x4.
- The removal chain is exact, and 16.10 off gives stage 8 unchanged.
- picture-removed passes 6/6, and 16.10's harness 23/23, on stage 9.
- The dependencies match their pins.
- The 16.9 and 16.10 variants were rediscovered (`variants-discover-3d01ae23-2/`, log
  `correction-1/variants-discover-3d01ae23.log`): all four match their pins.

**The record:** chain 2 writes `qualification-3d01ae23.json`. Chain 1's record stays as it is.

### Chain 2 (11 December 2026, 10:17-11:58Z, build `3d01ae23`): failed at the 4x screen

**The stages:**
- `removal-final`, `chain-final`, `variants-final` and `dependencies` all passed.
- `under-load-final` passed 220 of 221. A03 passed 37/37. The one failure was 16.9's
  `CP169-FIRST-BLANK-SAVES-PICTURE`, 69/70.

**Not started:** the two full passes. The records (`qualification-3d01ae23.json` and the `*-3d01ae23` logs) are kept
and will not be re-run.

**The cause:** the check waits a fixed 2,200 ms for the first save. At 4x that save starts 1.25 to 2.21 seconds after
choosing, on chain 1's build as well. Chain 1 passed by a 9 ms margin, so correction 1 did not cause this. Measured in
`picture-save-investigation/`; the full account and both options are in `PICTURE-SAVE-INVESTIGATION.md`. Waiting for
the owner's choice.

### Correction 2 (owner, 11 December 2026: "Wait for the save"), then chain 3

**What changed (tests only):** `qa/build/harness-core.cjs` gained `untilSaved()`. Every check that expects a save now
waits for that save, up to 10 seconds, and never less than its earlier fixed wait. It then decides pass or fail exactly
as before. The checks changed:
- 16.10: `SV1610-AUTOSAVE-STAMPS-SEAL`, `SV1610-FIRST-BLANK-SAVES` and `SV1610-THEN-AUTOSAVE-FOLLOWS`.
- 16.9: `CP169-AUTOSAVED-WITH-CHARACTER`, `CP169-REMOVE`, the save before `CP169-RELOAD-SHOWS-IT`, and
  `CP169-FIRST-BLANK-SAVES-PICTURE`.

The checks that something is *not* saved keep their fixed waits.

**Unchanged:** the build is still `3d01ae23`, so every stage, pin and count stays the same. No device check is owed.

**Record names:** chain 3's records carry the chain's number, set in `qualified-chain.txt`. That gives
`qualification-3d01ae23-chain3.json`, `*-3d01ae23-chain3.log`, `under-load-final-3d01ae23-chain3/` and
`negative-3d01ae23-chain3/`. `qualify-before-full.py`, `run-final-twice.py` and `verify-variants.py` read it, and a
folder from an earlier chain is never reused.

**Checks before chain 3** (`correction-2/`):
- 16.10's harness passed 23/23 and 16.9's 70/70, once at x1, then three times (16.9) and twice (16.10) at CPU x4.
- The 16.9 and 16.10 variants were rediscovered (`variants-discover-3d01ae23-chain3-2/`, log
  `correction-2/variants-discover.log`). All four cases match their pins exactly, and both baselines are exact.

### Chain 3 (11 December 2026, 13:16-15:05Z, build `3d01ae23`): failed at the 4x screen

**The stages:**
- `removal-final`, `chain-final`, `variants-final` and `dependencies` all passed.
- `under-load-final` passed 220 of 221. 16.9 passed 70/70, A03 37/37. The one failure was Release 15b B08.1's
  `CF-KEYSTROKE-UNDER-50MS-LAPTOP`, 20/21: the first of six keys took 71 ms against a 50 ms limit
  (`[71,48.2,28.6,39.2,43.4,43]`).

**Not started:** the two full passes. The records (`qualification-3d01ae23-chain3.json` and the `*-3d01ae23-chain3`
logs and folders) are kept and will not be re-run.

**The cause:** the computer was busy. Tests 1 to 34 of the screen (13:43 to about 14:02Z) took 1.27 to 2.02 times as
long as in chain 2, B08.1's among them, and later tests matched chain 2. Timed afterwards on a quiet computer
(`keystroke-investigation/`, 18 runs, all 21/21), the slowest key takes about 20 ms on the live sheet `33ac9cd3` and on
`3d01ae23` alike. The full account and both options are in `KEYSTROKE-INVESTIGATION.md`. Waiting for the owner's choice.

### Chain 4 (owner, 11 December 2026: "Run 4 unchanged")

Nothing changes: the build is still `3d01ae23`, and every check, pin and count stays the same. `qualified-chain.txt` is
4, so chain 4's records carry `-chain4` and chain 3's stay as they are. The whole chain runs again from removal, then
both full passes if it passes.

### Chain 4 (11 December 2026, 16:08-19:56Z, build `3d01ae23`): passed. Phase 16 is qualified

Every stage passed the first time, and no failure was allowed anywhere. The record is `qualification-3d01ae23-chain4.json`
(`"passed": true`), and the whole run's output is `run-final-twice-3d01ae23-chain4.log`.

| Stage | Time (UTC) | Result |
|---|---|---|
| `removal-final` | 16:08-16:09 | All ten units removed newest first, every rebuild verified; all ten off BYTE-IDENTICAL to B19.1 as live (`33ac9cd3`) |
| `chain-final` | 16:09-16:16 | The registry's test: 11 tests OK in 435 seconds |
| `variants-final` | 16:16-16:27 | All 20 variants matched their pins; every baseline exact |
| `dependencies` | 16:27 | Every unit matches its pin |
| `under-load-final` | 16:27-17:41 | **221/221** at CPU x4: 16.10 23/23, 16.9 70/70, A03 37/37, B08.1 21/21 |
| Full pass 1 (`final-run-1/`) | 17:41-18:49 | Candidate **8,138/8,138** in 248 files (36.3 min); retained **7,856/7,856** in 236 (30.9 min) |
| Full pass 2 (`final-run-2/`) | 18:49-19:56 | Candidate **8,138/8,138** in 248 files (35.9 min); retained **7,856/7,856** in 236 (30.8 min) |

In both full passes the scratch build matched the frozen candidate, and removing the ten units restored `33ac9cd3`
exactly (17,918,876 bytes). Every count matches its pin. `full-launched.txt` (17:41:49Z) is the single-use lock, now
spent.

Going live is a fast-forward of `main` to this branch, on the owner's word only. `origin/main` (`9dd9497f`) is already
in the branch, so nothing needs merging, and the qualified build stays `3d01ae23`.
