# 16.9 — The Character Picture

Phase 16 (Part H), the stats header (step 2 after Phase 15), unit 16.9: approved by the owner on 10 December 2026 (the step 2 board, round 2 card 3, answered "Change it" with the owner's two points (ring-fenced; shown only once chosen) and the "Add picture" frame in Manage agreed on 10 December 2026; built on the owner's word after the fixes round ("happy to accept and proceed")).
Release: 16b (the picture). Marker `PART H PHASE 16.9`, switch `CHARACTER_PICTURE_ENABLED`.

## What the player sees

A picture of your character in the header, shown only once you choose one. With no picture, Play shows the header exactly as before. In Manage a dashed "Add picture" frame takes the picture's place: on a phone at the left of the stats (54 px square, beside the two stat lines, so the header is no taller), on a laptop before the name (45 px, the height of the stats beside it). The frame is drawn in the 記 seal's colour. In Manage, tap the frame to choose a picture, tap the picture to choose another, or tap its × to remove it (the sheet asks first). The picture is cut to a square, keeping the upper part of a tall picture, and saved small (160 px) with the character; Export JSON carries it. Loading another character, starting a new one or opening one without a picture shows none.

## How it is built

One element (`#cp169Picture`): a frame button holding the picture (`img`) or the "Add picture" drawing, a remove button (×), and a file input (`#cp169File`, `accept="image/*"`, hidden by the stylesheet, not `display:none`, which some phones will not open). It is placed first in 16.1's `SH161.band` on a phone and before the name's block on a laptop, and moves when the screen changes width (16.1's own media query). Choosing: the file is drawn on a 160 px canvas, cut to a square (a tall picture a quarter of the way down), on white, and kept as a JPEG data URL (quality 0.85; a picture over 200,000 characters is refused). Saving: `collectData()` is wrapped to add `characterPicture` only when there is a picture, so a save without one is exactly what it was; `applyData()` is wrapped to show a loaded save's picture or none (a value that is not a JPEG, PNG or WebP data URL counts as none); `resetToBaseline()` clears it. A change of picture asks Phase 11's (Part K) autosave to run (`CL11.schedule()`) and, on a first blank sheet, arms 16.10's first save. Play and Manage: Phase 12's (Part K) `pm12-play` body class hides the frame when there is no picture and the ×; `MODES12.set` is wrapped so the frame's name and tab stop follow the mode. A file the browser cannot read leaves the picture as it was and says so on the status line.

## Checks

`qa/character-picture-harness.cjs` (36 checks, pinned in `qa/expected-checks.json`), phone 390 × 844 and
laptop 1440 × 1000 on Release 15a A03's dense test character. Run with the QA environment (Versions/CLAUDE.md):
`node "qa/character-picture-harness.cjs" [sheet.html]`. The phase's light check (`../qa/build/light.cjs`) covers units 16.1-16.7 together.

Removal proof, the group QA, the device round and qualification follow the grouped QA process and are recorded in
the phase README when run.
