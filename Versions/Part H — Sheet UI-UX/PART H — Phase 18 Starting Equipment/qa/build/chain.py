"""Phase 18 (Part H): the removal chain in a scratch copy (from Phase 17's chain.py). Copies the Phase 0 tree to a new temporary folder, then removes
the units newest first with each unit's own qa/remove-phase.py, rebuilding after each, and records every rebuild's
SHA-256 (the stages: stage n = units 18.1 to 18.n). The last rebuild must be byte-identical to the build Phase 18 started
from (Phase 17 as live). Never touches the live tree.
   python -X utf8 chain.py [--keep]        prints the stages and writes stages.json"""
import hashlib, json, shutil, subprocess, sys, tempfile
from pathlib import Path
from units import U, BASE, P0, PHASE_DIR, STAGES

def sha(p):
    b = p.read_bytes(); return hashlib.sha256(b).hexdigest(), len(b)

present = [u for u in U if (P0 / u['js']).is_file() and ('"file": "' + u['js'] + '"') in (P0 / 'build/manifest.json').read_text(encoding='utf-8')]
tmp = Path(tempfile.mkdtemp(prefix='p18-chain-'))
tree = tmp / 'phase0'
shutil.copytree(P0, tree, ignore=shutil.ignore_patterns('__pycache__', 'dist', 'node_modules'))
stages = [None] * (len(present) + 1)
stages[len(present)] = dict(zip(('sha256', 'bytes'), sha(tree / 'l5r-character-sheet.html')))
for n in range(len(present), 0, -1):
    u = present[n - 1]
    r = subprocess.run([sys.executable, '-B', str(PHASE_DIR / u['folder'] / 'qa' / 'remove-phase.py'), str(tree)], capture_output=True, text=True, encoding='utf-8')
    assert r.returncode == 0, (u['id'], r.stdout, r.stderr)
    r = subprocess.run([sys.executable, str(tree / 'build/recombine.py'), '--verify'], capture_output=True, text=True, encoding='utf-8')
    assert r.returncode == 0 and 'BYTE-IDENTICAL' in r.stdout, (u['id'], r.stdout, r.stderr)
    stages[n - 1] = dict(zip(('sha256', 'bytes'), sha(tree / 'l5r-character-sheet.html')))
    print('removed', u['id'], '->', stages[n - 1]['sha256'], stages[n - 1]['bytes'])
ok = stages[0]['sha256'] == BASE['sha256']
out = [dict(stage=0, after=BASE['after'], **stages[0])] + [dict(stage=i + 1, after=u['id'], marker='PART H PHASE ' + u['id'], **stages[i + 1]) for i, u in enumerate(present)]
STAGES.write_bytes((json.dumps(out, indent=1) + '\n').encode('utf-8'))
print(('BYTE-IDENTICAL to ' if ok else 'DIFFERENT from ') + BASE['after'] + ' (' + BASE['sha256'] + ')')
if '--keep' not in sys.argv: shutil.rmtree(tmp, ignore_errors=True)
else: print('kept', tree)
sys.exit(0 if ok else 1)
