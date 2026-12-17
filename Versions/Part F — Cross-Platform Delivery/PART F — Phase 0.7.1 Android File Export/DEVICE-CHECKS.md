# Phase 0.7.1 Android Export Device Round Checklist

16 December 2026. This file mirrors the owner's Claude Doc, which is the copy to fill in:
<https://claude.ai/artifact/6z3UJ1BKWu5K75QyEPbWMZ>. Results are copied back here once the round
is done.

One unit, the Android app's file export: Phase 0.7.1, step 3.4. Install the new APK on BlueStacks
first, then send it to your player. Mark each row Pass, Fail or Not run per device, add comments as
you go, then pick Accept, Revise or Remove. Any saved character will do; make one if the app has
none. The website is not changed (the app's page is byte-identical to it, checked by hash), so
there is nothing to check there.

## How to check

Row 1 comes first and matters most: if Android asks to uninstall, stop there, because uninstalling
deletes every character saved in the app. Rows marked (optional) can be left blank. A row that
names one device: mark the other Not run.

| Unit | APK | Compared with | Checks |
| --- | --- | --- | --- |
| 0.7.1 Android file export | the newest l5r-sheet-apk on [branch claude/step3-4-android-export-f4a4fb](https://github.com/JCrowley123/l5r-character-sheet-creator/actions/workflows/android.yml?query=branch%3Aclaude%2Fstep3-4-android-export-f4a4fb) (1.0.1012 or later, revision 1; not 1.0.1010, whose Save PDF fails on newer web views, nor 1.0.1008, which did nothing) | the app as it is now (1.0.1000) | 1–13 |

Getting it onto each device:

1. Open the branch link above, then the newest run, then **Artifacts** → **l5r-sheet-apk**. It
   downloads a zip with the APK inside; unzip it.
2. BlueStacks: drag the APK onto the BlueStacks window, or use **Install APK** in its side bar. Use
   the Pie 64-bit instance: it is the closest to a phone. If BlueStacks has no copy of the app yet,
   row 1 means it installs and opens.
3. The player: send them the APK. They open it on the phone and tap **Update** (or **Install**).
   Mark their column from what they tell you.

## 0.7.1 · Android file export

**APK:** the newest l5r-sheet-apk on the branch above, compared with the app as it is now
(1.0.1000). Open a saved character.

| # | Check | BlueStacks | Player's phone | Comments |
| --- | --- | --- | --- | --- |
| 1 | Install the new APK over the app already there: Android does not ask to uninstall, and every saved character is still there (if it asks to uninstall: stop, mark Fail, do not uninstall) | | | |
| 2 | ⋯ menu → Export JSON: Android's Save screen opens, with the character's name and .l5r.json filled in | | | |
| 3 | Tap Save (Downloads is fine): the sheet says Exported "(name).l5r.json". and the file is in Downloads | | | |
| 4 | ⋯ menu → Export JSON, then Back on the Save screen: the sheet says "Export cancelled." and no file is made | | | |
| 5 | Characters → a character's ⋯ → Export JSON: the Save screen opens with that character's name, and Save works | | | |
| 6 | Characters → Import JSON → the file from row 3: it comes in as a new character, the same as the one exported | | | |
| 7 | ⋯ menu → Print → Prepare PDF → Save PDF: the Save screen opens with the Filename box's name and .pdf | | | |
| 8 | Tap Save: the dialog says "PDF shared or saved." | | | |
| 9 | Open that PDF from Downloads: it shows the character sheet (no app on the device opens PDFs: mark Not run) | | | |
| 10 | Save PDF again, then Back on the Save screen: the dialog says "Cancelled. Your PDF is ready when you need it." | | | |
| 11 | Open PDF to print: Android's print screen opens with the sheet in it, and Save as PDF (or a printer) works | | | |
| 12 | Characters → a character's ⋯ → Export PDF → Prepare PDF → Save PDF: the Save screen opens, and Save works | | | |
| 13 | BlueStacks: rows 2, 7 and 11 again on Nougat 32-bit and Android 13 (on the phone: mark Not run) (optional). BlueStacks’ Android 13 has no print service installed, so there row 11 passes if Android says "This phone cannot print. Use Save PDF instead." | | | |

**Decision:** (Accept / Revise / Remove). **Accept**, 17 December 2026, on BlueStacks' results (Pie, Nougat, Android 13). The owner skipped the player's phone round: "let's skip the players tests for now and assume that they pass", so that column is Not run on every row. The filled-in results are in the Claude Doc and in the README's device-check sections; this file stays the blank checklist.

A question for your comments, if you have a view: after Open PDF to print, back in the sheet, the
dialog says "PDF opened. Use the PDF viewer’s Print command." Those are the website's words, left
as they are. The app could show its own words there instead (for example "Print screen opened."),
if you want that.

## Comments

Anything that looks wrong, or a change you want on a Revise: write it here, in the Comments column,
or comment on the row.
