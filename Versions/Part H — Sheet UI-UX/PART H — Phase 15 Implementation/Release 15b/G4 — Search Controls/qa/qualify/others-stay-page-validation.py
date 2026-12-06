"""One-use scoped proof of the second correction to B18.2's IE-OTHERS-STAY-PHONE (6 December 2026, Claude; approved by the
owner after the first correction's proof failed 2/6, kept in others-stay-wait-validation/). The i's that stay are read
against their own carousel page, not the screen (others-stay-page-change.json; OTHERS-STAY-UNDER-LOAD-INVESTIGATION.md).
The same six inputs as the first proof, each run once, as the 4x CPU screen and the full suite run the leaf (its cwd and
arguments from candidate-list.json):
  candidate              the frozen page, normal speed, both required preloads (11/11)
  candidate-cpu4         the frozen page at 4x CPU, the screen's three preloads (11/11): the failed condition
  retained               group 3 as live (598a70f0, the group removed by the removal chain), as the retained full pass runs it (11/11)
  retained-cpu4          the same page at 4x CPU (11/11)
  B18.2:moves-skills-i   the frozen page with the Skills list's i moved 12 px under the mark, normal speed and at 4x CPU: the
                         corrected check must fail, and nothing else (others-stay-page-pins.json, pinned before this ran),
                         and its own detail must show the three Skills i's 12 px further along their page with the mark on and
                         the Ancestor's i and Kharmic Tie's unchanged, so a timeout or an error cannot match the pin
Never re-runs or rewrites the failed chain or the first proof. Nothing is retried; a failed case is kept. Writes
others-stay-page-validation/."""
from pathlib import Path
import ctypes, datetime, hashlib, importlib.util, json, os, re, shutil, subprocess, sys, tempfile
sys.stdout.reconfigure(encoding='utf-8')
Q = Path(__file__).resolve().parent
V = next(d for d in Q.parents if (d / 'BUILD-LEDGER.md').is_file() and (d / 'CLAUDE.md').is_file())
ROOT = V.parent
F = V / 'Part F — Cross-Platform Delivery'
P = F / 'PART F — Phase 0 Source Reorganization for Maintainability'
R = Q.parent.parent.parent
B = R / 'B18.2 — The i at the End of Its Row/qa'
HARNESS = B / 'info-row-end-harness.js'
FIXTURES = R / 'B18 — One Name per Button Job/qa/inventory/fixtures.cjs'
NODE = r'C:\Program Files\nodejs\node.exe'
NB = V / 'PART K — Phase 14.2 Kata and Kiho References/qa/navigation-budget.cjs'
SF = F / 'PART F — Phase 0.6.2 Splash Screen/qa/splash-fast.cjs'
CT = V / 'QA — Cycle 7a Device Follow-up 2026-10-27/qa/cpu-throttle.cjs'
OUT = Q / 'others-stay-page-validation'
LAST_KEPT = "PART H — Phase 15 Implementation/Release 15b/B06.1 — The Clan Picker in Line and the Badges' Ring i"
sha = lambda b: hashlib.sha256(b).hexdigest()
FROZEN = (Q / 'qualified-sha256.txt').read_text().strip()
change = json.loads((Q / 'others-stay-page-change.json').read_bytes())
pins = json.loads((Q / 'others-stay-page-pins.json').read_bytes())
assert sha((P / 'l5r-character-sheet.html').read_bytes()) == FROZEN == change['app_sha256']
assert sha(HARNESS.read_bytes()) == change['new_harness_sha256']
assert sha((B / 'expected-checks.json').read_bytes()) == change['expected_checks_sha256']
assert sha(FIXTURES.read_bytes()) == change['character_fixtures_sha256']
CHECKS = json.loads((B / 'expected-checks.json').read_bytes())['checks']
assert len(CHECKS) == 11 and len(set(CHECKS)) == 11 and 'IE-OTHERS-STAY-PHONE' in CHECKS
leaf = [l for l in json.loads((Q / 'candidate-list.json').read_bytes())['leaves'] if Path(l['file']).name == 'info-row-end-harness.js']
assert len(leaf) == 1 and Path(leaf[0]['file']) == HARNESS and len(leaf[0]['args']) == 1 and Path(leaf[0]['args'][0]) == P / 'l5r-character-sheet.html'
CWD = leaf[0]['cwd']
# The failed chain, exactly as kept.
chain = json.loads((Q / ('qualification-' + FROZEN[:8] + '.json')).read_bytes())
assert chain['passed'] is False and [(s['label'], s['exit']) for s in chain['stages']] == [
    ('removal-final', 0), ('variants-final', 0), ('dependencies', 0), ('under-load-final', 1)]
