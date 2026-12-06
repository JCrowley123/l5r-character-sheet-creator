# Release 15b group 4: hand-over (6 December 2026)

Branch `claude/affectionate-chebyshev-7353d2` (not on `main`). The owner's word: "Build here" (build through the preview stage, then stop for the device round). The parent session relayed the owner's word "Build group 4 in that session"; light checks, a device round, then qualify and go live, each only on the owner's word. **The build stage and the device round are done (all four units accepted). The removability double-check passed. The owner answered the check-8 card (6 December: Approve, Approve, Keep the filters), and B19 revision 1 is built and light-checked; its short device check passed (6 December: 6/6 Pass on both devices, Accept). Qualification waits on the owner's word.** The ledger is not touched yet.

## Built

| Unit | Marker | Build | Commit | Preview branch |
|---|---|---|---|---|
| B19, Search's bar at the top | `PART H PHASE 15.2.15` | `2fc4e158…6a48` (17,861,809) | `92196353` | `claude/release-15b-b19-r1` |
| B07, "Filters" in Search's bar | `PART H PHASE 15.2.16` | `0bff9de7…5427` (17,869,444) | `11c2cdec` | `claude/release-15b-b07` |
| B08, More filters | `PART H PHASE 15.2.17` | `90eb6d96…78b9` (17,878,178) | `6ac919f8` | `claude/release-15b-b08` |
| B08.1, All, Clans or Families | `PART H PHASE 15.2.17.1` | `8968c117…f384` (17,886,041) | `592b9489` | `claude/release-15b-b08-1` |
| B19 revision 1 (the check-8 fixes), with all four | `PART H PHASE 15.2.15` | `099e5041…24fb` (17,887,824) | `9d7086f5` | `claude/release-15b-b19-check8` |

Each unit's README has its own harness, without-unit run, deliberate breakages, removal and dependency results. `claude/release-15b-b19` already exists on the remote from group 3's round (an older line that this branch does not continue), so B19's preview branch is `-b19-r1`; nothing was force-pushed.

On the group's build (`8968c117…f384`):
- the light set (the 23 suite harnesses that touch Search's page, with Release 15a A03's page-wide layout harness): **24/24 harnesses, 742/742 checks** (`qa/light-g4.out`);
- the four own harnesses: B19 16/16, B07 17/17, B08 18/18, B08.1 21/21 (`qa/own-g4.out`);
- the removal chain registry's `qa/test-chain.py` with all four registered: **11/11 OK** (`qa/test-chain-g4.log`).

**Code review** (read-only, the group's diff against `main` `c9e3e90b`): `qa/code-review.md`. Ten questions checked, three low findings, nothing changed. Finding 11 is a question for the owner: typing in the bar's box from inside an entry opens the results afresh, which clears a list's filters (B19).

**Previews** (Cloudflare, one per branch): each preview's page, service worker, manifest and icons match its branch's committed build byte for byte (`qa/preview-files.log`, `qa/preview-files-2.log`). On B08.1's preview, which carries all four units, the group's four harnesses and the light set passed on the deployed files: **28 harnesses, 814/814 checks** (`qa/preview-b08-1.log`, `qa/hosted-preview/claude-release-15b-b08-1/`). B07's and B08's previews deployed after the checker's first wait had run out (it now also waits while a new branch's address answers 404), and B08's only after its branch was deleted and pushed again on the same commit at 13:47 UTC: 45 minutes after the first push it was still 404, while the commit built cleanly here (`build.py`, page `d821a86b…`, the bytes the preview then served).

**Device round:** `DEVICE-CHECKS.md` mirrors the owner's checklist (the Claude Doc [15b Group 4 Device Round Checklist](https://claude.ai/artifact/BB1jg7ATio4933v5ktreuu)): 36 checks over the four units, in the owner's default style. No test character is needed.

**The device round** (5 December 2026), recorded verbatim in `DEVICE-CHECKS.md`:
- Every check passed on both devices, 36 of 36 on each.
- **All four units: Accept.**
- One comment, on check 8, is traced to B19: after typing in the bar's box, the results open at the old scroll position, not at their top.
- The same probe found a second fault: typing from an entry loses the box's focus after the first letter (`qa/probe-check8.cjs`, `qa/probe-check8.out`). Its cause was first misread as `CL11.open`; corrected 6 December (Phase 14 hides its own box while an entry shows, and its own listener draws with the entry still open).
- Neither is fixed yet.

