import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { Readable } from 'node:stream';
import { handleStorePreview } from '../../../scripts/store-functions/store-preview/index.mjs';
import { readPolicy } from '../../../scripts/store-functions/store-preview/store.mjs';

const records = new Map();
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
        policy: readPolicy(() => undefined),
      });
      outgoing.writeHead(response.status, Object.fromEntries(response.headers));
      outgoing.end(Buffer.from(await response.arrayBuffer()));
      return;
    }
    const file = path.join(root, url.pathname, url.pathname.endsWith('/') ? 'index.html' : '');
    const body = await readFile(file);
    outgoing.writeHead(200, { 'content-type': contentTypes[path.extname(file)] ?? 'application/octet-stream' });
    outgoing.end(body);
  } catch {
    outgoing.writeHead(404).end();
  }
});
server.listen(0, '127.0.0.1', () => console.log(`http://127.0.0.1:${server.address().port}`));
