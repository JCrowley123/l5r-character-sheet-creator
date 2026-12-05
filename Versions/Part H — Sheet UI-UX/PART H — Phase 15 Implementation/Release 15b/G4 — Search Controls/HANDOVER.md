# Release 15b group 4: hand-over (5 December 2026)

Branch `claude/affectionate-chebyshev-7353d2` (not pushed, not on `main`). The owner's word: "Build here" (build through the preview stage, then stop for the device round). Paused at about 03:05 UTC on 5 December with the 5-hour usage window at 86% (it resets at 06:50 UTC); weekly 43%. The parent session relayed the owner's word "Build group 4 in that session"; light checks, a device round, then qualify and go live, each only on the owner's word.

## Done

| Unit | Marker | Build | State |
|---|---|---|---|
| B19, Search's bar at the top | `PART H PHASE 15.2.15` | `2fc4e158…6a48` (17,861,809) | moved onto group 3 as live; the Focus timing failure fixed (no slide after a page change); own 16/16, removal 10/10, Search-touching set + A03 24/24, 742/742. Commit `92196353`. |
| B07, "Filters" in Search's bar | `PART H PHASE 15.2.16` | `0bff9de7…5427` (17,869,444) | own 17/17, without 5/17, removal 10/10, dependencies exit 0, Search-touching set + A03 24/24, 742/742, seven deliberate breakages (see its README). Commit `11c2cdec`. |

`main` `c9e3e90b` (group 3's check tidy-ups; no sheet source) merged in as `5dde9af2`. The registry's `qa/test-chain.py` (which now reads each release's remover `FRAGMENTS`) then ran **11/11 OK** with B19 and B07 registered. The ledger is not touched yet.

## Next, in order

1. **B08, More filters** — folder `Release 15b/B08 — More Filters/`, marker `PART H PHASE 15.2.17`, object `MF17`, script `src/sheet/209.999999999999999999996-feat-more-filters.js`, stylesheet `src/css/1163-more-filters.css`, seam block `more-filters-seam` after B07's. After each draw (outermost `SEARCHPAGE14.render` wrap) on `#s141Bar`: Advantages' Cost, Disadvantages' Value, Ancestors' Cost and Weapons' Type go into a "More filters ▾" box (a button drawn like a select, in Cost's place; "▴" open; "More filters · N" while N of them are on); Weapons' Type reads "Item type: any" (aria-label "Item type"). Counts, combinations and "Clear filters" as today (card `b08keep`). Skill's names stay as they are (card `b08skill`: "Keep Skill’s names as they are"). `drawBar` in Phase 14.1 rebuilds the selects only on a category change and finds them by `select[data-facet="…"]` inside `#s141Bar`, so moving them into a box inside `#s141Bar` keeps them updated. Mind B07: the whole `#s141Bar` moves into Search's bar and back.
2. **B08.1, Clans or Families** — folder `Release 15b/B08.1 — Clans or Families/`, marker `PART H PHASE 15.2.17.1`: All / Clans / Families buttons at the start of Clans & Families' filters (opens on All; counts follow the Clan filter); a wrap of `FACETS141.query` for category `clans` reading `filters.kind` ('Clan' | 'Family', on `r.type`), the Clan options' counts recomputed per kind; set through `FACETPAGE141.set('kind', v)`; "Clear filters" clears it.
3. Each: README, ROLLBACK, harness with ids pinned first, `remove-phase.py` and `test-removal.py` (copy B07's and change the constants; B07's test shows how a hard dependency's refusal is proven), registry entry, `feature-dependencies.py`, declarations both ways, the Search-touching set + A03 (`qa/touched.py`, `qa/light-run.cjs`), deliberate breakages.
4. One code review over the group, previews (the board's pictures from the build), the device-round checklist (owner's style: 15a G2 layout, a unit link per section, Comments column, Pass / Fail / Not run, an importable test character JSON). Then stop for the owner's device round.

## How to run things

- Environment: `PLAYWRIGHT_BROWSERS_PATH=C:/Users/jcrow/l5r-qa-tools/ms-playwright`, `NODE_PATH=C:/Users/jcrow/l5r-qa-tools/node_modules`, `PYTHONUTF8=1`, `NODE_OPTIONS` unset. One browser job at a time.
- The Search-touching set: `python -X utf8 qa/touched.py` prints the regex; run `MSYS_NO_PATHCONV=1 node <Windows path to qa/light-run.cjs> <sheet> "<regex>" <log folder>`. Under `MSYS_NO_PATHCONV=1` every path must be a Windows path (`pwd -W`): a `/c/…` path reaches Node as `C:\c\…`.
- Run the light set on a COPY of the sheet when building at the same time (a rebuild mid-run changes the file under the harnesses).
- B19's `SB-LIST-BAR-PHONE` expects "Filters" while B07 is installed. A unit that changes the bar or the filter row will meet B19's and B07's harnesses.
- Line endings: Markdown and JSON LF; keep an existing file's endings (B19's harness is CRLF; Phase 14's ROLLBACK has four CRLF lines at its end). Edit bytes, not `read_text`, where a file mixes them.
