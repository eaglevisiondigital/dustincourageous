"""Full-canvas regression checks for open contours on the four approved rasters."""
import csv
import subprocess
from pathlib import Path
from urllib.parse import urljoin

import numpy as np
from PIL import Image, ImageColor

ROOT = Path(__file__).resolve().parent
PROOFS = ROOT.parents[1] / 'docs/evidence/reader-spills'
BASE = '77c20db5093504c593425e6260263c59e10d2fe5'
SLUGS = ['01-when-i-am-afraid-i-choose-faith', '02-no-fear-here-climbing-wall',
         '03-we-always-win-in-christ', '04-god-is-in-me']
# The first tap on each blank sheet is the paired before/after capture.
# Each color occurs once per sheet, so the reviewed multi-fill frame
# specifies the exact expected pixels for every individual tap.
CASES = [
    [('Pillow', 1066, 380, '#64c8f3'), ('Blanket', 920, 482, '#2467d5'),
     ('Cloud', 318, 289, '#c7c7d1'), ('Window', 301, 324, '#a36ae2'),
     ('Curtain', 64, 293, '#e13239'), ('Floor', 90, 852, '#f2c693')],
    [('First E in HERE', 230, 515, '#ff8b35'), ('Cloud', 40, 602, '#c7c7d1'),
     ('Pine', 49, 788, '#55b64d'), ('Wall 1', 528, 894, '#ffdf51'),
     ('Wall 2', 715, 571, '#f2a9ca'), ('Wall 3', 850, 510, '#a36ae2'),
     ('Wall 4', 944, 536, '#f2c693'), ('Puddle', 618, 1301, '#64c8f3'),
     ('Tall pine', 445, 769, '#2467d5'), ('Short pine', 385, 833, '#a36c43')],
    [('Sleeve cuff', 250, 611, '#e13239'), ('Boot sole', 136, 1190, '#2467d5'),
     ('Shorts hem', 262, 889, '#ffdf51'), ('Boot toe', 571, 918, '#ff8b35'),
     ('Boot tongue', 557, 867, '#64c8f3'), ('Laces', 559, 876, '#55b64d')],
    [('F in FEAR', 566, 1005, '#2467d5'), ('E in FEAR', 613, 1005, '#ff8b35'),
     ('A in FEAR', 653, 1020, '#e13239'), ('Center cloud', 700, 320, '#c7c7d1'),
     ('River', 760, 920, '#64c8f3'), ('Mountain', 644, 568, '#a36ae2'),
     ('Left cloud', 80, 300, '#f2a9ca'), ('Fir', 850, 700, '#55b64d')],
]


def load_baseline(page, module_url, checkout):
    """Run the actual PR 13 engine against the same PNGs as the new engine."""
    source = subprocess.check_output(['git', 'show', f'{BASE}:scripts/reader-coloring/engine.mjs'], cwd=checkout)
    url = urljoin(module_url, './pr13.mjs')
    page.route(url, lambda r: r.fulfill(body=source, content_type='text/javascript'))
    page.evaluate('async url => { window.pr13 = await import(url) }', url)


