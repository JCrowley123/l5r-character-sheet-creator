# Chain 3's failure: a keystroke timed during a busy spell (11 December 2026)

Chain 3 ran on build `3d01ae23` (correction 1, with correction 2's test-only waits). Removal, the registry test, the
20 variant cases and the dependency check all passed. The 4x CPU screen passed 220 of 221. Chain 2's failure,
16.9's `CP169-FIRST-BLANK-SAVES-PICTURE`, passed (16.9 70/70). The one failure was Release 15b B08.1's (Clans or
Families) own check:

    FAIL CF-KEYSTROKE-UNDER-50MS-LAPTOP   detail [71,48.2,28.6,39.2,43.4,43]   (20/21; log under-load-final-3d01ae23-chain3/024-...)

The check opens Search's Clans & Families list on a laptop-sized page, chooses Families and the Crab Clan, slows the
processor 4x itself, then types six keys (`h`, `hi`, `hid`, `hi`, `h`, empty). Every key must take under 50 ms. The
first key took 71 ms. The check passed in chains 1 and 2. The two full passes did not start. Chain 3's records are kept
as they are and will not be re-run.

## The computer was busy at the time

The screen's own timings show it. Each test's time in chain 3, against the same test in chain 2 (same build, same
order, `under-load-final-*/results.json`):

- Tests 1 to 34 (13:43:44 to about 14:02 UTC) took **1.27 to 2.02 times as long** in chain 3; 31 of those 34 took at
  least 1.25 times as long. B08.1's harness (test 24, at 13:56:47) took 24.2 seconds against 17.1.
- From about 14:02 on, the times match chain 2's. The whole screen took 4,904 seconds against 4,871.

So something else on the computer was using the processor for about 18 minutes at the start of the screen. Nothing in
the records says what it was.

## The keystrokes timed on both sheets (`keystroke-investigation/`)

`clans-families-timed.js` is B08.1's harness with one added line that prints the six times (diff: line 213 only).
`runs.sh` ran it 18 times, one browser job at a time (15:07 to 15:13 UTC). It alternated the live sheet `33ac9cd3` with
Phase 16's `3d01ae23` (`sheets.sha256`), 12 runs with the 4x screen's three preloads and 6 runs without them, as in a
full pass. `runs.log` holds every time. Every run passed 21/21.

| Runs | Slowest key, live `33ac9cd3` (ms) | Slowest key, Phase 16 `3d01ae23` (ms) |
|---|---|---|
| With the screen's preloads (6 each) | 21.2, 19.0, 16.5, 16.7, 19.1, 22.2 | 23.6, 19.6, 16.2, 17.2, 24.7, 21.2 |
| Without them (3 each) | 20.9, 20.7, 20.8 | 21.0, 20.6, 21.7 |

On a quiet computer, the slowest key takes about 20 ms on both sheets, under half the 50 ms limit. Phase 16 is as fast
as the live sheet here. In chain 3 every key took two to four times its usual time, which matches the busy spell above.

Phase 16 adds one listener that a Search keystroke reaches: 16.10's `noteEdit`, on the whole page, which starts the
blank first sheet's save timer. It returns at once for the check's keys (they are not typed by a person) and, for a
real key, only restarts a timer. Phase 16's other `input` listeners sit on its own controls (16.1's wounds box and
16.9's zoom slider). The timings above include whatever it costs.

**Cause:** the computer was busy during the first 18 minutes of chain 3's screen. Phase 16 did not cause it, and
nothing a person sees is wrong.

## Options offered to the owner

**1. Run 4, with nothing changed (recommended).** The same build and the same checks. Chain 3's records stay as they
are. Run 4 gets its own record names (`qualified-chain.txt` = 4) and runs the whole chain again from removal.
- Pros:
  - No check changes, and none is loosened.
  - The measurements say Phase 16 is as fast as the live sheet, so a quiet run is expected to pass.
- Cons:
  - Another five hours or so.
  - A timing check can trip again if the computer is busy during the screen. It helps to leave other heavy programs
    alone during the first 2 hours.

**2. Run 4, allowing this one check to fail at 4x only.** As the owner ruled for Phase 14.1's (Part K) facets keystroke
check on 8 December: the check stays as it is, but its failure in the 4x screen alone would not stop the run. Both
full passes would still need it to pass.
- Pros:
  - A busy moment cannot stop the run on this check.
- Cons:
  - It loosens the screen, and it needs a new ruling.
  - It covers only this check. The other timing checks, such as Search's own keystroke checks, could still trip.

**Considered, not offered:**
- Re-running only the 4x screen, because a failed stage is kept and never re-run.
- Making the Clans & Families list faster to type in. On a quiet computer it already takes under half the limit, on the
  live sheet too, so there is nothing to fix.

## The owner's choice (11 December 2026)

"Run 4 unchanged" (option 1). Nothing in the build or the checks changes. `qualified-chain.txt` is now 4, so run 4
writes `qualification-3d01ae23-chain4.json`, `*-3d01ae23-chain4.log`, `under-load-final-3d01ae23-chain4/` and
`negative-3d01ae23-chain4/`, and chain 3's records stay as they are.
