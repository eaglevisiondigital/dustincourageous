import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

const { STORE_PREVIEW_URL: origin, STORE_PREVIEW_COMMIT: commit, STORE_PREVIEW_CHROMIUM: executablePath } = process.env;
const local = /^http:\/\/127\.0\.0\.1:\d+$/.test(origin ?? '');
if (!local) assert.match(origin ?? '', /^https:\/\/deploy-preview-\d+--dustincourageous\.netlify\.app$/);
assert.match(commit ?? '', /^[a-f0-9]{40}$/);
const configuredFixtureShipping = local && process.env.STORE_PREVIEW_FIXTURE_SHIPPING === 'true';
const giftBoxShipping = configuredFixtureShipping ? 1234 : null;
const shirtShipping = configuredFixtureShipping ? 456 : null;
const revision = await fetch(`${origin}/store-preview/revision.json`, { signal: AbortSignal.timeout(5000) });
assert.equal((await revision.json()).commit, commit);

const output = path.resolve('store-preview-evidence', 'payment');
await mkdir(output, { recursive: true });
const endpoint = `${origin}/api/store-preview`;
const browser = await chromium.launch({ executablePath });
const context = await browser.newContext({ viewport: { width: 1440, height: 1200 } });
const page = await context.newPage();
const errors = [];
page.on('pageerror', error => errors.push(error.message));

const expectedReturnsPolicy = 'All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.';

const cases = [
  ['BOOK1-PB', 2298, 799, 0],
  ['BOOK1-HC', 3498, 1499, 0],
  ['GIFT-BOX', 6999 + giftBoxShipping, giftBoxShipping, 0],
  ['SHIRT-KIDS', 1999 + shirtShipping, shirtShipping, 0],
  ['SHIRT-ADULT', 2500 + shirtShipping, shirtShipping, 0],
  ['CLUB-CHILD', 999, null, 999],
  ['CLUB-FAMILY', 1999, null, 1999],
  ['CLUB-MINISTRY', 4900, null, 4900],
];
const records = [];

async function review(sku) {
  if (sku.startsWith('CLUB-')) {
    await page.goto(`${origin}/adventure-club.html`);
    await page.getByRole('link', { name: 'Preview Club checkout' }).click();
    await page.waitForURL('**/store-preview/#adventure-club');
  } else {
    await page.goto(`${origin}/store-preview/`);
  }
  await page.locator(`[data-sku="${sku}"]`).getByRole('button', { name: /Add/ }).click();
  await page.getByRole('button', { name: 'Review test order' }).click();
  await page.locator('#synthetic-payment').waitFor();
  assert.match(await page.locator('#cart').innerText(), /Live payment step is gated/);
  assert.equal(await page.locator('#checkout-policy').getByText(expectedReturnsPolicy, { exact: true }).isVisible(), true);
}

async function submit() {
  const [response] = await Promise.all([
    page.waitForResponse(candidate => candidate.url() === endpoint && candidate.request().method() === 'POST'),
    page.getByRole('button', { name: 'Save synthetic order' }).click(),
  ]);
  return response;
}

async function screenshot(name) {
  const file = `${name}.png`;
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.locator('#cart').screenshot({ path: path.join(output, file), animations: 'disabled' });
  return file;
}

