"""Release 15b B19.1: deliberate breakages. Each one changes a single piece of the unit in a copy of the built sheet, and
the named checks must then fail (other checks may fail too; every one is listed). The switch-off build must fail exactly
the checks the build without the unit fails, and pass every check of what Search shows.
    python -X utf8 breakages.py <built sheet.html> [log folder]
Needs PLAYWRIGHT_BROWSERS_PATH and NODE_PATH set (the QA tools); runs one browser at a time."""
from pathlib import Path
import json, os, re, subprocess, sys, tempfile

Q = Path(__file__).resolve().parent
SHEET = Path(sys.argv[1]).resolve()
LOGS = Path(sys.argv[2]).resolve() if len(sys.argv) > 2 else None
OWN = 'keeps-pace-harness.js'
TOPBAR = 'Characters Screen Top Bar/qa/topbar-harness'
# name: (what is broken, [(text in the build, replacement)], harness, checks that must fail)
BREAKAGES = {
    'no-fallback': ("the filters page leaves the list undrawn and Search's page does not draw it after all",
        [("if(leave151 && !drewList151){ KP151.drewAgain(); baseRender.apply(this, arguments); refresh(); }",
          "if(leave151 && !drewList151){ KP151.drewAgain(); }")], OWN, ['KP-UNKNOWN-FILTER-LIST-STILL-DRAWN']),
    'drawn-twice': ("Search's page draws the list even when the filters page draws it",
        [("if(typeof KP151 === 'object' && KP151 && KP151.takeList()) return;",
          "if(typeof KP151 === 'object' && KP151 && KP151.takeList() && false) return;")], OWN, ['KP-EACH-ROW-DRAWN-ONCE']),
    'no-top': ("the results are not moved to their top when scrolled down",
        [("      api.topsMoved++;\n      panel.scrollTop = 0;\n", "      api.topsMoved++;\n")], OWN, ['KP-TOP-WHEN-SCROLLED']),
    'no-top-check': ("the next frame does not check the results are still at their top",
        [("if(panel.scrollTop !== 0){ panel.scrollTop = 0; known.set(panel, 0); }", "")], OWN, ['KP-TOP-SCROLLED-IN-THE-SAME-MOMENT']),
    'no-deferred-measure': ("the bar's measuring put off to the next frame never runs",
        [("api.deferFit = function(measure){ api.fitsDeferred++; api.atFrame('fit', measure); };",
          "api.deferFit = function(measure){ api.fitsDeferred++; };")], OWN, ['KP-BAR-COLOUR-FOLLOWS']),
    'measure-at-once': ("the bar is measured during every keystroke, as before",
        [("if(drawing && on() && now.every(", "if(false && drawing && on() && now.every(")], OWN, ['KP-NO-LAYOUT-WHILE-TYPING']),
    'walk-every-draw': ("the panel is looked for again during every keystroke, as before",
        [("if(on() && scroller && root && root === walkedFor", "if(false && on() && scroller && root && root === walkedFor")], OWN, ['KP-NO-LAYOUT-WHILE-TYPING']),
    'top-every-key': ("the results are moved to their top during every keystroke, as before",
        [("if(known.get(panel) === 0){", "if(false && known.get(panel) === 0){")], OWN, ['KP-NO-LAYOUT-WHILE-TYPING']),
    'no-resize-reset': ("a draw just after the panel was hidden, resized or shown puts the measuring off too",
        [("measured = drawing ? now : [];", "measured = now;")], TOPBAR, ['TB-NO-SIDEWAYS-SCROLL-320']),
}
WITHOUT_UNIT = ['KP-SEAM', 'KP-EACH-ROW-DRAWN-ONCE', 'KP-NO-LAYOUT-WHILE-TYPING']   # the build without the unit (616f88cb)
SWITCH = [("const SEARCH_KEEPS_PACE_ENABLED = true;", "const SEARCH_KEEPS_PACE_ENABLED = false;")]

env = dict(os.environ)
env.pop('NODE_OPTIONS', None)


def build(text, swaps):
    for old, new in swaps:
        if text.count(old) != 1:
            raise SystemExit('REFUSED: expected exactly one ' + repr(old[:80]) + ', found ' + str(text.count(old)))
        text = text.replace(old, new)
    return text


def run(html, harness):
    if harness == OWN:
        r = subprocess.run(['node', str(Q / OWN), str(html)], cwd=Q, env=env, capture_output=True, text=True, encoding='utf-8')
        out = r.stdout + r.stderr
        return out, set(re.findall(r'^FAIL (\S+)', out, re.M)), re.search(r'(\d+)/(\d+) checks passed', out)
    r = subprocess.run(['node', str(Q / 'light-run.cjs'), str(html), harness], cwd=Q, env=env, capture_output=True, text=True, encoding='utf-8')
    out = r.stdout + r.stderr
    return out, set(re.findall(r'^FAIL (TB-\S+)', out, re.M)), re.search(r'LIGHT \d+/\d+ harnesses, (\d+)/(\d+) checks', out)


base = SHEET.read_text(encoding='utf-8')
rows, ok_all = [], True
with tempfile.TemporaryDirectory(prefix='l5r-kp151-') as folder:
    for name, (what, swaps, harness, must) in list(BREAKAGES.items()) + [('switch-off', ('the switch turned off', SWITCH, OWN, WITHOUT_UNIT))]:
        html = Path(folder) / (name + '.html')
        html.write_text(build(base, swaps), encoding='utf-8', newline='')
        out, red, count = run(html, harness)
        if LOGS:
            LOGS.mkdir(parents=True, exist_ok=True)
            (LOGS / (name + '.log')).write_text(out, encoding='utf-8', newline='\n')
        ran = bool(count)
        if name == 'switch-off':
            ok = ran and red == set(must)
        else:
            ok = ran and set(must) <= red
        ok_all &= ok
        rows.append({'breakage': name, 'what': what, 'harness': harness, 'must_fail': must, 'failed': sorted(red),
                     'count': count.group(0) if count else None, 'ok': ok})
        print(('OK   ' if ok else 'BAD  ') + name.ljust(20) + ' ' + (count.group(0) if count else 'did not finish') + '  failed: ' + ', '.join(sorted(red)), flush=True)
if LOGS:
    (LOGS / 'summary.json').write_text(json.dumps({'sheet': str(SHEET), 'rows': rows}, indent=1) + '\n', encoding='utf-8', newline='\n')
print(str(sum(r['ok'] for r in rows)) + '/' + str(len(rows)) + ' breakages caught as expected')
sys.exit(0 if ok_all else 1)
