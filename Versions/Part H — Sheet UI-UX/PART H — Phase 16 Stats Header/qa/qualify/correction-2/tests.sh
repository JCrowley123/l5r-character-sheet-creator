# Correction 2 (owner, 11 December 2026: "Wait for the save"): Phase 16's save checks wait for the save itself.
# The build is unchanged (3d01ae23). The two changed sections run at normal speed and at CPU x4, one browser job at a time.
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
  echo "$1 exit $? $(grep -hE '[0-9]+/[0-9]+ checks passed' "$1.log" | tail -1) $(grep -h '^FAIL' "$1.log" | cut -c1-200 | tr '\n' ' ')"
}
H169="$P16/16.9 — The Character Picture/qa/character-picture-harness.cjs"; H1610="$P16/16.10 — Save in the Menu/qa/save-in-menu-harness.cjs"
run 16.10-cpu1 "$H1610"; run 16.9-cpu1 "$H169"
for n in 1 2 3; do run 16.9-cpu4-$n "$H169" 4; done
for n in 1 2; do run 16.10-cpu4-$n "$H1610" 4; done
echo ALL DONE
