"""Phase 18 (Part H), starting equipment (step 3.5 after Phase 15): the units in build order, and the one tool that adds a unit's manifest entries
and seam block to the Phase 0 tree. Copied from Phase 17's units.py; unlike Release 15b's, the fragment and stylesheet text lives in the tree
itself (each unit's code is larger than a switch); this file holds the list and does the shared-file plumbing.
   python -X utf8 units.py list            the units, their files, markers and switches
   python -X utf8 units.py apply ID        add one unit's manifest entries (after the previous unit's, or after Phase 17's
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
PHASE = 'PART H — Phase 18 Starting Equipment'
PHASE_DIR = V / 'Part H — Sheet UI-UX' / PHASE
SEAM = P0 / 'src/sheet/210-test-seam-and-init.js'
MANIFEST = P0 / 'build/manifest.json'
STAGES = HERE / 'stages.json'
# What Phase 18 is built on: Phase 17 (release 17b) and Phase 0.7.1 as live, main 0a9ce0da (records 55ba6bab).
BASE = {'after': 'Phase 17 (release 17b) as live', 'js': 'src/sheet/209.9999999999999999999999214-feat-fight-kept.js',
        'css': 'src/css/1194-fight-kept.css',
        'sha256': 'bc6fff009a98606b7344d031ab0482c1d742de28fca744156c556c58d168ebdf'}

U = []


def unit(**k):
    k['cls'] = k['tag'].lower() + '-on'
    k['slug'] = k['slug'] if 'slug' in k else k['short'] + '-seam'
    U.append(k)


J = 'src/sheet/209.99999999999999999999993'
unit(id='18.1', folder='18.1 — The Outfit Reader', tag='OR181', switch='OUTFIT_READER_ENABLED', short='outfit-reader',
     js=J + '01-feat-outfit-reader.js', css=None,
     note='reads a School outfit into weapons, armour, money, choices and belongings', release='18a')
unit(id='18.2', folder='18.2 — Ashigaru and Riding Armour', tag='AT182', switch='MORE_ARMOUR_TYPES_ENABLED', short='more-armour-types',
     js=J + '02-feat-more-armour-types.js', css=None,
     note='Ashigaru and Riding armour as armour types with the book numbers', release='18a')
unit(id='18.3', folder='18.3 — The Outfit Where It Belongs', tag='OP183', switch='OUTFIT_PLACED_ENABLED', short='outfit-placed',
     js=J + '03-feat-outfit-placed.js', css=None,
     note='Apply School puts the outfit where it belongs: weapons and armour owned, nothing equipped, koku and zeni added', release='18a')
unit(id='18.4', folder='18.4 — The Outfit Step in the Wizard', tag='WO184', switch='WIZARD_OUTFIT_ENABLED', short='wizard-outfit',
     js=J + '04-feat-wizard-outfit.js', css='src/css/1214-wizard-outfit.css',
     note="the wizard's Outfit step: the outfit's choices, and where everything went", release='18a')
unit(id='18.5', folder='18.5 — Outfit Choices in the Check', tag='OC185', switch='OUTFIT_CHOICES_ENABLED', short='outfit-choices',
     js=J + '05-feat-outfit-choices.js', css='src/css/1215-outfit-choices.css',
     note='open outfit choices in the character check, with Choose outfit in Manage', release='18a')
unit(id='18.6', folder='18.6 — Sort My Outfit', tag='SO186', switch='SORT_OUTFIT_ENABLED', short='sort-outfit',
     js=J + '06-feat-sort-outfit.js', css='src/css/1216-sort-outfit.css',
     note='an older character: Sort my outfit from the check, nothing moves until Done', release='18a')
unit(id='18.7', folder='18.7 — Ruined City Survivor Follows the Outfit', tag='RS187', switch='SURVIVOR_OUTFIT_ENABLED', short='survivor-outfit',
     js=J + '07-feat-survivor-outfit.js', css=None,
     note='Ruined City Survivor marks outfit lines missing wherever they went', release='18a')
unit(id='18.11', folder='18.11 — The Add Weapon Window', tag='AW1811', switch='ADD_WEAPON_WINDOW_ENABLED', short='add-weapon-window',
     js=J + '11-feat-add-weapon-window.js', css='src/css/1217-add-weapon-window.css',
     note='+ Add Weapon opens a window: Search, a Skill list, then the weapons', release='18b')
unit(id='18.12', folder='18.12 — A Weapon of Your Own', tag='OW1812', switch='OWN_WEAPON_ENABLED', short='own-weapon',
     js=J + '12-feat-own-weapon.js', css='src/css/1217.5-own-weapon.css',
     note="Something else... at the foot of the Add weapon window: a weapon of your own", release='18b')
unit(id='18.13', folder="18.13 — Each Weapon's Facts on Its Row", tag='WF1813', switch='WEAPON_FACTS_ENABLED', short='weapon-facts',
     js=J + '13-feat-weapon-facts.js', css='src/css/1218-weapon-facts.css',
     note="each weapon's Attack, Damage, range and size on its row; its own rule in the Attack and Damage window", release='18b')
unit(id='18.14', folder='18.14 — Edit on Each Weapon', tag='EW1814', switch='EDIT_WEAPON_ENABLED', short='edit-weapon',
     js=J + '14-feat-edit-weapon.js', css='src/css/1218.5-edit-weapon.css',
     note='Edit on each weapon, as armour has', release='18b')
unit(id='18.15', folder='18.15 — One Weapons List', tag='WL1815', switch='ONE_WEAPON_LIST_ENABLED', short='one-weapon-list',
     js=J + '15-feat-one-weapon-list.js', css='src/css/1219-one-weapon-list.css',
     note='one weapons list on screen: the Weapons card is not drawn, its i moves to Weapons you own', release='18b')
unit(id='18.16', folder='18.16 — Buttons Beside the Name on Wider Screens', tag='BB1816', switch='BUTTONS_BESIDE_ENABLED', short='buttons-beside',
     js=J + '16-feat-buttons-beside.js', css='src/css/1220-buttons-beside.css',
     note="Edit, Equip and Remove beside the name from 768 px wide, in both lists; Armour you own's facts kept whole", release='18b')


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
    return f'    {{ "file": "{u[which]}", "note": "PART H PHASE {u["id"]} - Phase 18 (starting equipment) {u["id"]}, {u["note"]}" }},\n'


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
    """The manifest entry the next unit's file goes after: the latest earlier unit's file of that kind, or 17.14's."""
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
            assert digest == BASE['sha256'], f'the tree is not Phase 17 as live ({digest}); apply units in order'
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
