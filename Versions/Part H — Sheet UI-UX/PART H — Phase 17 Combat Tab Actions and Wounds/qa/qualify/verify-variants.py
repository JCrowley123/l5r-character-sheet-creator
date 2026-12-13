"""Phase 17 (Part H), the Combat tab, release 17a: pinned negative variants for each of the ten units. For each unit, its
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
HARNESS = {'17.1': Q.parent.parent / '17.1 — The Actions Card/qa/actions-card-harness.cjs',
           '17.2': Q.parent.parent / '17.2 — Spells in the List/qa/spells-in-list-harness.cjs',
           '17.3': Q.parent.parent / '17.3 — Kata and Kiho in the List/qa/kata-kiho-in-list-harness.cjs',
           '17.4': Q.parent.parent / '17.4 — Move/qa/move-in-list-harness.cjs',
           '17.5': Q.parent.parent / '17.5 — Owned and Equipped/qa/owned-equipped-harness.cjs',
           '17.6': Q.parent.parent / '17.6 — Hand Slots/qa/hand-slots-harness.cjs',
           '17.7': Q.parent.parent / '17.7 — Armour With a Type/qa/armour-type-harness.cjs',
           '17.8': Q.parent.parent / '17.8 — Raises Before the Roll/qa/raises-harness.cjs',
           '17.9': Q.parent.parent / '17.9 — Hit or Miss/qa/hit-or-miss-harness.cjs',
           '17.10': Q.parent.parent / '17.10 — Ranged in the List/qa/ranged-in-list-harness.cjs'}
# Each unit's baseline: the frozen candidate with that unit and every later one removed by the removal chain (chain.py's
# stage before the unit, qa/build/stages.json; 17.1's is Phase 16 as live).
BASELINE = {
    '17.1': ('PART H — Phase 16 Stats Header/16.9 — The Character Picture',
            '3d01ae23de51464317c8c7412496b9afa35b4d3ba2c056f0a31cb757a110fdc5', 18015070),
    '17.2': ('PART H — Phase 17 Combat Tab Actions and Wounds/17.1 — The Actions Card',
            'f2099067a2a9cb3aaadd45aed75be3dfc64564b3c4c105cec2dd452881fad98f', 18040730),
    '17.3': ('PART H — Phase 17 Combat Tab Actions and Wounds/17.2 — Spells in the List',
            '62dd0127ff368010dd81447141be4c1eb8dba3cc96d5a7423d09e5f2fe2a175c', 18044681),
    '17.4': ('PART H — Phase 17 Combat Tab Actions and Wounds/17.3 — Kata and Kiho in the List',
            'a80def03f1b4ccc61993309f1bc3a0284cb0143d2043a654c13ecb0c87ded2b4', 18053692),
    '17.5': ('PART H — Phase 17 Combat Tab Actions and Wounds/17.4 — Move',
            'fffb1a4154b2277d61981be96fc3398130258366c22639e67839e16d9735271b', 18057320),
    '17.6': ('PART H — Phase 17 Combat Tab Actions and Wounds/17.5 — Owned and Equipped',
            '7f0bd1fe9f3b61d49f5fb145015e4d9ee438e5cd2e5f938090beb579849b0544', 18078139),
    '17.7': ('PART H — Phase 17 Combat Tab Actions and Wounds/17.6 — Hand Slots',
            'b6b545a34a7506724bf1afe4dbfdae7d017416a84e0a03203f3ded79f19b9b8c', 18091147),
    '17.8': ('PART H — Phase 17 Combat Tab Actions and Wounds/17.7 — Armour With a Type',
            'e24d51a808c895e2b12bef3a4d949b226bc07414112245f82a379fa8afbc2f84', 18109976),
    '17.9': ('PART H — Phase 17 Combat Tab Actions and Wounds/17.8 — Raises Before the Roll',
            '0f3f3818593f9a70bcd9ee2e71a00870f5256440e0d94cee6af7c1560b0847a7', 18124349),
    '17.10': ('PART H — Phase 17 Combat Tab Actions and Wounds/17.9 — Hit or Miss',
            '1a7b626c7674dc07919a51b914f4b59c146e5c1f5f3190d929b9cc444060e324', 18136334)}
DISCOVER = '--discover' in sys.argv
ONLY = next((x.split('=', 1)[1].split(',') for x in sys.argv if x.startswith('--only=')), None)
assert ONLY is None or DISCOVER, '--only is for discovery; the qualification run asserts every pin'
wanted = lambda unit, label: ONLY is None or unit in ONLY or (unit + ':' + label) in ONLY
PINNED = json.loads((Q / 'variants.json').read_bytes().decode('utf-8'))
original = (P / 'l5r-character-sheet.html').read_bytes().decode('utf-8')

cases = [
    ['17.1', 'disabled', 'const ACTIONS_CARD_ENABLED = true;', 'const ACTIONS_CARD_ENABLED = false;'],
    ['17.2', 'disabled', 'const SPELLS_IN_LIST_ENABLED = true;', 'const SPELLS_IN_LIST_ENABLED = false;'],
    ['17.3', 'disabled', 'const KATA_KIHO_IN_LIST_ENABLED = true;', 'const KATA_KIHO_IN_LIST_ENABLED = false;'],
    ['17.4', 'disabled', 'const MOVE_IN_LIST_ENABLED = true;', 'const MOVE_IN_LIST_ENABLED = false;'],
    ['17.5', 'disabled', 'const OWNED_EQUIPPED_ENABLED = true;', 'const OWNED_EQUIPPED_ENABLED = false;'],
    ['17.6', 'disabled', 'const HAND_SLOTS_ENABLED = true;', 'const HAND_SLOTS_ENABLED = false;'],
    ['17.7', 'disabled', 'const ARMOUR_TYPE_ENABLED = true;', 'const ARMOUR_TYPE_ENABLED = false;'],
    ['17.8', 'disabled', 'const RAISES_ENABLED = true;', 'const RAISES_ENABLED = false;'],
    ['17.9', 'disabled', 'const HIT_OR_MISS_ENABLED = true;', 'const HIT_OR_MISS_ENABLED = false;'],
    ['17.10', 'disabled', 'const RANGED_IN_LIST_ENABLED = true;', 'const RANGED_IN_LIST_ENABLED = false;']
]

report = {'checked_utc': datetime.datetime.now(datetime.timezone.utc).isoformat(), 'cases': []}
# The folder carries the build's prefix and the chain's number, and is never reused: earlier chains' folders are kept.
chain = (Q / 'qualified-chain.txt').read_text().strip() if (Q / 'qualified-chain.txt').exists() else ''
out = Q / (('variants-discover-' if DISCOVER else 'negative-') + hashlib.sha256(original.encode('utf-8')).hexdigest()[:8]
           + ('-chain' + chain if chain else '') + ('-2' if ONLY else ''))


def matches(pin, text, code, failed, got):
    # Phase 17's harness core (qa/build/harness-core.cjs), like Phase 16's, prints a harness that stops as one uncounted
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
