"""Combat rules read (step 1 after Phase 15): print printed pages of one of the owner's sourcebooks to stdout.

Never saves text from the books. Extraction goes to a temporary folder that is deleted on exit, and the pages are
printed only (the owner's ruling of 30 September 2026: rules content enters the project in our own words, never
verbatim). The owner's PDFs are opened read-only.

  python combat_pages.py BOOK_SUBSTRING FIRST [LAST] [--layout]   print printed pages FIRST..LAST (--layout keeps columns, for tables)
  python combat_pages.py BOOK_SUBSTRING --find WORD     list printed pages whose text contains WORD (no text printed)
  python combat_pages.py BOOK_SUBSTRING --around WORD [PAD] [FROM TO]   print PAD lines either side of each match

Printed page = PDF page + offset, from the Sourcebook Index's index.json (as resistance_passages.py does, Release 15a
G5 on branch claude/release-15a-a12). Books: %USERPROFILE%/OneDrive/Documents/L5R 4th edition books, or L5R_BOOKS.
Needs poppler's pdftotext."""
import json, os, re, shutil, subprocess, sys, tempfile

BOOKS = os.environ.get('L5R_BOOKS') or os.path.join(os.environ['USERPROFILE'], 'OneDrive', 'Documents', 'L5R 4th edition books')
EXE = shutil.which('pdftotext') or r'C:\Program Files\Git\mingw64\bin\pdftotext.exe'


def offsets():
    out, p = {}, os.path.dirname(os.path.abspath(__file__))
    for _ in range(8):
        p = os.path.dirname(p)
        cand = os.path.join(p, 'SOURCEBOOK INDEX — Page Map', 'index.json')
        if os.path.isfile(cand):
            def walk(o):
                if isinstance(o, dict):
                    if isinstance(o.get('printed_offset'), int):
                        for k in ('file', 'pdf_file', 'filename', 'path', 'pdf'):
                            if isinstance(o.get(k), str):
                                out[os.path.basename(o[k]).lower()] = o['printed_offset']
                    for v in o.values():
                        walk(v)
                elif isinstance(o, list):
                    for v in o:
                        walk(v)
            walk(json.load(open(cand, encoding='utf-8')))
            break
    return out


def main(argv):
    sub = argv[0].lower()
    files = sorted(f for f in os.listdir(BOOKS) if f.lower().endswith('.pdf') and sub in f.lower())
    if not files:
        sys.exit('no book matches ' + argv[0])
    f = files[0]
    off = offsets().get(f.lower(), 0)
    tmp = tempfile.mkdtemp(prefix='l5r-combat-')
    try:
        out = os.path.join(tmp, 'b.txt')
        if argv[1] == '--find':
            subprocess.run([EXE, '-enc', 'UTF-8', os.path.join(BOOKS, f), out], check=True, capture_output=True)
            pages = open(out, encoding='utf-8', errors='replace').read().split('\f')
            word = re.compile(argv[2], re.I)
            hits = [str(i + 1 + off) for i, t in enumerate(pages) if word.search(t)]
            print(f, 'offset', off, 'printed pages:', ' '.join(hits))
            return
        if argv[1] == '--around':
            # print a few lines either side of each match, for locating rules; skip pages outside an optional range
            subprocess.run([EXE, '-enc', 'UTF-8', os.path.join(BOOKS, f), out], check=True, capture_output=True)
            pages = open(out, encoding='utf-8', errors='replace').read().split('\f')
            word = re.compile(argv[2], re.I)
            pad = int(argv[3]) if len(argv) > 3 else 2
            lo = int(argv[4]) if len(argv) > 4 else -999
            hi = int(argv[5]) if len(argv) > 5 else 9999
            for i, t in enumerate(pages):
                pr = i + 1 + off
                if not (lo <= pr <= hi):
                    continue
                lines = [l for l in t.split('\n') if l.strip()]
                for j, l in enumerate(lines):
                    if word.search(l):
                        print('--- p.%d' % pr)
                        print('\n'.join(lines[max(0, j - pad):j + pad + 1]))
            return
        lay = ['-layout'] if '--layout' in argv else []
        argv = [a for a in argv if a != '--layout']
        first = int(argv[1]); last = int(argv[2]) if len(argv) > 2 else first
        subprocess.run([EXE] + lay + ['-enc', 'UTF-8', '-f', str(first - off), '-l', str(last - off), os.path.join(BOOKS, f), out], check=True, capture_output=True)
        for i, t in enumerate(open(out, encoding='utf-8', errors='replace').read().split('\f')):
            if t.strip():
                print('=== printed p.%d' % (first + i))
                print(re.sub(r'\n{3,}', '\n\n', t))
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


if __name__ == '__main__':
    main(sys.argv[1:])
