# Remove Phase 14 Search

This release owns two scripts, one stylesheet, their three manifest entries and one guarded seam block.
Removing it returns the Characters screen's Search tab to Phase 11's placeholder ("Search arrives in Phase 14.")
and the header's More menu to Save As a copy, Print and Export JSON. Nothing is saved by Search, so no character
data changes either way.

## Surgical removal (the method)

1. Copy the Phase 0 folder to a separate scratch directory (never the live tree; the remover refuses it, its
   parents and its children).
2. From this folder: `python -B qa/remove-phase.py <absolute-scratch-folder> --dry-run`, and read the plan.
3. Run it without `--dry-run`, rebuild that copy with its own `build/recombine.py --verify`, and run the retained
   suites against the rebuilt HTML (`PART I — Phase 4.5.32 Damage, Sessions and XP/qa/current-suite-runner.js`).
4. Apply the same removal to the working branch, delete this folder, and remove this release's entry from
   `QA — Removal Chain Registry/removal_chain.py`.

The remover deletes only `src/sheet/209.99999991-feat-search-index.js`, `src/sheet/209.99999992-feat-search-page.js`,
`src/css/59.99996-feat-search.css`, their manifest entries and the `search-seam` block in `210-test-seam-and-init.js`,
and repins the manifest's `expect_sha256`. It preserves every surrounding byte and line ending, and refuses before
writing anything on foreign or malformed markers, a missing or duplicate block or manifest entry, unsafe or linked
paths, hard links into the live tree, and any leftover `SEARCH14`, `SEARCHPAGE14`, `SEARCH_ENABLED`,
`SEARCH_PAGE_ENABLED`, `s14…` id or `s14-` class in a retained source. A fixture proves Phase 4.5.32's script and
stylesheet are left byte-identical.

With nothing later present, `--expect-sha fe2873e6654e63947fef50a36ebf8f0c6cd611d887651225b78abf87916501dd` requires
the exact pre-release build: **3,680,503 bytes** (`main` at `fc87313`).

## Replacing only the page

The page layer (`209.99999992-feat-search-page.js` and `59.99996-feat-search.css`) calls the data layer only through
`SEARCH14.categories()`, `.query()`, `.get()` and `.normalise()`. To redesign the page, replace those two files and
their manifest entries; the seam block's second guard then exports nothing. The dependency harness's `PAGE-OFF`
variant proves the data layer answers in full with the page switched off, and the Search tab keeps Phase 11's
placeholder.

## Dependencies (declared, each measured by `qa/dependency-harness.js`)

- **On the Characters screen, Phase 11 (guarded):** the page mounts into its Search tab panel by wrapping
  `CL11.build`, restores its place when the tab is shown again by wrapping `CL11.showTab` (device corrections,
  9 October), and opens it with `CL11.open('search')`. Without Phase 11 the page cannot open; the data layer
  still answers.
- **On the header's More menu, Phase 12.8 (guarded):** wraps `MODES128.build` to put Search first in the menu,
  using its own class (`s14-menu-item`) so Phase 12.8's own checks of its items are unchanged. Without Phase
  12.8 there is no menu item; the Search tab still works.
- **On Advanced Schools, Phase 4.7; Ancestors, Phase 4.8; Clan prices, Feature 4.5.25 (guarded, each by its own
  switch):** without one, its category or the price line is absent and everything else is unchanged.
- **On the trunk (no declaration needed):** the catalogues (`SKILL_LIBRARY`, `ADV_LIBRARY`, `DISADV_LIBRARY`,
  `WEAPON_LIBRARY`, `ARROW_LIBRARY`, `KATA_LIBRARY`, `KIHO_LIBRARY`, `SPELL_LIBRARY`, `SCHOOL_LIBRARY`,
  `MINOR_CLAN_SCHOOL_LIBRARY`, `BROTHERHOOD_SCHOOL_LIBRARY`, `ALTERNATE_PATH_LIBRARY`, `FAMILY_LIBRARY`,
  `MINOR_CLAN_LIBRARY`) and `techniqueDescription`. Search only reads them.
