#!/bin/sh
# Phase 16 (Part H) qualification chain 3: B08.1's keystroke check, timed on the live build (33ac9cd3) and the candidate
# (3d01ae23), alternated, with the 4x screen's three preloads (as in under-load-final) and then without them (as in a full
# pass). The copy differs from the harness only by printing the six times. 11 December 2026.
export NODE_PATH=C:/Users/jcrow/l5r-qa-tools/node_modules PLAYWRIGHT_BROWSERS_PATH=C:/Users/jcrow/l5r-qa-tools/ms-playwright PYTHONUTF8=1 L5R_CPU_RATE=4
unset NODE_OPTIONS
V="$(cd ../../../../.. && pwd)"
PRE="--require $V/PART K — Phase 14.2 Kata and Kiho References/qa/navigation-budget.cjs"
NODE="/c/Program Files/nodejs/node.exe"
T=/c/Users/jcrow/AppData/Local/Temp/l5r-p16-vk
mkdir -p logs
run() { # $1 label, $2 sheet, $3 screen|plain
  out="logs/$1.log"
  if [ "$3" = screen ]; then
    "$NODE" --require "$V/PART K — Phase 14.2 Kata and Kiho References/qa/navigation-budget.cjs" \
      --require "$V/Part F — Cross-Platform Delivery/PART F — Phase 0.6.2 Splash Screen/qa/splash-fast.cjs" \
      --require "$V/QA — Cycle 7a Device Follow-up 2026-10-27/qa/cpu-throttle.cjs" clans-families-timed.js "$2" > "$out" 2>&1
  else
    "$NODE" clans-families-timed.js "$2" > "$out" 2>&1
  fi
  echo "$1 exit=$? $(grep -h ' times ' "$out" | sed 's/^ *//') $(tail -1 "$out")"
}
date -u
for i in 1 2 3 4 5 6; do run screen-live-$i $T/b191-33ac9cd3.html screen; run screen-cand-$i $T/cand-3d01ae23.html screen; done
for i in 1 2 3; do run plain-live-$i $T/b191-33ac9cd3.html plain; run plain-cand-$i $T/cand-3d01ae23.html plain; done
date -u
