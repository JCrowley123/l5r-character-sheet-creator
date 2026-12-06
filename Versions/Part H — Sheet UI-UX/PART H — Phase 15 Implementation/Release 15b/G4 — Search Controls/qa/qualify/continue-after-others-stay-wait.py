"""One-use group 4 continuation after the documented correction of B18.2's IE-OTHERS-STAY-PHONE wait (6 December 2026,
Claude; G5's continue-after-a08-wait.py, Release 15a, as the model). Never re-runs or rewrites the failed chain. It checks
the chain's failure exactly as kept (three stages passed; the 4x CPU screen 200/201, its one failed leaf B18.2's
info-row-end-harness.js 10/11 on IE-OTHERS-STAY-PHONE alone), the change record, the scoped proof and every hash, and that
nothing but B18.2's harness and group 4's own records changed since the failed chain was committed. Every stage has
started, so none runs here: it records the qualification as a separate file, which run-final-twice.py requires."""
from pathlib import Path
import datetime, hashlib, json, re, subprocess

Q = Path(__file__).resolve().parent
V = next(d for d in Q.parents if (d / 'BUILD-LEDGER.md').is_file() and (d / 'CLAUDE.md').is_file())
ROOT = V.parent
P = V / 'Part F — Cross-Platform Delivery/PART F — Phase 0 Source Reorganization for Maintainability'
G4 = Q.parent.parent
B = G4.parent / 'B18.2 — The i at the End of Its Row/qa'
HARNESS = B / 'info-row-end-harness.js'
FIXTURES = G4.parent / 'B18 — One Name per Button Job/qa/inventory/fixtures.cjs'
FAILED_COMMIT = 'e37037fa'
FROZEN = (Q / 'qualified-sha256.txt').read_text().strip()
PREFIX = FROZEN[:8]
STATE = Q / ('qualification-' + PREFIX + '-others-stay-wait.json')
assert not STATE.exists() and not (Q / 'full-launched.txt').exists()
sha = lambda p: hashlib.sha256(p.read_bytes()).hexdigest()
assert sha(P / 'l5r-character-sheet.html') == FROZEN
# The failed chain, as kept.
old_path = Q / ('qualification-' + PREFIX + '.json')
old = json.loads(old_path.read_bytes())
assert old['sha256'] == FROZEN and old['passed'] is False
assert [(s['label'], s['exit']) for s in old['stages']] == [('removal-final', 0), ('variants-final', 0), ('dependencies', 0), ('under-load-final', 1)]
read = lambda name: (Q / name).read_text(encoding='utf-8')
assert read('removal-final-' + PREFIX + '.log').strip().endswith('26/26 checks passed')
assert 'All 14 negative variants matched their pinned failures.' in read('variants-final-' + PREFIX + '.log')
assert 'DEPENDENCIES PASSED: 4/4' in read('dependencies-' + PREFIX + '.log')
screen = read('under-load-final-' + PREFIX + '.log')
assert re.findall(r'^FAIL (.+)$', screen, re.M) == ['info-row-end-harness.js [10, 11]']
assert len(re.findall(r'^PASS ', screen, re.M)) == 200 and screen.strip().endswith('UNDER LOAD 200/201 leaves passed at CPU x4')
results = json.loads((Q / ('under-load-final-' + PREFIX) / 'results.json').read_bytes())
assert len(results) == 201 and [Path(r['file']).name for r in results if not r['passed']] == ['info-row-end-harness.js']
leaf = (Q / ('under-load-final-' + PREFIX) / '013-info-row-end-harness.cpu4.log').read_text(encoding='utf-8')
assert re.findall(r'^FAIL (\S+)', leaf, re.M) == ['IE-OTHERS-STAY-PHONE'] and leaf.strip().endswith('10/11 checks passed')
# The correction and its proof.
change = json.loads((Q / 'others-stay-wait-change.json').read_bytes())
assert change['app_sha256'] == FROZEN and change['failed_chain_commit'] == FAILED_COMMIT
assert sha(HARNESS) == change['new_harness_sha256']
assert sha(B / 'expected-checks.json') == change['expected_checks_sha256']
assert sha(FIXTURES) == change['character_fixtures_sha256']
old_harness = subprocess.check_output(['git', 'show', FAILED_COMMIT + ':' + HARNESS.relative_to(ROOT).as_posix()], cwd=ROOT)
assert hashlib.sha256(old_harness).hexdigest() == change['old_harness_sha256']
pins = json.loads((Q / 'others-stay-wait-pins.json').read_bytes())
proof_path = Q / 'others-stay-wait-validation/summary.json'
proof = json.loads(proof_path.read_bytes())
assert proof['passed'] is True and proof['change'] == change and proof['pins'] == pins and proof['app_sha256'] == FROZEN
labels = ['candidate', 'candidate-cpu4', 'retained', 'retained-cpu4', 'B18.2:moves-skills-i', 'B18.2:moves-skills-i-cpu4']
assert [c['label'] for c in proof['cases']] == labels and all(c['passed'] for c in proof['cases'])
for c in proof['cases']:
    assert sha(Q / 'others-stay-wait-validation' / (c['label'].replace(':', '-') + '.log')) == c['log_sha256']
    if c['label'].startswith('B18.2:'):
        assert c['exit'] == 1 and c['failed'] == sorted(pins[c['label']]) == sorted(c['expected_failures']) and c['counts'] == [10, 11]
    else:
        assert c['exit'] == 0 and c['counts'] == [11, 11] and c['failed'] == []
assert [c['page_sha256'] for c in proof['cases'][:4]] == [FROZEN, FROZEN, change['retained_sha256'], change['retained_sha256']]
assert [c['cpu_rate'] for c in proof['cases']] == [None, '4', None, '4', None, '4']
# Since the failed chain: no application change, and no test input changed but B18.2's harness and group 4's own records.
changed = subprocess.check_output(['git', '-c', 'core.quotepath=false', 'diff', '--name-only', FAILED_COMMIT, '--', 'Versions'],
                                  cwd=ROOT, text=True, encoding='utf-8').splitlines()
for name in changed:
    p = ROOT / name
    assert not p.is_relative_to(P), 'Application source changed: ' + name
    assert p == HARNESS or p.is_relative_to(G4), 'Unexpected change: ' + name
assert any(ROOT / n == HARNESS for n in changed)
now = datetime.datetime.now(datetime.timezone.utc).isoformat()
state = {'started_utc': now, 'sha256': FROZEN,
         'original_failed_chain': old_path.name, 'original_failed_chain_sha256': sha(old_path),
         'original_under_load': {'passed': 200, 'total': 201, 'log_sha256': sha(Q / ('under-load-final-' + PREFIX + '.log')),
                                 'results_sha256': sha(Q / ('under-load-final-' + PREFIX) / 'results.json')},
         'wait_change': change, 'pins': pins, 'proof': proof, 'proof_sha256': sha(proof_path),
         'stages': [dict(s, from_original_chain=True) for s in old['stages'][:3]] + [
             {'label': 'under-load-others-stay-proof', 'exit': 0, 'original_failure_preserved': True,
              'note': "The 200 other leaves passed in the original screen; B18.2's harness, corrected, passed 11/11 at 4x CPU in the scoped proof."}],
         'passed': True, 'finished_utc': now}
STATE.write_bytes((json.dumps(state, indent=2) + '\n').encode())
print('Continuation recorded: ' + STATE.name)
