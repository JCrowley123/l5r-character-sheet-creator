# Release 15b group 5: hand-over

9 December 2026 (Claude). Group 5 is built, passed the device round, is qualified and is **live**. Qualification stopped twice, each kept: once on B12.1's own picker count (corrected on the owner's word), then at the continuation's 4x CPU screen on a keystroke-timing check the live build fails too, which the owner ruled a known failure shared with the live build (8 December). Both full passes then passed in full, and group 5 went live on 9 December (see Production). **Release 15b is complete.**

## Where it is

- **Branch:** `claude/release-15b-g5-build` (the mock-ups' branch `claude/release-15b-g5-mockups-1a092c` beneath it). One preview branch per unit for the device round, each the group's commit with the Phase 0 tree at that unit's stage: `claude/release-15b-b12`, `-b12-1` … `-b12-6`, `-b13`, `-b13-1` (the last is the whole group). They hold no work of their own: delete them after the device round.
- **Units** (one per approved card, in build order): B12, B12.1, B12.2, B12.3, B12.4, B12.5, B12.6, B13, B13.1; markers `PART H PHASE 15.2.18` to `15.2.26`. Each folder has README.md, ROLLBACK.md, its harness and pinned ids, run logs, `without-unit.log`, `removal.log`, `dependencies.log`, `remove-phase.py` and `test-removal.py`.
- **Group build:** `616f88cbb8e499f62d67b57ccb2a238993a52d7c64026e13a88a61516fc547fb`, 17,910,439 bytes. Before group 5 (group 4 as live): `099e5041…24fb`, 17,887,824. Every stage's build: `qa/build/stages.json`.
- **Card 9 (About) was not built**, by the owner's answer; no About, version or credits on screen.

## What was checked

- Own harnesses on the group's build: 116/116 (`qa/own-g5.out`).
- Each unit removed alone: its own checks fail, its guards pass (`qa/build/without-each.json`).
- Light set: 25/25 harnesses, 547/547 checks (`qa/light-g5.out`).
- Print of A03's dense character: 8 → 7 pages at full size, word by word in Play and Manage on a laptop and a phone (`qa/build/keep/`).
- Removal: every unit's `test-removal.py` 10/10; byte-identical rebuild of the stage before.
- `feature-dependencies.py`: exit 0 for all nine. Declared both ways: Phase 4.5.35 and Phase 4.5.36 (their removers refuse while B12.3 is present), Phase 9 (Part H) (B13.1), and two soft ones (the Hotei Where the Sheet Spends Void fix, B12.3; the Compact Characteristic Controls fix, B12.5).
- Removal chain registry: nine entries after B08.1; `qa/test-chain.py` (`qa/test-chain-g5.log`).
- Code review: `qa/code-review.md` (no correctness fault; two nits kept and guarded by harnesses).
- Previews (`qa/build/verify-preview.py`, `verify-all.sh`; logs in `qa/preview-checks/`): every unit's preview serves its branch's build byte for byte (page, service worker, manifest, icons); on the whole group's preview (`claude-release-15b-b13-1`) the nine own harnesses and the light set pass on the deployed page, **663/663**.

## Device round

The owner's checklist: the Claude Doc [15b Group 5 Device Round Checklist](https://claude.ai/artifact/TCUR5jnPiodGy7rA2AMUM5) (group 4's structure, the owner's standard); mirror `DEVICE-CHECKS.md` (33 checks); test character `qa/device/G5 Kuni Shugenja (dense).json`.

## Device round (results)

7 December 2026: **all 33 checks Pass on the iPhone and the laptop, and all nine units Accept** (doc rev 88; recorded in `DEVICE-CHECKS.md`). The owner's first try had used the app's Print / Export PDF button, which makes the standard 4e sheet; the checklist then said which print to use (commit `b0690922`).

## Qualification (7 December 2026)

The owner's word: "I am happy to move to the qualify part and then the go live". Group 4's procedure (behaviour tier): the chain (removal, the negative variants, dependencies, the 4x CPU screen), then two full passes, each of which must pass first time; a failed stage is kept and investigated, never re-run. Everything is in `qa/qualify/`; the application qualified is `616f88cb…47fb`, 17,910,439 bytes (`qualified-sha256.txt`), the build the owner checked. `main` has not moved since group 4 went live (`7629b938`), so the candidate needs no merge.

- **Counts, pinned before any run** by arithmetic and by the recorded leaf lists (`candidate-list.json`, `retained-list.json`): candidate **7,913** (237 leaves: group 4's 7,797 in 228, plus the group's nine harnesses, 116); retained **7,724** (226 leaves: group 4 as live, less the two live-site leaves, 73 checks); the 4x CPU screen **210** leaves (group 4's 201 and the nine).
- **A correction to the records:** the nine own harnesses hold 116 checks (14 + 20 + 13 + 13 + 11 + 12 + 11 + 10 + 12), not the 126 first written in this file and the nine READMEs; every run was N/N, and the previews' 663 was already 116 + 547.
- **Trials before the chain** (not qualification stages): the dependency check 9/9 exit 0 (`pre-run-dependencies.log`); the nine baselines rebuilt exactly by removal (`verify-variants.py --dry-run`); the refusals of Phase 4.5.35's and Phase 4.5.36's removers (Part I) while B12.3 is present, each naming B12.3's stylesheet and writing nothing.
- **Variant discovery found a fault in the group's own test helper**, not in the sheet (`VARIANT-PINS.md`): `qa/build/print-lib.cjs`'s `withoutClass` always put a unit's body class back after a reading, so with a unit's switch off the harness turned the unit on itself and six switch-off cases failed only their `*-INSTALLED` check. Corrected test-only before any stage (the class goes back only if the sheet had it); the nine own harnesses 116/116 on the candidate with it (`qa/own-g5-helper-fix.out`); then all 18 cases matched the pins written from the build's evidence, none changed.

- **The chain** (17:10–17:21 UTC; `qualify-launch.log`, `qualification-616f88cb.json`) **stopped at its first stage**: removal-final **106/107** (`removal-final-616f88cb.log`). Variants, dependencies and the 4x CPU screen did not start; the full passes did not launch. Kept as it ran, not run again.
  - The failure: B12.1's harness 17/20 on the build with all of Release 15a removed and the group kept (the owner's decision 3 of 20 November), on `PC-UNCHOSEN-EMPTY-LINE` at all three readings.
  - **Cause** (`UNCHOSEN-PICKERS-INVESTIGATION.md`): the check demands exactly two unchosen pickers, the number the test character shows with Release 15a present. Without Release 15a only the Ancestor picker is shown, and it prints as an empty line exactly as intended. The sheet is right; the check counts something B12.1 does not depend on.
  - **Correction, approved by the owner** ("Yes, go ahead"): at least one unchosen picker, the Ancestor picker among them, every one an empty line; same ids and count (`unchosen-change.json`, harness `33efa4f9…` → `6f0fecf5…`).
  - **Scoped proof 3/3** (`unchosen-validation.log`): the candidate 20/20; Release 15a removed 20/20; the candidate without B12.1's unchosen-picker rule 17/20, failing exactly the three pinned `PC-UNCHOSEN-EMPTY-LINE` readings.

- **The continuation** (`ATTEMPT='-unchosen'`, 17:42–19:30 UTC; `qualify-launch-unchosen.log`, `qualification-616f88cb-unchosen.json`) **stopped at its fourth stage**:
  - removal-final **107/107**;
  - variants-final **18/18**;
  - dependencies **9/9**;
  - the 4x CPU screen **209/210** (`under-load-final-616f88cb-unchosen.log`).

  The full passes did not launch. Kept as it ran, not run again.
  - The failure: Phase 14.1's (Part K) facets harness 43/44 at 4x, on `F141-UI-KEYSTROKE-UNDER-50MS` (the slowest of ten filtered keystrokes must be under 50 ms; the harness throttles itself to 4x, so every full pass takes the same measurement). All nine group 5 harnesses passed.
  - **Cause** (`KEYSTROKE-UNDER-LOAD-INVESTIGATION.md`): not group 5's, which adds no Search code. Three runs each at 4x: group 4 as live failed the check **2 of 3**, the candidate **1 of 3**, and it was the only failure in each run. The check sits close to its limit on this machine today, with the owner's Chrome (24 processes) and the Codex app open. No check or limit was changed (the standing rule since 14 October).
  - **Quiet machine, 8 December** (the owner closed Edge, Chrome and Codex: "Please rerun"): the trial did not pass (candidate 3 of 3 failed, live 1 of 3), so no stage was started. Timed in milliseconds on a fresh page, the candidate is as fast as the live build (median slowest keystroke 25.1 against 27.5 ms; 0 of 25 over 50 ms each), and taking out its print `:has()` rules changes nothing. The check measures late in its harness, where both builds sit at about 50 ms. Not group 5's; no check changed.
  - **The owner's ruling, 8 December** ("Go with your recommendation"; `qa/qualify/keystroke-ruling.json`): `F141-UI-KEYSTROKE-UNDER-50MS` is a known failure shared with the live build. Only that check, in Phase 14.1's facets harness at exactly 43/44, may fail; every other check must pass; the check is unchanged. The kept 4x screen (209/210, that one failure) is accepted under the ruling, not run again. The full passes accept 7,912/7,913 and 7,723/7,724 only with exactly that failure, and 7,913 and 7,724 as before (`flat-suite-runner.js` `ALLOWED_FAILURE`, `final-qa.py`, `run-final-twice.py`). Proof that the allowance is that narrow: `allowance-proof.log`, 17/17, opening no browser. A keystroke-speed fix is its own later work.

- **The two full passes PASSED, both first time** (`qa/qualify/run-final-twice.log`, `final-run-1/`, `final-run-2/`, 8 December 01:26–03:31 UTC, on mains power, the machine quiet):
  - run 1: candidate **7,913/7,913** (32.5 min); the nine removed rebuilt group 4 as live exactly (`099e5041…`, 17,887,824 bytes); retained **7,724/7,724** (29.6 min);
  - run 2: candidate **7,913/7,913** (32.3 min); the same exact restoration; retained **7,724/7,724** (29.5 min).

  The ruling's allowance was not needed: `F141-UI-KEYSTROKE-UNDER-50MS` passed in all four suites. **Group 5 is qualified**; go-live next.

## Production

**9 December 2026 · group 5 live (Claude).** On the owner's word ("Go live now", then "Try again"), `main` was fast-forwarded from `7629b938` to `e7d8f06b` at 01:16:50 UTC, with no merge commit and no force (16 commits).

Production checks:

- **Files:** all seven deployed files match the qualified build (`qa/live/files-only.json`; `qa/verify-live-files.log`). The first files-only check found the page current but the service worker not yet (`qa/verify-live-files-1-sw-not-yet.log`, kept); a fetch soon after showed the expected build, and the second check matched.
  - Application `616f88cb…47fb`; service worker build `536040cc14da90f7`.
- **Harnesses:** 211 application harnesses passed **7,330/7,330** on the downloaded production files: group 4's go-live set (194 harnesses, 7,080 checks; its lists read from group 4's folder), group 5's nine harnesses (116), and the eight leaves of its light set not already among them (134), through `qa/build/light-run.cjs`.
  - **A first full run was kept** (`qa/verify-live-1-python-missing.log`, `qa/live/live-verification-1-python-missing.json`, `qa/live/live-qa-1-python-missing.log`). Phase 13's (Part K) Library harness stopped at 0/187 before any check: it starts `python` to make its test PDF, and on this machine `python` had become the Windows Store alias ("Python was not found"). The other 210 harnesses passed in that run. The re-run put Python 3.14 first on the path; nothing else changed.
  - Not kept: an attempt before that never started, because the script itself was launched with the same `python` alias. Its one-line log had the same name and was overwritten by mistake when the first full run's log was renamed.
- **Browser/offline smoke:** **22/22**.

**Evidence:** [qa/live/live-verification.json](qa/live/live-verification.json), [qa/live/live-qa.log](qa/live/live-qa.log), [qa/live/live-browser-smoke.json](qa/live/live-browser-smoke.json); `qa/verify-live.log`, `qa/browser-smoke.log`.

**How they ran:** `qa/verify-live.py` (group 4's script with the nine units added) and the Older School Choices browser smoke.

The ledger (MD and HTML: header, parts 1, 2, 3, 4 and one entry at the top of part 6), the roadmap and a CLAUDE.md line are updated. **Release 15b is complete.**

## Tools (`qa/build/`)

`units.py` (the nine units' text; `apply`), `print-pdf.cjs` and `keep-check.py` (the print and the word check), `print-lib.cjs` (the harnesses' shared helpers), `run-own.sh`, `run-light.sh`, `light-run.cjs` with `touched.py`, `make_removers.py`, `removal-all.sh`, `without-each.py`.
