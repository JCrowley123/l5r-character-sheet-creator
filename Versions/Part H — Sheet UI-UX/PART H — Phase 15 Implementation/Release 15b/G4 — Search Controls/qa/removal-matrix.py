"""Release 15b group 4: every unit removed in every combination and every order (the owner's removability double-check,
5 December 2026, before qualification).
    python -B removal-matrix.py [--builds <folder>]
Runs on scratch copies of this checkout's Phase 0 tree (build/, src/ and the built page; never the live tree), with each
unit's own qa/remove-phase.py and then the copy's build/recombine.py --verify, exactly as each unit's ROLLBACK.md says.
It checks:
  1. the one declared dependency: B19's remover refuses while B07 is present, and writes nothing; no other removal refuses;
  2. every order of the same set of removals leaves the same tree, file for file and byte for byte;
  3. a set that matches a stage that was built leaves that stage's committed tree exactly (src/, build/ and the page):
     none removed = the group (HEAD), B08.1 = B08's commit, B08 + B08.1 = B07's, B07 + B08 + B08.1 = B19's,
     all four = main c9e3e90b (group 3 as live);
  4. in every result no removed unit leaves its marker, its tag or any of its names in src/, the manifest or the page,
     and every kept unit's own files are byte for byte as they were, with its seam block and its marker in the page.
With --builds, the page of each combination that was never built as a stage is written there, with builds.json, for
combo-checks.py (each kept unit's own harness and the group's light set on those combinations).
With --report=<name>, the report is written to that file in this folder instead of removal-matrix.json.

A unit revised after a stage was built (B19 revision 1, 6 December 2026): a stage that keeps that unit is compared as
it would be with the revision, that is the stage's committed tree with every kept unit's own files as they are at HEAD,
rebuilt (the page, and the manifest's expected hash, follow from the build). Where no kept unit's file differs from the
stage, the stage is compared as committed, as before."""
import hashlib, importlib.util, itertools, json, re, shutil, subprocess, sys, tempfile
from pathlib import Path

QA = Path(__file__).resolve().parent
V = next(d for d in QA.parents if (d / 'BUILD-LEDGER.md').is_file() and (d / 'CLAUDE.md').is_file())
REPO = V.parent
P0 = V / 'Part F — Cross-Platform Delivery' / 'PART F — Phase 0 Source Reorganization for Maintainability'
P0_REL = P0.relative_to(REPO).as_posix()
PAGE = 'l5r-character-sheet.html'
R15B = QA.parent.parent
UNITS = {'B19': R15B / "B19 — Search's Bar at the Top", 'B07': R15B / "B07 — Filters in Search's Bar",
         'B08': R15B / 'B08 — More Filters', 'B08.1': R15B / 'B08.1 — Clans or Families'}
# Declared in the units' ROLLBACK.md files: B07 needs B19. Nothing else in the group needs another group 4 unit.
NEEDS = {'B07': 'B19'}
STAGES = {frozenset(): 'HEAD', frozenset({'B08.1'}): '6ac919f8', frozenset({'B08', 'B08.1'}): '11c2cdec',
          frozenset({'B07', 'B08', 'B08.1'}): '92196353', frozenset(UNITS): 'c9e3e90b'}
NAMES = {'HEAD': 'the group (B08.1)', '6ac919f8': "B08's commit", '11c2cdec': "B07's commit",
         '92196353': "B19's commit", 'c9e3e90b': 'main c9e3e90b (group 3 as live)'}
BUILDS = next((Path(a.split('=', 1)[1]) for a in sys.argv if a.startswith('--builds=')), None)
REPORT = next((a.split('=', 1)[1] for a in sys.argv if a.startswith('--report=')), 'removal-matrix.json')


