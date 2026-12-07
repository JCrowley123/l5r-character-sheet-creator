# The chain's removal stage, 106/107: B12.1's PC-UNCHOSEN-EMPTY-LINE without Release 15a

7 December 2026 (Claude). Kept as it ran; not run again.

## What failed

The chain started 17:10:34 UTC (`qualify-launch.log`, `qualification-616f88cb.json`). Its first stage, `removal-final` (`test-removal-group.py`, `removal-final-616f88cb.log`), passed **106 of 107** checks and stopped the chain; variants, dependencies and the 4x CPU screen never started, and the full passes did not launch.

The one failure: `RELEASE-15A-REMOVED-RUNS-B12.1 (20)`, 17/20. This is the owner's decision 3 of 20 November 2026: all of Release 15a removed with the group kept, the rebuild verifies, and every group 5 harness runs in full on it. The other eight harnesses passed 100% on that build. The whole group came out to group 4 as live byte for byte; every unit removed alone, B08.1 removed, and the refusals of Phase 4.5.35 and 4.5.36 all passed.

## Diagnosis (a scratch rebuild, not a stage)

Release 15a's 26 units removed newest first through the removal chain, from a copy of the candidate: rebuild verifies, `ce23a2bf…`, 17,717,216 bytes. B12.1's harness on it: 17/20, failing `PC-UNCHOSEN-EMPTY-LINE` on all three readings (laptop Play, laptop Manage, phone Play). Its detail:

    [{"value":"","text":"— No Ancestor —","color":"rgba(0, 0, 0, 0)","appearance":"none","underline":true}]

On the candidate the same reading has two unchosen pickers, "— No Ancestor —" and "— choose —", both printed as empty lines. Without Release 15a the "— choose —" picker is not shown on the page, so one is left. **That one is printed exactly as B12.1 intends** (no arrow, transparent text, an underline). The check asserts `blank.length === 2`, the number of unchosen pickers the test character shows with Release 15a present, so it fails when there is one.

**Nothing a user sees is wrong:** every unchosen picker prints as an empty line on both builds. The check counts the test character's pickers, which depends on a release B12.1 does not depend on. B12.1's harness had never run without Release 15a before (the build's removal tests do not run harnesses on that build).

## Proposed correction (for the owner's approval)

B12.1's `PC-UNCHOSEN-EMPTY-LINE` asserts that there is at least one unchosen picker, that the Ancestor picker ("— No Ancestor —", Phase 4.8, present in every build) is among them, and that every unchosen picker shown is an empty line. This replaces "exactly two". Same ids, same count (20) and `expected-checks.json`; no application change.

Before any further run:
1. **A scoped proof:** the corrected harness at 20/20 on the candidate and on the Release-15a-removed build. With B12.1's empty-line rule taken out of the candidate the `PC-UNCHOSEN-EMPTY-LINE-*` checks fail, with the exact list pinned before it runs.
2. **A continuation:** the removal stage run once more in full with the corrected harness, recorded separately beside this kept failure (group 4's precedent), then the variants, dependencies and the 4x CPU screen, then the two full passes.
