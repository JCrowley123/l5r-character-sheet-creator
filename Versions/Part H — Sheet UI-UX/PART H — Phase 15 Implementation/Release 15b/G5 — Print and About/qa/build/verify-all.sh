#!/bin/sh
# Release 15b group 5: checks each unit's preview against its branch (files only), then the whole group's preview in full.
export NODE_PATH=C:/Users/jcrow/l5r-qa-tools/node_modules PLAYWRIGHT_BROWSERS_PATH=C:/Users/jcrow/l5r-qa-tools/ms-playwright PYTHONUTF8=1
unset NODE_OPTIONS
H="$(cd "$(dirname "$0")" && pwd)"; L="$H/../preview-checks"; mkdir -p "$L"
for b in b12 b12-1 b12-2 b12-3 b12-4 b12-5 b12-6 b13; do
  python -X utf8 -B "$H/verify-preview.py" --url=https://claude-release-15b-$b.l5r-character-sheet-creator.pages.dev/ --ref=claude/release-15b-$b --files-only > "$L/$b.log" 2>&1
  echo "$b: exit $? $(tail -1 "$L/$b.log")"
done
python -X utf8 -B "$H/verify-preview.py" --url=https://claude-release-15b-b13-1.l5r-character-sheet-creator.pages.dev/ --ref=claude/release-15b-b13-1 > "$L/b13-1.log" 2>&1
echo "b13-1 (full): exit $? $(tail -1 "$L/b13-1.log")"
