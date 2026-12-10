# Rating changes from the book-reading step

The rating audit's step 3 (`KICKOFF-BOOK-READING.md`). Only **clear** decisions from `book-evidence.json` are applied
to `../prototype/ratings.py`; judgement calls and `unsure` answers wait on `SHORT-LIST.md` for the owner's group. The
evidence for each change, in our own words, is in `book-evidence.json`.

| Clan | School | Rating | Old | New | Page |
|---|---|---|---|---|---|
| Crab | Hida Bushi | also labels | bodyguard | (none) | Core Rulebook p.106 |
| Crab | Hida Pragmatist [Bushi] | Homes | the Wall, the road | the Wall | Emerald Empire p.247 |
| Crab | Yasuki Courtier | Homes | court, sea | court | Core Rulebook p.107 |
| Crane | Doji Magistrate [Bushi] | also labels | (none) | unarmed | Emerald Empire p.170 |
| Dragon | Mirumoto Taoist Swordsman [Bushi] | main labels | duelist, mystic | mystic | Emerald Empire p.221 |
| Dragon | The Togashi Tattooed Order [Monk] | how unusual | Uncommon | Common | Core Rulebook p.114 |
| Dragon | The Hoshi Tsurui Zumi Order [Monk] | main · also | mystic, unarmed · (none) | mystic · unarmed | Imperial Histories 1 p.214 |
| Dragon | The Hitomi Kikage Zumi Order [Monk] | main · also | unarmed, mystic · all-out | unarmed, all-out · mystic | Imperial Histories 1 p.215 |
| Lion | Akodo Bushi | also labels | front line, duelist | front line | Core Rulebook p.116 |
| Lion | Akodo Bushi | complexity | Straightforward | Some extra | Core Rulebook p.117 |
| Lion | Ikoma Lion’s Shadow [Bushi] | Homes | battlefield, streets and shadows | battlefield, court | Emerald Empire p.109 |
| Lion | Lion Elite Spearmen [Bushi] | main labels | front line, bodyguard | front line | Naishou Province p.7 |
| Lion | Lion Elite Spearmen [Bushi] | Homes | battlefield, court | battlefield | Naishou Province p.7 |
| Scorpion | Bayushi Bushi | also labels | stealth, duelist | stealth | Core Rulebook p.126 |
| Unicorn | Moto Vindicator [Bushi] | also labels | (none) | front line | The Great Clans p.258 |
| Unicorn | Shinjo Bushi | main labels | cavalry, duelist | cavalry | Emerald Empire p.31 |
| Unicorn | Shinjo Bushi | also labels | traveller | traveller, archer | Emerald Empire p.31 |
| Spider | Goju Ninja | also labels | (none) | fast skirmisher | The Great Clans p.281 |
| Spider | Goju Ninja | complexity | Involved | Some extra | The Great Clans p.280 |
| Spider | The Order of the Spider Monks [Monk] | also labels | forbidden | forbidden, front line | Core Rulebook p.215 |
| Imperial | Seppun Shugenja | also labels | battle magic | battle magic, bodyguard | Core Rulebook p.228 |
| Badger | Ichiro Bushi | Homes | mountains, the Wall | mountains | Core Rulebook p.215 |
| Boar | Heichi Bushi | also labels | bodyguard | (none) | Core Rulebook p.217 |
| Boar | Heichi Bushi | Homes | the Wall, wilds | mountains | Core Rulebook p.217 |
| Monkey | Toku Bushi | also labels | bodyguard | (none) | Core Rulebook p.222 |
| Ox | Morito Bushi | also labels | (none) | fast skirmisher | Core Rulebook p.224 |
| Snake | Chuda Shugenja [Snake] | also labels | protective magic | battle magic | Core Rulebook p.224 |
| Brotherhood | Fukurokujin’s Eyes [Monk] | how unusual | Unusual | Uncommon | Book of Air p.194 |
| Brotherhood | The Order of Eternity [Monk] | how unusual | Unusual | Uncommon | Book of Void p.193 |
| Oriole | Tsi Smith [Artisan] | also labels | duelist | (none) | Core Rulebook p.222 (applied 29 November, with the cap) |
| Oriole | Tsi Smith [Artisan] | Homes | the road | (none) | Core Rulebook p.222 (applied 29 November, with the cap) |