**The check-8 card** (6 December, the owner's "Card for the fixes"): `CHECK8-FIXES.md`, board https://claude.ai/artifact/7BjS748fGiX321iVdxGLT9 (answers in its `answers` collection). Three cards: the results open at their top (`b19top`), every letter goes in from an entry (`b19focus`), and typing from an entry keeps the list's filters (`b19filters`, the code review's finding 11). All three were tried on scratch copies of the group build (`qa/fix-card/make_after.py`); nothing is built.

**Removability double-check** (the owner asked for it before moving on): `REMOVABILITY.md`.
- Every combination of the four units was removed, in every order: 34 orders over 11 combinations (`qa/removal-matrix.py`).
- The order never changes the result.
- Combinations that match an earlier stage give that stage's commit exactly, and all four removed give `main` `c9e3e90b` exactly.
- The only refusal is the declared one: B19 refuses while B07 is present.
- The seven combinations never built before were checked on their own harnesses and the light set: all passed, 742/742 each (`qa/combo-checks.py`).

**B19 revision 1** (6 December, after the owner's "I've answered"): all three card answers as recommended. B19's input listener now leaves an entry through its own Back before Phase 14 draws (every letter goes in, the filters are kept) and sets the results at their top. Records in B19's README, "Revision 1":
- B19's harness 21/21 (five new key-by-key `SB-TYPE-*` checks; 16/21 on the build before, exactly the five; each of three deliberate breakages fails its own checks);
- B07 17/17, B08 18/18, B08.1 21/21 (`qa/own-rev1.out`); the light set 24/24, 742/742 (`qa/light-rev1.out`);
- the four removal tests 10/10 each (B07's, B08's and B08.1's predecessors re-pinned to the stages as revised); `qa/test-chain.py` 11/11 (`qa/test-chain-rev1.log`); the removal matrix PASSED with stages compared as revised (`qa/removal-matrix-rev1.out`; `removal-matrix.py` gained that comparison and `--report=`);
- preview `claude/release-15b-b19-check8`: served at https://claude-release-15b-b19-check.l5r-character-sheet-creator.pages.dev/ (the address is cut to 28 characters). The page, service worker, manifest and icons match the committed build (page `5d623ccc…8a82`, 17,894,601 bytes, source `099e5041…24fb`); on the deployed page the four units' harnesses and the light set passed, **28 harnesses, 819/819** (`qa/preview-b19-check8.log`, `qa/hosted-preview/claude-release-15b-b19-check/`). The two earlier attempts waited on the uncut address and found no deployment (`qa/preview-b19-check8-first.log`, `-second.log`);
- the short device check: the Claude Doc [15b Group 4 B19 Revision 1 Device Check](https://claude.ai/artifact/8jcC2BtoKYNNUjJ1dpabU5), six checks, mirrored at the end of `DEVICE-CHECKS.md`.
- the owner's results (6 December, doc revision 18): all six checks **Pass** on the iPhone (Safari) and the laptop (Edge); **Decision: Accept**; no comments.

## Next

1. On the owner's word: qualification (the full suite, the 4× CPU screen for behaviour units), then go-live and the ledger. (B19 revision 1's short device check is done: 6/6 Pass on both devices, Accept.)

## How to run things

- Environment: `PLAYWRIGHT_BROWSERS_PATH=C:/Users/jcrow/l5r-qa-tools/ms-playwright`, `NODE_PATH=C:/Users/jcrow/l5r-qa-tools/node_modules`, `PYTHONUTF8=1`, `NODE_OPTIONS` unset. One browser job at a time.
- The light set: `python -X utf8 qa/touched.py` prints the regex; run `MSYS_NO_PATHCONV=1 node <Windows path to qa/light-run.cjs> <sheet> "<regex>" <log folder>`. Under `MSYS_NO_PATHCONV=1` every path must be a Windows path (`pwd -W`): a `/c/…` path reaches Node as `C:\c\…`.
- A preview: `python -B qa/verify-preview.py --url=https://<branch-alias>.l5r-character-sheet-creator.pages.dev/ --ref=origin/<branch> [--files-only]` (`origin/`: a preview branch exists only on the remote). **A preview's address is the branch name with `/` as `-`, cut to 28 characters:** `claude/release-15b-b19-check8` is at `claude-release-15b-b19-check` (found 6 December after 37 minutes of 404 at the uncut address; the delete and re-push in between was not needed). (the page, service worker, manifest and icons byte for byte; then the units found in the page and the light set, on the deployed page).
- Run the light set on a COPY of the sheet when building at the same time, and never edit the Phase 0 tree while the registry's chain test runs (it asserts the live tree does not change).
- B19's `SB-LIST-BAR-PHONE` expects "Filters" while B07 is installed; B07's `SBF-SAME-FILTERS-PHONE` names Weapons' Type "Item type" while B08 is installed.
- Line endings: Markdown and JSON LF; keep an existing file's endings (B19's harness is CRLF; Phase 14's ROLLBACK has four CRLF lines at its end). Edit bytes, not `read_text`, where a file mixes them.
