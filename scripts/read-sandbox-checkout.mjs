import { lstat } from 'node:fs/promises';
import { resolve } from 'node:path';
import { openSandboxLedger } from './store-functions/store-preview/local-sandbox-ledger.mjs';

// Operator-side inspection of an isolated Netlify Dev ledger. There is no HTTP
// route, merchant request, checkout retry or write in this command.
async function inspect() {
  const [orderId, ...extra] = process.argv.slice(2);
  if (!orderId || extra.length) throw new Error('Expected one original sandbox order ID.');
  const directory = resolve('.netlify', 'store-sandbox-orders');
  const info = await lstat(directory);
  if (!info.isDirectory() || info.uid !== process.getuid() || (info.mode & 0o077) !== 0) {
    throw new Error('The isolated ledger must be private to the current operating-system user.');
  }
  const record = await openSandboxLedger(directory).get(orderId);
  const localState = record?.status ?? 'missing';
  const confirmed = localState === 'confirmed';
  if (confirmed && (record.order?.id !== orderId || record.order.payment?.mode !== 'sandbox')) {
    throw new Error('Recorded order does not match the requested sandbox checkout.');
  }
  const recognized = ['confirmed', 'processing', 'declined', 'failed', 'unknown', 'payment_gated', 'missing'];
  console.log(JSON.stringify({
    orderId,
    localState: recognized.includes(localState) ? localState : 'unrecognized',
    firstTransactionRecorded: confirmed && Boolean(record.order.payment.reference),
    subscriptionRecorded: confirmed && Boolean(record.order.subscription?.id),
    providerVerified: false,
  }));
}
try {
  await inspect();
} catch (error) {
  console.error(error.code === 'ENOENT' ? 'Isolated sandbox ledger unavailable.' : 'Sandbox checkout inspection refused.');
  process.exitCode = 1;
}
