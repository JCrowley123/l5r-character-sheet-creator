"""Phase 16 (Part H), the stats header: the units in build order, and the one tool that adds a unit's manifest entries
and seam block to the Phase 0 tree. Unlike Release 15b's units.py, the fragment and stylesheet text lives in the tree
itself (each unit's code is larger than a switch); this file holds the list and does the shared-file plumbing.
   python -X utf8 units.py list            the units, their files, markers and switches
   python -X utf8 units.py apply ID        add one unit's manifest entries (after the previous unit's, or after B19.1's
                                           for the first) and its guarded seam block (before the Init line), then
                                           rebuild, pin the manifest's expect_sha256, verify, and record the stage
   python -X utf8 units.py stages          print stages.json
Refuses a unit whose fragment is missing, or whose entries are already in the manifest. Never removes anything (each
unit's qa/remove-phase.py does that)."""
from __future__ import annotations

import hashlib
import json
import re
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent


def versions() -> Path:
    for d in HERE.parents:
        if (d / 'BUILD-LEDGER.md').is_file() and (d / 'CLAUDE.md').is_file():
            return d
    raise SystemExit('cannot find Versions/')


V = versions()
P0 = V / 'Part F — Cross-Platform Delivery' / 'PART F — Phase 0 Source Reorganization for Maintainability'
PHASE = 'PART H — Phase 16 Stats Header'
PHASE_DIR = V / 'Part H — Sheet UI-UX' / PHASE
SEAM = P0 / 'src/sheet/210-test-seam-and-init.js'
MANIFEST = P0 / 'build/manifest.json'
STAGES = HERE / 'stages.json'
# What Phase 16 is built on: step 1 after Phase 15 (B19.1) as live, main 4ccaa838.
BASE = {'after': 'B19.1 (step 1 after Phase 15, as live)', 'js': 'src/sheet/209.9999999999999999999989-feat-search-keeps-pace.js',
        'css': 'src/css/1173-no-tab-bar-mon.css',
        'sha256': '33ac9cd3b2fbc80e8df1d87564e907c103faa6e14b603611bea31f803f2110ea'}

U = []


def unit(**k):
    k['cls'] = k['tag'].lower() + '-on'
    k['slug'] = k['slug'] if 'slug' in k else k['short'] + '-seam'
    U.append(k)


unit(id='16.1', folder='16.1 — Your Stats Under Your Name', tag='SH161', switch='STATS_HEADER_ENABLED', short='stats-header',
     js='src/sheet/209.9999999999999999999991-feat-stats-header.js', css='src/css/1174-stats-header.css',
     note='your key stats under your name on every page (phone and laptop)', release='16a')
unit(id='16.2', folder='16.2 — Tap a Stat to Reach Its Card', tag='TS162', switch='STAT_TAP_ENABLED', short='stat-tap',
     js='src/sheet/209.9999999999999999999992-feat-stat-tap.js', css='src/css/1175-stat-tap.css',
     note='tap a stat in the header to reach its card', release='16a')
unit(id='16.3', folder='16.3 — Quick Access Goes', tag='QG163', switch='QUICK_ACCESS_GONE_ENABLED', short='quick-access-goes',
     js='src/sheet/209.9999999999999999999993-feat-quick-access-goes.js', css='src/css/1176-quick-access-goes.css',
     note='Quick Access leaves the screen while the header shows the same', release='16a')
unit(id='16.4', folder='16.4 — In a Fight', tag='IF164', switch='FIGHT_LINE_ENABLED', short='fight-line',
     js='src/sheet/209.9999999999999999999994-feat-fight-line.js', css='src/css/1177-fight-line.css',
     note='in a fight, the header adds the Round and your Stance', release='16a')
unit(id='16.5', folder="16.5 — The Combat i's at the End of Their Headings", tag='CE165', switch='COMBAT_I_AT_END_ENABLED',
     short='combat-i-end', js='src/sheet/209.9999999999999999999995-feat-combat-i-end.js', css='src/css/1178-combat-i-end.css',
     note="Armor & TN's and Weapons' i at the right end of their headings", release='16a')
unit(id='16.6', folder='16.6 — One Stance i', tag='SI166', switch='ONE_STANCE_I_ENABLED', short='one-stance-i',
     js='src/sheet/209.9999999999999999999996-feat-one-stance-i.js', css='src/css/1179-one-stance-i.css',
     note='one i on the Stance heading, one window for all five stances', release='16a')
unit(id='16.7', folder='16.7 — Wounds Leave Initiative Alone', tag='WI167', switch='INITIATIVE_WITHOUT_WOUNDS_ENABLED',
     short='initiative-without-wounds', js='src/sheet/209.9999999999999999999997-feat-initiative-without-wounds.js', css=None,
     note='wound penalties no longer lower Initiative rolls (audit question 2, option 1)', release='16a')
unit(id='16.8', folder='16.8 — Always-On Initiative Bonuses', tag='IB168', switch='INITIATIVE_BONUSES_ENABLED',
     short='initiative-bonuses', js='src/sheet/209.9999999999999999999998-feat-initiative-bonuses.js',
     css='src/css/1180-initiative-bonuses.css',
     note='the always-on Initiative bonuses the sheet can see (audit question 7, option 1)', release='16a')
