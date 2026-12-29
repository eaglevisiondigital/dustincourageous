import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';
import { setTimeout as wait } from 'node:timers/promises';

const {
  STORE_PREVIEW_URL: origin,
  STORE_PREVIEW_COMMIT: commit,
  STORE_PREVIEW_CHROMIUM: executablePath,
} = process.env;
const local = /^http:\/\/127\.0\.0\.1:\d+$/.test(origin ?? '');
if (!local) assert.match(origin ?? '', /^https:\/\/deploy-preview-\d+--dustincourageous\.netlify\.app$/);
assert.match(commit ?? '', /^[a-f0-9]{40}$/);
const output = path.resolve('store-preview-evidence');
await mkdir(output, { recursive: true });

async function waitForExactDeploy() {
  const deadline = Date.now() + 180_000;
  while (Date.now() < deadline) {
    try {
      const result = await fetch(`${origin}/store-preview/revision.json`, {
        cache: 'no-store',
        signal: AbortSignal.timeout(5000),
      });
      if (result.ok && (await result.json()).commit === commit) return;
    } catch { /* Netlify is still making the exact deploy available. */ }
    await wait(5000);
  }
  throw new Error(`Netlify did not serve Deploy Preview revision ${commit}`);
}
await waitForExactDeploy();
const catalogResponse = await fetch(`${origin}/api/store-preview`);
assert.equal(catalogResponse.status, 200);
const { catalog, merchant, policy } = await catalogResponse.json();
assert.deepEqual(merchant, { legalName: 'Dustin Courageous LLC', tradeName: 'Dustin Courageous' });
assert.equal(policy.shipping.bookStandardPerBookCents, 799);
assert.equal(policy.shipping.bookPriorityPerBookCents, 1499);
assert.deepEqual(policy.shipping.giftBoxPerBoxCents, { standard: 1500, priority: 2299, overnight: 4500 });

