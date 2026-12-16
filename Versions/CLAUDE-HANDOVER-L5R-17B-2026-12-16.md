# Claude Code handover — L5R character sheet, Phase 17b

**16 December 2026 · Windows · Europe/London**

**Resume at the failed qualification check.** The owner accepted all four Combat units. The first qualification stopped on one older Unlucky test. Release 17a remains live. The app, failing test, original results and a diagnosis are preserved together. No run is active.

## First decision

The owner approved the three test previews and starting the first qualification. At handover, approval for a test correction and a fresh qualification is still pending. If the owner has since given that approval, follow its scope. Otherwise, after verifying the checkout, ask once:

> May I fix the Unlucky test setup only, verify it on both 17a and 17b, and start a fresh qualification while keeping the first failure on record?

If the owner requests only the fix, stop after verifying and recording it. Going live and updating the ledger are separate decisions. Leave production, the published previews and the ledger alone throughout this work.

## Open the existing checkout

Use the following read-only PowerShell checks. The local branch contains the evidence that the published previews lack. The saved test lists also contain absolute paths to this checkout.

```powershell
$repo = 'C:/Users/jcrow/.codex/worktrees/p17-17b-rev1/l5r-character-sheet-creator'
Set-Location -LiteralPath $repo
$p = 'Versions/Part H — Sheet UI-UX/PART H — Phase 17 Combat Tab Actions and Wounds'
$q = "$p/qa/qualify-17b"
$sheet = 'Versions/Part F — Cross-Platform Delivery/PART F — Phase 0 Source Reorganization for Maintainability/l5r-character-sheet.html'
$test = 'Versions/PART I — Phase 4.5.7 Unlucky/qa/disadv-unlucky-harness.js'
git status --short --branch
git rev-parse HEAD
Get-FileHash -LiteralPath $sheet -Algorithm SHA256
Get-Content -LiteralPath "$q/qualification-bc6fff00-chain1.json" -Encoding UTF8
```

| Item | Verified at handover |
|---|---|
| Local branch | `codex/p17-17b-rev1`, clean |
| HEAD | `dec16e70855d88ca6fc28bd8dc653f292b7c801a` |
| 17b candidate | `bc6fff009a98606b7344d031ab0482c1d742de28fca744156c556c58d168ebdf` · 18,211,009 bytes |
| 17a rollback target | `6f47ff282c62382950c89243fff644cfb442d25361542b28d997e1746ce9ce3c` · 18,143,514 bytes |
| Local tracking ref `origin/main` | `618a1899`, an ancestor of HEAD at handover. Check the remote again before any authorised release |

If anything differs, inspect intervening work before proceeding. Preserve it. The earlier instruction to create a branch from `1d67e21a` has already been fulfilled. Starting there again would omit the revisions, device acceptance and diagnosis.

Read `$q/README.md` first, then the final three sections of `$p/README.md` and the relevant rules in `Versions/CLAUDE.md`. The earlier handover is `Versions/GPT-SESSION-KICKOFF-PHASE-17-RELEASE-17B-REVISIONS-2026-12-14.md`. Sections 6–9 cover the release procedure and project conventions. Use the current status above for completed work and permissions.

## What is already accepted

- `1f0d9239` implemented the five approved choices. The Wounds window has a Log tab and total correction. Rest shows before and after counts. Switching, importing or creating a character keeps each fight separate.
- `54b2c613` contains the device candidate. `b05d4787` records the three preview checks. See `$p/qa/build/17b-revision-1/published.json`. The application files still match the final preview commit.
- `b31139ae` records 24/24 iPhone Safari and 23/23 applicable laptop Edge results. Row 3 was iPhone-only. The original fight carry-over failure was resolved. The owner had already accepted 17.11 and accepted 17.12–17.14 on 14 December.
- The earlier regression run passed 8,278/8,278. That run preceded formal qualification. Neither of the two required full passes has started.

## Chain 1 and the evidence

From 23:39 on 14 December to 01:59 on 15 December, rollback, the 11 registry tests, all eight missing-feature cases and all fourteen dependency comparisons passed. At fourfold CPU slowdown, 234/235 files and 7,718/7,719 checks passed. The four new units passed all 93 checks.

The single failure was `UNLUCKY457-ISOLATION-01` in `$test`, around lines 191–226. The file passed 31/32. Read these paths under `$q`:

- `under-load-final-bc6fff00-chain1/131-disadv-unlucky-harness.cpu4.log` and its neighbouring `results.json`
- `diagnosis-chain1/history-modal.json` and `diagnosis-chain1/history-order.json`, with the corresponding standalone `.cjs` probes
- `qualification-bc6fff00-chain1.json`, which records the stop before either full pass

