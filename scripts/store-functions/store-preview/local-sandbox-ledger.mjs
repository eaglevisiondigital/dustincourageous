import { createHash, randomUUID } from 'node:crypto';
import { link, mkdir, open, readFile, unlink } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const orderId = /^SANDBOX-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const etag = json => createHash('sha256').update(json).digest('hex');

async function readRecord(path) {
  try {
    return await readFile(path, 'utf8');
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    return null;
  }
}

async function syncDirectory(path) {
  const handle = await open(path, 'r');
  try {
    await handle.sync();
  } finally {
    await handle.close();
  }
}

async function publishRecord(path, json) {
  const directory = dirname(path);
  await mkdir(directory, { recursive: true, mode: 0o700 });
  await syncDirectory(dirname(directory));
  const temporary = join(directory, `${randomUUID()}.tmp`);
  const handle = await open(temporary, 'wx', 0o600);
  try {
    try {
      await handle.writeFile(json);
      await handle.sync();
    } finally {
      await handle.close();
    }

    // link creates the destination once. Readers can only see the complete file.
    try {
      await link(temporary, path);
    } catch (error) {
      if (error.code === 'EEXIST') return { modified: false };
      throw error;
    }
    await syncDirectory(directory);
    return { modified: true, etag: etag(json) };
  } finally {
    // A leftover temporary file is never read as a checkout record.
    await unlink(temporary).catch(() => {});
  }
}

export function openSandboxLedger(directory) {
  function recordPaths(key) {
    if (!orderId.test(key)) throw new Error('Invalid sandbox ledger order ID.');
    return { claim: join(directory, `${key}.claim.json`), result: join(directory, `${key}.result.json`) };
  }

  return {
    async get(key) {
      const paths = recordPaths(key);
      const json = await readRecord(paths.result) ?? await readRecord(paths.claim);
      return json === null ? null : JSON.parse(json);
    },
    async setJSON(key, value, { onlyIfNew, onlyIfMatch }) {
      const paths = recordPaths(key);
      if (onlyIfNew === true && !onlyIfMatch) return publishRecord(paths.claim, JSON.stringify(value));
      if (onlyIfNew || !onlyIfMatch) throw new Error('Sandbox ledger writes require one condition.');

      const claim = await readRecord(paths.claim);
      if (claim === null || etag(claim) !== onlyIfMatch) return { modified: false };
      // Keep the claim even after completion so restart and uncertainty cannot reopen it.
      return publishRecord(paths.result, JSON.stringify(value));
    },
  };
}
