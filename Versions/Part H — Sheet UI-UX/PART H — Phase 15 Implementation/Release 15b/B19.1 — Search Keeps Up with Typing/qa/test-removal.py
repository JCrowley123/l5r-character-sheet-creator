"""Removal proof for Release 15b, unit B19.1, run against scratch copies of the live Phase 0 tree.
1. This unit alone: later releases come off first through the removal-chain registry (none yet); this unit's remover
   must then rebuild the exact predecessor (hash and bytes), and the rebuild must verify.
2. This unit, then its predecessor: after (1), the predecessor's own remover must rebuild ITS predecessor exactly.
3. The predecessor alone, this unit kept: the predecessor's remover runs with this unit still present; the rebuild
   verifies, carries this unit's fragment and blocks and none of the predecessor's surface.
4. The declared dependency: B19's remover refuses while this unit's blocks sit in B19's fragment (remove B19.1 first).
5. The remover refuses the live tree, a foreign marker inside an owned block, and a missing block.
Written for B19.1 from B13.1's test-removal.py (constants and check names; the predecessor's surface is read from its
own remover rather than copied; check 4 is new). B19.1's predecessor in build order is B13.1, on which it does not depend."""
from pathlib import Path
import hashlib, importlib.util, shutil, subprocess, sys, tempfile
sys.stdout.reconfigure(encoding='utf-8')
THIS_RELEASE = "PART H — Phase 15 Implementation/Release 15b/B19.1 — Search Keeps Up with Typing"
PREDECESSOR_SHA = '616f88cbb8e499f62d67b57ccb2a238993a52d7c64026e13a88a61516fc547fb'   # B13.1 (live since 9 December)
PREDECESSOR_BYTES = 17910439
BEFORE_PREDECESSOR_SHA = 'd62605f8de342ec9abd70790e17e363f01127bc8d353cbe42eab5a1a4378538e'   # B13
BEFORE_PREDECESSOR_BYTES = 17908534
BAR = 'src/sheet/209.999999999999999999994-feat-search-bar.js'
BEGIN = '// PART H PHASE 15.2.15.1 BEGIN keeps-pace-measure'
Q = Path(__file__).resolve().parent
PREDECESSOR_REMOVER = Q.parent.parent / "B13.1 — The Mon Leaves the Tab Bar" / 'qa' / 'remove-phase.py'
B19_REMOVER = Q.parent.parent / "B19 — Search's Bar at the Top" / 'qa' / 'remove-phase.py'


def load(path, name):
    spec = importlib.util.spec_from_file_location(name, path)
    module = importlib.util.module_from_spec(spec)
    sys.modules[name] = module
    spec.loader.exec_module(module)
    return module


def versions():
    for d in Q.parents:
        if (d / 'BUILD-LEDGER.md').is_file() and (d / 'CLAUDE.md').is_file():
            return d
    raise SystemExit('cannot find Versions/')


V = versions()
LIVE = V / 'Part F — Cross-Platform Delivery/PART F — Phase 0 Source Reorganization for Maintainability'
chain = load(V / 'QA — Removal Chain Registry/removal_chain.py', 'removal_chain')
predecessor = load(PREDECESSOR_REMOVER, 'predecessor_remover')   # its own surface and marker rules
results = []


def check(name, ok, detail=''):
    results.append(ok)
    print(('PASS ' if ok else 'FAIL ') + name + ('' if ok else ' ' + str(detail)[:400]), flush=True)


def copy_tree(folder):
    tree = Path(folder) / 'phase0'
    shutil.copytree(LIVE, tree, ignore=shutil.ignore_patterns('__pycache__', 'dist'))
    return tree


def run(script, tree, *extra):
    return subprocess.run([sys.executable, '-B', str(script), str(tree), *extra], capture_output=True, text=True, encoding='utf-8')


def rebuild(tree):
    b = subprocess.run([sys.executable, str(tree / 'build/recombine.py'), '--verify'], capture_output=True, text=True, encoding='utf-8')
    data = (tree / 'l5r-character-sheet.html').read_bytes() if (tree / 'l5r-character-sheet.html').is_file() else b''
    return b, data


def kept(text):
    return 'PART H PHASE 15.2.15.1 ' in text and 'SEARCH_KEEPS_PACE_ENABLED' in text and 'var KP151' in text and 'KP151.takeList()' in text


