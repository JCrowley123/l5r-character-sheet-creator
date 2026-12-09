"""Release 15b B19.1 (Search keeps up with typing): candidate 7,929; remove B19.1 to group 5 as live exactly (616f88cb);
retained 7,840. Group 5's final-qa.py with this unit's constants. Fresh run folders only; no retry.
The candidate is held to every check. The owner's ruling of 8 December 2026 (one failure, F141-UI-KEYSTROKE-UNDER-50MS,
flat-suite-runner.js) is carried to the retained run only: group 5 as live, the build it was given for."""
from pathlib import Path
import datetime, hashlib, json, os, re, shutil, subprocess, sys, tempfile, time


Q = Path(__file__).resolve().parent
V = next(d for d in Q.parents if (d / 'BUILD-LEDGER.md').is_file() and (d / 'CLAUDE.md').is_file())
P = V / 'Part F — Cross-Platform Delivery/PART F — Phase 0 Source Reorganization for Maintainability'
NODE = os.environ.get('L5R_NODE', r'C:\Program Files\nodejs\node.exe')
BEFORE = '616f88cbb8e499f62d67b57ccb2a238993a52d7c64026e13a88a61516fc547fb'
BEFORE_BYTES = 17910439
LAST_KEPT = 'PART H — Phase 15 Implementation/Release 15b/B13.1 — The Mon Leaves the Tab Bar'
CANDIDATE, RETAINED, LAYERS = 7929, 7840, 1
OUT = Q / ('final-run-' + next(a.split('=', 1)[1] for a in sys.argv if a.startswith('--run=')) if any(a.startswith('--run=') for a in sys.argv) else 'final')
assert '--resume' not in sys.argv, 'Fresh runs only'
OUT.mkdir(exist_ok=False)
FROZEN = (Q/'qualified-sha256.txt').read_text().strip()
os.environ['L5R_QA_RUN_DIR'] = str(OUT)
summary = {'started_utc': datetime.datetime.now(datetime.timezone.utc).isoformat(), 'cases': []}

def save():
    (OUT / 'summary.json').write_bytes((json.dumps(summary, indent=2) + '\n').encode())

def command(args, log):
    with (OUT / (log + '.log')).open('w', encoding='utf-8', newline='') as stream:
        result = subprocess.run(args, stdout=stream, stderr=subprocess.STDOUT, timeout=7200)
    output = (OUT / (log + '.log')).read_text(encoding='utf-8')
    assert result.returncode == 0, (log, result.returncode, output[-2000:])
    return output

def suite(tree, expected, label):
    started = time.time()
    args = [NODE, str(Q / 'flat-suite-runner.js'), str(tree / 'l5r-character-sheet.html')]
    if expected == RETAINED:
        args.append('--retained')
    output = command(args, label)
    matches = re.findall(r'COMBINED (\d+)/(\d+) checks passed', output)
    details = json.loads(re.findall(r'^FLAT_SUITE_RESULT=(.+)$', output, re.M)[-1])
    fails = re.findall(r'^FAIL (\S+)', output, re.M)
    # The owner's ruling of 8 December 2026 (flat-suite-runner.js, ALLOWED_FAILURE): Phase 14.1's (Part K)
    # F141-UI-KEYSTROKE-UNDER-50MS may be the one failed check; nothing else may fail. B19.1: in the retained run only
    # (group 5 as live); the candidate, the keystroke fix, may not fail it.
    allowed = details.get('allowedFailure')
    assert not allowed or expected == RETAINED, (label, 'the candidate is held to every check', allowed)
    passed = expected - 1 if allowed else expected
    assert details.get('pass') is True, label
    assert not allowed or allowed == {'file': 'PART K — Phase 14.1 Search Facets/qa/facets-harness.js', 'id': 'F141-UI-KEYSTROKE-UNDER-50MS'}, (label, allowed)
    assert matches and tuple(map(int, matches[-1])) == (passed, expected), (label, matches[-1:] )
    assert fails == (['F141-UI-KEYSTROKE-UNDER-50MS'] if allowed else []), (label, fails)
    summary['cases'].append({'label': label, 'passed': passed, 'total': expected, 'allowed_failure': allowed,
                             'orchestration': details, 'minutes': round((time.time()-started)/60, 2)})
    save()
    print(label + ': ' + str(passed) + '/' + str(expected) + ' passed' + (' (the one allowed failure: ' + allowed['id'] + ')' if allowed else ''), flush=True)

def main():
    assert 'splash-fast' not in os.environ.get('NODE_OPTIONS', ''), 'Splash bypass must be leaf-only, not inherited by splash/notice children'
    frozen = hashlib.sha256((P / 'l5r-character-sheet.html').read_bytes()).hexdigest()
    assert frozen == FROZEN, 'Candidate changed after qualification'
    summary.update(source_sha256=frozen, source_bytes=(P / 'l5r-character-sheet.html').stat().st_size)
    save()
    # --verify writes the output. Build an isolated copy so verification cannot
    # rewrite the frozen candidate; retain the builder's original hash check.
    with tempfile.TemporaryDirectory(prefix='l5r-15b-b191-verify-') as verify_folder:
        verify_root = Path(verify_folder).resolve()
        assert verify_root.parent == Path(tempfile.gettempdir()).resolve()
        verify_tree = verify_root / 'phase0'
        shutil.copytree(P, verify_tree, ignore=shutil.ignore_patterns('__pycache__', 'dist'))
        command([sys.executable, str(verify_tree / 'build/recombine.py'), '--verify'], '00-build')
        assert (verify_tree / 'l5r-character-sheet.html').read_bytes() == (P / 'l5r-character-sheet.html').read_bytes()
        summary['scratch_build_matches_frozen_source'] = True
        save()
    suite(P, CANDIDATE, '01-full')
    with tempfile.TemporaryDirectory(prefix='l5r-15b-b191-final-') as folder:
        root = Path(folder).resolve()
        assert root.parent == Path(tempfile.gettempdir()).resolve()
        tree = root / 'phase0'
        shutil.copytree(P, tree, ignore=shutil.ignore_patterns('__pycache__', 'dist'))
        sys.path.insert(0, str(V / 'QA — Removal Chain Registry'))
        import removal_chain
        removed = removal_chain.strip_later(tree, after=LAST_KEPT)
        (OUT / '02-remove.log').write_bytes(('\n'.join(removed) + '\n').encode('utf-8'))
        assert len(removed) == LAYERS, removed
        summary['removed'] = removed
        command([sys.executable, str(tree / 'build/recombine.py'), '--verify'], '03-rebuild')
        data = (tree / 'l5r-character-sheet.html').read_bytes()
        assert hashlib.sha256(data).hexdigest() == BEFORE and len(data) == BEFORE_BYTES
        summary['restoration'] = {'sha256': BEFORE, 'bytes': len(data), 'exact': True}
        save()
        suite(tree, RETAINED, '04-retained')
    assert hashlib.sha256((P / 'l5r-character-sheet.html').read_bytes()).hexdigest() == frozen
    summary.update(passed=True, finished_utc=datetime.datetime.now(datetime.timezone.utc).isoformat())
    save()
    print('FINAL QA PASSED', flush=True)

if __name__ == '__main__':
    try:
        main()
    except Exception as error:
        summary.update(passed=False, error=str(error))
        save()
        raise
