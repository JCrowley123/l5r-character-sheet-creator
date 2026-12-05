# Release 15b group 4: hand-over (5 December 2026)

Branch `claude/affectionate-chebyshev-7353d2` (not on `main`). The owner's word: "Build here" (build through the preview stage, then stop for the device round). The parent session relayed the owner's word "Build group 4 in that session"; light checks, a device round, then qualify and go live, each only on the owner's word. **The build stage is done; the group waits for the owner's device round.** The ledger is not touched yet.

## Built

| Unit | Marker | Build | Commit | Preview branch |
|---|---|---|---|---|
| B19, Search's bar at the top | `PART H PHASE 15.2.15` | `2fc4e158…6a48` (17,861,809) | `92196353` | `claude/release-15b-b19-r1` |
| B07, "Filters" in Search's bar | `PART H PHASE 15.2.16` | `0bff9de7…5427` (17,869,444) | `11c2cdec` | `claude/release-15b-b07` |
| B08, More filters | `PART H PHASE 15.2.17` | `90eb6d96…78b9` (17,878,178) | `6ac919f8` | `claude/release-15b-b08` |
| B08.1, All, Clans or Families | `PART H PHASE 15.2.17.1` | `8968c117…f384` (17,886,041) | `592b9489` | `claude/release-15b-b08-1` |

Each unit's README has its own harness, without-unit run, deliberate breakages, removal and dependency results. `claude/release-15b-b19` already exists on the remote from group 3's round (an older line that this branch does not continue), so B19's preview branch is `-b19-r1`; nothing was force-pushed.

On the group's build (`8968c117…f384`):
- the light set (the 23 suite harnesses that touch Search's page, with Release 15a A03's page-wide layout harness): **24/24 harnesses, 742/742 checks** (`qa/light-g4.out`);
- the four own harnesses: B19 16/16, B07 17/17, B08 18/18, B08.1 21/21 (`qa/own-g4.out`);
- the removal chain registry's `qa/test-chain.py` with all four registered: **11/11 OK** (`qa/test-chain-g4.log`).

**Code review** (read-only, the group's diff against `main` `c9e3e90b`): `qa/code-review.md`. Ten questions checked, three low findings, nothing changed. Finding 11 is a question for the owner: typing in the bar's box from inside an entry opens the results afresh, which clears a list's filters (B19).

**Previews** (Cloudflare, one per branch): each preview's page, service worker, manifest and icons match its branch's committed build byte for byte (`qa/preview-files.log`, `qa/preview-files-2.log`). On B08.1's preview, which carries all four units, the group's four harnesses and the light set passed on the deployed files: **28 harnesses, 814/814 checks** (`qa/preview-b08-1.log`, `qa/hosted-preview/claude-release-15b-b08-1/`). B07's and B08's previews deployed after the checker's first wait had run out (it now also waits while a new branch's address answers 404), and B08's only after its branch was deleted and pushed again on the same commit at 13:47 UTC: 45 minutes after the first push it was still 404, while the commit built cleanly here (`build.py`, page `d821a86b…`, the bytes the preview then served).

**Device round:** `DEVICE-CHECKS.md` mirrors the owner's checklist (the Claude Doc [15b Group 4 Device Round Checklist](https://claude.ai/artifact/BB1jg7ATio4933v5ktreuu)): 36 checks over the four units, in the owner's default style. No test character is needed.

## Next

1. The owner's device round. Read the doc's answers into `DEVICE-CHECKS.md`, verbatim.
2. On Revise: a card first, one change per card, then the revision on its own `-r1` branch.
3. On the owner's word: qualification (the full suite, the 4× CPU screen for behaviour units), then go-live and the ledger.

## How to run things

- Environment: `PLAYWRIGHT_BROWSERS_PATH=C:/Users/jcrow/l5r-qa-tools/ms-playwright`, `NODE_PATH=C:/Users/jcrow/l5r-qa-tools/node_modules`, `PYTHONUTF8=1`, `NODE_OPTIONS` unset. One browser job at a time.
- The light set: `python -X utf8 qa/touched.py` prints the regex; run `MSYS_NO_PATHCONV=1 node <Windows path to qa/light-run.cjs> <sheet> "<regex>" <log folder>`. Under `MSYS_NO_PATHCONV=1` every path must be a Windows path (`pwd -W`): a `/c/…` path reaches Node as `C:\c\…`.
- A preview: `python -B qa/verify-preview.py --url=https://<branch-alias>.l5r-character-sheet-creator.pages.dev/ --ref=<branch> [--files-only]` (the page, service worker, manifest and icons byte for byte; then the units found in the page and the light set, on the deployed page).
- Run the light set on a COPY of the sheet when building at the same time, and never edit the Phase 0 tree while the registry's chain test runs (it asserts the live tree does not change).
- B19's `SB-LIST-BAR-PHONE` expects "Filters" while B07 is installed; B07's `SBF-SAME-FILTERS-PHONE` names Weapons' Type "Item type" while B08 is installed.
- Line endings: Markdown and JSON LF; keep an existing file's endings (B19's harness is CRLF; Phase 14's ROLLBACK has four CRLF lines at its end). Edit bytes, not `read_text`, where a file mixes them.
