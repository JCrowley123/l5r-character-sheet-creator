"""Scratch feasibility copy of B18.2's harness at the FAILED-CHAIN version (e37037fa), with only H.stay changed to read each
i's left edge against its own carousel page's left edge (and the page each i is on). Not a record."""
import subprocess
from pathlib import Path
ROOT = Path(r'C:\Users\jcrow\l5r-character-sheet-creator\.claude\worktrees\affectionate-chebyshev-7353d2')
B = ROOT / 'Versions/Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15b/B18.2 — The i at the End of Its Row/qa'
S = Path(r'C:\Users\jcrow\AppData\Local\Temp\claude\s\120938331254\scratchpad')
s = subprocess.check_output(['git', 'show', 'e37037fa:' + (B / 'info-row-end-harness.js').relative_to(ROOT).as_posix()], cwd=ROOT).decode('utf-8')
s = s.replace("require('./expected-checks.json')", "require(" + repr(str(B / 'expected-checks.json')) + ")")
s = s.replace("require('../../B18 — One Name per Button Job/qa/inventory/fixtures.cjs')",
              "require(" + repr(str(B.parent.parent / 'B18 — One Name per Button Job/qa/inventory/fixtures.cjs')) + ")")
old = """  H.stay = () => ({skills: Array.from(document.querySelectorAll('#skillsBody .sk-info-btn')).slice(0, 3).map(b => Math.round(b.getBoundingClientRect().left)),
    anc: (() => { const b = document.getElementById('anc48Info'); return b ? Math.round(b.getBoundingClientRect().left) : null; })(),
    tie: H.tie()});"""
new = """  H.onPage = b => { const p = b.closest('#carTrack > *'); return p ? Math.round(b.getBoundingClientRect().left - p.getBoundingClientRect().left) : null; };
  H.stay = () => ({skills: Array.from(document.querySelectorAll('#skillsBody .sk-info-btn')).slice(0, 3).map(b => H.onPage(b)),
    anc: (() => { const b = document.getElementById('anc48Info'); return b ? H.onPage(b) : null; })(),
    tie: H.tie()});"""
assert s.count(old) == 1
s = s.replace(old, new)
# Print the readings even when the check passes.
old2 = "        return [same(off, on) && on.skills.length === 3 && on.anc !== null && !!on.tie, {off, on}];"
assert s.count(old2) == 1
s = s.replace(old2, "        console.log('READ ' + JSON.stringify({off, on}));\n" + old2)
(S / 'ie-debug3.cjs').write_text(s, encoding='utf-8')
print('written')
