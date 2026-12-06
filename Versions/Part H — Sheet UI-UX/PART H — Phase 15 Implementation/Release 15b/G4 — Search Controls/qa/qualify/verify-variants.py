"""Release 15b group 4 pinned negative variants (B19 revision 1, B07, B08, B08.1): one baseline per unit (the stage before
it, rebuilt by the removal chain from the frozen candidate and checked against its pinned hash) and ten mutations of the
frozen candidate. --dry-run verifies unique edits and the four baselines without launching browsers. --discover records
the one discovery; qualification asserts exact pins. G6's procedure (Release 15a) and both required preloads, with this
group's constants and baselines built by removal, because B19 revision 1's stages exist only that way. Every unit's
harness keeps its steps tolerant of the unit's absence, so every pin is the exact list of FAIL lines with a complete count."""
from pathlib import Path
import datetime, hashlib, importlib.util, json, os, re, shutil, subprocess, sys, tempfile
sys.stdout.reconfigure(encoding='utf-8')
Q = Path(__file__).resolve().parent
V = next(d for d in Q.parents if (d / 'BUILD-LEDGER.md').is_file() and (d / 'CLAUDE.md').is_file())
P = V / 'Part F — Cross-Platform Delivery/PART F — Phase 0 Source Reorganization for Maintainability'
R = Q.parent.parent.parent
SPLASH_FAST = V / 'Part F — Cross-Platform Delivery/PART F — Phase 0.6.2 Splash Screen/qa/splash-fast.cjs'
NAVIGATION_BUDGET = V / 'PART K — Phase 14.2 Kata and Kiho References/qa/navigation-budget.cjs'
NODE = os.environ.get('L5R_NODE', r'C:\Program Files\nodejs\node.exe')
REL = 'PART H — Phase 15 Implementation/Release 15b/'
HARNESS = {'B19': R / "B19 — Search's Bar at the Top/qa/search-bar-harness.js",
           'B07': R / "B07 — Filters in Search's Bar/qa/filters-bar-harness.js",
           'B08': R / 'B08 — More Filters/qa/more-filters-harness.js',
           'B08.1': R / 'B08.1 — Clans or Families/qa/clans-families-harness.js'}
# Each unit's baseline: the frozen candidate with that unit and every later one removed by the removal chain.
BASELINE = {'B19': (REL + "B06.1 — The Clan Picker in Line and the Badges' Ring i",
                    '598a70f005d824325bcaa6c8d276117bd3397a2c1a06f500e0aa94104fc3a727', 17849809),   # group 3 as live
            'B07': (REL + "B19 — Search's Bar at the Top",
                    'be13efbfcb1f546418bd0a233c9d75a1bb67aa937828c96c7e3e106ff1cada11', 17863592),   # B19 revision 1 alone
            'B08': (REL + "B07 — Filters in Search's Bar",
                    'd0a20b9cead19c6fbea18d52a2b47fe2ac5d6dbdf851a345e377137a0e4fac05', 17871227),   # B07 on it
            'B08.1': (REL + 'B08 — More Filters',
                      'c153768b0ae2906ec972adbb1ff658bd2c8cc6e05b56d758f23053fbb4dd2f00', 17879961)}  # B08 on it
DISCOVER = '--discover' in sys.argv
ONLY = next((x.split('=', 1)[1].split(',') for x in sys.argv if x.startswith('--only=')), None)
assert ONLY is None or DISCOVER, '--only is for discovery; the qualification run asserts every pin'
wanted = lambda unit, label: ONLY is None or unit in ONLY or (unit + ':' + label) in ONLY
PINNED = json.loads((Q / 'variants.json').read_bytes().decode('utf-8'))
original = (P / 'l5r-character-sheet.html').read_bytes().decode('utf-8')

# B19 revision 1's three parts, as its own qa/rev1-breakages.py takes them out.
CAPTURE_START, CAPTURE_END = "        bar.addEventListener('input', function(e){\n", "        }, true);\n"
assert original.count(CAPTURE_START) == 1
_a = original.index(CAPTURE_START)
_z = original.index(CAPTURE_END, _a) + len(CAPTURE_END)
CAPTURE = original[_a:_z]
assert 'b.click();' in CAPTURE and len(CAPTURE) < 600
cases = [
    ['B19', 'disabled', 'const SEARCH_BAR_ENABLED = true;', 'const SEARCH_BAR_ENABLED = false;'],
    ['B19', 'no-capture', CAPTURE, ''],
    ['B19', 'no-top', "          if(st.detailId) Promise.resolve(SEARCHPAGE14.open({category: st.category, text: input.value})).then(top);\n"
                      "          top();\n",
                      "          if(st.detailId) SEARCHPAGE14.open({category: st.category, text: input.value});\n"],
    ['B19', 'clears', "          b.click();\n          if(input.value !== v)",
                      "          b.click();\n"
                      "          if(typeof FACETPAGE141 === 'object' && FACETPAGE141 && typeof FACETPAGE141.clear === 'function') FACETPAGE141.clear();\n"
                      "          if(input.value !== v)"],
    ['B07', 'disabled', 'const SEARCH_BAR_FILTERS_ENABLED = true;', 'const SEARCH_BAR_FILTERS_ENABLED = false;'],
    ['B07', 'no-focus-back', "if(e.key === 'Escape'){ e.stopPropagation(); api.close(); if(button) button.focus({ preventScroll: true }); }",
                             "if(e.key === 'Escape'){ e.stopPropagation(); api.close(); }"],
    ['B08', 'disabled', 'const MORE_FILTERS_ENABLED = true;', 'const MORE_FILTERS_ENABLED = false;'],
    ['B08', 'no-count', "text.textContent = n ? 'More filters · ' + n : 'More filters';", "text.textContent = 'More filters';"],
    ['B08.1', 'disabled', 'const CLANS_OR_FAMILIES_ENABLED = true;', 'const CLANS_OR_FAMILIES_ENABLED = false;'],
    ['B08.1', 'static-counts', 'n = api.counts(st.text, filters);', "n = api.counts('', {});"],
]

