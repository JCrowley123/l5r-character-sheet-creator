# Correction 1 (owner, 11 December 2026: "Fix 16.10's hook"): checks on the corrected build, one browser job at a time.
V="C:/Users/jcrow/l5r-character-sheet-creator/.claude/worktrees/step2-stats-header-build-9192e6/Versions"
P16="$V/Part H — Sheet UI-UX/PART H — Phase 16 Stats Header"
B="$V/Part F — Cross-Platform Delivery/PART F — Phase 0 Source Reorganization for Maintainability/l5r-character-sheet.html"
export NODE_PATH=C:/Users/jcrow/l5r-qa-tools/node_modules PLAYWRIGHT_BROWSERS_PATH=C:/Users/jcrow/l5r-qa-tools/ms-playwright PYTHONUTF8=1
unset NODE_OPTIONS
NAV="$V/PART K — Phase 14.2 Kata and Kiho References/qa/navigation-budget.cjs"; SPL="$V/Part F — Cross-Platform Delivery/PART F — Phase 0.6.2 Splash Screen/qa/splash-fast.cjs"
CPU="$V/QA — Cycle 7a Device Follow-up 2026-10-27/qa/cpu-throttle.cjs"
run() { # name file [cpu]
  if [ -n "$3" ]; then export L5R_CPU_RATE=$3; X=(--require "$CPU"); else unset L5R_CPU_RATE; X=(); fi
  ( cd "$(dirname "$2")" && "/c/Program Files/nodejs/node.exe" --require "$NAV" --require "$SPL" "${X[@]}" "$2" "$B" ) > "$1.log" 2>&1
  echo "$1 exit $? $(grep -hE '[0-9]+/[0-9]+ checks passed' "$1.log" | tail -1)"
}
for h in "$P16"/16.*/qa/*-harness.cjs; do run "unit-$(basename "$(dirname "$(dirname "$h")")" | cut -d' ' -f1)" "$h"; done
run A02 "$V/Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/A02 — Floating Controls Above the Tabs/qa/floating-strip-harness.js"
run MT "$V/BUGFIX — Manage Button Clipping/qa/manage-toggle-harness.js"
run A03-original-cpu4 "$V/Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/A03 — Top-Aligned Columns and Compact Skill Cards/qa/compact-skills-harness.js" 4
for n in 1 2 3; do run A03-copy-cpu4-$n "$P16/qa/qualify/values-kept-investigation/values-kept-harness.js" 4; done
echo ALL DONE
