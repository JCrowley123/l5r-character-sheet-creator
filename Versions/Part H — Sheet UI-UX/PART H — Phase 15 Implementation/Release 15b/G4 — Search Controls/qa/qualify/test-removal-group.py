"""Release 15b group 4 removal proof (B19 revision 1, B07, B08, B08.1).
1. The whole group removed through the removal chain gives group 3 as live exactly (598a70f0, 17,849,809 bytes), with no
   group marker left.
2. B07 and B08 each removed alone, the others kept: each rebuild verifies and the kept units' harnesses run in full on it
   (B08.1, the last, is covered by its own test-removal.py).
3. The one declared dependency: B19's remover refuses while B07 is present, and writes nothing.
4. B06.1 (the unit before the group) removed with the group kept: the rebuild verifies and all four harnesses run in full.
5. The owner's decision 3 of 20 November 2026: all of Release 15a removed, newest first, with the group kept; the rebuild
   verifies and all four harnesses run in full on it.
The older harnesses changed test-only for B19 and B07 run with the group present in the candidate pass and with it absent
in the retained pass. Scratch trees only; no retry. Group 3's test-removal-group.py with this group's constants
(6 December 2026)."""
from pathlib import Path
import hashlib, importlib.util, os, re, shutil, subprocess, sys, tempfile
sys.stdout.reconfigure(encoding='utf-8')
Q = Path(__file__).resolve().parent
R = Q.parent.parent.parent
V = next(d for d in Q.parents if (d / 'BUILD-LEDGER.md').is_file() and (d / 'CLAUDE.md').is_file())
F = V / 'Part F — Cross-Platform Delivery'
LIVE = F / 'PART F — Phase 0 Source Reorganization for Maintainability'
NODE = os.environ.get('L5R_NODE', r'C:\Program Files\nodejs\node.exe')
PRELOADS = ['--require', str(V / 'PART K — Phase 14.2 Kata and Kiho References/qa/navigation-budget.cjs'),
            '--require', str(F / 'PART F — Phase 0.6.2 Splash Screen/qa/splash-fast.cjs')]
BEFORE_UNIT = "B06.1 — The Clan Picker in Line and the Badges' Ring i"
BEFORE_FOLDER = 'PART H — Phase 15 Implementation/Release 15b/' + BEFORE_UNIT
BEFORE_SHA, BEFORE_BYTES = '598a70f005d824325bcaa6c8d276117bd3397a2c1a06f500e0aa94104fc3a727', 17849809
BEFORE_MARKER, BEFORE_SURFACE = 'PART H PHASE 15.2.11.1', r'CLAN_LINE_BADGE_RING_ENABLED|LR15|lr15[\w-]*'
UNITS = {'B19': ("B19 — Search's Bar at the Top", 'PART H PHASE 15.2.15', r'SEARCH_BAR_ENABLED|SB15|sb15[\w-]*'),
         'B07': ("B07 — Filters in Search's Bar", 'PART H PHASE 15.2.16', r'SEARCH_BAR_FILTERS_ENABLED|SBF16|sbf16[\w-]*'),
         'B08': ('B08 — More Filters', 'PART H PHASE 15.2.17', r'MORE_FILTERS_ENABLED|MF17|mf17[\w-]*'),
         'B08.1': ('B08.1 — Clans or Families', 'PART H PHASE 15.2.17.1', r'CLANS_OR_FAMILIES_ENABLED|CF171|cf171[\w-]*')}
H = {'B19': (R / "B19 — Search's Bar at the Top/qa/search-bar-harness.js", 21),
     'B07': (R / "B07 — Filters in Search's Bar/qa/filters-bar-harness.js", 17),
     'B08': (R / 'B08 — More Filters/qa/more-filters-harness.js', 18),
     'B08.1': (R / 'B08.1 — Clans or Families/qa/clans-families-harness.js', 21)}
