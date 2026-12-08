# The continuation's 4x CPU screen: one keystroke-timing failure (7 December 2026)

## What failed

The continuation (`qualify-launch-unchosen.log`, `qualification-616f88cb-unchosen.json`) ran after the owner approved
B12.1's correction. It passed its first three stages: removal-final **107/107**, variants-final **18/18** and
dependencies **9/9**. It then stopped at the 4x CPU screen, which passed **209/210** leaves (17:58–19:30 UTC,
`under-load-final-616f88cb-unchosen.log`). The full passes did not launch. The failed stage is kept as it ran and
has not been run again.

The failed leaf is Phase 14.1's (Part K) facets harness, **43/44** (`under-load-final-616f88cb/172-facets-harness.cpu4.log`).
Its one failed check is `F141-UI-KEYSTROKE-UNDER-50MS`. No group 5 harness failed: all nine passed at 4x.

## What the check measures

`PART K — Phase 14.1 Search Facets/qa/facets-harness.js`, lines 337–349:

- The harness sets Chrome's CPU throttling to 4x itself.
- It types ten keystrokes into Search with a filter chosen: Spells filtered by Fire, then Techniques filtered by
  Rank 2.
- It takes the slowest keystroke and requires it to be under 50 ms.

Because the harness sets 4x itself, the measurement is taken at 4x in every run, both in the 4x screen and in each
ordinary full pass. **The two full passes still to come face the same measurement**, once in each.

## Group 5 does not touch it

Group 5 changes only:

- the print stylesheet (B12 ×7);
- the footer (B13);
- the tab bar's mon (B13.1).

It adds no Search or facets code, and nothing it adds runs while someone types into Search.

## The comparison

The facets harness was run three times on each of two builds:

- the group 5 candidate, `616f88cb…`, 17,910,439 bytes;
- group 4 as live, `099e5041…`, 17,887,824 bytes, built from `origin/main` `7629b938`.

Both builds were run the same way as the 4x screen: the same preloads (`navigation-budget.cjs`, `splash-fast.cjs`,
`cpu-throttle.cjs` with `L5R_CPU_RATE=4`), one run at a time and alternating. The logs are in
`keystroke-investigation/`.

| Run | Group 5 candidate | Group 4 as live |
|---|---|---|
| 1 | 44/44 (passed) | **43/44, `F141-UI-KEYSTROKE-UNDER-50MS` failed** |
| 2 | 44/44 (passed) | 44/44 (passed) |
| 3 | **43/44, `F141-UI-KEYSTROKE-UNDER-50MS` failed** | **43/44, `F141-UI-KEYSTROKE-UNDER-50MS` failed** |

**The live build fails the check as often as the candidate does, or more often.** In each failed run it was the only
check that failed. Three runs a side is too few to rank the two builds, but it is enough to show the failure is not
group 5's.

## Why it sits on the edge

- **History.** BUGFIX — Search Keystroke Speed (14 October 2026) found the check failing about one run in six on a
  quiet machine, at 32–56 ms. Its fix brought the slowest keystroke to 18–20 ms, with one repeat at 34 ms. That fix
  did not change the 50 ms limit. The check has passed in recent qualifications, including group 4's 4x screen (`163-facets-harness.cpu4.log`) and both of group 4's full passes.
- **The machine today.** It was on mains power (battery status 2, 100%) and no test browser was left running. Still
  open alongside the runs:
  - the owner's own Chrome, 24 processes;
  - the Codex desktop app;
  - six REA tool servers.

  The Cycle 2 hand-over (15 October) asks for exactly this condition to be checked against a baseline. It says to
  re-measure the keystroke checks "on a quiet machine before the full suite".
- **The standing rule** (Cycle 1 kickoff, 14 October): never relax a check. If this check fails again, report it and
  do not change it. Nothing was changed.

## Conclusion

The failure is a timing check that sits close to its 50 ms limit on this machine today. It fails on group 4's live
build too: two of three runs, against one of three for the candidate. It is not caused by group 5, and no check or
limit has been touched.

The decision on how to go on is the owner's, because any further run needs the owner's OK. If the same 1-in-2 to
1-in-3 chance holds, the two full passes would each risk the same failure.

The proposal is a quiet-machine continuation, with no change to any code or check:

1. The owner closes their own Chrome and the Codex app for the duration.
2. As a trial, not a stage, the facets harness runs three times on each build. Going on needs all six to pass on the
   candidate, or failures at the same rate on both builds to be shown to the owner.
3. A second continuation (`ATTEMPT='-keystroke'`) re-runs the 4x screen alone, then the two full passes.

The alternatives are the owner's to choose:

- record the check as a known failure shared with the live build for this qualification, without changing it;
- make the keystroke speed its own bugfix before the go-live.

## On a quiet machine (8 December 2026)

The owner closed Edge, Chrome and Codex and asked for the re-run. The machine's state was recorded first in
`keystroke-investigation/quiet-machine.txt`: no browsers, no Codex, processor load 6%, on mains power.

**The trial did not pass, so no qualification stage was started.** The trial was the facets harness at 4x, three
times on each build, run the same way as before (`quiet-*.log`). The gate was that all three candidate runs pass. The
two launchers prepared for a `-keystroke` continuation were never run and have been put back as they were.

| Run | Group 5 candidate | Group 4 as live |
|---|---|---|
| 1 | **43/44, failed** | 44/44 (passed) |
| 2 | **43/44, failed** | 44/44 (passed) |
| 3 | **43/44, failed** | **43/44, failed** |

Across both days the candidate failed 4 of 6 runs and the live build 3 of 6. To find out whether group 5 costs typing
time, the same ten keystrokes were timed in milliseconds with `keystroke-investigation/keystroke-probe.js`:

- on a fresh page, with the same viewport and the same 4x throttle as the check;
- one browser at a time, the builds taken in turn.

The results are in `probe-1.log` (20 sequences a build) and `probe-2.log` (25 a build):

| Build | Run | Median slowest keystroke | Median total of 10 | Sequences over 50 ms |
|---|---|---|---|---|
| Group 4 as live | probe 1 | 36.9 ms | – | 0 of 20 |
| Group 5 candidate | probe 1 | 36.7 ms | – | 2 of 20 |
| Group 4 as live | probe 2 | 27.5 ms | 200.6 ms | 0 of 25 |
| B12 alone (stage 1) | probe 2 | 26.0 ms | 186.9 ms | 0 of 25 |
| Group 5 candidate | probe 2 | 25.1 ms | 178.0 ms | 0 of 25 |
| Candidate, its six print `:has()` rules taken out in the page | probe 2 | 26.3 ms | 180.7 ms | 0 of 25 |

**There is no measurable group 5 cost.**

- The candidate is as fast as the live build, and in probe 2 it was faster.
- Taking out its print rules that use `:has()` changes nothing. Those rules are only suspects because Search rebuilds
  its filter options on every keystroke, and B12.1's rule reads `select:has(option:checked…)`.
- The same build varies by about 10 ms from one session to the next (36.9 against 27.5 ms).

The check fails inside the harness because it measures late. It runs after forty earlier checks on the same
page, and there both builds sit at about 50 ms. A quiet machine does not change that.

**The check is not reliable on this machine for either build, and the cause is not group 5.** No check, limit or code
has been changed. How to go on is the owner's decision.
