# Chain 2's failure (CP169-FIRST-BLANK-SAVES-PICTURE at CPU x4): timing probe, one browser job at a time.
# New build 3d01ae23 (Phase 0's build) and chain 1's build 2eef9d22 (git 02662c97), at x4 three times each, then x1.
V="C:/Users/jcrow/l5r-character-sheet-creator/.claude/worktrees/step2-stats-header-build-9192e6/Versions"
NEW="$V/Part F — Cross-Platform Delivery/PART F — Phase 0 Source Reorganization for Maintainability/l5r-character-sheet.html"
OLD="$TEMP/l5r-p16-vk/cand-2eef9d22.html"
export NODE_PATH=C:/Users/jcrow/l5r-qa-tools/node_modules PLAYWRIGHT_BROWSERS_PATH=C:/Users/jcrow/l5r-qa-tools/ms-playwright PYTHONUTF8=1
unset NODE_OPTIONS
NAV="$V/PART K — Phase 14.2 Kata and Kiho References/qa/navigation-budget.cjs"; SPL="$V/Part F — Cross-Platform Delivery/PART F — Phase 0.6.2 Splash Screen/qa/splash-fast.cjs"
CPU="$V/QA — Cycle 7a Device Follow-up 2026-10-27/qa/cpu-throttle.cjs"
probe() { # label sheet cpu
  if [ "$3" != 1 ]; then export L5R_CPU_RATE=$3; X=(--require "$CPU"); else unset L5R_CPU_RATE; X=(); fi
  echo "$1 $("/c/Program Files/nodejs/node.exe" --require "$NAV" --require "$SPL" "${X[@]}" probe.cjs "$2" 2>&1 | tail -1)"
}
for n in 1 2 3; do probe new-3d01ae23-cpu4-$n "$NEW" 4; done
for n in 1 2 3; do probe old-2eef9d22-cpu4-$n "$OLD" 4; done
probe new-3d01ae23-cpu1 "$NEW" 1
echo ALL DONE
