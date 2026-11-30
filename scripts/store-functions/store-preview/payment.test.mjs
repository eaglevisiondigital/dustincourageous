import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import test from 'node:test';
import { mountNmiHostedFields } from '../../store-preview/nmi-hosted-fields.mjs';
import { handleStorePreview } from './index.mjs';
import { readPolicy } from './store.mjs';
import { createLiveNmiGateway, makeNmiPaymentRequest, readNmiActivation, simulateNmiPayment, testTokens } from './nmi.mjs';

const expectedReturnsPolicy = 'All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.';
const endpoint = 'https://deploy-preview.example.test/api/store-preview';

function setup({ context = 'deploy-preview', simulate = simulateNmiPayment } = {}) {
  const records = new Map();
  const requests = [];
  let sequence = 0;
  const store = {
    async setJSON(key, value, { onlyIfNew, onlyIfMatch }) {
      const prior = records.get(key);
      if ((onlyIfNew && prior) || (onlyIfMatch && prior?.etag !== onlyIfMatch)) return { modified: false };
      assert.ok(onlyIfNew || onlyIfMatch);
      const etag = String(++sequence);
      records.set(key, { value: structuredClone(value), etag });
      return { modified: true, etag };
    },
    async get(key, options) {
      assert.equal(options.consistency, 'strong');
      return structuredClone(records.get(key)?.value ?? null);
    },
  };
  const call = (payload, method = 'POST') => handleStorePreview(new Request(endpoint, {
    method,
    body: payload === undefined ? undefined : JSON.stringify(payload),
    headers: { 'content-type': 'application/json', origin: new URL(endpoint).origin },
  }), {
    deployContext: context,
    openStore: () => store,
    policy: readPolicy(() => undefined),
    simulate: async request => {
      requests.push(request);
      return simulate(request);
    },
  });
  return { call, records, requests };
}

const cart = (sku, paymentToken) => ({
  requestId: randomUUID(), items: [{ sku, quantity: 1 }],
  ...(paymentToken === undefined ? {} : { paymentToken }),
});

test('the deployment boundary exposes named test tokens only in preview and local development', async () => {
  for (const context of ['deploy-preview', 'dev']) {
    const { call } = setup({ context });
    const { payment } = await (await call(undefined, 'GET')).json();
    assert.deepEqual(payment, { live: false, mode: 'synthetic', testTokens });
  }
  for (const context of ['production', 'branch-deploy']) {
    const { call, requests, records } = setup({ context });
    assert.equal((await call(undefined, 'GET')).status, 404);
    assert.equal((await call(cart('BOOK1-PB', testTokens.approved))).status, 404);
    assert.equal(requests.length, 0);
    assert.equal(records.size, 0);
  }
});

