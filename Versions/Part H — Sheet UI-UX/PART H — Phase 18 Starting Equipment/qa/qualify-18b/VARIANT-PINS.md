# How the twelve negative tests were set up

The candidate was frozen at `20396fa0`. Each test ran in a temporary copy. The baseline removed that unit and all
later units, then matched the stage before it by SHA-256 and byte count (Phase 18's `qa/build/stages.json`). The
second copy changed only that unit's enable switch. The dry run checked the six unique edits and the six baseline
builds ([log](pre-run-variants-dry-run.log)).

Before chain 1, a single discovery recorded every failure ID in
[the discovery report](variants-discover-20396fa0-chain1/summary.json) ([log](variants-discover-20396fa0-chain1.log)).
For all six units both forms of the missing feature gave the same IDs. A second discovery against the written pins
matched all twelve ([report](variants-discover-20396fa0-chain1-2/summary.json)). [The pins](variants.json) require an
exact match, exit code 1 and a complete count.

| Unit removed or disabled | Stage before | Missing piece | Passed / counted in each negative case | Failure lines |
|---|---|---|---|---|
| 18.11 The Add Weapon window | `451c53e4` (18a as live) | The window | 1 / 7 | 7 |
| 18.12 A weapon of your own | `e7c2be39` | Something else... at the foot of the window | 0 / 3 | 4 |
| 18.13 Each weapon's facts on its row | `5186b15e` | The facts on each row | 5 / 14 | 9 |
| 18.14 Edit on each weapon | `45ca7ead` | Edit on each weapon | 0 / 3 | 4 |
| 18.15 One weapons list | `8777f0e4` | One list on screen | 4 / 11 | 7 |
| 18.16 Buttons beside the name on wider screens | `44310b7c` | Buttons beside the name | 4 / 10 | 6 |

18.11, 18.12 and 18.14 stop at the piece they need. Switched off, each unit's own functions are still defined but its
installed check fails, so the harness stops in the same place as when the unit is removed.

Where a missing feature stops the harness, it reports that stop once as `HARNESS-ERROR`. Its `EXPECTED-IDS` check
counts the unfinished set. The verifier requires both lines and excludes only the uncounted stop from the arithmetic.
The positive suites allow zero failures.
