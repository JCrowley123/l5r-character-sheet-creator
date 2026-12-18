"""Phase 18 (Part H), starting equipment, release 18b (with revision 1): pinned negative variants for each of the six units. For each unit, its
baseline (the frozen candidate with that unit and every later one removed by the removal chain, checked against the hash
Phase 18's chain.py recorded for the stage before it, qa/build/stages.json) and the unit's own switch turned off on the
frozen candidate, each run through the unit's own harness. --dry-run verifies the unique edits and the baselines without
launching browsers. --discover records the one discovery; qualification asserts exact pins. Release 18a's procedure and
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
    '18.11': Q.parent.parent / '18.11 — The Add Weapon Window/qa/add-weapon-window-harness.cjs',
    '18.12': Q.parent.parent / '18.12 — A Weapon of Your Own/qa/own-weapon-harness.cjs',
    '18.13': Q.parent.parent / "18.13 — Each Weapon's Facts on Its Row/qa/weapon-facts-harness.cjs",
    '18.14': Q.parent.parent / '18.14 — Edit on Each Weapon/qa/edit-weapon-harness.cjs',
    '18.15': Q.parent.parent / '18.15 — One Weapons List/qa/one-weapon-list-harness.cjs',
    '18.16': Q.parent.parent / '18.16 — Buttons Beside the Name on Wider Screens/qa/buttons-beside-harness.cjs',
}
BASELINE = {
    '18.11': ('PART H — Phase 18 Starting Equipment/18.7 — Ruined City Survivor Follows the Outfit', '451c53e4f37b445cbb22ed4a513d8f279c26d0d23581435feb0b8931b0aa06ee', 18282670),
    '18.12': ('PART H — Phase 18 Starting Equipment/18.11 — The Add Weapon Window', 'e7c2be39be14c9a007e23e02840dca820801c301322e7052ec9d0131b69adc66', 18290174),
    '18.13': ('PART H — Phase 18 Starting Equipment/18.12 — A Weapon of Your Own', '5186b15e9de4196f688554b7df3afbab0ba408e8b5c9eed8af7675aa282bbf80', 18297898),
    '18.14': ("PART H — Phase 18 Starting Equipment/18.13 — Each Weapon's Facts on Its Row", '45ca7ead6370cd28f4ba1421b269427743d932b1de849f75529ab49a76d2af0a', 18306063),
    '18.15': ('PART H — Phase 18 Starting Equipment/18.14 — Edit on Each Weapon', '8777f0e4958ebbea76c65cd11ed694e4e0d9d86228c461cf3fba4f3abb6d18f9', 18317702),
    '18.16': ('PART H — Phase 18 Starting Equipment/18.15 — One Weapons List', '44310b7cb978e4e95ee50bccb60bf118fc55af04e7ad5287f19d70f98972ff5d', 18322739),
}
DISCOVER = '--discover' in sys.argv
ONLY = next((x.split('=', 1)[1].split(',') for x in sys.argv if x.startswith('--only=')), None)
assert ONLY is None or DISCOVER, '--only is for discovery; the qualification run asserts every pin'
wanted = lambda unit, label: ONLY is None or unit in ONLY or (unit + ':' + label) in ONLY
PINNED = json.loads((Q / 'variants.json').read_bytes().decode('utf-8'))
original = (P / 'l5r-character-sheet.html').read_bytes().decode('utf-8')

cases = [
    ['18.11', 'disabled', 'const ADD_WEAPON_WINDOW_ENABLED = true;', 'const ADD_WEAPON_WINDOW_ENABLED = false;'],
    ['18.12', 'disabled', 'const OWN_WEAPON_ENABLED = true;', 'const OWN_WEAPON_ENABLED = false;'],
    ['18.13', 'disabled', 'const WEAPON_FACTS_ENABLED = true;', 'const WEAPON_FACTS_ENABLED = false;'],
    ['18.14', 'disabled', 'const EDIT_WEAPON_ENABLED = true;', 'const EDIT_WEAPON_ENABLED = false;'],
    ['18.15', 'disabled', 'const ONE_WEAPON_LIST_ENABLED = true;', 'const ONE_WEAPON_LIST_ENABLED = false;'],
    ['18.16', 'disabled', 'const BUTTONS_BESIDE_ENABLED = true;', 'const BUTTONS_BESIDE_ENABLED = false;'],
]

report = {'checked_utc': datetime.datetime.now(datetime.timezone.utc).isoformat(), 'cases': []}
# The folder carries the build's prefix and the chain's number, and is never reused: earlier chains' folders are kept.
chain = (Q / 'qualified-chain.txt').read_text().strip() if (Q / 'qualified-chain.txt').exists() else ''
out = Q / (('variants-discover-' if DISCOVER else 'negative-') + hashlib.sha256(original.encode('utf-8')).hexdigest()[:8]
           + ('-chain' + chain if chain else '') + ('-2' if ONLY else ''))


def matches(pin, text, code, failed, got):
    # Phase 18's harness core (qa/build/harness-core.cjs and lib.cjs), like Phases 16's and 17's, prints a harness that stops as one uncounted
    # FAIL HARNESS-ERROR line; the checks it never reached are counted through FAIL EXPECTED-IDS. So the count is
    # complete when the FAIL lines, less that one uncounted line, equal passed-to-total, and a stop is accepted only
    # together with EXPECTED-IDS. Every FAIL line is still pinned exactly.
    stopped = 'HARNESS-ERROR' in failed
    counted = len(failed) - (1 if stopped else 0)
    return (code == 1 and failed == sorted(pin) and len(got) == 2 and got[1] - got[0] == counted
            and failed.count('HARNESS-ERROR') <= 1 and (not stopped or 'EXPECTED-IDS' in failed))


def run(unit, label, body):
    key = unit + ':' + label
    with tempfile.TemporaryDirectory(prefix='l5r-p18b-negative-') as folder:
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
        with tempfile.TemporaryDirectory(prefix='l5r-p18b-baseline-') as folder:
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
