import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { chmod, mkdtemp, readdir, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { openSandboxLedger } from './local-sandbox-ledger.mjs';

const run = promisify(execFile);
const command = fileURLToPath(new URL('../../read-sandbox-checkout.mjs', import.meta.url));

test('fresh operator processes inspect local original claims and results without exposing or changing records', async t => {
  const cwd = await mkdtemp(join(tmpdir(), 'store-operator-'));
  t.after(() => rm(cwd, { recursive: true, force: true }));
  const directory = join(cwd, '.netlify', 'store-sandbox-orders');
  const ledger = openSandboxLedger(directory);
  const orderId = 'SANDBOX-' + randomUUID();
  const read = async id => JSON.parse((await run(process.execPath, [command, id], { cwd })).stdout);
  const snapshot = async () => Promise.all((await readdir(directory)).sort().map(async name =>
    [name, await readFile(join(directory, name), 'utf8')]));
  const claim = await ledger.setJSON(orderId, { status: 'processing' }, { onlyIfNew: true });
  const expected = {
    orderId, localState: 'processing', firstTransactionRecorded: false,
    subscriptionRecorded: false, providerVerified: false,
  };
  const pending = await snapshot();
  assert.deepEqual(await read(orderId), expected);
  assert.deepEqual(await snapshot(), pending);

  await ledger.setJSON(orderId, {
    status: 'confirmed',
    order: { id: orderId, payment: { mode: 'sandbox', reference: 'fixture-first-charge' }, subscription: { id: 'fixture-sub' } },
  }, { onlyIfMatch: claim.etag });
  const confirmed = await snapshot();
  assert.deepEqual(await read(orderId), {
    ...expected, localState: 'confirmed', firstTransactionRecorded: true, subscriptionRecorded: true,
  });
  assert.equal((await read('SANDBOX-' + randomUUID())).localState, 'missing');
  assert.deepEqual(await snapshot(), confirmed);
  await chmod(directory, 0o755);
  await assert.rejects(read(orderId), { code: 1 });
});