def check(page, output, index, original, canvas, compare):
    slug = SLUGS[index-1]
    output = output / 'spills'
    output.mkdir(exist_ok=True)
    target = np.asarray(Image.open(PROOFS / f'{slug}-regions.png').convert('RGB'))
    expected = original.copy()
    results = []
    if compare:
        page.evaluate('async i => { window.art = await pr13.openSheet(c, i) }', index)
        assert np.array_equal(canvas(page), original)
        _, x, y, color = CASES[index-1][0]
        page.evaluate('value => window.color = value', color)
        page.mouse.click(x, y)
        before = canvas(page)
        Image.fromarray(before).save(output / f'{slug}-before.png')

    page.evaluate('async i => { window.art = await engine.openSheet(c, i) }', index)
    for name, x, y, color in CASES[index-1]:
        rgb = ImageColor.getrgb(color)
        area = np.all(target == rgb, axis=-1)
        assert area[y, x] and np.all(expected[area] == 255), name
        expected[area] = rgb
        page.evaluate('value => window.color = value', color)
        page.mouse.click(x, y)
        actual = canvas(page)
        wrong = np.any(actual != expected, axis=-1)
        row = dict(region=name, seed=[x, y], color=color, targetPixels=int(area.sum()),
                   missed=int((wrong & area).sum()), outsideChanges=int((wrong & ~area).sum()))
        assert not wrong.any(), (slug, row)
        if not results:
            Image.fromarray(actual).save(output / f'{slug}-after.png')
            if compare:
                assert np.array_equal(before[area], actual[area])
                spill = np.any(before != original, axis=-1) & ~area
                row.update(beforeRevision=BASE, beforeOutsideChanges=int(spill.sum()))
                assert spill.any(), f'{slug} did not reproduce on PR 13'
        results.append(row)
    assert np.array_equal(actual, target)
    Image.fromarray(actual).save(output / f'{slug}-regions.png')
    # A neighboring fill, undo/redo, erasure and a persisted page must all
    # respect the same split as a fresh fill.
    assert page.evaluate('art.undo() && art.redo()')
    assert np.array_equal(canvas(page), target)
    page.evaluate('async i => { window.art = await engine.openSheet(c, i, art.save()) }', index)
    assert np.array_equal(canvas(page), target)
    _, x, y, color = CASES[index-1][0]
    page.evaluate('window.color = "#ffffff"')
    page.mouse.click(x, y)
    expected[np.all(target == ImageColor.getrgb(color), axis=-1)] = 255
    assert np.array_equal(canvas(page), expected)
    if compare:
        check_saved_regions(page, index, original, canvas)
    return results


def check_saved_regions(page, index, original, canvas):
    """Use saved colors to see the entire region map through the public API."""
    def labels(module):
        # Give each possible 16-bit ID a unique RGB color. Only valid IDs
        # are restored. Ink, margins and the invitation panel stay unpainted.
        page.evaluate('''async ([module, i]) => {
            const saved = Array.from({length: 65536}, (_, id) =>
                [id, '#' + id.toString(16).padStart(6, '0')]);
            await window[module].openSheet(c, i, saved);
        }''', [module, index])
        frame = canvas(page)
        ids = (frame[:, :, 1].astype(np.uint32) << 8) | frame[:, :, 2]
        return np.where(np.any(frame != original, axis=-1), ids, 0)

    old, new = labels('pr13'), labels('engine')
    assert np.array_equal(old == 0, new == 0), 'Paintable footprint changed'
    # First check the original four orphaned tips.
    # Each entry gives the tip, its size, and a pixel in the adjoining highlight.
    tips = {1: [(62, 716, 2, 61, 715)],
            2: [(909, 44, 3, 908, 45), (682, 149, 1, 681, 150), (366, 1305, 2, 365, 1304)]}
    for x, y, size, px, py in tips.get(index, []):
        tip = old == old[y, x]
        assert tip.sum() == size and np.all(new[tip] == old[py, px])
        old[tip] = old[py, px]

    # The additional reviewed islands were distinct PR 13 components.
    # Verify both their old areas and their exact new owners before comparing
    # the remaining partition, including the largest-piece rule.
    with (ROOT / 'islands.csv').open() as f:
        for row in csv.DictReader(f):
            if int(row['page']) != index:
                continue
            x, y, size, px, py, target = (int(row[key]) for key in
                ('x', 'y', 'pixels', 'parentX', 'parentY', 'parentID'))
            tip = old == old[y, x]
            assert old[y, x] and old[py, px] and old[y, x] != old[py, px]
            assert tip.sum() == size and new[py, px] == target and np.all(new[tip] == target)
            old[tip] = old[py, px]

    # Every new shape belongs to one old shape. The largest piece of each
    # split must retain the old saved color, including when the first is smaller.
    pairs, sizes = np.unique((old << 16) | new, return_counts=True)
    parent, child = pairs >> 16, pairs & 65535
    assert np.unique(child).size == child.size, 'Unintended merge'
    largest = np.zeros(65536, dtype=int)
    np.maximum.at(largest, parent, sizes)
    kept = parent == child
    assert kept.sum() == np.count_nonzero(largest)
    assert np.array_equal(sizes[kept], largest[parent[kept]]), 'Old saved colors moved'