ALONE = ['B07', 'B08']
spec = importlib.util.spec_from_file_location('removal_chain', V / 'QA — Removal Chain Registry/removal_chain.py')
chain = importlib.util.module_from_spec(spec); sys.modules['removal_chain'] = chain; spec.loader.exec_module(chain)
results = []


def check(name, ok, detail=''):
    ok = bool(ok)
    results.append(ok)
    print(('PASS ' if ok else 'FAIL ') + name + ('' if ok else ' ' + str(detail)[:500]), flush=True)


def copy_tree(folder):
    tree = Path(folder) / 'phase0'
    shutil.copytree(LIVE, tree, ignore=shutil.ignore_patterns('__pycache__', 'dist'))
    return tree


def snapshot(tree):
    return {p.relative_to(tree).as_posix(): hashlib.sha256(p.read_bytes()).hexdigest()
            for p in sorted(tree.rglob('*')) if p.is_file()}


def rebuild(tree):
    b = subprocess.run([sys.executable, str(tree / 'build/recombine.py'), '--verify'], capture_output=True, text=True, encoding='utf-8')
    data = (tree / 'l5r-character-sheet.html').read_bytes()
    return b, data


def present(marker, text):
    return re.search(re.escape(marker) + r'(?![\d.]*\d)', text)


def surface(pattern, text):
    return re.search(r'(?<![\w+/])(?:' + pattern + r')(?![\w+/])', text)


def harnesses(label, page, names):
    for name in names:
        harness, total = H[name]
        r = subprocess.run([NODE, *PRELOADS, str(harness), str(page)], cwd=str(harness.parent), capture_output=True, text=True,
                           encoding='utf-8', errors='replace', timeout=2400)
        out = r.stdout + r.stderr
        found = re.findall(r'(\d+)/(\d+) checks passed', out)
        check(f'{label}-RUNS-{name} ({total})', r.returncode == 0 and bool(found) and found[-1] == (str(total), str(total)),
              found[-1:] or out[-300:])


live_before = hashlib.sha256((LIVE / 'l5r-character-sheet.html').read_bytes()).hexdigest()
with tempfile.TemporaryDirectory(prefix='l5r-15b-g4-removal-') as folder:
    tree = copy_tree(folder)
    removed = chain.strip_later(tree, after=BEFORE_FOLDER)
    b, data = rebuild(tree)
    check('GROUP-REMOVED (' + str(len(removed)) + ' units)', sorted(Path(x).name for x in removed) == sorted(u[0] for u in UNITS.values()) and
          b.returncode == 0 and 'BYTE-IDENTICAL' in b.stdout and hashlib.sha256(data).hexdigest() == BEFORE_SHA and len(data) == BEFORE_BYTES,
          (removed, b.stdout[-300:], len(data)))
    leftovers = [p.name for p in (tree / 'src').rglob('*') if p.is_file() and any(present(m, p.read_text(encoding='utf-8', errors='ignore'))
                 for _, m, _ in UNITS.values())]
    check('NO-GROUP-MARKER-LEFT', leftovers == [], leftovers)

with tempfile.TemporaryDirectory(prefix='l5r-15b-g4-removal-') as work:
    tree = copy_tree(work)
    before = snapshot(tree)
    r = subprocess.run([sys.executable, '-B', str(R / UNITS['B19'][0] / 'qa' / 'remove-phase.py'), str(tree)], capture_output=True, text=True, encoding='utf-8')
    # The remover names B07's stylesheet, which still uses B19's surface (removal-matrix-rev1.out records the same reason).
    check('B19-REFUSED-WHILE-B07-PRESENT', r.returncode != 0 and snapshot(tree) == before and
          '1162-search-bar-filters.css' in (r.stdout + r.stderr),
          (r.returncode, (r.stdout + r.stderr)[-300:]))

