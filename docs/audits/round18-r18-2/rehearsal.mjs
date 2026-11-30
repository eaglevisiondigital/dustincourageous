import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { randomUUID } from 'node:crypto';
import { once } from 'node:events';
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { Readable } from 'node:stream';
import { setTimeout } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';
import storePreview from '../../../scripts/store-functions/store-preview/index.mjs';
import { verifyStoreConvergence } from './store-convergence.mjs';

const { chromium } = await import(process.env.STORE_REHEARSAL_PLAYWRIGHT
  ? pathToFileURL(process.env.STORE_REHEARSAL_PLAYWRIGHT).href : 'playwright');
const env = new Map([['NETLIFY_DEV', 'true'], ['DC_NMI_SANDBOX_ENABLED', 'true']]);
const fixtureMarkers = {
  merchant: randomUUID(), private: randomUUID(), public: randomUUID(), blob: randomUUID(),
};
const tokens = {
  approved: randomUUID(),
  declined: randomUUID(),
  failed: randomUUID(),
  unlinked: randomUUID(),
};
globalThis.Netlify = { env: { get: key => env.get(key) } };

const syntheticRecords = new Map();
const worktree = process.cwd();
const evidenceDirectory = process.env.STORE_REHEARSAL_EVIDENCE_DIR
  ? path.resolve(process.env.STORE_REHEARSAL_EVIDENCE_DIR) : undefined;
const schedules = new Map();
const renewals = new Map();
const gatewayCalls = [];
let blockedServerRequests = 0;
const blockedBrowserHosts = new Set();
let version = 0;
let heldDispatch;
const root = path.resolve('store-preview-dist');
const rehearsalDirectory = await mkdtemp(path.join(tmpdir(), 'dustin-r16-idempotency-'));
const sandboxLedger = path.join(rehearsalDirectory, '.netlify', 'store-sandbox-orders');
process.chdir(rehearsalDirectory);
const mediaTypes = {
  '.html': 'text/html', '.mjs': 'text/javascript', '.js': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.jpeg': 'image/jpeg', '.jpg': 'image/jpeg', '.png': 'image/png',
};

function readAsRequest(incoming, url) {
  return new Request(url, {
    method: incoming.method, headers: incoming.headers,
    ...(incoming.method === 'GET' ? {} : { body: Readable.toWeb(incoming), duplex: 'half' }),
  });
}