try {
  for (const [sku, simulatedCents, shippingCents, monthlyCents] of cases) {
    await review(sku);
    if (sku === 'BOOK1-HC') await page.getByLabel('Book shipping').selectOption('priority');
    await page.locator('#payment-token').selectOption({ label: 'Simulate approval' });
    const reviewImage = await screenshot(`${sku}-token-step`);
    const response = await submit();
    assert.equal(response.status(), 201, await response.text());
    const { order } = await response.json();
    assert.equal(order.items[0].sku, sku);
    assert.equal(order.status, 'synthetic_confirmed');
    assert.equal(order.returnsPolicy, expectedReturnsPolicy);
    assert.equal(order.payment.mode, 'synthetic');
    assert.equal(order.payment.chargeCents, 0);
    assert.equal(order.payment.simulatedAmountCents, simulatedCents);
    assert.equal(order.shipping.handlingAndShippingCents, shippingCents);
    assert.equal(order.subscription?.monthlyCents ?? 0, monthlyCents);
    if (monthlyCents) assert.equal(order.subscription.clubAccess, 'disabled');
    await page.getByRole('heading', { name: 'Synthetic payment test complete' }).waitFor();
    assert.equal(await page.getByRole('button', { name: 'Pay', exact: true }).isDisabled(), true);
    assert.match(await page.locator('#receipt-record').innerText(), /Actual amount charged \$0\.00/);
    assert.equal(await page.locator('#receipt-policy').innerText(), expectedReturnsPolicy);
    if (!order.payment.quoteComplete) assert.match(await page.locator('#receipt-payment').innerText(), /Shipping and handling pending/);
    if (monthlyCents) assert.match(await page.locator('#receipt-subscription').innerText(), /Club access disabled/);
    const confirmationImage = await screenshot(`${sku}-confirmation`);

    const retry = await context.request.post(endpoint, { data: response.request().postDataJSON() });
    assert.equal(retry.status(), 200);
    assert.deepEqual((await retry.json()).order, order);
    assert.doesNotMatch(JSON.stringify(order), /dc-synthetic-approved/);
    const orderFile = `${sku}-order.json`;
    await writeFile(path.join(output, orderFile), `${JSON.stringify(order, null, 2)}\n`);
    records.push({
      sku, orderId: order.id, subscriptionId: order.subscription?.id ?? null,
      initialStatus: response.status(), duplicateStatus: retry.status(),
      actualChargeCents: order.payment.chargeCents, simulatedCents, shippingCents, monthlyCents,
      files: [reviewImage, confirmationImage, orderFile],
    });
  }

  await review('CLUB-FAMILY');
  for (const [label, status, code] of [
    ['Simulate decline', 402, 'test_payment_declined'],
    ['Simulate a gateway failure', 503, 'test_payment_failed'],
  ]) {
    await page.locator('#payment-token').selectOption({ label });
    const response = await submit();
    assert.equal(response.status(), status);
    const body = await response.json();
    assert.equal(body.code, code);
    assert.equal(body.order, undefined);
    await page.getByText(body.error, { exact: true }).waitFor();
    assert.equal(await page.locator('#receipt').isVisible(), false);
    records.push({ sku: 'CLUB-FAMILY', code, status, orderReturned: false, files: [await screenshot(code)] });
  }

  await page.getByRole('link', { name: 'Store policies' }).click();
  await page.waitForURL('**/store-preview/policy.html');
  assert.equal(await page.locator('#returns-policy').innerText(), expectedReturnsPolicy);
  const staticPolicyContext = await browser.newContext({ javaScriptEnabled: false });
  try {
    const staticPolicyPage = await staticPolicyContext.newPage();
    await staticPolicyPage.goto(`${origin}/store-preview/policy.html`);
    assert.equal(await staticPolicyPage.locator('#returns-policy').innerText(), expectedReturnsPolicy);
  } finally {
    await staticPolicyContext.close();
  }
  await page.screenshot({ path: path.join(output, 'returns-policy-page.png'), animations: 'disabled' });
  assert.deepEqual(errors, []);
  await writeFile(path.join(output, 'payment-walkthrough.json'), `${JSON.stringify({
    environment: local ? 'Local Deploy Preview build, isolated checkout store and loopback NMI fixture' : 'Netlify Deploy Preview, isolated checkout store and local NMI simulator',
    commit, cases: records, policyPage: 'returns-policy-page.png',
  }, null, 2)}\n`);
  console.log(JSON.stringify(records.map(({ sku, initialStatus, duplicateStatus, code, status }) =>
    ({ sku, initialStatus, duplicateStatus, code, status })), null, 2));
} finally {
  await browser.close();
}
