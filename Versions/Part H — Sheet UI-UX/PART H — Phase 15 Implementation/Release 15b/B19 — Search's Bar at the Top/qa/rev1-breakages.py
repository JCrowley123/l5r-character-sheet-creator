"""Release 15b B19 revision 1 (6 December 2026): deliberate breakages of the revision build, each undoing one part.
   python -X utf8 rev1-breakages.py <revision build> <out folder>
Writes three scratch pages (the out folder must be outside the repository):
  no-capture.html  the capturing listener that leaves an entry through its Back is gone (the focus fix, and with it the
                   filters kept): SB-TYPE-FROM-ENTRY-EVERY-LETTER-* and SB-TYPE-FROM-ENTRY-KEEPS-FILTERS-PHONE must fail.
  no-top.html      the results are no longer set at their top: SB-TYPE-*-AT-TOP-* must fail.
  clears.html      leaving an entry clears the list's filters (the card's other answer, as make_after.py --clear):
                   SB-TYPE-FROM-ENTRY-KEEPS-FILTERS-PHONE must fail.
Each asserts the revision build's hash and changes exactly one block."""
import hashlib, pathlib, sys

src, out = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
raw = src.read_bytes()
assert hashlib.sha256(raw).hexdigest() == '099e504170b56f6c1d93fd021069e7188d846213a9fe8fb121cee127ce1424fb', 'not the revision build'
text = raw.decode('utf-8')

CAPTURE_START = "        bar.addEventListener('input', function(e){\n"
CAPTURE_END = "        }, true);\n"
assert text.count(CAPTURE_START) == 1
a = text.index(CAPTURE_START)
z = text.index(CAPTURE_END, a) + len(CAPTURE_END)
assert 'b.click();' in text[a:z] and z - a < 600

TOP_OLD = ("          if(st.detailId) Promise.resolve(SEARCHPAGE14.open({category: st.category, text: input.value})).then(top);\n"
           "          top();\n")
TOP_NEW = "          if(st.detailId) SEARCHPAGE14.open({category: st.category, text: input.value});\n"
assert text.count(TOP_OLD) == 1

CLEAR_AT = "          b.click();\n          if(input.value !== v)"
CLEAR = ("          b.click();\n"
         "          if(typeof FACETPAGE141 === 'object' && FACETPAGE141 && typeof FACETPAGE141.clear === 'function') FACETPAGE141.clear();\n"
         "          if(input.value !== v)")
assert text.count(CLEAR_AT) == 1

pages = {'no-capture.html': text[:a] + text[z:],
         'no-top.html': text.replace(TOP_OLD, TOP_NEW),
         'clears.html': text.replace(CLEAR_AT, CLEAR)}
out.mkdir(parents=True, exist_ok=True)
for name, t in pages.items():
    data = t.encode('utf-8')
    (out / name).write_bytes(data)
    print(name, len(data), hashlib.sha256(data).hexdigest())
