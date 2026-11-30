import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { mkdtemp, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { openSandboxLedger } from './local-sandbox-ledger.mjs';
import { makeOrder, parseCart, readPolicy } from './store.mjs';
import { recordTestPayment } from './synthetic-payment.mjs';

test('concurrent sandbox checkouts claim and confirm one order on disk', async t => {
  const directory = await mkdtemp(join(tmpdir(), 'store-sandbox-ledger-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const ledger = join(directory, 'orders');
  const requestId = randomUUID();
  const cart = parseCart({ requestId, items: [{ sku: 'CLUB-CHILD', quantity: 1 }] });
  const draft = { ...makeOrder(cart, readPolicy(() => undefined)), id: `SANDBOX-${requestId}` };
  const token = randomUUID();
  let dispatches = 0;
  const gateway = {
    async process() {
      dispatches++;
      return { status: 'approved', transactionId: 'sandbox-transaction', subscriptionId: 'sandbox-subscription' };
    },
  };
  const attempt = () => recordTestPayment(openSandboxLedger(ledger), draft, token, gateway, 'sandbox');
  const results = await Promise.all(Array.from({ length: 8 }, attempt));
  assert.equal(dispatches, 1);
  assert.equal(results.filter(result => result.status === 201).length, 1);
  assert.ok(results.every(result => [200, 201, 409].includes(result.status)));

  const replay = await attempt();
  assert.equal(replay.status, 200);
  assert.equal(replay.order.subscription.id, 'sandbox-subscription');
  assert.equal(replay.order.subscription.clubAccess, 'disabled');
  assert.equal(dispatches, 1);
  assert.deepEqual((await readdir(ledger)).sort(), [`${draft.id}.claim.json`, `${draft.id}.result.json`]);
});

test('a persisted sandbox claim prevents a new dispatch after interruption', async t => {
  const directory = await mkdtemp(join(tmpdir(), 'store-sandbox-ledger-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const id = `SANDBOX-${randomUUID()}`;
  const draft = { id, items: [], shipping: { status: 'quoted', components: [], selection: 'standard' },
    totals: { merchandiseCents: 999, monthlyCents: 0 }, createdAt: '2026-11-30T12:00:00.000Z' };
  const first = openSandboxLedger(directory);
  const claim = await first.setJSON(id, { status: 'processing', items: [], shipping: { selection: 'standard' } },
    { onlyIfNew: true });
  assert.equal(claim.modified, true);

  const resumed = openSandboxLedger(directory);
  let dispatches = 0;
  const result = await recordTestPayment(resumed, draft, randomUUID(), {
    process() { dispatches++; },
  }, 'sandbox');
  assert.equal(result.status, 409);
  assert.equal(result.code, 'test_payment_pending');
  assert.equal(dispatches, 0);
  assert.equal((await resumed.setJSON(id, { status: 'confirmed' }, { onlyIfMatch: 'different-claim' })).modified, false);
  assert.equal((await resumed.get(id)).status, 'processing');
});
