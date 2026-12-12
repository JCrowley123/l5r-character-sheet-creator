# Rolling back Part I, Phase 4.5 — Modal-Configured Advantages/Disadvantages

## Completion-pass inventory (current)

Phase 4.5 now consists of the original resolver plus five additional, independently removable
fragments:

| Fragment | Owns |
|---|---|
| `209.8-feat-adv-config.js` | Core schema, resolver, XP discount, controls, and guarded delegates |
| `209.81-feat-adv-config-extended.js` | Allies, Gentry, Languages, Luck, Magic Resistance, Sacred Weapon, and Great Potential schemas/UI/effects |
| `209.82-feat-adv-config-kharmic-tie.js` | Ring-fenced Kharmic Tie target/rank counter, reset, preview declaration, and +1k1 modifier |
| `209.83-feat-adv-config-resources.js` | Luck whole-roll reroll action and session-resource sidebar/persistence repaint |
| `209.84-feat-adv-config-sacred-weapon.js` | Clan profile mapping, tagged generated equipment, and owned-row cleanup |

The eight requested Advantages are all covered. Magic Resistance is intentionally a player-facing
incoming elemental-spell reminder, not a modifier to the player's own casting rolls. Sacred Weapon
auto-adds the approved Clan base profile and leaves target/mount/duel/taint conditions as explicit
table notes. Great Potential reports Skill and Void raise limits because the sheet has no separate
Raise-spending engine. These are boundaries, not silent defaults.

The completion harness is **48/48**; the original Phase 4.5 harness remains **51/51**. The
canonical expanded build is 2,428,891 bytes with SHA-256
`4355dec4b219883bb041e48a02773af3006d762fa6b48f35b9c273d429553481`.

## Dependencies

### Later consumer — Play-mode control gating (26 September 2026)

Phase 12.5 (Part K) selects this base's configuration controls and calls
`closeAdvConfigModal()` behind a `typeof` guard when entering Play. This is a soft dependency:
with this base absent, the selectors find nothing and the cancellation call is skipped. Phase
12.5's plain Advantage/Disadvantage row locks still work. Removing Phase 12.5 leaves this base's
rules, configuration, resources and seven-seat pipeline unchanged. Its own ROLLBACK records the
reciprocal dependency.

### Later dependent — Named Advantages (20 September 2026)

Phase 4.5.13 depends on this base's schema/resolver, extended modal and serialization helpers.
Remove that release using its own scratch-only remover **before removing this base**. Its
ROLLBACK records the reciprocal dependency. Removing only 4.5.13 leaves the base untouched:
all 992 pre-release checks pass and the output is byte-identical to its own restore point.
The original "no removable feature depends on this phase" statement below describes the
initial release, not the present tree; it must not be used as permission to remove the base
under later configuration releases.

### Later dependent — Darling of the Court and Servant (23 September 2026)

Phase 4.5.14 depends on the same base schema registration, config read/write, row helper,
shared modal host and `commitExtendedAdvConfig`, and wraps five of this base's hooks. Remove it
with its own scratch-only remover **before removing this base**; its ROLLBACK records the
reciprocal dependency. Removing only 4.5.14 leaves this base untouched and rebuilds
byte-identical to 4.5.14's own restore point. It has no dependency on 4.5.13 in either
direction; the two can be removed in either order.

### Later dependent — Roll Declaration Registry (23 September 2026)

Phase 4.5.15 routes every per-roll declaration to the dice through this base's single
`adv-config` registry seat, by wrapping `advConfigExtendedRollModifiers`, and reads
`ADV_CONFIG_ENABLED`/`ADV_CONFIG_ROLL_EFFECTS_ENABLED`. Remove it (and any provider release
registered with it) before removing this base; its ROLLBACK records the reciprocal dependency.

### Later dependent — Heart of Vengeance (23 September 2026)

Phase 4.5.16 uses this base's schema registration, config read/write, row helper, shared modal
and `commitExtendedAdvConfig`, and wraps five of its hooks. Removal order: 4.5.16, then 4.5.15,
then (if ever) this base.

### Later dependent — Wealthy Koku Grant (23 September 2026)

