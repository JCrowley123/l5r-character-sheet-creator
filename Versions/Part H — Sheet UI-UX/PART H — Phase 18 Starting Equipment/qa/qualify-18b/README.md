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

## Chain 1

Launched on 18 December 2026 after the set-up commit: `qualify-before-full.py` (removal, registry, negative tests,
dependencies, fourfold CPU slowdown; record `qualification-20396fa0-chain1.json`, log
`qualify-launch-20396fa0-chain1.log`), then, only if every stage passed, `run-final-twice.py 1` (full passes 1 and 2,
lock `full-launched-20396fa0-chain1.txt`, log `full-launch-20396fa0-chain1.log`). Every stage must pass the first
time; a failed stage is kept and investigated, and any correction needs the owner's word.
