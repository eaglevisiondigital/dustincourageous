// Run with Playwright against the built preview. No signup or store request leaves Chromium.
// ORDER_NOTIFY_URL=http://127.0.0.1:8271 node scripts/order-notify-walkthrough.cjs
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const origin = new URL(process.env.ORDER_NOTIFY_URL || 'http://127.0.0.1:8271').origin;
const destination = 'https://dustin-courageous.square.site/';
const root = path.join(__dirname, '..');
const pages = fs.readdirSync(root).filter(name => name.endsWith('.html') &&
  fs.readFileSync(path.join(root, name), 'utf8').includes('site-header'));
const executablePath = process.env.STORE_PREVIEW_CHROMIUM;

async function check(browser) {
  const posts = [];
  const errors = [];
  let response = 200;
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, serviceWorkers: 'block' });
  page.setDefaultTimeout(5000);
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', async route => {
    const request = route.request();
    const url = new URL(request.url());
    if (request.method() === 'POST') {
      posts.push({ url: url.href, fields: Object.fromEntries(new URLSearchParams(request.postData())) });
      if (response === 'pending' || response === 'timeout') return; // Hold until navigation.
      if (response === 'offline') return route.abort('failed');
      return route.fulfill({ status: response, body: 'Mock signup' });
    }
    if (request.method() === 'GET' && url.href === destination) {
      return route.fulfill({ contentType: 'text/html', body: 'Mock Square homepage' });
    }
    if (request.method() !== 'GET' || url.origin !== origin) return route.abort();
    if (request.resourceType() === 'image') return route.abort();
    return route.continue();
  });

  const dialog = page.locator('dialog#order-notify');
  const firstName = dialog.locator('[name="first-name"]');
  const email = dialog.locator('[name="email"]');
  const notify = dialog.getByText('Notify Me', { exact: true });
  const skip = dialog.getByText('No thanks, I just want to buy the book', { exact: true });
  const hero = page.locator('.trust-hero a[data-order]');
  const go = route => page.goto(origin + route, { waitUntil: 'domcontentloaded' });
  const store = () => page.waitForURL(destination, { timeout: 4000 });
  async function open(trigger) {
    assert.equal(await trigger.evaluate(el => el.href), destination);
    await trigger.click();
    await dialog.waitFor();
    assert.ok(await dialog.evaluate(el => el.matches(':modal')));
    assert.equal(await skip.getAttribute('href'), destination);
  }

  for (const file of pages) {
    await go('/' + file);
    await open(page.locator('header.site-header a[data-order]'));
    await skip.click();
    await store();
  }
  const availability = ['On sale today', 'On sale today', 'Coming soon', 'Coming soon', 'Coming soon'];
  for (const path of ['/', '/books.html']) {
    await go(path);
    const labels = await page.locator('.launch-grid .book-copy .eyebrow').allTextContents();
    assert.deepEqual(labels.map(label => label.split(' · ').at(-1)), availability.slice(0, 2));
    if (path === '/') {
      assert.deepEqual(await page.locator('.road-item p').allTextContents(), availability);
      const progress = page.getByRole('progressbar', { name: 'Books sown so far' });
      assert.ok(await progress.isVisible());
      const count = await page.locator('#kings-kids-count').innerText();
      assert.match(count, /^\d{1,3}(,\d{3})*$/);
      const sown = Number(count.replaceAll(',', ''));
      assert.deepEqual(await progress.evaluate(bar => [bar.value, bar.max]), [Math.min(sown, 10000), 10000]);
    } else {
      assert.match(await page.locator('.page-hero p').textContent(), /Books 1 and 2 are on sale today/);
      await open(page.locator('#book2 a[data-order]'));
      await page.keyboard.press('Escape');
      assert.ok(await dialog.isHidden());
    }
    for (const [sku, price] of [['BOOK1-PB', '$16.99'], ['BOOK1-HC', '$24.99']]) {
      const amount = page.locator(`[data-book-price="${sku}"]`);
      assert.ok(await amount.isVisible());
      assert.equal(await amount.innerText(), price);
    }
    await open(page.locator('.book-preorder-button'));
    await page.keyboard.press('Escape');
    assert.ok(await dialog.isHidden());
    await page.locator('[data-book-preview]').first().click();
    await page.locator('.preview-dot').last().click();
    const cards = await page.locator('.series-preview-card small').allInnerTexts();
    assert.deepEqual(cards.map(text => text.split('\n').at(-1)), availability);
    const finale = page.locator('.preview-cta');
    await open(finale);
    await firstName.press('ArrowLeft');
    await page.keyboard.press('Escape');
    assert.ok(await dialog.isHidden() && await finale.isVisible(), 'The preview must stay on its final slide');
    await open(finale);
    await skip.click();
    await store();
  }
  console.log(`Passed ${pages.length} headers, both Book One cards, Book Two and both preview finales`);

  await page.setViewportSize({ width: 375, height: 667 });
  for (const path of ['/parents.html', '/parents-updated.html']) {
    await go(path);
    assert.match(await page.locator('.future-resource-card.featured .release-date').textContent(), /Book #2 is on sale today/);
    assert.deepEqual(await page.locator('.future-resource-card:not(.featured) h3').allTextContents(), availability.slice(2));
  }
  await go('/');
  await open(hero);
  assert.match(await dialog.textContent(), /Don't Miss What's Next!/);
  assert.equal(await dialog.locator('#order-invite').textContent(),
    "We'll email you when new Dustin Courageous books come out and when the Dustin Courageous Adventure Club goes live.");
  assert.equal(await dialog.locator('input:visible').count(), 2);
  const [primary, secondary] = await Promise.all([notify.boundingBox(), skip.boundingBox()]);
  for (const box of [primary, secondary]) {
    assert.ok(box && box.height >= 44 && box.y >= 0 && box.y + box.height <= 667, 'Both options must fit on mobile');
  }
  assert.ok(Math.abs(primary.width - secondary.width) <= 1, 'Both options need equal width');
  await firstName.fill('Reader');
  await email.fill('invalid');
  await notify.click();
  assert.ok(await dialog.isVisible());
  await skip.click();
  await store();
  assert.equal(posts.length, 0, 'Skipping or canceling must never submit');

  for (response of [200, 503, 'offline', 'pending', 'timeout']) {
    await go('/books.html?private=omit#ignore');
    const { origin, pathname } = new URL(page.url());
    await open(page.locator('.book-preorder-button'));
    await firstName.fill('Renée & Jo');
    await email.fill('reader+qa@example.com');
    const count = posts.length;
    const sent = page.waitForRequest(request => request.method() === 'POST');
    await notify.click();
    await sent;
    if (response === 'pending') {
      await dialog.locator('form').evaluate(form => form.requestSubmit());
      await skip.click();
    }
    await store();
    assert.equal(posts.length, count + 1);
    const { url, fields } = posts[count];
    assert.equal(url, origin + '/');
    assert.equal(fields['form-name'], 'order-notify');
    assert.equal(fields['first-name'], 'Renée & Jo');
    assert.equal(fields.email, 'reader+qa@example.com');
    assert.equal(fields['source-page'], origin + pathname);
  }
  console.log('Passed mobile layout, validation, skip, signup payload, 503, offline, pending skip, duplicate submit and timeout');

  await page.context().close();
  const plain = await browser.newPage({ javaScriptEnabled: false, serviceWorkers: 'block' });
  await plain.route('**/*', route => {
    const req = route.request();
    if (req.method() !== 'GET' || !req.isNavigationRequest()) return route.abort();
    return req.url() === origin + '/' ? route.continue() : route.fulfill({ body: 'Mock store' });
  });
  await plain.goto(origin + '/');
  await plain.locator('.trust-hero a[data-order]').click({ timeout: 5000 });
  assert.equal(plain.url(), destination);
  assert.deepEqual(errors, []);
  console.log('Passed JavaScript-disabled direct store link');
}

(async () => {
  const browser = await chromium.launch({ executablePath });
  try { await check(browser); } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
