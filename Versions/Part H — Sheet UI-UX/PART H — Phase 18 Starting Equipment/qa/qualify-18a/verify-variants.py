"""Phase 18 (Part H), starting equipment, release 18a: pinned negative variants for each of the seven units. For each unit, its
baseline (the frozen candidate with that unit and every later one removed by the removal chain, checked against the hash
Phase 18's chain.py recorded for the stage before it, qa/build/stages.json) and the unit's own switch turned off on the
frozen candidate, each run through the unit's own harness. --dry-run verifies the unique edits and the baselines without
launching browsers. --discover records the one discovery; qualification asserts exact pins. Phase 17's (17b) procedure and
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
    '18.1': Q.parent.parent / '18.1 — The Outfit Reader/qa/outfit-reader-harness.cjs',
    '18.2': Q.parent.parent / '18.2 — Ashigaru and Riding Armour/qa/more-armour-types-harness.cjs',
    '18.3': Q.parent.parent / '18.3 — The Outfit Where It Belongs/qa/outfit-placed-harness.cjs',
    '18.4': Q.parent.parent / '18.4 — The Outfit Step in the Wizard/qa/wizard-outfit-harness.cjs',
    '18.5': Q.parent.parent / '18.5 — Outfit Choices in the Check/qa/outfit-choices-harness.cjs',
    '18.6': Q.parent.parent / '18.6 — Sort My Outfit/qa/sort-outfit-harness.cjs',
    '18.7': Q.parent.parent / '18.7 — Ruined City Survivor Follows the Outfit/qa/survivor-outfit-harness.cjs',
}
BASELINE = {
    '18.1': ('PART H — Phase 17 Combat Tab Actions and Wounds/17.14 — The Fight Kept', 'bc6fff009a98606b7344d031ab0482c1d742de28fca744156c556c58d168ebdf', 18211009),
    '18.2': ('PART H — Phase 18 Starting Equipment/18.1 — The Outfit Reader', 'b6454220a422fb169058f0e66069f47ed7fd5570becedcdee744d3a16b6a6e13', 18222322),
    '18.3': ('PART H — Phase 18 Starting Equipment/18.2 — Ashigaru and Riding Armour', '1b4b129d3ebd8fe26a0519764e72f925083bf4e93f75d804e135c5ab1f7313aa', 18226686),
    '18.4': ('PART H — Phase 18 Starting Equipment/18.3 — The Outfit Where It Belongs', '6bbb3fcc042ab44d7aca7af1876232378d83604b999685bbc8ecc0abcccc8891', 18239969),
    '18.5': ('PART H — Phase 18 Starting Equipment/18.4 — The Outfit Step in the Wizard', 'e825d682aa9a147e2d5edb89d802b003c3e057a464f47f496b0cdf20a9272cf7', 18251458),
    '18.6': ('PART H — Phase 18 Starting Equipment/18.5 — Outfit Choices in the Check', '6613ae8bee5b52aa8b3134ed6078dfa3608b9e9ba2e39c7261d3cdcfbe9170ee', 18259360),
    '18.7': ('PART H — Phase 18 Starting Equipment/18.6 — Sort My Outfit', 'edd39a6134113970b6e6965140730b4ef2b4becc8b9a97ebdfc7d04de204aef1', 18275312),
}
DISCOVER = '--discover' in sys.argv
ONLY = next((x.split('=', 1)[1].split(',') for x in sys.argv if x.startswith('--only=')), None)
assert ONLY is None or DISCOVER, '--only is for discovery; the qualification run asserts every pin'
wanted = lambda unit, label: ONLY is None or unit in ONLY or (unit + ':' + label) in ONLY
PINNED = json.loads((Q / 'variants.json').read_bytes().decode('utf-8'))
original = (P / 'l5r-character-sheet.html').read_bytes().decode('utf-8')

cases = [
    ['18.1', 'disabled', 'const OUTFIT_READER_ENABLED = true;', 'const OUTFIT_READER_ENABLED = false;'],
    ['18.2', 'disabled', 'const MORE_ARMOUR_TYPES_ENABLED = true;', 'const MORE_ARMOUR_TYPES_ENABLED = false;'],
    ['18.3', 'disabled', 'const OUTFIT_PLACED_ENABLED = true;', 'const OUTFIT_PLACED_ENABLED = false;'],
    ['18.4', 'disabled', 'const WIZARD_OUTFIT_ENABLED = true;', 'const WIZARD_OUTFIT_ENABLED = false;'],
    ['18.5', 'disabled', 'const OUTFIT_CHOICES_ENABLED = true;', 'const OUTFIT_CHOICES_ENABLED = false;'],
    ['18.6', 'disabled', 'const SORT_OUTFIT_ENABLED = true;', 'const SORT_OUTFIT_ENABLED = false;'],
    ['18.7', 'disabled', 'const SURVIVOR_OUTFIT_ENABLED = true;', 'const SURVIVOR_OUTFIT_ENABLED = false;'],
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
    with tempfile.TemporaryDirectory(prefix='l5r-p18-negative-') as folder:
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
        with tempfile.TemporaryDirectory(prefix='l5r-p18-baseline-') as folder:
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
