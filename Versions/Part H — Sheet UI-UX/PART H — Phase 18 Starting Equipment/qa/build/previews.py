"""Phase 18 (Part H), releases 18a and 18b: one preview branch per unit for each release's device round. Branch claude/p18-<n> holds units
18.1 to 18.n: a temporary git worktree is cut from this branch's HEAD, units after 18.n are taken off with their own
removers (newest first), the build is checked against stages.json's stage n, and the result is committed on that
branch. Unit 18.1 has nothing to see by itself, so it has no branch: its checks use 18.3's preview, where Apply School
first shows what it read. Pushing is a separate, explicit step (--push), and only these preview branches are pushed,
never main.
   python -X utf8 -B previews.py            make the branches (local only)
   python -X utf8 -B previews.py --push     push them to origin (Cloudflare Pages builds each one)
   --only 18.3[,18.x]                       make or push only those units' branches
Release 18b's round (18 December 2026) uses --only 18.11,18.12,18.13,18.14,18.15 (branches claude/p18-11 to -15).
   --rev1                                   release 18b revision 1's device re-check (18 December 2026): branches
                                            claude/p18br-<n> (new names, so the round's own branches are kept as they
                                            were and nothing is force-pushed), with --only 18.12,18.13,18.14,18.16
Copied from Phase 17's (Part H) previews.py, 17 December 2026."""
import json, subprocess, sys, tempfile, shutil, hashlib
from pathlib import Path
from units import U, PHASE_DIR, STAGES, V

REPO = V.parent
P0_REL = Path('Versions') / 'Part F — Cross-Platform Delivery' / 'PART F — Phase 0 Source Reorganization for Maintainability'
stages = json.loads(STAGES.read_text(encoding='utf-8'))
chain = list(U)
units = [u for u in U if u['id'] != '18.1']
REV1 = '--rev1' in sys.argv
PREFIX, ROUND = ('claude/p18br-', 'the 18b revision 1 device re-check') if REV1 else ('claude/p18-', None)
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
        n = chain.index(u) + 1
        data = subprocess.check_output(['git', 'show', b + ':' + (P0_REL / 'l5r-character-sheet.html').as_posix()], cwd=REPO)
        assert hashlib.sha256(data).hexdigest() == stages[n]['sha256'], (b, 'not stage', n)
        print(git('push', '-u', 'origin', b + ':refs/heads/' + b))
        print('pushed', b, '-> https://' + alias(b) + '.l5r-character-sheet-creator.pages.dev/')
    sys.exit(0)

if git('status', '--porcelain', '--', P0_REL.as_posix(), STAGES.relative_to(REPO).as_posix()):
    raise SystemExit('Commit the build and stages first.')
head = git('rev-parse', 'HEAD')
tmp = Path(tempfile.mkdtemp(prefix='p18-previews-'))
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
            git('-c', 'core.autocrlf=false', 'commit', '-q', '-m', f"Phase 18 (Part H) preview for {ROUND or 'the ' + u['release'] + ' device round'}: units 18.1 to {u['id']} (later units taken off by their removers)\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>", cwd=wt)
        print(b, git('rev-parse', '--short', 'HEAD', cwd=wt), got[:12], '->', 'https://' + alias(b) + '.l5r-character-sheet-creator.pages.dev/')
    finally:
        git('worktree', 'remove', '--force', str(wt), check=False)
shutil.rmtree(tmp, ignore_errors=True)
