"""Phase 16 (Part H), the stats header: pinned negative variants for each of the ten units. For each unit, its baseline (the
frozen candidate with that unit and every later one removed by the removal chain, checked against the hash Phase 16's
chain.py recorded for the stage before it) and the unit's own switch turned off on the frozen candidate, each run
through the unit's own harness. --dry-run verifies the unique edits and the baselines without launching browsers.
--discover records the one discovery; qualification asserts exact pins. B19.1's procedure and both required preloads.
Every pin is the exact list of FAIL lines with a complete count. Phase 16 kept no per-unit without-unit logs at build,
so the pins were written from the one discovery (VARIANT-PINS.md), before the chain."""
from pathlib import Path
import datetime, hashlib, importlib.util, json, os, re, shutil, subprocess, sys, tempfile
sys.stdout.reconfigure(encoding='utf-8')
Q = Path(__file__).resolve().parent
V = next(d for d in Q.parents if (d / 'BUILD-LEDGER.md').is_file() and (d / 'CLAUDE.md').is_file())
P = V / 'Part F — Cross-Platform Delivery/PART F — Phase 0 Source Reorganization for Maintainability'
SPLASH_FAST = V / 'Part F — Cross-Platform Delivery/PART F — Phase 0.6.2 Splash Screen/qa/splash-fast.cjs'
NAVIGATION_BUDGET = V / 'PART K — Phase 14.2 Kata and Kiho References/qa/navigation-budget.cjs'
NODE = os.environ.get('L5R_NODE', r'C:\Program Files\nodejs\node.exe')
HARNESS = {'16.1': Q.parent.parent / '16.1 — Your Stats Under Your Name/qa/stats-header-harness.cjs',
          '16.2': Q.parent.parent / '16.2 — Tap a Stat to Reach Its Card/qa/stat-tap-harness.cjs',
          '16.3': Q.parent.parent / '16.3 — Quick Access Goes/qa/quick-access-goes-harness.cjs',
          '16.4': Q.parent.parent / '16.4 — In a Fight/qa/fight-line-harness.cjs',
          '16.5': Q.parent.parent / "16.5 — The Combat i's at the End of Their Headings/qa/combat-i-end-harness.cjs",
          '16.6': Q.parent.parent / '16.6 — One Stance i/qa/one-stance-i-harness.cjs',
          '16.7': Q.parent.parent / '16.7 — Wounds Leave Initiative Alone/qa/initiative-without-wounds-harness.cjs',
          '16.8': Q.parent.parent / '16.8 — Always-On Initiative Bonuses/qa/initiative-bonuses-harness.cjs',
          '16.10': Q.parent.parent / '16.10 — Save in the Menu/qa/save-in-menu-harness.cjs',
          '16.9': Q.parent.parent / '16.9 — The Character Picture/qa/character-picture-harness.cjs'}
# Each unit's baseline: the frozen candidate with that unit and every later one removed by the removal chain (chain.py's
# stage before the unit; 16.1's is B19.1 as live).
BASELINE = {
    '16.1': ('PART H — Phase 15 Implementation/Release 15b/B19.1 — Search Keeps Up with Typing',
            '33ac9cd3b2fbc80e8df1d87564e907c103faa6e14b603611bea31f803f2110ea', 17918876),
    '16.2': ('PART H — Phase 16 Stats Header/16.1 — Your Stats Under Your Name',
            '1e8848dc06a046db143a31d9e7301a7ff1fe1388eb11d84bf7d69f1307e032a5', 17939509),
    '16.3': ('PART H — Phase 16 Stats Header/16.2 — Tap a Stat to Reach Its Card',
            'e9bed7a6aaa54980d7f35915dfaa5c6b64cdc3d03e6bfa8a4b6025c95b9b0bdc', 17945966),
    '16.4': ('PART H — Phase 16 Stats Header/16.3 — Quick Access Goes',
            '350b8caffbd7a96ebe86debc57b948dd029498cfbb027b5bb1100ebdf63c0c7e', 17948688),
    '16.5': ('PART H — Phase 16 Stats Header/16.4 — In a Fight',
            'ccda1de9cda671a9e2a34ba223cdaafe42514422c10f1572f54eb103e2b09a9d', 17952860),
    '16.6': ("PART H — Phase 16 Stats Header/16.5 — The Combat i's at the End of Their Headings",
            '5095d495bedd18cee06af8c3707e4ee3bcf4c86558f22c37e804c6296f6b067f', 17954622),
    '16.7': ('PART H — Phase 16 Stats Header/16.6 — One Stance i',
            'c4c85dfaf5622d10f3fb4610d894cce07bf66e29e395dc88d1aae47013434999', 17960625),
    '16.8': ('PART H — Phase 16 Stats Header/16.7 — Wounds Leave Initiative Alone',
            'b7cae893ab713d738cc7a47be9f46b4392bbbd1cbe7e8db3dc55c2ccfb6b97fe', 17963060),
    '16.10': ('PART H — Phase 16 Stats Header/16.8 — Always-On Initiative Bonuses',
            'c823b2f6376cb5defd5bd450edcfdfaaf84e43365050af0aabbcea97908bd0e8', 17974836),
    '16.9': ('PART H — Phase 16 Stats Header/16.10 — Save in the Menu',
            '32c7cf617b1880c6c4b004661b71e0e16cbfea6171283eb0869b4676caddef38', 17981314)}
