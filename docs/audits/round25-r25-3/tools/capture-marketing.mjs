import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
const [output, playwrightModule, base] = process.argv.slice(2);
const { chromium } = await import(pathToFileURL(playwrightModule).href);
const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox'] });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.route('**/*', request => {
    return new URL(request.request().url()).origin === new URL(base).origin ? request.continue() : request.abort();
  });
  for (const [slug, target, expected] of [
    ['gift-box', '.giftbox-page-note', '$69.99 plus shipping and handling. Per box: standard $15.00, priority $22.99, overnight $45.00. Website ordering is not open yet.'],
    ['shipping-returns', '#direct-order-returns-policy', 'All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.'],
  ]) {
    const url = new URL(`${slug}.html`, base).href;
    const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 10000 });
    assert.equal(response.status(), 200);
    const node = page.locator(target);
    await node.scrollIntoViewIfNeeded({ timeout: 10000 });
    assert.equal(await node.innerText(), expected);
    await page.screenshot({ path: `${output}/${slug}.png`, timeout: 10000 });
    console.log(`Chromium 1440x900 HTTP ${response.status()} ${url} ${target}: ${await node.innerText()}`);
  }
} finally {
  await browser.close();
}
