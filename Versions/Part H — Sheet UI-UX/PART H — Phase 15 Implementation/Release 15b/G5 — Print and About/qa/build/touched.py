"""Release 15b group 5: the suite harnesses that touch the print, the footer, the tab bar or the six screen sentences, read from group 4's frozen candidate list (the suite as group 4 went live, 228 leaves). From group 4's touched.py (list and pattern only).
   python -X utf8 touched.py            prints a regex for light-run.cjs and the list
A harness touches group 5 when its source prints (print media, page.pdf, the print events) or names the footer, the build line, the tab bar or its mon, or an element whose sentence B12.3 takes off the paper."""
import json, pathlib, re

HERE = pathlib.Path(__file__).resolve().parent
VERSIONS = next(p for p in HERE.parents if (p / 'BUILD-LEDGER.md').exists() and (p / 'CLAUDE.md').exists())
LIST = VERSIONS / 'Part H — Sheet UI-UX' / 'PART H — Phase 15 Implementation' / 'Release 15b' / 'G4 — Search Controls' / 'qa' / 'qualify' / 'candidate-list.json'
PATTERN = re.compile(r"media: *['\"]print|\.pdf\(|beforeprint|afterprint|@media print|buildStamp|footer\.note|clanMonColophon|clan-mon-colophon|car-tabbar|is4535-detail|hotei4536-note|ht7-note|wp-note-custom|addSchoolHint")


def moved(f):
    f = f.replace('\\', '/')
    i = f.find('/Versions/')
    return VERSIONS / f[i + len('/Versions/'):] if i >= 0 else pathlib.Path(f)


def touched():
    out = []
    for leaf in json.loads(LIST.read_text(encoding='utf-8'))['leaves']:
        p = moved(leaf['file'])
        try:
            text = p.read_text(encoding='utf-8')
        except OSError:
            continue
        if PATTERN.search(text):
            rel = p.relative_to(VERSIONS).as_posix()
            if rel not in out:
                out.append(rel)
    return out


if __name__ == '__main__':
    names = touched()
    # With the page-wide layout harness group 3's lesson asks for (Release 15a A03's compact-skills-harness.js).
    names.append('Part H — Sheet UI-UX/PART H — Phase 15 Implementation/Release 15a/A03 — Top-Aligned Columns and Compact Skill Cards/qa/compact-skills-harness.js')
    print('/Versions/(' + '|'.join(re.escape(n) for n in names) + ')$')
    for n in names:
        print('#', n)
