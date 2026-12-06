# Group 4 4x CPU screen failure: investigation

6 December 2026 (Claude). Group 4's first qualification chain (B19 revision 1, B07, B08 and B08.1; frozen candidate `099e5041…24fb`) passed its first three stages and stopped at the last:

- group removal **26/26**;
- the 14 negative variants on their pins;
- dependencies **4/4**;
- the 4x CPU screen **200/201 leaves**.

The failed leaf was not one of group 4's. It was Release 15b B18.2's harness (`info-row-end-harness.js`, live since 29 November), **10/11**, and the one failed check was `IE-OTHERS-STAY-PHONE`. The two full passes did not start.

The chain's state (`qualification-099e5041.json`), its launch log, every stage log and the screen's folder (`under-load-final-099e5041/`) are kept exactly as the chain left them, committed as `e37037fa`. The chain is not run again.

This was the harness's first run under a CPU throttle. B18's group and group 3 were content tier, so they had no 4x CPU screen. The last screen before this one was Release 15a G6's, which predates B18.2.

## What the check does and what it saw

The check proves that B18.2 moves only the i's it should. With B18.2's page mark (`body.ie15-on`) off, then on, it:

1. visits Skills, Clan & School and Adv & Disadv, each with the carousel's own `goToTab()`, `whenSettled()` and three frames;
2. reads the screen position (`getBoundingClientRect().left`) of three i's that must stay: the Skills list's first three, the Ancestor heading's, and Kharmic Tie's gap to its card edge;
3. requires the two readings to be identical.

Each page's reading overwrites the last, so what is compared is what was read on Adv & Disadv. The other pages' i's are off-screen there, at negative x.

Under 4x CPU, the reading with the mark off had the Skills i's at **−93** and the Ancestor i at **−1437**. With the mark on they were at **−68** and **−1412**. Both differ by exactly 25 px, on two different pages, while Kharmic Tie's gap is unchanged. That is the shape of the carousel's track sitting 25 px further along on the first reading, not of an i moving.

## Cause: at 4x CPU, the carousel reports it has settled before the track comes to rest

A probe repeats the failed check's steps with the harness's own setup, and the steps of the checks before it that leave the page where this check started. It records what the check could not see. It runs no checks and decides nothing.

- **Probe:** `diagnose-others-stay.cjs`.
- **What it records, for every move between pages:** `whenSettled()`'s answer, how long it took, the track's `scrollLeft` at the moment the check reads, and the same two seconds later with the page kept awake.
- **Output:** `others-stay-investigation/`, one JSON per run.
- **The destination:** Adv & Disadv's page rests at `scrollLeft` 1950 (page width 390).

| Run | Page | 1st pass to Adv & Disadv: settled after / track at | 2nd pass: settled after / track at | Readings (Skills i, Ancestor i) | 2 s later |
|---|---|---|---|---|---|
| normal speed | candidate | 697 ms / **1950** | 696 ms / 1950 | −68, −1412 both | 1950 |
| 4x CPU, run 1 | candidate | 494 ms / **1968** | 806 ms / 1950 | −86 then −68; −1430 then −1412 | 1950 |
| 4x CPU, run 2 | candidate | 574 ms / **1959** | 743 ms / 1950 | −77 then −68 | 1950 |
| 4x CPU, run 3 | candidate | 601 ms / **1958** | 809 ms / 1950 | −76 then −68 | 1950 |
| 4x CPU, run 1 | group 3 as live (`598a70f0`, group 4 removed) | 494 ms / **1987** | 744 ms / 1950 | −105 then −68 | 1950 |
| 4x CPU, run 2 | group 3 as live | 559 ms / **1962** | 759 ms / 1950 | −80 then −68 | 1950 |
| 4x CPU, run 3 | group 3 as live | 610 ms / **1957** | 754 ms / 1950 | −75 then −68 | 1950 |
| 4x CPU, mark on for both readings, run 1 | candidate | 593 ms / **1958** | 776 ms / 1950 | −76 then −68 | 1950 |
| 4x CPU, mark on for both readings, run 2 | candidate | 612 ms / **1956** | 743 ms / 1950 | −74 then −68 | 1950 |

### What the runs show

- **The settle signal arrives early.** Every `whenSettled()` resolved `true`: the carousel's own settle signal (`scrollend`, then `onSettle()`), not its two-second timeout. On the first pass at 4x CPU it came while the track was still 6 to 37 px past the page.
- **Why that counts as arrived.** The carousel finds its page by rounding (`currentSlot()` is `Math.round(scrollLeft / width)`), so a track that far off counts as on the page. It then comes to rest on the page by itself.
- **The mark plays no part.** With the mark on for both readings, nothing changed between them, yet the first reading still differs. The check would fail at 4x CPU even if B18.2 did nothing at all.
- **Group 4 plays no part.** Group 3 as live, which is the production page and has no group 4, does the same.
- **At normal speed, and on the second pass at 4x CPU,** the track was on its page when the check read.
- **Nothing a user sees.** The early signal has no visible effect, because the track always comes to rest on the page. Only a harness that reads absolute screen positions immediately after `whenSettled()` can tell.
- **Normal speed has a smaller trace of the same thing.** On a page the check does not compare (Clan & School, in its second reading), the settle came after 64 ms with the track at 375 rather than 390.

## Correction

Only `IE-OTHERS-STAY-PHONE`'s reading changes, in B18.2's harness.

- **The new wait.** After the harness's own `goTo`, each of its six reads waits for the track to rest on the page it went to:
  - that page's left edge lies on the track's left edge, within 0.5 px;
  - the same `scrollLeft` holds on two frames running.
- **Why this test.** A scratch check at normal speed confirmed that at rest the active page's left edge is the track's, on four pages. It also cannot mistake the page the track just left for the destination.
- **The deadline** is Playwright's default for a wait. This is a wait for the condition the check already assumed, not a longer timeout.
- **Unchanged:** the assertion, the pages read, what is read, the check ids, the count (11) and `expected-checks.json`. No other check changes, and no application file changes.
- **Record:** `others-stay-wait-change.json`.

## Scoped proof, then a guarded continuation

This follows G5's precedent (Release 15a, `A08-UNDER-LOAD-INVESTIGATION.md`).

The corrected harness runs once on every input its result depends on in this qualification, invoked as the screen and the full suite invoke it (`others-stay-wait-validation.py`):

| Input | Expected |
|---|---|
| The candidate, normal speed | 11/11 |
| The candidate at 4x CPU, the screen's preloads (the failed condition) | 11/11 |
| Group 3 as live (`598a70f0`), as the retained full pass runs it | 11/11 |
| Group 3 as live at 4x CPU | 11/11 |
| The candidate with the Skills list's i moved 12 px under the mark, normal speed | exactly `IE-OTHERS-STAY-PHONE` fails, 10/11 |
| The same at 4x CPU | exactly `IE-OTHERS-STAY-PHONE` fails, 10/11 |

The two moved-i cases prove that the wait has not blinded the check. Their pins were committed before the proof ran (`others-stay-wait-pins.json`).

A continuation (`continue-after-others-stay-wait.py`) then checks:

- the original failure, exactly as kept;
- the change record, the proof and the file hashes;
- that nothing but B18.2's harness and group 4's own records changed since `e37037fa`.

It records the qualification as a separate file. The two full passes (`run-final-twice.py`) start only from that record. The first chain is not described as an uninterrupted pass.
