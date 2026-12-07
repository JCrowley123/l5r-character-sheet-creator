# G5 device checks — mirror

7 December 2026 (Claude). In the owner's default checklist style (1 December): one preview per unit, compared with the one before; each unit's preview link at the start of its section; a numbered table of checks (numbered across the group) with Pass / Fail / Not run per device and a Comments column after Laptop Edge; a decision per unit (Accept / Revise / Remove); Comments at the end.

**The owner's checklist** is the Claude Doc [15b Group 5 Device Round Checklist](https://claude.ai/artifact/TCUR5jnPiodGy7rA2AMUM5), in the structure of group 4's (the owner's standard from 7 December 2026). This file mirrors it; the owner's results are recorded here, verbatim, when they come.

Each check has Pass / Fail / Not run for the iPhone (Safari) and the laptop (Edge), and a Comments column; a **Decision** (Accept / Revise / Remove) follows each unit's table, and Comments end the doc.

**Test character:** `G5 Kuni Shugenja (dense).json` (in `qa/device/`, and sent to the owner in the chat). It is Release 15a A03's dense character, the one every group 5 measurement was made on: a Crab Kuni Shugenja with many Skills, Advantages, Disadvantages, weapons, spells and equipment, including Seven Fortunes' Curse (Hotei), Lord Moon's Curse, a custom weapon and Missing Limb. Import it on each preview with Import JSON on the Characters screen, then open it.

**Which print to use** (added 7 December 2026, after the owner's first try produced the standard 4e sheet). B12 changes only the browser's own print, the one that prints the sheet as it looks on screen. The app's buttons no longer lead there: 🖨 Print / Export PDF, and Export to PDF in a character's ⋯ menu on the Characters screen, both make the standard 4e character sheet (the template export, since 25–27 October), which group 5 leaves alone. So a PDF made that way shows none of checks 1 to 32; only check 33 uses it. For every other "print", use the browser's own command. Laptop: Edge, Ctrl+P (or Edge's ⋯ menu, then Print), paper A4, scale Default. iPhone: open the link in Safari itself (an app opened from the Home Screen has no Print), then Safari's Share button (on newer iPhones it sits in Safari's ⋯ menu), then Print; the preview shows each page and the page count. No paper is needed.

