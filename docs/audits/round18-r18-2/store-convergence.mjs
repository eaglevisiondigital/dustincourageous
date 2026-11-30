import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { parseCart } from '../../../scripts/store-functions/store-preview/store.mjs';

export async function verifyStoreConvergence({
  context, endpoint, env, evidenceDirectory, gatewayCalls, origin, recordedIds, sandboxLedger, submit, syntheticRecords,
}) {
  const page = await context.newPage();
  const beforeDispatch = gatewayCalls.length;
  const beforeRecords = (await recordedIds()).length;
  const items = [{ sku: 'BOOK1-PB', quantity: 2 }];
  const rejected = await submit({ requestId: randomUUID(), items, shippingMethod: 'priority' });
  assert.deepEqual(rejected, {
    status: 400, body: { error: 'Priority shipping is available only when the cart contains one book.' },
  });
  assert.equal(gatewayCalls.length, beforeDispatch);
  assert.equal((await recordedIds()).length, beforeRecords);
  const quote = await submit({ requestId: randomUUID(), items, shippingMethod: 'standard' });
  assert.equal(quote.status, 200);
  assert.equal(quote.body.order.shipping.handlingAndShippingCents, 1598);
  assert.equal(quote.body.order.payment.chargeCents, 0);
  assert.equal((await recordedIds()).length, beforeRecords);
  console.log(`Combined sandbox shipping: priority HTTP ${rejected.status} "${rejected.body.error}"; standard quote HTTP ${quote.status}, ${quote.body.order.shipping.handlingAndShippingCents} cents; checkout records added=0; fixture dispatches added=0; charge=0`);

  await page.goto(`${origin}/store-preview/`);
  for (const sku of ['BOOK1-PB', 'BOOK1-HC']) await page.locator(`[data-sku="${sku}"] button`).click();
  await page.getByRole('button', { name: 'Review test order' }).click();
  assert.equal(await page.locator('#book-shipping option[value="priority"]').isDisabled(), true);
  assert.match(await page.locator('#totals').innerText(), /\$15\.98/);
  console.log('Combined browser shipping: two distinct books show $15.98 standard shipping and an unavailable priority option');

  for (const mode of ['sandbox', 'synthetic']) {
    const requestId = randomUUID();
    const sandbox = mode === 'sandbox';
    const id = `${sandbox ? 'SANDBOX' : 'TEST'}-${requestId}`;
    const cart = parseCart({ requestId, items, shippingMethod: 'standard' });
    const record = { status: 'processing', items: cart.items, shipping: { selection: 'priority' } };
    const claim = path.join(sandboxLedger, `${id}.claim.json`);
    if (sandbox) {
      await writeFile(claim, JSON.stringify(record));
    } else {
      env.delete('DC_NMI_SANDBOX_ENABLED');
      syntheticRecords.set(id, { value: { ...record, status: 'payment_gated' }, etag: 'historic-fixture' });
    }
    await page.evaluate(({ requestId, sandbox }) => {
      sessionStorage.setItem('dc-store-preview-cart', JSON.stringify({
        requestId, items: [['BOOK1-PB', 2]], shippingMethod: 'priority', checkoutNeedsReview: sandbox,
      }));
    }, { requestId, sandbox });
    await page.reload();
    await page.getByRole('button', { name: 'Check saved test order' }).waitFor();
    assert.match(await page.locator('#prior-priority-reference').innerText(), new RegExp(id));
    assert.equal(await page.locator('#checkout').isVisible(), false);
    assert.equal(await page.locator('#replace-priority-attempt').isVisible(), false);
    assert.equal(await page.locator('.store-option button:enabled').count(), 0);
    const lookup = page.waitForResponse(response => response.url() === endpoint && response.request().method() === 'POST');
    await page.getByRole('button', { name: 'Check saved test order' }).click();
    const response = await lookup;
    assert.equal(response.status(), 200);
    assert.deepEqual(await response.json(), { state: sandbox ? 'processing' : 'payment_gated' });
    assert.deepEqual(response.request().postDataJSON(), { requestId, items, shippingMethod: 'priority', priorPriorityMode: mode });
    await page.locator('#check-priority-attempt:enabled').waitFor();
    if (sandbox) {
      assert.deepEqual(JSON.parse(await readFile(claim, 'utf8')), record);
      await assert.rejects(readFile(path.join(sandboxLedger, `${id}.result.json`)), { code: 'ENOENT' });
      assert.equal(await page.locator('#replace-priority-attempt').isVisible(), false);
      assert.match(await page.locator('#prior-priority-status').innerText(), /Keep this checkout reference for reconciliation/);
      const stored = await page.evaluate(() => JSON.parse(sessionStorage.getItem('dc-store-preview-cart')));
      assert.equal(stored.requestId, requestId);
      assert.equal(stored.shippingMethod, 'priority');
      assert.equal(stored.checkoutNeedsReview, true);
      if (evidenceDirectory) await page.locator('#prior-priority-attempt').screenshot({ path: path.join(evidenceDirectory, 'legacy-sandbox-review-held.png') });
    } else {
      assert.deepEqual(syntheticRecords.get(id), { value: { ...record, status: 'payment_gated' }, etag: 'historic-fixture' });
      await page.locator('#replace-priority-attempt').click();
      const stored = await page.evaluate(() => JSON.parse(sessionStorage.getItem('dc-store-preview-cart')));
      assert.equal(stored.requestId, undefined);
      assert.equal(stored.shippingMethod, 'standard');
      assert.equal(await page.locator('#review').isVisible(), true);
    }
    console.log(`Historic ${mode} test cart: matched original ${sandbox ? 'SANDBOX' : 'TEST'} reference; read-only HTTP 200 ${sandbox ? 'processing; original ID/priority preserved and checkout locked' : 'payment_gated; standard cart available after explicit restart'}; zero token submission`);
  }
  assert.equal(gatewayCalls.length, beforeDispatch);
  assert.equal((await recordedIds()).length, beforeRecords + 2);
  console.log('Historic checkout read-back: two seeded fixture records; checkout writes by lookup=0; fixture dispatches by lookup=0');

  const marketingWidths = [320, 390, 430, 1440];
  for (const prefix of ['', '/dustin-courageous-netlify']) {
    for (const width of marketingWidths) {
      await page.setViewportSize({ width, height: 820 });
      assert.equal((await page.goto(`${origin}${prefix}/index.html`)).status(), 200);
      const geometry = await page.locator('#launch-list form').evaluate(form => ({
        viewport: innerWidth, document: document.documentElement.scrollWidth,
        left: form.getBoundingClientRect().left, right: form.getBoundingClientRect().right,
      }));
      assert.equal(geometry.viewport, width);
      assert.equal(geometry.document, width);
      assert.ok(geometry.left >= 0 && geometry.right <= width && geometry.right > geometry.left);
      console.log(`${prefix ? 'Legacy mirror' : 'Store build'} homepage: viewport/document ${geometry.viewport}/${geometry.document}; Club email form contained`);
      if (width === 390 && evidenceDirectory) await page.locator('#launch-list').screenshot({ path: path.join(evidenceDirectory, `${prefix ? 'legacy' : 'root'}-home-form-390.png`) });
    }
    await page.setViewportSize({ width: 390, height: 820 });
    assert.equal((await page.goto(`${origin}${prefix}/gift-box.html`)).status(), 200);
    const gift = '$69.99 plus shipping and handling. The shipping rate is pending approval. Website ordering is not open yet.';
    assert.equal(await page.getByText(gift, { exact: true }).isVisible(), true);
    assert.equal((await page.goto(`${origin}${prefix}/gear.html`)).status(), 200);
    const gear = 'Kids’ sizes are $19.99. Adult sizes are $25.00. Website ordering is not open yet.';
    assert.equal(await page.getByText(gear, { exact: true }).isVisible(), true);
    assert.equal((await page.goto(`${origin}${prefix}/index.html`)).status(), 200);
    assert.equal(await page.getByRole('link', { name: 'Pre-Order Now', exact: true }).count(), 0);
    assert.ok(await page.getByRole('link', { name: 'Get Pre-Order Updates', exact: true }).count() > 0);
    console.log(`${prefix ? 'Legacy mirror' : 'Store build'} labels: "${gift}" and "${gear}"; Get Pre-Order Updates present; Pre-Order Now absent`);
  }
  await page.close();
}