Phase 4.5.17 uses this base's config read/write, the shared modal and its extended-modal state,
and wraps `refreshAdvConfigControl`, `openExtendedAdvConfigModal`, `confirmExtendedAdvConfigModal`
and `closeExtendedAdvConfigModal`. It also depends on Feature 4.56. Removal order: 4.5.17, then
4.56, then (if ever) this base.

### Later dependent — Paragon (23 September 2026)

Phase 4.5.18 uses this base's schema registration, config read/write, row helper, shared modal
and its extended-modal state, `commitExtendedAdvConfig` and `advConfigCharacterClan`, and wraps
`isExtendedAdvConfigComplete`, `resolveAdvDisadvEffect`, `refreshAdvConfigControl`,
`openExtendedAdvConfigModal` and `confirmExtendedAdvConfigModal`. It depends on no other
removable phase. Removal order: 4.5.18, then (if ever) this base.

### Later dependent — Soul of Artistry (23 September 2026)

Phase 4.5.19 uses the same base surface as 4.5.18 plus `ADV_CONFIG_ROLL_EFFECTS_ENABLED` and the
adv-config registry seat (it wraps `advConfigExtendedRollModifiers` for one informational line), and
it rebinds the trunk's `rollWithModifiers` to lift a matching Unskilled Skill roll to Rank 1. It
depends on no other removable phase. Removal order: 4.5.19, then (if ever) this base.

### Later dependent — Void Versatility (23 September 2026)

Phase 4.5.20 uses the same base surface as 4.5.18 plus the adv-config registry seat (one
informational line), and rebinds the trunk's `castSpell` and `rollWithModifiers`. Its extensions of
Phase 8 (Part J), 4.5.5 and 4.5.2 are guarded and soft. Removal order: 4.5.20, then (if ever) this base.

### Later dependent — Seven Fortunes' Blessing (23 September 2026)

Phase 4.5.21 uses the same base surface as 4.5.18 plus the adv-config seat (three automatic
Fortunes) and depends on 4.5.15 for its four per-roll declarations. Removal order: 4.5.21, then
4.5.15, then (if ever) this base.

### Later dependent — Naishou Citizen (23 September 2026)

Phase 4.5.22 wraps `refreshAdvConfigControl` and `openExtendedAdvConfigModal` and uses
`advConfigRowFor`, `normalizeAdvName` and `advConfigExtendedModal`, like 4.5.18. It has a hard
dependency on 4.5.21. Removal order: 4.5.22, then 4.5.21, then 4.5.15, then (if ever) this base.

### Later dependent — Dark Paragon (23 September 2026)

Phase 4.5.23 uses the same base surface as 4.5.18. It also reuses `209.83`'s
`advConfigLuckRerollResult()` for its rerolls, wraps `onAdvConfigRollResult` and
`advConfigAllSessionResources`, and depends on 4.5.15 for Determination. Removal order: 4.5.23,
then 4.5.15, then (if ever) this base.

Per `CLAUDE.md`
### Later dependent — Touch of the Spirit Realms (23 September 2026)

Phase 4.5.24 uses the same base surface as 4.5.21, including the adv-config seat for Chikushudo,
Yomi and Jigoku, and depends on 4.5.15 for its three per-roll declarations. Removal order: 4.5.24,
then 4.5.15, then (if ever) this base.
's "Every feature must be surgically removable", declared here before shipping so
a removal is never a surprise. Verified with:

```bash
cd "Versions/Part F — Cross-Platform Delivery/PART F — Phase 0 Source Reorganization for Maintainability"
python3 qa/feature-dependencies.py src/sheet/209.8-feat-adv-config.js "PART I PHASE 4.5" \
  --also advConfigModalOverlay advConfigTitle advConfigSubtitle advConfigGrid advConfigNote \
         advConfigConfirm advConfigX advConfigSessionResources adv-config-row adv-config-summary \
         adv-config-warn adv-config-btn adv-config-cost adv-config-modal-note adv-config-badge \
         adv-config-magic-reminder adv-config-text-input adv-config-text-label adv-config-pips \
         adv-config-reset-session adv-config-resource-controls adv-config-kharmic-controls \
         adv-config-kharmic-use adv-config-session-resources adv-config-session-resource \
         adv-config-luck-actions adv-config-luck-controls adv-config-luck-head \
         adv-config-luck-outcome adv-config-spend-luck adv-config-sacred-source
```

