"""Verify Book One at full resolution with Chromium and an independent pixel oracle.

Run python scripts/reader-coloring/qa.py OUT. Requires Chromium, playwright,
numpy, scipy and Pillow. Optionally pass --module-url with the deployed
engine.mjs URL. No server is required for the default offline run.
"""
import argparse
import base64
import hashlib
import io
import json
import os
import shutil
import subprocess
from pathlib import Path
from urllib.parse import urljoin

import numpy as np
from PIL import Image, ImageColor
from playwright.sync_api import sync_playwright
from scipy import ndimage

import spills
from exhaustive import check_all

ROOT = Path(__file__).resolve().parent
REVISION = 'e3eae4809fcd38f3c2d93047b9bf5b14068c307f'
DIGESTS = [
    '1262262d17d1e77accf8a2d23ed1bdf6217d7217e15d2535b09e31c09abd9ff9',
    '78a9f484e1b33ad2039b55e86589094484ff8488bd03f280361817a7639258e0',
    '9cbe3ee9d7a53d416bc9fa7d448fbd7d0b3ba61afd540ad41ad9edbe676c81d4',
    '7d19b0514338832b24761f3fed4f0c2b17c6464878262cb0d18d2794c5ebde41',
]
# name, click x/y, expected number of missed pixels using the original fill
CASES = [
    [('Hair', 662, 295, 9), ('Cape', 192, 824, 3), ('Sleeve', 425, 599, 2), ('Boot trim', 329, 819, 3)],
    [('Hair', 189, 695, 19), ('Handhold', 948, 439, 2), ('Belt buckle', 311, 920, 18), ('Sole', 185, 1206, 41)],
    [('Hair', 236, 279, 14), ('Sleeve trim', 483, 518, 11), ('Face', 378, 346, 13), ('Shoelace', 190, 1124, 1)],
    [('Hair', 442, 315, 3), ('Cape', 161, 750, 1), ('Shirt', 370, 614, 2), ('Pine tip', 122, 580, 13)],
]
COLORS = ['#a36c43', '#e13239', '#2467d5', '#55b64d']
STATIC = 'https://coloring.test/engine.mjs'


def canvas(page):
    raw = base64.b64decode(page.evaluate('c.toDataURL().split(",")[1]'))
    return np.asarray(Image.open(io.BytesIO(raw)).convert('RGB'))


def legacy_source():
    # If the approved branch is available locally, run its unmodified fill
    # in a second canvas and check the four-neighbor reconstruction against it.
    if not shutil.which('git') or not shutil.which('node'):
        return None
    source = subprocess.run(['git', 'show', f'{REVISION}:club-app/src/lib/digitalColoring.ts'],
                            cwd=ROOT, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)
    if source.returncode:
        return None
    script = 'console.log(require("node:module").stripTypeScriptTypes(require("fs").readFileSync(0,"utf8")))'
    return subprocess.check_output(['node', '--disable-warning=ExperimentalWarning', '-e', script],
                                   input=source.stdout).decode()


