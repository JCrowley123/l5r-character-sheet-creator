"""Release 15b group 3 removal proof (B06, B10, B11, B11.1, B16, B06.1 revision 1).
1. The whole group removed through the removal chain gives the B18 group as live exactly (92dbe653, 17,822,452 bytes).
2. Each of B06, B10, B11, B11.1 and B16 removed alone, the others kept: each rebuild verifies and the kept units' harnesses
   run in full on it (B06.1, the last, is covered by its own test-removal.py).
3. B18.4 (the unit before the group) removed with the group kept: the rebuild verifies and all six harnesses run in full.
4. The owner's decision 3 of 20 November 2026: all of Release 15a removed, newest first, with the group kept; the rebuild
   verifies and all six harnesses run in full on it.
The two older harnesses that follow B10's switch run with the group present in the candidate pass and with it absent in
the retained pass. Scratch trees only; no retry. The B18 group's test-removal-group.py with this group's constants
(4 December 2026)."""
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
BEFORE_FOLDER = 'PART H — Phase 15 Implementation/Release 15b/B18.4 — One Look for Rank Windows'
BEFORE_SHA, BEFORE_BYTES = '92dbe6531e6c386f197380a71bcfe3664c562b145970ee4edbd9bb28af713e82', 17822452
BEFORE_MARKER, BEFORE_SURFACE = 'PART H PHASE 15.2.10.4', r'RANK_WINDOWS_ALIKE_ENABLED|RW15|rw15[\w-]*'
UNITS = {'B06': ('B06 — The School in One Line', 'PART H PHASE 15.2.11', r'SCHOOL_ONE_LINE_ENABLED|SL15|sl15[\w-]*'),
         'B10': ('B10 — Old Spell Names Kept for Search Only', 'PART H PHASE 15.2.12', r'OLD_SPELL_NAMES_HIDDEN_ENABLED|FN15|fn15[\w-]*'),
         'B11': ('B11 — Blackmail on Four Different People', 'PART H PHASE 15.2.13', r'BLACKMAIL_FOUR_PEOPLE_ENABLED|IB15|ib15[\w-]*'),
         'B11.1': ('B11.1 — Every Counted Requirement in Search', 'PART H PHASE 15.2.13.1', r'COUNTED_REQUIREMENTS_ENABLED|RQ15|rq15[\w-]*'),
         'B16': ('B16 — One Link for a Page Range', 'PART H PHASE 15.2.14', r'PAGE_RANGE_LINK_ENABLED|PR15|pr15[\w-]*'),
         'B06.1': ("B06.1 — The Clan Picker in Line and the Badges' Ring i", 'PART H PHASE 15.2.11.1', r'CLAN_LINE_BADGE_RING_ENABLED|LR15|lr15[\w-]*')}
H = {'B06': (R / 'B06 — The School in One Line/qa/school-line-harness.js', 14),
     'B10': (R / 'B10 — Old Spell Names Kept for Search Only/qa/old-names-harness.js', 11),
     'B11': (R / 'B11 — Blackmail on Four Different People/qa/blackmail-words-harness.js', 10),
     'B11.1': (R / 'B11.1 — Every Counted Requirement in Search/qa/counted-requirements-harness.js', 14),
     'B16': (R / 'B16 — One Link for a Page Range/qa/page-range-harness.js', 12),
     'B06.1': (R / "B06.1 — The Clan Picker in Line and the Badges' Ring i/qa/line-ring-harness.js", 15)}
ALONE = ['B06', 'B10', 'B11', 'B11.1', 'B16']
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
with tempfile.TemporaryDirectory(prefix='l5r-15b-g3-removal-') as folder:
    tree = copy_tree(folder)
    removed = chain.strip_later(tree, after=BEFORE_FOLDER)
    b, data = rebuild(tree)
    check('GROUP-REMOVED (' + str(len(removed)) + ' units)', sorted(Path(x).name for x in removed) == sorted(u[0] for u in UNITS.values()) and
          b.returncode == 0 and 'BYTE-IDENTICAL' in b.stdout and hashlib.sha256(data).hexdigest() == BEFORE_SHA and len(data) == BEFORE_BYTES,
          (removed, b.stdout[-300:], len(data)))
    leftovers = [p.name for p in (tree / 'src').rglob('*') if p.is_file() and any(present(m, p.read_text(encoding='utf-8', errors='ignore'))
                 for _, m, _ in UNITS.values())]
    check('NO-GROUP-MARKER-LEFT', leftovers == [], leftovers)

with tempfile.TemporaryDirectory(prefix='l5r-15b-g3-removal-') as keep:
    keep = Path(keep)
    for unit in ALONE:
        folder, marker, pattern = UNITS[unit]
        kept = [k for k in UNITS if k != unit]
        with tempfile.TemporaryDirectory(prefix='l5r-15b-g3-removal-') as work:
            tree = copy_tree(work)
            r = subprocess.run([sys.executable, '-B', str(R / folder / 'qa' / 'remove-phase.py'), str(tree)], capture_output=True, text=True, encoding='utf-8')
            check(unit + '-ALONE-REMOVES-OTHERS-KEPT', r.returncode == 0, r.stderr)
            b, data = rebuild(tree)
            text = data.decode('utf-8', 'replace')
            check(unit + '-ALONE-REBUILD-VERIFIES', b.returncode == 0 and 'BYTE-IDENTICAL' in b.stdout and not present(marker, text) and
                  not surface(pattern, text) and all(present(UNITS[k][1], text) for k in kept), b.stdout[-300:])
            (keep / unit).mkdir()
            (keep / unit / 'index.html').write_bytes(data)
    with tempfile.TemporaryDirectory(prefix='l5r-15b-g3-removal-') as work:
        tree = copy_tree(work)
        r = subprocess.run([sys.executable, '-B', str(R / 'B18.4 — One Look for Rank Windows/qa/remove-phase.py'), str(tree)],
                           capture_output=True, text=True, encoding='utf-8')
        check('B18.4-ALONE-REMOVES-GROUP-KEPT', r.returncode == 0, r.stderr)
        b, data = rebuild(tree)
        text = data.decode('utf-8', 'replace')
        check('B18.4-ALONE-REBUILD-VERIFIES', b.returncode == 0 and 'BYTE-IDENTICAL' in b.stdout and not present(BEFORE_MARKER, text) and
              not surface(BEFORE_SURFACE, text) and all(present(m, text) for _, m, _ in UNITS.values()), b.stdout[-300:])
        (keep / 'B18.4').mkdir()
        (keep / 'B18.4' / 'index.html').write_bytes(data)
    with tempfile.TemporaryDirectory(prefix='l5r-15b-g3-removal-') as work:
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
    harnesses('B18.4-REMOVED', keep / 'B18.4' / 'index.html', list(UNITS))
    harnesses('RELEASE-15A-REMOVED', keep / '15a' / 'index.html', list(UNITS))

passed = sum(results)
print(f'{passed}/{len(results)} checks passed')
sys.exit(0 if passed == len(results) else 1)
