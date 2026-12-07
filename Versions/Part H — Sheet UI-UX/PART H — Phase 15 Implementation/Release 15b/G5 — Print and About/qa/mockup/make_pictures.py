"""Release 15b group 5: turns cards.cjs's PDFs into the board's paper pictures, and measures the prints.
   python -X utf8 make_pictures.py <cards folder>
Each paper figure in cards.json names a PDF and a crop:
  frame        the part of the page inside the magenta frame cards.cjs drew, cut from the unframed print of the same page;
  page:<text>  the whole first page whose text contains <text>;
  pages        every page side by side, numbered (for the cards about page breaks);
  last         the last page, down to its last printed line.
Pages are drawn at 2x (A4 = 1191 x 1684 px). Writes pictures.json: the picture for each figure, the page count of every
PDF, whether the phone's print matches the laptop's page for page, how much today's print is shrunk, and the words that print today but not with every
change at once (the keep card's check). Reads the PDFs only."""
import json, pathlib, re, sys
import pypdfium2 as pdfium
from PIL import Image, ImageDraw, ImageFont

src = pathlib.Path(sys.argv[1])
R = json.loads((src / 'cards.json').read_text(encoding='utf-8'))
SCALE = 2
cache = {}


def doc(name):
    if name not in cache:
        d = pdfium.PdfDocument(str(src / name))
        pages = []
        for i in range(len(d)):
            pg = d[i]
            pages.append({'img': pg.render(scale=SCALE).to_pil().convert('RGB'), 'text': pg.get_textpage().get_text_range()})
        cache[name] = pages
    return cache[name]


def bbox(img, test):
    w, h = img.size
    px = img.load()
    xs, ys = [], []
    for y in range(0, h, 2):
        for x in range(0, w, 2):
            if test(px[x, y]):
                xs.append(x); ys.append(y)
    return (min(xs), min(ys), max(xs), max(ys)) if xs else None


magenta = lambda p: p[0] > 200 and p[1] < 90 and p[2] > 200


def ink_bottom(img):
    g = img.convert('L'); w, h = g.size; px = g.load()
    for y in range(h - 1, -1, -1):
        if any(px[x, y] < 235 for x in range(0, w, 3)):
            return y
    return 0


def contact(pages, out):
    tw = 300; th = round(tw * pages[0]['img'].height / pages[0]['img'].width); gap = 24; per = 4
    rows = (len(pages) + per - 1) // per
    sheet = Image.new('RGB', (per * tw + (per + 1) * gap, rows * (th + 34) + (rows + 1) * gap - 10), (236, 232, 224))
    d = ImageDraw.Draw(sheet)
    try:
        font = ImageFont.truetype('arial.ttf', 22)
    except OSError:
        font = ImageFont.load_default()
    for i, p in enumerate(pages):
        r, c = divmod(i, per)
        x = gap + c * (tw + gap); y = gap + r * (th + 34 + gap)
        t = p['img'].resize((tw, th), Image.LANCZOS)
        sheet.paste(t, (x, y + 30))
        d.rectangle([x - 1, y + 29, x + tw, y + 30 + th], outline=(150, 140, 125))
        d.text((x, y), f'Page {i + 1}', fill=(60, 52, 44), font=font)
    sheet.save(out)


pics = {}
for card, c in R['cards'].items():
    for pl in c['places']:
        for f in pl['figs']:
            if 'pdf' not in f:
                continue
            pages = doc(f['pdf'])
            stem = pathlib.Path(f['pdf']).stem
            crop = f['crop']
            if crop == 'frame':
                hits = [(i, bbox(p['img'], magenta)) for i, p in enumerate(pages)]
                hits = [(i, b) for i, b in hits if b]
                assert len(hits) == 1, (f['pdf'], [h[0] for h in hits])
                i, (x0, y0, x1, y1) = hits[0]
                clean = doc(f['pdf'].replace('.pdf', '.clean.pdf'))[i]['img']
                m = 14
                img = clean.crop((max(0, x0 - m), max(0, y0 - m), min(clean.width, x1 + m), min(clean.height, y1 + m)))
                name = f'{stem}.png'; img.save(src / name)
                pics[f['pdf']] = {'file': name, 'page': i + 1}
            elif crop.startswith('page:'):
                want = crop[5:]
                i = next(i for i, p in enumerate(pages) if want in p['text'])
                name = f'{stem}-p{i + 1}.png'; pages[i]['img'].save(src / name)
                pics[f['pdf']] = {'file': name, 'page': i + 1}
            elif crop == 'pages':
                name = f'{stem}-pages.png'; contact(pages, src / name)
                pics[f['pdf'] + '#pages'] = {'file': name, 'pages': len(pages)}
            elif crop == 'last':
                img = pages[-1]['img']; b = ink_bottom(img)
                name = f'{stem}-last.png'; img.crop((0, 0, img.width, min(img.height, b + 90))).save(src / name)
                pics[f['pdf']] = {'file': name, 'page': len(pages)}
            f['file'] = pics.get(f['pdf'] + ('#pages' if crop == 'pages' else ''))['file']

counts = {p.name: len(doc(p.name)) for p in sorted(src.glob('*.pdf')) if not p.name.endswith('.clean.pdf')}
same = counts['now.pdf'] == counts['now-phone.pdf'] and all(a['text'] == b['text'] for a, b in zip(doc('now.pdf'), doc('now-phone.pdf')))
ink = {n: [round(ink_bottom(p['img']) / p['img'].height, 3) for p in doc(n)] for n in ('now.pdf', 'b12flow-after.pdf', 'b12keep-after.pdf')}
# How much the browser shrinks the whole print to fit today's too-wide Rings row. The boxes still fill the page (the
# browser lays the page out wider, then scales it down), so the measure is the printed width of the same heading,
# today against the Rings change alone, which leaves everything else as it is.
def heading_width(name, text='Techniques, Kata & Spells'):
    d = pdfium.PdfDocument(str(src / name))
    for i in range(len(d)):
        tp = d[i].get_textpage(); hit = tp.search(text).get_next()
        if hit:
            first, n = hit
            return round(tp.get_charbox(first + n - 1)[2] - tp.get_charbox(first)[0], 2)
    raise SystemExit(f'{text} not found in {name}')


scale = {'now': heading_width('now.pdf'), 'ringsAfter': heading_width('b12rings-rings-after.pdf'), 'allAfter': heading_width('b12keep-after.pdf')}
scale['ratio'] = round(scale['now'] / scale['ringsAfter'], 3)


def words(name):
    return re.findall(r"[\w’'+−\-/()]+", ' '.join(p['text'] for p in doc(name)))


from collections import Counter
now_w, all_w = Counter(words('now.pdf')), Counter(words('b12keep-after.pdf'))
only_now = {w: n - all_w.get(w, 0) for w, n in now_w.items() if n > all_w.get(w, 0)}
only_after = {w: n - now_w.get(w, 0) for w, n in all_w.items() if n > now_w.get(w, 0)}
out = {'counts': counts, 'phoneSameAsLaptop': same, 'inkBottom': ink, 'onlyNow': only_now, 'onlyAfter': only_after, 'printScale': scale, 'pictures': pics}
(src / 'pictures.json').write_text(json.dumps(out, ensure_ascii=False, indent=1) + '\n', encoding='utf-8', newline='\n')
(src / 'cards.json').write_text(json.dumps(R, ensure_ascii=False, indent=1) + '\n', encoding='utf-8', newline='\n')
print('pages', {k: v for k, v in counts.items() if not k.startswith('m-')}, 'phone same', same)
print('print scale', scale)
print('only now', only_now)
print('only after', only_after)
