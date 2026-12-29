import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import test from 'node:test';
import { mountNmiHostedFields } from '../../store-preview/nmi-hosted-fields.mjs';
import { planSelection } from './plan-selection.mjs';
import storePreview, { handleStorePreview } from './index.mjs';
import { catalog, readPolicy } from './store.mjs';
import { createLiveNmiGateway, makeNmiPaymentRequest, readNmiActivation, simulateNmiPayment, testTokens } from './nmi.mjs';

const expectedReturnsPolicy = 'All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.';
const endpoint = 'https://deploy-preview.example.test/api/store-preview';

function setup({
  context = 'deploy-preview', simulate = simulateNmiPayment,
  checkoutUrl = endpoint, shipping = {},
} = {}) {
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
  const call = (payload, method = 'POST') => handleStorePreview(new Request(checkoutUrl, {
    method,
    body: payload === undefined ? undefined : JSON.stringify(payload),
    headers: { 'content-type': 'application/json', origin: new URL(checkoutUrl).origin },
  }), {
    deployContext: context,
    openStore: () => store,
    policy: readPolicy(key => shipping[key]),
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

test('Club links can suggest only one catalog membership and optional church coverage', () => {
  const products = new Map(catalog.map(product => [product.sku, product]));
  const select = query => planSelection(new URLSearchParams(query), products);
  for (const sku of ['CLUB-CHILD', 'CLUB-FAMILY', 'CLUB-FAMILY-7', 'CLUB-MINISTRY']) {
    assert.deepEqual(select('plan=' + sku + '&price=0&paid=true'), { product: products.get(sku), coveredKids: 0 });
  }
  assert.equal(select('plan=CLUB-MINISTRY&coveredKids=8').coveredKids, 8);
  for (const query of [
    '', 'plan=GIFT-BOX', 'plan=unknown', 'plan=CLUB-CHILD&plan=CLUB-FAMILY',
    'plan=CLUB-FAMILY&coveredKids=3', 'plan=CLUB-MINISTRY&coveredKids=3&coveredKids=4',
    ...['', '-1', '1.5', 'NaN', '1e6', Number.MAX_SAFE_INTEGER].map(value => 'plan=CLUB-MINISTRY&coveredKids=' + value),
  ]) assert.equal(select(query), null);
});

test('December test carts charge shipping and merchandise once and renew only the selected plan', async t => {
  const book = { sku: 'BOOK1-PB', quantity: 1 };
  const second = { sku: 'BOOK2-PB', quantity: 1 };
  const hardback = { sku: 'BOOK1-HC', quantity: 1 };
  const boxes = { sku: 'GIFT-BOX', quantity: 2 };
  const plan = sku => ({ sku, quantity: 1 });
  const church = coveredKids => ({ ...plan('CLUB-MINISTRY'), coveredKids });
  for (const [items, first, monthly = 0] of [
    [[book], 2498],
    [[book, second], 4496],
    [[book, second, boxes, plan('CLUB-FAMILY')], 23493, 1999],
    [[book, hardback], 5796],
    [[book, hardback, boxes], 22794],
    [[book, plan('CLUB-CHILD')], 3493, 995],
    [[book, hardback, plan('CLUB-FAMILY')], 7795, 1999],
    [[book, hardback, boxes, plan('CLUB-FAMILY-7')], 25793, 2999],
    [[book, church(0)], 7497, 4999],
    [[book, church(3)], 9496, 6998],
    [[book, church(7)], 10496, 7998],
    [[book, hardback, boxes, church(8)], 33791, 10997],
  ]) {
    const { call, requests } = setup();
    const input = { requestId: randomUUID(), items, paymentToken: testTokens.approved };
    const response = await call(input);
    assert.equal(response.status, 201);
    const { order } = await response.json();
    assert.equal(order.payment.chargeCents, 0);
    assert.equal(order.payment.simulatedAmountCents, first);
    assert.equal(order.payment.quoteComplete, true);
    assert.equal(order.totals.monthlyCents, monthly);
    const membership = items.find(item => item.sku.startsWith('CLUB-'));
    assert.equal(order.subscription?.sku, membership?.sku);
    assert.equal(order.subscription?.coveredKids, membership?.coveredKids);
    assert.equal(order.subscription?.clubAccess, monthly ? 'disabled' : undefined);
    assert.equal((await call(input)).status, 200);
    assert.equal(requests.length, 1);
    assert.equal(requests[0].body.amount, first / 100);
    assert.equal(requests[0].body.plan_amount ?? 0, monthly / 100);
    assert.equal(requests[0].path, monthly ? '/subscriptions' : '/payments/sale');
    t.diagnostic(`${items.map(i => i.sku).join(' + ')}: ${first} initial cents, ${monthly} monthly, 0 charged.`);
  }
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
  ['BOOK1-PB', 2498, 0, 799],
  ['BOOK1-HC', 3998, 0, 1499, 'priority'],
  ['BOOK2-PB', 1998, 0, 799],
  ['BOOK2-PB', 2698, 0, 1499, 'priority'],
  ['BOOK1-PB', 4996, 0, 1598, 'standard', 2],
  ['GIFT-BOX', 8499, 0, 1500],
  ['SHIRT-KIDS', 1999, 0, null],
  ['SHIRT-ADULT', 2500, 0, null],
  ['CLUB-CHILD', 995, 995, null],
  ['CLUB-FAMILY', 1999, 1999, null],
  ['CLUB-FAMILY-7', 2999, 2999, null],
  ['CLUB-MINISTRY', 4999, 4999, null],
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
    [{ sku: 'BOOK1-PB', quantity: 1 }, { sku: 'BOOK2-PB', quantity: 1 }],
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

test('saved unsupported priority lookup is read-only and cart-bound', async () => {
  const { call, records, requests } = setup();
  const requestId = randomUUID();
  const input = {
    requestId, items: [{ sku: 'BOOK1-PB', quantity: 2 }],
    shippingMethod: 'priority', priorPriorityMode: 'synthetic',
  };
  assert.deepEqual(await (await call(input)).json(), { state: 'missing' });
  assert.equal(records.size, 0);

  const { order } = await (await call({ requestId, items: input.items, shippingMethod: 'standard' })).json();
  const previous = { ...order, shipping: { ...order.shipping, selection: 'priority' } };
  records.set(order.id, { value: { status: 'confirmed', order: previous }, etag: 'historic' });
  assert.deepEqual(await (await call(input)).json(), { state: 'confirmed' });
  assert.deepEqual(await (await call({ ...input, items: [{ sku: 'BOOK1-PB', quantity: 3 }] })).json(), { state: 'mismatch' });
  assert.equal((await call({ ...input, priorPriorityMode: 'sandbox' })).status, 409);
  assert.equal((await call({ ...input, paymentToken: testTokens.approved })).status, 400);
  assert.equal((await call({ ...input, clientTotalCents: 1 })).status, 400);
  assert.equal((await call({ ...input, shippingMethod: 'standard' })).status, 400);
  assert.equal((await call({ ...input, items: [{ sku: 'BOOK1-PB', quantity: 1 }] })).status, 400);
  assert.equal((await call({ ...input, items: [{ sku: 'GIFT-BOX', quantity: 1 }] })).status, 400);
  assert.deepEqual(records.get(order.id), { value: { status: 'confirmed', order: previous }, etag: 'historic' });
  assert.equal(requests.length, 0);
});

test('a partial mixed quote includes configured shipping and separates the recurring amount', async () => {
  const { call, requests } = setup();
  const response = await call({
    requestId: randomUUID(),
    items: [
      { sku: 'BOOK1-PB', quantity: 2 },
      { sku: 'SHIRT-KIDS', quantity: 1 },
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
  assert.equal(order.payment.simulatedAmountCents, 8994);
  assert.equal(order.subscription.monthlyCents, 1999);
  assert.equal(order.subscription.clubAccess, 'disabled');
  assert.equal(requests[0].path, '/subscriptions');
  assert.equal(requests[0].body.amount, 89.94);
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

  await assert.rejects(gateway.process({ orderId: 'order-1', token: 'fixture-token', cart: cart('SHIRT-KIDS') }),
    /Shipping and handling must be configured/);
  const wrongPrice = cart('BOOK1-PB');
  wrongPrice.items[0].unitCents = 1;
  await assert.rejects(gateway.process({ orderId: 'order-1', token: 'fixture-token', cart: wrongPrice }), /valid item/);
  const previewBook = cart('BOOK2-PB');
  await assert.rejects(gateway.process({ orderId: 'order-1', token: 'fixture-token', cart: previewBook }), /valid item/);
  previewBook.items.unshift({ sku: 'BOOK1-PB', quantity: 1 });
  await assert.rejects(gateway.process({ orderId: 'order-1', token: 'fixture-token', cart: previewBook }), /valid item/);
  await assert.rejects(gateway.process({ orderId: 'order-1', token: 'fixture-token', cart: { ...previewBook, preview: true } }), /request ID/);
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
      assert.equal(payload.amount, 69.95);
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
    orderId: 'fixture-order', token: testTokens.approved, initialCents: 995, monthlyCents: 995,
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
  assert.equal(mountNmiHostedFields({
    ...dependencies, payment: { live: false, mode: 'synthetic', tokenizationKey: 'preview-key' },
  }), null);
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
  assert.equal(mountNmiHostedFields({
    ...dependencies, payment: { live: false, mode: 'sandbox', tokenizationKey: 'sandbox-public-key' },
  }), widget);
  assert.equal(mounted.tokenizationKey, 'sandbox-public-key');
  assert.equal(mounted.payButtonText, 'Run sandbox test');
});

test('the normal checkout route uses the authenticated adapter only with explicitly enabled local sandbox configuration', async t => {
  const env = { DC_NMI_SANDBOX_ENABLED: 'true' };
  Object.defineProperty(globalThis, 'Netlify', {
    value: { env: { get: name => env[name] } }, configurable: true,
  });
  t.after(() => delete globalThis.Netlify);

  const checkoutUrl = 'http://127.0.0.1/api/store-preview';
  const { call, records, requests } = setup({ context: 'dev', checkoutUrl });

  let providerResult = '1';
  const dispatch = t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.match(url, /^https:\/\/sandbox\.nmi\.com\/api\/v5\/(payments\/sale|subscriptions)$/);
    assert.equal(options.headers.authorization, env.DC_NMI_SANDBOX_PRIVATE_API_KEY);
    const recurring = url.endsWith('/subscriptions');
    return Response.json({
      response: providerResult,
      id: recurring ? 'stub-subscription' : 'stub-transaction',
      ...(recurring ? { transaction_id: 'stub-initial-transaction' } : {}),
    });
  });

  const unavailable = await call(undefined, 'GET');
  assert.equal(unavailable.status, 200);
  const gatedCatalog = await unavailable.json();
  assert.equal(gatedCatalog.catalog.length, 10);
  assert.deepEqual(gatedCatalog.payment, { live: false, mode: 'sandbox_unavailable' });
  const unavailableSubmit = await call(cart('CLUB-FAMILY'));
  const blocked = await unavailableSubmit.json();
  assert.equal(unavailableSubmit.status, 503);
  assert.equal(blocked.code, 'sandbox_configuration_missing');
  const invalidPrice = await call({ ...cart('CLUB-FAMILY'), initialCents: 1 });
  assert.equal(invalidPrice.status, 400);
  assert.deepEqual(await invalidPrice.json(), { error: 'Send a preview request ID and a nonempty cart.' });
  assert.equal(records.size, 0);
  assert.equal(dispatch.mock.callCount(), 0);

  const cliRequest = new Request(checkoutUrl);
  const missingContext = { deploy: { context: '' } };
  assert.equal((await storePreview(cliRequest, missingContext)).status, 404);
  env.NETLIFY_DEV = 'true';
  const devCatalog = await storePreview(cliRequest, missingContext);
  assert.equal(devCatalog.status, 200);
  assert.equal((await devCatalog.json()).payment.mode, 'sandbox_unavailable');
  assert.equal((await storePreview(cliRequest, { deploy: { context: 'production' } })).status, 404);
  t.diagnostic(`Local gate without keys: catalog HTTP ${unavailable.status} ${gatedCatalog.payment.mode}, submit HTTP ${unavailableSubmit.status} ${blocked.code}`);
  t.diagnostic(`Client-supplied price without keys: HTTP ${invalidPrice.status}, no ledger entry or outbound dispatch`);

  Object.assign(env, {
    // In-memory stubs are used only by this test, which intercepts all fetch calls.
    DC_NMI_SANDBOX_MERCHANT_ID: 'stub-sandbox-merchant',
    DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY: 'stub-sandbox-public-key',
    DC_NMI_SANDBOX_PRIVATE_API_KEY: 'stub-sandbox-private-key',
  });
  const configured = await (await call(undefined, 'GET')).json();
  assert.deepEqual(configured.payment, {
    mode: 'sandbox', live: false, tokenizationKey: env.DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY,
  });
  assert.equal(JSON.stringify(configured).includes(env.DC_NMI_SANDBOX_PRIVATE_API_KEY), false);
  for (const context of ['deploy-preview', 'production']) {
    const elsewhere = setup({ context, checkoutUrl });
    const response = await elsewhere.call(undefined, 'GET');
    if (context === 'production') assert.equal(response.status, 404);
    else assert.equal((await response.json()).payment.mode, 'synthetic');
  }
  const nonLocal = setup({ context: 'dev' });
  assert.equal((await (await nonLocal.call(undefined, 'GET')).json()).payment.mode, 'synthetic');

  const token = randomUUID();
  const input = cart('CLUB-FAMILY', token);
  for (const sku of ['SHIRT-KIDS', 'SHIRT-ADULT']) {
    const blocked = await call(cart(sku, token));
    assert.equal(blocked.status, 422);
    assert.equal((await blocked.json()).code, 'sandbox_shipping_unset');
  }
  assert.equal((await call({ ...input, paymentToken: testTokens.approved })).status, 400);
  assert.equal((await call({ ...input, paymentToken: '4111111111111111' })).status, 400);
  assert.equal((await call({ ...input, items: [{ sku: 'CLUB-FAMILY', quantity: 1, unitCents: 1 }] })).status, 400);
  assert.equal((await call({ ...input, initialCents: 1 })).status, 400);
  assert.equal(records.size, 0);
  assert.equal(dispatch.mock.callCount(), 0);
  t.diagnostic('Unset shirt quotes: HTTP 422. Invalid token and client price: HTTP 400. Test dispatches: 0.');

  const mixed = {
    requestId: randomUUID(),
    items: [
      { sku: 'BOOK1-PB', quantity: 2 }, { sku: 'GIFT-BOX', quantity: 1 },
      { sku: 'CLUB-MINISTRY', quantity: 1, coveredKids: 8 },
    ],
    giftBoxShippingMethod: 'priority',
  };
  const { sandboxReview, order: estimate } = await (await call(mixed)).json();
  assert.match(sandboxReview, /^[a-f0-9]{64}$/);
  assert.equal(estimate.totals.monthlyCents, 10997);
  assert.equal(estimate.shipping.handlingAndShippingCents, 3897);
  const reviewed = { ...mixed, paymentToken: randomUUID(), sandboxReview };
  for (const stale of [
    { ...reviewed, sandboxReview: undefined },
    { ...reviewed, requestId: randomUUID() },
    { ...reviewed, giftBoxShippingMethod: 'standard' },
    { ...reviewed, items: mixed.items.map(line => line.coveredKids ? { ...line, coveredKids: 9 } : line) },
  ]) {
    const rejected = await call(stale);
    assert.equal(rejected.status, 409);
    assert.equal((await rejected.json()).code, 'sandbox_review_required');
  }
  assert.equal(records.size, 0);
  assert.equal(dispatch.mock.callCount(), 0);
  const firstMixed = await call(reviewed);
  assert.equal(firstMixed.status, 201);
  const { order: receipt } = await firstMixed.json();
  assert.equal(receipt.subscription.sku, 'CLUB-MINISTRY');
  assert.equal(receipt.subscription.coveredKids, 8);
  assert.equal(receipt.subscription.clubAccess, 'disabled');
  assert.equal((await call(reviewed)).status, 200);
  assert.equal(dispatch.mock.callCount(), 1);
  const mixedBody = JSON.parse(dispatch.mock.calls.at(-1).arguments[1].body);
  assert.equal(mixedBody.amount, 252.91);
  assert.equal(mixedBody.plan_amount, 109.97);
  assert.equal(JSON.stringify(records.get(receipt.id)).includes(reviewed.paymentToken), false);

  for (const [sku, amount, monthly] of [
    ['BOOK1-PB', 24.98], ['BOOK1-HC', 32.98], ['BOOK2-PB', 19.98], ['GIFT-BOX', 84.99],
    ['CLUB-CHILD', 9.95, 9.95], ['CLUB-FAMILY', 19.99, 19.99], ['CLUB-FAMILY-7', 29.99, 29.99], ['CLUB-MINISTRY', 49.99, 49.99],
  ]) {
    const checkout = cart(sku, randomUUID());
    const { paymentToken, ...quote } = checkout;
    const preview = await call(quote);
    assert.equal(preview.status, 200);
    checkout.sandboxReview = (await preview.json()).sandboxReview;
    const count = dispatch.mock.callCount();
    const first = await call(checkout);
    const replay = await call(checkout);
    assert.equal(first.status, 201);
    assert.equal(replay.status, 200);
    const approved = await first.json();
    assert.deepEqual(await replay.json(), approved);
    assert.equal(approved.order.status, 'sandbox_confirmed');
    assert.equal(approved.order.fulfillment, 'disabled');
    assert.equal(approved.order.payment.chargeCents, 0);
    const persisted = records.get(approved.order.id).value;
    assert.deepEqual(persisted.order, approved.order);
    assert.equal(JSON.stringify(persisted).includes(paymentToken), false);
    assert.equal(approved.order.subscription?.clubAccess, monthly ? 'disabled' : undefined);
    assert.equal(dispatch.mock.callCount(), count + 1);
    const [url, options] = dispatch.mock.calls.at(-1).arguments;
    const body = JSON.parse(options.body);
    assert.equal(new URL(url).pathname, monthly ? '/api/v5/subscriptions' : '/api/v5/payments/sale');
    assert.equal(body.amount, amount);
    assert.equal(body.plan_amount, monthly);
    assert.deepEqual(body.payment_details, { payment_token: paymentToken });
    if (monthly) assert.ok(body.start_date);
    t.diagnostic(`${sku}: HTTP ${first.status}/${replay.status}, test amount ${body.amount}, one dispatch, ${monthly ? `monthly ${body.plan_amount} scheduled ${body.start_date}` : 'one-time sale'}`);
  }

  for (const [providerCode, status, code] of [
    ['2', 402, 'test_payment_declined'],
    ['3', 409, 'test_payment_unknown'],
  ]) {
    providerResult = providerCode;
    const checkout = cart('CLUB-FAMILY', randomUUID());
    const { paymentToken, ...quote } = checkout;
    checkout.sandboxReview = (await (await call(quote)).json()).sandboxReview;
    const count = dispatch.mock.callCount();
    for (let iteration = 0; iteration < 2; iteration += 1) {
      const response = await call(checkout);
      const result = await response.json();
      assert.equal(response.status, status);
      assert.equal(result.code, code);
      assert.match(result.error, /No test order was confirmed|needs review/);
      assert.equal(result.order, undefined);
    }
    const stored = records.get(`SANDBOX-${checkout.requestId}`).value;
    assert.equal(stored.order, undefined);
    assert.equal(stored.subscription, undefined);
    assert.equal(dispatch.mock.callCount(), count + 1);
    t.diagnostic(`Provider code ${providerCode}: HTTP ${status} ${code}, no order or subscription, one dispatch across replay`);
  }
  assert.equal(requests.length, 0);
});