- **The seam block also exports five trunk catalogues** (`KATA_LIBRARY`, `FAMILY_LIBRARY`, `MINOR_CLAN_LIBRARY`,
  `SCHOOL_LIBRARY`, `MINOR_CLAN_SCHOOL_LIBRARY`) that were not on the test seam, for this release's harness. No
  production code reads them from the seam.
- **Depended on by Phase 14.1 Search Facets (Part K, 9 October 2026):** it wraps `SEARCHPAGE14.mount`, `.render` and
  `.open` and `SEARCH14.invalidate` and `.registerSource`, and draws its filtered list with this release's row classes.
  Remove 14.1 first (its own `ROLLBACK.md`); this release's remover refuses while 14.1's files are present.
- **Depended on by Phase 14.2 Kata and Kiho References (Part K, 12 October 2026):** it owns two guarded source-field
  blocks in this release's index and calls `SEARCH14.invalidate()` through a guard after its lookup initializes.
  Its raw lookup remains usable without Search. For surgical Search removal, remove 14.2 first (its own `ROLLBACK.md`),
  or explicitly sever the invalidation and remove its index integrations. Search's remover otherwise encounters
  foreign blocks in the index and a retained `SEARCH14` reference in the citation fragment.
- **Depended on by BUGFIX — Search Focus on Close (14 October 2026):** it wraps `SEARCHPAGE14.render` and reads
  `SEARCHPAGE14.state()`; nothing here calls it. Remove it first (its own `ROLLBACK.md`).
- **Depended on by Phase 14.3a Skill, Weapon and Spell References (Part K, 14 October 2026):** like 14.2, it owns four
  guarded source-field blocks in this release's index (Skills, Spells, Weapons, Arrows) and calls `SEARCH14.invalidate()`
  through a guard. Remove it first (its own `ROLLBACK.md`).
- **Depended on by BUGFIX — Screen Focus from the App Bar (14 October 2026):** it wraps `SEARCHPAGE14.open` to focus
  a reopened entry's heading; nothing here calls it. Remove it first (its own `ROLLBACK.md`).
- **Depended on by Phase 14.3b School, Technique, Clan and Family References (Part K, 15 October 2026):** it owns two
  guarded blocks in this release's index (the source fill in `build()` and in `schoolTechniques()`) and calls
  `SEARCH14.invalidate()` through a guard. Remove it first (its own `ROLLBACK.md`).
- **Depended on by Phase 9.1 School Flavour Text (Part H, 15 October 2026):** it owns a guarded `text:` line in this
  release's Schools record and calls `SEARCH14.invalidate()` through a guard; its School info panel text needs no
  Search. Remove it first (its own `ROLLBACK.md`).
- **Depended on by BUGFIX — Spell Names Match the Books (15 October 2026):** it owns a guarded block in this release's
  `build()` (a renamed Spell's "Formerly …" tag and page); the renaming and the scroll check need no Search. Remove it
  first (its own `ROLLBACK.md`).
- **Depended on by Release 15b B10 — Old Spell Names Kept for Search Only (Part H, Phase 15, 1 December 2026):** it
  wraps `SEARCHPAGE14.render` (outermost) and trims "Formerly …" from the `s14-meta` and `s14-detail-meta` lines
  it draws; the record and its search words are untouched, and nothing here calls it. Remove it first (its own
  `ROLLBACK.md`).
- **Depended on by Release 15b B11 — Blackmail on Four Different People (Part H, Phase 15, 1 December 2026):** it
  wraps `SEARCH14.get` and, in the Scorpion Instigator's record only, words the Blackmail requirement as "Blackmail
  on 4 different people (Advantage)"; nothing here calls it. Remove it first (its own `ROLLBACK.md`).
- **Depended on by Release 15b B11.1 — Every Counted Requirement in Search (Part H, Phase 15, 1 December 2026):**
  it wraps `SEARCH14.get` and adds the School picker's counted requirements to the Requirements of 13 Advanced
  School and 10 Path records; nothing here calls it. Remove it first (its own `ROLLBACK.md`).
- **Depended on by Release 15b B19 — Search's Bar at the Top (Part H, Phase 15, 3 December 2026):** it wraps
  `SEARCHPAGE14.render` (outermost), calls `.state` and `.open`, and works with this release's page: it moves
  `#s14Input` into its bar, and hides on screen `[data-s14="up"]` and the entry's `[data-s14="back"]` (its Back presses
  them). Eleven of the suite's Search harnesses click the visible Back with or without it (declared in its ROLLBACK).
  Remove it first (its own `ROLLBACK.md`).
