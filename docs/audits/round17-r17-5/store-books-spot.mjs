import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from '/opt/codex/cua_node/lib/node_modules/playwright-core/index.mjs';

const checkout = process.cwd();
const dist = resolve(checkout, 'store-preview-dist');
const { handleStorePreview } = await import(pathToFileURL(resolve(checkout, 'scripts/store-functions/store-preview/index.mjs')));
const { readPolicy } = await import(pathToFileURL(resolve(checkout, 'scripts/store-functions/store-preview/store.mjs')));
const policy = readPolicy(() => undefined);
const records = new Map();
const store = {
  async setJSON(id, record, options) {
    assert.equal(options.onlyIfNew, true);
    if (records.has(id)) return { modified: false };
    records.set(id, record);
    return { modified: true };
  },
  async get(id, options) {
    assert.equal(options.consistency, 'strong');
    return records.get(id);
  },
};
const contentTypes = {
  '.html': 'text/html',
  '.json': 'application/json',
  '.mjs': 'text/javascript',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
};
const legacyPath = '/dustin-courageous-netlify/shipping-returns.html';
const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://' + req.headers.host);
    if (url.pathname === '/api/store-preview') {
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      const options = { method: req.method, headers: req.headers };
      if (chunks.length) options.body = Buffer.concat(chunks);
      const response = await handleStorePreview(new Request(url, options), {
        deployContext: 'deploy-preview',
        openStore: () => store,
        policy,
      });
      res.writeHead(response.status, Object.fromEntries(response.headers));
      res.end(Buffer.from(await response.arrayBuffer()));
      return;
    }
    const pathname = decodeURIComponent(url.pathname);
    const filename = pathname === legacyPath
      ? resolve(checkout, '.' + pathname)
      : resolve(dist, '.' + (pathname.endsWith('/') ? pathname + 'index.html' : pathname));
    if (!filename.startsWith(checkout + '/')) {
      res.writeHead(403).end();
      return;
    }
    const file = await readFile(filename);
    res.writeHead(200, { 'content-type': contentTypes[extname(filename)] || 'application/octet-stream' });
    res.end(file);
  } catch (error) {
    res.writeHead(error.code === 'ENOENT' ? 404 : 500).end();
  }
});
server.listen(0, '127.0.0.1');
await new Promise(resolve => server.once('listening', resolve));
const origin = 'http://127.0.0.1:' + server.address().port;
const lockedReturns = 'All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.';
const expectedHead = 'e880e9da5fc385eea378bc6c108d10d1fad89d20';

function check(ok, label, value) {
  console.log((ok ? 'PASS ' : 'FAIL ') + label + ' ' + JSON.stringify(value));
}

