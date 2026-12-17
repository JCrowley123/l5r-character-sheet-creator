# Step 3.5 — starting equipment: every School's outfit, read (17 December 2026)

The design round's first job: read every School's outfit line and sort what it says, before any design. Nothing here
changes the sheet.

**How it was read.** From the sheet itself, not from the source text: `qa/outfit-read/dump-outfits.cjs` opens the
live application (`l5r-character-sheet.html`, sha256 `bc6fff00…168ebdf`, the Phase 0 build `recombine.py --verify`
confirmed) in the project's test browser and walks `window.__L5R_TEST__` for every entry with an `outfit`. It found
**106 entries, 105 Schools** (Toritaka Bushi is listed twice, under Crab and under the Falcon, with the same outfit):
61 in `SCHOOL_LIBRARY` (`060-lib-schools.js`, the Great Clans, Spider and Imperial), 21 in
`MINOR_CLAN_SCHOOL_LIBRARY`, 22 in `BROTHERHOOD_SCHOOL_LIBRARY` and 2 in Phase 4.7.2's (Part I) added Schools.
Advanced Schools and Alternate Paths have no outfit. `qa/outfit-read/classify.cjs` splits each outfit at commas
outside brackets and sorts every line (`outfits.json`, `classified.json`). The rules quoted were read from the owner's
Core Rulebook PDF (`pdfgrep.py`); page numbers are the book's.

## The forms found