def check(page, output, index, source, compare_pr13):
    info = page.evaluate('''async id => {
        window.art = await engine.openSheet(c, id);
        window.before = c.cloneNode();
        before.getContext("2d").drawImage(c, 0, 0);
        return engine.sheets[id-1];
    }''', index)
    path = ROOT / 'sheets' / f'digital-coloring-0{index}.png'
    assert hashlib.sha256(path.read_bytes()).hexdigest() == DIGESTS[index-1]
    original = np.asarray(Image.open(path).convert('RGB'))
    assert np.array_equal(original, canvas(page)), 'Approved page differs'
    paper = original[:, :, 0] == 255
    # All 16 fixtures have visually isolated outlines and one large region.
    # Their expected shapes are computed directly from the approved image,
    # independent of both JS implementations and their internal labels.
    four, _ = ndimage.label(paper)
    eight, _ = ndimage.label(paper, np.ones((3, 3)))
    edge = ndimage.binary_dilation(~paper, np.ones((3, 3)))
    previous, expected = original.copy(), original.copy()
    cases = []
    for (name, x, y, missed), color in zip(CASES[index-1], COLORS):
        if name == 'Face':
            color = '#f2c693'
        assert paper[y, x]
        area = eight == eight[y, x]
        old = four == four[y, x]
        assert (area & ~old).sum() == missed and np.all(expected[area] == 255)
        rgb = ImageColor.getrgb(color)
        expected[area] = rgb
        previous[old] = rgb
        if source:
            page.evaluate('''([x,y,[r,g,b]]) => {
                const ctx = before.getContext("2d");
                const img = ctx.getImageData(0,0,c.width,c.height);
                legacy.paintBucketFill(img.data,c.width,c.height,x,y,{r,g,b});
                ctx.putImageData(img,0,0);
            }''', [x, y, rgb])
        page.evaluate('(value) => window.color = value', color)
        page.mouse.click(x, y)
        actual = canvas(page)
        wrong = np.any(expected != actual, axis=-1)
        row = dict(region=name, seed=[x, y], color=color, targetPixels=int(area.sum()),
                   edgePixels=int((area & edge).sum()), priorMissed=missed,
                   missed=int((wrong & area).sum()), outsideChanges=int((wrong & ~area).sum()))
        assert not wrong.any(), row
        cases.append(row)

    if source:
        raw = base64.b64decode(page.evaluate('before.toDataURL().split(",")[1]'))
        assert np.array_equal(np.asarray(Image.open(io.BytesIO(raw)).convert('RGB')), previous)
    for suffix, data in [('blank', original), ('prior', previous), ('after', actual)]:
        Image.fromarray(data).save(output / f'{index}-{suffix}.png')

    # A tap on black ink or QR, a reset, a repaint through a formerly missed
    # pixel, undo, redo and persisted colors must all retain the original edges.
    y, x = np.argwhere(~paper)[0]
    dot_y, dot_x = np.argwhere(np.any(previous != actual, axis=-1))[0]
    assert page.evaluate('''([inkX,inkY,dotX,dotY,qrX,qrY]) => {
        window.saved = art.save();
        return !art.fill(inkX,inkY,"#ff0000") && !art.fill(qrX,qrY,"#ff0000")
            && !art.fill(-1,0,"#ff0000") && !art.fill(30,30,"bad")
            && art.fill(dotX,dotY,"#000000") && art.undo() && art.canRedo
            && art.redo() && art.undo() && art.clear();
    }''', [int(x), int(y), int(dot_x), int(dot_y), info['panelX']+20, info['panelY']+20])
    assert np.array_equal(canvas(page), original)
    assert page.evaluate('art.undo()') and np.array_equal(canvas(page), expected)
    page.evaluate('async id => { window.art = await engine.openSheet(c, id, saved) }', index)
    assert np.array_equal(canvas(page), expected)
    # Real touch on a phone-sized sheet. First seed is safely within the hair.
    _, x, y, _ = CASES[index-1][0]
    page.evaluate('c.style.width="340px"; window.color="#ffffff"')
    scale = 340 / original.shape[1]
    page.touchscreen.tap(round(x*scale), round(y*scale))
    expected[eight == eight[y, x]] = 255
    assert np.array_equal(canvas(page), expected)
    page.evaluate('c.style.width=""')
    if index == 2:
        # A blanket 8-way fill on this fir tree would leak into the sky.
        assert eight[769, 445] == eight[30, 30]
        assert page.evaluate('art.fill(445,769,"#55b64d")')
        assert np.array_equal(canvas(page)[30, 30], original[30, 30])

    contours = spills.check(page, output, index, original, canvas, compare_pr13)
    exhaustive = check_all(page, index, original, canvas, output)
    return dict(exhaustive=exhaustive, page=index, title=info['title'], sha256=DIGESTS[index-1], regions=cases, contours=contours)


def compare(page, output, result):
    """Make a labeled, nearest-neighbor comparison from the checked frames."""
    crops = [
        [('Hair',728,455), ('Boot trim',318,943)],
        [('Hair',214,786), ('Sole',230,1186)],
        [('Hair',505,227), ('Sleeve trim',537,542)],
        [('Hair',372,352), ('Pine tip',129,566)],
    ]
    rows = [r for sheet in result['pages'] for r in sheet['regions']]
    total = lambda key: sum(r[key] for r in rows)
    html = f'''<!doctype html><meta charset=utf-8><style>
    *{{box-sizing:border-box}}body{{margin:0;background:#fcfaf5;color:#132948;font:19px Arial,sans-serif;padding:40px 52px}}
    h1{{font-size:40px;letter-spacing:-1px;margin:8px 0 10px}}p{{margin:8px 0 26px;color:#42516a;line-height:1.4}}
    h2{{font-size:16px;text-transform:uppercase;letter-spacing:2px;color:#a52b2d;margin:0}}
    section{{display:grid;grid-template-columns:278px 1fr 1fr;gap:28px;border-top:1px solid #c5cbd3;padding:17px 0;align-items:center}}
    small{{font-size:16px;color:#42516a}}strong{{font-size:23px;display:block;margin:5px 0 10px;line-height:1.15}}
    label{{display:grid;grid-template-columns:1fr 104px 258px;font-size:17px;margin-bottom:8px}}label span{{text-align:right}}span{{color:#0b694e}}
    figure{{margin:0;display:flex;gap:8px}}div{{width:250px;height:150px;background-color:white;outline:1px solid #bcc6d4;image-rendering:pixelated}}
    footer{{border-top:1px solid #c5cbd3;padding-top:19px;font-size:16px;color:#42516a}}
    </style><h2>Adventure Club &nbsp; / &nbsp; Book One</h2><h1>Coloring all the way to the edge</h1>
    <p>{len(rows)} fills &nbsp; · &nbsp; {total('targetPixels'):,} pixels checked &nbsp; · &nbsp; {total('edgePixels'):,} along ink &nbsp; · &nbsp; <b> {total('missed')} missed &nbsp; · &nbsp; {total('outsideChanges')} changed outside the shapes</b></p>'''
    for sheet, pair in zip(result['pages'], crops):
        i = sheet['page']
        prior = sum(r['priorMissed'] for r in sheet['regions'])
        missed = sum(r['missed'] for r in sheet['regions'])
        html += f"""<section><article><h2>Sheet 0{i}</h2><strong>{sheet['title']}</strong>
        <small>{prior} missed before &nbsp;→&nbsp; <span>{missed} after</span></small></article>"""
        for name, x, y in pair:
            html += f'<article><label><b>{name}</b>Original fill<span>Updated fill</span></label><figure>'
            for which in ('prior', 'after'):
                w, h = (1426,1102) if i in (1,4) else (1102,1426)
                html += f"""<div style="background-image:url('data:image/png;base64,{base64.b64encode((output / f'{i}-{which}.png').read_bytes()).decode()}');
                    background-size:{w*10}px {h*10}px;background-position:{120-x*10}px {70-y*10}px"></div>"""
            html += '</figure></article>'
        html += '</section>'
    html += f'''<footer>Details at 10× magnification. Counts cover all four tested shapes per sheet. The original fill missed {total('priorMissed')} white pixels across the set.</footer>'''
    page.set_viewport_size({'width':1454,'height':900})
    page.set_content(html)
    page.screenshot(path=output / 'comparison.png', full_page=True)