let browser;
try {
  const revision = await fetch(origin + '/store-preview/revision.json').then(response => response.json());
  assert.equal(revision.commit, expectedHead);
  check(true, 'exact preview artifact revision', revision);
  const api = await fetch(origin + '/api/store-preview').then(response => response.json());
  check(api.merchant.legalName === 'Dustin Courageous LLC' && api.merchant.tradeName === 'Dustin Courageous', 'preview API seller', api.merchant);
  check(api.policy.shipping.bookStandardPerBookCents === 799 && api.policy.shipping.bookPriorityPerBookCents === 1499 && api.policy.shipping.giftBoxPerBoxCents === null, 'preview API shipping configuration', api.policy.shipping);
  check(api.policy.returns === lockedReturns, 'preview API returns', api.policy.returns);

  browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1024 } });
  await page.route('**/*', route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  for (const [path, id] of [
    ['/shipping-returns.html', '#direct-order-returns-policy'],
    [legacyPath, '#direct-order-returns-policy'],
    ['/store-preview/policy.html', '#returns-policy'],
  ]) {
    await page.goto(origin + path);
    const value = (await page.locator(id).innerText()).trim();
    check(value === lockedReturns, 'visible returns ' + path + ' ' + id, value);
  }

  await page.goto(origin + '/store-preview/');
  const seller = await page.locator('footer').innerText();
  check(seller.includes('Dustin Courageous LLC, DBA Dustin Courageous'), 'preview footer seller', seller);
  const expectedPrices = {
    'BOOK1-PB': '$14.99',
    'BOOK1-HC': '$19.99',
    'GIFT-BOX': '$69.99',
    'SHIRT-KIDS': '$19.99',
    'SHIRT-ADULT': '$25.00',
    'CLUB-CHILD': '$9.99 / month',
    'CLUB-FAMILY': '$19.99 / month',
    'CLUB-MINISTRY': '$49.00 / month',
  };
  for (const [sku, price] of Object.entries(expectedPrices)) {
    const value = await page.locator('[data-sku="' + sku + '"] strong').innerText();
    check(value === price, 'visible price ' + sku, value);
  }

  await page.locator('[data-sku="GIFT-BOX"]').getByRole('button', { name: /Add/ }).click();
  await page.getByRole('button', { name: 'Review test order' }).click();
  const review = await page.locator('#cart').innerText();
  const reviewPolicy = await page.locator('#checkout-policy .store-policy-text').innerText();
  check(reviewPolicy === lockedReturns && review.includes('Pending') && review.includes('Live payment step is gated'), 'gift review', { pending: review.includes('Pending'), paymentGated: review.includes('Live payment step is gated'), returns: reviewPolicy });
  const [receiptResponse] = await Promise.all([
    page.waitForResponse(response => response.url() === origin + '/api/store-preview' && response.request().method() === 'POST'),
    page.getByRole('button', { name: 'Save synthetic order' }).click(),
  ]);
  const { order } = await receiptResponse.json();
  await page.getByRole('heading', { name: 'Payment is disabled' }).waitFor();
  const receiptPolicy = await page.locator('#receipt-policy').innerText();
  const payDisabled = await page.getByRole('button', { name: 'Pay', exact: true }).isDisabled();
  check(receiptResponse.status() === 201 && order.status === 'payment_gated' && order.payment.chargeCents === 0 && order.fulfillment === 'disabled' && payDisabled && records.has(order.id) && receiptPolicy === lockedReturns, 'gift synthetic persistence and receipt', { http: receiptResponse.status(), status: order.status, chargeCents: order.payment.chargeCents, fulfillment: order.fulfillment, payDisabled, persisted: records.has(order.id), returns: receiptPolicy });
  const persistedPolicy = records.get(order.id)?.returnsPolicy;
  check(persistedPolicy === lockedReturns, 'saved order returnsPolicy', persistedPolicy);
  check(errors.length === 0, 'browser page errors', errors);

  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, deviceScaleFactor: 1, hasTouch: true });
  await mobile.route('**/*', route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  for (const path of ['/', '/store-preview/']) {
    await mobile.goto(origin + path);
    const widths = await mobile.evaluate(() => ({ viewport: document.documentElement.clientWidth, document: document.documentElement.scrollWidth }));
    check(widths.viewport === widths.document, '390px containment ' + path, widths);
  }

  for (const [quantity, shippingMethod, expected] of [[2, 'standard', 1598], [1, 'priority', 1499], [2, 'priority', null]]) {
    const response = await fetch(origin + '/api/store-preview', {
      method: 'POST',
      headers: { 'content-type': 'application/json', origin },
      body: JSON.stringify({ requestId: randomUUID(), items: [{ sku: 'BOOK1-PB', quantity }], shippingMethod }),
    });
    const { order, error } = await response.json();
    const observed = { http: response.status, cents: order?.shipping.handlingAndShippingCents, status: order?.shipping.status, error };
    const ok = expected === null ? response.status >= 400 || observed.cents === null : response.status === 201 && observed.cents === expected;
    check(ok, 'book shipping ' + quantity + ' ' + shippingMethod, observed);
  }

  for (const productPage of [page, mobile]) {
    const width = productPage.viewportSize().width;
    await productPage.goto(origin + '/books.html');
    const expectedNavy = 'linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57))';
    const books = [
      [1, 'The No-Fear Secret™', 'September 30, 2026', 'Get Pre-Order Updates'],
      [2, 'Little Kids Can Do BIG Things Miracle™', 'October 30, 2026', 'Get Release Updates'],
    ];
    for (const [number, title, date, update] of books) {
      const card = productPage.locator('.book-feature').filter({ has: productPage.getByRole('heading', {name: title, exact: true}) });
      const text = await card.innerText();
      const cardTheme = await card.evaluate(node => getComputedStyle(node).backgroundImage);
      const dateText = (await card.locator('.eyebrow').textContent()).trim();
      const updateText = (await card.getByRole('link').first().textContent()).trim();
      const cardStatus = number === 1
        ? text.includes('$14.99') && text.includes('$19.99') && text.includes('Standard Book One shipping is $7.99 per book. Priority shipping for one book is $14.99.')
        : !text.includes('$') && await card.getByRole('link', {name: /checkout|buy/i}).count() === 0;
      await card.locator('[data-book-modal]').click();
      const modal = productPage.locator('#book' + number + '-story .book-modal-dialog');
      await modal.waitFor();
      const storyTheme = await modal.evaluate(node => getComputedStyle(node).backgroundImage);
      check(cardStatus && dateText.includes(date) && updateText === update && cardTheme === expectedNavy && storyTheme === expectedNavy,
        width + 'px Book ' + number + ' card and story', {title, dateText, updateText, cardStatus, cardTheme, storyTheme});
      await modal.getByRole('button', {name: 'Close book description'}).click();
    }
  }
  for (const [pathname, expected] of [['/gift-box.html', '$69.99 plus shipping and handling'], ['/gear.html', 'Kids’ sizes are $19.99']]) {
    await page.goto(origin + pathname);
    const strings = await page.locator('main').innerText();
    check(strings.includes(expected), 'standalone regulated label ' + pathname, strings.split('\n').find(line => /pricing and ordering|retail price and ordering|shipping rate|\$69\.99|\$19\.99/i.test(line)) ?? '<absent>');
  }
} finally {
  await browser?.close();
  server.close();
}
