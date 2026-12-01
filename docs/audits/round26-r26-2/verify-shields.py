import json
import math
import sys
from pathlib import Path

from PIL import Image, ImageChops

candidate = Path(sys.argv[1])
scratch = Path(sys.argv[2])
assets = candidate / 'club-app/public/assets/approved-ui'
source = Image.open(assets / 'faith-courage-victory.webp').convert('RGB')
assert source.size == (324, 122)
for index, label in enumerate(('faith', 'courage', 'victory')):
    icon = Image.open(assets / f'faith-courage-victory-{label}.png')
    assert icon.mode == 'RGBA' and icon.size == (108, 122)
    source_crop = source.crop((108 * index, 0, 108 * (index + 1), 122))
    alpha_counts = dict(clear=0, partial=0, opaque=0)
    rgb_differences = dict(clear=0, partial=0, opaque=0)
    for actual, reference in zip(icon.get_flattened_data(), source_crop.get_flattened_data(), strict=True):
        red, green, blue, alpha = actual
        kind = 'clear' if alpha == 0 else 'opaque' if alpha == 255 else 'partial'
        alpha_counts[kind] += 1
        if (red, green, blue) != ((0, 0, 0) if kind == 'clear' else reference):
            rgb_differences[kind] += 1
    assert all(alpha_counts.values()) and not any(rgb_differences.values())
    print(f'{label} 108x122 alpha {alpha_counts} RGB differences {rgb_differences}')

for width, modes in json.loads((scratch / 'geometry.json').read_text()).items():
    before = Image.open(scratch / f'before-{width}-page.png').convert('RGB')
    after = Image.open(scratch / f'after-{width}-page.png').convert('RGB')
    assert before.size == after.size, (width, before.size, after.size)
    a = modes['before']['shields']
    b = modes['after']['shields']
    # A 2px allowance around the measured box covers subpixel rounding.
    left = math.floor(min(a['x'], b['x'])) - 2
    top = math.floor(min(a['y'], b['y'])) - 2
    right = math.ceil(max(a['x'] + a['width'], b['x'] + b['width'])) + 2
    bottom = math.ceil(max(a['y'] + a['height'], b['y'] + b['height'])) + 2
    difference = ImageChops.difference(before, after)
    changed = difference.getbbox()
    assert changed is not None
    assert left <= changed[0] and top <= changed[1] and right >= changed[2] and bottom >= changed[3], (width, changed, left, top, right, bottom)
    count = before.width * before.height - (right - left) * (bottom - top)
    print(f'{width}px full Kid Adventure Home {before.width}x{before.height}: {count} pixels outside shield area identical. Change bounds={changed}.')
