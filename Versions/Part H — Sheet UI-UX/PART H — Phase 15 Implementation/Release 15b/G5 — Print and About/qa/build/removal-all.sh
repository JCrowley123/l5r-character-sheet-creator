#!/bin/sh
# Release 15b group 5: every unit's removal proof (qa/test-removal.py), one after another; each log into its unit's qa/.
export PYTHONUTF8=1
R="$(cd "$(dirname "$0")/../../.." && pwd)"
for U in "B12 — The Rings Row Fits the Page" "B12.1 — No Buttons on Paper" "B12.2 — No Roll Column on Paper" \
  "B12.3 — Screen Instructions Stay on Screen" "B12.4 — Advantages Beside Disadvantages" "B12.5 — Sections Run On" \
  "B12.6 — No Empty Panels on Paper" "B13 — The Footer Goes" "B13.1 — The Mon Leaves the Tab Bar"; do
  ( cd "$R/$U/qa" && python -X utf8 -B test-removal.py > removal.log 2>&1 ); echo "$U: $(tail -1 "$R/$U/qa/removal.log")"
done
