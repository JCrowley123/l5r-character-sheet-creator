# Kickoff: build step 3 after Phase 15 — the Combat tab: actions and wounds

Design agreed by the owner on 12 December 2026 over two rounds on the board
<https://claude.ai/artifact/6AY3QMRoKWmj6g4Udztbkr> (artifact `29d28466-66d5-45e6-a9e8-4d8b0a2ffaff`; answers in its
`answers` collection). This folder's `README.md` has every card, answer, option weighed and measurement; the board
copies are in `mockups/`, and `qa/mockup/cards.cjs` / `cards2.cjs` draw the agreed look in the sheet's own CSS
(Actions card, Raises list, result, Wounds window, wound log, Rest button and window). Estimate: 75 points (50–110),
the work order's figure. Card numbers below are round 1's unless marked.

## What to build (as agreed)

Each item is one removable unit (own fragment, marker, kill-switch, ROLLBACK.md), in this order; a later unit may
depend on an earlier one, declared both ways.

1. **The Actions card** (cards 1, 2). Second on the Combat page, under Armor & TN. Top line: In a fight, Round N, Next
   Round, Reset, moved from the Void card (same controls, same behaviour). "This turn: 1 Complex action, or 2 Simple,
   and any Free actions" with one i explaining the three kinds (Core's Table 2.2, our own words). **Complex:** each
   equipped weapon with its Attack and Damage d10s (today's `rollWeaponAttack` / `rollWeaponDamage`), then Use a Skill
   (opens Skills). **Simple:** draw or put away a weapon (medium or large; small is Free); Guard as a reminder (ally
   within 5 ft +10 Armor TN, yours −5, until your next turn; not in Full Attack). **Free:** the Void card's own spend
   buttons, moved as they are, then draw a small weapon or drop something. No filter buttons (card 2). The Weapons card
   leaves Combat; Stance and Wounds follow the Actions card. Target: first Attack button on the phone's first screen.
2. **Spells in the list** (card 3): each spell a Complex action with Cast (today's casting, same slot and Ring
   questions); casters with many spells see Memorised ones, then "All spells ›". Spells stay on their own pages.
3. **Kata and Kiho in the list** (card 4): a Kata under Simple with Activate (marks it as the active Kata, shows its
   text; one at a time); a Kiho under Free with Use (a Void Point, Free; or a Meditation roll, TN 15 Complex / TN 30
   Simple, per `050-kiho-rules.js`; an atemi Kiho is part of its attack). Effects on rolls are step 6.
4. **Move** (card 5, question 9): Free Move Water × 5 ft, Simple Move Water × 10 ft, at most Water × 20 ft a Round;
   Lame, Small and Blind applied (read Core for Lame and Blind first; Small = Water one lower, Feature 4.5.32). No
   terrain.
5. **Owned and equipped** (card 6): the Equipment page opens with Equipped (Main hand, Off hand, Worn, each with
   Change), then Weapons you own (Equip/Unequip, + Add Weapon) and Armour you own (Take off, + Add Armour); belongings
   and money below as today. Only equipped items reach Combat. Weapon editing (name, Skill, notes) lives here. Old
   saves: a Phase 7 (Part J) format step turns today's weapon rows into owned weapons, equipped by their Hand box, and
   today's armour fields into one owned, worn armour.
6. **Hand slots drive dual-wielding** (card 7): the Hand boxes go; Main hand and Off hand decide what is held, and
   Mirumoto's Way of the Dragon / two-weapon rules read the slots. A bow takes both hands (equipping it empties the off
   hand). Attacking with two weapons still asks which hand.
7. **Armour as an item with a type** (card 8, question 8): Light (+5 Armor TN, Reduction 3, TN +5 on Athletics and
   Stealth), Heavy (+10, Reduction 5, TN +5 on Agility and Reflexes Skill rolls), Other (typed numbers). The sheet
   applies all three; the Skill TN uses the project's TN-reporting convention (Feature 4.5.9: −N to the reported total,
   never on damage). Other armour types from the books need a rules read before they are offered.
8. **Raises in the roll window** (card 9): weapon attacks only. Knockdown 2 (4 against four legs), Feint 2 (half the
   margin to damage, at most Insight Rank × 5), Called Shot 1–4 (limb, hand or foot, head, eye), Increased Damage 1+
   (+1k0 each), Disarm 3 (2k1, then contested Strength), Extra Attack 5. Cap = Void Ring; unaffordable ones greyed with
   the reason; Guard is not a Raise. The called Raises are stored on the attack's roll context (FT-53's duel reads them
   later). Free Raises from Techniques: step 6.
