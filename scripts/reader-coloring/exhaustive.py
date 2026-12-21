"""Replay every numbered target against the checked, full-size color separation."""
import base64
import csv
import json
from pathlib import Path

import numpy as np
from PIL import Image

RECORD = Path(__file__).resolve().parents[2] / 'docs/groundwork/coloring'


def check_all(page, index, original, canvas, output):
    with (RECORD / f'{index:02}-inventory.csv').open() as f:
        rows = list(csv.DictReader(f))
    path = RECORD / f'{index:02}-after-100.png'
    rgb = np.asarray(Image.open(path).convert('RGB'))
    assert rgb.shape == original.shape
    # The only allowed changes are white paper turning into one recorded color.
    assert np.all(original[np.any(rgb != original, axis=2)] == 255)
    packed = rgb.astype(np.uint32) @ np.array([65536, 256, 1], dtype=np.uint32)
    colors, counts = np.unique(packed, return_counts=True)
    areas = dict(zip(map(int, colors), map(int, counts)))
    assert len(areas) == len(rows) + 2
    assert len(set(r['color'] for r in rows)) == len(rows)
    for row in rows:
        color = int(row['color'][1:], 16)
        assert color not in (0, 0xffffff)
        assert areas[color] == int(row['pixels'])
        assert color == packed[int(row['y']), int(row['x'])]
    page.evaluate('''async ([id, png]) => {
        c.style.width = '';
        window.art = await engine.openSheet(c, id);
        const expected = new Image();
        expected.src = 'data:image/png;base64,' + png;
        await expected.decode();
        const mask = c.cloneNode();
        const ctx = mask.getContext('2d');
        ctx.drawImage(expected, 0, 0);
        const read = context => new Uint32Array(context.getImageData(0, 0, c.width, c.height).data.buffer);
        const target = read(ctx);
        const live = c.getContext('2d');
        const soFar = read(live);
        window.compareTap = ([x, y, hex, count, id]) => {
            const p = c.width * y + x;
            const desired = target[p];
            if (soFar[p] !== 0xffffffff) throw Error('Overlapping target ' + id);
            const actual = read(live);
            let missed = 0, outside = 0, area = 0;
            for (let k = 0; k < soFar.length; k++) {
                if (target[k] === desired) {
                    soFar[k] = desired;
                    area++;
                    if (actual[k] !== desired) missed++;
                } else if (actual[k] !== soFar[k]) outside++;
            }
            if (area !== count || missed || outside ||
                new Map(art.save()).get(id) !== hex)
                throw Error(JSON.stringify({id, x, y, area, count, missed, outside}));
        };
    }''', [index, base64.b64encode(path.read_bytes()).decode()])
    assert np.array_equal(canvas(page), original)
    for row in rows:
        x, y = int(row['x']), int(row['y'])
        page.evaluate('hex => window.color = hex', row['color'])
        page.mouse.click(x, y)
        page.evaluate('args => compareTap(args)', [x, y, row['color'], int(row['pixels']), int(row['id'])])
    assert np.array_equal(canvas(page), rgb)
    assert page.evaluate('art.undo() && art.redo()')
    page.evaluate('async id => { window.art = await engine.openSheet(c, id, art.save()) }', index)
    assert np.array_equal(canvas(page), rgb)
    for scale in (1, 2):
        page.evaluate('scale => { c.style.width = (c.width * scale) + "px"; c.style.imageRendering = "pixelated"; }', scale)
        dest = output / f'{index:02}-verified-{scale * 100}.png'
        page.locator('canvas').screenshot(path=dest, animations='disabled')
        actual = np.asarray(Image.open(dest).convert('RGB'))
        # Derive both view sizes directly from the native reference.
        assert np.array_equal(actual, rgb.repeat(scale, 0).repeat(scale, 1)), (index, scale, actual.shape)
        Image.fromarray(actual).save(dest, dpi=(300, 300))
    page.evaluate('c.style.cssText = ""; window.scrollTo(0,0)')
    record = dict(page=index, shapes=len(rows), pixels=sum(int(r['pixels']) for r in rows),
                  missed=0, outside=0, zoom=[100, 200])
    print('Verified', json.dumps(record))
    return record
