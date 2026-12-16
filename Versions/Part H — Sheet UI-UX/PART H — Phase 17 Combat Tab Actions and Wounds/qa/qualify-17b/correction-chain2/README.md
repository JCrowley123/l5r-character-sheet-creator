# The Unlucky check's correction, before chain 2 (16 December 2026)

Chain 1 stopped on `UNLUCKY457-ISOLATION-01`, in Phase 4.5.7 (Part I)'s Unlucky harness (see the
[qualification README](../README.md)). Claude reviewed Codex's diagnosis against History's code and agreed:
History, Phase 7.1 (Part J), takes its first look at the sheet after 1.5 quiet seconds or at the first read,
whichever comes first, and that first look only sets the starting point. The check took its `before` snapshot
after adding Unlucky, so how many History lines it already held depended on when that first look fell. It
expected `/auditLog` alone, which assumed none.

The owner approved the correction on 16 December 2026, choosing it over a version that forced History's first
look in the test's setup. Leave the setup alone and check what the invoke does to History:

- The whole saved character is still compared before and after one GM invoke, with real dice.
- The lines History held before the invoke stay exactly as they were.
- Exactly one new line follows them: "Unlucky uses left" going to 3.
- The changed paths are Unlucky's remaining uses and that one line where it lands: `/auditLog` with no earlier
  lines, `/auditLog/1` or `/auditLog/2` with one or two.
- With History removed, it expects Unlucky's remaining uses and nothing else, as before.

Same id, and the harness keeps its 32 checks. No sleeps, no longer timeouts, no list of allowed paths, and
History is neither cleared nor ignored. The candidate `bc6fff00` and 17a's `6f47ff28` were unchanged
throughout. `verify-correction.py` checks both hashes before it starts.

## How it was shown

`verify-correction.py` runs the corrected harness and the harness as it was in chain 1
(`old-isolation-harness.cjs`, a copy of `dec16e70`'s file). It uses the suite's own preloads, adds the CPU
throttle at 4x, and adds `force-history.cjs`, a test-only preload. That preload can force History's first look
straight after each reset, or while the Unlucky rank window is open, which is chain 1's order. It can also inject
two faults the check must catch. In every mode, the page prints how many History lines are already held at each
GM invoke. One browser job at a time. The harness makes 26 invokes, and the isolation check's is the 24th.

[Results](results.json), [log](verify-correction.log), one log per run:

| Runs | Harness | Build | CPU | History's first look | Lines held at the isolation invoke | Result |
|---|---|---|---|---|---|---|
| 1, 7 | corrected | 17b, 17a | 1x | left to chance | 0, 0 | 32/32 each |
| 4, 10 | corrected | 17b, 17a | 4x | left to chance | **1** (chain 1's order, unforced), 0 | 32/32 each |
| 2, 5, 8, 11 | corrected | 17b, 17a | 1x, 4x | forced after reset | 2 | 32/32 each |
| 3, 6, 9, 12 | corrected | 17b, 17a | 1x, 4x | forced in the rank window | 1 | 32/32 each |
| 13, 15 | as in chain 1 | 17b, 17a | 1x | forced after reset | 2 | 31/32: actual `/auditLog/2` |
| 14, 16 | as in chain 1 | 17b, 17a | 1x | forced in the rank window | 1 | 31/32: actual `/auditLog/1`, chain 1's exact failure |
| 17 | corrected | 17b | 1x | fault: an invoke spends two uses | 0 | Caught: new line to "2", not "3" |
| 18 | as in chain 1 | 17b | 1x | the same fault | 0 | Missed by the isolation check (three use-count checks failed elsewhere) |
| 19 | corrected | 17b | 1x | fault: an invoke also raises Honor | 0 | Caught: `/fields/f_honorPts` and a second line |

The corrected check passes every timing on both builds, at both speeds. The check as it was fails as soon as the
first look falls early. The corrected check also catches a double spend in History's own line, which the old
check could not see.

[`rig-run-1-double-install/`](rig-run-1-double-install/) is the first run of the same 19 cases. It reached the
same verdicts, but its preload went on twice per page: Playwright's `browser.newPage` goes through
`browser.newContext`, and both were patched. So each line printed four times, and the double-spend fault spent
three uses. It is kept as it ran. The preload now marks a page once.