for (const [sku, initialCents, monthlyCents, shippingCents, shippingMethod = 'standard', quantity = 1] of [
  ['BOOK1-PB', 2298, 0, 799],
  ['BOOK1-HC', 3498, 0, 1499, 'priority'],
  ['BOOK1-PB', 4596, 0, 1598, 'standard', 2],
  ['GIFT-BOX', 6999, 0, null],
  ['SHIRT-KIDS', 1999, 0, null],
  ['SHIRT-ADULT', 2500, 0, null],
  ['CLUB-CHILD', 999, 999, null],
  ['CLUB-FAMILY', 1999, 1999, null],
  ['CLUB-MINISTRY', 4900, 4900, null],
]) {
  test(`synthetic token → NMI request contract → stored confirmation for ${sku} × ${quantity} (${shippingMethod})`, async () => {
    const { call, records, requests } = setup();
    const input = cart(sku, testTokens.approved);
    const preview = await (await call(undefined, 'GET')).json();
    const response = await call({
      ...input, items: [{ sku, quantity }], shippingMethod, paymentToken: preview.payment.testTokens.approved,
    });
    assert.equal(response.status, 201);
    const { order } = await response.json();
    assert.equal(order.items[0].sku, sku);
    assert.equal(order.status, 'synthetic_confirmed');
    assert.equal(order.payment.status, 'test_approved');
    assert.equal(order.payment.chargeCents, 0);
    assert.equal(order.payment.simulatedAmountCents, initialCents);
    assert.equal(order.payment.quoteComplete, Boolean(monthlyCents || shippingCents !== null));
    assert.equal(order.shipping.handlingAndShippingCents, shippingCents);
    assert.equal(order.fulfillment, 'disabled');
    assert.equal(order.returnsPolicy, expectedReturnsPolicy);
    assert.deepEqual(records.get(order.id).value, { status: 'confirmed', order });
    assert.equal(JSON.stringify(records.get(order.id)).includes(testTokens.approved), false);
    assert.equal(requests.length, 1);
    assert.equal(requests[0].path, monthlyCents ? '/subscriptions' : '/payments/sale');
    const sent = requests[0].body;
    assert.deepEqual(sent.payment_details, { payment_token: testTokens.approved });
    assert.equal(sent.order_details.order_id, order.id);
    assert.equal(sent.amount, initialCents / 100);
    if (monthlyCents) {
      assert.equal(sent.plan_amount, monthlyCents / 100);
      assert.equal(sent.type, 'sale');
      assert.equal(sent.plan_payments, 0);
      assert.equal(sent.month_frequency, 1);
      assert.equal(order.subscription.clubAccess, 'disabled');
      assert.equal(order.subscription.monthlyCents, monthlyCents);
      assert.equal(order.subscription.nextBillingDate.replaceAll('-', ''), sent.start_date);
    } else {
      assert.equal(order.subscription, null);
    }
  });
}

test('multi-book priority is rejected before storage or synthetic dispatch', async () => {
  for (const items of [
    [{ sku: 'BOOK1-PB', quantity: 2 }],
    [{ sku: 'BOOK1-PB', quantity: 1 }, { sku: 'BOOK1-HC', quantity: 1 }],
  ]) {
    const { call, records, requests } = setup();
    const response = await call({
      requestId: randomUUID(), items, shippingMethod: 'priority', paymentToken: testTokens.approved,
    });
    assert.equal(response.status, 400);
    assert.deepEqual(await response.json(), {
      error: 'Priority shipping is available only when the cart contains one book.',
    });
    assert.equal(records.size, 0);
    assert.equal(requests.length, 0);
  }
});

test('a partial mixed quote includes configured shipping and separates the recurring amount', async () => {
  const { call, requests } = setup();
  const response = await call({
    requestId: randomUUID(),
    items: [
      { sku: 'BOOK1-PB', quantity: 2 },
      { sku: 'GIFT-BOX', quantity: 1 },
      { sku: 'CLUB-FAMILY', quantity: 1 },
    ],
    shippingMethod: 'standard',
    paymentToken: testTokens.approved,
  });
  assert.equal(response.status, 201);
  const { order } = await response.json();
  assert.equal(order.shipping.status, 'pending_approval');
  assert.equal(order.shipping.handlingAndShippingCents, null);
  assert.deepEqual(order.shipping.components.map(({ cents }) => cents), [1598, null]);
  assert.equal(order.payment.quoteComplete, false);
  assert.equal(order.payment.chargeCents, 0);
  assert.equal(order.payment.simulatedAmountCents, 13594);
  assert.equal(order.subscription.monthlyCents, 1999);
  assert.equal(order.subscription.clubAccess, 'disabled');
  assert.equal(requests[0].path, '/subscriptions');
  assert.equal(requests[0].body.amount, 135.94);
  assert.equal(requests[0].body.plan_amount, 19.99);
});

