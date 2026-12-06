"""Release 15b group 4, the check-8 fix card (6 December 2026): scratch pages for the card's "After" pictures.
   python -X utf8 make_after.py <group build> <out.html> [--no-scroll] [--no-focus] [--clear]
<group build> is the group's page, 8968c117...f384 (B08.1's commit 592b9489). The live tree is never touched, and
nothing here is a build: each page is that build with B19's input listener (PART H PHASE 15.2.15) changed in place.

The two faults, from the owner's check-8 comment and qa/probe-check8.out:
- Scroll: typing in the bar's box leaves Search where it was scrolled, so the results can open part way down or at
  their end. Fix: after the text changes, Search goes to its top (the box stays in view in the bar).
- Focus: in an entry, Phase 14 hides its own box; B19 shows it in the bar. Phase 14's own input listener draws the
  page with the entry still open, which hides the focused box for a moment, and the browser takes focus off it: only
  the first letter goes in. Fix: from an entry, a capturing listener on the bar leaves the entry first, through the
  entry's own Back, keeping the typed text and the caret, so Phase 14's listener then draws the results.
  Leaving through the entry's Back (not SEARCHPAGE14.open) keeps the list's filters, as typing on the list does;
  --clear clears them as today (the filters card's other answer).
Flags: --no-scroll leaves the scroll as today; --no-focus leaves the focus as today."""
import hashlib, pathlib, sys

args = sys.argv[1:]
flags = {a for a in args if a.startswith('--')}
assert flags <= {'--no-scroll', '--no-focus', '--clear'}, flags
args = [a for a in args if not a.startswith('--')]
src, out = pathlib.Path(args[0]), pathlib.Path(args[1])
raw = src.read_bytes()
assert hashlib.sha256(raw).hexdigest() == '8968c11794d2b10df57ef6403ebfda15b80ff03efa8da4e90a788ba04228f384', 'not the group build'
text = raw.decode('utf-8')

OLD = ("        input.addEventListener('input', function(){\n"
       "          const st = SEARCHPAGE14.state();\n"
       "          if(st.detailId) SEARCHPAGE14.open({category: st.category, text: input.value});\n"
       "        });\n")
CLEAR = "          if(typeof FACETPAGE141 === 'object' && FACETPAGE141 && typeof FACETPAGE141.clear === 'function') FACETPAGE141.clear();\n"
CAPTURE = ("        bar.addEventListener('input', function(e){\n"
           "          if(e.target !== input || !SEARCHPAGE14.state().detailId) return;\n"
           "          const b = q('.s14-detail [data-s14=\"back\"]');\n"
           "          if(!b) return;\n"
           "          const v = input.value, s = input.selectionStart, t = input.selectionEnd;\n"
           "          b.click();\n"
           "          if(input.value !== v){ input.value = v; try { input.setSelectionRange(s, t); } catch(x){} }\n"
           + (CLEAR if '--clear' in flags else '') +
           "        }, true);\n")
SCROLL = ("        input.addEventListener('input', function(){\n"
          "          const st = SEARCHPAGE14.state();\n"
          "          const top = function(){ if(scroller) scroller.scrollTop = 0; };\n"
          "          if(st.detailId) Promise.resolve(SEARCHPAGE14.open({category: st.category, text: input.value})).then(top);\n"
          "          top();\n"
          "        });\n")
# open() is asynchronous and showing the Search tab restores the list's place, so where it is still used (no Back in
# the entry, or the focus fix left out) the top is set again once it has finished.
NEW = ('' if '--no-focus' in flags else CAPTURE) + (OLD if '--no-scroll' in flags else SCROLL)
assert text.count(OLD) == 1, text.count(OLD)
out.write_bytes(text.replace(OLD, NEW).encode('utf-8'))
print(out.name, out.stat().st_size, hashlib.sha256(out.read_bytes()).hexdigest())
