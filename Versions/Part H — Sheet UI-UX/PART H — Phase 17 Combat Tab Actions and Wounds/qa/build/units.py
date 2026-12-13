"""Phase 17 (Part H), the Combat tab: actions and wounds (step 3 after Phase 15): the units in build order, and the one tool that adds a unit's manifest entries
and seam block to the Phase 0 tree. Unlike Release 15b's units.py, the fragment and stylesheet text lives in the tree
itself (each unit's code is larger than a switch); this file holds the list and does the shared-file plumbing.
   python -X utf8 units.py list            the units, their files, markers and switches
   python -X utf8 units.py apply ID        add one unit's manifest entries (after the previous unit's, or after Phase 16's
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
PHASE = 'PART H — Phase 17 Combat Tab Actions and Wounds'
PHASE_DIR = V / 'Part H — Sheet UI-UX' / PHASE
SEAM = P0 / 'src/sheet/210-test-seam-and-init.js'
MANIFEST = P0 / 'build/manifest.json'
STAGES = HERE / 'stages.json'
# What Phase 17 is built on: Phase 16 (step 2 after Phase 15, the stats header) as live, main 6777ad8a (records d8a579c1).
BASE = {'after': 'Phase 16 (step 2 after Phase 15, as live)', 'js': 'src/sheet/209.99999999999999999999991-feat-character-picture.js',
        'css': 'src/css/1181-character-picture.css',
        'sha256': '3d01ae23de51464317c8c7412496b9afa35b4d3ba2c056f0a31cb757a110fdc5'}

U = []


def unit(**k):
    k['cls'] = k['tag'].lower() + '-on'
    k['slug'] = k['slug'] if 'slug' in k else k['short'] + '-seam'
    U.append(k)


J = 'src/sheet/209.99999999999999999999992'
unit(id='17.1', folder='17.1 — The Actions Card', tag='AC171', switch='ACTIONS_CARD_ENABLED', short='actions-card',
     js=J + '01-feat-actions-card.js', css='src/css/1182-actions-card.css',
     note='one Actions card on the Combat page: your weapons, Skills, Guard and the Void spends, by kind of action', release='17a')
unit(id='17.2', folder='17.2 — Spells in the List', tag='SP172', switch='SPELLS_IN_LIST_ENABLED', short='spells-in-list',
     js=J + '02-feat-spells-in-list.js', css=None,
     note="a caster's spells in the Actions card, each with Cast", release='17a')
unit(id='17.3', folder='17.3 — Kata and Kiho in the List', tag='KK173', switch='KATA_KIHO_IN_LIST_ENABLED', short='kata-kiho-in-list',
     js=J + '03-feat-kata-kiho-in-list.js', css='src/css/1184-kata-kiho-in-list.css',
     note='Kata (Simple, Activate) and Kiho (Free, Use) in the Actions card', release='17a')
unit(id='17.4', folder='17.4 — Move', tag='MV174', switch='MOVE_IN_LIST_ENABLED', short='move-in-list',
     js=J + '04-feat-move-in-list.js', css=None,
     note='Free and Simple Move with your distances (audit question 9)', release='17a')
unit(id='17.5', folder='17.5 — Owned and Equipped', tag='OE175', switch='OWNED_EQUIPPED_ENABLED', short='owned-equipped',
     js=J + '05-feat-owned-equipped.js', css='src/css/1185-owned-equipped.css',
     note='the Equipment page shows what you own and what you have equipped; only equipped weapons reach Combat', release='17a')
unit(id='17.6', folder='17.6 — Hand Slots', tag='HS176', switch='HAND_SLOTS_ENABLED', short='hand-slots',
     js=J + '06-feat-hand-slots.js', css='src/css/1186-hand-slots.css',
     note='Main hand and Off hand slots decide what you hold; a bow takes both hands', release='17a')
unit(id='17.7', folder='17.7 — Armour With a Type', tag='AR177', switch='ARMOUR_TYPE_ENABLED', short='armour-type',
     js=J + '07-feat-armour-type.js', css='src/css/1187-armour-type.css',
     note='armour you own has a type (Light, Heavy, Other) and the sheet applies it (audit question 8)', release='17a')
unit(id='17.8', folder='17.8 — Raises Before the Roll', tag='RA178', switch='RAISES_ENABLED', short='raises',
     js=J + '08-feat-raises.js', css='src/css/1188-raises.css',
     note="Raises and manoeuvres chosen in a weapon attack's roll window, capped by the Void Ring", release='17a')
unit(id='17.9', folder='17.9 — Hit or Miss', tag='HM179', switch='HIT_OR_MISS_ENABLED', short='hit-or-miss',
     js=J + '09-feat-hit-or-miss.js', css='src/css/1189-hit-or-miss.css',
     note='the attack result: called Raises shown under the total, then Hit (rolls damage) or Miss', release='17a')
unit(id='17.10', folder='17.10 — Ranged in the List', tag='RG1710', switch='RANGED_IN_LIST_ENABLED', short='ranged-in-list',
     js=J + '10-feat-ranged-in-list.js', css=None,
     note="a bow's arrows in the Actions card, greyed in Full Attack with the reason", release='17a')
unit(id='17.11', folder='17.11 — The Wounds Window', tag='WD1711', switch='WOUNDS_WINDOW_ENABLED', short='wounds-window',
     js=J + '11-feat-wounds-window.js', css='src/css/1191-wounds-window.css',
     note='a Wounds window: Take damage (Reduction off, Void offered) and Heal (a night\'s rest shown)', release='17b')
unit(id='17.12', folder='17.12 — The Wound Log', tag='WL1712', switch='WOUND_LOG_ENABLED', short='wound-log',
     js=J + '12-feat-wound-log.js', css='src/css/1192-wound-log.css',
     note='a wound log with Undo for the latest entry, cleared at no Wounds, at most 10 entries', release='17b')
unit(id='17.13', folder='17.13 — Rest', tag='RS1713', switch='REST_ENABLED', short='rest',
     js=J + '13-feat-rest.js', css='src/css/1193-rest.css',
     note='Rest in the header with a campfire; its window shows what a rest brings back; greyed in a fight', release='17b')
unit(id='17.14', folder='17.14 — The Fight Kept', tag='FK1714', switch='FIGHT_KEPT_ENABLED', short='fight-kept',
     js=J + '14-feat-fight-kept.js', css='src/css/1194-fight-kept.css',
     note='your fight kept if the app closes or the page reloads', release='17b')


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
    return f'    {{ "file": "{u[which]}", "note": "PART H PHASE {u["id"]} - Phase 17 (Combat tab) {u["id"]}, {u["note"]}" }},\n'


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
    """The manifest entry the next unit's file goes after: the latest earlier unit's file of that kind, or 16.9's."""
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
            assert digest == BASE['sha256'], f'the tree is not Phase 16 as live ({digest}); apply units in order'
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
