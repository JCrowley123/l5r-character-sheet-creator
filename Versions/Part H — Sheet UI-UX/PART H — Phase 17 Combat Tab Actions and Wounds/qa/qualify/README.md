# Release 17a qualification (Phase 17, units 17.1 to 17.10)

The owner's word, 13 December 2026: "start qualification for 17a now", then "Automatically resume qualification once
the limit resets". This follows Phase 16's procedure (`PART H — Phase 16 Stats Header/qa/qualify/README.md`). First the
chain runs: the ten units' removal chain, the removal-chain registry's test, the pinned negative variants, the
dependency check, and the 4x CPU screen. Then two full passes run. Every stage must pass the first time. A failed stage
is kept and investigated, never re-run, and corrections need the owner's OK.

The application qualified is `6f47ff28…ce9ce3c`, 18,143,514 bytes (`qualified-sha256.txt`): 17a with revision 1, as
checked on the devices on 13 December. The chain is chain 1 (`qualified-chain.txt`), and every record carries both,
as `<name>-6f47ff28-chain1`. The branch is `claude/step3-combat-tab-adb9ff`; `origin/main` (`d8a579c1`) is its merge
base, so going live stays a fast-forward.

The scripts are Phase 16's, with this release's constants. Nothing else in them changed: the same leaf handling, the
same preloads, the same single-use lock, no allowed failure.

## Pinned before any run

- **Counts.** Each count is checked two ways: by arithmetic, and by the recorded test-file lists from
  `flat-suite-runner.js --list`.
  - **Candidate: 8,278 checks in 258 test files** (`candidate-list.json`). That is the ten units' own harnesses
    (140 checks: 17.1 29, 17.2 6, 17.3 9, 17.4 7, 17.5 21, 17.6 18, 17.7 16, 17.8 14, 17.9 11, 17.10 9) plus Phase 16's
    candidate, 8,138 in 248.
  - **Retained: 8,065 checks in 246 test files** (`retained-list.json`). This is the tree with the ten units removed,
    which is Phase 16 as live (`3d01ae23`), less the two live-site test files (`notice-checks.js`, `sw-checks.js`;
    73 checks). It is Phase 16's ten units' harnesses (209) plus Phase 16's retained 7,856.
  - The two lists differ by exactly the ten units' harnesses and the two live-site files.
  - **The 4x CPU screen: 231 test files** (`run-under-load.py --count`). That is Phase 16's 221 plus the ten units'
    own harnesses. It is the same set as Phase 16's passing screen (`under-load-final-3d01ae23-chain4/`) plus the ten,
    checked file by file. Phase 16's own ten harnesses are carried by name, as Phase 16's screen picked them: their
    unit names live in Phase 16's harness core, not in the harness files. The Phase 17 names added to the screen's
    pattern pick no older test file.
  - Phase 17 changed nine older harnesses: conditional checks, each declared in both phases' `ROLLBACK.md` (the phase
    README's "Checks in other phases' harnesses"); B18.1's follows the owner's ruling of 13 December. Their counts are
    unchanged. Both runners pin them (`changedHarnesses`): the candidate runner with Phase 16's candidate pins and the
    ten units' (83 files), the retained runner with Phase 16's retained pins and Phase 16's ten units' (72 files).
    Every pinned file appears exactly once in its list.
- **No allowed failure** in either full pass or in the screen.
- **Variants** (`variants.json`, `VARIANT-PINS.md`). There are two per unit: its baseline and its switch turned off.
  - The baseline is the frozen candidate with that unit and every later one removed by the removal chain. It must
    equal the stage `qa/build/chain.py` recorded before the unit (`qa/build/stages.json`): 17.1's is Phase 16 as live.
  - The switch-off case is the frozen candidate with the unit's `*_ENABLED` constant set to false.
  - Each runs through the unit's own harness. The pins are the one discovery's exact FAIL lists, written before the
    chain.
- **Dependencies** (`dependencies.py`, `dependencies-pins.json`). Phase 0's checker runs once per unit, with the names
  its `ROLLBACK.md` lists after "Its names:". Each unit's exit code and every line reported outside its blocks must
  equal the pins from the one trial:
  - **17.1: exit 1, 27 lines.** 17.2's (6), 17.3's (10), 17.4's (5) and 17.5's (6) uses of the Actions card
    (`AC171`): the dependencies declared in both sides' `ROLLBACK.md`.
  - **17.5: exit 1, 50 lines.** 17.6's (28) and 17.7's (22) uses of the equipped flag and the Equipment cards
    (`OE175`), declared both ways.
  - **17.8: exit 1, 3 lines.** 17.9's soft use of `RA178.last` (what was called), declared both ways.
  - **Every other unit: exit 0.**
  - The 80 lines are the same, line for line, as the build's own report of 13 December.

