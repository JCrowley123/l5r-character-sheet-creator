# How the eight negative tests were set up

The candidate was frozen at `bc6fff00`. Each test ran in a temporary copy. The baseline removed that unit
and all later units, then matched the prior stage by SHA-256 and byte count. The second copy changed only
that unit's enable switch. The dry run checked the four unique edits and the four baseline builds.

Before chain 1, a single discovery recorded every failure ID in
[the discovery report](variants-discover-bc6fff00-chain1/summary.json). Both forms of each missing feature
gave the same IDs. [The pins](variants.json) require an exact match, exit code 1 and a complete count.

| Unit removed or disabled | Prior build | Missing control | Passed / counted in each negative case | Failure lines |
|---|---|---|---|---|
| 17.11 Wounds window | `6f47ff28` | Take damage | 0 / 3 | 4 |
| 17.12 Wound log | `4e84ce1f` | Log | 0 / 2 | 3 |
| 17.13 Rest | `8337b54c` | Rest | 0 / 4 | 5 |
| 17.14 Fight kept | `410dd042` | Close on the kept-fight note | 3 / 9 | 7 |

Each missing feature failed its installation check. Each harness then reached a control that was absent.
The harness reports that stop once as `HARNESS-ERROR`. Its `EXPECTED-IDS` check counts the unfinished set.
The verifier requires both lines and excludes only the uncounted stop from the arithmetic. The positive
suites allow zero failures. The [formal comparison](negative-bc6fff00-chain1/summary.json) matched all eight.