- **This phase depends on the trunk:** `RINGS`, `traitCost()`, `recalcAll()`, `setStatus()`,
  `escHtml`/`escAttr`, the `#advList`/`#disadvList` entry lists, `makeEntry()`'s `.entry` shape,
  and the `.affinity-pick-grid`/`.affinity-pick-item` modal classes the universal-spell Element
  picker already uses. All normal — core sheet code is not going anywhere, and removing this
  phase simply stops calling it. No declaration needed.
- **This phase depends on NO other removable feature's CODE.** Nothing it calls belongs to Phase 1,
  1.6, 2, 3, 4, 5, 8 or 9. In particular the roll contributor (4.5.1) reads only context keys the
  TRUNK puts on a roll — `kind`, `ringName`, `traitName`, `spellName`, `element` — and deliberately
  not the keys Phase 4 (Part G) added (`ringValue`, `traitValue`, `schoolRank`…), so it is a trunk
  dependency rather than a cross-phase one.
- **This phase depends on Phase 1.5 (Part G) — SOFT, and through its HARNESS only.** 4.5.1
  registers a seventh contributor (`adv-config`, priority 60) into `PREROLL_MODIFIER_REGISTRY`,
  which is the registry Phase 1.5 audits. Registration itself goes through the trunk's own
  `registerPreRollModifier()`, so **deleting Phase 1.5's folder does not affect this phase at
  all** — it only removes the suite that documents the registry. Declared in Phase 1.5's
  `ROLLBACK.md` as well. Phase 1.5's check is written conditionally on this phase being present,
  so it reads **35/35 with this phase in the build and 35/35 with it surgically removed**.
- **No removable feature depends on this phase.** Nothing outside this phase's own fragment reads
  `resolveAdvDisadvEffect()`, `advConfigTraitXpDiscount()`, `data-adv-config`, or any
  `adv-config-*` class. The only readers are the six guarded hook lines listed below, each of
  which goes silently inert when the fragment is deleted.

That makes this phase's removal a **standalone** operation in both directions — the property the
cross-phase table at the bottom of this file measures rather than asserts.

### The registry seat, and the ruling behind it

4.5.1 adds the seventh entry to `PREROLL_MODIFIER_REGISTRY`. That registry was baselined by Phase
1.5 (Part G), whose harness originally asserted `registry.length === 6` and whose own source
comment named this phase: *"later phases (3, 4, 4.5, 6) must not change how these combine."*
Registering a seventh took that suite to 33/34.

**The project owner ruled explicitly that the baseline may go from six to seven**, on the grounds
that Phase 1.5 is an audit phase whose job is to notice pipeline changes rather than forbid them.
Phase 1.5's harness now asserts the six core contributors in priority order and, separately, that
the only contributor beyond them is this phase's — conditional on this phase being present, so it
reads 35/35 either way. That is recorded here, in Phase 1.5's own README and `ROLLBACK.md`, and in
the roadmap, so a later reader finds a decision rather than unexplained drift.

### Later consumer — Ancestors (Phase 4.8; 30 September 2026)

Phase 4.8 adds each Ancestor's automatic roll bonuses through this base's single `adv-config`
registry seat, by wrapping `advConfigExtendedRollModifiers` behind a `typeof` guard, and reads
`ADV_CONFIG_ROLL_EFFECTS_ENABLED` the same way. It takes no registry seat of its own. This is a soft
dependency: with the roll effects switched off, the Ancestor card, its cost, its damage dice and
Shiba's Armor TN still work and no roll bonus is added (measured: its `--no-rolls` boundary). This
base's remover does not refuse while Phase 4.8 is present. Its ROLLBACK records the reciprocal
dependency.

