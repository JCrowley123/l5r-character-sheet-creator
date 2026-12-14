"""Phase 17 (Part H), release 17a: one preview branch per unit for the device round. Branch claude/p17-<n> holds units 17.1 to 17.n:
a temporary git worktree is cut from this branch's HEAD, units after 17.n are taken off with their own removers (newest
first), the build is checked against stages.json's stage n, and the result is committed on that branch. Pushing is a
separate, explicit step (--push), and only these preview branches are pushed, never main.
   python -X utf8 previews.py            make the branches (local only)
   python -X utf8 previews.py --push     push them to origin (Cloudflare Pages builds each one)
   --only 17.3[,17.x]                    make or push only those units' branches
   --r17b-rev1                           compare revised stages 12, 13 and 14 against their original preview branches
   --rev1                                revision 1's device check (13 December 2026): branches claude/p17r-<n>, so the
                                         17a round's claude/p17-<n> stay as that round's record
Copied from Phase 16's (Part H) previews.py, 12 December 2026. Release 17b's units will join the list when they are
built; the 17a branches are then left as they were, as this round's record."""
import os, json, subprocess, sys, tempfile, shutil, hashlib
from pathlib import Path
from units import U, PHASE_DIR, STAGES, V

REPO = V.parent
P0_REL = Path('Versions') / 'Part F — Cross-Platform Delivery' / 'PART F — Phase 0 Source Reorganization for Maintainability'
stages = json.loads(STAGES.read_text(encoding='utf-8'))
units = [u for u in U if u.get('release') == '17a']   # 17.1-17.10, in chain order
# --r17b: release 17b's device round (14 December 2026): claude/p17-11 ... claude/p17-14, each holding 17.1 to 17.n of
# the whole chain (17a's ten and 17b's four), checked against stages.json's stage n. 17a's branches are left as they were.
R17B_REV1 = '--r17b-rev1' in sys.argv
R17B = '--r17b' in sys.argv or R17B_REV1
chain = list(U) if R17B else units
if R17B:
    units = [u for u in U if u.get('release') == '17b']
REV1 = '--rev1' in sys.argv
PREFIX, ROUND = ('claude/p17r-', 'the 17a revision 1 device check') if REV1 else ('claude/p17-', 'the 17b device round' if R17B else 'the 17a device round')
if R17B_REV1:
    units = [u for u in units if u['id'] in ('17.12', '17.13', '17.14')]
    PREFIX, ROUND = 'claude/p17br-', 'the 17b revision 1 device check'
branches = [PREFIX + u['id'].split('.')[1] for u in units]
only = None
if '--only' in sys.argv:
    only = set(sys.argv[sys.argv.index('--only') + 1].split(','))
    assert only <= {u['id'] for u in units}, only


def git(*a, cwd=REPO, check=True):
    r = subprocess.run(['git', *a], cwd=cwd, capture_output=True, text=True, encoding='utf-8')
    if check and r.returncode:
        raise SystemExit('git ' + ' '.join(a) + ' failed:\n' + r.stdout + r.stderr)
    return r.stdout.strip()


def alias(branch):
    return branch.replace('/', '-')[:28]


def verify_stage(n, data):
    target = stages[n]
    digest = hashlib.sha256(data).hexdigest()
    if target['after'] != f'17.{n}' or digest != target['sha256'] or len(data) != target['bytes']:
        raise SystemExit(f'Stage {n} mismatch: {digest}, {len(data)} bytes')
    return digest


