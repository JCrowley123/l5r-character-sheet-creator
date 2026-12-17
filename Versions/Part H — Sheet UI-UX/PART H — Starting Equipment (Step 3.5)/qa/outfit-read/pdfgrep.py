"""Search a PDF's text page by page for terms; print page numbers and short context. Usage: pdfgrep.py <pdf> <term> [<term>...]"""
import re
import sys

import pypdf

pdf, terms = sys.argv[1], sys.argv[2:]
r = pypdf.PdfReader(pdf)
for i, page in enumerate(r.pages):
    try:
        t = page.extract_text() or ''
    except Exception as e:  # noqa: BLE001
        continue
    flat = re.sub(r'\s+', ' ', t)
    for term in terms:
        for m in re.finditer(term, flat, re.I):
            s = max(0, m.start() - 90)
            print(f'PDF p.{i + 1} [{term}]: ...{flat[s:m.end() + 140]}...')
