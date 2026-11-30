import assert from 'node:assert/strict';
import { fork } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { once } from 'node:events';
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { openSandboxLedger } from '../../../scripts/store-functions/store-preview/local-sandbox-ledger.mjs';
import { makeOrder, parseCart, readPolicy } from '../../../scripts/store-functions/store-preview/store.mjs';
import { recordTestPayment } from '../../../scripts/store-functions/store-preview/synthetic-payment.mjs';

// The transport fixture has no network path. Block fetch as a second guard.
globalThis.fetch = () => { throw new Error('Network I/O is disabled for worker recovery evidence.'); };

async function handleWorker(directory, requestId, outcome) {
  const cart = parseCart({ requestId, items: [{ sku: 'CLUB-FAMILY', quantity: 1 }] });
  const draft = { ...makeOrder(cart, readPolicy(() => undefined)), id: `SANDBOX-${requestId}` };
  const result = await recordTestPayment(openSandboxLedger(directory), draft, randomUUID(), {
    async process() {
      if (outcome === 'hold') {
        const release = once(process, 'message');
        process.send({ type: 'dispatch' });
        const [message] = await release;
        assert.equal(message, 'release');
      } else {
        process.send({ type: 'dispatch' });
        assert.equal(outcome, 'unknown');
        return { status: 'unknown' };
      }
      return {
        status: 'approved', transactionId: 'fixture-first-transaction', subscriptionId: 'fixture-subscription',
      };
    },
  }, 'sandbox');
  process.send({ type: 'result', result });
  process.disconnect();
}

async function runFixture() {
  const temporary = await mkdtemp(join(tmpdir(), 'r20-2-local-recovery-'));
  const ledger = join(temporary, 'orders');
  const active = new Set();

  function start(requestId, outcome = 'replay') {
    const processPath = fileURLToPath(import.meta.url);
    const worker = fork(processPath, ['worker', ledger, requestId, outcome]);
    active.add(worker);
    let dispatches = 0;
    let result;
    let onDispatch;
    const dispatched = new Promise(resolve => { onDispatch = resolve; });
    worker.on('message', message => {
      if (message.type === 'dispatch') {
        dispatches++;
        onDispatch();
      } else {
        result = message.result;
      }
    });

    const exited = once(worker, 'exit', { signal: AbortSignal.timeout(10000) }).then(([code, signal]) => {
      active.delete(worker);
      return { code, signal, dispatches, result };
    });
    return { worker, dispatched, exited };
  }

  async function finish(checkout) {
    const { code, signal, dispatches, result } = await checkout.exited;
    assert.equal(code, 0);
    assert.equal(signal, null);
    assert.ok(result);
    return { dispatches, result };
  }

  async function snapshot() {
    const names = (await readdir(ledger)).filter(name => name.endsWith('.json')).sort();
    return Promise.all(names.map(async name => [name, await readFile(join(ledger, name), 'utf8')]));
  }

  try {
    const confirmed = randomUUID();
    const first = start(confirmed, 'hold');
    await Promise.race([first.dispatched, first.exited.then(() => { throw new Error('Worker exited before dispatch.'); })]);
    const contenders = await Promise.all(Array.from({ length: 7 }, () => finish(start(confirmed))));
    for (const { dispatches, result } of contenders) {
      assert.equal(dispatches, 0);
      assert.equal(result.status, 409);
      assert.equal(result.code, 'test_payment_pending');
    }
    first.worker.send('release');
    const accepted = await finish(first);
    assert.equal(accepted.dispatches, 1);
    assert.equal(accepted.result.status, 201);
    assert.equal(accepted.result.order.id, `SANDBOX-${confirmed}`);
    assert.equal(accepted.result.order.payment.reference, 'fixture-first-transaction');
    assert.equal(accepted.result.order.payment.chargeCents, 0);
    assert.equal(accepted.result.order.fulfillment, 'disabled');
    assert.equal(accepted.result.order.subscription.id, 'fixture-subscription');
    assert.equal(accepted.result.order.subscription.clubAccess, 'disabled');

    const unknown = randomUUID();
    const ambiguous = await finish(start(unknown, 'unknown'));
    assert.equal(ambiguous.dispatches, 1);
    assert.equal(ambiguous.result.status, 409);
    assert.equal(ambiguous.result.code, 'test_payment_unknown');
    assert.equal(ambiguous.result.order, undefined);

    const interrupted = randomUUID();
    const crashed = start(interrupted, 'hold');
    await Promise.race([crashed.dispatched, crashed.exited.then(() => { throw new Error('Worker exited before interruption.'); })]);
    crashed.worker.kill('SIGTERM');
    const stopped = await crashed.exited;
    assert.equal(stopped.signal, 'SIGTERM');
    assert.equal(stopped.dispatches, 1);
    assert.equal(stopped.result, undefined);

    const before = await snapshot();
    const replays = await Promise.all([confirmed, unknown, interrupted].map(id => finish(start(id))));
    const [confirmation, uncertain, processing] = replays.map(replay => replay.result);
    assert.equal(confirmation.status, 200);
    assert.deepEqual(confirmation.order, accepted.result.order);
    assert.deepEqual(uncertain, ambiguous.result);
    assert.equal(processing.status, 409);
    assert.equal(processing.code, 'test_payment_pending');
    assert.equal(processing.order, undefined);
    assert.equal(replays.reduce((total, replay) => total + replay.dispatches, 0), 0);
    assert.equal(before.filter(([name]) => name.endsWith('.claim.json')).length, 3);
    assert.equal(before.filter(([name]) => name.endsWith('.result.json')).length, 2);
    assert.deepEqual(await snapshot(), before);

    console.log('Local disk / separate Node workers: eight same-ID Club submissions yielded one 201, seven 409 test_payment_pending and one fixture dispatch.');
    console.log('Three fresh workers: 200 identical original order, first transaction and subscription; 409 test_payment_unknown; 409 test_payment_pending after writer termination.');
    console.log('Final local disk: 3 claims, 2 results, 5 byte-identical files across replays, zero additional dispatches, zero NMI calls, fulfillment and Club access disabled.');
  } finally {
    await Promise.all([...active].map(worker => {
      const exited = once(worker, 'exit');
      worker.kill('SIGTERM');
      return exited;
    }));
    await rm(temporary, { recursive: true, force: true });
  }
}

if (process.argv[2] === 'worker') {
  await handleWorker(...process.argv.slice(3));
} else {
  await runFixture();
}
