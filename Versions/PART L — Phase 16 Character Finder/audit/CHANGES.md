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

## Clear decisions held back (not applied)

| School | Decision | Page | Why held |
|---|---|---|---|
| The Temple of Kaimetsu-uo [Monk] | Remove sailor; remove the sea home | Core Rulebook p.232 | Removing them leaves no Home and little to tell it apart from other peace-minded monk orders. The cap of 29 November does not help it (measured). |
| Order of the Wind [Monk] | Remove fast skirmisher | Book of Air p.193 | Together with the one above and Peaceful Repose, these removals take away wrong labels that were nonetheless the only thing telling these monk orders apart (nearly all share "mystic"). Over eight seeds, applying them lowered top six by 0.6 points and early exit by 0.8. They should go in together with the near-twin labels proposed on SHORT-LIST.md, once the group has settled those. |
| Order of Peaceful Repose [Monk] | Remove healer; add mystic | Secrets of the Empire p.242 | As above: swapping its distinctive label for the common "mystic" made it the hardest School to find (0.0). |
