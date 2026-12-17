# Phase 0.7.1 qualification

**Qualified, 17 December 2026: every stage passed on its first attempt** (results below the pins). Candidate
`5292876c`.

**Written 17 December 2026, before any stage ran (Claude).** The owner's word, 17 December: "let's skip the players
tests for now and assume that they pass. Let's move onto the qualifying and the go live". The device round's decision
is Accept on BlueStacks' results (Pie, Nougat, Android 13); the player's phone column is Not run (the Claude Doc and
`DEVICE-CHECKS.md`).

## Why these stages, and not a web release's

A web release's qualification (Phase 17's `qa/qualify-17b/README.md`) removes its units in a scratch copy, runs the
removal registry, the missing-feature variants and the dependency pins, then the whole web suite at fourfold CPU and
twice in full. Those stages test the website's application. This phase does not change it: the app's page is built
from the same source by Phase 0.7's own `build_android.py`, and its application and page hashes are the live,
qualified ones of release 17b (`bc6fff00…168ebdf`, page `aad8e06e…e31f0d`). Stage 2 checks that by hash, so a web
full pass here would run 8,371 checks on bytes that already passed them twice (16 December) and passed 7,897 on the
live site. The web suite still runs once, after go-live, on the downloaded live files (the live check below), as for
every release.

What this phase does change is the Android wrapper. Its stages are below. Each must pass on its first attempt; a
failed stage is kept, never re-run, and any correction needs the owner's OK. No check is relaxed.

## The candidate

- Branch `claude/step3-4-android-export-f4a4fb` at the commit that adds this file (the *candidate*). Its code is
  revision 1's, `0fa7a43f`: the commits since change only this unit's `README.md`, `DEVICE-CHECKS.md` and this file.
- `origin/main` is `cfec2496`, an ancestor of the candidate, so going live is a fast-forward.
- The APK the device round accepted is 1.0.1012 (GitHub Actions run #1012, commit `0fa7a43f`), the copy the owner
  downloaded to `Downloads/l5r-sheet-apk/l5r-sheet-1.0.1012.apk`.

## The stages, pinned

| # | Stage | Passes when |
|---|---|---|
| 1 | The candidate | `git diff --name-only 0fa7a43f <candidate>` names only this unit's `README.md`, `DEVICE-CHECKS.md` and `qa/qualify/README.md`; `cfec2496` is an ancestor of the candidate; the worktree is clean; the branch on GitHub is the candidate |
| 2 | Every laptop check: `qa/run-checks.py` | It ends `ALL CHECKS AS PINNED` with exit code 0: `check_unit.py` 34/34 (the website's hashes equal the live ones; only this unit's files changed; the wiring; the no-print message; LF only; the removal proof with its five spoilt copies), the harness 35/35 in modes start and after and 9/9 inert on both web views, mode none and the five variants as pinned, and 1.0.1010's page half as pinned |
| 3 | The removal on its own: `build/remove_0_7_1.py --check` | Exit code 0: removing the unit from a scratch copy gives back Phase 0.7's folder and the PDF fix's `ROLLBACK.md` byte for byte as at `cfec2496`, and the rebuilt page is unchanged |
| 4 | The accepted APK is the candidate's | In 1.0.1012: the page half (`res/C8.js`) equals the candidate's `l5r_file_export.js`; `assets/public/` holds exactly the files of a fresh `build_android.py` build of the candidate (its `www/`), byte for byte, plus Capacitor's two empty stubs `cordova.js` and `cordova_plugins.js`; the permissions its manifest names are the same set as 1.0.1010's; the signing certificate in its APK Signing Block equals 1.0.1010's (so it installs over the top, as row 1 showed) |
| 5 | The candidate's own APK build | GitHub Actions' **Android APK** run for the candidate finished with conclusion `success` |

## Going live, if all five pass

The owner's word above covers it. `main` is fast-forwarded to the candidate (plus this record), and pushed; never
forced. Cloudflare Pages then redeploys the website from `main` (the same application), and GitHub Actions builds an
APK from `main`.

## The live check, after go-live

As release 17b's: Phase 17's `qa/verify-live.py` (the seven deployed files must equal the qualified build, then 238
harnesses, 7,897 checks, on the downloaded production files) and the Older School Choices browser smoke (22/22). Its
outputs are copied into this folder's `qa/live/`, and Phase 17's own evidence files are put back as they were. Plus:
the Android APK run on `main` must succeed.

## Results, 17 December 2026

Every stage passed the first time. Nothing was re-run and no check was changed. The logs are beside this file.

| # | Stage | UTC | Outcome |
|---|---|---|---|
| 1 | The candidate | 00:23 | Passed. Since `0fa7a43f`, only this unit's `README.md`, `DEVICE-CHECKS.md` and this file; `cfec2496` an ancestor; GitHub's branch at `5292876c`. The one worktree change the log counts is the log itself, made by `tee` before `git status` ran (`stage1-candidate.log`) |
| 2 | Every laptop check | 00:24–00:31 | Passed: `ALL CHECKS AS PINNED`, exit code 0. Unit checks 34/34; the harness 35/35 (start, after) and 9/9 (inert) on both web views; mode none 10/35 on both, as pinned; variants 25, 27, 33, 29 and 26 of 35, as pinned; 1.0.1010's page half 26/35 (new web view) and 34/35 (old), as pinned (`stage2-run-checks.log`) |
| 3 | The removal | 00:31–00:32 | Passed. Phase 0.7's 64 files and the PDF fix's `ROLLBACK.md` byte-identical to `cfec2496`. The pin's last clause, the rebuilt page, is not tested by `--check` (it compares files), so it was tested once, separately: the unit removed with `--apply` in a scratch worktree of `5292876c`, then `build_android.py`; application `bc6fff00…`, site page and app page `aad8e06e…`, all the live hashes (`stage3-removal.log`) |
| 4 | The accepted APK is the candidate's | 00:32 | Passed 4/4. 1.0.1012's page half (`res/C8.js`) is the candidate's file; its six web files equal a fresh build's, plus the two empty Capacitor stubs; the same permissions as 1.0.1010 (INTERNET, and DUMP, which is the permission Android requires of callers of AndroidX's profile-installer receiver, not one the app asks for); the same signing certificate, `e4757a8f…ac21ac` (`stage4-apk.log`, `stage4_apk.py`) |
| 5 | The candidate's own APK build | 00:23–00:25 | Passed: run #1014, commit `5292876c`, attempt 1, success. Run #1013 (the docs-only commit before it, not a stage) failed at "Build the signed APK"; its log needs a GitHub sign-in. #1009 failed the same way and passed on re-run (`stage5-ci.log`) |