| Form | Lines | Schools | As printed |
|---|---|---|---|
| Money: koku | 83 | 82 | "3 koku", "10 Koku", "2 Koku" (1 to 10 koku) |
| Money: zeni | 22 | 22 | "2 zeni" (every Brotherhood temple) |
| Daisho | 37 | 36 | "Daisho", lower-case "daisho" twice (Lion Elite Spearmen, Utaku Mounted Infantry) |
| A weapon by its library name | 49 | 43 | Wakizashi, Katana, Tanto, Bo, Kama, Ninja-to (and lower-case "wakizashi") |
| "Knife" | 20 | 20 | "Knife", not a library name (the library's Knives are Aiguchi, Tanto, Jitte, Sai, Kama) |
| "Bow" | 3 | 3 | "Bow" (Daidoji Scout, Shinjo Bushi), "Bow and 20 arrows" (Tsuruchi Archer) |
| Armour, one kind | 17 | 16 | "Light Armor" (13 Schools), "Heavy Armor" (Moto Vindicator), "light armor", "Light Armour" |
| Armour, a choice | 20 | 20 | "Light or Heavy Armor" (8), "Ashigaru or Light Armor" (6), "Light or Ashigaru Armor" (2), "light or ashigaru armor", "Riding or Heavy Armor" (Moto Bushi), "Light or Riding Armor" (Utaku Battle Maiden), "Light or Heavy Armour" (Spider Monks) |
| "any 1 weapon" | 31 | 30 | "any 1 weapon", "any one weapon", "any 1 Weapon" |
| "any 1 weapon" or two knives | 2 | 2 | "any 1 weapon (or 2 Knives)" (Doji Magistrate), "any 1 weapon (or pair of Knives)" (Yoritomo Bushi) |
| Two free weapons | 2 | 2 | "any 2 weapons" (Mantis Brawler), "two other weapons" (Yotsu Bushi) |
| Any weapon of a kind | 5 | 5 | "any Spear" (Heichi), "any Heavy or Polearm" (Ichiro), "any Heavy Weapon or Polearm" (Spider Monks), "any one spear or polearm" (Utaku Mounted Infantry), "any one other spear or polearm" (Lion Elite Spearmen) |
| One of two weapons | 34 | 34 | "Bo (or pair of jo)" (all 22 Brotherhood temples), "Heavy Weapon or Polearm" (6), "Heavy Weapon or War Fan" (Kaiu Engineer), "Bow or Knife" (2), "Bow with 20 Arrows or Knife" (Hiruma Bushi), "Bow (with 20 arrows) or Knife" (Usagi Bushi), "6 Shuriken or Tsubute" (Goju Ninja) |
| A count of a weapon | 1 | 1 | "ten nage-yari" (Lion Elite Spearmen) |
| A weapon the library lacks | 1 | 1 | "spear (magari-yari)" (Lion Elite Spearmen) |
| A mount | 10 | 10 | "Horse" (5), "Riding Horse", "Steed (Rokugan pony)", "steed", "Horse (Rokugani pony)", "Horse (Rokugani Pony)" |
| Other belongings | 253 | 104 | clothing of many kinds, Traveling Pack, Scroll Satchel, Calligraphy Set, Jade Pendant, Art supplies, Fan, Trap-making Gear, Camouflage Face-paint, Assorted Costumes and Disguises, "tools for chosen specialty", "pack of twenty paper wards", "50 feet of Rope and Grapple" |
| No outfit | 1 | 1 | Hiruma Scout ("Imperial Histories p.147 (no outfit specified)") |

**Choices.** 73 of the 105 Schools have at least one choice: 54 have one, 18 have two (mostly an armour choice and a
weapon choice, as the Hida Bushi's "Light or Heavy Armor … Heavy Weapon or Polearm"), and one has three (Moto Bushi:
"Riding or Heavy Armor", "Heavy Weapon or Polearm" and, after its koku, "any one weapon"). 32 Schools have nothing to
choose. (Counted by School name, so Toritaka Bushi's two entries count once.)

## What the sheet's libraries know

- **Weapons (`WEAPON_LIBRARY`, 48):** every weapon named outright is there (Katana, Wakizashi, Tanto, Bo, Jo, Kama,
  Ninja-to, Nage-yari, Shuriken, Tsubute, War Fan (Tessen)). The kinds map to Skills the library already groups by:
  "Heavy Weapon" = Heavy Weapons (Dai Tsuchi, Masakari, Ono, Tetsubo), "Polearm" = Polearms (Bisento, Nagamaki,
  Naginata, Sasumata, Sodegarami), "Spear" = Spears (Kumade, Mai Chong, Lance, Nage-yari, Yari). Not in the library:
  "Knife" (a kind, not a weapon), "Bow" (the library has Yumi, Han-kyu, Dai-kyu; Core p.200 calls the Yumi "the basic
  bow") and "magari-yari" (The Great Clans' Lion Elite Spearmen; its Rank 1 Technique names it beside the nage-yari,
  but no book read gives it numbers).
- **Arrows (`ARROW_LIBRARY`):** Willow Leaf, "the standard arrow" (Core p.199), is the sheet's `DEFAULT_ARROW`. The
  arrows a character owns are Items rows named "Arrow — Willow Leaf" with a quantity (Feature 6 (Part C)); owning any
  turns on the arrow count.
- **Armour (Phase 17.7's `AR177.TYPES`):** Light (+5 Armor TN, Reduction 3, Athletics and Stealth TN +5) and Heavy
  (+10, Reduction 5, Agility and Reflexes Skill rolls TN +5); anything else is Other, with typed numbers. Ashigaru and
  Riding armour are named in 11 Schools' choices and are not types. Core p.198: **Ashigaru**, +3 Armor TN, Reduction
  1, no TN rule; **Riding**, +4 Armor TN (+12 on horseback), Reduction 4, counts as heavy armour for Techniques and
  Advantages, and Agility and Reflexes rolls TN +5 unless on horseback.
- **Money:** the sheet has Koku (`f_koku`), Bu (`f_bu`) and Zeni (`f_zeni`). No outfit gives bu.

## What happens today (the cause of the owner's note 1)

- **Apply School** (`080-identity-build-ui.js`) splits the outfit at every comma and adds each piece to Items (the
  Equipment table) as its own row, quantity 1, notes "Starting outfit", tagged with the School (`data-school-granted`)
  so applying another School removes them. So "Light Armor", "Daisho", "any 1 weapon" and "10 koku" are all Items rows;
  Koku stays empty. (Its comma split also cuts "Bo (or pair of jo)" correctly only because there is no comma inside.)
- **Phase 17.7** makes owned armour only from the Armor & TN card's fields (an older save's fields become one worn
  armour on load). Armour that sits in Items as a line is not seen: the owner's imported character's light armour.
- **The creation wizard** shows the outfit as text on its School step only. It has no outfit step.

## Other features that read the outfit (each a dependency for the design)

- **Stolen Identity** (Phase 4.5.40, Part I; Strongholds p.92): Confirm adds the stolen School's outfit to Items
  (without its koku), notes "Stolen Identity outfit", and takes those rows back if the entry goes.
- **Ruined City Survivor** (Phase 4.5.40; Strongholds p.92): marks two Outfit items of the player's choice, and the
  Outfit's koku row, Missing (quantity 0). It looks for Items rows, so it relies on the koku being an Items row today.
- **Zakyo Toshi Citizen** (Phase 4.5.40; Strongholds p.152): "Add" puts half the School's starting koku on Koku,
  read from the outfit text, with a receipt; "already on my Koku" records it without adding.
- **Wealthy** (Feature 4.5.17, Part I): grants koku onto Koku with a receipt; the precedent for any money the sheet
  adds.
- **Seven Fortunes' curse of Daikoku** (Feature 4.5.11, Part I): "Starting outfit: one koku less". Today a note only,
  because (its own comment) the sheet held no starting-koku figure to take one from.
- **Ascetic** (Core p.156): "Your School Outfit includes only weapons, armor, clothing, necessary tools of the trade for
  your profession … and nothing else." So no koku and no Traveling Pack. Today the sheet does nothing with it.
- **School choices from the character check** (Phase 11.2.5, Part K, `SC8`): an open Skill or starting-spell choice is
  an info line in the check on Identity; in Manage mode the line has a button ("Choose School Skills", "Choose School
  scrolls") that opens the wizard's own picker in a window; "Leave … for later" keeps it open. The pattern for an open
  outfit choice.
- **Owned and equipped** (Phase 17.5): a weapon added outside a load starts owned only (revision 1); you equip it.
  Armour added while none is worn is worn (17.7's `put`).
- Print, Search and the Library show the outfit text and are not changed by any of this.

## Text in the sheet that differs from the book (noticed, not proposed)

Core p.133 prints the Moto Bushi's horse as "Horse (Unicorn riding horse)" and p.135 the Utaku Battle Maiden's as
"Horse (Utaku Warhorse)"; the sheet says "Horse" for both. Lower-case and "Armour" spellings, and the Moto Bushi's
"any one weapon" after its koku, are as entered. None of it changes what a line is.
