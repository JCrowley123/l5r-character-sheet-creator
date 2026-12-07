"""Release 15b group 5 removal proof (B12 to B12.6, B13, B13.1).
1. The whole group removed through the removal chain gives group 4 as live exactly (099e5041, 17,887,824 bytes), with no
   group marker left.
2. B12 to B13 each removed alone, the others kept: each rebuild verifies and the kept units' harnesses run in full on it
   (B13.1, the last, is covered by its own test-removal.py).
3. The declared dependencies: Phase 4.5.35's and Phase 4.5.36's removers (Part I) refuse while B12.3 is present, naming
   B12.3's stylesheet, and write nothing (each ROLLBACK.md: remove B12.3 first). No unit of the group depends on another.
4. B08.1 (the unit before the group) removed with the group kept: the rebuild verifies and all nine harnesses run in full.
5. The owner's decision 3 of 20 November 2026: all of Release 15a removed, newest first, with the group kept; the rebuild
   verifies and all nine harnesses run in full on it.
Group 5 changed no older harness. Scratch trees only; no retry. Group 4's test-removal-group.py with this group's
constants (7 December 2026)."""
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
BEFORE_UNIT = 'B08.1 — Clans or Families'
BEFORE_FOLDER = 'PART H — Phase 15 Implementation/Release 15b/' + BEFORE_UNIT
BEFORE_SHA, BEFORE_BYTES = '099e504170b56f6c1d93fd021069e7188d846213a9fe8fb121cee127ce1424fb', 17887824
BEFORE_MARKER, BEFORE_SURFACE = 'PART H PHASE 15.2.17.1', r'CLANS_OR_FAMILIES_ENABLED|CF171|cf171[\w-]*'
UNITS = {'B12': ('B12 — The Rings Row Fits the Page', 'PART H PHASE 15.2.18', r'PRINT_RINGS_FIT_ENABLED|RF18|rf18[\w-]*'),
         'B12.1': ('B12.1 — No Buttons on Paper', 'PART H PHASE 15.2.19', r'PRINT_WITHOUT_CONTROLS_ENABLED|PC19|pc19[\w-]*'),
         'B12.2': ('B12.2 — No Roll Column on Paper', 'PART H PHASE 15.2.20', r'PRINT_WITHOUT_ROLL_COLUMN_ENABLED|RC20|rc20[\w-]*'),
         'B12.3': ('B12.3 — Screen Instructions Stay on Screen', 'PART H PHASE 15.2.21', r'PRINT_WITHOUT_SCREEN_HINTS_ENABLED|SI21|si21[\w-]*'),
         'B12.4': ('B12.4 — Advantages Beside Disadvantages', 'PART H PHASE 15.2.22', r'PRINT_ADVANTAGES_AT_TOP_ENABLED|AT22|at22[\w-]*'),
         'B12.5': ('B12.5 — Sections Run On', 'PART H PHASE 15.2.23', r'PRINT_SECTIONS_RUN_ON_ENABLED|RO23|ro23[\w-]*'),
         'B12.6': ('B12.6 — No Empty Panels on Paper', 'PART H PHASE 15.2.24', r'PRINT_WITHOUT_EMPTY_PANELS_ENABLED|EP24|ep24[\w-]*'),
         'B13': ('B13 — The Footer Goes', 'PART H PHASE 15.2.25', r'FOOTER_REMOVED_ENABLED|FT25|ft25[\w-]*'),
         'B13.1': ('B13.1 — The Mon Leaves the Tab Bar', 'PART H PHASE 15.2.26', r'TAB_BAR_MON_REMOVED_ENABLED|TM26|tm26[\w-]*')}
H = {'B12': (R / 'B12 — The Rings Row Fits the Page/qa/rings-fit-harness.js', 14),
     'B12.1': (R / 'B12.1 — No Buttons on Paper/qa/no-buttons-harness.js', 20),
     'B12.2': (R / 'B12.2 — No Roll Column on Paper/qa/no-roll-column-harness.js', 13),
     'B12.3': (R / 'B12.3 — Screen Instructions Stay on Screen/qa/screen-hints-harness.js', 13),
     'B12.4': (R / 'B12.4 — Advantages Beside Disadvantages/qa/advantages-top-harness.js', 11),
     'B12.5': (R / 'B12.5 — Sections Run On/qa/sections-run-on-harness.js', 12),
     'B12.6': (R / 'B12.6 — No Empty Panels on Paper/qa/no-empty-panels-harness.js', 11),
     'B13': (R / 'B13 — The Footer Goes/qa/no-footer-harness.js', 10),
     'B13.1': (R / 'B13.1 — The Mon Leaves the Tab Bar/qa/no-tab-bar-mon-harness.js', 12)}