def revision_preview(u, branch, head):
    # A private index can snapshot only the removed fragments and the three rebuilt files.
    # No checkout, branch reset or change to the developer's index, even on a failed rebuild.
    n = chain.index(u) + 1
    with tempfile.TemporaryDirectory(prefix='p17br-') as scratch:
        tree = Path(scratch) / 'phase0'
        shutil.copytree(REPO / P0_REL, tree, ignore=shutil.ignore_patterns('__pycache__', 'dist', 'node_modules'))
        removed = []
        for later in reversed(chain[n:]):
            subprocess.run([sys.executable, '-B', str(PHASE_DIR / later['folder'] / 'qa' / 'remove-phase.py'), str(tree),
                            '--expect-sha', stages[chain.index(later)]['sha256']], check=True, capture_output=True)
            removed.extend([later['js'], later['css']])
        subprocess.run([sys.executable, '-B', str(tree / 'build/recombine.py'), '--verify'], check=True)
        digest = verify_stage(n, (tree / 'l5r-character-sheet.html').read_bytes())
        tip = head
        if removed:
            env = dict(os.environ, GIT_INDEX_FILE=str(Path(scratch) / 'preview-index'))
            def index(*args):
                return subprocess.check_output(['git', '-c', 'core.autocrlf=false', *args], cwd=REPO, env=env, encoding='utf-8').strip()
            index('read-tree', head)
            for rel in removed:
                index('update-index', '--force-remove', '--', (P0_REL / rel).as_posix())
            for rel in ('build/manifest.json', 'src/sheet/210-test-seam-and-init.js', 'l5r-character-sheet.html'):
                name = (P0_REL / rel).as_posix()
                mode = index('ls-tree', head, '--', name).split()[0]
                blob = index('hash-object', '-w', '--no-filters', str(tree / rel))
                index('update-index', '--add', '--cacheinfo', mode, blob, name)
            tip = index('commit-tree', index('write-tree'), '-p', head, '-m', f'Phase 17b revision 1 preview through {u["id"]}')
        git('branch', branch, tip)
        print(branch, tip[:12], digest[:12], '-> https://' + alias(branch) + '.l5r-character-sheet-creator.pages.dev/')


if R17B_REV1 and '--push' not in sys.argv:
    if git('status', '--porcelain', '--', P0_REL.as_posix(), STAGES.relative_to(REPO).as_posix()):
        raise SystemExit('Commit the verified application and stages first.')
    head = git('rev-parse', 'HEAD')
    for u, b in zip(units, branches):
        if not only or u['id'] in only:
            revision_preview(u, b, head)
    sys.exit(0)


if '--push' in sys.argv:
    for u, b in zip(units, branches):
        if only and u['id'] not in only:
            continue
        if R17B_REV1:
            verify_stage(chain.index(u) + 1, subprocess.check_output(['git', 'show', b + ':' + (P0_REL / 'l5r-character-sheet.html').as_posix()], cwd=REPO))
        print(git('push', '-u', 'origin', b + ':refs/heads/' + b))
        print('pushed', b, '-> https://' + alias(b) + '.l5r-character-sheet-creator.pages.dev/')
    sys.exit(0)

head = git('rev-parse', 'HEAD')
tmp = Path(tempfile.mkdtemp(prefix='p17-previews-'))
for u, b in zip(units, branches):
    n = chain.index(u) + 1
    if only and u['id'] not in only:
        continue
    wt = tmp / ('wt' + str(n))
    git('worktree', 'add', '--force', '-B', b, str(wt), head)
    try:
        p0 = wt / P0_REL
        for later in reversed(chain[n:]):
            r = subprocess.run([sys.executable, '-B', str(PHASE_DIR / later['folder'] / 'qa' / 'remove-phase.py'), str(p0)],
                               capture_output=True, text=True, encoding='utf-8')
            assert r.returncode == 0, (later['id'], r.stdout, r.stderr)
        r = subprocess.run([sys.executable, str(p0 / 'build/recombine.py'), '--verify'], capture_output=True, text=True, encoding='utf-8')
        assert r.returncode == 0 and 'BYTE-IDENTICAL' in r.stdout, (u['id'], r.stdout, r.stderr)
        got = hashlib.sha256((p0 / 'l5r-character-sheet.html').read_bytes()).hexdigest()
        want = stages[n]['sha256']
        assert stages[n]['after'] == u['id'] and got == want, (u['id'], got, want)
        if n < len(chain):
            git('add', '-A', str(P0_REL), cwd=wt)
            git('commit', '-q', '-m', f"Phase 17 (Part H) preview for {ROUND}: units 17.1 to {u['id']} (later units taken off by their removers)\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>", cwd=wt)
        print(b, git('rev-parse', '--short', 'HEAD', cwd=wt), got[:12], '->', 'https://' + alias(b) + '.l5r-character-sheet-creator.pages.dev/')
    finally:
        git('worktree', 'remove', '--force', str(wt), check=False)
shutil.rmtree(tmp, ignore_errors=True)
