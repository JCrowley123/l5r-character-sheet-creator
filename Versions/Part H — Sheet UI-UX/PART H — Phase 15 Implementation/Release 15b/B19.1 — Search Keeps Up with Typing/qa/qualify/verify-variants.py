"""Release 15b B19.1 pinned negative variants: the baseline (the stage before B19.1, group 5 as live, rebuilt by the
removal chain from the frozen candidate and checked against its pinned hash) and B19.1's kill switch turned off on the
frozen candidate, each run through B19.1's own harness. --dry-run verifies the unique edit and the baseline without
launching browsers. --discover records the one discovery; qualification asserts exact pins. Group 5's procedure and both
required preloads, with this unit's constants. Every pin is the exact list of FAIL lines with a complete count. The pins
were written from the build's own evidence before any discovery: qa/without-unit.log (13/16) and the switch-off case
of qa/breakages.log (13/16)."""
from pathlib import Path
import datetime, hashlib, importlib.util, json, os, re, shutil, subprocess, sys, tempfile
sys.stdout.reconfigure(encoding='utf-8')
Q = Path(__file__).resolve().parent
V = next(d for d in Q.parents if (d / 'BUILD-LEDGER.md').is_file() and (d / 'CLAUDE.md').is_file())
P = V / 'Part F — Cross-Platform Delivery/PART F — Phase 0 Source Reorganization for Maintainability'
SPLASH_FAST = V / 'Part F — Cross-Platform Delivery/PART F — Phase 0.6.2 Splash Screen/qa/splash-fast.cjs'
NAVIGATION_BUDGET = V / 'PART K — Phase 14.2 Kata and Kiho References/qa/navigation-budget.cjs'
NODE = os.environ.get('L5R_NODE', r'C:\Program Files\nodejs\node.exe')
HARNESS = {'B19.1': Q.parent / 'keeps-pace-harness.js'}
# The baseline: the frozen candidate with B19.1 removed by the removal chain, which is group 5 as live.
BASELINE = {'B19.1': ('PART H — Phase 15 Implementation/Release 15b/B13.1 — The Mon Leaves the Tab Bar',
                      '616f88cbb8e499f62d67b57ccb2a238993a52d7c64026e13a88a61516fc547fb', 17910439)}
DISCOVER = '--discover' in sys.argv
ONLY = next((x.split('=', 1)[1].split(',') for x in sys.argv if x.startswith('--only=')), None)
assert ONLY is None or DISCOVER, '--only is for discovery; the qualification run asserts every pin'
wanted = lambda unit, label: ONLY is None or unit in ONLY or (unit + ':' + label) in ONLY
PINNED = json.loads((Q / 'variants.json').read_bytes().decode('utf-8'))
original = (P / 'l5r-character-sheet.html').read_bytes().decode('utf-8')

cases = [
    ['B19.1', 'disabled', 'const SEARCH_KEEPS_PACE_ENABLED = true;', 'const SEARCH_KEEPS_PACE_ENABLED = false;'],
]

report = {'checked_utc': datetime.datetime.now(datetime.timezone.utc).isoformat(), 'cases': []}
out = Q / (('variants-discover-' if DISCOVER else 'negative-') + hashlib.sha256(original.encode('utf-8')).hexdigest()[:8] + ('-2' if ONLY else ''))


def matches(pin, text, code, failed, got):
    return code == 1 and failed == sorted(pin) and len(got) == 2 and got[1] - got[0] == len(failed)


def run(unit, label, body):
    key = unit + ':' + label
    with tempfile.TemporaryDirectory(prefix='l5r-15b-b191-negative-') as folder:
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
        with tempfile.TemporaryDirectory(prefix='l5r-15b-b191-baseline-') as folder:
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
