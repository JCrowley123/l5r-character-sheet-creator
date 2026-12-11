# Phase 16 variant pins

Written 11 December 2026 from the one discovery (`variants-discover.log`, `variants-discover-2eef9d22/`), before
the chain. Each unit has two cases, run through its own harness:

- **baseline**: the frozen candidate with that unit and every later one removed by the removal chain (the stage
  `qa/build/chain.py` recorded before the unit; checked by hash);
- **disabled**: the frozen candidate with the unit's `*_ENABLED` constant set to false.

A pin is the exact sorted list of FAIL lines. The count must be complete. Phase 16's harness core prints a
harness that stops as one uncounted `FAIL HARNESS-ERROR` line, and counts the checks it never reached through
`FAIL EXPECTED-IDS`. So a case matches only when it exits 1, its FAIL lines equal the pin, and the failures
counted (passed to total) equal the FAIL lines less that one uncounted line. A stop is accepted only together
with `EXPECTED-IDS`. The units' harnesses are unchanged.

| Case | Passed / total | FAIL lines | Harness stopped |
|---|---|---|---|
| `16.1:baseline` | 0/3 | 4 | yes |
| `16.1:disabled` | 0/3 | 4 | yes |
| `16.2:baseline` | 2/16 | 14 | no |
| `16.2:disabled` | 2/16 | 14 | no |
| `16.3:baseline` | 6/10 | 4 | no |
| `16.3:disabled` | 6/10 | 4 | no |
| `16.4:baseline` | 0/3 | 4 | yes |
| `16.4:disabled` | 0/3 | 4 | yes |
| `16.5:baseline` | 4/8 | 4 | no |
| `16.5:disabled` | 4/8 | 4 | no |
| `16.6:baseline` | 0/3 | 4 | yes |
| `16.6:disabled` | 0/3 | 4 | yes |
| `16.7:baseline` | 6/7 | 1 | no |
| `16.7:disabled` | 6/7 | 1 | no |
| `16.8:baseline` | 4/16 | 12 | no |
| `16.8:disabled` | 4/16 | 12 | no |
| `16.10:baseline` | 8/17 | 10 | yes |
| `16.10:disabled` | 11/23 | 12 | no |
| `16.9:baseline` | 0/2 | 3 | yes |
| `16.9:disabled` | 0/2 | 3 | yes |

The exact lists are in `variants.json`.