test('system error and decline stop confirmation, order creation and opt-in to Club access', async () => {
  for (const [fixture, status, expected] of [['declined', 402, 'declined'], ['failed', 503, 'failed']]) {
    const { call, records, requests } = setup();
    const input = cart('CLUB-FAMILY', testTokens[fixture]);
    for (const token of [testTokens[fixture], testTokens.approved]) {
      const response = await call({ ...input, paymentToken: token });
      assert.equal(response.status, status);
      const outcome = await response.json();
      assert.equal(outcome.code, `test_payment_${expected}`);
      assert.match(outcome.error, /No test order was confirmed/);
      assert.equal(outcome.order, undefined);
    }
    assert.equal(records.size, 1);
    const record = [...records.values()][0].value;
    assert.equal(record.status, expected);
    assert.equal(record.order, undefined);
    assert.equal(record.subscription, undefined);
    assert.equal(requests.length, 1);
  }
});

test('only one concurrent payment can dispatch and a completed checkout replays the same order and subscription', async () => {
  let begin;
  let finish;
  const dispatchStarted = new Promise(resolve => { begin = resolve; });
  const allowDispatchToFinish = new Promise(resolve => { finish = resolve; });
  const { call, records, requests } = setup({ simulate: async request => {
    begin();
    await allowDispatchToFinish;
    return simulateNmiPayment(request);
  } });
  const input = cart('CLUB-FAMILY', testTokens.approved);
  const first = call(input);
  await dispatchStarted;
  try {
    const submitAgain = await call(input);
    assert.equal(submitAgain.status, 409);
    assert.equal((await submitAgain.json()).code, 'test_payment_pending');
    const alteredCart = await call({ ...input, items: [{ sku: 'CLUB-CHILD', quantity: 1 }] });
    assert.equal(alteredCart.status, 409);
    assert.equal(requests.length, 1);
  } finally {
    finish();
  }
  const response = await first;
  assert.equal(response.status, 201);
  const replay = await call(input);
  assert.equal(replay.status, 200);
  const created = await response.json();
  assert.equal(created.order.subscription.status, 'synthetic_active');
  assert.deepEqual(await replay.json(), created);
  assert.equal(requests.length, 1);
  assert.equal(records.size, 1);
});

test('an uncertain provider outcome is durable and cannot dispatch again', async () => {
  const { call, records, requests } = setup({ simulate: async () => { throw new Error('Fixture connection interrupted'); } });
  const input = cart('CLUB-FAMILY', testTokens.approved);
  for (const token of [testTokens.approved, testTokens.declined]) {
    const response = await call({ ...input, paymentToken: token });
    assert.equal(response.status, 409);
    const body = await response.json();
    assert.equal(body.code, 'test_payment_unknown');
    assert.equal(body.order, undefined);
  }
  assert.equal(requests.length, 1);
  assert.deepEqual([...records.values()].map(({ value }) => value.status), ['unknown']);
});

test('a stored gated checkout cannot be upgraded and malformed payment tokens never claim an order', async () => {
  const { call, records, requests } = setup();
  const input = cart('BOOK1-PB');
  for (const invalid of [null, true, {}, '', 'unrecognized']) {
    assert.equal((await call({ ...input, paymentToken: invalid })).status, 400);
  }
  assert.equal(records.size, 0);
  assert.equal((await call(input)).status, 201);
  const upgraded = await call({ ...input, paymentToken: testTokens.approved });
  assert.equal(upgraded.status, 200);
  assert.equal((await upgraded.json()).order.status, 'payment_gated');
  assert.equal(requests.length, 0);
});

test('preview rejects buyer-supplied prices before any order claim or payment dispatch', async () => {
  const { call, records, requests } = setup();
  const input = cart('BOOK1-PB', testTokens.approved);
  for (const payload of [
    { ...input, initialCents: 1 },
    { ...input, items: [{ ...input.items[0], unitCents: 1 }] },
  ]) {
    const response = await call(payload);
    assert.equal(response.status, 400);
    assert.equal((await response.json()).order, undefined);
  }
  assert.equal(records.size, 0);
  assert.equal(requests.length, 0);
});

