#!/bin/sh
# Release 15b group 5: the light set, then the nine own harnesses, on one copy of the group build.
#   sh run-light.sh <scratch folder holding sheet.html and regex.txt>
export NODE_PATH=C:/Users/jcrow/l5r-qa-tools/node_modules PLAYWRIGHT_BROWSERS_PATH=C:/Users/jcrow/l5r-qa-tools/ms-playwright PYTHONUTF8=1
unset NODE_OPTIONS
S="$1"; H="$(cd "$(dirname "$0")" && pwd)"; Q="$(cd "$H/.." && pwd)"
W=$(cygpath -m "$S")
MSYS_NO_PATHCONV=1 node "$(cygpath -m "$H/light-run.cjs")" "$W/sheet.html" "$(cat "$S/regex.txt")" "$W/light-logs" > "$Q/light-g5.out" 2>&1
sh "$H/run-own.sh" "$W/sheet.html" own-g5.log > "$Q/own-g5.out" 2>&1