live_before = hashlib.sha256((LIVE / 'l5r-character-sheet.html').read_bytes()).hexdigest()
with tempfile.TemporaryDirectory(prefix='l5r-removal-') as folder:
    tree = copy_tree(folder)
    later = chain.strip_later(tree, after=THIS_RELEASE)
    r = run(Q / 'remove-phase.py', tree, '--expect-sha', PREDECESSOR_SHA)
    check('B19.1-REMOVES-AFTER-LATER-RELEASES (' + str(len(later)) + ' later)', r.returncode == 0, r.stderr)
    b, data = rebuild(tree)
    check('B19.1-ALONE-REBUILDS-PREDECESSOR-EXACTLY', b.returncode == 0 and 'BYTE-IDENTICAL' in b.stdout and
          hashlib.sha256(data).hexdigest() == PREDECESSOR_SHA and len(data) == PREDECESSOR_BYTES, (b.stdout[-300:], len(data)))
    r = run(PREDECESSOR_REMOVER, tree, '--expect-sha', BEFORE_PREDECESSOR_SHA)
    check('THEN-B13.1-REMOVES', r.returncode == 0, r.stderr)
    b, data = rebuild(tree)
    check('THEN-B13.1-REBUILDS-ITS-PREDECESSOR-EXACTLY', b.returncode == 0 and 'BYTE-IDENTICAL' in b.stdout and
          hashlib.sha256(data).hexdigest() == BEFORE_PREDECESSOR_SHA and len(data) == BEFORE_PREDECESSOR_BYTES, (b.stdout[-300:], len(data)))

with tempfile.TemporaryDirectory(prefix='l5r-removal-') as folder:
    tree = copy_tree(folder)
    chain.strip_later(tree, after=THIS_RELEASE)
    r = run(PREDECESSOR_REMOVER, tree)
    check('B13.1-ALONE-REMOVES-WITH-B19.1-KEPT', r.returncode == 0, r.stderr)
    b, data = rebuild(tree)
    text = data.decode('utf-8', 'replace')
    check('B13.1-ALONE-REBUILD-VERIFIES', b.returncode == 0 and 'BYTE-IDENTICAL' in b.stdout and kept(text) and
          not predecessor.OWN_RE.search(text) and not predecessor.SURFACE_RE.search(text), b.stdout[-300:])

with tempfile.TemporaryDirectory(prefix='l5r-removal-') as folder:
    tree = copy_tree(folder)
    chain.strip_later(tree, after=THIS_RELEASE)
    r = run(B19_REMOVER, tree, '--dry-run')
    check('B19-REFUSES-WHILE-B19.1-IS-PRESENT', r.returncode == 2 and 'foreign marker in owned fragment' in r.stderr, r.stderr)

check('LIVE-TREE-UNCHANGED', hashlib.sha256((LIVE / 'l5r-character-sheet.html').read_bytes()).hexdigest() == live_before
      and live_before not in (PREDECESSOR_SHA, BEFORE_PREDECESSOR_SHA)
      and (LIVE / 'build/manifest.json').read_bytes().count(b'"expect_sha256"') == 1)

r = run(Q / 'remove-phase.py', LIVE, '--dry-run')
check('REFUSES-LIVE-TREE', r.returncode == 2 and 'refusing the live' in r.stderr, r.stderr)

with tempfile.TemporaryDirectory(prefix='l5r-removal-') as folder:
    tree = copy_tree(folder)
    chain.strip_later(tree, after=THIS_RELEASE)
    bar = tree / BAR
    text = bar.read_bytes().decode('utf-8')
    bar.write_bytes(text.replace(BEGIN + '\n', BEGIN + '\n    // PART K PHASE 14.2 foreign line\n', 1).encode('utf-8'))
    r = run(Q / 'remove-phase.py', tree, '--dry-run')
    check('REFUSES-FOREIGN-MARKER-IN-BLOCK', r.returncode == 2 and 'foreign or nested marker' in r.stderr, r.stderr)
    bar.write_bytes(text.replace(BEGIN, '// removed for test', 1).encode('utf-8'))
    r = run(Q / 'remove-phase.py', tree, '--dry-run')
    check('REFUSES-MISSING-BLOCK', r.returncode == 2 and 'REFUSED' in r.stderr, r.stderr)

passed = sum(results)
print(f'{passed}/{len(results)} checks passed')
sys.exit(0 if passed == len(results) else 1)