The test compares the whole saved character around a real reroll. It expected only `/disadv/0/config/remaining` and `/auditLog` to change. It saw the same counter and `/auditLog/1`. No unrelated field moved.

History establishes its baseline on the first read after reset. A pending first-save check can read the sheet while the Unlucky rank window is open. Confirming rank 4 then records the XP change before the reroll. Separate probes reproduced all three orders on local copies of **both 17a and 17b**.

| First read | History before reroll | New path |
|---|---|---|
| After rank confirmation | Empty | `/auditLog` |
| While the rank window is open | XP changed from 0 to −8 | `/auditLog/1`, exactly as observed |
| Before selecting Unlucky | XP change and Disadvantage added | `/auditLog/2` |

Each probe left three of four uses and preserved every previous History entry. This supports a test timing issue. The original failure log contains no timer trace, so the precise trigger in that run remains unconfirmed.

## Proposed correction after approval

1. Limit the change to the isolation test setup and its evidence. One option is to take the first History reading explicitly with `T.AL71.check()` immediately after the reset, before adding Unlucky, when History is enabled. Confirm the exact setup entries and their order against both builds. Keep the History-disabled case working.
2. Retain the full recursive comparison, the original ID, 32 checks and real dice. Require one use spent, the prior History entries unchanged and exactly one matching new entry. The probes recorded `Unlucky uses left` with `from: null` and `to: "3"`. Do not accept a menu of possible paths, ignore History, clear it to hide differences, add sleeps or lengthen timeouts.
3. Verify the corrected test on the frozen candidate and exact 17a, including under CPU slowdown and with the early read exercised. Use the saved diagnostic evidence to check the timing case. The local copy at `C:/Users/jcrow/Documents/Codex/2026-12-14/pl/work/17a.html` was previously verified. Recheck its hash before use. Record the correction in the relevant QA and rollback notes. Confirm the candidate hash is unchanged.
4. Both full-suite runners already pin Unlucky at 32. Keep all existing pins. Preserve chain 1 as failed, including its logs, probes and stage JSON. Use LF for Markdown and JSON, commit with `-c core.autocrlf=false`, and preserve the eight CR bytes in `Versions/CLAUDE.md`.

## Fresh qualification only if authorised

Use the same PowerShell session as above. The real Python directory must lead PATH so the older Library and web-app tests find it.

```powershell
$py = 'C:/Users/jcrow/AppData/Local/Python/pythoncore-3.14-64/python.exe'
$env:PYTHONUTF8 = '1'
$env:L5R_PYTHON = $py
$env:Path = (Split-Path -Parent $py) + ';' + $env:Path
$env:NODE_PATH = 'C:/Users/jcrow/l5r-qa-tools/node_modules'
$env:PLAYWRIGHT_BROWSERS_PATH = 'C:/Users/jcrow/l5r-qa-tools/ms-playwright'
$env:NODE_OPTIONS = $null
```

- Use `$q`, the 17b folder. The sibling `qa/qualify` is the historical 17a run. Keep `qualified-sha256.txt` unchanged. After verifying the correction, check that no chain 2 record, full-run folder or `full-launched.txt` exists. If any exists, inspect it before proceeding. Never erase a lock or overwrite evidence.
- For the approved new attempt, set `$q/qualified-chain.txt` to `2` with a trailing LF. Keep the prior lists, variant and dependency pins. Verify counts and paths. The slowdown screen must include all 235 files, including Phase 16 and 17a's twenty harnesses by name.
- On mains power, run one browser job at a time in the background. The launchers keep Windows awake. Leave the source tree frozen throughout. Capture the launcher outputs in new logs under `$q` tagged `bc6fff00-chain2`.
- From the repository root run `& $py -B "$q/qualify-before-full.py"` once. Verify exit 0, all five stages passed in `qualification-bc6fff00-chain2.json` and all 235 slowdown results passed. A failure stops the attempt. Preserve it, investigate and obtain owner approval before any further correction.
- Only after all five stages pass, run `& $py -B "$q/run-final-twice.py" 1` once. The argument is **1** because it selects full passes 1 and 2, independently of the chain number. Use the repository launchers directly. The original scratch launcher was specific to chain 1.
- Each fresh pass must show 8,371/8,371 in 262 files, then removal of exactly four units through 17.10, byte-identical restoration of 17a and 8,205/8,205 in 256 retained files. Verify both summaries, no reused results or allowed failures, and the unchanged candidate hash.

Record the outcome alongside chain 1 in the qualification and Phase 17 READMEs. Commit the local evidence and report back. Even after a successful qualification, wait for the owner's explicit release decision before pushing to main. The previous permission covered only the three test previews.