unit(id='16.10', folder='16.10 — Save in the Menu', tag='SV1610', switch='SAVE_IN_MENU_ENABLED', short='save-in-menu',
     seam_more="  // A test page's load through this seam ends the blank first sheet, as a real load does: the seam keeps the applyData\n  // that existed before this unit wrapped it during init() (qualification correction, 11 December 2026).\n  if(typeof SV1610 === 'object' && SV1610 && typeof window.__L5R_TEST__.applyData === 'function'){\n    const sv1610SeamApply = window.__L5R_TEST__.applyData;\n    window.__L5R_TEST__.applyData = function(){ SV1610.fresh = false; clearTimeout(SV1610.timer); return sv1610SeamApply.apply(this, arguments); };\n  }\n",
     js='src/sheet/209.9999999999999999999999-feat-save-in-menu.js', css=None,
     note='Save at the top of the ⋯ menu; a first blank sheet saves itself; the seal stamps on every save (device-round fixes board)',
     release='16a')
unit(id='16.9', folder='16.9 — The Character Picture', tag='CP169', switch='CHARACTER_PICTURE_ENABLED',
     short='character-picture', js='src/sheet/209.99999999999999999999991-feat-character-picture.js',
     css='src/css/1181-character-picture.css',
     note='a picture of your character, shown only once chosen (its own release)', release='16b')


def by_id(uid):
    for u in U:
        if u['id'] == uid:
            return u
    raise SystemExit(f'no unit {uid}')


def files(u):
    return [f for f in (u['css'], u['js']) if f]


def seam_block(u) -> str:
    return (f"  // PART H PHASE {u['id']} BEGIN {u['slug']}\n"
            f"  if(typeof {u['tag']} === 'object' && {u['tag']}) Object.assign(window.__L5R_TEST__, {{{u['tag']}, {u['switch']}}});\n"
            + u.get('seam_more', '') +
            f"  // END {u['tag']} {u['slug']}\n")


def manifest_line(u, which) -> str:
    return f'    {{ "file": "{u[which]}", "note": "PART H PHASE {u["id"]} - Phase 16 (stats header) {u["id"]}, {u["note"]}" }},\n'


def sha(path: Path):
    data = path.read_bytes()
    return hashlib.sha256(data).hexdigest(), len(data)


def rebuild():
    out = P0 / 'l5r-character-sheet.html'
    r = subprocess.run([sys.executable, str(P0 / 'build/recombine.py')], capture_output=True, text=True, encoding='utf-8')
    if r.returncode not in (0, 1):
        raise SystemExit(r.stdout + r.stderr)
    digest, size = sha(out)
    text = MANIFEST.read_bytes().decode('utf-8')
    text, n = re.subn(r'("expect_sha256"\s*:\s*")[0-9a-f]{64}(")', lambda m: m.group(1) + digest + m.group(2), text)
    assert n == 1
    MANIFEST.write_bytes(text.encode('utf-8'))
    r = subprocess.run([sys.executable, str(P0 / 'build/recombine.py'), '--verify'], capture_output=True, text=True, encoding='utf-8')
    assert r.returncode == 0 and 'BYTE-IDENTICAL' in r.stdout, r.stdout + r.stderr
    return digest, size


def previous(u):
    i = U.index(u)
    for p in reversed(U[:i]):
        return p
    return None


def last_present(which):
    """The manifest entry the next unit's file goes after: the latest earlier unit's file of that kind, or B19.1's."""
    text = MANIFEST.read_bytes().decode('utf-8')
    found = BASE[which]
    for u in U:
        if u[which] and f'"file": "{u[which]}"' in text:
            found = u[which]
    return found


def add(u):
    for rel in files(u):
        assert (P0 / rel).is_file(), f'{rel} is missing: write the unit first'
    text = MANIFEST.read_bytes().decode('utf-8')
    for rel in files(u):
        assert f'"file": "{rel}"' not in text, f'{rel} is in the manifest already'
    lines = text.splitlines(keepends=True)
    for which in ('css', 'js'):
        if not u[which]:
            continue
        after = last_present(which)
        idx = [i for i, l in enumerate(lines) if f'"file": "{after}"' in l]
        assert len(idx) == 1, after
        lines.insert(idx[0] + 1, manifest_line(u, which))
    MANIFEST.write_bytes(''.join(lines).encode('utf-8'))
    seam = SEAM.read_bytes().decode('utf-8')
    anchor = '  // ---------- Init ----------\n'
    assert seam.count(anchor) == 1
    assert f"BEGIN {u['slug']}\n" not in seam
    seam = seam.replace(anchor, seam_block(u) + anchor)
    SEAM.write_bytes(seam.encode('utf-8'))


def main():
    cmd = sys.argv[1] if len(sys.argv) > 1 else 'list'
    if cmd == 'list':
        for u in U:
            print(u['id'], u['tag'], u['switch'], u['js'], u['css'], u['release'], sep=' | ')
        return
    if cmd == 'stages':
        print(STAGES.read_text(encoding='utf-8') if STAGES.is_file() else '[]')
        return
    if cmd == 'rebuild':
        # After editing a unit's own files while building: rebuild and pin (stages are re-derived by removal later).
        print(*rebuild())
        return
    if cmd == 'apply':
        u = by_id(sys.argv[2])
        stages = json.loads(STAGES.read_text(encoding='utf-8')) if STAGES.is_file() else []
        if not stages:
            digest, size = sha(P0 / 'l5r-character-sheet.html')
            assert digest == BASE['sha256'], f'the tree is not B19.1 as live ({digest}); apply units in order'
            stages.append({'stage': 0, 'after': BASE['after'], 'sha256': digest, 'bytes': size})
        add(u)
        digest, size = rebuild()
        stages.append({'stage': len(stages), 'after': u['id'], 'marker': 'PART H PHASE ' + u['id'], 'sha256': digest, 'bytes': size})
        STAGES.write_bytes((json.dumps(stages, indent=1, ensure_ascii=False) + '\n').encode('utf-8'))
        print(u['id'], digest, size)
        return
    raise SystemExit(__doc__)


if __name__ == '__main__':
    main()
