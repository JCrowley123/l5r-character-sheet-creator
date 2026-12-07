"""Release 15b group 5: which other releases' removers would find their own surface in a group 5 unit's files, and so
refuse while that unit is present (the dependency each such hit declares). Reads every qa/remove-phase.py under
Versions/ that has a SURFACE_RE and runs it over the nine units' fragments, as B18.1's surface-hits.log was made.
   python -X utf8 surface-hits.py > surface-hits.log"""
import importlib.util, re, sys
from pathlib import Path
from units import U, V, P0

files = {u['id']: [P0 / u['js'], P0 / u['css']] for u in U}
own = {Path(V, 'Part H — Sheet UI-UX', 'PART H — Phase 15 Implementation', 'Release 15b', u['folder'], 'qa', 'remove-phase.py').resolve(): u['id'] for u in U}
for remover in sorted(V.rglob('qa/remove-phase.py')):
    if any(part in ('originals', 'Old roadmaps', '00 Build History') for part in remover.parts):
        continue
    text = remover.read_text(encoding='utf-8', errors='replace')
    m = re.search(r'^SURFACE_RE\s*=\s*re\.compile\((r?"[^\n]*?"|r?\'[^\n]*?\')(?:,\s*([^)]*))?\)', text, re.M)
    if not m:
        continue
    try:
        rx = eval('re.compile(' + m.group(1) + (', ' + m.group(2) if m.group(2) else '') + ')', {'re': re})
    except Exception as e:
        print('UNREADABLE', remover.relative_to(V), e); continue
    for uid, fs in files.items():
        for f in fs:
            hits = sorted(set(h.group(0) for h in rx.finditer(f.read_text(encoding='utf-8'))))
            if hits:
                tag = 'OWN' if own.get(remover.resolve()) == uid else 'OTHER'
                print(tag, uid, f.name, '<-', remover.parent.parent.relative_to(V).as_posix(), hits)
