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

## Chain 2 on 19 December 2026: failed at the fourfold slowdown (246 of 248), with the computer in standby

The [stage record](qualification-20396fa0-chain2.json) is final (`"passed": false`). The launch log is
`qualify-launch-20396fa0-chain2.log`. The build is the frozen `20396fa0`.

| UTC | Stage | Outcome |
|---|---|---|
| 08:27–08:29 | Remove the thirteen units in reverse order | Passed. Removing 18.11 gave 18a as live exactly (`451c53e4`); removing 18.1 gave 17b exactly (`bc6fff00`). `stages.json` unchanged |
| 08:29–08:47 | Removal registry | Passed 11 of 11 |
| 08:47–08:54 | Missing-feature checks | Matched all twelve pinned cases |
| 08:54 | Dependencies | Matched all six units |
| 08:54–11:20 | [Fourfold CPU slowdown](under-load-final-20396fa0-chain2/results.json) | Failed. 246 of 248 files passed (7,878 of 7,880 checks). The six new files passed in full (16, 10, 14, 14, 11, 10). File 81, Release 15a A17's `splash-fill-harness.js`, 24 of 25: `SF-STAYS-THEN-LEAVES` (the splash had not left 20 s after the sheet was ready). File 131, Phase 4.5's (Part I) `adv-config-expansion-harness.js`, 47 of 48: the Luck check whose dice come from a fixed queue of numbers got "reroll 3" where it wants "reroll 2" (one number of the queue was used by something else first) |
| — | Full passes 1 and 2 | Not run. No lock was made (`full-launched-20396fa0-chain2.txt` does not exist) and no `final-run` folder exists |

## Why the slowdown stage failed: the computer was in standby

- **Neither file had failed before.** Both passed in all 18 earlier fourfold screens kept in this repository, 18a's
  chains 1 and 2 among them. Neither tests anything 18b changes. 18b's code calls no random numbers and does not touch
  the splash.
- **One slow stretch in the middle of the run.** Against 18a's chain 2 file by file: files 1 to 75 ran at 0.92 to
  0.96 of 18a's time, files 76 to 200 at about 1.6 times, and files 201 to 248 at 1.0 again. The slow stretch ran from
  about 09:31 to 11:07 UTC. Both failures fall in it (file 81 finished at 09:35, file 131 at 10:02), and each took
  far longer than in 18a: 53.6 s against 22.0, and 25.3 s against 14.7.
- **The computer was in connected standby.** Windows' log and battery report show it entered Modern Standby at 23:02
  UTC on 18 December (idle timeout, on mains power) and left it only at 11:08:39 on 19 December, when the lid was
  opened ("Reason: Lid") ([extract](standby-evidence-chain2.txt)). Chain 1 and chain 2 both ran in standby. The slow
  stretch ended within two minutes of the lid being opened. Standby does not always slow the work (files 1 to 75 ran in
  it at normal speed); in a long standby Windows may slow background work, which is consistent with the slow stretch,
  but what started it at 09:31 is not recorded.
- **Repeated after the lid was opened** (investigation only, counting toward nothing;
  [results](investigate-chain2/results.json)): each of the two files, invoked exactly as the screen invoked it at CPU
  ×4, three times on 18b (`20396fa0`) and three times on 18a as live (`451c53e4`, rebuilt by removing the six units),
  11:22 to 11:26 UTC. All twelve runs passed in full: the splash file 25/25 in 23.0 to 24.2 s on both builds, the
  Advantages file 48/48 in 16.3 to 17.2 s on both builds. The computer went back into standby at 11:25:12 (idle
  timeout; this investigation held no keep-awake request), so the last four runs ran partly or wholly in a fresh
  standby, and they too passed at the same speed.

The failure is the computer's state, not 18b: the same files pass on 18b and on 18a at the same speed outside that slow
stretch. The checks are right to fail when the page is that slow, and are not changed.

## Proposed correction (needs the owner's word)

Nothing here has been changed. Chain 2's records above stay as they are.

1. Chain 3 runs exactly the same scripts, lists, pins and frozen build `20396fa0`, from the first stage.
   `qualified-chain.txt` becomes 3, so chain 3 has its own record and lock (`full-launched-20396fa0-chain3.txt`), and
   `run-final-twice.py` accepts only chain 3, with runs 1 and 2 (no full pass has run).