ALONE = ['B12', 'B12.1', 'B12.2', 'B12.3', 'B12.4', 'B12.5', 'B12.6', 'B13']
# Older phases whose removers refuse while B12.3 is present (declared in their ROLLBACK.md and in B12.3's).
REFUSE = ['PART I — Phase 4.5.35 Initiative Score', 'PART I — Phase 4.5.36 Weakness and the Curse of Hotei']
B123_CSS = '1168-print-no-screen-hints.css'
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
with tempfile.TemporaryDirectory(prefix='l5r-15b-g5-removal-') as folder:
    tree = copy_tree(folder)
    removed = chain.strip_later(tree, after=BEFORE_FOLDER)
    b, data = rebuild(tree)
    check('GROUP-REMOVED (' + str(len(removed)) + ' units)', sorted(Path(x).name for x in removed) == sorted(u[0] for u in UNITS.values()) and
          b.returncode == 0 and 'BYTE-IDENTICAL' in b.stdout and hashlib.sha256(data).hexdigest() == BEFORE_SHA and len(data) == BEFORE_BYTES,
          (removed, b.stdout[-300:], len(data)))
    leftovers = [p.name for p in (tree / 'src').rglob('*') if p.is_file() and any(present(m, p.read_text(encoding='utf-8', errors='ignore'))
                 for _, m, _ in UNITS.values())]
    check('NO-GROUP-MARKER-LEFT', leftovers == [], leftovers)

for name in REFUSE:
    with tempfile.TemporaryDirectory(prefix='l5r-15b-g5-removal-') as work:
        tree = copy_tree(work)
        before = snapshot(tree)
        r = subprocess.run([sys.executable, '-B', str(V / name / 'qa' / 'remove-phase.py'), str(tree)], capture_output=True, text=True,
                           encoding='utf-8', errors='replace')
        check(name.split(' — ')[1].split()[1] + '-REFUSED-WHILE-B12.3-PRESENT', r.returncode != 0 and snapshot(tree) == before and
              B123_CSS in (r.stdout + r.stderr), (r.returncode, (r.stdout + r.stderr)[-300:]))

with tempfile.TemporaryDirectory(prefix='l5r-15b-g5-removal-') as keep:
    keep = Path(keep)
    for unit in ALONE:
        folder, marker, pattern = UNITS[unit]
        kept = [k for k in UNITS if k != unit]
        with tempfile.TemporaryDirectory(prefix='l5r-15b-g5-removal-') as work:
            tree = copy_tree(work)
            r = subprocess.run([sys.executable, '-B', str(R / folder / 'qa' / 'remove-phase.py'), str(tree)], capture_output=True, text=True, encoding='utf-8')
            check(unit + '-ALONE-REMOVES-OTHERS-KEPT', r.returncode == 0, r.stderr)
            b, data = rebuild(tree)
            text = data.decode('utf-8', 'replace')
            check(unit + '-ALONE-REBUILD-VERIFIES', b.returncode == 0 and 'BYTE-IDENTICAL' in b.stdout and not present(marker, text) and
                  not surface(pattern, text) and all(present(UNITS[k][1], text) for k in kept), b.stdout[-300:])
            (keep / unit).mkdir()
            (keep / unit / 'index.html').write_bytes(data)
    with tempfile.TemporaryDirectory(prefix='l5r-15b-g5-removal-') as work:
        tree = copy_tree(work)
        r = subprocess.run([sys.executable, '-B', str(R / BEFORE_UNIT / 'qa' / 'remove-phase.py'), str(tree)],
                           capture_output=True, text=True, encoding='utf-8')
        check('B08.1-ALONE-REMOVES-GROUP-KEPT', r.returncode == 0, r.stderr)
        b, data = rebuild(tree)
        text = data.decode('utf-8', 'replace')
        check('B08.1-ALONE-REBUILD-VERIFIES', b.returncode == 0 and 'BYTE-IDENTICAL' in b.stdout and not present(BEFORE_MARKER, text) and
              not surface(BEFORE_SURFACE, text) and all(present(m, text) for _, m, _ in UNITS.values()), b.stdout[-300:])
        (keep / 'B08.1').mkdir()
        (keep / 'B08.1' / 'index.html').write_bytes(data)
    with tempfile.TemporaryDirectory(prefix='l5r-15b-g5-removal-') as work:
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
    harnesses('B08.1-REMOVED', keep / 'B08.1' / 'index.html', list(UNITS))
    harnesses('RELEASE-15A-REMOVED', keep / '15a' / 'index.html', list(UNITS))

passed = sum(results)
print(f'{passed}/{len(results)} checks passed')
sys.exit(0 if passed == len(results) else 1)