const browser = await chromium.launch({ executablePath });
const context = await browser.newContext({ viewport: { width: 1440, height: 1040 } });
await context.tracing.start({ screenshots: true, snapshots: true });
const page = await context.newPage();
const errors = [];
page.on('pageerror', error => errors.push(error.message));
const expectedReturnsPolicy = 'All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.';
const expected = {
  'BOOK1-PB': [1699, 0], 'BOOK1-HC': [2499, 0], 'BOOK2-PB': [1199, 0], 'GIFT-BOX': [6999, 0],
  'CLUB-CHILD': [0, 995], 'CLUB-FAMILY': [0, 1999], 'CLUB-FAMILY-7': [0, 2999], 'CLUB-MINISTRY': [0, 4999],
  'SHIRT-KIDS': [1999, 0], 'SHIRT-ADULT': [2500, 0],
};
assert.deepEqual(catalog.map(product => product.sku).sort(), Object.keys(expected).sort());
const cases = [];
for (const [sku, [merchandiseCents, monthlyCents]] of Object.entries(expected)) {
  await page.goto(`${origin}/store-preview/`);
  const option = page.locator(`[data-sku="${sku}"]`);
  await option.waitFor();
  const displayPrice = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
    .format((merchandiseCents || monthlyCents) / 100);
  assert.equal(await option.locator('strong').textContent(), monthlyCents ? `${displayPrice} / month` : displayPrice);
  await option.getByRole('button', { name: /Add/ }).click();
  assert.equal(await page.locator('#cart-count').textContent(), '1');
  const group = option.locator('xpath=ancestor::article');
  if (sku === 'BOOK2-PB') {
    assert.equal(await group.getAttribute('id'), 'book-two');
    assert.match(await group.innerText(), /Little Kids Can Do BIG Things Miracle/);
    assert.equal(await group.locator('img').getAttribute('src'), '/assets/images/book2-front.jpeg');
  }
  if (sku === 'GIFT-BOX') {
    const contents = await group.innerText();
    assert.match(contents, /Signed hardcover Book One, personally signed by Dave Fowler/);
    assert.match(contents, /Official Dustin Courageous autograph/);
    assert.match(contents, /Premium DC Gift Box with an inside message/);
  }
  await group.scrollIntoViewIfNeeded();
  const catalogShot = `${sku}-1-catalog.png`;
  await page.screenshot({ path: path.join(output, catalogShot), animations: 'disabled' });

  await page.getByRole('button', { name: 'Review test order' }).click();
  await page.locator('#checkout').waitFor();
  if (sku === 'BOOK1-HC') await page.getByLabel('Book shipping').selectOption('priority');
  const checkout = await page.locator('#cart').innerText();
  assert.match(checkout, /Live payment step is gated/);
  assert.equal(await page.locator('#checkout-policy .store-policy-text').innerText(), expectedReturnsPolicy);
  assert.match(await page.locator('footer').innerText(), /Dustin Courageous LLC, DBA Dustin Courageous/);
  assert.equal(checkout.includes('Shipping and handling'), Boolean(merchandiseCents));
  const reviewShot = `${sku}-2-review.png`;
  await page.locator('#cart').screenshot({ path: path.join(output, reviewShot), animations: 'disabled' });

  const [post] = await Promise.all([
    page.waitForResponse(response => response.url() === `${origin}/api/store-preview` && response.request().method() === 'POST'),
    page.getByRole('button', { name: 'Save synthetic order' }).click(),
  ]);
  assert.equal(post.status(), 201, await post.text());
  const { order } = await post.json();
  assert.equal(order.items[0].sku, sku);
  assert.equal(order.items[0].interval, monthlyCents ? 'month' : null);
  assert.deepEqual(order.merchant, merchant);
  assert.equal(order.synthetic, true);
  assert.equal(order.status, 'payment_gated');
  assert.equal(order.fulfillment, 'disabled');
  const shippingCents = { 'BOOK1-HC': 1499, 'BOOK1-PB': 799, 'BOOK2-PB': 799, 'GIFT-BOX': 1500 }[sku] ?? null;
  assert.equal(order.shipping.status, shippingCents ? 'configured' : merchandiseCents ? 'pending_approval' : 'not_applicable');
  assert.deepEqual(order.payment, { status: 'disabled', chargeCents: 0 });
  assert.deepEqual(order.totals, { merchandiseCents, monthlyCents });
  assert.equal(order.returnsPolicy, expectedReturnsPolicy);
  assert.equal(order.shipping.handlingAndShippingCents, shippingCents);
  if (sku === 'GIFT-BOX') {
    assert.deepEqual(order.shipping.components, [{ method: 'Standard Gift Box shipping and handling', cents: 1500 }]);
    assert.match(checkout, /Standard Gift Box shipping and handling · \$15\.00/);
  }

  await page.getByRole('heading', { name: 'Payment is disabled' }).waitFor();
  assert.equal(await page.getByRole('button', { name: 'Pay', exact: true }).isDisabled(), true);
  assert.match(await page.locator('#receipt-record').innerText(), new RegExp(order.id));
  const paymentShot = `${sku}-3-payment-gated.png`;
  await page.locator('#cart').screenshot({ path: path.join(output, paymentShot), animations: 'disabled' });

  const duplicate = await context.request.post(`${origin}/api/store-preview`, { data: post.request().postDataJSON() });
  assert.equal(duplicate.status(), 200);
  assert.deepEqual((await duplicate.json()).order, order);
  const orderFile = `${sku}-order.json`;
  await writeFile(path.join(output, orderFile), `${JSON.stringify(order, null, 2)}\n`);
  cases.push({
    sku, id: order.id, status: post.status(), retryStatus: duplicate.status(),
    payment: order.payment, fulfillment: order.fulfillment, orderStatus: order.status,
    shipping: order.shipping.components, files: [catalogShot, reviewShot, paymentShot, orderFile],
  });
}
assert.deepEqual(errors, []);
await context.tracing.stop({ path: path.join(output, 'store-checkout-walkthrough.zip') });
await context.close();

const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, deviceScaleFactor: 1, hasTouch: true });
await mobile.goto(`${origin}/store-preview/`);
await mobile.locator('[data-sku="GIFT-BOX"]').getByRole('button', { name: /Add/ }).click();
await mobile.getByRole('link', { name: /Cart/ }).click();
await mobile.getByRole('button', { name: 'Review test order' }).click();
assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth), 390);
await mobile.locator('#cart').screenshot({ path: path.join(output, 'GIFT-BOX-mobile-review.png'), animations: 'disabled' });
await browser.close();

await writeFile(path.join(output, 'walkthrough-index.json'), `${JSON.stringify({
  environment: local ? 'Local Deploy Preview build with a test order store' : 'Netlify hosted Deploy Preview',
  url: origin,
  commit,
  merchant,
  shippingConfiguration: policy.shipping,
  cases,
}, null, 2)}\n`);
console.log(JSON.stringify(cases.map(({ sku, id, status, retryStatus }) => ({ sku, id, status, retryStatus })), null, 2));
