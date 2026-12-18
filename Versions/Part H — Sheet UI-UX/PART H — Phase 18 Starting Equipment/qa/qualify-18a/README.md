# Starting equipment release 18a qualification

**Set up 17 December 2026** on the owner's word ("Yes, qualify 18a"), after the device round (70 of 70 Pass, all
seven units Accept). Going live is a separate word from the owner. **Qualified 18 December 2026** (chain 2, below).
**Live, 18 December 2026** on the owner's word ("Yes, go live"): `main` fast-forwarded to `49cfd311`; production
7,983/7,983, smoke 22/22 (Phase 18's README, "Production (release 18a)").

## Build and test lists

The frozen candidate is the final 18a build on `claude/step3-5-starting-equipment-cdf32e`, 18,282,670 bytes,
SHA-256 `451c53e4f37b445cbb22ed4a513d8f279c26d0d23581435feb0b8931b0aa06ee`. It is the build the six device
previews served, before the deployment header. The rollback target is Phase 17 (release 17b) as live, 18,211,009
bytes, SHA-256 `bc6fff009a98606b7344d031ab0482c1d742de28fca744156c556c58d168ebdf`.

The scripts are Phase 17's 17b qualification ([its README](../../../PART H — Phase 17 Combat Tab Actions and Wounds/qa/qualify-17b/README.md))
with this release's constants. The only new script is `removal-final.py`, which runs Phase 18's own
`qa/build/chain.py` and also requires `stages.json` to come out byte for byte as the device round used it. The two
full passes require a successful five-stage record, the unchanged candidate and a single-use lock. Each pass uses a
new folder and verifies its build and rollback in temporary copies.

| Test set | Count checked before launch | Independent check |
|---|---|---|
| [18a](candidate-list.json) | 8,457 in 269 files | The seven new files (16, 9, 16, 19, 8, 11, 7 = 86) followed by 17b's 262 files and 8,371 checks, in 17b's order |
| [Restored 17b](retained-list.json) | 8,371 in 262 files | Exactly 17b's candidate list, file for file and argument for argument |
| Fourfold CPU slowdown | 242 files | 17b's 235 plus the seven new files. Phases 16 and 17 keep all twenty-four unit harnesses by name, and the three older wizard harnesses below are named too (they were already picked) |

Chain 1 used the "Restored 17b" row above, which was wrong (below). From chain 2 the restored-17b list is 8,298 in 260
files: 17b's four unit files followed by 17b's retained list ("The correction, approved 17 December 2026").

The older suite on this build gave 8,371 of 8,371 in 262 files (`../build/older-suite-451c53e4.log`). Each of the
100 candidate and 93 retained entries in `changedHarnesses` occurs once in its list. Beyond 17b's 90, both pin the
three older wizard harnesses made conditional on unit 18.4 at their full counts: Phase 11.2.1's step list (32),
Phase 11.2.2's (52) and Release 15a A01's (31). Before launch those three were run on 17b as live itself, built by
removing the seven units in a scratch copy (`bc6fff00` exactly): 31/31, 32/32 and 52/52
([logs](pre-run-older-wizard-bc6fff00/)). They had been measured on stage 3 before, not on 17b as live.

The [fourteen negative tests](VARIANT-PINS.md) require exact failure lists. The [dependency pins](dependencies-pins.json)
cover all seven units, comparing every reported line and the exit code. Units 18.1, 18.3, 18.4 and 18.5 reported
20, 42, 3 and 4 lines outside their own blocks, every one a later unit's use declared in both ROLLBACK files: 18.1 is
read by 18.3, 18.4, 18.6 and 18.7; 18.3 by 18.4, 18.5, 18.6 and 18.7; 18.4 by 18.5; 18.5 by 18.6. The other three
reported none. The trial run of the removal stage passed (`pre-run-removal-trial.log`), and the trial registry test
passed all 11 tests (`pre-run-registry-trial.log`).

## Chain 1 on 17 December 2026: failed in full pass 1

The [stage record](qualification-451c53e4-chain1.json) is final (`"passed": true` for the five stages). The full
passes then stopped in run 1's retained pass with exit code 1, and run 2 never started. The launch log is
`qualify-launch-451c53e4-chain1.log`, the full passes' output `full-launch-451c53e4-chain1.log`, and run 1's record
[final-run-1/summary.json](final-run-1/summary.json). The build is the frozen `451c53e4`.

| UTC | Stage | Outcome |
|---|---|---|
| 15:10–15:11 | Remove the seven units in reverse order | Passed. Every stage's build matched its pin, and removing 18.1 restored 17b exactly (`bc6fff00`, 18,211,009 bytes). `stages.json` unchanged |
| 15:11–15:27 | Removal registry | Passed 11 of 11 |
| 15:27–15:35 | Missing-feature checks | Matched all fourteen pinned cases |
| 15:35 | Dependencies | Matched all seven units |
| 15:35–17:13 | [Fourfold CPU slowdown](under-load-final-451c53e4-chain1/results.json) | Passed. 242 of 242 files, with 7,805 of 7,805 checks. The seven new files 16, 9, 16, 19, 8, 11 and 7 |
| 17:13–17:54 | Full pass 1, 18a | Passed. 8,457 of 8,457 in 269 files (40.9 min). The scratch build matched the frozen candidate |
| 17:54 | Full pass 1, removal | Passed. Removing the seven units restored 17b exactly (`bc6fff00`) |
| 17:54–18:32 | [Full pass 1, retained](final-run-1/04-retained.log) | Failed. 260 of 262 files passed, with all 8,298 of their checks. Two files stopped before any check, so the total was 8,298, not 8,371 |
| — | Full pass 2 | Not run. `full-launched.txt` (17:13:07Z) is spent |

## Why the retained pass failed

The two files that stopped are the live-site checks: Cycle 5 release 5a's `sw-checks.js` (file 237) and release 5b's
`notice-checks.js` (file 241). Each builds the deployed site from the live tree, so each first requires the sheet it
is given to be byte-identical to the live tree's own built sheet. If not, it exits 2 with "the sheet is not the live
Phase 0 build" ([237](final-run-1/retained-leaves/237.json), [241](final-run-1/retained-leaves/241.json)). In the
retained pass the sheet is 17b rebuilt in a scratch copy, while the live tree builds 18a, so the two can never run
there. In the candidate pass they ran on 18a and passed, 61 of 61 and 12 of 12.

The fault is in this folder's set-up, not in 18a or 17b. Since release 7a, every retained run has been the earlier
release as live less these two live-site files. 17b's own retained runner is its ten 17a units plus Phase 16's
retained runner, which already leaves them out. This folder instead gave the retained pass 17b's whole candidate list
(the "Restored 17b" row above, checked before launch as "exactly 17b's candidate list"). That list still holds the
two live-site files. The comparison before launch should have been against 17b's four units plus 17b's retained list.

Checked from the saved lists without running anything: [the retained list](retained-list.json) less those two files
is exactly 17b's four unit files (17.11–17.14: 19, 23, 24 and 27 checks) plus
[17b's retained list](<../../../PART H — Phase 17 Combat Tab Actions and Wounds/qa/qualify-17b/retained-list.json>):
260 files, and 93 + 8,205 = 8,298 checks. That is the total run 1 passed. Neither live-site file is named among the
93 `changedHarnesses` entries.

## Proposed correction (needs the owner's word)

Nothing here has been changed. Chain 1's records above stay as they are.

1. `retained-suite-runner.js`: 17b's four unit files (19, 23, 24, 27) followed by 17b's own retained runner (8,205),
   requiring 8,298, the way 17b's runner is built. `changedHarnesses` unchanged (93).
2. `flat-suite-runner.js` and `final-qa.py`: the retained total becomes 8,298. The candidate stays 8,457, both
   live-site files included.
3. `run-final-twice.py`: chain 2 runs `final-run-2` and `final-run-3`, with its own lock
   `full-launched-451c53e4-chain2.txt`. Chain 1's lock and `final-run-1` are kept.
4. `qualified-chain.txt` becomes 2. `retained-list.json` is listed again and must be 260 files and 8,298 checks,
   equal to 17b's four plus 17b's retained list.
5. Chain 2 runs every stage again from the start, as 17b's chain 2 did. The frozen build stays `451c53e4`.

## The correction, approved 17 December 2026

The owner chose "Yes, full chain 2" over rerunning only the two full passes (about 3 hours, but chain 1's five stages
would then have counted, which no earlier release has done). All five items above are made as proposed:

- `retained-suite-runner.js` runs 17b's four unit files and then 17b's retained runner, requiring 8,298.
  `flat-suite-runner.js` and `final-qa.py` expect 8,298 for the retained pass and 8,457 for the candidate.
- `qualify-before-full.py` and `run-final-twice.py` use the lock `full-launched-451c53e4-chain2.txt`. Chain 1's
  `full-launched.txt` is kept. `run-final-twice.py` accepts only chain 2 with runs 2 and 3. `qualified-chain.txt` is 2.
- [The retained list](retained-list.json) was listed again (no file launched): 260 files and 8,298 checks, in order
  exactly 17b's four unit files followed by 17b's retained list. As a set it is chain 1's list less the two live-site
  files and nothing else. The candidate list is unchanged (8,457 in 269 files). Each of the 93 retained
  `changedHarnesses` entries occurs exactly once. Every script passes a syntax check.

## Chain 2 on 17–18 December 2026: passed. Release 18a is qualified

The [stage record](qualification-451c53e4-chain2.json) is final (`"passed": true`). Every stage passed the first
time, and no failure was allowed anywhere. The launch log is `qualify-launch-451c53e4-chain2.log`; the full passes'
output is `full-launch-451c53e4-chain2.log`. The build is the same frozen `451c53e4` as chain 1.

| UTC | Stage | Outcome |
|---|---|---|
| 19:13–19:14 | Remove the seven units in reverse order | Passed. Every stage's build matched its pin, and removing 18.1 restored 17b exactly (`bc6fff00`, 18,211,009 bytes). `stages.json` unchanged |
| 19:14–19:28 | Removal registry | Passed 11 of 11 |
| 19:28–19:35 | Missing-feature checks | Matched all fourteen pinned cases |
| 19:35 | Dependencies | Matched all seven units |
| 19:35–21:25 | [Fourfold CPU slowdown](under-load-final-451c53e4-chain2/results.json) | Passed. 242 of 242 files, with 7,805 of 7,805 checks. The seven new files 16, 9, 16, 19, 8, 11 and 7 |
| 21:25–22:54 | [Full pass 2](final-run-2/summary.json) | Passed. 18a 8,457 of 8,457 in 269 files (41.2 min); 17b restored exactly; retained 8,298 of 8,298 in 260 (46.8 min) |
| 22:54–00:38 | [Full pass 3](final-run-3/summary.json) | Passed. 18a 8,457 of 8,457 in 269 files (54.0 min); 17b restored exactly; retained 8,298 of 8,298 in 260 (49.7 min) |

In both full passes the scratch build matched the frozen candidate, every one of the 269 and 260 files ran afresh
(none reused), and removing 18.7 to 18.1 restored 17b byte for byte (18,211,009 bytes). Every count matches its pin.
The two live-site files ran in each 18a half (files 244 and 248) and exited 0; they are not in the retained list.
`full-launched-451c53e4-chain2.txt` (21:25:24Z) is the single-use lock, now spent. The candidate's SHA-256 was
unchanged afterwards.

Going live is a fast-forward of `main` to this branch, on the owner's word only. `origin/main` (`55ba6bab`) is an
ancestor of this branch, so nothing needs merging, and the qualified build stays `451c53e4`.
