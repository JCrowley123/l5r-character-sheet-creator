# Values-kept investigation runs, one at a time, as the 4x CPU screen invoked the leaf (same three preloads).
V="C:/Users/jcrow/l5r-character-sheet-creator/.claude/worktrees/step2-stats-header-build-9192e6/Versions"
CAND="$V/Part F — Cross-Platform Delivery/PART F — Phase 0 Source Reorganization for Maintainability/l5r-character-sheet.html"
LIVE="$TEMP/l5r-p16-vk/b191-33ac9cd3.html"
PRE="--require $V/PART K — Phase 14.2 Kata and Kiho References/qa/navigation-budget.cjs"
export NODE_PATH=C:/Users/jcrow/l5r-qa-tools/node_modules PLAYWRIGHT_BROWSERS_PATH=C:/Users/jcrow/l5r-qa-tools/ms-playwright PYTHONUTF8=1
unset NODE_OPTIONS
run() { # name sheet rate
  if [ "$3" = "1" ]; then unset L5R_CPU_RATE; T=""; else export L5R_CPU_RATE=$3; T="$V/QA — Cycle 7a Device Follow-up 2026-10-27/qa/cpu-throttle.cjs"; fi
  args=(--require "$V/PART K — Phase 14.2 Kata and Kiho References/qa/navigation-budget.cjs" --require "$V/Part F — Cross-Platform Delivery/PART F — Phase 0.6.2 Splash Screen/qa/splash-fast.cjs")
  [ -n "$T" ] && args+=(--require "$T")
  "/c/Program Files/nodejs/node.exe" "${args[@]}" values-kept-harness.js "$2" > "$1.log" 2>&1
  echo "$1 exit $? $(grep -h 'checks passed' "$1.log" | tail -1)"
}
run cand-cpu4-1 "$CAND" 4
run live-cpu4-1 "$LIVE" 4
run cand-cpu4-2 "$CAND" 4
run live-cpu4-2 "$LIVE" 4
run cand-cpu4-3 "$CAND" 4
run live-cpu4-3 "$LIVE" 4
run cand-cpu1-1 "$CAND" 1
echo ALL DONE