with tempfile.TemporaryDirectory(prefix='l5r-15b-g4-removal-') as keep:
    keep = Path(keep)
    for unit in ALONE:
        folder, marker, pattern = UNITS[unit]
        kept = [k for k in UNITS if k != unit]
        with tempfile.TemporaryDirectory(prefix='l5r-15b-g4-removal-') as work:
            tree = copy_tree(work)
            r = subprocess.run([sys.executable, '-B', str(R / folder / 'qa' / 'remove-phase.py'), str(tree)], capture_output=True, text=True, encoding='utf-8')
            check(unit + '-ALONE-REMOVES-OTHERS-KEPT', r.returncode == 0, r.stderr)
            b, data = rebuild(tree)
            text = data.decode('utf-8', 'replace')
            check(unit + '-ALONE-REBUILD-VERIFIES', b.returncode == 0 and 'BYTE-IDENTICAL' in b.stdout and not present(marker, text) and
                  not surface(pattern, text) and all(present(UNITS[k][1], text) for k in kept), b.stdout[-300:])
            (keep / unit).mkdir()
            (keep / unit / 'index.html').write_bytes(data)
    with tempfile.TemporaryDirectory(prefix='l5r-15b-g4-removal-') as work:
        tree = copy_tree(work)
        r = subprocess.run([sys.executable, '-B', str(R / BEFORE_UNIT / 'qa' / 'remove-phase.py'), str(tree)],
                           capture_output=True, text=True, encoding='utf-8')
        check('B06.1-ALONE-REMOVES-GROUP-KEPT', r.returncode == 0, r.stderr)
        b, data = rebuild(tree)
        text = data.decode('utf-8', 'replace')
        check('B06.1-ALONE-REBUILD-VERIFIES', b.returncode == 0 and 'BYTE-IDENTICAL' in b.stdout and not present(BEFORE_MARKER, text) and
              not surface(BEFORE_SURFACE, text) and all(present(m, text) for _, m, _ in UNITS.values()), b.stdout[-300:])
        (keep / 'B06.1').mkdir()
        (keep / 'B06.1' / 'index.html').write_bytes(data)
    with tempfile.TemporaryDirectory(prefix='l5r-15b-g4-removal-') as work:
        tree = copy_tree(work)
        gone, refused = [], []
        for release in reversed(chain.CHAIN):
            if '/Release 15a/' not in release.folder or not chain.is_present(release, tree):
                continue
            r = subprocess.run([sys.executable, '-B', str(chain.release_dir(release.folder) / 'qa' / 'remove-phase.py'), str(tree)],
                               capture_output=True, text=True, encoding='utf-8')
            (gone if r.returncode == 0 else refused).append(release.folder.split('/')[-1] + ('' if r.returncode == 0 else ': ' + r.stderr[-300:]))
            if r.returncode != 0:
                break
        left = [r.folder for r in chain.CHAIN if '/Release 15a/' in r.folder and chain.is_present(r, tree)]
        check('RELEASE-15A-REMOVED-GROUP-KEPT (' + str(len(gone)) + ' units)', not refused and not left and len(gone) == 26, (refused, left))
        b, data = rebuild(tree)
        text = data.decode('utf-8', 'replace')
        check('RELEASE-15A-REMOVED-REBUILD-VERIFIES', b.returncode == 0 and 'BYTE-IDENTICAL' in b.stdout and
              all(present(m, text) for _, m, _ in UNITS.values()), b.stdout[-300:])
        (keep / '15a').mkdir()
        (keep / '15a' / 'index.html').write_bytes(data)
        print('Release 15a removed, group kept: sha256 ' + hashlib.sha256(data).hexdigest() + ' bytes ' + str(len(data)), flush=True)
    check('LIVE-TREE-UNCHANGED', hashlib.sha256((LIVE / 'l5r-character-sheet.html').read_bytes()).hexdigest() == live_before)
    for unit in ALONE:
        harnesses(unit + '-REMOVED', keep / unit / 'index.html', [k for k in UNITS if k != unit])
    harnesses('B06.1-REMOVED', keep / 'B06.1' / 'index.html', list(UNITS))
    harnesses('RELEASE-15A-REMOVED', keep / '15a' / 'index.html', list(UNITS))

passed = sum(results)
print(f'{passed}/{len(results)} checks passed')
sys.exit(0 if passed == len(results) else 1)
