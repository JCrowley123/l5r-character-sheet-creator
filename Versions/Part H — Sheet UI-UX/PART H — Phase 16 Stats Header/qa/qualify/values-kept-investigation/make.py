"""Values-kept investigation (Phase 16 qualification, 11 December 2026). Writes a copy of A03's compact-skills harness
that differs from it in three places only: its two file paths are absolute (it lives in this folder), and VALUES-KEPT's
detail also names every saved field whose value differed (path, before, after). The original is never edited. Also builds
B19.1 as live (33ac9cd3) by the removal chain, for comparison. The stage's failure stays as recorded."""
from pathlib import Path
import hashlib, importlib.util, json, shutil, subprocess, sys, tempfile
I = Path(__file__).resolve().parent
V = next(d for d in I.parents if (d / 'BUILD-LEDGER.md').is_file() and (d / 'CLAUDE.md').is_file())
A03 = V / 'Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/A03 — Top-Aligned Columns and Compact Skill Cards/qa'
P = V / 'Part F — Cross-Platform Delivery/PART F — Phase 0 Source Reorganization for Maintainability'
t = (A03 / 'compact-skills-harness.js').read_text(encoding='utf-8')
def sub(a, b):
    global t
    assert t.count(a) == 1, a; t = t.replace(a, b)
sub("const pins = require('./expected-checks.json');", "const pins = require(" + json.dumps(str(A03 / 'expected-checks.json')) + ");")
sub("path.resolve(__dirname, 'a03-fixtures.json')", json.dumps(str(A03 / 'a03-fixtures.json')))
sub("        return [before === after && !/cs15/i.test(after) && n === 18, {same: before === after, leak: /cs15/i.test(after), n}];",
    "        return [before === after && !/cs15/i.test(after) && n === 18, {same: before === after, leak: /cs15/i.test(after), n, diff: diffOf(before, after)}];")
sub("const seen = {};", """const seen = {};
// Investigation only: every saved field whose value differs, as path, before, after.
function diffOf(a, b) {
  const out = [];
  const walk = (x, y, p) => {
    if (JSON.stringify(x) === JSON.stringify(y)) return;
    if (x && y && typeof x === 'object' && typeof y === 'object') {
      for (const k of new Set([...Object.keys(x), ...Object.keys(y)])) walk(x[k], y[k], p + '/' + k);
      return;
    }
    out.push([p, JSON.stringify(x === undefined ? null : x).slice(0, 160), JSON.stringify(y === undefined ? null : y).slice(0, 160)]);
  };
  walk(JSON.parse(a), JSON.parse(b), '');
  return out;
}""")
sub("  if (ok !== true) console.log('  detail ' + id + ': ' + JSON.stringify(detail === undefined ? ok : detail).slice(0, 900));",
    "  if (ok !== true || id === 'VALUES-KEPT') console.log('  detail ' + id + ': ' + JSON.stringify(detail === undefined ? ok : detail).slice(0, 4000));")
(I / 'values-kept-harness.js').write_bytes(t.encode('utf-8'))
spec = importlib.util.spec_from_file_location('removal_chain', V / 'QA — Removal Chain Registry/removal_chain.py')
chain = importlib.util.module_from_spec(spec); sys.modules['removal_chain'] = chain; spec.loader.exec_module(chain)
with tempfile.TemporaryDirectory(prefix='l5r-p16-vk-') as folder:
    tree = Path(folder) / 'phase0'
    shutil.copytree(P, tree, ignore=shutil.ignore_patterns('__pycache__', 'dist'))
    removed = chain.strip_later(tree, after='PART H — Phase 15 Implementation/Release 15b/B19.1 — Search Keeps Up with Typing')
    b = subprocess.run([sys.executable, str(tree / 'build/recombine.py'), '--verify'], capture_output=True, text=True, encoding='utf-8')
    assert b.returncode == 0 and 'BYTE-IDENTICAL' in b.stdout
    data = (tree / 'l5r-character-sheet.html').read_bytes()
assert hashlib.sha256(data).hexdigest().startswith('33ac9cd3') and len(removed) == 10
tmp = Path(tempfile.gettempdir()) / 'l5r-p16-vk'; tmp.mkdir(exist_ok=True)
(tmp / 'b191-33ac9cd3.html').write_bytes(data)
print('harness written; B19.1 as live at', tmp / 'b191-33ac9cd3.html')
