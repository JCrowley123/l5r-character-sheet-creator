"""Phase 17 (Part H), release 17a: one preview branch per unit for the device round. Branch claude/p17-<n> holds units 17.1 to 17.n:
a temporary git worktree is cut from this branch's HEAD, units after 17.n are taken off with their own removers (newest
first), the build is checked against stages.json's stage n, and the result is committed on that branch. Pushing is a
separate, explicit step (--push), and only these preview branches are pushed, never main.
   python -X utf8 previews.py            make the branches (local only)
   python -X utf8 previews.py --push     push them to origin (Cloudflare Pages builds each one)
   --only 17.3[,17.x]                    make or push only those units' branches
   --rev1                                revision 1's device check (13 December 2026): branches claude/p17r-<n>, so the
                                         17a round's claude/p17-<n> stay as that round's record
Copied from Phase 16's (Part H) previews.py, 12 December 2026. Release 17b's units will join the list when they are
built; the 17a branches are then left as they were, as this round's record."""
import json, subprocess, sys, tempfile, shutil, hashlib
from pathlib import Path
from units import U, PHASE_DIR, STAGES, V

REPO = V.parent
P0_REL = Path('Versions') / 'Part F — Cross-Platform Delivery' / 'PART F — Phase 0 Source Reorganization for Maintainability'
stages = json.loads(STAGES.read_text(encoding='utf-8'))
units = [u for u in U if u.get('release') == '17a']   # 17.1-17.10, in chain order
# --r17b: release 17b's device round (14 December 2026): claude/p17-11 ... claude/p17-14, each holding 17.1 to 17.n of
# the whole chain (17a's ten and 17b's four), checked against stages.json's stage n. 17a's branches are left as they were.
R17B = '--r17b' in sys.argv
chain = list(U) if R17B else units
if R17B:
    units = [u for u in U if u.get('release') == '17b']
REV1 = '--rev1' in sys.argv
PREFIX, ROUND = ('claude/p17r-', 'the 17a revision 1 device check') if REV1 else ('claude/p17-', 'the 17b device round' if R17B else 'the 17a device round')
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


if '--push' in sys.argv:
    for u, b in zip(units, branches):
        if only and u['id'] not in only:
            continue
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
