# Chain 2's failure: the picture's first save (11 December 2026)

Chain 2 ran on build `3d01ae23` (correction 1). Its 4x CPU screen passed 220 of 221. Release 15a A03, chain 1's
failure, passed 37/37. The one failure was 16.9's own check:

    FAIL CP169-FIRST-BLANK-SAVES-PICTURE {"sv":true,"n":0}     (69/70; log under-load-final-3d01ae23/010-...)

The check starts from a blank sheet that has never been saved, then chooses a picture. It waits a **fixed 2,200 ms**,
then expects 16.10 to have saved the sheet (one character, holding the picture). At 4x, nothing had been saved yet.
The two full passes did not start. Chain 2's records are kept as they are and will not be re-run.

## What the probe measured (`picture-save-investigation/`)

`probe.cjs` repeats the check's steps exactly and times 16.10's save, counting from the end of choosing. `runs.sh` ran it
one browser job at a time, and `runs.log` holds the results. Each save itself takes about 10 ms.

| Build | Slowdown | When the save started (ms after choosing) |
|---|---|---|
| `3d01ae23` (chain 2's build) | x4 | 2,206 / 2,015 / 1,348 |
| `2eef9d22` (chain 1's build) | x4 | 1,373 / 1,252 / **2,191** |
| `3d01ae23` | x1 | 1,174 |

At normal speed the save starts just after the usual 1.2-second pause. At 4x the start drifts by up to a second, on
**both builds alike**. On chain 1's build it once started 9 ms inside the check's 2,200 ms. Chain 2's first probe run
started 6 ms after it.

**Cause:** 16.9's check gives the save no margin at 4x, and whether it passes is a coin toss on either build.
Correction 1 did not cause it. The save happens in every run, and nothing a person sees is wrong: on a slow phone the
sheet saves a second or two after a picture is chosen.

Phase 16's harness has the same fixed-wait pattern before other positive save checks
(`qa/build/harness-core.cjs`, lines 403, 423, 430, 447, 688, 696, 699 and 732). Those passed in both chains, but with
no measured margin.

## Options offered to the owner

**1. Wait for the save in the test (recommended).** Phase 16's own save checks would wait until the save has happened,
up to 10 seconds, instead of a fixed 2 seconds. Each check still requires exactly the same result: one character, the
right name and the right picture. The checks that something is *not* saved keep their fixed waits, because a slow
machine cannot make them fail.
- Pros:
  - Only test code changes. The build stays `3d01ae23`, so there are no new stages, no device check and no pin
    changes beyond the harness.
  - It closes the same gap in the other save checks before it bites.
  - There is a precedent: 15a group 5's 4x harness-wait fix.
- Cons:
  - Chain 3 needs its own record name, because `qualify-before-full.py` allows one chain per build. Chain 2's
    records stay untouched.

**2. Save the picture straight away.** On a first blank sheet, 16.9 would ask 16.10 to save as soon as a picture is
chosen, instead of after the usual 1.2-second pause.
- Pros:
  - The picture check no longer depends on a timer.
- Cons:
  - It changes the sheet: new build, new stages and new pins.
  - It treats a picture differently from every other change.
  - It leaves the other fixed waits as they are.

**Considered, not offered:** re-running chain 2 as it was, because a failed stage is kept and never re-run. Also
lengthening the fixed wait, which is weaker than waiting for the save itself.

**The owner's choice (11 December 2026): "Wait for the save" (option 1).** It was built as correction 2; see `README.md`.
