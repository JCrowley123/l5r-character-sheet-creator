"""Phase 18 (Part H), starting equipment, release 18b (with revision 1): candidate 8,532; remove the six units to 18a as live
exactly (451c53e4); retained 8,384 (18a as live less the two live-site files). Release 18a's final-qa.py with this release's
constants. Fresh run folders only; no retry.
No allowed failure in either run."""
from pathlib import Path
import datetime, hashlib, json, os, re, shutil, subprocess, sys, tempfile, time


Q = Path(__file__).resolve().parent
V = next(d for d in Q.parents if (d / 'BUILD-LEDGER.md').is_file() and (d / 'CLAUDE.md').is_file())
P = V / 'Part F — Cross-Platform Delivery/PART F — Phase 0 Source Reorganization for Maintainability'
NODE = os.environ.get('L5R_NODE', r'C:\Program Files\nodejs\node.exe')
BEFORE = '451c53e4f37b445cbb22ed4a513d8f279c26d0d23581435feb0b8931b0aa06ee'
BEFORE_BYTES = 18282670
LAST_KEPT = 'PART H — Phase 18 Starting Equipment/18.7 — Ruined City Survivor Follows the Outfit'
CANDIDATE, RETAINED, LAYERS = 8532, 8384, 6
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
    # Phase 17 and Phase 18: no allowed failure in either run.
    allowed = details.get('allowedFailure')
    assert not allowed, (label, 'no allowed failure', allowed)
    passed = expected
    assert details.get('pass') is True, label
    assert matches and tuple(map(int, matches[-1])) == (passed, expected), (label, matches[-1:])
    assert fails == [], (label, fails)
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
    with tempfile.TemporaryDirectory(prefix='l5r-p18b-verify-') as verify_folder:
        verify_root = Path(verify_folder).resolve()
        assert verify_root.parent == Path(tempfile.gettempdir()).resolve()
        verify_tree = verify_root / 'phase0'
        shutil.copytree(P, verify_tree, ignore=shutil.ignore_patterns('__pycache__', 'dist'))
        command([sys.executable, str(verify_tree / 'build/recombine.py'), '--verify'], '00-build')
        assert (verify_tree / 'l5r-character-sheet.html').read_bytes() == (P / 'l5r-character-sheet.html').read_bytes()
        summary['scratch_build_matches_frozen_source'] = True
        save()
    suite(P, CANDIDATE, '01-full')
    with tempfile.TemporaryDirectory(prefix='l5r-p18b-final-') as folder:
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
