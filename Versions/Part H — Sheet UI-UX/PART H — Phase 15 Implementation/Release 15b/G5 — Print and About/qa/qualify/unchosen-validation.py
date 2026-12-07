"""Scoped proof of the owner-approved correction to B12.1's PC-UNCHOSEN-EMPTY-LINE (7 December 2026; see
UNCHOSEN-PICKERS-INVESTIGATION.md and unchosen-change.json). Three runs of the corrected harness, fresh folder only, no retry:
1. the frozen candidate: 20/20;
2. the candidate with all of Release 15a removed through the removal chain (the build the chain failed on): 20/20;
3. the candidate with B12.1's unchosen-picker declaration removed: exactly the pinned PC-UNCHOSEN-EMPTY-LINE-* fail."""
from pathlib import Path
import hashlib, importlib.util, json, re, shutil, subprocess, sys, tempfile
sys.stdout.reconfigure(encoding='utf-8')
Q = Path(__file__).resolve().parent
V = next(d for d in Q.parents if (d / 'BUILD-LEDGER.md').is_file() and (d / 'CLAUDE.md').is_file())
P = V / 'Part F — Cross-Platform Delivery/PART F — Phase 0 Source Reorganization for Maintainability'
CH = json.loads((Q / 'unchosen-change.json').read_bytes())
H = V / 'Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b' / CH['harness']
NODE = r'C:\Program Files\nodejs\node.exe'
OUT = Q / 'unchosen-validation'
OUT.mkdir(exist_ok=False)
FROZEN = (Q / 'qualified-sha256.txt').read_text().strip()
cand = (P / 'l5r-character-sheet.html').read_bytes()
assert hashlib.sha256(cand).hexdigest() == FROZEN
assert hashlib.sha256(H.read_bytes()).hexdigest() == CH['new_harness_sha256']
assert hashlib.sha256((H.parent / 'expected-checks.json').read_bytes()).hexdigest() == CH['expected_checks_sha256']
spec = importlib.util.spec_from_file_location('removal_chain', V / 'QA — Removal Chain Registry/removal_chain.py')
chain = importlib.util.module_from_spec(spec); sys.modules['removal_chain'] = chain; spec.loader.exec_module(chain)
with tempfile.TemporaryDirectory(prefix='l5r-15b-g5-proof-') as f:
    tree = Path(f) / 'phase0'; shutil.copytree(P, tree, ignore=shutil.ignore_patterns('__pycache__', 'dist'))
    gone = 0
    for rel in reversed(chain.CHAIN):
        if '/Release 15a/' not in rel.folder or not chain.is_present(rel, tree): continue
        r = subprocess.run([sys.executable, '-B', str(chain.release_dir(rel.folder) / 'qa' / 'remove-phase.py'), str(tree)], capture_output=True, text=True, encoding='utf-8', errors='replace')
        assert r.returncode == 0, r.stderr[-300:]; gone += 1
    assert gone == 26
    b = subprocess.run([sys.executable, str(tree / 'build/recombine.py'), '--verify'], capture_output=True, text=True, encoding='utf-8')
    assert b.returncode == 0 and 'BYTE-IDENTICAL' in b.stdout
    no15a = (tree / 'l5r-character-sheet.html').read_bytes()
text = cand.decode('utf-8'); rule = 'color: transparent !important;'
assert text.count(rule) == 1
pages = {'candidate': cand, 'release-15a-removed': no15a, 'no-unchosen-rule': text.replace(rule, '').encode('utf-8')}
expect = {'candidate': [], 'release-15a-removed': [], 'no-unchosen-rule': sorted(CH['mutation_pinned_failures'])}
summary = {'harness_sha256': CH['new_harness_sha256'], 'runs': []}
ok = True
for name, data in pages.items():
    page = OUT / (name + '.html'); page.write_bytes(data)
    r = subprocess.run([NODE, str(H), str(page)], cwd=str(H.parent), capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=1800)
    out = r.stdout + r.stderr; (OUT / (name + '.log')).write_bytes(out.encode('utf-8')); page.unlink()
    failed = sorted(re.findall(r'^FAIL (\S+)', out, re.M)); cnt = re.findall(r'(\d+)/(\d+) checks passed', out)
    got = list(map(int, cnt[-1])) if cnt else []
    passed = failed == expect[name] and len(got) == 2 and got[1] == 20 and got[1] - got[0] == len(failed)
    ok &= passed
    summary['runs'].append({'page': name, 'sha256': hashlib.sha256(data).hexdigest(), 'bytes': len(data), 'failed': failed, 'counts': got, 'exit': r.returncode, 'passed': passed})
    print(('PASS ' if passed else 'FAIL ') + name + ' ' + str(got) + ' ' + str(failed), flush=True)
summary['passed'] = ok
(OUT / 'summary.json').write_bytes((json.dumps(summary, indent=2) + '\n').encode())
print('PROOF ' + ('PASSED' if ok else 'FAILED') + ' ' + str(sum(r['passed'] for r in summary['runs'])) + '/3')
sys.exit(0 if ok else 1)
