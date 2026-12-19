# Starting equipment release 18b qualification

**Set up 18 December 2026** on the owner's word ("Yes, qualify 18b"), after the device round (44 of 48 Pass; 18.13
and 18.14 Revise), the revision board (all four as recommended), the revision build and the device re-check (31 of 38
Pass, no Fail, all four revised units Accept). Going live is a separate word from the owner.

## Build and test lists

The frozen candidate is the final 18b build with revision 1 on `claude/step3-5-starting-equipment-cdf32e`,
18,328,030 bytes, SHA-256 `20396fa0a7c5922c84e8d0742dc7b1ae607d38eb69281f18b0a93e126e3422b9`. It is the build the
re-check's 18.16 preview served, before the deployment header. The rollback target is release 18a as live, 18,282,670
bytes, SHA-256 `451c53e4f37b445cbb22ed4a513d8f279c26d0d23581435feb0b8931b0aa06ee`.

The scripts are [release 18a's qualification](../qualify-18a/README.md) with this release's constants, built the way
18a's chain 2 was: the retained list is the earlier release as live less the two live-site files (18a's seven unit
files followed by 18a's retained list), and every chain has its own lock, from chain 1. `removal-final.py` runs Phase
18's own `qa/build/chain.py`, which now removes all thirteen units newest first: the six 18b units off is stage 7,
which must be 18a as live (`451c53e4`), and all thirteen off must be 17b as live (`bc6fff00`); `stages.json` must come
out byte for byte as the device rounds used it. `dependencies.py` checks the six 18b units only.

| Test set | Count checked before launch | Independent check |
|---|---|---|
| [18b](candidate-list.json) | 8,532 in 275 files | The six new files (16, 10, 14, 14, 11, 10 = 75) followed by 18a's candidate list (8,457 in 269 files), in 18a's order |
| [Restored 18a](retained-list.json) | 8,384 in 267 files | 18a's seven unit files (16, 9, 16, 19, 8, 11, 7 = 86) followed by 18a's retained list (8,298 in 260 files). As a set, the candidate list less the six new files and the two live-site files (Cycle 5's `sw-checks.js` and `notice-checks.js`) and nothing else |
| Fourfold CPU slowdown | 248 files | 18a's 242 plus the six new files. 18a's seven unit harnesses and the seven older harnesses 18b made conditional are named too (all were already picked) |

The older suite on this build gave 8,457 of 8,457 in 269 files (`../build/older-suite-20396fa0.log`). Each of the 107
candidate and 101 retained entries in `changedHarnesses` occurs once in its list, at its full count. Beyond 18a's 100
(18a's seven units among them), the candidate pins the six new files and both pin Release 15a A20's harness (18),
made conditional on 18.15 in 18b. The six other older harnesses 18b changed were already pinned by 18a at the same
counts: 16.5's (8), 17.5's (21), 17.7's (16), B12.3's (13), B18's (35) and Printed Weapon Columns' (17).

Before launch, the seven older harnesses 18b changed were run on 18a as live itself, built by removing the six units
in a scratch copy (`451c53e4` exactly): 16.5's 8/8, 17.5's 21/21, 17.7's 16/16, B12.3's 13/13, B18's 35/35, A20's
18/18 and Printed Weapon Columns' 17/17 ([logs](pre-run-older-451c53e4/)).

The [twelve negative tests](VARIANT-PINS.md) require exact failure lists. The [dependency pins](dependencies-pins.json)
cover the six units, comparing every reported line and the exit code. Units 18.11 and 18.14 reported 7 and 2 lines
outside their own blocks, every one a later unit's use declared in both ROLLBACK files: 18.11 is read by 18.12 and
18.15; 18.14 by 18.15. The other four reported none. The trial run of the removal stage passed
(`pre-run-removal-trial.log`: removing 18.11 gave `451c53e4` exactly, all thirteen off gave `bc6fff00` exactly,
`stages.json` unchanged), and the trial registry test passed all 11 tests (`pre-run-registry-trial.log`). Every script
passes a syntax check.

## Chain 1 on 18 December 2026: stopped at the fourfold slowdown, before any file ran

Launched at 23:09Z after the set-up commit (`bc5a5621`). The [stage record](qualification-20396fa0-chain1.json) is
final (`"passed": false`). The launch log is `qualify-launch-20396fa0-chain1.log`. The build is the frozen `20396fa0`.

| UTC | Stage | Outcome |
|---|---|---|
| 23:09–23:10 | Remove the thirteen units in reverse order | Passed. Every stage's build matched its pin; removing 18.11 gave 18a as live exactly (`451c53e4`, 18,282,670 bytes) and removing 18.1 gave 17b as live exactly (`bc6fff00`). `stages.json` unchanged |
| 23:10–23:28 | Removal registry | Passed 11 of 11 |
| 23:28–23:35 | Missing-feature checks | Matched all twelve pinned cases |
| 23:35 | Dependencies | Matched all six units |
| 23:35 | Fourfold CPU slowdown | Failed in 0.6 s, before its folder was made or any file ran (`under-load-final-20396fa0-chain1.log`) |
| — | Full passes 1 and 2 | Not run. No lock was made (`full-launched-20396fa0-chain1.txt` does not exist) and no `final-run` folder exists |

## Why the slowdown stage failed

`run-under-load.py` picks the files to run, then checks itself before starting: the count must be 248, each of the six
new files must be picked once, and the number of picked files carrying a name in its `EARLIER` list must equal the
length of that list. The count was 248 and the six new files were each picked once. The last comparison failed: 38
against 40.

The set-up added seven older harnesses that 18b made conditional to `EARLIER`, but two of them, 17.5's
`owned-equipped-harness.cjs` and 17.7's `armour-type-harness.cjs`, were already there among Phase 17's unit harnesses
(they are named in 18a's list too). So the list holds those two names twice: 40 entries, 38 distinct names. Every one
of the 38 names is picked exactly once, so the 248 files are the right ones; only the self-check's arithmetic counts
two names twice. Before launch the count was checked with `--count`, which prints the number picked but stops before
this comparison, so it was not caught. The fault is in this folder's set-up, not in 18b or 18a.

Checked from the saved list without running anything: with the two repeated names taken out, `EARLIER` has 38 entries,
38 picked files carry one of those names, the count is 248, and the six new files are each picked once, so the check
would pass as written.

## Proposed correction (needs the owner's word)

Nothing here has been changed. Chain 1's records above stay as they are.

1. `run-under-load.py`: take the second copy of `owned-equipped-harness.cjs` and `armour-type-harness.cjs` out of
   `EARLIER`. The check itself is unchanged: 248 files, each new file once, each named file once.
2. `qualified-chain.txt` becomes 2. `qualify-before-full.py` and `run-final-twice.py` use chain 2's own lock
   (`full-launched-20396fa0-chain2.txt`); `run-final-twice.py` accepts only chain 2, with runs 1 and 2 (no full pass
   has run, so neither folder exists).
3. Before launch, the slowdown script's own check is run in full on the saved list, without launching any file, as
   well as `--count`.
4. Chain 2 runs every stage again from the start, as 18a's chain 2 did. The frozen build stays `20396fa0`.

## The correction, approved 19 December 2026

The owner chose "make the correction and run a full chain 2" over running only the remaining stages (about 35 minutes
shorter, but chain 1's four passed stages would then have counted, which no earlier release has allowed). All four
items above are made as proposed:

- `run-under-load.py`: the second copy of `owned-equipped-harness.cjs` and `armour-type-harness.cjs` is out of
  `EARLIER`, which now has 38 entries and 38 distinct names. The check itself is unchanged.
- `qualified-chain.txt` is 2. `qualify-before-full.py` already takes the lock from the chain's number
  (`full-launched-20396fa0-chain2.txt`); `run-final-twice.py` accepts only chain 2, with runs 1 and 2.
- The slowdown script's own code, up to and including its self-check, was run on the saved candidate list without
  making a folder or launching any file ([log](pre-run-under-load-selfcheck-chain2.log)): 248 picked (248 expected),
  the six new files 6 of 6, the named files 38 of 38. Every script passes a syntax check.
- Nothing else changed: the candidate list, the retained list, the pins and the frozen build `20396fa0` are as in
  chain 1.

## Chain 2

Launched on 19 December 2026 after the correction's commit: `qualify-before-full.py` (record
`qualification-20396fa0-chain2.json`, log `qualify-launch-20396fa0-chain2.log`), then, only if every stage passed,
`run-final-twice.py 1` (full passes 1 and 2, lock `full-launched-20396fa0-chain2.txt`, log
`full-launch-20396fa0-chain2.log`).
