"""Phase 17 (Part H), the Combat tab, release 17b: pinned negative variants for each of the four units. For each unit, its
baseline (the frozen candidate with that unit and every later one removed by the removal chain, checked against the hash
Phase 17's chain.py recorded for the stage before it, qa/build/stages.json) and the unit's own switch turned off on the
frozen candidate, each run through the unit's own harness. --dry-run verifies the unique edits and the baselines without
launching browsers. --discover records the one discovery; qualification asserts exact pins. Phase 16's procedure and
both required preloads. Every pin is the exact list of FAIL lines with a complete count, written from the one
discovery (VARIANT-PINS.md), before the chain."""
from pathlib import Path
import datetime, hashlib, importlib.util, json, os, re, shutil, subprocess, sys, tempfile
sys.stdout.reconfigure(encoding='utf-8')
Q = Path(__file__).resolve().parent
V = next(d for d in Q.parents if (d / 'BUILD-LEDGER.md').is_file() and (d / 'CLAUDE.md').is_file())
P = V / 'Part F — Cross-Platform Delivery/PART F — Phase 0 Source Reorganization for Maintainability'
SPLASH_FAST = V / 'Part F — Cross-Platform Delivery/PART F — Phase 0.6.2 Splash Screen/qa/splash-fast.cjs'
NAVIGATION_BUDGET = V / 'PART K — Phase 14.2 Kata and Kiho References/qa/navigation-budget.cjs'
NODE = os.environ.get('L5R_NODE', r'C:\Program Files\nodejs\node.exe')
HARNESS = {
    '17.11': Q.parent.parent / '17.11 — The Wounds Window/qa/wounds-window-harness.cjs',
    '17.12': Q.parent.parent / '17.12 — The Wound Log/qa/wound-log-harness.cjs',
    '17.13': Q.parent.parent / '17.13 — Rest/qa/rest-harness.cjs',
    '17.14': Q.parent.parent / '17.14 — The Fight Kept/qa/fight-kept-harness.cjs',
}
BASELINE = {
    '17.11': ('PART H — Phase 17 Combat Tab Actions and Wounds/17.10 — Ranged in the List', '6f47ff282c62382950c89243fff644cfb442d25361542b28d997e1746ce9ce3c', 18143514),
    '17.12': ('PART H — Phase 17 Combat Tab Actions and Wounds/17.11 — The Wounds Window', '4e84ce1ffbdfc492df9a3a1247cccfbbf3a14754dab601739b2f7d130b4a911e', 18168233),
    '17.13': ('PART H — Phase 17 Combat Tab Actions and Wounds/17.12 — The Wound Log', '8337b54cc9552a83456f116bd0ac4db96e5344c583158651b8d5f4e59850b244', 18181012),
    '17.14': ('PART H — Phase 17 Combat Tab Actions and Wounds/17.13 — Rest', '410dd0421f1f4d1a91ede1671df2693c924dec0a9048c0d9b883dd433dce33e8', 18200011),
}
DISCOVER = '--discover' in sys.argv
ONLY = next((x.split('=', 1)[1].split(',') for x in sys.argv if x.startswith('--only=')), None)
assert ONLY is None or DISCOVER, '--only is for discovery; the qualification run asserts every pin'
wanted = lambda unit, label: ONLY is None or unit in ONLY or (unit + ':' + label) in ONLY
PINNED = json.loads((Q / 'variants.json').read_bytes().decode('utf-8'))
original = (P / 'l5r-character-sheet.html').read_bytes().decode('utf-8')

cases = [
    ['17.11', 'disabled', 'const WOUNDS_WINDOW_ENABLED = true;', 'const WOUNDS_WINDOW_ENABLED = false;'],
    ['17.12', 'disabled', 'const WOUND_LOG_ENABLED = true;', 'const WOUND_LOG_ENABLED = false;'],
    ['17.13', 'disabled', 'const REST_ENABLED = true;', 'const REST_ENABLED = false;'],
    ['17.14', 'disabled', 'const FIGHT_KEPT_ENABLED = true;', 'const FIGHT_KEPT_ENABLED = false;'],
]

report = {'checked_utc': datetime.datetime.now(datetime.timezone.utc).isoformat(), 'cases': []}
# The folder carries the build's prefix and the chain's number, and is never reused: earlier chains' folders are kept.
chain = (Q / 'qualified-chain.txt').read_text().strip() if (Q / 'qualified-chain.txt').exists() else ''
out = Q / (('variants-discover-' if DISCOVER else 'negative-') + hashlib.sha256(original.encode('utf-8')).hexdigest()[:8]
           + ('-chain' + chain if chain else '') + ('-2' if ONLY else ''))


def matches(pin, text, code, failed, got):
    # Phase 17's harness core (qa/build/harness-core-17b.cjs), like Phase 16's, prints a harness that stops as one uncounted
    # FAIL HARNESS-ERROR line; the checks it never reached are counted through FAIL EXPECTED-IDS. So the count is
    # complete when the FAIL lines, less that one uncounted line, equal passed-to-total, and a stop is accepted only
    # together with EXPECTED-IDS. Every FAIL line is still pinned exactly.
    stopped = 'HARNESS-ERROR' in failed
    counted = len(failed) - (1 if stopped else 0)
    return (code == 1 and failed == sorted(pin) and len(got) == 2 and got[1] - got[0] == counted
            and failed.count('HARNESS-ERROR') <= 1 and (not stopped or 'EXPECTED-IDS' in failed))


def run(unit, label, body):
    key = unit + ':' + label
    with tempfile.TemporaryDirectory(prefix='l5r-p17-negative-') as folder:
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
        with tempfile.TemporaryDirectory(prefix='l5r-p17-baseline-') as folder:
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
out.mkdir(exist_ok=not chain)
for unit in HARNESS:
    if wanted(unit, 'baseline'): run(unit, 'baseline', base[unit])
for unit, label, old, new in cases:
    if wanted(unit, label): run(unit, label, original.replace(old, new))
report['passed'] = not DISCOVER
(out / 'summary.json').write_bytes((json.dumps(report, indent=2) + '\n').encode())
print('All ' + str(len(cases) + len(HARNESS)) + ' negative variants matched their pinned failures.' if not DISCOVER else 'Discovery done.')
