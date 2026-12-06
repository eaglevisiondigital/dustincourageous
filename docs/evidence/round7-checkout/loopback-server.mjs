import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { Readable } from 'node:stream';
import { handleStorePreview } from '../../../scripts/store-functions/store-preview/index.mjs';
import { simulateNmiPayment, testTokens } from '../../../scripts/store-functions/store-preview/nmi.mjs';
import { readPolicy } from '../../../scripts/store-functions/store-preview/store.mjs';

const policy = readPolicy(key => ({
  STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS: '1234',
  STORE_SHIPPING_METHOD: 'Test shirt shipping',
  STORE_SHIPPING_HANDLING_CENTS: '456',
})[key]);
const records = new Map();
const dispatches = [];
const schedules = new Map();
const renewals = new Map();

const gateway = createServer(async (incoming, outgoing) => {
  try {
    assert.equal(incoming.method, 'POST');
    assert.equal(incoming.headers['content-type'], 'application/json');
    assert.equal(incoming.headers.authorization, undefined);
    const route = incoming.url.replace(/^\/api\/v5/, '');
    assert.ok(['/subscriptions', '/payments/sale'].includes(route));
    const body = JSON.parse(await new Response(Readable.toWeb(incoming)).text());
    assert.equal(typeof body.amount, 'number');
    assert.deepEqual(Object.keys(body.payment_details), ['payment_token']);
    assert.match(body.order_details.order_id, /^TEST-/);
    const result = simulateNmiPayment({ path: route, body });
    assert.ok(result);

    dispatches.push({
      route, orderId: body.order_details.order_id, amount: body.amount,
      response: result.response, firstChargeReference: result.transaction_id ?? result.id ?? null,
    });
    if (route === '/subscriptions' && result.response === '1') {
      assert.equal(body.month_frequency, 1);
      assert.equal(body.plan_payments, 0);
      assert.equal(typeof body.plan_amount, 'number');
      assert.ok(!schedules.has(result.id), 'Duplicate subscription dispatch');
      schedules.set(result.id, {
        amount: body.plan_amount,
        startsOn: body.start_date,
        firstChargeReference: result.transaction_id,
      });
    }

    outgoing.writeHead(200, { 'content-type': 'application/json' });
    outgoing.end(JSON.stringify(result));
  } catch (error) {
    console.error(error);
    outgoing.writeHead(500).end();
  }
});
await new Promise(resolve => gateway.listen(0, '127.0.0.1', resolve));

function sendFixture(url, options) {
  const target = new URL(url);
  assert.equal(target.origin, 'https://nmi-checkout.test');
  return fetch(`http://127.0.0.1:${gateway.address().port}${target.pathname}`, options);
}

function firstRenewal(subscriptionId, asOf) {
  const schedule = schedules.get(subscriptionId);
  assert.ok(schedule, 'Subscription must be created by the wired caller first');
  if (asOf < schedule.startsOn) return null;

  if (!renewals.has(subscriptionId)) {
    renewals.set(subscriptionId, {
      subscriptionId,
      firstChargeReference: schedule.firstChargeReference,
      renewalReference: `synthetic-renewal-${subscriptionId}`,
      scheduledDate: schedule.startsOn,
      simulatedAmountCents: Math.round(schedule.amount * 100),
      actualChargeCents: 0,
      clubAccess: 'disabled',
    });
  }
  return renewals.get(subscriptionId);
}

let sequence = 0;
const orderStore = {
  async setJSON(key, value, { onlyIfNew, onlyIfMatch }) {
    const current = records.get(key);
    if ((onlyIfNew && current) || (onlyIfMatch && current?.etag !== onlyIfMatch)) {
      return { modified: false };
    }
    const etag = String(++sequence);
    records.set(key, { value: structuredClone(value), etag });
    return { modified: true, etag };
  },
  async get(key) {
    return structuredClone(records.get(key)?.value ?? null);
  },
};

const root = path.resolve('store-preview-dist');
const contentTypes = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
};
const server = createServer(async (incoming, outgoing) => {
  const origin = `http://127.0.0.1:${server.address().port}`;
  const url = new URL(incoming.url, origin);
  try {
    if (url.pathname === '/api/store-preview') {
      const request = new Request(url, {
        method: incoming.method,
        headers: incoming.headers,
        ...(incoming.method === 'POST' && { body: Readable.toWeb(incoming), duplex: 'half' }),
      });
      const response = await handleStorePreview(request, {
        deployContext: 'dev',
        openStore: () => orderStore,
        policy,
        sendFixture,
      });
      outgoing.writeHead(response.status, Object.fromEntries(response.headers));
      outgoing.end(Buffer.from(await response.arrayBuffer()));
      return;
    }
    if (url.pathname === '/fixture-evidence') {
      assert.equal(incoming.method, 'GET');
      const family = [...records.values()].map(({ value }) => value.order)
        .find(order => order?.items[0].sku === 'CLUB-FAMILY');
      assert.ok(family, 'Run the browser walkthrough first');
      assert.equal(records.size, 10);
      assert.equal(dispatches.length, 10);
      assert.equal(schedules.size, 3);
      const subscriptionId = family.subscription.id;
      const due = family.subscription.nextBillingDate.replaceAll('-', '');
      assert.equal(firstRenewal(subscriptionId, '19000101'), null);
      const renewal = firstRenewal(subscriptionId, due);
      assert.equal(renewal.simulatedAmountCents, 1999);
      assert.equal(renewal.firstChargeReference, family.payment.reference);
      assert.notEqual(renewal.renewalReference, family.payment.reference);
      assert.deepEqual(firstRenewal(subscriptionId, due), renewal);
      assert.equal(renewals.size, 1);
      assert.equal(dispatches.length, 10, 'Provider schedule must not dispatch an extra checkout');
      const failures = [...records.values()].map(({ value }) => value)
        .filter(record => ['declined', 'failed'].includes(record.status));
      assert.equal(failures.length, 2);
      assert.ok(failures.every(record => !record.order && !record.subscription));

      const item = { sku: 'BOOK1-PB', quantity: 1 };
      const tokenized = { requestId: randomUUID(), items: [item], paymentToken: testTokens.approved };
      const tamper = [];
      for (const input of [
        { ...tokenized, initialCents: 1 },
        { ...tokenized, items: [{ ...item, unitCents: 1 }] },
      ]) {
        const response = await fetch(`${origin}/api/store-preview`, {
          method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(input),
        });
        assert.equal(response.status, 400);
        const body = await response.json();
        assert.equal(body.order, undefined);
        tamper.push({ status: response.status, error: body.error });
      }
      assert.equal(records.size, 10);
      assert.equal(dispatches.length, 10);
      assert.equal(schedules.size, 3);
      outgoing.writeHead(200, { 'content-type': 'application/json' });
      outgoing.end(JSON.stringify({
        dispatches, tamper, firstRenewal: renewal, attempts: records.size,
        distinctSubscriptions: schedules.size, distinctRenewals: renewals.size,
        failedAttempts: failures.map(record => ({ status: record.status, order: null, subscription: null })),
      }, null, 2));
      return;
    }
    const file = path.resolve(root, `.${url.pathname}`, url.pathname.endsWith('/') ? 'index.html' : '');
    assert.ok(file.startsWith(`${root}${path.sep}`));
    const body = await readFile(file);
    outgoing.writeHead(200, { 'content-type': contentTypes[path.extname(file)] ?? 'application/octet-stream' });
    outgoing.end(body);
  } catch {
    outgoing.writeHead(404).end();
  }
});
server.listen(0, '127.0.0.1', () => console.log(`http://127.0.0.1:${server.address().port}`));
