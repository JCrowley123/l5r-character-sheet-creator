# The 4x CPU screen's one failure: A03's VALUES-KEPT (11 December 2026)

## What failed

Phase 16's first qualification chain (`qualification-2eef9d22.json`) passed four stages the first time:

- `removal-final`
- `chain-final`
- `variants-final`
- `dependencies`

The fifth stage, `under-load-final`, passed 220 of 221 test files at CPU x4. The one failure was test file 67, Release
15a A03's `compact-skills-harness.js`, at 36/37. The failed check was `VALUES-KEPT`, with this detail:
`{"same":false,"leak":false,"n":18}`. Switching between Play and Manage four times, then recalculating, changed the
character's saved data, though nothing of A03's own was in it.

The chain therefore ended failed, and the two full passes never started (`run-final-twice.py` refuses without a passed
chain record). The failure is kept as recorded and the stage is not re-run.

## What was found

The investigation lives in `values-kept-investigation/`. `make.py` writes a copy of A03's harness that differs only in
its two file paths and in printing which saved fields changed. `runs.sh` runs it one at a time with the screen's three
preloads. `probe.cjs` checks the mechanism directly.

| Build | Speed | Runs | Result |
|---|---|---|---|
| Phase 16 candidate `2eef9d22` | CPU x4 | 3 | 36/37 each time; the only change is `givenSpellsNote` present before, gone after |
| B19.1 as live `33ac9cd3` (by the removal chain) | CPU x4 | 3 | 37/37 each time |
| Phase 16 candidate `2eef9d22` | normal | 1 | 37/37 |

So the failure comes from Phase 16, every time at x4, and is not chance.

**The mechanism.** It is unit 16.10's "a first blank sheet saves itself", meeting the test's back door:

1. **The test seam's `applyData` predates 16.10's wrapper.** The test seam (`window.__L5R_TEST__`) is built in
   `210-test-seam-and-init.js` before `init()` runs. It keeps the `applyData` that existed then. Unit 16.10 wraps
   `applyData` later, during `init()` (once Phase 12.8 (Part K) has built its menu inside Phase 11's (Part K) toolbar hook), to end its "blank first sheet"
   state on every load.
2. **So a load through the seam leaves the sheet "blank".** A03's harness loads its character through the seam, so
   16.10's state stays on. `probe.cjs` confirmed it: `fresh` is true after the seam's load, and `currentId` is null.
3. **The test's taps then trigger a first save.** They are trusted events, and 1.2 seconds (`CL11.AUTOSAVE_DELAY`)
   after the last one, 16.10 saves the sheet as the first character. `probe.cjs` saw `firstSaves: 1` after one click.
4. **That save clears the note, by design.** It goes through `saveCharacter()`, and the automatic-entries unit AE2
   clears its "given spells" note on the player's own save. Its rule is that the note is kept "until the player saves".
5. **Timing decides where the save lands.** At normal speed it falls outside VALUES-KEPT's two readings. At x4 it
   falls between them.

**People are not affected.** The sheet's real load paths call the current `applyData`, which goes through 16.10's
wrapper. 16.10 also acts only when no character is saved at all and none is open. Only a test page reaches the seam.

## Options

### 1. Fix A03's test only

**What changes:** after its seam load, A03's harness ends 16.10's blank-sheet state, as a real load does: `fresh` set
false and the timer cleared. It does this only when 16.10 is present, as a declared test-only term in A03's and 16.10's
ROLLBACK.md.

**Pros:**
- The smallest change.
- The build you checked on your devices (`2eef9d22`) stays exactly as it is.
- It follows this phase's precedent: ten older tests already carry declared test-only terms for Phase 16.

**Cons:**
- It fixes one test. Any other test that loads through the seam and then waits over a second could meet the same
  timing one day. None did here: 220 of 221 test files passed at x4, and the whole suite passed at normal speed.

### 2. Fix 16.10's test-hook block (recommended)

**What changes:** two lines inside 16.10's own block in the shared test-seam file. They make the seam's load end
16.10's blank-sheet state, exactly as a real load does.

**Pros:**
- It removes the trap for every test, now and in later phases.
- The sheet people use behaves exactly the same.
- It stays inside 16.10's marker, so it is removed with the unit.

**Cons:**
- The build file changes (a new fingerprint). Before the new qualification: rebuild, run 16.10's and the units'
  harnesses, A03's test three times at x4, and the removal chain. Then repin the stage hashes and variant baselines
  for 16.10 and 16.9, which takes about an hour more.
- The build is no longer byte for byte the one you checked on devices. The difference is the test hook only.

### Considered and not offered

- **Change 16.10 to judge "blank" by what the sheet held at the person's first edit.** It would catch any load path,
  but it changes real behaviour in a subtle way and would need a device recheck.
- **Re-run the stage as it is.** That is never done, and it fails every time at x4 anyway.

**After either fix,** a second qualification chain runs under its own record name, as Release 15b group 5 did after
its correction. This first record stays as it is.
