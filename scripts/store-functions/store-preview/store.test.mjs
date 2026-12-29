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
  ['BOOK1-PB', 1699, 0],
  ['BOOK1-HC', 2499, 0],
  ['BOOK2-PB', 1199, 0],
  ['GIFT-BOX', 6999, 0],
  ['CLUB-CHILD', 0, 995],
  ['CLUB-FAMILY', 0, 1999],
  ['CLUB-FAMILY-7', 0, 2999],
  ['CLUB-MINISTRY', 0, 4999],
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
    const shippingCents = sku.startsWith('BOOK') ? 799 : sku === 'GIFT-BOX' ? 1500 : null;
    assert.equal(order.shipping.status, shippingCents ? 'configured' : merchandiseCents ? 'pending_approval' : 'not_applicable');
    assert.equal(order.shipping.handlingAndShippingCents, shippingCents);
    assert.equal(order.returnsPolicy, pendingPolicy.returns);
  }
  assert.equal(records.size, examples.length);
});

test('Book Two preview offers only the paperback at the server price', async () => {
  const { request } = fixture();
  const { catalog } = await (await request()).json();
  const books = catalog.filter(item => item.group === 'Book Two');
  assert.deepEqual(books.map(item => [item.sku, item.option, item.cents, item.image]),
    [['BOOK2-PB', 'Paperback', 1199, 'book2-front.jpeg']]);
  for (const line of [{ sku: 'BOOK2-PB', unitCents: 1 }, { sku: 'BOOK2-HC' }]) {
    assert.equal((await request({ requestId: randomUUID(), items: [{ ...line, quantity: 1 }] })).status, 400);
  }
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
  assert.deepEqual(left.order.totals, { merchandiseCents: 5000, monthlyCents: 995 });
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

test('shipping fields follow the separate book and Gift Box rulings', () => {
  assert.deepEqual(pendingPolicy.shipping, {
    bookStandardPerBookCents: 799,
    bookPriorityPerBookCents: 1499,
    giftBoxPerBoxCents: { standard: 1500, priority: 2299, overnight: 4500 },
    other: null,
  });
  assert.deepEqual(readPolicy(key => ({ STORE_SHIPPING_METHOD: 'Fixture' })[key]), pendingPolicy);
  assert.deepEqual(readPolicy(key => ({ STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS: '456' })[key]), pendingPolicy);
  assert.deepEqual(readPolicy(key => ({
    STORE_SHIPPING_METHOD: 'Fixture',
    STORE_SHIPPING_HANDLING_CENTS: '123',
  })[key]), {
    shipping: { ...pendingPolicy.shipping, other: { method: 'Fixture', cents: 123 } },
    returns: pendingPolicy.returns,
  });
});

test('shipping quotes apply separately selected book and Gift Box rates', async () => {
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
  assert.equal(order.shipping.status, 'configured');
  assert.equal(order.shipping.handlingAndShippingCents, 3897);
  assert.deepEqual(order.shipping.components, [
    { method: 'Standard book shipping', cents: 2397 },
    { method: 'Standard Gift Box shipping and handling', cents: 1500 },
  ]);
  const distinctMethods = await request({
    requestId: randomUUID(), items: [...oneBook.items, { sku: 'GIFT-BOX', quantity: 1 }],
    shippingMethod: 'priority', giftBoxShippingMethod: 'overnight',
  });
  assert.equal(distinctMethods.status, 201);
  const { order: mixedOrder } = await distinctMethods.json();
  assert.deepEqual(mixedOrder.shipping.components, [
    { method: 'Priority book shipping', cents: 1499 },
    { method: 'Overnight Gift Box shipping and handling', cents: 4500 },
  ]);
  assert.equal(mixedOrder.shipping.handlingAndShippingCents, 5999);
  assert.equal(mixedOrder.totals.merchandiseCents, 9498);
  assert.equal((await request({
    ...payload, requestId: randomUUID(), items: [{ sku: 'GIFT-BOX', quantity: 1 }], shippingMethod: 'priority',
  })).status, 400);
});

test('Gift Box quotes and checkout identity preserve each ruled method and existing records', async t => {
  const { records, request } = fixture();
  for (const [giftBoxShippingMethod, cents] of [['standard', 1500], ['priority', 2299], ['overnight', 4500]]) {
    const payload = { requestId: randomUUID(), items: [{ sku: 'GIFT-BOX', quantity: 2 }], giftBoxShippingMethod };
    const response = await request(payload);
    assert.equal(response.status, 201);
    const { order } = await response.json();
    assert.equal(order.shipping.giftBoxSelection, giftBoxShippingMethod);
    assert.equal(order.shipping.handlingAndShippingCents, cents * 2);
    assert.equal(order.totals.merchandiseCents, 13998);
    assert.deepEqual(records.get(order.id), order);
    const replay = await request(payload);
    assert.equal(replay.status, 200);
    assert.deepEqual((await replay.json()).order, order);
    const different = giftBoxShippingMethod === 'standard' ? 'priority' : 'standard';
    const changed = await request({ ...payload, giftBoxShippingMethod: different });
    assert.equal(changed.status, 409);
    t.diagnostic(`${giftBoxShippingMethod}: one box ${cents} cents, two boxes ${order.shipping.handlingAndShippingCents} cents, merchandise ${order.totals.merchandiseCents} cents, first HTTP ${response.status}, same-method replay HTTP ${replay.status}, changed method HTTP ${changed.status}`);
  }

  const payload = { requestId: randomUUID(), items: [{ sku: 'GIFT-BOX', quantity: 1 }] };
  const { order } = await (await request(payload)).json();
  delete order.shipping.giftBoxSelection;
  const historic = order.shipping.components[0];
  historic.method = 'Gift Box shipping and handling';
  historic.cents = null;
  order.shipping.status = 'pending_approval';
  order.shipping.method = historic.method;
  order.shipping.handlingAndShippingCents = null;
  records.set(order.id, order);
  const historicReplay = await request(payload);
  assert.equal(historicReplay.status, 200);
  assert.deepEqual((await historicReplay.json()).order, order);
  t.diagnostic(`Historic order without Gift Box method: replay HTTP ${historicReplay.status}, original receipt and previously pending shipping preserved`);
});
