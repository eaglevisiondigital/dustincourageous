import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { once } from 'node:events';
import { createServer } from 'node:http';
import { promisify } from 'node:util';

const [revision] = process.argv.slice(2);
const marker = randomUUID();
const calls = [];
const server = createServer((request, response) => {
  calls.push(`${request.method} ${request.url}`);
  response.setHeader('Content-Type', 'application/json');
  if (request.method === 'GET' && request.url === '/store-preview/revision.json') {
    response.end(JSON.stringify({ commit: revision }));
  } else if (request.method === 'GET' && request.url === '/api/store-preview') {
    response.end(JSON.stringify({ payment: { live: false, mode: 'sandbox', tokenizationKey: marker } }));
  } else {
    response.writeHead(405).end();
  }
});
server.listen(48893, '127.0.0.1');
await once(server, 'listening');
try {
  const { stdout, stderr } = await promisify(execFile)(process.execPath, ['scripts/store-sandbox-preflight.mjs', revision, 'sandbox']);
  assert.match(stdout, /public component field=PRESENT/);
  assert.equal(stdout.includes(marker), false);
  assert.equal(stderr, '');
  assert.deepEqual(calls.sort(), ['GET /api/store-preview', 'GET /store-preview/revision.json']);
  process.stdout.write(stdout);
  console.log('REHEARSAL · Read-only configured output fixture: exact GET count=2; fixture marker omitted; no POST or provider calls.');
} finally {
  server.close();
  await once(server, 'close');
}
