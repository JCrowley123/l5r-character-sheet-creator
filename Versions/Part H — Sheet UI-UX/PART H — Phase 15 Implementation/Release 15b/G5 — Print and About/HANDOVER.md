# Release 15b group 5: hand-over

7 December 2026 (Claude). Group 5 is built and stopped for the device round. Nothing is on `main`; the ledger is not edited until go-live.

## Where it is

- **Branch:** `claude/release-15b-g5-build` (the mock-ups' branch `claude/release-15b-g5-mockups-1a092c` beneath it). One preview branch per unit for the device round, each the group's commit with the Phase 0 tree at that unit's stage: `claude/release-15b-b12`, `-b12-1` … `-b12-6`, `-b13`, `-b13-1` (the last is the whole group). They hold no work of their own: delete them after the device round.
- **Units** (one per approved card, in build order): B12, B12.1, B12.2, B12.3, B12.4, B12.5, B12.6, B13, B13.1; markers `PART H PHASE 15.2.18` to `15.2.26`. Each folder has README.md, ROLLBACK.md, its harness and pinned ids, run logs, `without-unit.log`, `removal.log`, `dependencies.log`, `remove-phase.py` and `test-removal.py`.
- **Group build:** `616f88cbb8e499f62d67b57ccb2a238993a52d7c64026e13a88a61516fc547fb`, 17,910,439 bytes. Before group 5 (group 4 as live): `099e5041…24fb`, 17,887,824. Every stage's build: `qa/build/stages.json`.
- **Card 9 (About) was not built**, by the owner's answer; no About, version or credits on screen.

## What was checked

- Own harnesses on the group's build: 126/126 (`qa/own-g5.out`).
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

## Tools (`qa/build/`)

`units.py` (the nine units' text; `apply`), `print-pdf.cjs` and `keep-check.py` (the print and the word check), `print-lib.cjs` (the harnesses' shared helpers), `run-own.sh`, `run-light.sh`, `light-run.cjs` with `touched.py`, `make_removers.py`, `removal-all.sh`, `without-each.py`.