DISCOVER = '--discover' in sys.argv
ONLY = next((x.split('=', 1)[1].split(',') for x in sys.argv if x.startswith('--only=')), None)
assert ONLY is None or DISCOVER, '--only is for discovery; the qualification run asserts every pin'
wanted = lambda unit, label: ONLY is None or unit in ONLY or (unit + ':' + label) in ONLY
PINNED = json.loads((Q / 'variants.json').read_bytes().decode('utf-8'))
original = (P / 'l5r-character-sheet.html').read_bytes().decode('utf-8')

cases = [
    ['16.1', 'disabled', 'const STATS_HEADER_ENABLED = true;', 'const STATS_HEADER_ENABLED = false;'],
    ['16.2', 'disabled', 'const STAT_TAP_ENABLED = true;', 'const STAT_TAP_ENABLED = false;'],
    ['16.3', 'disabled', 'const QUICK_ACCESS_GONE_ENABLED = true;', 'const QUICK_ACCESS_GONE_ENABLED = false;'],
    ['16.4', 'disabled', 'const FIGHT_LINE_ENABLED = true;', 'const FIGHT_LINE_ENABLED = false;'],
    ['16.5', 'disabled', 'const COMBAT_I_AT_END_ENABLED = true;', 'const COMBAT_I_AT_END_ENABLED = false;'],
    ['16.6', 'disabled', 'const ONE_STANCE_I_ENABLED = true;', 'const ONE_STANCE_I_ENABLED = false;'],
    ['16.7', 'disabled', 'const INITIATIVE_WITHOUT_WOUNDS_ENABLED = true;', 'const INITIATIVE_WITHOUT_WOUNDS_ENABLED = false;'],
    ['16.8', 'disabled', 'const INITIATIVE_BONUSES_ENABLED = true;', 'const INITIATIVE_BONUSES_ENABLED = false;'],
    ['16.10', 'disabled', 'const SAVE_IN_MENU_ENABLED = true;', 'const SAVE_IN_MENU_ENABLED = false;'],
    ['16.9', 'disabled', 'const CHARACTER_PICTURE_ENABLED = true;', 'const CHARACTER_PICTURE_ENABLED = false;']
]

report = {'checked_utc': datetime.datetime.now(datetime.timezone.utc).isoformat(), 'cases': []}
# From chain 3 (correction 2 changed tests only, so the build stayed 3d01ae23) the folder also carries the chain's number,
# and is never reused: earlier chains' folders are kept as they are.
chain = (Q / 'qualified-chain.txt').read_text().strip() if (Q / 'qualified-chain.txt').exists() else ''
out = Q / (('variants-discover-' if DISCOVER else 'negative-') + hashlib.sha256(original.encode('utf-8')).hexdigest()[:8]
           + ('-chain' + chain if chain else '') + ('-2' if ONLY else ''))


def matches(pin, text, code, failed, got):
    # Phase 16's harness core (qa/build/harness-core.cjs) prints a harness that stops as one uncounted
    # FAIL HARNESS-ERROR line; the checks it never reached are counted through FAIL EXPECTED-IDS. So the count is
    # complete when the FAIL lines, less that one uncounted line, equal passed-to-total, and a stop is accepted only
    # together with EXPECTED-IDS. Every FAIL line is still pinned exactly.
    stopped = 'HARNESS-ERROR' in failed
    counted = len(failed) - (1 if stopped else 0)
    return (code == 1 and failed == sorted(pin) and len(got) == 2 and got[1] - got[0] == counted
            and failed.count('HARNESS-ERROR') <= 1 and (not stopped or 'EXPECTED-IDS' in failed))


def run(unit, label, body):
    key = unit + ':' + label
    with tempfile.TemporaryDirectory(prefix='l5r-p16-negative-') as folder:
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
        with tempfile.TemporaryDirectory(prefix='l5r-p16-baseline-') as folder:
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