test('the checkout API returns the exact locked policy', async () => {
  const { call } = setup();
  const response = await call(undefined, 'GET');
  assert.equal((await response.json()).policy.returns, expectedReturnsPolicy);
});

test('the NMI adapter refuses non-production contexts and requires every configuration value', () => {
  const env = new Map([
    ['DC_NMI_LIVE', 'true'],
    ['DC_NMI_MERCHANT_ID', 'fixture-merchant'],
    ['DC_NMI_PRIVATE_API_KEY', 'fixture-private-key'],
    ['DC_NMI_PUBLIC_TOKENIZATION_KEY', 'fixture-public-key'],
  ]);
  const read = key => env.get(key);
  for (const context of ['deploy-preview', 'dev', 'branch-deploy']) {
    assert.deepEqual(readNmiActivation(context, read), { live: false });
    assert.equal(createLiveNmiGateway({ context, env: read }), null);
  }
  for (const [key, value] of [...env]) {
    env.delete(key);
    assert.deepEqual(readNmiActivation('production', read), { live: false });
    assert.equal(createLiveNmiGateway({ context: 'production', env: read }), null);
    env.set(key, value);
  }
  assert.equal(readNmiActivation('production', read).live, true);
});

test('the live adapter contract uses a stub transport, rejects synthetic inputs and classifies uncertainty', async () => {
  const env = key => ({
    DC_NMI_LIVE: 'true',
    DC_NMI_MERCHANT_ID: 'fixture-merchant',
    DC_NMI_PRIVATE_API_KEY: 'fixture-private-key',
    DC_NMI_PUBLIC_TOKENIZATION_KEY: 'fixture-public-key',
  })[key];
  const requests = [];
  const gateway = createLiveNmiGateway({
    context: 'production', env,
    send: async (url, options) => {
      requests.push([url, options]);
      return Response.json({ response: '1', id: 'approved-transaction' });
    },
  });
  assert.equal(gateway.tokenizationKey, 'fixture-public-key');
  await assert.rejects(gateway.process({ orderId: 'TEST-order', token: 'fixture-token' }), /Synthetic checkout/);
  await assert.rejects(gateway.process({ orderId: 'order-1', token: testTokens.approved }), /Synthetic checkout/);
  assert.equal(requests.length, 0);

  for (const sku of ['GIFT-BOX', 'SHIRT-KIDS']) {
    await assert.rejects(gateway.process({ orderId: 'order-1', token: 'fixture-token', cart: cart(sku) }),
      /Shipping and handling must be configured/);
  }
  const wrongPrice = cart('BOOK1-PB');
  wrongPrice.items[0].unitCents = 1;
  await assert.rejects(gateway.process({ orderId: 'order-1', token: 'fixture-token', cart: wrongPrice }), /valid item/);
  assert.equal(requests.length, 0);

  const confirmed = await gateway.process({ orderId: 'order-1', token: 'fixture-token', cart: cart('BOOK1-PB') });
  assert.deepEqual(confirmed, { status: 'approved', transactionId: 'approved-transaction', subscriptionId: null });
  assert.equal(requests.length, 1);
  const [[url, options]] = requests;
  assert.equal(url, 'https://secure.nmi.com/api/v5/payments/sale');
  assert.equal(options.headers.authorization, 'fixture-private-key');
  assert.equal(options.redirect, 'error');
  assert.deepEqual(JSON.parse(options.body).payment_details, { payment_token: 'fixture-token' });

  const uncertain = createLiveNmiGateway({
    context: 'production', env,
    send: async () => { throw new Error('Fixture transport interrupted'); },
  });
  assert.deepEqual(await uncertain.process({
    orderId: 'order-2', token: 'fixture-token', cart: cart('CLUB-CHILD'),
  }), { status: 'unknown' });
});

