"""Release 15b group 5: draws every page of each PDF in a folder as a PNG and records its text and page count.
   python -X utf8 render-pdf.py <folder> [--scale 1.5]
Writes <name>-NN.png beside each <name>.pdf and pdf-pages.json (pages, text per page, the lowest inked row of each page
as a fraction of its height, so a mostly empty page shows as such). Reads the PDFs only."""
import json, pathlib, sys
import pypdfium2 as pdfium

args = sys.argv[1:]
scale = 1.5
if '--scale' in args:
    i = args.index('--scale'); scale = float(args[i + 1]); del args[i:i + 2]
folder = pathlib.Path(args[0])
out = {}
for pdf in sorted(folder.glob('*.pdf')):
    doc = pdfium.PdfDocument(str(pdf))
    pages = []
    for n in range(len(doc)):
        page = doc[n]
        img = page.render(scale=scale).to_pil().convert('L')
        name = f'{pdf.stem}-{n + 1:02d}.png'
        page.render(scale=scale).to_pil().save(folder / name)
        # The lowest row with ink (darker than near-white), as a fraction of the page height.
        w, h = img.size
        px = img.load()
        low = 0
        for y in range(h - 1, -1, -1):
            if any(px[x, y] < 235 for x in range(0, w, 3)):
                low = y; break
        text = page.get_textpage().get_text_range()
        pages.append({'image': name, 'text': text, 'inkBottom': round(low / h, 3), 'size_pt': [round(v) for v in page.get_size()]})
    out[pdf.name] = {'pages': len(pages), 'detail': pages}
    print(pdf.name, len(pages), 'pages', [p['inkBottom'] for p in pages])
(folder / 'pdf-pages.json').write_text(json.dumps(out, ensure_ascii=False, indent=1) + '\n', encoding='utf-8', newline='\n')