9. **Attack result** (card 10): the big number has called Raises off (−5 each, with "N rolled, −X for k Raises
   (names)" under it); wound penalties are in it as today. "What did the GM say?": Hit rolls the weapon's damage with
   Increased Damage and Feint applied and a reminder of the manoeuvre; Miss closes. The sheet never decides a hit.
10. **Ranged in the list** (card 11): the bow's row shows arrow type and arrows left (Part C ammo); range asked on
    attack as today; in Full Attack the row is greyed with the reason (no alert after the hand question).
11. **The Wounds window** (cards 12, 13), opened from Wounds in the header (Phase 16's tap) and from the Wounds
    section. **Take damage:** damage rolled − Reduction = Wounds; "Spend a Void Point: 10 fewer" (one Void spend a
    Round, as the Void card's rules); the track with Now and After and each level's TN penalty from the sheet's own
    track; when the hit would kill and the character has Great Destiny or Dark Fate, offer its Use (Feature 4.5.32's
    `useDestiny`, a declared soft dependency). The Void card's Damage announced box goes (replaced). **Heal:** a typed
    number; a night's rest shown (2 × Stamina + Insight Rank) with a link to Rest.
12. **The wound log** (cards 14, 15, question 4 part 2): Take damage and Heal buttons replace the slider; each change a
    line (round, what and how, the Wound Rank it left); Undo takes back the latest entry only; Adjust total (a link)
    opens today's −, slider and + and logs the correction. The log clears itself when Wounds return to 0, and **keeps
    no more than the 10 latest entries** (owner's change).
13. **Rest** (cards 16, 17; round 2): a button in the header (phone: stats grid, third column, Void's row; laptop: after
    the stats), drawn like Manage, **with the campfire icon before the word** (round 2, approved; `cards2.cjs`'s inline SVG, our
    own drawing, 18 px, also in the Rest window's title). The Rest window lists each change before anything happens. A night (8 hours): Wounds heal 2 × Stamina +
    Insight Rank, Void Points to full, each used spell slot back (check whether the shared Bonus pool refreshes too,
    and Quick Healer, in Core before building); session uses (Luck and the like) keep their own Reset buttons. Short
    (4 hours) only with Touch of the Spirit Realms (Yume-do): Void Points only. Undo straight afterwards. **Greyed
    while In a fight is ticked** (question 4 part 1), the reason shown on tap.
14. **The fight is kept** (card 18): round, stance, Full Defense, Void spent this Round, In a fight, the wound log and
    called Raises are saved with the character (today's hidden inputs have no `f_` prefix, so `collectData()` drops
    them), with a format step for old saves; on opening, "Your fight was kept" with ✕.

## Open at kickoff (for the owner) — answered 12 December 2026

- Build folder and marker: the roadmap gives this work no phase number (raise it, as step 2 did). Recommendation:
  **Phase 17**, folder `PART H — Phase 17 Combat Tab Actions and Wounds` in `Part H — Sheet UI-UX/`, marker
  `PART H PHASE 17`, units 17.1–17.14 in the order above.
  **Answer: "Yes, start building as Phase 17 in two releases"** (12 December 2026).
- One release or two. Recommendation: two — (a) units 1–10 (the list, equipment, attacks), (b) units 11–14 (wounds,
  Rest, the fight kept) — each with its own device round and qualification, as step 2 split the picture.
  **Answer: two releases**, as recommended (the same message).

## Standing rules

The project's removability rules (Versions/CLAUDE.md) for every unit: guarded calls, a marker above each block,
"Phase 3 (Part G)" wording in comments, never the bare word BUGFIX in unit files, `qa/feature-dependencies.py` and a
scratch removal at the end. Units that wrap a function the test seam took before `init()` wrap the seam's copy too;
checks wait for the thing itself, never a fixed time; timing checks at 4× CPU want a quiet computer; MODES12's mode is
`'management'`; sweep laptop widths 821–1,440 px; a self-save on a blank sheet runs inside harnesses. Records reach
`main` only on the owner's word, by fast-forward; book text only in our own words; device round, qualification and
go-live each on the owner's word. Note the ledger page's republish as v121 (`1797026145-afda`, 11 December) in this
step's first records update.
