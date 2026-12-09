"""Release 15b B19.1: the suite harnesses that touch Search's page, read from group 5's frozen candidate list (group 4's script).
   python -X utf8 touched.py            prints a regex for light-run.cjs and the list
A harness touches Search when its source names Search's page, its filters, its box or the Characters screen's panel."""
import json, pathlib, re

HERE = pathlib.Path(__file__).resolve().parent
VERSIONS = next(p for p in HERE.parents if (p / 'BUILD-LEDGER.md').exists() and (p / 'CLAUDE.md').exists())
LIST = VERSIONS / 'Part H — Sheet UI-UX' / 'PART H — Phase 15 Implementation' / 'Release 15b' / 'G5 — Print and About' / 'qa' / 'qualify' / 'candidate-list.json'
PATTERN = re.compile(r's14-|SEARCHPAGE14|s141|FACETPAGE141|#s14Input|cl11-panel|SEARCHFOCUS')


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