def main():
    if not __debug__:
        raise RuntimeError('Enable Python assertions to verify the pixel comparisons.')
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('output', type=Path)
    parser.add_argument('--module-url', default=STATIC)
    parser.add_argument('--compare-pr13', nargs='?', type=Path, const=ROOT, metavar='CHECKOUT',
                        help='Replay the original PR 13 head from git in this or a separate checkout')
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    source = legacy_source()
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=shutil.which('chromium'))
        page = browser.new_page(viewport={'width': 1450, 'height': 1450}, has_touch=True)
        harness = urljoin(args.module_url, './__qa__')
        page.route(harness, lambda r: r.fulfill(body='<body style="margin:0"><canvas id="c"></canvas>',
                                                content_type='text/html'))
        if args.module_url == STATIC:
            page.route('https://coloring.test/*.mjs',
                       lambda r: r.fulfill(path=ROOT / r.request.url.split('/')[-1], content_type='text/javascript'))
            page.route('https://coloring.test/sheets/*.png',
                       lambda r: r.fulfill(path=ROOT / 'sheets' / r.request.url.split('/')[-1]))
        commit = os.environ.get('READER_COMMIT') if args.module_url != STATIC else None

        def verify_revision():
            if commit:
                revision = '/club/revision.json' if args.module_url.endswith('/activities/book1/reader/engine.mjs') else '/revision.json'
                response = page.request.get(urljoin(args.module_url, revision) + '?ref=' + commit, max_redirects=0)
                assert response.ok and response.json()['commit'] == commit, 'Unexpected deployed revision'
                print('Verified revision', commit, response.url)

        verify_revision()
        page.goto(harness)
        page.evaluate('''async ([url, old]) => {
            window.engine = await import(url);
            if (old) window.legacy = await import(URL.createObjectURL(new Blob([old], {type:"text/javascript"})));
            c.onclick = e => art.fill(e.clientX, e.clientY, color);
        }''', [args.module_url, source])
        if args.compare_pr13:
            spills.load_baseline(page, args.module_url, args.compare_pr13)
        result = dict(browser=browser.version, origin='local' if args.module_url == STATIC else args.module_url,
                      legacyRun=bool(source), artworkRevision=REVISION, previewCommit=commit,
                      pages=[check(page, args.output, i, source, bool(args.compare_pr13)) for i in range(1, 5)])
        verify_revision()
        print(json.dumps(result, indent=2))
        (args.output / 'results.json').write_text(json.dumps(result, indent=2)+'\n')
        compare(browser.new_page(), args.output, result)
        browser.close()

    # Only capture the coloring app after all four pages pass at both scales.
    if commit and args.module_url.startswith('http://127.0.0.1:') and os.environ.get('READER_EVIDENCE'):
        subprocess.run(['node', 'scripts/reader-proof.mjs'], check=True, cwd=ROOT.parents[1],
                       env={**os.environ, 'VERIFIED_COLORING_COMMIT': commit,
                            'READER_EVIDENCE': str(args.output.resolve() / 'portraits')})


if __name__ == '__main__':
    main()
