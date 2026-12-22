// Portrait review captures. Keep these separate from customer-facing images.
// Use the running app, two existing device profiles and native scroll only.
import { crc32 } from 'node:zlib';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';

// Store a 300 dpi print hint without decoding or resampling the screenshot.
function printDensity(png) {
  const chunk = Buffer.alloc(21);
  chunk.writeUInt32BE(9, 0);
  chunk.write('pHYs', 4);
  chunk.writeUInt32BE(11811, 8);
  chunk.writeUInt32BE(11811, 12);
  chunk[16] = 1;
  chunk.writeUInt32BE(crc32(chunk.subarray(4, 17)), 17);
  const chunks = [png.subarray(0, 33), chunk];
  for (let p = 33; p < png.length;) {
    const end = p + png.readUInt32BE(p) + 12;
    if (png.toString('ascii', p + 4, p + 8) !== 'pHYs') chunks.push(png.subarray(p, end));
    p = end;
  }
  return Buffer.concat(chunks);
}

export async function reviewScreens({ phone, tablet, commit, output, nav, colorSheet, coloring }) {
  const folder = path.join(output, 'review');
  await mkdir(folder, { recursive: true });
  const files = [];
  for (const [page, scale, sizes] of [
    [phone, 3, [['iphone-6.9',440,956], ['iphone-6.5',414,896], ['android-phone',360,640]]],
    [tablet, 2, [['ipad-13',1032,1376], ['android-tablet-7',600,960], ['android-tablet-10',800,1280]]],
  ]) {
    const original = page.viewportSize();
    async function capture(screen, selector) {
      const focus = page.locator(selector);
      await focus.waitFor();
      await page.waitForFunction(() => [...document.images].every(i => i.complete && i.naturalWidth));
      for (const [device, width, height] of sizes) {
        await page.setViewportSize({ width, height });
        const checks = await focus.evaluate(async node => {
          await document.fonts.ready;
          node.scrollIntoView({block:'center', behavior:'instant'});
          await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
          const rect = node.getBoundingClientRect();
          const visible = el => {
            const r = el.getBoundingClientRect();
            return r.bottom > 0 && r.top < innerHeight && r.width && r.height;
          };
          const text = document.body.innerText;
          const visibleText = [];
          const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
          const range = new Range();
          while (walker.nextNode()) {
            const child = walker.currentNode;
            if (!child.textContent.trim()) continue;
            range.selectNodeContents(child);
            if (visible(range)) visibleText.push(child.textContent);
          }
          const copy = visibleText.join(' ');
          return {
            fits:rect.left >= 0 && rect.right <= innerWidth && rect.top >= 0 && rect.bottom <= innerHeight,
            covers:[...document.querySelectorAll('.books .book img')].filter(visible).length,
            hasPrice:/\$\s*\d/.test(text),
            previewCopy:/test purchases|preview|selected pages|sample|coming soon|@example\.test/i.test(copy),
            visibleNotes:[...new Set(copy.match(/test purchases only|preview|selected pages|sample|coming soon|@example\.test|3 of 3/gi) || [])],
            art:[...document.images].filter(visible).map(image => image.alt).filter(Boolean),
          };
        });
        assert.equal(checks.hasPrice, false);
        const size = (width * scale) + 'x' + (height * scale);
        const filename = screen + '-' + device + '-' + size + '.png';
        const png = await page.screenshot({ animations:'disabled', scale:'device' });
        assert.equal(png.readUInt32BE(16) + 'x' + png.readUInt32BE(20), size);
        await writeFile(path.join(folder, filename), printDensity(png));
        const row = { filename, screen, device, size, commit, reviewOnly:true, ...checks };
        files.push(row);
        console.log('Portrait ' + JSON.stringify(row));
      }
      await page.setViewportSize(original);
    }
    if (coloring) {
      await colorSheet(page, capture);
    } else {
      await capture('book-one', '#reader');
      await nav(page, 'account');
      await page.getByText('3 of 3', { exact:true }).waitFor();
      await capture('devices', '.account .split > section:first-child');
      await nav(page, 'library');
      await page.locator('.books .book').nth(1).waitFor();
      await capture('library', '.books');
    }
  }
  await writeFile(path.join(folder, 'inventory.json'), JSON.stringify(files, null, 2) + '\n');
}