- **Depended on by Release 15b B07 — Filters in Search's Bar (Part H, Phase 15, 5 December 2026):** it wraps
  `SEARCHPAGE14.render` (outermost, after B19), calls `.enabled` and `.state`, and puts Phase 14.1's filters back after
  this release's `[data-s14="crumb"]` in `.s14-page` when it closes them. Remove it first (its own `ROLLBACK.md`).
- **Depended on by Release 15b B08 — More Filters (Part H, Phase 15, 5 December 2026):** it wraps
  `SEARCHPAGE14.render` (outermost) and `.open` (a list opened afresh starts with its More filters shut), and calls
  `.enabled` and `.state`. This release's remover names `SEARCHPAGE14`, so it refuses while B08 is present: remove it
  first (its own `ROLLBACK.md`).
- **Depended on by Release 15b B08.1 — Clans or Families (Part H, Phase 15, 5 December 2026):** it wraps
  `SEARCHPAGE14.render` (outermost) and calls `.enabled` and `.state`, and keeps only the Clans or only the Families of
  this release's Clans & Families list by its records' `type`. This release's remover names `SEARCHPAGE14`, so it
  refuses while B08.1 is present: remove it first (its own `ROLLBACK.md`).
- **Depended on by Release 15b B19.1 — Search Keeps Up with Typing (Part H, Phase 15, 9 December 2026):** it owns
  a marked block at the top of this release's `renderList` (`keeps-pace-list`, handing back with
  `// PART K PHASE 14 (continued)`): the list is left undrawn when Phase 14.1's filters page draws it in the same draw.
  This release's remover refuses while that marker is in its fragment: remove B19.1 first (its own `ROLLBACK.md`).

## Cross-phase fixture corrections (declared)

Phase 11's `characters-harness.js`, check `CL-TABS`, expected the Search tab's placeholder. It gained a term that
applies only while `SEARCHPAGE14` is present: the tab then holds the Search page instead.

Phase 11.2.4's `wizard5-harness.js` gained a test-only change in this cycle (no assertion changed): each scenario
closes its browser contexts when it ends. Kept open to the end, about thirty full sheets stayed in memory and its
last page loads timed out (`CW5-SCENARIO-RAN-*`), on `main`'s own build too. 71/71 with the change.

The removal chain registry gained one entry, at its end.

**Phase 16 (Part H) unit 16.10, Save in the ⋯ Menu (10 December 2026):** while it is installed Save is the More
menu's first item, so `S14-MENU-ITEMS-MANAGE` and `S14-MENU-ITEMS-PLAY` expect the list to start with Save (a
test-only term that asks the seam for `SV1610.installed`). Without that unit both checks are exactly as before. 62/62
with it and without it. Declared in that unit's own ROLLBACK.md.

## Skill Traits dependency (11 October 2026)

The Skill Traits fix optionally wraps SEARCH14.get to add the Craft reminder and invalidates the index after correcting Intimidation. Its guard tolerates absent Search. For surgical Search removal, remove Skill Traits first or explicitly sever that wrapper; the Skill Traits row and info features do not require Search. The dependency harness checks Search disabled.
