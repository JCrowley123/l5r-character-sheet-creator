# How the fourteen negative tests were set up

The candidate was frozen at `451c53e4`. Each test ran in a temporary copy. The baseline removed that unit
and all later units, then matched the stage before it by SHA-256 and byte count (Phase 18's `qa/build/stages.json`).
The second copy changed only that unit's enable switch. The dry run checked the seven unique edits and the seven
baseline builds ([log](pre-run-variants-dry-run.log)).

Before chain 1, a single discovery recorded every failure ID in
[the discovery report](variants-discover-451c53e4-chain1/summary.json). For six units both forms of the missing
feature gave the same IDs; 18.1's differ, as explained below the table. A second discovery against the written pins matched all fourteen
([report](variants-discover-451c53e4-chain1-2/summary.json)). [The pins](variants.json) require an exact match,
exit code 1 and a complete count.

| Unit removed or disabled | Stage before | Missing piece | Passed / counted in each negative case | Failure lines |
|---|---|---|---|---|
| 18.1 Outfit reader | `bc6fff00` (17b as live) | The reader | 0 / 2 removed; 15 / 16 switched off | 3 removed; 1 switched off |
| 18.2 Ashigaru and riding armour | `b6454220` | The two armour types | 0 / 9 | 9 |
| 18.3 The outfit where it belongs | `1b4b129d` | Placing the outfit (armour, weapons, koku, belongings) | 0 / 10 | 11 |
| 18.4 The Outfit step in the wizard | `6bbb3fcc` | The wizard's Outfit step | 0 / 3 | 4 |
| 18.5 Outfit choices in the check | `e825d682` | The check's outfit line | 0 / 4 | 5 |
| 18.6 Sort my outfit | `6613ae8b` | Sort my outfit | 0 / 5 | 6 |
| 18.7 Ruined City Survivor follows the outfit | `edd39a61` | The Survivor's outfit lines | 1 / 7 | 6 |

18.1's two forms differ, as expected: removed, the harness stops at the reader it needs (`HARNESS-ERROR`) and
`EXPECTED-IDS` counts the unfinished set; switched off, the reader's functions are still defined, so every other
check runs and only its installation check fails.

Where a missing feature stops the harness, it reports that stop once as `HARNESS-ERROR`. Its `EXPECTED-IDS` check
counts the unfinished set. The verifier requires both lines and excludes only the uncounted stop from the arithmetic.
The positive suites allow zero failures.
