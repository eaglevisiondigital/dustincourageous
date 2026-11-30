import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import test from 'node:test';
import { handleStorePreview } from './index.mjs';
import { readPolicy } from './store.mjs';

const url = 'https://deploy-preview.example.com/api/store-preview';
const pendingPolicy = readPolicy(() => undefined);

function fixture(deployContext = 'deploy-preview', policy = pendingPolicy) {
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
  const request = (data, origin = new URL(url).origin) => {
    const options = data === undefined ? {} : {
      method: 'POST',
      headers: { 'content-type': 'application/json', origin },
      body: JSON.stringify(data),
    };
    return handleStorePreview(new Request(url, options), { deployContext, policy, openStore: () => store });
  };
  return { records, request };
}

const examples = [
  ['BOOK1-PB', 1499, 0],
  ['BOOK1-HC', 1999, 0],
  ['GIFT-BOX', 6999, 0],
  ['CLUB-CHILD', 0, 999],
  ['CLUB-FAMILY', 0, 1999],
  ['CLUB-MINISTRY', 0, 4900],
  ['SHIRT-KIDS', 1999, 0],
  ['SHIRT-ADULT', 2500, 0],
];

test('every product or variant persists as a synthetic USD order at the payment gate', async () => {
  const { records, request } = fixture();
  for (const [sku, merchandiseCents, monthlyCents] of examples) {
    const response = await request({ requestId: randomUUID(), items: [{ sku, quantity: 1 }] });
    assert.equal(response.status, 201);
    const { order } = await response.json();
    assert.deepEqual(records.get(order.id), order);
    assert.equal(order.items[0].sku, sku);
    assert.equal(order.status, 'payment_gated');
    assert.equal(order.fulfillment, 'disabled');
    assert.equal(order.synthetic, true);
    assert.deepEqual(order.payment, { status: 'disabled', chargeCents: 0 });
    assert.deepEqual(order.totals, { merchandiseCents, monthlyCents });
    const book = sku.startsWith('BOOK1-');
    assert.equal(order.shipping.status, book ? 'configured' : merchandiseCents ? 'pending_approval' : 'not_applicable');
    assert.equal(order.shipping.handlingAndShippingCents, book ? 799 : null);
    assert.equal(order.returnsPolicy, pendingPolicy.returns);
  }
  assert.equal(records.size, 8);
});

test('ordinary production and branch contexts cannot open preview order storage', async () => {
  for (const context of ['production', 'branch-deploy', 'preview-server', undefined]) {
    const call = method => handleStorePreview(new Request(url, { method }), {
      deployContext: context,
      openStore: () => assert.fail('opened storage out of preview'),
      policy: pendingPolicy,
    });
    assert.equal((await call('GET')).status, 404);
    assert.equal((await call('POST')).status, 404);
  }
});

test('concurrent retries use one persisted order and an altered cart cannot overwrite it', async () => {
  const { records, request } = fixture();
  const payload = { requestId: randomUUID(), items: [{ sku: 'SHIRT-ADULT', quantity: 2 }, { sku: 'CLUB-CHILD', quantity: 1 }] };
  const firstTwo = await Promise.all([request(payload), request(payload)]);
  assert.deepEqual(firstTwo.map(response => response.status).sort(), [200, 201]);
  const [left, right] = await Promise.all(firstTwo.map(response => response.json()));
  assert.deepEqual(left, right);
  assert.deepEqual(left.order.totals, { merchandiseCents: 5000, monthlyCents: 999 });
  assert.equal((await request({ ...payload, items: [{ sku: 'SHIRT-KIDS', quantity: 1 }] })).status, 409);
  assert.equal(records.size, 1);
});

test('spoofed pricing, buyer data, duplicate items and multiple membership tiers are rejected', async () => {
  const { records, request } = fixture();
  const base = { requestId: randomUUID(), items: [{ sku: 'BOOK1-PB', quantity: 1 }] };
  assert.equal((await request({ ...base, contact: { email: 'forged@example.com' } })).status, 400);
  assert.equal((await request({ ...base, items: [{ ...base.items[0], unitCents: 1 }] })).status, 400);
  assert.equal((await request({ ...base, items: [...base.items, ...base.items] })).status, 400);
  assert.equal((await request({ ...base, items: [{ sku: 'CLUB-CHILD', quantity: 1 }, { sku: 'CLUB-FAMILY', quantity: 1 }] })).status, 400);
  assert.equal((await request(base, 'https://different.example.com')).status, 403);
  assert.equal(records.size, 0);
});

test('shipping fields follow the book ruling and leave the gift box rate unset', () => {
  assert.deepEqual(pendingPolicy.shipping, {
    bookStandardPerBookCents: 799,
    bookPriorityPerBookCents: 1499,
    giftBoxPerBoxCents: null,
    other: null,
  });
  assert.deepEqual(readPolicy(key => ({ STORE_SHIPPING_METHOD: 'Fixture' })[key]), pendingPolicy);
  assert.deepEqual(readPolicy(key => ({
    STORE_SHIPPING_METHOD: 'Fixture',
    STORE_SHIPPING_HANDLING_CENTS: '123',
    STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS: '456',
  })[key]), {
    shipping: { ...pendingPolicy.shipping, giftBoxPerBoxCents: 456, other: { method: 'Fixture', cents: 123 } },
    returns: pendingPolicy.returns,
  });
});

test('shipping quotes distinguish book rates from pending box shipping', async () => {
  const { records, request } = fixture();
  const payload = {
    requestId: randomUUID(),
    items: [{ sku: 'BOOK1-PB', quantity: 1 }, { sku: 'BOOK1-HC', quantity: 2 }],
  };
  const multiBookPriority = await request({ ...payload, shippingMethod: 'priority' });
  assert.equal(multiBookPriority.status, 400);
  assert.equal(records.size, 0);
  const standard = await request(payload);
  assert.equal(standard.status, 201);
  assert.equal((await standard.json()).order.shipping.handlingAndShippingCents, 2397);
  const oneBook = { requestId: randomUUID(), items: [{ sku: 'BOOK1-HC', quantity: 1 }] };
  const priority = await request({ ...oneBook, shippingMethod: 'priority' });
  assert.equal(priority.status, 201);
  assert.equal((await priority.json()).order.shipping.handlingAndShippingCents, 1499);
  assert.equal((await request({ ...oneBook, shippingMethod: 'standard' })).status, 409);
  assert.equal((await request({ ...payload, shippingMethod: null })).status, 400);
  assert.equal((await request({ ...payload, shippingMethod: 'toString' })).status, 400);
  const mixed = await request({
    requestId: randomUUID(), items: [...payload.items, { sku: 'GIFT-BOX', quantity: 1 }],
  });
  assert.equal(mixed.status, 201);
  const { order } = await mixed.json();
  assert.equal(order.shipping.status, 'pending_approval');
  assert.equal(order.shipping.handlingAndShippingCents, null);
  assert.deepEqual(order.shipping.components, [
    { method: 'Standard book shipping', cents: 2397 },
    { method: 'Gift Box shipping and handling', cents: null },
  ]);
  assert.equal((await request({
    ...payload, requestId: randomUUID(), items: [{ sku: 'GIFT-BOX', quantity: 1 }], shippingMethod: 'priority',
  })).status, 400);
});
