"""Release 15b group 5 pinned negative variants (B12 to B12.6, B13, B13.1): one baseline per unit (the stage before it,
rebuilt by the removal chain from the frozen candidate and checked against its pinned hash in qa/build/stages.json) and each
unit's kill switch turned off on the frozen candidate. --dry-run verifies unique edits and the nine baselines without
launching browsers. --discover records the one discovery; qualification asserts exact pins. Group 4's procedure and both
required preloads, with this group's constants. Every pin is the exact list of FAIL lines with a complete count."""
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
HARNESS = {'B12': R / 'B12 — The Rings Row Fits the Page/qa/rings-fit-harness.js',
           'B12.1': R / 'B12.1 — No Buttons on Paper/qa/no-buttons-harness.js',
           'B12.2': R / 'B12.2 — No Roll Column on Paper/qa/no-roll-column-harness.js',
           'B12.3': R / 'B12.3 — Screen Instructions Stay on Screen/qa/screen-hints-harness.js',
           'B12.4': R / 'B12.4 — Advantages Beside Disadvantages/qa/advantages-top-harness.js',
           'B12.5': R / 'B12.5 — Sections Run On/qa/sections-run-on-harness.js',
           'B12.6': R / 'B12.6 — No Empty Panels on Paper/qa/no-empty-panels-harness.js',
           'B13': R / 'B13 — The Footer Goes/qa/no-footer-harness.js',
           'B13.1': R / 'B13.1 — The Mon Leaves the Tab Bar/qa/no-tab-bar-mon-harness.js'}
# Each unit's baseline: the frozen candidate with that unit and every later one removed by the removal chain.
BASELINE = {'B12': ('PART H — Phase 15 Implementation/Release 15b/B08.1 — Clans or Families',
                    '099e504170b56f6c1d93fd021069e7188d846213a9fe8fb121cee127ce1424fb', 17887824),   # stage 0
            'B12.1': ('PART H — Phase 15 Implementation/Release 15b/B12 — The Rings Row Fits the Page',
                    '28bb5f8988a02b03c4a32e13bb021dbc8271f83ad7e304c5706d7b442cd789c9', 17890345),   # stage 1
            'B12.2': ('PART H — Phase 15 Implementation/Release 15b/B12.1 — No Buttons on Paper',
                    '9a5d8f35605df3c202a5ce729643b54b6a8c553c8c1dfb6e0cf66472af78b630', 17893230),   # stage 2
            'B12.3': ('PART H — Phase 15 Implementation/Release 15b/B12.2 — No Roll Column on Paper',
                    '19d281d9e17ca3f5a635f0306a643865237ab65d7d8346a5726e74b21e5a3e38', 17895309),   # stage 3
            'B12.4': ('PART H — Phase 15 Implementation/Release 15b/B12.3 — Screen Instructions Stay on Screen',
                    'e5ca042a782b5c705013b76d9343a3ed12ca38e3109fa0cd1826cae3afd1c323', 17899630),   # stage 4
            'B12.5': ('PART H — Phase 15 Implementation/Release 15b/B12.4 — Advantages Beside Disadvantages',
                    '166c8a78e30530595d8bc183b1da549b66bd5b69c87e0166f938661eebbb4dae', 17901441),   # stage 5
            'B12.6': ('PART H — Phase 15 Implementation/Release 15b/B12.5 — Sections Run On',
                    '3d822d82fe75caa6cec03507bc38f3b56900fff23f75927499a27bb336a37f9d', 17904475),   # stage 6
            'B13': ('PART H — Phase 15 Implementation/Release 15b/B12.6 — No Empty Panels on Paper',
                    '77f6f686bfe01e5eca3972b997516754b0a683c2ae1bf177bf36710a69b102c9', 17906680),   # stage 7
            'B13.1': ('PART H — Phase 15 Implementation/Release 15b/B13 — The Footer Goes',
                    'd62605f8de342ec9abd70790e17e363f01127bc8d353cbe42eab5a1a4378538e', 17908534)}   # stage 8
DISCOVER = '--discover' in sys.argv
ONLY = next((x.split('=', 1)[1].split(',') for x in sys.argv if x.startswith('--only=')), None)
assert ONLY is None or DISCOVER, '--only is for discovery; the qualification run asserts every pin'
wanted = lambda unit, label: ONLY is None or unit in ONLY or (unit + ':' + label) in ONLY
PINNED = json.loads((Q / 'variants.json').read_bytes().decode('utf-8'))
original = (P / 'l5r-character-sheet.html').read_bytes().decode('utf-8')

cases = [
    ['B12', 'disabled', 'const PRINT_RINGS_FIT_ENABLED = true;', 'const PRINT_RINGS_FIT_ENABLED = false;'],
    ['B12.1', 'disabled', 'const PRINT_WITHOUT_CONTROLS_ENABLED = true;', 'const PRINT_WITHOUT_CONTROLS_ENABLED = false;'],
    ['B12.2', 'disabled', 'const PRINT_WITHOUT_ROLL_COLUMN_ENABLED = true;', 'const PRINT_WITHOUT_ROLL_COLUMN_ENABLED = false;'],
    ['B12.3', 'disabled', 'const PRINT_WITHOUT_SCREEN_HINTS_ENABLED = true;', 'const PRINT_WITHOUT_SCREEN_HINTS_ENABLED = false;'],
    ['B12.4', 'disabled', 'const PRINT_ADVANTAGES_AT_TOP_ENABLED = true;', 'const PRINT_ADVANTAGES_AT_TOP_ENABLED = false;'],
    ['B12.5', 'disabled', 'const PRINT_SECTIONS_RUN_ON_ENABLED = true;', 'const PRINT_SECTIONS_RUN_ON_ENABLED = false;'],
    ['B12.6', 'disabled', 'const PRINT_WITHOUT_EMPTY_PANELS_ENABLED = true;', 'const PRINT_WITHOUT_EMPTY_PANELS_ENABLED = false;'],
    ['B13', 'disabled', 'const FOOTER_REMOVED_ENABLED = true;', 'const FOOTER_REMOVED_ENABLED = false;'],
    ['B13.1', 'disabled', 'const TAB_BAR_MON_REMOVED_ENABLED = true;', 'const TAB_BAR_MON_REMOVED_ENABLED = false;'],
]

report = {'checked_utc': datetime.datetime.now(datetime.timezone.utc).isoformat(), 'cases': []}
out = Q / (('variants-discover-' if DISCOVER else 'negative-') + hashlib.sha256(original.encode('utf-8')).hexdigest()[:8] + ('-2' if ONLY else ''))


def matches(pin, text, code, failed, got):
    return code == 1 and failed == sorted(pin) and len(got) == 2 and got[1] - got[0] == len(failed)


def run(unit, label, body):
    key = unit + ':' + label
    with tempfile.TemporaryDirectory(prefix='l5r-15b-g5-negative-') as folder:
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
        with tempfile.TemporaryDirectory(prefix='l5r-15b-g5-baseline-') as folder:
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