2. It is launched only while the computer is awake (the battery report's last state "Active"), and the computer is left
   awake with the lid open until it finishes. The chain's own scripts ask Windows to keep the system and display on
   while they run, which stops the idle timeout but not a closed lid; chains 1 and 2 were launched after the computer
   had already gone into standby on its own (23:02Z), so that request came too late. Afterwards the power records are
   checked for any standby during the chain, and the result is written here.

## Chain 3, approved 19 December 2026

The owner asked whether chain 3 was needed and whether it could be made faster, and was given four options: the full
chain (about 5½ hours, as every release); skipping the four stages that had passed twice (about 5 hours, never done
before); one full pass instead of two (about 4 hours, the biggest saving, but the restored-18a checks would run only
once and two passes exist to catch checks that fail only sometimes); or both (about 3½ hours). Running the suite in
parallel was ruled out because pages competing for the processor are what failed chain 2. The owner chose the full
chain 3, and said that if it passes, release 18b goes live straight away without asking again ("run the full chain 3
but upon its completion if it passes go straight to the go live, there is no need to ask me this time").

Made as proposed: `qualified-chain.txt` is 3; `run-final-twice.py` accepts only chain 3, with runs 1 and 2 (lock
`full-launched-20396fa0-chain3.txt`). Nothing else changed: scripts, lists, pins and the frozen build `20396fa0` are as
in chain 2. Launched with the computer awake: the battery report's last state was "Active" (13:06:32Z), and a
keep-awake request was held from 13:10Z until the chain's own took over. Record `qualification-20396fa0-chain3.json`,
logs `qualify-launch-20396fa0-chain3.log` and `full-launch-20396fa0-chain3.log`.

## Chain 3 on 19 December 2026: passed. Release 18b is qualified

The [stage record](qualification-20396fa0-chain3.json) is final (`"passed": true`). Every stage passed the first time,
and no failure was allowed anywhere. The launch log is `qualify-launch-20396fa0-chain3.log`; the full passes' output is
`full-launch-20396fa0-chain3.log`. The build is the same frozen `20396fa0` as chains 1 and 2.

| UTC | Stage | Outcome |
|---|---|---|
| 13:10–13:11 | Remove the thirteen units in reverse order | Passed. Every stage's build matched its pin; removing 18.11 gave 18a as live exactly (`451c53e4`, 18,282,670 bytes) and removing 18.1 gave 17b exactly (`bc6fff00`). `stages.json` unchanged |
| 13:11–13:19 | Removal registry | Passed 11 of 11 |
| 13:19–13:25 | Missing-feature checks | Matched all twelve pinned cases |
| 13:25 | Dependencies | Matched all six units |
| 13:25–15:02 | [Fourfold CPU slowdown](under-load-final-20396fa0-chain3/results.json) | Passed. 248 of 248 files, with 7,880 of 7,880 checks (96 min). The six new files 16, 10, 14, 14, 11 and 10 |
| 15:02–16:24 | [Full pass 1](final-run-1/summary.json) | Passed. 18b 8,532 of 8,532 in 275 files (42.1 min); 18a restored exactly; retained 8,384 of 8,384 in 267 (39.1 min) |
| 16:24–17:45 | [Full pass 2](final-run-2/summary.json) | Passed. 18b 8,532 of 8,532 in 275 files (42.3 min); 18a restored exactly; retained 8,384 of 8,384 in 267 (39.1 min) |

In both full passes the scratch build matched the frozen candidate, every one of the 275 and 267 files ran afresh (none
reused), and removing 18.16 to 18.11 restored 18a byte for byte (18,282,670 bytes). Every count matches its pin. The two
live-site files ran in each 18b half and passed; they are not in the retained list. `full-launched-20396fa0-chain3.txt`
(15:02:18Z) is the single-use lock, now spent. The candidate's SHA-256 was unchanged afterwards.

The computer stayed awake throughout: the power records show it Active from 13:06:32Z with no standby until after the
chain finished ([extract](standby-evidence-chain3.txt)).

Going live is a fast-forward of `main` to this branch. The owner gave that word in advance with chain 3 ("if it passes go
straight to the go live, there is no need to ask me this time"). Before the push, the live check `../verify-live.py`
took the six 18b units (18a's script with their markers and harnesses added); its six new harnesses passed on `20396fa0`
as it runs them (16/16, 10/10, 14/14, 14/14, 11/11, 10/10; `../pre-push-18b-own.log`), and `--local --files-only`
matched all seven files and counted 251 harnesses and 8,058 checks (`../pre-push-18b-files-only.log`,
`../local/files-only.json`).
