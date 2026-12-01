import assert from 'node:assert/strict';
import { chromium } from './cli/node_modules/playwright-core/index.mjs';

const origin = 'http://127.0.0.1:48893';
const endpoint = `${origin}/api/store-preview`;
const offOrigin = new Set();
const log = [];
const browser = await chromium.launch({
  executablePath: '/usr/bin/chromium',
  args: ['--no-sandbox', '--disable-background-networking', '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1'],
});
try {
  const sandbox = await browser.newContext({ viewport: { width: 1240, height: 1000 }, serviceWorkers: 'block' });
  await sandbox.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin === origin) return route.continue();
    offOrigin.add(url.hostname);
    return route.abort();
  });
  const page = await sandbox.newPage();
  page.on('request', request => {
    if (request.url() === endpoint) log.push(request.method());
  });
  const document = await page.goto(`${origin}/store-preview/`);
  assert.equal(document.status(), 200);
  await page.locator('[data-sku="BOOK1-PB"]').getByRole('button', { name: /Add/ }).click();
  await page.getByRole('button', { name: 'Review test order' }).click();
  const expected = 'Sandbox checkout is unavailable until the authorized test configuration is provided.';
  const status = page.getByText(expected, { exact: true });
  await status.waitFor();
  assert.equal(await page.locator('#sandbox-fields iframe, #sandbox-fields input, #sandbox-fields button').count(), 0);
  assert.equal(await page.locator('#save-synthetic').isVisible(), false);
  assert.deepEqual(log, ['GET']);
  await page.locator('#cart').screenshot({ path: `${process.argv[2]}/screenshots/sandbox-unavailable.png`, animations: 'disabled' });
  console.log(`Browser REHEARSAL: document HTTP 200; Store calls=${log.join(',')}; hosted fields=0; synthetic save hidden; message="${expected}"; external requests allowed=0; blocked hosts=${[...offOrigin].sort().join(',') || 'none'}`);
} finally {
  await browser.close();
}