Phase 4.8's second release (the same night) uses three more of this base's functions, all from
`209.83-feat-adv-config-resources.js` and all behind `typeof` guards. It wraps
`onAdvConfigRollResult` to add its after-the-roll offers (Kakita's re-roll, Sun Tao's extra die,
Toku's Luck) to a roll's result; it calls `advConfigLuckRerollResult` for Toku, the same re-roll of
the saved pool that Luck uses, so nothing the first roll cost is charged twice; and it wraps
`advConfigAllSessionResources` so a once-a-session Ancestor gift is listed among the Session
Resources, as Features 4.5.7 and 4.5.23 already do. Without them nothing is offered after a roll and
a once-a-session use shows only on the Ancestor card; nothing throws. This base's remover makes no
check for references from outside, so Phase 4.8 adds no refusal to it. Note, though, that the
remover already refuses on the current tree for an older, unrelated reason ("roll-preview actions
do not have the expected Phase-4.5 double separator", in Phase 3's (Part G) roll-preview fragment):
measured on 30 September 2026 against `main` at `494e4dd`, before Phase 4.8, and again with it.

## The fast way first: one flag (or two)

In `src/sheet/209.8-feat-adv-config.js`:

```js
const ADV_CONFIG_ENABLED = false;
```

then rebuild (`python3 build/recombine.py` from the Phase 0 folder). `advConfigSchemaFor()`
returns `null` for everything, which is the single choke point every other path goes through: no
entry is offered a pick, no stored pick is read, no Trait discount is applied, and the per-entry
controls are removed from the DOM on the next `recalcAll()`. A character file that already carries
a `config` key keeps it untouched — persistence does not read this flag — so flipping it back on
restores every existing pick.

The flag is the single choke point for the core schema. With it flipped, the two Phase 4.5
harnesses should report the expected missing-feature failures while the page itself remains usable;
the removal proof below is the stronger contract.

**To remove only the roll-effect half (4.5.1), leaving the cost half running**, flip the second
flag instead:

```js
const ADV_CONFIG_ROLL_EFFECTS_ENABLED = false;
```

The three original roll-effect entries still take and show their pick, but contribute nothing to any
roll; Kharmic Tie follows the same gate and hides its attack declaration while roll effects are off.
The contributor stays REGISTERED either way — an inert registered contributor is still registered,
and making the registry's contents depend on a flag Phase 1.5 cannot see would make that phase's
report dishonest. Phase 1.5 still reads 35/35 because its registry check is conditional on the
Phase 4.5 contributor being present.

## Surgical removal (verified, byte-identical)

A script does it, and asserts as it goes rather than trusting the block boundaries:

```bash
cd "Versions/PART I — Phase 4.5 Modal-Configured Advantages-Disadvantages"
cp -r "../Part F — Cross-Platform Delivery/PART F — Phase 0 Source Reorganization for Maintainability" /tmp/scratch-p0
python3 qa/remove-phase.py /tmp/scratch-p0
cd /tmp/scratch-p0 && python3 build/recombine.py
```

It refuses to run against the live tree, and refuses to delete any line that carries another
phase's marker or that names nothing this phase introduced. Both assertions fired for real while
this phase was being built — see "What the assertions caught" below.

### What it removes

| File | Block |
|---|---|
| `src/sheet/209.8-feat-adv-config.js` | the whole fragment — including the `registerPreRollModifier('adv-config', 60, …)` call, so the registry returns to six by itself |
| `src/sheet/209.81-feat-adv-config-extended.js` | Allies, Gentry, Languages, Luck, Magic Resistance, Sacred Weapon, and Great Potential schemas and delegates |
| `src/sheet/209.82-feat-adv-config-kharmic-tie.js` | the ring-fenced Kharmic Tie counter, reset, preview, and modifier module |
| `src/sheet/209.83-feat-adv-config-resources.js` | Luck's whole-roll result action and session-resource sidebar module |
| `src/sheet/209.84-feat-adv-config-sacred-weapon.js` | Clan weapon profiles, tagged generated rows, and cleanup helpers |
| `build/manifest.json` | its 2-line entry |
| `src/sheet/040-lib-kata-kiho-spells.js` | 9 lines — the pick-time modal open in `buildAdvDisadvQuickAdd()` |
| `src/sheet/090-table-rows-weapons.js` | 8 lines — the `data-adv-config` carry in `makeEntry()` |
| `src/sheet/110-modals-trackers.js` | 12 lines — the Trait XP discount in `recalcAll()`'s `RINGS` loop |
| `src/sheet/110-modals-trackers.js` | 6 lines — the control repaint at the end of `recalcAll()` |
| `src/sheet/120-persistence.js` | 15 lines — `attachAdvConfigToSave()`, plus its 2 call lines |
| `src/sheet/210-test-seam-and-init.js` | 17 lines — the seam export block |
| `src/sheet/210-test-seam-and-init.js` | 4 lines — the `initAdvConfig()` wiring in `init()` |
| `src/markup/20-fixed-layers.html` | 21 lines — the picker modal host |
| `src/css/10-sheet-base.css` | 27 lines — the `adv-config-*` block |

**Nothing needs restoring afterwards.** The remover cuts only marked Phase-4.5 spans (plus three
asserted trunk substitutions that restore the original weapon lookup line). It does not replace a
shared file wholesale, so later-phase additions remain intact. That is what makes the result
byte-identical rather than merely equivalent:

| After removal | Result |
|---|---|
| Rebuilt `l5r-character-sheet.html` | **byte-identical** to the pre-phase build — `9dbaf6c6…b116e4`, 2,322,320 bytes both times |
| All ten touched trunk inputs | **identical** to the pre-phase Git blobs after line-ending normalisation |

`originals/` holds a git-committed, verbatim pre-edit copy of every file this phase touched. It is
the fallback, not the method: restoring it wholesale would also delete anything a LATER phase has
since added to those same files.

### The CSS block's placement is load-bearing

This phase's CSS sits **above** Part J Phase 8's marker, and its removal is terminated by that
marker rather than by EOF or by the trunk's Print banner. That is the same positioning discipline
Phase 8's own END comment explains: Part J Phase 5's remover cuts from its marker to the Print
banner, so a block placed between those two would be swallowed by Phase 5's removal. Do not move
this block below Phase 8's without re-reading both of those comments first.

## What the assertions caught, while this phase was being built

Recorded because the point of the assertions is that review does not catch these.

1. **The removal script's own ownership list was incomplete.** `data.config` — this phase's key on
   the save object — was not in `OURS`, so the script refused to delete the `makeEntry()` block
   that uses it. Correct refusal: a line naming something unclaimed is exactly what the check is
   for.
2. **A span cut swallowed trunk code.** The two `attachAdvConfigToSave(...)` call lines were first
   cut as a *span* whose start and end predicate were both "carries our marker" — so the second
   call was found as the first one's end, and the trunk's own `#disadvList` loop between them went
   into the doomed range. The `OURS` assertion refused it. They are now cut as individual lines
   with an asserted count.
3. **Two end-predicates matched too early**, truncating their blocks and leaving live code behind:
   the persistence helper ended at an inner statement that happened to end in `};`, and the markup
   host ended at the first nested `</div>` rather than the overlay's own. Both were caught by
   diffing the removed tree against `originals/`, not by reading the script.
4. **A doubled blank line.** The markup block was inserted as `<block><blank>` above Phase 8's
   comment, so removing the block alone left the blank behind and the rebuild came out **one byte
   heavy**. Byte-identity is what surfaced it; "looks right" would not have.

## Confirming the rollback

```bash
NODE_PATH=$(npm root -g) node \
  "../PART I — Phase 4.5 Modal-Configured Advantages-Disadvantages/qa/adv-config-harness.js" \
  l5r-character-sheet.html
```

Expect it to stop immediately with **0/1** — *"the phase exports resolveAdvDisadvEffect on the test
seam — got undefined"*. That is the correct result for a completed removal, not a failure to
investigate. The rollback is confirmed by the OTHER harnesses still passing in full, which the
README's cross-phase table records.

## What that leaves

- **Every Advantage and Disadvantage behaves exactly as it did before this phase.** An entry is a
  name, an editable points field, and free text.
- **A character file that already carries `config` keys still loads.** `makeEntry()` ignores an
  unrecognised key, so the pick becomes inert data that simply stops being read. It is not
  stripped on save either — the save path is removed along with the phase, so the key is dropped
  the next time that character is written. Worth knowing before removing this phase from a build
  whose characters have configured entries: **the picks are lost on the next save**, silently.
  Export the characters first if they matter.
- **Trait XP returns to `traitCost()` alone**, with no discount path at all.
- **`PREROLL_MODIFIER_REGISTRY` returns to its six original contributors**, because the
  registration lives inside the deleted fragment. Phase 1.5's suite still reads 35/35 — its check
  is conditional on this phase being present, so no edit is needed there either. Rolls lose the
  three original roll effects and Kharmic Tie's guarded contributor; all other rolls are otherwise
  untouched. Luck's result action and Sacred Weapon's generated rows disappear with their own
  fragments.

## Later dependent: Dice Rolling Entries (Phase 4.5.26, Part I)

The dice-entry layer wraps this phase's `advConfigExtendedRollModifiers` and
`advConfigLuckRerollResult`, and reads its two enable switches. Remove that
dependent with its own surgical remover before removing this parent. Its Rank 0
bugfix companion is independent and can remain. See the dice-entry ROLLBACK.md.

## Restore points

| Artefact | Value |
|---|---|
| Phase 0 build `sha256`, before this phase | `9dbaf6c626f2baba33df8547078bc158ef32926c8fc7ea1b0b1501f4c8b116e4` |
| Phase 0 build `sha256`, after this phase (canonical LF build) | `4355dec4b219883bb041e48a02773af3006d762fa6b48f35b9c273d429553481` |
| Phase 0 build bytes, before / after | 2,322,320 / 2,428,891 |
| `window.__L5R_TEST__` seam | Guarded Phase-4.5 exports are present only while the fragments exist |
| `PREROLL_MODIFIER_REGISTRY` size, before / after | 6 / **7** (`adv-config`, priority 60) |


## Later consumer — Minor Clan Defender Paragon Gate (7 October 2026)

`BUGFIX — Minor Clan Defender Paragon Gate` calls the guarded `readAdvConfig`
reader and uses Paragon's existing validator. Its new-entry check fails closed
when the reader is absent or the base configuration is disabled; it does not
rewrite saved characters. Remove the gate before removing this provider as a
compound rollback, or deliberately retain that documented behavior. Other
consumers of this base layer still follow their own removal requirements.

## Release 15b B17 — one row for Kharmic Tie (21 November 2026)

**A later unit now reads this phase.** Release 15b B17 (`Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B17 — One Row for Kharmic Tie/`) wraps `refreshAdvConfigControl` and reshapes a configured Kharmic Tie's row into one row: the badge "Aiko · Rank 3", the pips and Reset session, then Change and one i. The summary line is hidden on screen, and the badge's and Reset session's titles are removed. It reads `readAdvConfig`, `resolveAdvDisadvEffect`, `normalizeAdvName`, this phase's row classes and the `kharmicTie` effect's `target`, `rank` and `remaining`. This phase's remover does not match those names, so it is not blocked; remove B17 first all the same, as the removal chain does.

**Declared fixture correction.** `qa/adv-config-expansion-harness.js` is conditional on B17. While `KT15` is on the seam, the Kharmic Tie badge check looks for "Aiko · Rank 3" instead of "Target: Aiko". It has the same checks and count, and with B17 removed every line runs as before.

## Release 15b B18 — one name per button job (26 November 2026)

**Declared fixture correction.** `qa/adv-config-expansion-harness.js` follows B18: while `BN15` is on the seam, Kharmic Tie's and Luck's rows expect "Reset" instead of "Reset session", and Luck's result button "Reroll with Luck (2/2)" instead of "Spend Luck (2/2)". B18 renames this release's buttons as they are drawn (Reset, Change and Choose…, Luck's reroll) by wrapping the trunk's `refreshAdvConfigControl`, `showRollResult` and `recalcAll`; this release's remover does not name B18. It keeps its ids and count, and with B18 removed every line runs as before.

## Later dependent: Armour With a Type (Phase 17, Part H, unit 17.7; 12 December 2026)

Phase 17's unit 17.7 (`Part H — Sheet UI-UX/PART H — Phase 17 Combat Tab Actions and Wounds/17.7 — Armour With a
Type/`) wraps this phase's `advConfigExtendedRollModifiers` (guarded, the seat pattern Phase 16.8 also uses) to add the
worn armour's Skill TN rule: Light, Athletics and Stealth TN +5; Heavy, Agility and Reflexes Skill rolls TN +5; shown as
-5 to the total (Feature 4.5.9's convention), never on damage. The registry stays at seven seats. Remove 17.7 (and the
Phase 17 units after it, through the removal chain registry) before removing this parent; without this phase 17.7
still shows each armour's type, and no TN rule reaches a roll. Declared in 17.7's `ROLLBACK.md`.
