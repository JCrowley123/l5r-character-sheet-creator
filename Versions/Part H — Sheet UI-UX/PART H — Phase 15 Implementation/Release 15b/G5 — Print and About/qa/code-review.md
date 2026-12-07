# Release 15b group 5: code review

7 December 2026 (Claude). One read-only review of the group as built (group build `616f88cb…47fb`): the nine fragments, the nine stylesheets, the nine seam blocks, the manifest entries, the removers and the registry entries. Nothing was changed by the review except one README sentence (finding 6).

## What was read

- **Fragments.** All nine share one body: a switch, an object with `installed`, `enabled()` and `install()`, and `install()` adding one body class. They were compared line by line with names masked: eight are identical; B12.3's adds `mark()`, `unmark()` and `UNSET` and the print listeners. None reads or writes a saved field or storage.
- **Seam blocks.** Nine guarded `Object.assign` blocks after B08.1's, each with its own `BEGIN` and `END` lines and marker. No marker-shaped prose in any unit file (every other phase is named "Phase 9 (Part H)", "Phase 4.5.35", and so on).
- **Stylesheets.** Every rule starts `html body.<class>`, so switching a unit off takes its rules away. B12's seven are inside `@media print`; B13's and B13.1's apply to screen and paper, as approved.

## Findings

| # | Unit | Kind | Finding | Outcome |
|---|---|---|---|---|
| 1 | B12.2 | nit | The Roll heading is found by position (the table's second-last heading). A later column added after Roll would hide the wrong heading. `RC-NO-ROLL-HEADING-*` reads the hidden heading's words, so it would fail; the word check would too. | Kept; the harness guards it. |
| 2 | B12.1 | nit | A picker whose chosen option has the value "" prints blank. Every such option in the sheet today is a "choose" or "none" placeholder ("— choose a skill to add —", "— none listed —", "— no Alternate Path —", "— New / unsaved —" and the like). A later picker that gives "" a real meaning would print blank. The word check on the dense character, in Play and Manage, lost no picker value. | Kept; recorded here. |
| 3 | B12.1, B12.2, B12.4, B12.6 | note | They use `:has()` (Safari 15.4, Chrome and Edge 105, Firefox 121). A browser without it drops only those rules, and that part of the print stays as it is today. | No change. |
| 4 | B12.3 | note | The Initiative sentence is marked by its exact words, between the browser's print events (and the print media query). If the sentence is ever reworded, it prints again; `SI-SIX-OFF-PAPER-*` would fail. | No change; the harness guards it. |
| 5 | B13 | note | `#buildStamp` is still written by the trunk and now shows nowhere. As the owner ruled (no About), no version shows on screen. | No change. |
| 6 | B13.1 | docs | Its README first said Phase 9 put the mon "at the end of the tab bar"; it sits in the bar between the tabs. | Fixed: "a small Clan mon in the tab bar". |
| 7 | all | check | The harnesses ask the print with the browser's print emulation at A4 width (703 px) and print real PDFs. They cannot show a printer's own margins or Safari's print engine; those are for the device round. | Device checklist. |

No correctness fault was found in the units.