report = {'checked_utc': datetime.datetime.now(datetime.timezone.utc).isoformat(), 'cases': []}
out = Q / (('variants-discover-' if DISCOVER else 'negative-') + hashlib.sha256(original.encode('utf-8')).hexdigest()[:8] + ('-2' if ONLY else ''))


def matches(pin, text, code, failed, got):
    return code == 1 and failed == sorted(pin) and len(got) == 2 and got[1] - got[0] == len(failed)


def run(unit, label, body):
    key = unit + ':' + label
    with tempfile.TemporaryDirectory(prefix='l5r-15b-g4-negative-') as folder:
        page = Path(folder) / 'index.html'
        page.write_bytes(body.encode('utf-8'))
        harness = HARNESS[unit]
        r = subprocess.run([NODE, '--require', str(NAVIGATION_BUDGET), '--require', str(SPLASH_FAST), str(harness), str(page)], cwd=str(harness.parent),
                           capture_output=True, text=True, encoding='utf-8', timeout=1800)
    text = r.stdout + r.stderr
    (out / (unit + '-' + label + '.log')).write_bytes(text.encode('utf-8'))
    failed = sorted(re.findall(r'^FAIL (\S+)', text, re.M))
    counts = re.findall(r'(\d+)/(\d+) checks passed', text)
    got = list(map(int, counts[-1])) if counts else []
    case = {'id': key, 'expected_failures': PINNED.get(key), 'actual_failures': failed, 'counts': got, 'exit': r.returncode}
    report['cases'].append(case)
    (out / 'summary.json').write_bytes((json.dumps(report, indent=2) + '\n').encode())
    pin = PINNED.get(key)
    if DISCOVER:
        ok = pin is not None and matches(pin, text, r.returncode, failed, got)
        exp = sorted(pin or [])
        print(key + (' MATCH ' if ok else ' DIFF ') + json.dumps({'extra': sorted(set(failed) - set(exp)), 'missing': sorted(set(exp) - set(failed))}) + ' ' + str(got), flush=True)
        return
    assert matches(pin, text, r.returncode, failed, got), case
    print(key + ': failed exactly its ' + str(len(failed)) + ' pinned checks', flush=True)


def baselines():
    spec = importlib.util.spec_from_file_location('removal_chain', V / 'QA — Removal Chain Registry/removal_chain.py')
    chain = importlib.util.module_from_spec(spec); sys.modules['removal_chain'] = chain; spec.loader.exec_module(chain)
    pages = {}
    for unit, (after, sha, size) in BASELINE.items():
        with tempfile.TemporaryDirectory(prefix='l5r-15b-g4-baseline-') as folder:
            tree = Path(folder) / 'phase0'
            shutil.copytree(P, tree, ignore=shutil.ignore_patterns('__pycache__', 'dist'))
            removed = chain.strip_later(tree, after=after)
            b = subprocess.run([sys.executable, str(tree / 'build/recombine.py'), '--verify'], capture_output=True, text=True, encoding='utf-8')
            data = (tree / 'l5r-character-sheet.html').read_bytes()
        assert b.returncode == 0 and 'BYTE-IDENTICAL' in b.stdout, (unit, b.stdout[-300:])
        assert hashlib.sha256(data).hexdigest() == sha and len(data) == size, (unit, removed, hashlib.sha256(data).hexdigest(), len(data))
        print(unit + ' baseline: ' + str(len(removed)) + ' removed, ' + sha[:8] + ' exactly', flush=True)
        pages[unit] = data.decode('utf-8')
    return pages


for unit, label, old, new in cases:
    assert original.count(old) == 1, (unit, label, 'mutation is not unique', original.count(old))
keys = [u + ':' + l for u, l, _, _ in cases]
assert len(set(keys)) == len(keys) and len({(c[2], c[3]) for c in cases}) == len(cases), 'cases not unique'
assert set(PINNED) == {u + ':baseline' for u in HARNESS} | set(keys), 'every case needs a pin'
print(f'{len(cases)} mutations unique.', flush=True)
base = baselines()
if '--dry-run' in sys.argv:
    sys.exit(0)
out.mkdir(exist_ok=True)
for unit in HARNESS:
    if wanted(unit, 'baseline'): run(unit, 'baseline', base[unit])
for unit, label, old, new in cases:
    if wanted(unit, label): run(unit, label, original.replace(old, new))
report['passed'] = not DISCOVER
(out / 'summary.json').write_bytes((json.dumps(report, indent=2) + '\n').encode())
print('All ' + str(len(cases) + len(HARNESS)) + ' negative variants matched their pinned failures.' if not DISCOVER else 'Discovery done.')
