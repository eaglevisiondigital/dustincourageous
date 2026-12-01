import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { once } from 'node:events';
import { mkdir, mkdtemp, readFile, readdir, rm } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { Readable } from 'node:stream';
import { pathToFileURL } from 'node:url';

const [source, evidence, playwrightModule, chromeBinary] = process.argv.slice(2);
const pin = '91f436295b71418cff4cf538303a59e437826777';
const app = path.join(source, 'scripts/store-functions/store-preview');
const fromApp = filename => import(pathToFileURL(path.join(app, filename)).href);
const [{ handleStorePreview }, { openSandboxLedger }, { readPolicy }, { simulateNmiPayment, testTokens }, { chromium }] =
  await Promise.all([
    fromApp('index.mjs'), fromApp('local-sandbox-ledger.mjs'), fromApp('store.mjs'), fromApp('nmi.mjs'),
    import(pathToFileURL(playwrightModule).href),
  ]);

const head = execFileSync('git', ['-C', source, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
assert.equal(head, pin);
const published = path.join(source, 'store-preview-dist');
const ledger = await mkdtemp(path.join(tmpdir(), 'r26-4-rehearsal-'));
const diskKey = key => key.replace(/^TEST-/, 'SANDBOX-');
function openRehearsalLedger() {
  const disk = openSandboxLedger(ledger);
  // Apply the ledger's filename namespace to local synthetic keys only.
  return {
    get: (key, options) => disk.get(diskKey(key), options),
    setJSON: (key, value, options) => disk.setJSON(diskKey(key), value, options),
  };
}
const screenshots = path.join(evidence, 'screenshots');
await mkdir(screenshots, { recursive: true });

const media = new Map(Object.entries({
  '.html': 'text/html', '.mjs': 'text/javascript', '.js': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.png': 'image/png', '.jpeg': 'image/jpeg', '.jpg': 'image/jpeg',
}));
const endpoint = '/api/store-preview';
const externalBrowserHosts = new Set();
const sandboxFields = [
  'DC_NMI_SANDBOX_MERCHANT_ID', 'DC_NMI_SANDBOX_PRIVATE_API_KEY', 'DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY',
  'DC_NMI_MERCHANT_ID', 'DC_NMI_PRIVATE_API_KEY', 'DC_NMI_PUBLIC_TOKENIZATION_KEY', 'DC_NMI_SANDBOX_ENABLED',
  'DC_NMI_LIVE', 'STORE_SHIPPING_METHOD', 'STORE_SHIPPING_HANDLING_CENTS',
];
assert.ok(sandboxFields.every(name => !Object.hasOwn(process.env, name)));
const localFetch = globalThis.fetch;
let externalNodeRequests = 0;
globalThis.fetch = (input, options) => {
  const parsed = new URL(typeof input === 'string' || input instanceof URL ? input : input.url);
  if (parsed.hostname !== '127.0.0.1') {
    externalNodeRequests++;
    throw new Error('REHEARSAL outbound fetch blocked.');
  }
  return localFetch(input, { ...options, redirect: 'error' });
};

let dispatches = 0;
let context = 'dev';
let held;
let unknown = false;
globalThis.Netlify = { env: { get: () => undefined } };

async function simulate(request) {
  dispatches++;
  if (held) {
    held.started();
    await held.release;
  }
  return unknown ? null : simulateNmiPayment(request);
}

let origin;
const server = createServer(async (incoming, outgoing) => {
  try {
    const url = new URL(incoming.url, origin);
    if (url.pathname === endpoint) {
      const method = incoming.method;
      const request = new Request(url, {
        method, headers: incoming.headers,
        ...(method === 'POST' ? { body: Readable.toWeb(incoming), duplex: 'half' } : {}),
      });
      const result = await handleStorePreview(request, {
        deployContext: context, openStore: openRehearsalLedger,
        policy: readPolicy(() => undefined), simulate,
      });
      outgoing.writeHead(result.status, Object.fromEntries(result.headers));
      outgoing.end(Buffer.from(await result.arrayBuffer()));
      return;
    }
    const pathname = url.pathname.endsWith('/') ? url.pathname + 'index.html' : url.pathname;
    const data = await readFile(path.join(published, pathname));
    outgoing.writeHead(200, { 'content-type': media.get(path.extname(pathname)) ?? 'application/octet-stream' });
    outgoing.end(data);
  } catch (error) {
    outgoing.writeHead(error.code === 'ENOENT' ? 404 : 500).end();
  }
});
server.listen(0, '127.0.0.1');
await once(server, 'listening');
origin = `http://127.0.0.1:${server.address().port}`;
const post = data => fetch(origin + endpoint, {
  method: 'POST', headers: { 'content-type': 'application/json', origin }, body: JSON.stringify(data),
});
const oneItem = (sku = 'CLUB-FAMILY') => ({ requestId: randomUUID(), items: [{ sku, quantity: 1 }] });
const pendingApproval = 'pending_approval';
const policyText = 'All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.';
let browser;

try {
  console.log(`REHEARSAL | exact pinned runtime ${head} | ${origin}/store-preview/ | synthetic app mode`);
  assert.equal((await (await fetch(origin + '/store-preview/revision.json')).json()).commit, head);
  for (const guardedContext of ['production', 'branch-deploy']) {
    context = guardedContext;
    const response = await fetch(origin + endpoint);
    assert.equal(response.status, 404);
    console.log(`Boundary ${context} GET=${response.status}`);
  }
  context = 'dev';
  const catalog = await (await fetch(origin + endpoint)).json();
  assert.equal(catalog.payment.mode, 'synthetic');
  assert.equal(catalog.payment.live, false);
  assert.equal(Object.hasOwn(catalog.payment, 'tokenizationKey'), false);

  browser = await chromium.launch({ executablePath: chromeBinary, args: [
    '--no-sandbox', '--disable-background-networking',
    '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1',
  ] });
  for (const [sku, method, cents, shipping, monthly] of [
    ['BOOK1-PB', 'standard', 2298, 799, null],
    ['BOOK1-HC', 'priority', 3498, 1499, null],
    ['GIFT-BOX', 'standard', 8499, 1500, null],
    ['GIFT-BOX', 'priority', 9298, 2299, null],
    ['GIFT-BOX', 'overnight', 11499, 4500, null],
    ['SHIRT-KIDS', 'standard', 1999, null, null],
    ['SHIRT-ADULT', 'standard', 2500, null, null],
    ['CLUB-CHILD', 'standard', 999, null, 999],
    ['CLUB-FAMILY', 'standard', 1999, null, 1999],
    ['CLUB-MINISTRY', 'standard', 4900, null, 4900],
  ]) {
    const window = await browser.newContext({ viewport: { width: 1240, height: 1000 }, serviceWorkers: 'block' });
    await window.route('**/*', route => {
      const url = new URL(route.request().url());
      if (url.origin === origin) return route.continue();
      externalBrowserHosts.add(url.hostname);
      return route.abort();
    });
    const page = await window.newPage();
    const dispatchCount = dispatches;
    await page.goto(origin + '/store-preview/');
    await page.locator(`[data-sku="${sku}"]`).getByRole('button', { name: /Add/ }).click();
    await page.getByRole('button', { name: 'Review test order' }).click();
    const isShirt = sku.startsWith('SHIRT');
    if (sku.startsWith('BOOK')) await page.locator('#book-shipping').selectOption(method);
    if (sku === 'GIFT-BOX') await page.locator('#gift-box-shipping').selectOption(method);
    await page.locator('#payment-token').selectOption({ label: 'Simulate approval' });
    assert.equal(await page.locator('#checkout-policy').getByText(policyText, { exact: true }).isVisible(), true);
    const [response] = await Promise.all([
      page.waitForResponse(result => result.url() === origin + endpoint && result.request().method() === 'POST'),
      page.getByRole('button', { name: 'Save synthetic order' }).click(),
    ]);
    assert.equal(response.status(), 201);
    const { order } = await response.json();
    assert.equal(order.status, 'synthetic_confirmed');
    assert.equal(order.payment.simulatedAmountCents, cents);
    assert.equal(order.payment.chargeCents, 0);
    assert.equal(order.shipping.handlingAndShippingCents, shipping);
    assert.equal(order.shipping.status === pendingApproval, isShirt);
    assert.equal(order.payment.quoteComplete, !isShirt);
    assert.equal(order.subscription?.monthlyCents ?? null, monthly);
    assert.equal(order.fulfillment, 'disabled');
    if (monthly) {
      assert.equal(order.subscription.clubAccess, 'disabled');
      assert.notEqual(order.subscription.id, order.payment.reference);
      assert.match(order.subscription.nextBillingDate, /^\d{4}-\d\d-\d\d$/);
    }
    await page.getByRole('heading', { name: 'Synthetic payment test complete' }).waitFor();
    assert.match(await page.locator('#receipt-record').innerText(), /Actual amount charged \$0\.00/);
    const replay = await post(response.request().postDataJSON());
    assert.equal(replay.status, 200);
    assert.deepEqual((await replay.json()).order, order);
    assert.equal(dispatches - dispatchCount, 1);
    console.log(JSON.stringify({
      case: sku, method, HTTP: response.status(), totalCents: cents, shippingCents: shipping,
      monthlyCents: monthly, quote: order.shipping.status, replayHTTP: replay.status, sameOrder: true,
      fixtureDispatches: 1, chargedCents: order.payment.chargeCents, fulfillment: order.fulfillment,
      ...(monthly && { firstAndSubscriptionDistinct: true, clubAccess: order.subscription.clubAccess }),
    }));
    if (sku === 'BOOK1-PB' || sku === 'SHIRT-KIDS' || sku === 'CLUB-FAMILY' || sku === 'GIFT-BOX') {
      await page.locator('#cart').evaluate(element => {
        const reference = /[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/gi;
        const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) walker.currentNode.textContent = walker.currentNode.textContent.replace(reference, 'REDACTED');
      });
      await page.locator('#cart').screenshot({
        path: path.join(screenshots, `${sku.toLowerCase()}-${method}.png`), animations: 'disabled',
      });
    }
    await window.close();
  }

  console.log('Step 5 linked renewal: HELD for authorized first charges, independent method and approved lookup for all three tiers');

  const before = { records: (await readdir(ledger)).length, dispatches };
  for (const [name, edit, message] of [
    ['client total', data => ({ ...data, totalCents: 1 }), 'Send a preview request ID and a nonempty cart.'],
    ['line price', data => ({ ...data, items: [{ ...data.items[0], priceCents: 1 }] }), 'Choose a valid item and quantity for each cart line.'],
  ]) {
    const rejected = await post(edit(oneItem('BOOK1-PB')));
    assert.equal(rejected.status, 400);
    assert.equal((await rejected.json()).error, message);
    console.log(`Cardless ${name}: HTTP ${rejected.status} "${message}"`);
  }
  assert.deepEqual({ records: (await readdir(ledger)).length, dispatches }, before);
  console.log('Cardless validation added records=0; fixture dispatches=0');

  for (const [name, paymentToken, status, code, ambiguous] of [
    ['decline', testTokens.declined, 402, 'test_payment_declined', false],
    ['ambiguous local transport', testTokens.approved, 409, 'test_payment_unknown', true],
  ]) {
    unknown = ambiguous;
    const attempts = dispatches;
    const payload = { ...oneItem(), paymentToken };
    for (let replay = 0; replay < 2; replay++) {
      const rejected = await post(payload);
      const body = await rejected.json();
      assert.equal(rejected.status, status);
      assert.equal(body.code, code);
      assert.equal(body.order, undefined);
      if (replay === 0) console.log(`${name}: HTTP ${status} ${code} "${body.error}"`);
    }
    assert.equal(dispatches - attempts, 1);
    console.log(`${name}: same-ID replay HTTP ${status}; orders=0; subscriptions=0; fixture dispatches=1`);
  }
  unknown = false;

  const attempts = dispatches;
  const recordsBeforeDuplicate = (await readdir(ledger)).length;
  const started = Promise.withResolvers();
  const release = Promise.withResolvers();
  held = { started: started.resolve, release: release.promise };
  const payload = { ...oneItem(), paymentToken: testTokens.approved };
  const first = post(payload);
  await started.promise;
  try {
    const overlap = await Promise.all(Array.from({ length: 7 }, () => post(payload)));
    for (const response of overlap) {
      assert.equal(response.status, 409);
      assert.equal((await response.json()).code, 'test_payment_pending');
    }
  } finally {
    release.resolve();
  }
  const winner = await first;
  assert.equal(winner.status, 201);
  const { order } = await winner.json();
  const replay = await post(payload);
  assert.equal(replay.status, 200);
  assert.deepEqual((await replay.json()).order, order);
  assert.equal(dispatches - attempts, 1);
  assert.equal((await readdir(ledger)).length - recordsBeforeDuplicate, 2);
  assert.equal(order.subscription.clubAccess, 'disabled');
  assert.equal(order.payment.chargeCents, 0);
  assert.equal(order.fulfillment, 'disabled');
  console.log('Duplicate: 1 HTTP 201; 7 HTTP 409 test_payment_pending; replay HTTP 200 same order/subscription; one fixture dispatch; one durable order claim and result; one subscription; charged cents=0; fulfillment disabled; Club access disabled');
  assert.equal(externalNodeRequests, 0);
  console.log(`REHEARSAL PASS: checkout cases=10; local failure cases=2; cardless rejects=2; total fixture dispatches=${dispatches}; independent provider renewals=0; real provider calls=0; blocked browser hosts=${[...externalBrowserHosts].sort().join(',') || 'none'}; external Node requests=${externalNodeRequests}`);
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
  await rm(ledger, { recursive: true, force: true });
  console.log('Teardown: Chromium and loopback listener closed; temporary ledger removed');
}
