#!/bin/sh
# Release 15b group 5: runs the nine units' own harnesses one after another on one sheet, each log into its unit's qa/.
#   sh run-own.sh <sheet.html> <log name, e.g. run-1.log>
# Environment as the project's QA tools need it; the harnesses need no preloads.
export NODE_PATH=C:/Users/jcrow/l5r-qa-tools/node_modules PLAYWRIGHT_BROWSERS_PATH=C:/Users/jcrow/l5r-qa-tools/ms-playwright PYTHONUTF8=1
unset NODE_OPTIONS
SHEET="$1"; LOG="$2"; R="$(cd "$(dirname "$0")/../../.." && pwd)"
for pair in "B12 — The Rings Row Fits the Page|rings-fit-harness.js" "B12.1 — No Buttons on Paper|no-buttons-harness.js" \
  "B12.2 — No Roll Column on Paper|no-roll-column-harness.js" "B12.3 — Screen Instructions Stay on Screen|screen-hints-harness.js" \
  "B12.4 — Advantages Beside Disadvantages|advantages-top-harness.js" "B12.5 — Sections Run On|sections-run-on-harness.js" \
  "B12.6 — No Empty Panels on Paper|no-empty-panels-harness.js" "B13 — The Footer Goes|no-footer-harness.js" \
  "B13.1 — The Mon Leaves the Tab Bar|no-tab-bar-mon-harness.js"; do
  U="${pair%%|*}"; H="${pair##*|}"
  ( cd "$R/$U/qa" && node "$H" "$SHEET" > "$LOG" 2>&1 ); echo "$U: $(tail -1 "$R/$U/qa/$LOG")"
done
