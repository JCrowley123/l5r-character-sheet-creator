# Spot check for the owner

## What this is

This checks that the book-reading step **read the books accurately**. It does not ask what you think of any rating.

For each School below, open the book at the page given and answer each check **yes** or **no**: does the page say this?
Different wording is fine; it only has to mean the same thing.

- Answer **yes** if the page says it.
- Answer **no** if the page says something different, or does not say it at all.

**An item passes** when every check under it is yes. **If more than one of the ten items fails**, the reading cannot be
trusted and the audit is redone before its ratings are used.

**Pages.** The printed page is the number at the bottom of the book's page. The PDF page is where your PDF viewer shows
it. Core Rulebook: PDF page = printed page + 3. The Great Clans and Book of Air: PDF page = printed page + 1.

You don't need to judge whether the rating is right. That is the group's short list (`SHORT-LIST.md`).

---

## 1. Kakita Bushi: Core Rulebook p.109 (PDF 112) · **passed** (owner, 27 November 2026)

- [x] Tea Ceremony is in the School's Skills list.
- [x] The text says the School concentrates on duelling, and its other skills are secondary.

## 2. Ide Emissary: Core Rulebook p.131 (PDF 134) · **passed** (owner, 29 November 2026)

- [x] The Ide often deal with foreigners, having spent a long time in the Burning Sands. *(Foreigners: Rank 1; Burning Sands: Rank 2.)*
- [x] Rank 1 is about adapting to unfamiliar customs and not giving offence.
- [x] Horsemanship is in the School's Skills list.

## 3. Tsuruchi Bounty Hunter: The Great Clans p.167 (PDF 168) · **passed** (owner, 29 November 2026)

- [x] Bounty Hunters travel across the Empire hunting fugitives.
- [x] The text mentions a contract with the Emerald Champion. *(Granted in the Wasp Clan's day; the text says it still exists.)*

## 4. Yoritomo Bushi: Core Rulebook p.120 (PDF 123) · **passed** (owner, 29 November 2026)

- [x] Rank 1: no penalties for rough or uneven ground.
- [x] Rank 4: moving at least 5 feet gives a bonus to Armor TN. *(+10.)*
- [x] The text says the style uses more movement than many major Schools. *(Corrected from "most Schools" to the book's own claim; the evidence in `book-evidence.json` is corrected to match.)*

## 5. Fukurokujin's Eyes: Book of Air p.194 (PDF 195) · **passed** (owner, 29 November 2026)

- [x] The order is hereditary, passed down within a few bloodlines.
- [x] It descends from an old tribe that joined the Hida.
- [x] Nothing on the page calls it heretical, banned, or tied to one era of history. *(The whole entry was read for such wording; none found.)*

## 6. Doji Courtier: Core Rulebook p.110 (PDF 113) · **passed** (owner, 29 November 2026)

- [x] The School has no spells, kiho or tattoos.
- [x] Rank 1's Free Raises only apply while your Honor is 6.0 or higher. *(Corrected from "Rank 1 only works while…": the favour-reading roll works at any Honor. The evidence in `book-evidence.json` is corrected to match; the rating does not change.)*
- [x] Rank 1 includes a Contested Roll (to learn what favours someone needs).

## 7. Matsu Beastmaster: The Great Clans p.137 (PDF 138) · **passed** (owner, 29 November 2026)

- [x] Rank 1 gives you a warcat that attacks when you direct it. *(Directing it is a Complex Action.)*
- [x] A warcat that isn't attacking guards you. *(It uses the Guard Action.)*

## 8. Shrine of the Seven Thunders: Core Rulebook p.232 (PDF 235) · **passed** (owner, 29 November 2026)

- [x] The monks rarely leave their monastery.
- [x] The Technique says all three starting kiho must come from the same element. *(Reworded from "makes … come from" to the book's "must".)*

## 9. Temple of Osano-Wo: Core Rulebook p.233 (PDF 236) · **passed** (owner, 29 November 2026)

- [x] It is described as perhaps the most militant sect of the Brotherhood. *(Reworded to keep the book's "perhaps".)*
- [x] Its Devotion is Fortunist.

## 10. Chuda Shugenja (Snake Clan): Core Rulebook p.224 (PDF 227) · **passed** (owner, 29 November 2026)

- [x] The founder, Isawa Chuda, was an Imperial Magistrate sworn to destroy maho users.
- [x] The page does not say outright that the School's members travel. *(The Traveling Pack in the Outfit is standard equipment; "hunted down" cults implies travel but does not state it.)*

---

## Result

**All ten items passed** (the owner, 27–29 November 2026). The audit's reading of the books stands, and its ratings can
be used.

Items that failed: none.

Wording corrected along the way (no rating changed): item 4, Yoritomo Bushi ("many major Schools", not "most
Schools"), and item 6, Doji Courtier (only Rank 1's Free Raises need Honor 6.0), both also corrected in
`book-evidence.json`; items 8 and 9 reworded to match the book's "must" and "perhaps".

Items 8 and 9 also compare their order with another on a different page (Shinmaki, Emerald Empire p.206; Tengoku's
Fist, Book of Fire p.191). Checking only the page above is enough.

*The ten Schools were chosen at random by `check_evidence.py --spot-check` (fixed seed). Each check states, as a plain
fact, the evidence recorded for it in `book-evidence.json`. Re-running that command writes the older one-line format
over this file.*