| Unit | Preview | Compared with | Checks |
|---|---|---|---|
| B12 The Rings row fits the page | [claude-release-15b-b12](https://claude-release-15b-b12.l5r-character-sheet-creator.pages.dev/) | [the live app](https://l5r-character-sheet-creator.pages.dev/) (group 4) | 1–4 |
| B12.1 No buttons on paper | [claude-release-15b-b12-1](https://claude-release-15b-b12-1.l5r-character-sheet-creator.pages.dev/) | B12 preview | 5–10 |
| B12.2 No Roll column on paper | [claude-release-15b-b12-2](https://claude-release-15b-b12-2.l5r-character-sheet-creator.pages.dev/) | B12.1 preview | 11–12 |
| B12.3 Screen instructions stay on screen | [claude-release-15b-b12-3](https://claude-release-15b-b12-3.l5r-character-sheet-creator.pages.dev/) | B12.2 preview | 13–16 |
| B12.4 Advantages beside Disadvantages | [claude-release-15b-b12-4](https://claude-release-15b-b12-4.l5r-character-sheet-creator.pages.dev/) | B12.3 preview | 17–18 |
| B12.5 Sections run on | [claude-release-15b-b12-5](https://claude-release-15b-b12-5.l5r-character-sheet-creator.pages.dev/) | B12.4 preview | 19–22 |
| B12.6 No empty panels on paper | [claude-release-15b-b12-6](https://claude-release-15b-b12-6.l5r-character-sheet-creator.pages.dev/) | B12.5 preview | 23–24 |
| B13 The footer goes | [claude-release-15b-b13](https://claude-release-15b-b13.l5r-character-sheet-creator.pages.dev/) | B12.6 preview | 25–27 |
| B13.1 The mon leaves the tab bar | [claude-release-15b-b13-1](https://claude-release-15b-b13-1.l5r-character-sheet-creator.pages.dev/) | B13 preview | 28–30 |
| The whole group | [claude-release-15b-b13-1](https://claude-release-15b-b13-1.l5r-character-sheet-creator.pages.dev/) | [the live app](https://l5r-character-sheet-creator.pages.dev/) | 31–33 |

Checked before sending: each preview serves its branch's build byte for byte, and on the last one every harness of the group and the light set pass on the deployed page (663/663; `qa/preview-checks/`). Each preview also contains every unit before it, so the last one shows the whole group. Rows marked (optional) can be left blank. A row that names one device: mark the other Not run.

## The checks

### B12 · The Rings row fits the page

Preview: [claude-release-15b-b12](https://claude-release-15b-b12.l5r-character-sheet-creator.pages.dev/), compared with [the live app](https://l5r-character-sheet-creator.pages.dev/). Import and open the test character, then print.

| # | Check |
|---|---|
| 1 | On paper the Rings row's five cards sit inside the Rings box, side by side; Earth is not cut off at the paper's edge (on the live app it is) |
| 2 | Each trait's name is whole on one line (STAMINA, WILLPOWER, PERCEPTION…) and every trait's number prints |
| 3 | The print is at full size: the same text reads slightly larger than in the live app's print. (With this unit alone the character takes 9 pages, one more than the live app; the later units bring it to 7) |
| 4 | On screen the Rings page looks as before |

**Decision:** Accept / Revise / Remove

### B12.1 · No buttons on paper

Preview: [claude-release-15b-b12-1](https://claude-release-15b-b12-1.l5r-character-sheet-creator.pages.dev/), compared with [claude-release-15b-b12](https://claude-release-15b-b12.l5r-character-sheet-creator.pages.dev/). Test character open, then print.

| # | Check |
|---|---|
| 5 | No button prints: no i beside Advantages and Disadvantages, no Cast, no ?, no "Add 1.5 koku" or "Already added", no "Resist Lord Moon", no weapon's eye |
| 6 | Still printed: the Void Point circles, the spell-slot circles, and the Affinity and Deficiency badges (without their i) |
| 7 | Each chosen picker prints its value only, with no arrow (Clan, Family, School, Missing Limb, Seven Fortunes' Curse…) |
| 8 | A picker with nothing chosen prints as an empty line (no "— choose —", no "— No Ancestor —") |
| 9 | Laptop: in Manage, print again: no Choose… or Change buttons print either (on the iPhone: Not run) (optional) |
| 10 | On screen every button and picker is as before |

**Decision:** Accept / Revise / Remove

### B12.2 · No Roll column on paper

Preview: [claude-release-15b-b12-2](https://claude-release-15b-b12-2.l5r-character-sheet-creator.pages.dev/), compared with [claude-release-15b-b12-1](https://claude-release-15b-b12-1.l5r-character-sheet-creator.pages.dev/). Test character open, then print.

| # | Check |
|---|---|
| 11 | On paper the Skills table has no ROLL column, and the other columns share its width |
| 12 | On screen each Skill still has its die |

**Decision:** Accept / Revise / Remove

### B12.3 · Screen instructions stay on screen

Preview: [claude-release-15b-b12-3](https://claude-release-15b-b12-3.l5r-character-sheet-creator.pages.dev/), compared with [claude-release-15b-b12-2](https://claude-release-15b-b12-2.l5r-character-sheet-creator.pages.dev/). Test character open (no Initiative score set), then print.

| # | Check |
|---|---|
| 13 | None of these print: the Void card's "Click a filled circle to spend a Void Point…"; "Purchase the Multiple Schools Advantage to enable this."; "Roll Initiative, or type the total you rolled."; "Custom weapon — rolls whatever you type…"; Hotei's two notes about the Void button |
| 14 | Rules text still prints: each Ring's "Ring = lower of its two traits (auto)", and Hotei's own line on Seven Fortunes' Curse |
| 15 | On screen the same sentences are where they were (Hotei's two notes behind Hotei's i) |
| 16 | Type an Initiative total on the Combat page and print again: the Initiative line's arithmetic prints (optional) |

**Decision:** Accept / Revise / Remove

### B12.4 · Advantages beside Disadvantages

Preview: [claude-release-15b-b12-4](https://claude-release-15b-b12-4.l5r-character-sheet-creator.pages.dev/), compared with [claude-release-15b-b12-3](https://claude-release-15b-b12-3.l5r-character-sheet-creator.pages.dev/). Test character open, then print.

| # | Check |
|---|---|
| 17 | On paper Advantages start at the top of their column, level with Disadvantages (before, they started part-way down) |
| 18 | On screen Advantages & Disadvantages look as before |

**Decision:** Accept / Revise / Remove

### B12.5 · Sections run on

Preview: [claude-release-15b-b12-5](https://claude-release-15b-b12-5.l5r-character-sheet-creator.pages.dev/), compared with [claude-release-15b-b12-4](https://claude-release-15b-b12-4.l5r-character-sheet-creator.pages.dev/). Test character open, then print.

| # | Check |
|---|---|
| 19 | Fewer pages than on the B12.4 preview, and no page left half empty because the next section would not fit |
| 20 | Nothing is cut across two pages: an Advantage or other entry, a table row, a Ring card, the Honour / Glory / Status / Taint boxes, a Combat panel, a field and its label |
| 21 | No heading sits alone at the foot of a page; a table that runs on to the next page repeats its headings there (the Equipment table's ITEM, QTY, NOTES) |
| 22 | On screen nothing has changed |

**Decision:** Accept / Revise / Remove

### B12.6 · No empty panels on paper

Preview: [claude-release-15b-b12-6](https://claude-release-15b-b12-6.l5r-character-sheet-creator.pages.dev/), compared with [claude-release-15b-b12-5](https://claude-release-15b-b12-5.l5r-character-sheet-creator.pages.dev/). Test character open, then print.

| # | Check |
|---|---|
| 23 | The Combat page on paper has no empty Stance panel and no empty Void panel (before, each printed its title over an empty box) |
| 24 | The Combat page's other panels still print, and on screen Stance and Void are as before |

**Decision:** Accept / Revise / Remove

### B13 · The footer goes

Preview: [claude-release-15b-b13](https://claude-release-15b-b13.l5r-character-sheet-creator.pages.dev/), compared with [claude-release-15b-b12-6](https://claude-release-15b-b12-6.l5r-character-sheet-creator.pages.dev/). Test character open.

| # | Check |
|---|---|
| 25 | The Background page ends without the footer: no "Saved locally to this character sheet tool — use Export JSON…" and no build line |
| 26 | Print: no footer on the last page |
| 27 | Nothing else on the Background page has moved or gone |

**Decision:** Accept / Revise / Remove

### B13.1 · The mon leaves the tab bar

Preview: [claude-release-15b-b13-1](https://claude-release-15b-b13-1.l5r-character-sheet-creator.pages.dev/), compared with [claude-release-15b-b13](https://claude-release-15b-b13.l5r-character-sheet-creator.pages.dev/). Test character open (Crab).

| # | Check |
|---|---|
| 28 | The tab bar shows only the tabs: no small Clan mon in it; the tabs are where they were |
| 29 | The large Crab mon watermark still shows on the pages |
| 30 | Change the Clan (Manage): still no mon in the tab bar, and the watermark follows the new Clan (optional) |

**Decision:** Accept / Revise / Remove

### The whole group · 7 pages, nothing lost

Preview: [claude-release-15b-b13-1](https://claude-release-15b-b13-1.l5r-character-sheet-creator.pages.dev/), compared with [the live app](https://l5r-character-sheet-creator.pages.dev/). Test character open on both.

| # | Check |
|---|---|
| 31 | Print: 7 pages on A4 (the live app: 8), at full size |
| 32 | Side by side with the live app's print, nothing of the character is missing: only the buttons, the six instructions, the ROLL heading, the two empty panels and the footer have gone |
| 33 | Export to PDF (🖨 Print / Export PDF, or a character's ⋯ menu) makes the same standard 4e character sheet as the live app: same pages, same details filled in |

No decision here: each unit has its own.

## Comments

Anything that looks wrong, or a change you want on a Revise: write it here, in the Comments column, or comment on the row.

## The owner's results

7 December 2026 (doc rev 88), after the "Which print to use" paragraph was added: **all 33 checks Pass on both the iPhone (Safari) and the laptop (Edge)**, the optional rows included, and the Decision is **Accept** for all nine units (B12, B12.1, B12.2, B12.3, B12.4, B12.5, B12.6, B13, B13.1). No comments. The owner's words: "All passes and I accept them", and "I am happy to move to the qualify part and then the go live".