def load(unit):
    path = UNITS[unit] / 'qa' / 'remove-phase.py'
    spec = importlib.util.spec_from_file_location('remover_' + unit.replace('.', '_'), path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return path, module


REMOVERS = {u: load(u) for u in UNITS}


def blob(data):
    return hashlib.sha1(b'blob %d\0' % len(data) + data).hexdigest()


def snapshot(root):
    """Every file under build/ and src/, and the page: relative path -> git blob id."""
    files = {}
    for p in [root / PAGE, *sorted((root / 'build').rglob('*')), *sorted((root / 'src').rglob('*'))]:
        if p.is_file() and '__pycache__' not in p.parts:
            files[p.relative_to(root).as_posix()] = blob(p.read_bytes())
    return files


def committed(rev):
    out = subprocess.check_output(['git', 'ls-tree', '-r', '-z', rev, '--', P0_REL + '/build', P0_REL + '/src', P0_REL + '/' + PAGE],
                                  cwd=REPO).decode('utf-8')
    files = {}
    for line in filter(None, out.split('\0')):
        meta, name = line.split('\t', 1)
        files[name[len(P0_REL) + 1:]] = meta.split()[2]
    return files


def expected_stage(rev, kept, base_root):
    """A stage's tree as it would be with every kept unit's own files as at HEAD (see the docstring). Returns the
    snapshot and the files that were taken from HEAD (none: the stage as committed)."""
    want = committed(rev)
    revised = sorted(rel for unit in kept for rel in REMOVERS[unit][1].FRAGMENTS
                     if rel in base_snapshot and want.get(rel) != base_snapshot[rel])
    if not revised:
        return want, []
    with tempfile.TemporaryDirectory(prefix='l5r-15b-g4-stage-') as tmp:
        root = Path(tmp).resolve() / 'stage'
        # The stage's committed files, blob for blob (git cat-file, so no line-ending conversion on the way out).
        names = sorted(want)
        batch = subprocess.run(['git', 'cat-file', '--batch'], cwd=REPO, check=True, capture_output=True,
                               input=b''.join((want[n] + '\n').encode() for n in names)).stdout
        at = 0
        for n in names:
            header_end = batch.index(b'\n', at)
            oid, kind, size = batch[at:header_end].decode().split()
            assert oid == want[n] and kind == 'blob', (n, oid, kind)
            start = header_end + 1
            target = root / n
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(batch[start:start + int(size)])
            at = start + int(size) + 1
        for rel in revised:
            shutil.copyfile(base_root / rel, root / rel)
        build = run([sys.executable, '-B', 'build/recombine.py'], cwd=root)
        assert build.returncode == 0, build.stdout + build.stderr
        digest = hashlib.sha256((root / PAGE).read_bytes()).hexdigest()
        manifest = root / 'build' / 'manifest.json'
        text = manifest.read_bytes()
        assert len(re.findall(rb'"expect_sha256": "[0-9a-f]{64}"', text)) == 1
        manifest.write_bytes(re.sub(rb'"expect_sha256": "[0-9a-f]{64}"', b'"expect_sha256": "' + digest.encode() + b'"', text))
        return snapshot(root), revised


def copy(source, dest):
    dest.mkdir(parents=True)
    for name in ('build', 'src'):
        shutil.copytree(source / name, dest / name, ignore=shutil.ignore_patterns('__pycache__'))
    shutil.copyfile(source / PAGE, dest / PAGE)


def run(args, cwd=None):
    return subprocess.run(args, cwd=cwd, capture_output=True, text=True, encoding='utf-8', errors='replace')


def diff(a, b):
    return sorted(k for k in set(a) | set(b) if a.get(k) != b.get(k))


problems, log, reached, refusals = [], [], {}, []
base_snapshot = None


def note(text):
    print(text, flush=True)
    log.append(text)


def check_result(root, removed, snap):
    page = (root / PAGE).read_text(encoding='utf-8')
    for unit in UNITS:
        path, mod = REMOVERS[unit]
        if unit in removed:
            for rel in mod.FRAGMENTS:
                if rel in snap:
                    problems.append(f'{sorted(removed)}: {unit}\'s file {rel} is still there')
            texts = [('the page', page), ('build/manifest.json', (root / 'build/manifest.json').read_text(encoding='utf-8'))]
            texts += [(p.relative_to(root).as_posix(), p.read_text(encoding='utf-8')) for p in (root / 'src').rglob('*')
                      if p.is_file() and p.suffix in {'.js', '.css', '.html', '.json'}]
            for where, text in texts:
                hit = mod.OWN_RE.search(text) or mod.SURFACE_RE.search(text) or re.search(r'\bEND ' + re.escape(mod.TAG) + r'\b', text)
                if hit:
                    problems.append(f'{sorted(removed)}: {unit} left "{hit.group(0)}" in {where}')
        else:
            for rel in mod.FRAGMENTS:
                if snap.get(rel) != base_snapshot.get(rel):
                    problems.append(f'{sorted(removed)}: kept unit {unit}\'s file {rel} changed')
            for rel, slugs in mod.SHARED_BLOCKS.items():
                text = (root / rel).read_text(encoding='utf-8')
                for slug in slugs:
                    if f'{mod.MARKER} BEGIN {slug}' not in text or f'END {mod.TAG} {slug}' not in text:
                        problems.append(f'{sorted(removed)}: kept unit {unit}\'s block {slug} is not whole in {rel}')
            if not mod.OWN_RE.search(page):
                problems.append(f'{sorted(removed)}: kept unit {unit}\'s marker is not in the page')


def explore(root, order, present, work, counter):
    for unit in [u for u in UNITS if u in present]:
        seq = order + (unit,)
        label = ' then '.join(seq)
        child = work / ('n%03d' % next(counter))
        copy(root, child)
        before = snapshot(child)
        result = run([sys.executable, '-B', str(REMOVERS[unit][0]), str(child)])
        dependents = [u for u, need in NEEDS.items() if need == unit and u in present]
        if result.returncode != 0:
            reason = (result.stderr.strip().splitlines() or ['?'])[-1]
            unchanged = snapshot(child) == before
            refusals.append({'order': list(seq), 'dependents': dependents, 'reason': reason, 'wrote_nothing': unchanged})
            note(f'REFUSED  {label}  ({reason}){"" if unchanged else "  WROTE TO THE TREE"}')
            if not dependents:
                problems.append(f'{label}: refused, with no declared dependent present: {reason}')
            if not unchanged:
                problems.append(f'{label}: the refusal wrote to the tree')
            shutil.rmtree(child)
            continue
        if dependents:
            problems.append(f'{label}: removed while {dependents} (which declare they need it) were present')
        build = run([sys.executable, '-B', 'build/recombine.py', '--verify'], cwd=child)
        digest = hashlib.sha256((child / PAGE).read_bytes()).hexdigest()
        if build.returncode != 0 or 'BYTE-IDENTICAL' not in build.stdout:
            problems.append(f'{label}: the rebuild does not verify: {build.stdout.strip()[-200:]} {build.stderr.strip()[-200:]}')
        removed = frozenset(seq)
        snap = snapshot(child)
        check_result(child, removed, snap)
        first = removed not in reached
        reached.setdefault(removed, []).append({'order': list(seq), 'snapshot': snap, 'page_sha256': digest,
                                                'page_bytes': (child / PAGE).stat().st_size})
        note(f'removed  {label}  -> page {digest[:12]} {(child / PAGE).stat().st_size:,}')
        if first and BUILDS and removed not in STAGES:
            kept = [u for u in UNITS if u not in removed]
            name = 'keep-' + ('-'.join(kept) if kept else 'none') + '.html'
            shutil.copyfile(child / PAGE, BUILDS / name)
            manifest_builds.append({'file': name, 'kept': kept, 'removed': [u for u in UNITS if u in removed],
                                    'order': list(seq), 'page_sha256': digest})
        explore(child, seq, present - {unit}, work, counter)
        shutil.rmtree(child)


manifest_builds = []


def main():
    global base_snapshot
    head = subprocess.check_output(['git', 'rev-parse', 'HEAD'], cwd=REPO, text=True).strip()
    if BUILDS:
        BUILDS.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix='l5r-15b-g4-matrix-') as tmp:
        work = Path(tmp).resolve()
        base = work / 'base'
        copy(P0, base)
        base_snapshot = snapshot(base)
        reached[frozenset()] = [{'order': [], 'snapshot': base_snapshot,
                                 'page_sha256': hashlib.sha256((base / PAGE).read_bytes()).hexdigest(),
                                 'page_bytes': (base / PAGE).stat().st_size}]
        note(f'start    the group\'s Phase 0 tree at HEAD {head[:8]}: page {reached[frozenset()][0]["page_sha256"][:12]}'
             f' {reached[frozenset()][0]["page_bytes"]:,}')
        explore(base, (), frozenset(UNITS), work, itertools.count(1))
    note('')
    rows = []
    for removed in sorted(reached, key=lambda s: (len(s), [list(UNITS).index(u) for u in UNITS if u in s])):
        runs = reached[removed]
        same = all(r['snapshot'] == runs[0]['snapshot'] for r in runs)
        if not same:
            for r in runs[1:]:
                if r['snapshot'] != runs[0]['snapshot']:
                    problems.append(f'removing {sorted(removed)}: order {r["order"]} differs from order {runs[0]["order"]} in '
                                    + ', '.join(diff(runs[0]['snapshot'], r['snapshot'])[:5]))
        stage = STAGES.get(removed)
        kept = [u for u in UNITS if u not in removed]
        stage_ok, revised = None, []
        if stage:
            want, revised = expected_stage(stage, kept, P0)
            d = diff(want, runs[0]['snapshot'])
            stage_ok = not d
            if d:
                problems.append(f'removing {sorted(removed)}: differs from {NAMES[stage]}{" as revised" if revised else ""} in ' + ', '.join(d[:8]))
        rows.append({'removed': [u for u in UNITS if u in removed], 'kept': kept, 'orders': [r['order'] for r in runs],
                     'all_orders_identical': same, 'page_sha256': runs[0]['page_sha256'], 'page_bytes': runs[0]['page_bytes'],
                     'stage': stage and NAMES[stage], 'stage_files_from_head': revised, 'matches_stage_exactly': stage_ok})
        note(f'{"remove " + " + ".join(rows[-1]["removed"]) if removed else "remove nothing":34} keep {" + ".join(kept) or "none":24}'
             f' {len(runs):2} order(s), {"identical" if same else "DIFFER"}; page {runs[0]["page_sha256"][:12]} {runs[0]["page_bytes"]:,}'
             + (f'; {"=" if stage_ok else "DIFFERS FROM"} {NAMES[stage]}{" with " + ", ".join(Path(r).name for r in revised) + " as at HEAD" if revised else ""}'
                if stage else '; never built as a stage'))
    ok = not problems
    expected_sets = [s for s in (frozenset(c) for n in range(len(UNITS) + 1) for c in itertools.combinations(UNITS, n))
                     if not any(u not in s and need in s for u, need in NEEDS.items())]
    if set(expected_sets) != set(reached):
        ok = False
        problems.append('reached sets differ from the sets the declared dependency allows')
    orders = sum(len(r) for r in reached.values()) - 1
    note('')
    note(f'{orders} removal orders over {len(reached) - 1} combinations (every combination the declared dependency allows); '
         f'{len(refusals)} refusals, all B19 while B07 was present' if all(r['dependents'] == ['B07'] for r in refusals)
         else f'{len(refusals)} refusals, NOT ALL DECLARED')
    for p in problems:
        note('PROBLEM  ' + p)
    note('REMOVAL MATRIX ' + ('PASSED' if ok else 'FAILED'))
    report = {'head': head, 'combinations': rows, 'refusals': refusals, 'problems': problems, 'passed': ok,
              'orders': orders}
    (QA / REPORT).write_bytes((json.dumps(report, indent=2) + '\n').encode('utf-8'))
    if BUILDS:
        (BUILDS / 'builds.json').write_bytes((json.dumps(manifest_builds, indent=2) + '\n').encode('utf-8'))
    return 0 if ok else 1


if __name__ == '__main__':
    sys.exit(main())