async function readLedgerFile(id, kind) {
  try {
    return JSON.parse(await readFile(path.join(sandboxLedger, `${id}.${kind}.json`), 'utf8'));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
}

async function recorded(id) {
  if (id.startsWith('TEST-')) return syntheticRecords.get(id)?.value;
  return await readLedgerFile(id, 'result') ?? await readLedgerFile(id, 'claim');
}

async function recordedIds() {
  let files = [];
  try {
    files = await readdir(sandboxLedger);
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  return [...files.filter(name => name.endsWith('.claim.json')).map(name => name.slice(0, -11)),
    ...syntheticRecords.keys()];
}

async function checkoutCounts(id) {
  const claims = (await recordedIds()).filter(recordedId => recordedId === id).length;
  const result = await readLedgerFile(id, 'result');
  return {
    claims,
    orders: Number(result?.status === 'confirmed' && result.order.id === id),
    subscriptions: Number(Boolean(result?.order?.subscription)),
    fixtureSubscriptions: [...schedules.values()].filter(schedule => schedule.orderId === id).length,
    dispatches: gatewayCalls.filter(call => call.orderId === id).length,
  };
}

async function route(request, pathname) {
  if (pathname === '/api/store-preview') {
    return storePreview(request, {});
  }
  if (pathname.startsWith('/rehearsal/')) {
    assert.equal(request.headers.get('authorization'), `Bearer ${fixtureMarkers.blob}`);
    const id = decodeURIComponent(path.basename(pathname));
    assert.match(id, /^(SANDBOX|TEST)-[0-9a-f-]+$/);
    if (request.method === 'PUT') {
      const value = await request.json();
      const existing = syntheticRecords.get(id);
      const match = request.headers.get('if-match');
      if ((existing && request.headers.get('if-none-match') === '*') || (match && match !== existing?.etag)) {
        return new Response(null, { status: 412 });
      }
      const etag = `"${++version}"`;
      syntheticRecords.set(id, { value, etag });
      return new Response(null, { status: 200, headers: { etag } });
    }
    const existing = syntheticRecords.get(id);
    return existing ? Response.json(existing.value, { headers: { etag: existing.etag } })
      : new Response(null, { status: 404 });
  }
  if (pathname === '/fixture-gateway/renewal') {
    assert.equal(request.method, 'POST');
    const { subscriptionId, asOf } = await request.json();
    return Response.json(runRenewal(subscriptionId, asOf));
  }
  if (pathname.startsWith('/fixture-gateway/')) {
    const action = pathname.slice('/fixture-gateway/api/v5'.length);
    assert.ok(['/payments/sale', '/subscriptions'].includes(action));
    assert.equal(request.method, 'POST');
    assert.equal(request.headers.get('authorization'), fixtureMarkers.private);
    assert.equal(request.headers.get('content-type'), 'application/json');
    const body = await request.json();
    const orderId = body.order_details.order_id;
    assert.match(orderId, /^SANDBOX-[0-9a-f-]+$/);
    assert.deepEqual(Object.keys(body.payment_details), ['payment_token']);
    assert.equal(typeof body.amount, 'number');
    const token = body.payment_details.payment_token;
    const outcome = Object.keys(tokens).find(key => tokens[key] === token);
    assert.ok(outcome);
    gatewayCalls.push({ action, orderId, amount: body.amount, outcome });
    if (outcome === 'declined') return Response.json({ response: '2' });
    if (outcome === 'failed') return Response.json({ response: '3' });
    const transactionId = `fixture-txn-${orderId}`;
    if (action === '/payments/sale') return Response.json({ response: '1', id: transactionId });
    assert.equal(body.type, 'sale');
    assert.equal(body.month_frequency, 1);
    assert.equal(body.plan_payments, 0);
    assert.equal(body.amount, heldDispatch?.mixedFirstAmount ?? body.plan_amount);
    if (heldDispatch?.mixedFirstAmount) assert.equal(body.plan_amount, 19.99);
    assert.match(body.start_date, /^\d{8}$/);
    if (outcome === 'unlinked') {
      return Response.json({ response: '1', id: transactionId, transaction_id: transactionId });
    }
    const subscriptionId = `fixture-sub-${orderId}`;
    assert.ok(!schedules.has(subscriptionId));
    schedules.set(subscriptionId, { transactionId, orderId, startsOn: body.start_date, amount: body.plan_amount });
    if (heldDispatch && (!heldDispatch.orderId || heldDispatch.orderId === orderId)) {
      heldDispatch.orderId = orderId;
      heldDispatch.started.resolve();
      await heldDispatch.finished.promise;
    }
    return Response.json({ response: '1', id: subscriptionId, transaction_id: transactionId });
  }
  const filename = path.resolve(root, `.${pathname}`, pathname.endsWith('/') ? 'index.html' : '');
  assert.ok(filename.startsWith(`${root}${path.sep}`));
  if (pathname.startsWith('/dustin-courageous-netlify/')) {
    const source = path.resolve(worktree, `.${pathname}`);
    assert.ok(source.startsWith(path.join(worktree, 'dustin-courageous-netlify') + path.sep));
    const data = await readFile(source);
    return new Response(data, { headers: { 'content-type': mediaTypes[path.extname(source)] ?? 'application/octet-stream' } });
  }
  const data = await readFile(filename);
  return new Response(data, { headers: { 'content-type': mediaTypes[path.extname(filename)] ?? 'application/octet-stream' } });
}

const server = createServer(async (incoming, outgoing) => {
  try {
    const url = new URL(incoming.url, origin);
    const response = await route(readAsRequest(incoming, url), url.pathname);
    outgoing.writeHead(response.status, Object.fromEntries(response.headers));
    outgoing.end(Buffer.from(await response.arrayBuffer()));
  } catch (error) {
    if (error.code !== 'ENOENT') console.error(error);
    outgoing.writeHead(error.code === 'ENOENT' ? 404 : 500).end();
  }
});
server.listen(0, '127.0.0.1');
await once(server, 'listening');
const origin = `http://127.0.0.1:${server.address().port}`;
const endpoint = `${origin}/api/store-preview`;
const originalFetch = globalThis.fetch;
globalThis.fetch = (input, settings) => {
  const target = new URL(typeof input === 'string' || input instanceof URL ? input : input.url);
  if (target.origin === origin) return originalFetch(input, { ...settings, redirect: 'error' });
  if (target.origin === 'https://sandbox.nmi.com' &&
      ['/api/v5/payments/sale', '/api/v5/subscriptions'].includes(target.pathname)) {
    assert.equal(settings.redirect, 'error');
    return originalFetch(`${origin}/fixture-gateway${target.pathname}`, settings);
  }
  blockedServerRequests++;
  throw new Error('The rehearsal blocks external server requests.');
};
const blobUrl = origin;
globalThis.netlifyBlobsContext = Buffer.from(JSON.stringify({
  edgeURL: blobUrl, uncachedEdgeURL: blobUrl, siteID: 'rehearsal', token: fixtureMarkers.blob,
})).toString('base64');

function makePayload(sku, shippingMethod = 'standard', paymentToken = tokens.approved) {
  return { requestId: randomUUID(), items: [{ sku, quantity: 1 }], shippingMethod, paymentToken };
}

async function submit(payload) {
  const response = await fetch(endpoint, {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload),
  });
  return { status: response.status, body: await response.json() };
}

function runRenewal(subscriptionId, asOf) {
  const schedule = schedules.get(subscriptionId);
  assert.ok(schedule);
  if (asOf < schedule.startsOn) return null;
  if (!renewals.has(subscriptionId)) {
    renewals.set(subscriptionId, {
      subscriptionId, orderId: schedule.orderId, firstChargeReference: schedule.transactionId,
      reference: `fixture-renewal-${subscriptionId}`, amount: schedule.amount, scheduledDate: schedule.startsOn,
      status: 'approved',
    });
  }
  return renewals.get(subscriptionId);
}

async function observeFixtureRenewal(subscriptionId, asOf) {
  const response = await fetch(`${origin}/fixture-gateway/renewal`, {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ subscriptionId, asOf }),
  });
  assert.equal(response.status, 200);
  return response.json();
}

