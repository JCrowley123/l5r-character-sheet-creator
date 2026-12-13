# Release 17a variant pins

Written 13 December 2026 from the one discovery (`variants-discover.log`, `variants-discover-6f47ff28-chain1/`),
before the chain. Each unit has two cases, run through its own harness:

- **baseline**: the frozen candidate with that unit and every later one removed by the removal chain (the stage
  `qa/build/chain.py` recorded before the unit, `qa/build/stages.json`; checked by hash);
- **disabled**: the frozen candidate with the unit's `*_ENABLED` constant set to false.

A pin is the exact sorted list of FAIL lines (`variants.json`). The count must be complete. Phase 17's harness core,
like Phase 16's, prints a harness that stops as one uncounted `FAIL HARNESS-ERROR` line, and counts the checks it never
reached through `FAIL EXPECTED-IDS`. So a case matches only when it exits 1, its FAIL lines equal the pin, and the
failures counted (passed to total) equal the FAIL lines less that one uncounted line. A stop is accepted only together
with `EXPECTED-IDS`. The units' harnesses are unchanged.

| Case | Passed / total | FAIL lines | Harness stopped |
|---|---|---|---|
| `17.1:baseline` | 0/9 | 10 | yes |
| `17.2:baseline` | 0/5 | 6 | yes |
| `17.3:baseline` | 0/4 | 5 | yes |
| `17.4:baseline` | 2/7 | 5 | no |
| `17.5:baseline` | 0/3 | 4 | yes |
| `17.6:baseline` | 0/5 | 6 | yes |
| `17.7:baseline` | 0/2 | 3 | yes |
| `17.8:baseline` | 1/5 | 5 | yes |
| `17.9:baseline` | 0/4 | 5 | yes |
| `17.10:baseline` | 3/9 | 6 | no |
| `17.1:disabled` | 0/9 | 10 | yes |
| `17.2:disabled` | 0/5 | 6 | yes |
| `17.3:disabled` | 0/4 | 5 | yes |
| `17.4:disabled` | 2/7 | 5 | no |
| `17.5:disabled` | 0/3 | 4 | yes |
| `17.6:disabled` | 0/5 | 6 | yes |
| `17.7:disabled` | 0/3 | 4 | yes |
| `17.8:disabled` | 1/5 | 5 | yes |
| `17.9:disabled` | 0/4 | 5 | yes |
| `17.10:disabled` | 3/9 | 6 | no |