# The first correction's proof, exactly as kept (failed 2/6), and its continuation never run.
first = Q / 'others-stay-wait-validation/summary.json'
assert first.read_bytes() == subprocess.check_output(['git', 'show', change['failed_proof_commit'] + ':' + first.relative_to(ROOT).as_posix()], cwd=ROOT)
first_proof = json.loads(first.read_bytes())
assert first_proof['passed'] is False and sum(c['passed'] for c in first_proof['cases']) == 2 and len(first_proof['cases']) == 6
assert (Q / 'others-stay-wait-validation.log').read_text(encoding='utf-8').strip().endswith('SCOPED PROOF FAILED: 2/6')
assert not (Q / ('qualification-' + FROZEN[:8] + '-others-stay-wait.json')).exists()
assert not (Q / 'full-launched.txt').exists()
power = (ctypes.c_byte * 12)()
assert ctypes.windll.kernel32.GetSystemPowerStatus(ctypes.byref(power)) and power[0] == 1, 'Mains power required'
OUT.mkdir(exist_ok=False)
env = dict(os.environ, NODE_PATH='C:/Users/jcrow/l5r-qa-tools/node_modules', PLAYWRIGHT_BROWSERS_PATH='C:/Users/jcrow/l5r-qa-tools/ms-playwright',
           PYTHONUTF8='1')
env.pop('NODE_OPTIONS', None)
env.pop('L5R_CPU_RATE', None)
report = {'started_utc': datetime.datetime.now(datetime.timezone.utc).isoformat(), 'app_sha256': FROZEN, 'change': change, 'pins': pins, 'cases': []}
save = lambda: (OUT / 'summary.json').write_bytes((json.dumps(report, indent=2) + '\n').encode())


def moved_as_pinned(text):
    # The check's own detail line: the three Skills i's further along their page by the pinned amount, the rest unchanged.
    lines = re.findall(r'^  detail IE-OTHERS-STAY-PHONE: (.+)$', text, re.M)
    if len(lines) != 1: return None
    try: d = json.loads(lines[0])
    except ValueError: return None
    off, on = d.get('off') or {}, d.get('on') or {}
    s0, s1 = off.get('skills'), on.get('skills')
    ok = (isinstance(s0, list) and isinstance(s1, list) and len(s0) == len(s1) == 3 and all(isinstance(x, int) for x in s0 + s1)
          and [b - a for a, b in zip(s0, s1)] == [pins['moved_by_px']] * 3
          and isinstance(off.get('anc'), int) and off.get('anc') == on.get('anc') and off.get('tie') == on.get('tie') and bool(on.get('tie')))
    return {'off': off, 'on': on, 'as_pinned': ok}