const cases = [
  ['BOOK1-PB', 'standard', 2298, 799, 0],
  ['BOOK1-HC', 'priority', 3498, 1499, 0],
  ['CLUB-CHILD', 'standard', 999, null, 999],
  ['CLUB-FAMILY', 'standard', 1999, null, 1999],
  ['CLUB-MINISTRY', 'standard', 4900, null, 4900],
];

let browser;
try {
  const revision = await (await fetch(`${origin}/store-preview/revision.json`)).json();
  if (evidenceDirectory) await mkdir(evidenceDirectory, { recursive: true });
  console.log(`LOOPBACK REHEARSAL commit=${revision.commit}`);
  for (const name of ['production', 'branch-deploy']) {
    const response = await storePreview(new Request(endpoint), { deploy: { context: name } });
    assert.equal(response.status, 404);
  }
  console.log('Default caller boundary with local development flag present: production=404; branch-deploy=404');
  const gate = await (await fetch(endpoint)).json();
  assert.equal(gate.payment.mode, 'sandbox_unavailable');
  const unavailable = await submit(makePayload('BOOK1-PB'));
  assert.equal(unavailable.status, 503);
  assert.equal(unavailable.body.code, 'sandbox_configuration_missing');
  assert.equal(gatewayCalls.length, 0);
  assert.equal((await recordedIds()).length, 0);
  console.log('Default caller without deploy metadata, no account inputs: catalog=200 sandbox_unavailable; checkout=503 sandbox_configuration_missing; adapter=0; records=0');

  env.set('DC_NMI_SANDBOX_MERCHANT_ID', fixtureMarkers.merchant);
  env.set('DC_NMI_SANDBOX_PRIVATE_API_KEY', fixtureMarkers.private);
  env.set('DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY', fixtureMarkers.public);
  for (const sku of ['GIFT-BOX', 'SHIRT-KIDS', 'SHIRT-ADULT']) {
    const hold = await submit(makePayload(sku));
    assert.equal(hold.status, 422);
    assert.equal(hold.body.code, 'sandbox_shipping_unset');
  }
  assert.equal(gatewayCalls.length, 0);
  assert.equal((await recordedIds()).length, 0);
  console.log('Default merchandise quotes: GIFT-BOX, SHIRT-KIDS, SHIRT-ADULT each 422 sandbox_shipping_unset; adapter=0; records=0');
  const configured = await (await fetch(endpoint)).json();
  assert.equal(configured.policy.shipping.giftBoxPerBoxCents, null);
  assert.equal(configured.policy.shipping.other, null);
  assert.equal(configured.payment.mode, 'sandbox');
  assert.equal(configured.payment.live, false);
  assert.equal(configured.payment.tokenizationKey, fixtureMarkers.public);
  assert.deepEqual(Object.keys(configured.payment).sort(), ['live', 'mode', 'tokenizationKey']);
  console.log('Configured fixture gate: catalog=200 sandbox; live=false; only public component marker returned');
  const ordinaryPreview = await storePreview(new Request(endpoint), { deploy: { context: 'deploy-preview' } });
  const nonLoopbackDev = await storePreview(new Request('https://store.invalid/api/store-preview'), {});
  for (const candidate of [ordinaryPreview, nonLoopbackDev]) {
    assert.equal(candidate.status, 200);
    const { payment } = await candidate.json();
    assert.equal(payment.mode, 'synthetic');
    assert.equal(payment.live, false);
    assert.equal(payment.tokenizationKey, undefined);
  }
  console.log('Account fixtures configured: deploy-preview=synthetic; non-loopback dev=synthetic; no public component key in either');

  browser = await chromium.launch({ executablePath: process.env.STORE_REHEARSAL_CHROMIUM });
  const context = await browser.newContext({ serviceWorkers: 'block' });
  await context.route('**/*', request => {
    const url = new URL(request.request().url());
    if (url.origin !== origin) {
      blockedBrowserHosts.add(url.hostname);
      return request.abort();
    }
    if (url.pathname.endsWith('/nmi-payment-component.mjs')) {
      return request.fulfill({ contentType: 'text/javascript', body: `
        export function mountNmiPayments(container, options) {
          const button = document.createElement('button');
          button.type = 'button';
          button.textContent = options.payButtonText;
          button.onclick = async () => {
            const result = await options.onPay({ token: window.fixtureToken });
            if (typeof result === 'string') document.getElementById('fixture-message').textContent = result;
          };
          const message = document.createElement('output');
          message.id = 'fixture-message';
          container.replaceChildren(button);
          container.after(message);
          return { destroy() { button.remove(); } };
        }` });
    }
    return request.continue();
  });
  const page = await context.newPage();
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));

  async function review(sku, shippingMethod = 'standard', companionSku) {
    await page.goto(`${origin}/store-preview/`);
    await page.locator(`[data-sku="${sku}"] button`).click();
    if (companionSku) await page.locator(`[data-sku="${companionSku}"] button`).click();
    assert.equal(await page.locator('#cart-count').innerText(), companionSku ? '2' : '1');
    await page.getByRole('button', { name: 'Review test order' }).click();
    assert.equal(await page.locator('#checkout').isVisible(), true);
    if (shippingMethod === 'priority') await page.getByLabel('Book shipping').selectOption('priority');
  }

  async function pay(token) {
    await page.evaluate(value => { window.fixtureToken = value; }, token);
    const response = page.waitForResponse(candidate => candidate.url() === endpoint && candidate.request().method() === 'POST');
    await page.getByRole('button', { name: 'Run sandbox test' }).click();
    return response;
  }

  const heldMerchandise = [['GIFT-BOX', 6999], ['SHIRT-KIDS', 1999], ['SHIRT-ADULT', 2500]];
  for (const [sku] of heldMerchandise) {
    await review(sku);
    assert.match(await page.locator('#sandbox-payment-status').innerText(), /Shipping and handling must be configured/);
    assert.equal(await page.getByRole('button', { name: 'Run sandbox test' }).count(), 0);
    const response = await submit(makePayload(sku));
    assert.equal(response.status, 422);
    assert.equal(response.body.code, 'sandbox_shipping_unset');
    assert.equal(gatewayCalls.length, 0);
    assert.equal((await recordedIds()).length, 0);
    console.log(`${sku}: cart=1; review=visible; sandbox quote hold; default caller POST=422 sandbox_shipping_unset; token widget=absent; adapter=0; records=0; receipt=absent`);
    if (evidenceDirectory && sku === 'GIFT-BOX') {
      await page.locator('#cart').screenshot({ path: path.join(evidenceDirectory, 'gift-box-shipping-hold.png') });
    }
    await page.evaluate(() => sessionStorage.clear());
  }

  for (const [sku, shipping, cents, shippingCents, monthlyCents] of cases) {
    await review(sku, shipping);
    assert.match(await page.locator('#sandbox-payment-status').innerText(), /No actual payment/);
    const response = await pay(tokens.approved);
    assert.equal(response.status(), 201, await response.text());
    const { order } = await response.json();
    assert.equal(order.items[0].sku, sku);
    assert.equal(order.status, 'sandbox_confirmed');
    assert.equal(order.shipping.handlingAndShippingCents, shippingCents);
    assert.equal(order.fulfillment, 'disabled');
    assert.equal(order.payment.chargeCents, 0);
    assert.equal(order.payment.simulatedAmountCents, cents);
    assert.equal(order.subscription?.monthlyCents ?? 0, monthlyCents);
    const saved = await recorded(order.id);
    assert.deepEqual(saved.order, order);
    const [dispatch] = gatewayCalls.filter(call => call.orderId === order.id);
    assert.equal(dispatch.amount, cents / 100);
    assert.equal(dispatch.action, monthlyCents ? '/subscriptions' : '/payments/sale');
    await page.getByRole('heading', { name: 'Sandbox payment test complete' }).waitFor();
    assert.equal(await page.getByRole('button', { name: 'Pay', exact: true }).isDisabled(), true);
    assert.match(await page.locator('#receipt-record').innerText(), /Actual amount charged \$0\.00/);
    const replay = await submit(response.request().postDataJSON());
    assert.equal(replay.status, 200);
    assert.deepEqual(replay.body.order, order);
    assert.equal(gatewayCalls.filter(call => call.orderId === order.id).length, 1);
    console.log(`${sku}: cart=1; review=visible; gate=sandbox; default caller POST=201; adapter=${dispatch.action} auth+token only; server cents=${cents}; shipping cents=${shippingCents ?? 'n/a'}; record=sandbox_confirmed; receipt=visible; charge=0; fulfillment=disabled; replay=200 same order one dispatch`);
    if (evidenceDirectory && ['BOOK1-PB', 'CLUB-FAMILY'].includes(sku)) {
      await page.locator('#receipt').screenshot({ path: path.join(evidenceDirectory, `${sku.toLowerCase()}-fixture-receipt.png`) });
    }
    if (monthlyCents) {
      const { id, nextBillingDate, clubAccess } = saved.order.subscription;
      assert.equal(clubAccess, 'disabled');
      assert.notEqual(id, order.payment.reference);
      assert.match(await page.locator('#receipt-subscription').innerText(), /Club access disabled/);
      const due = nextBillingDate.replaceAll('-', '');
      const dayBefore = new Date(`${nextBillingDate}T00:00:00Z`);
      dayBefore.setUTCDate(dayBefore.getUTCDate() - 1);
      assert.equal(await observeFixtureRenewal(id, dayBefore.toISOString().slice(0, 10).replaceAll('-', '')), null);
      const renewal = await observeFixtureRenewal(id, due);
      assert.equal(renewal.orderId, order.id);
      assert.equal(renewal.subscriptionId, id);
      assert.equal(renewal.firstChargeReference, order.payment.reference);
      assert.notEqual(renewal.reference, order.payment.reference);
      assert.notEqual(renewal.reference, id);
      assert.equal(renewal.amount, monthlyCents / 100);
      assert.equal(renewal.scheduledDate, due);
      assert.equal(renewal.status, 'approved');
      assert.deepEqual(await observeFixtureRenewal(id, due), renewal);
      console.log(`${sku} recurring: first charge + subscription references recorded; monthly cents=${monthlyCents}; due ${nextBillingDate}; loopback HTTP renewal pre-due=none, due=approved; linked order/subscription/first transaction; distinct renewal transaction; replay same renewal; Club access disabled`);
    }
  }
  assert.equal(schedules.size, 3);
  assert.equal(renewals.size, 3);
  console.log('All three Club tiers: persisted order, first transaction, subscription and renewal references matched; first transaction, subscription and renewal references are distinct');

  const totalPrice = makePayload('BOOK1-PB');
  const linePrice = makePayload('BOOK1-PB');
  delete totalPrice.paymentToken;
  delete linePrice.paymentToken;
  const topLevel = await submit({ ...totalPrice, initialCents: 1 });
  const lineLevel = await submit({ ...linePrice, items: [{ ...linePrice.items[0], unitCents: 1 }] });
  for (const invalid of [topLevel, lineLevel]) {
    assert.equal(invalid.status, 400);
    assert.equal(invalid.body.order, undefined);
  }
  assert.equal(gatewayCalls.length, cases.length);
  assert.equal((await recordedIds()).length, cases.length);
  console.log(`Client-price validation: total=400 "${topLevel.body.error}"; line=400 "${lineLevel.body.error}"; adapter added=0; records added=0`);
  console.log('Both pricing validation requests used separate checkout IDs and omitted card and token data');

  for (const [key, expectedStatus, expectedCode, message] of [
    ['declined', 402, 'test_payment_declined', /No test order was confirmed/],
    ['failed', 409, 'test_payment_unknown', /test result needs review/],
  ]) {
    await review('CLUB-FAMILY', 'standard', key === 'failed' ? 'BOOK1-PB' : undefined);
    const response = await pay(tokens[key]);
    const result = await response.json();
    assert.equal(response.status(), expectedStatus);
    assert.equal(result.code, expectedCode);
    assert.equal(result.order, undefined);
    assert.equal(result.subscription, undefined);
    assert.equal(await page.locator('#receipt').isVisible(), false);
    assert.match(await page.locator('#cart-status').innerText(), message);
    const id = `SANDBOX-${response.request().postDataJSON().requestId}`;
    const saved = await recorded(id);
    assert.equal(saved.order, undefined);
    assert.equal(saved.subscription, undefined);
    const replay = await submit(response.request().postDataJSON());
    assert.equal(replay.status, expectedStatus);
    assert.equal(gatewayCalls.filter(call => call.orderId === id).length, 1);
    console.log(`Club ${key}: ${expectedStatus} ${expectedCode}; buyer="${result.error}"; no paid order, subscription, Club access or receipt; same submission one adapter dispatch`);
    if (key === 'failed') {
      assert.ok((await page.locator('#sandbox-payment-status').innerText()).includes(id));
      await page.reload();
      await page.locator('#sandbox-payment-status').waitFor({ state: 'visible' });
      assert.ok((await page.locator('#sandbox-payment-status').innerText()).includes(id));
      assert.equal(await page.getByLabel('Book shipping').isDisabled(), true);
      assert.equal(await page.getByRole('button', { name: 'Run sandbox test' }).count(), 0);
      assert.equal(gatewayCalls.filter(call => call.orderId === id).length, 1);
      console.log('Ambiguous mixed book/Club checkout after reload: same review reference visible; shipping selection locked; token widget absent; no redispatch');
    }
    await page.evaluate(() => sessionStorage.clear());
  }

  const duplicate = makePayload('CLUB-FAMILY');
  heldDispatch = {
    orderId: `SANDBOX-${duplicate.requestId}`, started: Promise.withResolvers(), finished: Promise.withResolvers(),
  };
  const inProgress = submit(duplicate);
  const earlyResult = await Promise.race([heldDispatch.started.promise, inProgress]);
  assert.equal(earlyResult, undefined, 'The first checkout must reach the adapter');
  let pendingReplays;
  try {
    pendingReplays = await Promise.all(Array.from({ length: 7 }, () => submit(duplicate)));
  } finally {
    heldDispatch.finished.resolve();
  }
  for (const pendingReplay of pendingReplays) {
    assert.equal(pendingReplay.status, 409);
    assert.equal(pendingReplay.body.code, 'test_payment_pending');
  }
  const approved = await inProgress;
  assert.equal(approved.status, 201);
  const first = approved.body.order;
  const confirmedCounts = await checkoutCounts(first.id);
  assert.deepEqual(confirmedCounts, { claims: 1, orders: 1, subscriptions: 1, fixtureSubscriptions: 1, dispatches: 1 });
  console.log(`Concurrent Club duplicate: eight identical submissions; winner HTTP ${approved.status} order=${first.id} subscription=${first.subscription.id}; losing responses=${JSON.stringify(pendingReplays)}; ledger and fixture read-back=${JSON.stringify(confirmedCounts)}`);
  const replay = await submit(duplicate);
  assert.equal(replay.status, 200);
  assert.deepEqual(replay.body.order, first);
  const replayCounts = await checkoutCounts(first.id);
  assert.deepEqual(replayCounts, confirmedCounts);
  console.log(`Completed replay: HTTP ${replay.status} order=${replay.body.order.id} subscription=${replay.body.order.subscription.id}; response order equals original; ledger and fixture read-back=${JSON.stringify(replayCounts)}`);
  assert.equal(schedules.size, 4);
  assert.equal((await recordedIds()).length, 8);
  assert.equal(gatewayCalls.length, 8);

  const unlinked = makePayload('CLUB-FAMILY', 'standard', tokens.unlinked);
  const unlinkedId = `SANDBOX-${unlinked.requestId}`;
  const incomplete = await submit(unlinked);
  assert.equal(incomplete.status, 409);
  assert.equal(incomplete.body.code, 'test_payment_unknown');
  assert.equal(incomplete.body.order, undefined);
  assert.equal((await recorded(unlinkedId)).order, undefined);
  assert.deepEqual(await submit(unlinked), incomplete);
  assert.equal(gatewayCalls.filter(call => call.orderId === unlinkedId).length, 1);
  assert.equal(schedules.size, 4);
  console.log('Overlapping first-charge and subscription references: HTTP 409 test_payment_unknown; no confirmation or access; same ID replay one dispatch');

  await review('CLUB-FAMILY', 'priority', 'BOOK1-PB');
  heldDispatch = { mixedFirstAmount: 49.97, started: Promise.withResolvers(), finished: Promise.withResolvers() };
  let interrupted;
  try {
    await page.evaluate(value => { window.fixtureToken = value; }, tokens.approved);
    const request = page.waitForRequest(candidate => candidate.url() === endpoint && candidate.method() === 'POST');
    const response = page.waitForResponse(candidate => candidate.url() === endpoint && candidate.request().method() === 'POST');
    await page.getByRole('button', { name: 'Run sandbox test' }).click();
    interrupted = (await request).postDataJSON();
    const boundary = await Promise.race([
      heldDispatch.started.promise.then(() => 'provider fixture pending'),
      response.then(result => `checkout ended early with HTTP ${result.status()}`),
    ]);
    assert.equal(boundary, 'provider fixture pending');
    assert.equal(heldDispatch.orderId, `SANDBOX-${interrupted.requestId}`);

    await page.reload();
    await page.locator('#store-layout').waitFor({ state: 'visible' });
    assert.equal(await page.locator('#checkout').isVisible(), true,
      'An interrupted checkout must reload directly into held review.');
    assert.ok((await page.locator('#sandbox-payment-status').innerText()).includes(heldDispatch.orderId));
    assert.equal(await page.locator('#edit-cart').isDisabled(), true);
    assert.equal(await page.getByLabel('Book shipping').isDisabled(), true);
    assert.equal(await page.getByLabel('Book shipping').inputValue(), 'priority');
    assert.equal(await page.getByRole('button', { name: 'Run sandbox test' }).count(), 0);
    assert.equal(await page.locator('.store-option button:not([disabled])').count(), 0);
    assert.equal(await page.locator('#cart-count').innerText(), '2');
    if (evidenceDirectory) {
      await page.locator('#checkout').screenshot({ path: path.join(evidenceDirectory, 'interrupted-checkout-hold.png') });
    }
  } finally {
    heldDispatch.finished.resolve();
  }
  for (let attempt = 0; attempt < 40 && (await recorded(heldDispatch.orderId))?.status !== 'confirmed'; attempt++) {
    await setTimeout(25);
  }
  const interruptedReplay = await submit(interrupted);
  assert.equal(interruptedReplay.status, 200);
  assert.equal(interruptedReplay.body.order.id, heldDispatch.orderId);
  assert.equal(interruptedReplay.body.order.shipping.selection, 'priority');
  const interruptedCounts = await checkoutCounts(heldDispatch.orderId);
  assert.deepEqual(interruptedCounts, confirmedCounts);
  assert.equal(schedules.size, 5);
  await page.evaluate(() => sessionStorage.clear());
  console.log(`Reload while provider fixture was pending: held original checkout ID and cart; edit, add, shipping and token controls unavailable; same-ID replay HTTP ${interruptedReplay.status} order=${interruptedReplay.body.order.id} subscription=${interruptedReplay.body.order.subscription.id}; ledger and fixture read-back=${JSON.stringify(interruptedCounts)}`);

  await review('BOOK1-PB');
  await page.evaluate(value => {
    window.fixtureToken = value;
    Storage.prototype.setItem = () => { throw new Error('Fixture storage blocked'); };
  }, tokens.approved);
  const beforeStorageFailure = gatewayCalls.length;
  const blockedStorageRequests = [];
  const captureRequest = request => {
    if (request.url() === endpoint && request.method() === 'POST') blockedStorageRequests.push(request);
  };
  page.on('request', captureRequest);
  await page.getByRole('button', { name: 'Run sandbox test' }).click();
  await page.getByText('Sandbox checkout needs browser storage to keep its review ID.').waitFor();
  page.off('request', captureRequest);
  assert.equal(blockedStorageRequests.length, 0);
  assert.equal(gatewayCalls.length, beforeStorageFailure);
  await page.evaluate(() => sessionStorage.clear());
  console.log('Browser storage unavailable: buyer sees hold message; checkout POST=0; adapter calls=0');

  env.delete('DC_NMI_SANDBOX_ENABLED');
  for (const [sku, merchandiseCents] of heldMerchandise) {
    await review(sku);
    await page.locator('#payment-token').selectOption({ label: 'Simulate approval' });
    const responsePromise = page.waitForResponse(candidate => candidate.url() === endpoint && candidate.request().method() === 'POST');
    await page.getByRole('button', { name: 'Save synthetic order' }).click();
    const response = await responsePromise;
    assert.equal(response.status(), 201);
    const { order } = await response.json();
    assert.equal(order.items[0].sku, sku);
    assert.equal(order.status, 'synthetic_confirmed');
    assert.equal(order.payment.quoteComplete, false);
    assert.equal(order.payment.simulatedAmountCents, merchandiseCents);
    assert.equal(order.shipping.handlingAndShippingCents, null);
    assert.equal(order.payment.chargeCents, 0);
    assert.equal(order.payment.reference, `synthetic-txn-${order.id}`);
    assert.equal(order.fulfillment, 'disabled');
    await page.getByRole('heading', { name: 'Synthetic payment test complete' }).waitFor();
    assert.match(await page.locator('#receipt-payment').innerText(), /Shipping and handling pending/);
    assert.deepEqual((await recorded(order.id)).order, order);
    assert.equal(gatewayCalls.length, 10);
    console.log(`${sku} separate synthetic mode: cart+review=visible; default caller POST=201; adapter=synthetic sale token; record=synthetic_confirmed; merchandise cents=${merchandiseCents}; shipping=unset; quote incomplete; synthetic receipt=visible; charge=0; fulfillment=disabled; account adapter=0`);
  }
  // Two independently opened carts should proceed without suppressing either order.
  env.set('DC_NMI_SANDBOX_ENABLED', 'true');
  heldDispatch = undefined;
  const controlPayloads = [makePayload('BOOK1-PB'), makePayload('CLUB-CHILD')];
  const controls = await Promise.all(controlPayloads.map(submit));
  assert.notEqual(controls[0].body.order.id, controls[1].body.order.id);
  for (const [index, control] of controls.entries()) {
    const sku = controlPayloads[index].items[0].sku;
    assert.equal(control.status, 201);
    assert.equal(control.body.order.items[0].sku, sku);
    const subscriptions = Number(sku === 'CLUB-CHILD');
    const counts = await checkoutCounts(control.body.order.id);
    assert.deepEqual(counts, { claims: 1, orders: 1, subscriptions, fixtureSubscriptions: subscriptions, dispatches: 1 });
    console.log(`Distinct cart ${sku}: HTTP ${control.status} order=${control.body.order.id}; ledger and fixture read-back=${JSON.stringify(counts)}`);
  }
  const ids = await recordedIds();
  assert.equal(ids.length, 15);
  assert.deepEqual(pageErrors, []);
  assert.equal(blockedServerRequests, 0);
  assert.ok([...blockedBrowserHosts].every(host => host === 'fonts.googleapis.com'));
  if (evidenceDirectory) {
    const outcomes = await Promise.all(ids.sort().map(async id => {
      const value = await recorded(id);
      return {
        id, outcome: value.status,
        order: value.order ? {
          items: value.order.items, status: value.order.status, shipping: value.order.shipping,
          payment: value.order.payment, subscription: value.order.subscription, fulfillment: value.order.fulfillment,
        } : null,
      };
    }));
    await writeFile(path.join(evidenceDirectory, 'fixture-records.json'), `${JSON.stringify({
      revision: revision.commit, outcomes, dispatches: gatewayCalls, renewals: [...renewals.values()], actualNmiCalls: 0,
    }, null, 2)}\n`);
  }
  await verifyStoreConvergence({
    context, endpoint, env, evidenceDirectory, gatewayCalls, origin, recordedIds, sandboxLedger, submit, syntheticRecords,
  });
  assert.equal(blockedServerRequests, 0);
  assert.ok([...blockedBrowserHosts].every(host => host === 'fonts.googleapis.com'));
  await context.close();
  const lookup = async id => JSON.parse((await promisify(execFile)(process.execPath, [
    path.join(worktree, 'scripts/read-sandbox-checkout.mjs'), id,
  ], { cwd: rehearsalDirectory })).stdout);
  const callsBeforeLookup = gatewayCalls.length;
  const confirmedRecord = await recorded(first.id);
  const closed = await lookup(first.id);
  assert.equal(closed.localState, 'confirmed');
  assert.equal(closed.firstTransactionRecorded, true);
  assert.equal(closed.subscriptionRecorded, true);
  assert.equal(closed.providerVerified, false);
  const ambiguousId = 'SANDBOX-' + unlinked.requestId;
  const ambiguousRecord = await recorded(ambiguousId);
  const ambiguous = await lookup(ambiguousId);
  assert.equal(ambiguous.localState, 'unknown');
  assert.equal(ambiguous.firstTransactionRecorded, false);
  assert.deepEqual(await recorded(first.id), confirmedRecord);
  assert.deepEqual(await recorded(ambiguousId), ambiguousRecord);
  assert.equal(gatewayCalls.length, callsBeforeLookup);
  console.log('After browser context closed, two fresh operator processes: confirmed original first transaction and subscription present; ambiguous original remains unknown; records unchanged=2; additional fixture dispatches=0; providerVerified=false');
  console.log(`Browser external asset requests aborted (${[...blockedBrowserHosts].join(', ') || 'none'}); browser provider requests=0; external server requests=0`);
  console.log('LOOPBACK REHEARSAL PASS: 5 account-path variants; 3 sandbox shipping holds with separate synthetic receipts; 3 linked fixture renewals; decline/failure/duplicate covered; actual NMI calls=0');
} finally {
  await browser?.close();
  server.closeAllConnections();
  await new Promise(resolve => server.close(resolve));
  globalThis.fetch = originalFetch;
  process.chdir(worktree);
  await rm(rehearsalDirectory, { recursive: true, force: true });
}