**The cap (the owner, 29 November 2026).** The scoring's evening-out boost is capped at about ×1.4 (`MIN_LABEL_WEIGHT = 3` in `prototype/finder.py`), so Tsi Smith, now rated with one label and no Home, is no longer over-promoted. Measured over eight seeds: top six 81.77% to 81.44% and early exit 78.14% to 77.92%, almost all of it Tsi Smith itself (found 71% of the time, was 96%); "Words" results stay healthy (67.9%). Higher caps were worse (label-count bias returns; with no boost at all 13 Schools become hard to find). The cap does not help the other held changes below.

## The owner's six decisions (30 November 2026)

The 79 judgement calls were settled by rules the owner approved, not case by case (`RULES-DRAFT.md`; every question's ruling in `RULES-DETAIL.md` and in `book-evidence.json`). 34 changes applied across 27 Schools; all tests pass with no pass mark moved (top six 81.1% to 81.7%; eight-seed means up on every measure). The 14 Homes no entry names were checked on both wikis: only the Kasuga's "sea" is supported (foreign ports), so it stays and the other 13 go.

| School | Rating | Old | New | Ruling |
|---|---|---|---|---|
| Kakita Bushi | also labels |  | + fast skirmisher | Rule A |
| Agasha Shugenja | labels | battle magic | (removed) | Rule A |
| Asako Henshin [Monk] | also labels |  | + unarmed | Rule A |
| Yogo Wardmaster [Shugenja] | labels | monster hunter | (removed) | Rule A |
| Iuchi Shugenja | labels | nature and weather | (removed) | Rule A |
| Iuchi Shugenja | also labels |  | + fast skirmisher | Rule A |
| Utaku Battle Maiden [Bushi] | also labels |  | + fast skirmisher | Rule A |
| Seppun Guardsman [Bushi] | labels | front line | (removed) | Rule A |
| Seppun Guardsman [Bushi] | also labels |  | + investigator | Rule A |
| Komori Shugenja | main to also | nature and weather | also label | Rule A |
| Usagi Bushi | also labels |  | + all-out attacker | Rule A |
| The Order of Heroes [Monk] | labels | monster hunter | (removed) | Rule A |
| Temple of Persistence [Monk] | main to also | unarmed | also label | Rule A |
| The Temple of Heavenly Wisdom [Monk] | main to also | artist | also label | Rule A |
| Bayushi Bushi | also labels |  | + fast skirmisher | Rule A |
| Doji Magistrate [Bushi] | Homes | the road | streets and shadows | Rule B |
| Moto Vindicator [Bushi] | Homes | the road | the Wall | Rule B |
| Kuni Shugenja | Homes | libraries and temples | (none) | Rule B, wiki check |
| Toritaka Bushi | Homes | wilds | (none) | Rule B, wiki check |
| The Togashi Tattooed Order [Monk] | Homes | the road | (none) | Rule B, wiki check |
| Kitsu Shugenja | Homes | libraries and temples | (none) | Rule B, wiki check |
| Matsu Beastmaster [Bushi] | Homes | wilds | (none) | Rule B, wiki check |
| Shiba Bushi | Homes | court | (none) | Rule B, wiki check |
| Bayushi Bushi | Homes | streets and shadows | (none) | Rule B, wiki check |
| The Order of the Spider Monks [Monk] | Homes | the road | (none) | Rule B, wiki check |
| Komori Shugenja | Homes | the road | (none) | Rule B, wiki check |
| Usagi Bushi | Homes | wilds | (none) | Rule B, wiki check |
| Fuzake Shugenja | Homes | the road | (none) | Rule B, wiki check |
| Chuda Shugenja [Snake] | Homes | the road | (none) | Rule B, wiki check |
| Suzume Bushi | Homes | the road | (none) | Rule B, wiki check |
| Asako Henshin [Monk] | complexity |  | Some extra | Rule C |
| The Order of the Spider Monks [Monk] | complexity |  | Some extra | Rule C |
| Toku Bushi | complexity |  | Some extra | Rule C |
| The Shrine of Heaven’s Mirror [Monk] | how unusual | Unusual | Uncommon | Rule D |

## Clear decisions held back (not applied)

| School | Decision | Page | Why held |
|---|---|---|---|
| The Temple of Kaimetsu-uo [Monk] | Remove sailor; remove the sea home | Core Rulebook p.232 | Removing them leaves no Home and little to tell it apart from other peace-minded monk orders. The cap of 29 November does not help it (measured). |
| Order of the Wind [Monk] | Remove fast skirmisher | Book of Air p.193 | Together with the one above and Peaceful Repose, these removals take away wrong labels that were nonetheless the only thing telling these monk orders apart (nearly all share "mystic"). Over eight seeds, applying them lowered top six by 0.6 points and early exit by 0.8. They should go in together with the near-twin labels proposed on SHORT-LIST.md, once the group has settled those. |
| Order of Peaceful Repose [Monk] | Remove healer; add mystic | Secrets of the Empire p.242 | As above: swapping its distinctive label for the common "mystic" made it the hardest School to find (0.0). |
| Doji Magistrate [Bushi] | Move to also: "bodyguard" | Rule A | Decision 1 (30 November): measured worse for players when applied; see `RULES-DRAFT.md`. |
| Ikoma Lion’s Shadow [Bushi] | Move to also: "stealth" | Rule A | Decision 1 (30 November): measured worse for players when applied; see `RULES-DRAFT.md`. |
| Isawa Shugenja | Remove "battle magic" | Rule A | Decision 1 (30 November): measured worse for players when applied; see `RULES-DRAFT.md`. |
| Shosuro Infiltrator [Ninja] | Remove "fast skirmisher" | Rule A | Decision 1 (30 November): measured worse for players when applied; see `RULES-DRAFT.md`. |
| Soshi Shugenja | Remove "unusual magic" | Rule A | Decision 1 (30 November): measured worse for players when applied; see `RULES-DRAFT.md`. |
| The Four Temples [Monk] | Remove "healer" | Rule A | Decision 1 (30 November): measured worse for players when applied; see `RULES-DRAFT.md`. |
| The Temple of Osano-Wo [Monk] | Move to also: "front line" | Rule A | Decision 1 (30 November): measured worse for players when applied; see `RULES-DRAFT.md`. |
| Fukurokujin’s Eyes [Monk] | Move to also: "investigator" | Rule A | Decision 1 (30 November): measured worse for players when applied; see `RULES-DRAFT.md`. |
| The Order of Rebirth [Monk] | Move to also: "scholar" | Rule A | Decision 1 (30 November): measured worse for players when applied; see `RULES-DRAFT.md`. |
| Order of the Five Rings [Monk] | Remove "schemer" | Rule A | Decision 1 (30 November): measured worse for players when applied; see `RULES-DRAFT.md`. |
| Suzume Bushi | Complexity: Straightforward to "Some extra" (Rule C: Rank 1 asks for a choice at the start of every Round) | Core Rulebook p.225 | Found by the owner's own test of the review page, 30 November; not on the book step's question list. Measured: best match up (eight-seed 64.3% to 64.5%), but "never break the rules" 86.9% against its 87.0% pass mark (13 more low-Honour suggestions in about 10,000). Held under Decision 1. A check of the other ten Straightforward Schools found no other Rank 1 that asks for a decision in play. |
| Heichi Bushi | How unusual: Uncommon to "Unusual" (Decision 5: a School of a destroyed Clan; the book says the Boar were wiped out in the year 501) | Core Rulebook p.217 | Found 1 December while reviewing the new questions; not on the book step's question list. Not applied: ratings are frozen, at the owner's request, until more group codes arrive. To be measured and decided with the other changes then. |
| Usagi Bushi | Add "monster hunter" as an also label (Rule A: the entry's evidence; the rubric's "hunts the Tainted", as for the Kuni Witch-Hunter and the Snake's Chuda) | Core Rulebook p.220: the entry is about the Hare's long war against blood sorcerers and the Kolat | Found 1 December from Player 3's three group codes (all aiming for Usagi Bushi, none put it in the top six). The book step was never asked this; it asked only about "all-out" and the forest Home. Measured on those codes only: with it, try 2 moves from 31st to 8th and try 3 from 29th to 15th; with it and the "Fast and mobile" fighting answer, both come first. Not applied: ratings are frozen, at the owner's request, until more group codes arrive. To be measured with the full tests and decided with the other changes then. |
| Temple of Heavenly Wisdom [Monk] | Add "diplomat" (also) | Book of Fire p.191: taught Courtier, Etiquette and Sincerity; the Technique aids politics and diplomacy | Possible missing label, found 1 December by a scan for gaps like Usagi Bushi's (`missing_labels.py`, then a hand check). Not on the book step's list. Not applied: ratings frozen; to be measured with the others. |
| Moto Vindicator [Bushi] | Add "investigator" (also) | The Great Clans p.258: Investigation is taught and Rank 2 adds to every Investigation roll | Possible missing label, found 1 December (as above). Not applied. |
| Toku Bushi | Add "investigator" (also) | Core Rulebook p.221: many Toku serve as Imperial Magistrates; Investigation is taught | Possible missing label, found 1 December (as above). Not applied. |
| Usagi Bushi | Add "unarmed" (also), besides "monster hunter" above | Core Rulebook p.221: Jiujutsu is taught and Rank 3 makes unarmed attacks Simple Actions ("Kick of the Hare" at Rank 4) | Possible missing label, found 1 December (as above). Not applied. |
| Hiruma Scout [Bushi] | Add "archer" (also) | Imperial Histories 1 p.147: Kyujutsu is taught and Rank 4 makes bow attacks Simple Actions | Possible missing label, found 1 December (as above). Not applied. |
| Suzume Bushi | Add "scholar" (also) | Core Rulebook p.225: storytellers taught three Lores, and Rank 3 adds Honor to Lore and Perform rolls | Possible missing label, found 1 December (as above). Also shrinks Suzume's evening-out boost, the cause of the Kakita finding. Not applied. |
| Shiba Bushi | Add "scholar" (also) | Core Rulebook p.123: described as warrior-scholars | Possible missing label, found 1 December (as above); only one Lore is taught, so weaker. Not applied. |
| Mirumoto Taoist Swordsman [Bushi] | Add "front line" (also) | Emerald Empire p.221: Rank 1 gives Reduction without armour | Possible missing label, found 1 December (as above). Not applied. |
| Heichi Bushi | Add "monster hunter" (also) | Core Rulebook p.217: the Boar faced mad spirits and maho users in the Twilight Mountains | Possible missing label, found 1 December (as above); no Lore of maho or the Shadowlands is taught, so weaker. Not applied. |
| Daigotsu Bushi | Add "commander" (also) | Core Rulebook p.212: a Technique boosts nearby allies' damage (the rubric's "bonuses to allies in a skirmish") | Possible missing label, found 1 December (as above); weaker. Not applied. |
| Asahina Shugenja | Add "scholar" (also) | Core Rulebook p.110: given to scholarship, meditation and teaching | Possible missing label, found 1 December (as above); only one Lore is taught, so weaker. Not applied. |

## Possible missing labels: measured 2 December 2026 (nothing applied)

Each label was added to a copy of the prototype and the full tests run, plus 8-seed means (20 simulated players per
School per seed) and the owner's five group codes. "First" is how often a simulated player who wants a School gets it
first, the measure the group's codes showed players notice. Today: best match 64.33%, top six 81.66%, early exit
78.12%, first 50.05%; group ranks Kakita 2nd, Soshi Magistrate 5th, Usagi 38th, 31st, 29th.

| Label | Tests | Its own School, first / top six | Verdict |
|---|---|---|---|
| Usagi Bushi + monster hunter | all pass | 48→38% / 71→88% | Helps: top six +0.17 overall (the most of any); Usagi tries 2 and 3 move to 8th and 15th |
| Suzume Bushi + scholar | "Never break the rules" 86.97% on the fixed seed (mark 87.0) | 94→91% / 99→98% | Helps most: Kakita-seekers get Kakita first 17→48%; Player 1's Kakita comes first; first place +0.39 overall. The miss is noise: over 8 seeds today's finder itself ranges 86.5–87.4% on that test (mean 87.08; with this label 87.04), and in the set below it passes |
| Asahina Shugenja + scholar | all pass | 64→72% / 91→92% | Helps |
| Daigotsu Bushi + commander | all pass | 8→9% / 71→74% (19% / 75% in the set) | Helps a little |
| Heichi Bushi + monster hunter | all pass | 76→78% / 97→97% | Neutral to slightly better |
| Hiruma Scout + archer | all pass | 14→13% / 88→88% | No measurable effect |
| Mirumoto Taoist Swordsman + front line | all pass | 63→62% / 91→89% | No measurable effect |
| Moto Vindicator + investigator | all pass | 73→64% / 97→97% | Lowers its own first place |
| Usagi Bushi + unarmed | all pass | 48→40% / 71→77% | Lowers its own first place (to 25% with monster hunter) |
| Shiba Bushi + scholar | all pass | 64→57% / 95→94% | Worse |
| Toku Bushi + investigator | all pass | 56→28% / 96→91% | Worse |
| Temple of Heavenly Wisdom + diplomat | all pass | 16→17% / 47→40% | Worse (top six) |

**Together.** All twelve, or the strongest seven, trip "alphabetical bias" (0.16 and 0.15 against a mark of 0.15). The
five that help (Usagi monster hunter, Suzume scholar, Asahina scholar, Daigotsu commander, Heichi monster hunter) pass
every test together and give the best result measured: best match +0.17, top six +0.05, early exit +0.08, first place
+0.55 points; Kakita first 48%, Mirumoto Bushi first 62→79%; group ranks Kakita 1st, Soshi Magistrate 5th, Usagi 39th,
9th, 15th (the group rule stays 2 of 5: try 1's answers describe a general and protector, and tries 2 and 3 never chose
"Fast and mobile"). Suzume + scholar is a better candidate for the Kakita finding than option B (46%, which fails
max_share). Held until the owner lifts the freeze; scripts in the session scratchpad (labels/).

## Group codes kept out of the group test

A code goes here when the player wanted a School the finder does not have, so the group test (each player's real
School in their top six) cannot judge it. Decided by the owner, 3 December 2026: keep such codes out of
known-characters.json and record them here until we know what the School is.

| Recorded | Player wanted | Code | What happened |
|---|---|---|---|
| 3 December 2026 | Togashi Chronicler (not one of the app's 105 Schools; the only web mention is a fan document in 5th edition terms, source unconfirmed) | v2\|magic:1\|complexity:2\|niche:1\|approach:2\|fight:4\|ambition:3\|home:9\|rules:2\|bushido:4\|faith:1\|companion:5\|death:3 | Nearest School, the Togashi Tattooed Order, was 4th in the prototype and 3rd on the page (Also worth a look); first was Tengoku's Fist, 38.7 to 36.0. "On the road" decided it (Tengoku's Fist +3.7, Togashi 0): with "mountains" or "no preference" the Togashi comes first; giving back the road home that Rule B removed still leaves it 3rd. Honesty and informants scored only for investigators. |

## Players 4 and 5 (10 December 2026)

Two more group codes, recorded in known-characters.json (seven in all). The group test now passes 4 of 7: only Player
3's three Usagi tries miss.

- **Player 4, Kakita Bushi** (a different player from Player 1): Kakita 2nd, Suzume Bushi 1st (33.1 to 35.9), the same
  as Player 1. Suzume won on "Keep it simple" (+3: Suzume is rated Straightforward, Kakita "Some extra") and on the
  duelling answers, where Suzume's thin rating gets the bigger evening-out boost (fight 12.7 to 9.9). So both Kakita
  players so far got Suzume first: the 1 December finding is confirmed.
- **Player 5, Shiba Bushi:** first, as the player wanted (38.4; the Seppun Guardsman next at 29.8).

**Measured, nothing applied.** Where Kakita ranks for the two Kakita codes:

| Version | Player 1 | Player 4 |
|---|---|---|
| Finder as it is | 2nd | 2nd |
| With the five held labels (Suzume + scholar among them) | 1st | 2nd (34.7 to 33.1) |
| With the five labels and the held Suzume complexity change (Rule C, Core Rulebook p.225, held 30 November) | 1st | 1st |

That last version, eight-seed means against the finder as it is: best match 64.33→64.61%, top six 81.66→81.74%, early
exit 78.12→78.20%, first place 50.05→50.92%; Kakita-seekers get Kakita first 17→65% (48% with the labels alone),
Mirumoto Bushi 62→82%, Suzume 94→86%; group ranks Player 1 1st, Player 2 5th, Player 3 39th, 9th, 15th, Player 4 1st,
Player 5 1st. **It fails one test on the fixed seed: alphabetical bias 0.1516 against a mark of 0.15.** Over eight
seeds it averages 0.141 (range 0.130–0.152), against 0.138 for the labels alone, so the miss is within seed noise; but
the rule is checked on the fixed seed, so as it stands this version does not qualify. The five labels alone still pass
every test.