def run(label, page_bytes, pin=None, cpu=None, real=None):
    # real: the frozen page where it is, as the 4x CPU screen and the full suite run it; otherwise a scratch copy.
    with tempfile.TemporaryDirectory(prefix='l5r-15b-g4-iespage-') as folder:
        page = real or Path(folder) / 'index.html'
        if real is None: page.write_bytes(page_bytes)
        pre = [NB, SF] + ([CT] if cpu else [])
        e = dict(env, **({'L5R_CPU_RATE': cpu} if cpu else {}))
        r = subprocess.run([NODE] + sum([['--require', str(p)] for p in pre], []) + [str(HARNESS), str(page)], cwd=CWD, env=e,
                           capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=2400)
    text = r.stdout + r.stderr
    log = OUT / (label.replace(':', '-') + '.log')
    log.write_bytes(text.encode('utf-8'))
    failed = sorted(re.findall(r'^FAIL (\S+)', text, re.M))
    passed = sorted(re.findall(r'^PASS (\S+)', text, re.M))
    counts = re.findall(r'(\d+)/(\d+) checks passed', text)
    got = list(map(int, counts[-1])) if counts else []
    detail = None
    if pin is None:
        ok = r.returncode == 0 and got == [11, 11] and failed == [] and passed == sorted(CHECKS)
    else:
        detail = moved_as_pinned(text)
        ok = (r.returncode == 1 and failed == sorted(pin) and got == [11 - len(pin), 11]
              and passed == sorted(set(CHECKS) - set(pin)) and detail is not None and detail['as_pinned'] is True)
    case = {'label': label, 'page_sha256': sha(page_bytes), 'page_bytes': len(page_bytes), 'cpu_rate': cpu, 'exit': r.returncode,
            'counts': got, 'failed': failed, 'expected_failures': pin, 'moved_detail': detail, 'passed': ok,
            'log_sha256': sha(log.read_bytes())}
    report['cases'].append(case)
    save()
    print(('PASS ' if ok else 'FAIL ') + label + ' ' + str(got) + ('' if ok else ' ' + json.dumps(failed)), flush=True)


assert ctypes.windll.kernel32.SetThreadExecutionState(0x80000003)
try:
    save()
    candidate = (P / 'l5r-character-sheet.html').read_bytes()
    run('candidate', candidate, real=P / 'l5r-character-sheet.html')
    run('candidate-cpu4', candidate, cpu='4', real=P / 'l5r-character-sheet.html')
    assert sha((P / 'l5r-character-sheet.html').read_bytes()) == FROZEN
    spec = importlib.util.spec_from_file_location('removal_chain', V / 'QA — Removal Chain Registry/removal_chain.py')
    chain_mod = importlib.util.module_from_spec(spec); sys.modules['removal_chain'] = chain_mod; spec.loader.exec_module(chain_mod)
    with tempfile.TemporaryDirectory(prefix='l5r-15b-g4-iespage-') as work:
        t = Path(work) / 'phase0'
        shutil.copytree(P, t, ignore=shutil.ignore_patterns('__pycache__', 'dist'))
        removed = chain_mod.strip_later(t, after=LAST_KEPT)
        b = subprocess.run([sys.executable, str(t / 'build/recombine.py'), '--verify'], capture_output=True, text=True, encoding='utf-8')
        assert b.returncode == 0 and 'BYTE-IDENTICAL' in b.stdout, b.stdout[-300:]
        retained = (t / 'l5r-character-sheet.html').read_bytes()
    assert len(removed) == 4 and sha(retained) == change['retained_sha256'], (removed, sha(retained))
    run('retained', retained)
    run('retained-cpu4', retained, cpu='4')
    original = candidate.decode('utf-8')
    assert original.count(pins['anchor']) == 1 and pins['added'] not in original
    moved = original.replace(pins['anchor'], pins['anchor'] + pins['added']).encode('utf-8')
    run('B18.2:moves-skills-i', moved, pins['B18.2:moves-skills-i'])
    run('B18.2:moves-skills-i-cpu4', moved, pins['B18.2:moves-skills-i-cpu4'], cpu='4')
    report['passed'] = all(c['passed'] for c in report['cases']) and len(report['cases']) == 6
finally:
    report['finished_utc'] = datetime.datetime.now(datetime.timezone.utc).isoformat()
    report.setdefault('passed', False)
    save()
    ctypes.windll.kernel32.SetThreadExecutionState(0x80000000)
print('SCOPED PROOF ' + ('PASSED' if report['passed'] else 'FAILED') + ': ' + str(sum(c['passed'] for c in report['cases'])) + '/' + str(len(report['cases'])))
sys.exit(0 if report['passed'] else 1)