test('the NMI recurring transport sends JSON numbers and preserves both provider references', async () => {
  const env = key => ({
    DC_NMI_LIVE: 'true',
    DC_NMI_MERCHANT_ID: 'fixture-merchant',
    DC_NMI_PRIVATE_API_KEY: 'fixture-private-key',
    DC_NMI_PUBLIC_TOKENIZATION_KEY: 'fixture-public-key',
  })[key];
  const gateway = createLiveNmiGateway({
    context: 'production', env,
    send: async (url, options) => {
      assert.equal(url, 'https://secure.nmi.com/api/v5/subscriptions');
      const payload = JSON.parse(options.body);
      assert.equal(payload.amount, 65.95);
      assert.equal(payload.plan_amount, 19.99);
      assert.equal(payload.type, 'sale');
      assert.equal(payload.plan_payments, 0);
      assert.equal(payload.order_details.order_id, 'order-mixed');
      return Response.json({
        object: 'subscription', response: '1', id: 'fixture-subscription', transaction_id: 'fixture-transaction',
      });
    },
  });
  assert.deepEqual(await gateway.process({
    orderId: 'order-mixed', token: 'fixture-token',
    cart: {
      requestId: randomUUID(), shippingMethod: 'standard',
      items: [{ sku: 'BOOK1-PB', quantity: 2 }, { sku: 'CLUB-FAMILY', quantity: 1 }],
    },
  }), { status: 'approved', transactionId: 'fixture-transaction', subscriptionId: 'fixture-subscription' });
});

test('the monthly plan preserves the intended billing day across a short first month', () => {
  const { body } = makeNmiPaymentRequest({
    orderId: 'fixture-order', token: testTokens.approved, initialCents: 999, monthlyCents: 999,
    now: new Date('2027-01-31T12:00:00Z'),
  });
  assert.equal(body.day_of_month, 31);
  assert.equal(body.start_date, '20270228');
});

test('hosted fields honor the server activation result and forward only one token at a time', async () => {
  let mounted;
  let release;
  const firstResult = new Promise(resolve => { release = resolve; });
  const tokens = [];
  const container = {};
  const widget = { destroy() {} };
  const dependencies = {
    container,
    mountPaymentComponent(target, options) {
      assert.equal(target, container);
      mounted = options;
      return widget;
    },
    async submitToken(token) {
      tokens.push(token);
      if (token === 'decline-fixture') return { state: 'declined' };
      if (token === 'unknown-fixture') throw new Error('Fixture network failure');
      return firstResult;
    },
  };
  assert.equal(mountNmiHostedFields({ ...dependencies, payment: { live: false } }), null);
  assert.equal(mountNmiHostedFields({ ...dependencies, payment: { live: true } }), null);
  assert.equal(mounted, undefined);
  const mount = () => mountNmiHostedFields({
    ...dependencies, payment: { live: true, tokenizationKey: 'fixture-public-key' },
  });
  assert.equal(mount(), widget);
  assert.equal(mounted.tokenizationKey, 'fixture-public-key');
  assert.deepEqual(mounted.paymentMethods, ['card']);
  assert.match(await mounted.onPay(), /could not be completed/);
  assert.match(await mounted.onPay({ token: 'decline-fixture' }), /declined/);
  const first = mounted.onPay({ token: 'fixture-token', lookupData: { card: { cardholderName: 'Fixture' } } });
  assert.match(await mounted.onPay({ token: 'duplicate-fixture' }), /already processing/);
  assert.deepEqual(tokens, ['decline-fixture', 'fixture-token']);
  release({ state: 'confirmed' });
  assert.equal(await first, true);
  assert.equal(await mounted.onPay({ token: 'after-confirmation-fixture' }), true);
  assert.equal(mount(), widget);
  assert.match(await mounted.onPay({ token: 'unknown-fixture' }), /Check its status/);
  assert.match(await mounted.onPay({ token: 'after-uncertainty-fixture' }), /Check its status/);
  assert.deepEqual(tokens, ['decline-fixture', 'fixture-token', 'unknown-fixture']);
});
