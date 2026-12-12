"""Phase 17 (Part H): each unit's own harness on its own stage. Copies the Phase 0 tree to a scratch folder and takes the
units off newest first (each unit's qa/remove-phase.py, rebuilding after each, as chain.py does); before each removal the
scratch build is stage n (units 17.1 to 17.n), and unit n's harness runs on it. So a unit's checks are shown to hold
without the units after it. Never touches the live tree. Run with the QA environment (Versions/CLAUDE.md).
   python -X utf8 -B stages-check.py"""
import shutil, subprocess, sys, tempfile
from pathlib import Path
from units import U, P0, PHASE_DIR
sys.stdout.reconfigure(encoding='utf-8')
tmp = Path(tempfile.mkdtemp(prefix='p17-stages-'))
tree = tmp / 'phase0'
shutil.copytree(P0, tree, ignore=shutil.ignore_patterns('__pycache__', 'dist', 'node_modules'))
ok = True
for n in range(len(U), 0, -1):
    u = U[n - 1]
    harness = next((PHASE_DIR / u['folder'] / 'qa').glob('*-harness.cjs'))
    r = subprocess.run(['node', str(harness), str(tree / 'l5r-character-sheet.html')], capture_output=True, text=True, encoding='utf-8', timeout=600)
    last = [l for l in r.stdout.splitlines() if l.startswith('FAIL') or 'checks passed' in l]
    print('stage ' + str(n) + ' (' + u['id'] + '): ' + ' | '.join(last), flush=True)
    ok = ok and r.returncode == 0
    r = subprocess.run([sys.executable, '-B', str(PHASE_DIR / u['folder'] / 'qa' / 'remove-phase.py'), str(tree)], capture_output=True, text=True, encoding='utf-8')
    assert r.returncode == 0, (u['id'], r.stdout, r.stderr)
    r = subprocess.run([sys.executable, str(tree / 'build/recombine.py'), '--verify'], capture_output=True, text=True, encoding='utf-8')
    assert r.returncode == 0 and 'BYTE-IDENTICAL' in r.stdout, (u['id'], r.stdout, r.stderr)
shutil.rmtree(tmp, ignore_errors=True)
print('STAGES ' + ('PASSED' if ok else 'FAILED'))
sys.exit(0 if ok else 1)
