# Combat tab release 17b qualification

**Qualified, 16 December 2026** (chain 2, after the approved correction of the older Unlucky check). Chain 1
stopped on 15 December; its records are kept below, unchanged. **Live, 16 December 2026** on the owner's word
(`main` fast-forwarded to `98176f0c`; production 7,897/7,897, smoke 22/22; Phase 17's README, "Production (release 17b)").

## Build and test lists

The owner accepted all four units on 14 December. The frozen 18,211,009-byte candidate on
`codex/p17-17b-rev1` matches the final device preview before the deployment header.
Its SHA-256 is `bc6fff009a98606b7344d031ab0482c1d742de28fca744156c556c58d168ebdf`.
The rollback target is release 17a through 17.10 at 18,143,514 bytes, SHA-256
`6f47ff282c62382950c89243fff644cfb442d25361542b28d997e1746ce9ce3c`.

The runner follows 17a's [qualification procedure](../qualify/README.md). The two full passes require
a successful five-stage record, the unchanged candidate and a single-use lock. Each pass uses a new
folder and verifies its build and rollback in temporary copies. Before either full pass launched,
the original result-folder initialization, fresh-run guard and frozen hash read were restored from 17a
after being omitted when copying the script. The running checks and test counts were unaffected.

| Test set | Count checked before launch | Independent check |
|---|---|---|
| [17b](candidate-list.json) | 8,371 in 262 files | All 258 files and 8,278 checks from 17a plus 19, 23, 24 and 27 in the four new files |
| [Restored 17a](retained-list.json) | 8,205 in 256 files | 8,065 in 246 retained files plus 140 in 17a's ten files. Also 8,278 less 73 in the two live-site files |
| Fourfold CPU slowdown | 235 files | The 231 files from the 17a run in order, preceded by the four new files. Phase 16 and 17a keep all twenty unit harnesses by name |

The per-file counts were cross-checked against [the earlier suite](../build/17b-revision-1/flat-progress.log).
Each of the 90 candidate and 86 retained entries in `changedHarnesses` occurs once in its list. Both pin
the older tests for Void spend undo (25), the damage row (9), tapping a stat (16), the wound bar (23),
floating controls (23), Initiative score (20) and Hit or Miss including Feint (11).

The [eight negative tests](VARIANT-PINS.md) require exact failure lists. The [dependency pins](dependencies-pins.json)
cover all fourteen units, comparing every reported line and the exit code. Units 17.1, 17.5, 17.8,
17.11 and 17.12 respectively reported 27, 50, 5, 26 and 2 lines outside their own blocks.
The other nine reported none. The trial registry test passed all 11 tests.

## Chain 1 on 14–15 December 2026

The [stage record](qualification-bc6fff00-chain1.json) is final. The first four stages passed on their first
attempt. The fifth returned exit code 1. The runner stopped before the full passes and left the lock unused.

| UTC | Stage | Outcome |
|---|---|---|
| 23:39–23:40 | Remove the fourteen units in reverse order | Passed. Removing 17b restored 17a exactly. Removing all fourteen restored Phase 16 exactly |
| 23:40–23:48 | Removal registry | Passed 11 of 11 |
| 23:48–23:54 | Missing-feature checks | Matched all eight pinned cases |
| 23:54 | Dependencies | Matched all fourteen units |
| 23:54–01:59 | [Fourfold CPU slowdown](under-load-final-bc6fff00-chain1/results.json) | Failed. 234 of 235 files passed, with 7,718 of 7,719 checks. All 93 new checks passed |

## Why the older Unlucky check failed

[File 131](under-load-final-bc6fff00-chain1/131-disadv-unlucky-harness.cpu4.log) passed 31 of 32 checks.
`UNLUCKY457-ISOLATION-01` compares the entire saved character before and after a reroll. The test expected
the remaining uses to change and History to appear at `/auditLog`. Instead, the counter changed and an entry
appeared at `/auditLog/1`. No other character field changed. The failure log records the paths only.

History's first read after reset establishes its baseline. A pending first-save check from the preceding
configuration can take that reading while the next rank window is still open. Unlucky is already listed,
but the XP adjustment comes with confirmation. In this order, History records the XP change before
the reroll. The reroll therefore appends entry 1. The original log lacks a timer trace, so the precise
trigger in that run cannot be established from it alone.

Two standalone probes observed the order on the saved builds for both live 17a and frozen 17b. Each used
a fresh browser context. They observed History reads without changing the app or running the failed suite.

| First reading after reset | Entry before the reroll | New path after the reroll on both builds |
|---|---|---|
| [After confirmation](diagnosis-chain1/history-modal.json) | None | `/auditLog` |
| [During rank selection](diagnosis-chain1/history-modal.json) | XP spent changed from 0 to −8 | `/auditLog/1`, the exact failure |
| [Before selecting Unlucky](diagnosis-chain1/history-order.json) | XP change and Disadvantage added | `/auditLog/2` |

Every probe kept the earlier history entries, recorded one Unlucky use and left three of four uses.
The two probes are stored with their results. Each takes the local 17a and 17b HTML paths as arguments
and uses the project Playwright installation and splash preload.

The proposed correction is to establish a deterministic History baseline in this isolation test. Keep the
whole-character comparison strict and check the single new History entry. A correction and a new chain
require the owner's approval. The failure remains on record.

## The correction, approved 16 December 2026

Claude reviewed the diagnosis independently and agreed with it. The owner approved a narrower correction than the
one proposed above. The test's setup is left alone. While History is on, the check now requires the lines already
held to stay unchanged, and exactly one new line, "Unlucky uses left" going to 3, at whichever index it lands.
The whole-character comparison, the id and the 32 checks are kept. With History removed, the check is as before.

[The evidence](correction-chain2/README.md) covers 19 runs of the corrected and the previous check, on the frozen
candidate and on 17a as live, at 1x and 4x CPU. History's first look was left to chance, forced after the reset,
or forced in the rank window, and two injected faults were added. The corrected check passed every timing on both
builds and caught both faults. The previous check failed whenever the first look fell early, and missed the double
spend. One unforced 4x run on the candidate met chain 1's order by itself, and the corrected check passed it. The
correction is declared in Unlucky's `ROLLBACK.md` and in History's README. Chain 1's records above are unchanged.

## Chain 2 on 16 December 2026: passed. Release 17b is qualified

The [stage record](qualification-bc6fff00-chain2.json) is final (`"passed": true`). Every stage passed the first
time, and no failure was allowed anywhere. The launch log is `qualify-launch-bc6fff00-chain2.log`; the full passes'
output is `full-launch-bc6fff00-chain2.log`. The build is the same frozen `bc6fff00` as chain 1.

| UTC | Stage | Outcome |
|---|---|---|
| 04:15–04:16 | Remove the fourteen units in reverse order | Passed. Removing 17b restored 17a exactly (`6f47ff28`). Removing all fourteen restored Phase 16 exactly (`3d01ae23`) |
| 04:16–04:26 | Removal registry | Passed 11 of 11 |
| 04:26–04:32 | Missing-feature checks | Matched all eight pinned cases |
| 04:32 | Dependencies | Matched all fourteen units |
| 04:32–06:19 | [Fourfold CPU slowdown](under-load-final-bc6fff00-chain2/results.json) | Passed. 235 of 235 files, with 7,719 of 7,719 checks. The four new files 19, 23, 24 and 27. Unlucky 32 of 32 |
| 06:20–07:42 | [Full pass 1](final-run-1/summary.json) | Passed. 17b 8,371 of 8,371 in 262 files (42.8 min); 17a restored exactly; retained 8,205 of 8,205 in 256 (39.1 min) |
| 07:42–09:05 | [Full pass 2](final-run-2/summary.json) | Passed. 17b 8,371 of 8,371 in 262 files (42.7 min); 17a restored exactly; retained 8,205 of 8,205 in 256 (39.7 min) |

In both full passes the scratch build matched the frozen candidate, every one of the 262 and 256 files ran afresh
(none reused), and removing 17.14 to 17.11 restored 17a byte for byte (18,143,514 bytes). Every count matches its
pin. `full-launched.txt` (06:20:18Z) is the single-use lock, now spent. The candidate's SHA-256 was unchanged
afterwards.

Going live is a fast-forward of `main` to this branch, on the owner's word only. `origin/main` (`618a1899`) is an
ancestor of this branch, so nothing needs merging, and the qualified build stays `bc6fff00`.
