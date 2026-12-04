"""One-use group 3 continuation after the documented correction of Release 15a A03's OTHER-GRIDS-UNCHANGED (4 December
2026, Claude; G5's continue-after-a08-wait.py as the model). Never re-runs or rewrites the failed run. It checks the chain
as kept (removal-final 54/54, dependencies 6/6, both passed), full pass run 1 exactly as kept (candidate 7,719/7,720, its
one failed leaf A03's harness 36/37 on OTHER-GRIDS-UNCHANGED alone, the retained stage not started), the change record,
the scoped proof and every hash, and that nothing but A03's harness, the two ROLLBACK/README records that declare it and
group 3's own records changed since the failed run was committed. Nothing runs here: it records the continuation as a
separate file, which run-final-after-a03-grids.py requires."""
from pathlib import Path
import datetime, hashlib, json, re, subprocess

Q = Path(__file__).resolve().parent
V = next(d for d in Q.parents if (d / 'BUILD-LEDGER.md').is_file() and (d / 'CLAUDE.md').is_file())
ROOT = V.parent
P = V / 'Part F — Cross-Platform Delivery/PART F — Phase 0 Source Reorganization for Maintainability'
A03 = 'Versions/Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/A03 — Top-Aligned Columns and Compact Skill Cards/'
G3 = 'Versions/Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/G3 — Reference Text/'
B061 = "Versions/Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B06.1 — The Clan Picker in Line and the Badges' Ring i/"
FAILED_COMMIT = '05adc240'
FROZEN = (Q / 'qualified-sha256.txt').read_text().strip()
PREFIX = FROZEN[:8]
STATE = Q / ('qualification-' + PREFIX + '-a03-grids.json')
assert not STATE.exists() and not (Q / 'full-launched-2.txt').exists() and not (Q / 'final-run-2').exists()
sha = lambda b: hashlib.sha256(b).hexdigest()
git = lambda *a: subprocess.run(['git', *a], cwd=ROOT, capture_output=True, check=True).stdout
assert sha((P / 'l5r-character-sheet.html').read_bytes()) == FROZEN
read = lambda name: (Q / name).read_text(encoding='utf-8')
# The chain, as kept: it passed.
chain = json.loads((Q / ('qualification-' + PREFIX + '.json')).read_bytes())
assert chain['sha256'] == FROZEN and chain['passed'] is True
assert [(s['label'], s['exit']) for s in chain['stages']] == [('removal-final', 0), ('dependencies', 0)]
assert read('removal-final-' + PREFIX + '.log').strip().endswith('54/54 checks passed')
assert 'DEPENDENCIES PASSED: 6/6' in read('dependencies-' + PREFIX + '.log')
# Full pass run 1, as kept: one failed leaf, A03's harness, on OTHER-GRIDS-UNCHANGED alone.
assert (Q / 'full-launched.txt').exists()
run1 = json.loads((Q / 'final-run-1' / 'summary.json').read_bytes())
assert run1['passed'] is False and run1['source_sha256'] == FROZEN and run1.get('scratch_build_matches_frozen_source') is True
assert run1['cases'] == [] and "'01-full', 1" in run1['error']
full = read('final-run-1/01-full.log')
assert re.findall(r'COMBINED (\d+)/(\d+) checks passed', full)[-1] == ('7719', '7720')
flat = json.loads(re.findall(r'^FLAT_SUITE_RESULT=(.+)$', full, re.M)[-1])
assert (flat['leafCount'], flat['leafFailures'], flat['executed'], flat['reused'], flat['pass']) == (224, 1, 224, 0, False)
leaf = read('final-run-1/failed-leaf-043-compact-skills.log')
assert 'Release 15a/A03 — Top-Aligned Columns and Compact Skill Cards/qa/compact-skills-harness.js' in leaf.splitlines()[0]
assert re.findall(r'^FAIL (\S+)', leaf, re.M) == ['OTHER-GRIDS-UNCHANGED'] and leaf.strip().endswith('36/37 checks passed')
assert 'run 1 exit 1' in read('run-final-once.log')
# The correction and its proof.
change = json.loads((Q / 'a03-grids-change.json').read_bytes())
harness = ROOT / (A03 + 'qa/compact-skills-harness.js')
assert change['app_sha256'] == FROZEN and change['failed_run_commit'] == FAILED_COMMIT
assert change['old_harness_sha256'] == sha(git('show', FAILED_COMMIT + ':' + A03 + 'qa/compact-skills-harness.js'))
assert change['new_harness_sha256'] == sha(harness.read_bytes()) != change['old_harness_sha256']
assert change['expected_checks_sha256'] == sha((ROOT / (A03 + 'qa/expected-checks.json')).read_bytes())
assert sha(git('show', FAILED_COMMIT + ':' + A03 + 'qa/expected-checks.json')) == change['expected_checks_sha256']
proof = json.loads((Q / 'a03-grids-validation' / 'results.json').read_bytes())
assert proof['passed'] is True and proof['harness_sha256'] == change['new_harness_sha256'] and proof['candidate_sha256'] == FROZEN
assert [(c['name'], c['ok']) for c in proof['cases']] == [('candidate', True), ('without-b06-1', True), ('retained', True),
                                                          ('neg-other-grid', True), ('neg-row-at-end', True)]
assert read('a03-grids-validation.log').strip().endswith('5/5 cases as expected')
# Nothing else changed since the failed run was committed, and nothing is left uncommitted.
changed = [n for n in git('diff', '--name-only', '-z', FAILED_COMMIT, 'HEAD').decode('utf-8').split('\0') if n]
allowed = lambda n: n.startswith(G3) or n in (A03 + 'qa/compact-skills-harness.js', A03 + 'ROLLBACK.md', B061 + 'ROLLBACK.md', B061 + 'README.md')
assert changed and all(allowed(n) for n in changed), [n for n in changed if not allowed(n)]
assert A03 + 'qa/compact-skills-harness.js' in changed
assert not any(n.startswith('Versions/Part F') for n in changed)
dirty = [l for l in git('status', '--porcelain').decode('utf-8').splitlines() if not l.startswith('??')]
assert not dirty, dirty
STATE.write_bytes((json.dumps({'recorded_utc': datetime.datetime.now(datetime.timezone.utc).isoformat(), 'sha256': FROZEN,
    'failed_run_commit': FAILED_COMMIT, 'head': git('rev-parse', 'HEAD').decode().strip(), 'chain': 'qualification-' + PREFIX + '.json',
    'run1': {'candidate': '7719/7720', 'failed_leaf': 'compact-skills-harness.js 36/37', 'failed_check': 'OTHER-GRIDS-UNCHANGED'},
    'change': 'a03-grids-change.json', 'proof': 'a03-grids-validation/results.json', 'changed_since_failed_run': changed,
    'passed': True}, indent=2) + '\n').encode('utf-8'))
print('CONTINUATION RECORDED: ' + STATE.name)
