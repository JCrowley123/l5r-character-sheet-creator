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

## The first correction's scoped proof failed, 2/6, kept as run

The scoped proof was committed before it ran (`0d124a8b`) and ran once, 6 December 2026, 20:01 to 20:05 UTC. It **failed 2/6** (`others-stay-wait-validation.log`, `others-stay-wait-validation/summary.json`, one log per case):

| Input | Result |
|---|---|
| The candidate, normal speed | **10/11**: the new wait timed out (30 s) |
| The candidate at 4x CPU | **10/11**: the new wait timed out |
| Group 3 as live | **10/11**: the new wait timed out |
| Group 3 as live at 4x CPU | **10/11**: the new wait timed out |
| Moved Skills i, normal speed | 10/11, its pin, but only because the wait timed out: it proves nothing |
| Moved Skills i, 4x CPU | 10/11, its pin, and genuinely: the wait succeeded and the check read the moved i (−68 against −56) |

This first correction is withdrawn. Its proof is kept exactly as it ran and is not run again. `continue-after-others-stay-wait.py` was never run, and `run-final-twice.py` cannot start without its record.

### Why the wait never held

The probes below run no checks.

- **Probe 2, first form** (`diagnose-rest-wait.cjs`, `rest-wait-candidate-normal*.json`). It repeated the moves with the harness's setup and ran the corrected wait, character for character, after each one. The wait resolved on its second frame on every page, and the page's edge sat on the track's edge on every sampled frame.
- **A scratch copy of the corrected harness** (`scratch-copies/patch_debug.py`, run from the scratchpad, not a record). It gave the wait a 5-second deadline and printed what the wait last saw. On the check's first reading (mark off), all three pages rested and the wait resolved. On the second reading (mark on) the track came to rest on Skills at **`scrollLeft` 1559, one pixel short of the page's 1560**, with the page's edge 1 px from the track's. It stayed there for the full 5 seconds, and that was at normal speed.

So the carousel can come to rest a pixel off a page, and a test of exact alignment can never be met. The same thing would fail the original check whenever it happened on the last page the check reads (Adv & Disadv). Readings taken on the screen depend on exactly where the carousel stopped, and no wait can fix that.

### Timed frames inside the harness hide the effect

The probe's second form (`rest-wait-candidate-cpu4-timed-*.json`) and a scratch copy of the harness (`scratch-copies/patch_debug2.py`) both sampled 90 to 120 frames after each move. With those pauses every page rested exactly on its slot, at normal speed and at 4x CPU, and the harness passed. The two seconds of sampling give the sheet time to finish what the Play-to-Manage switch started. A sampler therefore cannot show the transient, but probe 1 already shows it (first table above).

## Proposed second correction: read each i against its own page (waits for the owner's word)

The check is meant to show that an i which should stay sits in the same place on its page with and without the mark. The proposed correction reads exactly that:

- each i's left edge is measured against the left edge of the carousel page it is on (`b.closest('#carTrack > *')`);
- the measurement is no longer taken against the screen, which carries the track's scroll with it;
- Kharmic Tie's reading is already against its card, and stays as it is;
- the rest is unchanged: the comparison stays exact, no wait is added, and the assertion, pages, ids, count and `expected-checks.json` all stay the same;
- the first correction's wait is removed.

A scratch feasibility run (`scratch-copies/patch_debug3.py`, the failed chain's harness with only this reading changed) read the Skills i's at **322** and the Ancestor i at **148** on their pages, with the mark off and on, and passed 11/11. That held at normal speed once and at 4x CPU three times. Those values are the resting screen positions (−68 and −1412) plus the pages' resting offsets (390 and 1560).

Before anything more runs, the owner decides whether this correction goes ahead with a new scoped proof, pinned and committed first, on the same six inputs. Only then would a continuation and the two full passes follow.

## Second correction, approved by the owner on 6 December

The owner approved the second correction and a new scoped proof. It is recorded in `others-stay-page-change.json`, and the harness goes from `27e62f75` (the failed chain's) to `8715c45b`. Since the failed chain, B18.2's harness differs in two places:

- **`H.stay`** reads each Skills i and the Ancestor's i against the left edge of its own carousel page, through a new `H.onPage`. A comment above it points here. Kharmic Tie's reading is unchanged.
- **The assertion** gains `on.skills.every(Number.isFinite)`. An i found on no page reads `null`, so without this a Skills reading could pass by reading nothing. The Ancestor's i already had `on.anc !== null`. Nothing is dropped or widened.

The first correction's `rest()` wait is gone. The check's body is the failed chain's again, apart from that one added test.

The new scoped proof is `others-stay-page-validation.py`, writing to `others-stay-page-validation/`. It runs the same six inputs once each, with the same mutation, pinned again in `others-stay-page-pins.json` before it runs. One thing is stricter than the first proof: a moved-i case passes only if the check's own detail shows the three Skills i's **12 px** further along their page with the mark on, and the Ancestor's i and Kharmic Tie unchanged. That way a timeout or an error can't match the pin, which is what made the first proof's normal-speed mutation case hollow.

If it passes 6/6, `continue-after-others-stay-page.py` records the qualification as `qualification-099e5041-others-stay-page.json`. Before it does, it asserts:

- the failed chain and the first proof are both kept exactly as committed;
- the withdrawn continuation (`continue-after-others-stay-wait.py`) was never run;
- nothing outside B18.2's harness and group 4's records has changed since `e37037fa`.

`run-final-twice.py` now opens the full passes from that record only, and refuses if the withdrawn continuation's record exists.
