# Phase 16 Character Picture Checklist

10 December 2026 (Claude). A mirror of the Claude Doc the owner fills in:
https://claude.ai/artifact/Kv7vFQd5hLnvm1bm6GUX4y. The Doc is the record; this file only mirrors it.

Unit 16.9 (release 16b) puts a picture of your character in the header, shown only once you choose one. With no
picture, Play looks exactly as before; in Manage a dashed "Add picture" frame takes its place. On the laptop the
picture sits where the small line under the name ("Legend of the Five Rings — 4th Edition Character Sheet") was: that
line gives way while the picture or the frame shows (your answer, 10 December), so the header never grows and nothing
else in it moves. Everything is in one
preview, **claude-p16-9**: all of release 16a with the fixes, plus the picture. Compare it with **claude-p16-10**, the
fixes round's preview, which has no picture.

Check on the iPhone (Safari) and the laptop (Edge). Mark each row Pass, Fail or Not run per device, add comments as you
go, then pick Accept, Revise or Remove. Rows marked (optional) can be left blank. On a row that names one device, mark
the other Not run.

Have two photos ready on each device, one of them tall (a portrait), to see how the square crop keeps the top. Test
character: **P16 Kuni Shugenja (dense).json**, as before (in `qa/device/`). The preview's address is new, so it starts
with no characters: import the Kuni Shugenja first, with Import JSON on the Characters screen.

## How to check

Do the rows in order: each one starts where the last one left off.

| Unit | Preview | Compared with | Checks |
|---|---|---|---|
| The character picture (16.9) | [claude-p16-9](https://claude-p16-9.l5r-character-sheet-creator.pages.dev/) | [claude-p16-10](https://claude-p16-10.l5r-character-sheet-creator.pages.dev/) | 40–49 |

## The character picture (16.9)

**Preview:** claude-p16-9, compared with claude-p16-10. Import P16 Kuni Shugenja (dense).json first.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 40 | In Play, the header looks as it does on claude-p16-10: no picture and no empty frame. | Pass | Pass | |
| 41 | Tap Manage: a dashed "Add picture" frame appears, in the 記 seal's colour. iPhone: at the left of the stats. Laptop: before the name, which moves over; the small line under the name goes. The header is no taller than in Play, and the stats, buttons and seal stay where they were. | Pass | Pass | |
| 42 | Tap the frame: the picture chooser opens (on the iPhone: Photo Library, Take Photo or Choose File). Choose the tall photo: it shows in the frame, cut to a square that keeps the top of the photo, with a solid border and a small × at its corner. | Pass | Pass | |
| 43 | Tap Done: in Play the picture stays and the × goes. Tapping the picture does nothing. | Pass | Pass | |
| 44 | Tap Manage, then tap the picture: the chooser opens again. Choose the other photo: it replaces the first. | Pass | Pass | |
| 45 | Tap the ×: the sheet asks "Remove the picture of your character?". Cancel keeps the picture. Tap × again, then Remove: the picture goes and the dashed frame is back. | Pass | Pass | |
| 46 | Choose a picture again and wait two seconds: the 記 seal stamps (the sheet saved). Reload the page and open the character: the picture is there. | Pass | Pass | |
| 47 | Open a different character, or start one with Create New Character: no picture; in Manage, the empty dashed frame. | Pass | Pass | |
| 48 | (optional) Open the character with the picture, then ⋯ → Export JSON, and import that file on the Characters screen: the imported copy has the picture. | Pass | Pass | |
| 49 | (optional) iPhone: turn the phone sideways, and tap Done and Manage a few times: the picture moves before the name, the header keeps its height, and the page does not jump. Turn it back: it returns beside the stats. Laptop: make the Edge window narrower (about half the screen) and do the same: the header does not grow when you tap Manage. | Not run | Not run | |

**Decision:** Revise (10 December 2026). Every check passed (49, optional, not run). The owner asked for two
additions: in Play, tapping the picture shows it enlarged in the middle of the screen; after choosing a photo in
Manage, the same enlarged window opens with guide lines to pan and crop it (for example to the face), with OK to use
it and Cancel to go back to the sheet unchanged. Both go on a mock-up board first.

## Revision 1: your two additions (checks 50 to 57)

**Preview:** claude-p16-9 again (now with the frame step and the larger view). Rows 40 to 49 above are the record of the
first round. Choosing a photo now always opens the frame step: press OK there to go on as before.

| # | Check | iPhone Safari | Laptop Edge | Comments |
|---|---|---|---|---|
| 50 | Tap Manage, tap the picture and choose the tall photo: a "Frame your picture" window opens, with the photo behind a square with guide lines, a slider, Cancel and OK. The square starts on the upper part of the photo. | Pass | Pass | |
| 51 | Drag the photo to put the face in the square (laptop: with the mouse), then zoom in: pinch on the iPhone, the mouse wheel on the laptop. The slider moves with it, and the square never shows an empty edge. | Pass | Pass | |
| 52 | Tap OK: the picture in the header shows what was in the square. | Pass | Pass | |
| 53 | Choose a photo again and tap Cancel: the window closes and the picture is unchanged. Laptop: do the same with the Esc key. | Pass | Pass | |
| 54 | Tap Done. In Play, tap the picture: it opens large in the middle of the screen, sharp, over a darkened sheet, with the character's name under it. | Pass | Pass | |
| 55 | Close it by tapping anywhere. Open it again and close it with the ×. Laptop: also with the Esc key. | Pass | Pass | |
| 56 | Tap Manage, then tap the picture: the photo chooser opens, not the large view. | Pass | Pass | |
| 57 | (optional) Reload the page and open the character: the framed picture is there, and still sharp when shown large in Play. | Not run | Not run | |

**Decision (revision 1):** Accept (11 December 2026). Checks 50 to 56 passed on both devices; 57, optional, not run.