## Trials before the chain (not stages)

- **Every baseline rebuilt exactly by removal** (`verify-variants.py --dry-run`, `pre-run-variants-dry-run.log`,
  17:00-17:05Z). All 10 switch edits are unique. 17.1 removes 10 units to reach `3d01ae23`, and so on down to 17.10,
  which removes 1 to reach `1a7b626c`. Every baseline matched exactly.
- **The removal-chain registry's test** (`pre-run-test-chain.log`): 11 tests OK in 645 seconds (Phase 16's took 416;
  the tree now holds ten more units to remove).
- **The dependency check** (`pre-run-dependencies-discover.log` wrote the pins; `pre-run-dependencies.log`): every
  unit matches its pin, exit 0.
- **The one variant discovery** (`variants-discover.log`, `variants-discover-6f47ff28-chain1/`, 17:16-17:27Z): all 20
  cases fail, so each unit's harness notices its unit missing or switched off. The pins were written from it
  (`VARIANT-PINS.md`, 111 FAIL lines in all), after checking that every case's count is complete.
  - Eight harnesses stop early on the build without their unit (every unit but 17.4 and 17.10), the same way with the
    unit removed and with it switched off. Each stop is structural: a seam object or an element the unit draws is not
    there (a missing element shows as a 30-second click timeout).
  - 17.7 fails one more check switched off than removed (`AR177-OLD-ARMOUR-WORN`), so its two pins differ; every other
    unit's two pins are the same.
  - The harness core prints a stop as one uncounted `FAIL HARNESS-ERROR` line, and counts the unreached checks through
    `FAIL EXPECTED-IDS`, as Phase 16's does, so `verify-variants.py`'s `matches()` is Phase 16's unchanged. The units'
    harnesses are unchanged.

## Launch

First `qualify-before-full.py` runs the stages, in this order:

| Stage | What it runs |
|---|---|
| `removal-final` | Phase 17's own `qa/build/chain.py`: each unit removed newest first, every rebuild verified, all ten off byte-identical to Phase 16 as live |
| `chain-final` | The registry's `test-chain.py` |
| `variants-final` | `verify-variants.py` |
| `dependencies` | `dependencies.py` |
| `under-load-final` | The 4x CPU screen |

That writes the record `qualification-6f47ff28-chain1.json` and the launch log `qualify-launch-6f47ff28-chain1.log`.
Then, only if every stage passed, `run-final-twice.py 1` runs both full passes (`run-final-twice-6f47ff28-chain1.log`,
`final-run-1/`, `final-run-2/`).

## Results

### Chain 1 (13 December 2026, 17:27-21:54Z, build `6f47ff28`): passed. Release 17a is qualified

Every stage passed the first time, and no failure was allowed anywhere. The record is `qualification-6f47ff28-chain1.json`
(`"passed": true`); the launch log is `qualify-launch-6f47ff28-chain1.log`, and the full passes' output is
`run-final-twice-6f47ff28-chain1.log`.

| Stage | Time (UTC) | Result |
|---|---|---|
| `removal-final` | 17:27-17:28 | All ten units removed newest first, every rebuild verified; all ten off BYTE-IDENTICAL to Phase 16 as live (`3d01ae23`) |
| `chain-final` | 17:28-17:37 | The registry's test: 11 tests OK |
| `variants-final` | 17:37-17:47 | All 20 variants matched their pins; every baseline exact |
| `dependencies` | 17:47 | Every unit matches its pin |
| `under-load-final` | 17:47-19:27 | **231/231** at CPU x4: 17.1 29/29, 17.5 21/21, 17.8 14/14, 16.9 70/70, A03 37/37, B08.1 21/21 |
| Full pass 1 (`final-run-1/`) | 19:27-20:40 | Candidate **8,278/8,278** in 258 files (38.3 min); retained **8,065/8,065** in 246 (34.6 min) |
| Full pass 2 (`final-run-2/`) | 20:40-21:54 | Candidate **8,278/8,278** in 258 files (38.3 min); retained **8,065/8,065** in 246 (34.5 min) |

In both full passes the scratch build matched the frozen candidate, and removing the ten units restored `3d01ae23`
exactly (18,015,070 bytes). Every count matches its pin. `full-launched.txt` (19:27:14Z) is the single-use lock, now spent.

Going live is a fast-forward of `main` to this branch, on the owner's word only. `origin/main` (`d8a579c1`) is this
branch's merge base, so nothing needs merging, and the qualified build stays `6f47ff28`.
