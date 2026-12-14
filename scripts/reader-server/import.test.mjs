import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { mkdtemp, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { importReader } from './import.mjs';
import { sha, fetchPage, lookup, sample } from './catalog.mjs';
import { handleReader } from './handler.mjs';

// A synthetic solid-white WebP. These fixtures do not contain any book art.
const pixel = Buffer.from('UklGRh4AAABXRUJQVlA4TBEAAAAvE8AEAAfQ//73v/+BiOh/AAA=', 'base64');
const master = 'e42b17fc11cd69b21fb1f99426862d842cc39632551c4cd7bdf3059244f15afb';
const batch = () => Array.from({ length: 1000 }, () => sha(randomUUID().toUpperCase()));

function memoryStore() {
  const data = new Map();
  return {
    data,
    async get(key) { return structuredClone(data.get(key) ?? null); },
    async set(key, bytes, options) {
      assert.ok(bytes instanceof ArrayBuffer);
      assert.deepEqual(options, { onlyIfNew: true });
      return this.setJSON(key, bytes, options);
    },
    async setJSON(key, value, options) {
      if (key === 'private/active') assert.deepEqual(options, { onlyIfNew: true });
      if (options?.onlyIfNew && data.has(key)) return { modified: false };
      data.set(key, structuredClone(value));
      return { modified: true };
    },
    async delete(key) { data.delete(key); }
  };
}

async function fixture(t, bookId = 'book-1') {
  const directory = await mkdtemp(join(tmpdir(), 'reader-import-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const pages = Array.from({ length: bookId === 'book-1' ? 40 : 3 }, (_, index) => ({
    file: String(index + 1).padStart(4, '0') + '.webp',
    sourcePage: index || null, alt: 'Test image ' + (index + 1), sha256: sha(pixel)
  }));
  await Promise.all(pages.map(page => writeFile(join(directory, page.file), pixel)));
  const input = {
    approved: true, bookId, revision: 'test-v04',
    sourceSha256: bookId === 'book-1' ? master : sha('test source'),
    chapters: [
      { id: 'cover', title: 'Test cover', pages: [pages[0]] },
      { id: 'body', title: 'Test chapter', pages: pages.slice(1) }
    ]
  };
  async function save(change = () => {}) {
    const manifest = structuredClone(input);
    change(manifest);
    const bytes = JSON.stringify(manifest);
    await writeFile(join(directory, 'manifest.json'), bytes);
    return { directory, manifestSha256: sha(bytes) };
  }
  return { directory, save };
}

test('private Book One plus a second content-only title, without codes or test entitlements', async t => {
  const store = memoryStore();
  const first = await fixture(t);
  const second = await fixture(t, 'book-2');
  const editions = [await first.save(), await second.save()];
  assert.deepEqual(await importReader({ store, editions }), { books: ['book-1', 'book-2'], codeCount: 0 });
  const active = store.data.get('private/active');
  assert.deepEqual(active.codes, []);
  for (const [id, last] of [['book-1', 38], ['book-2', 1]]) {
    const edition = active.editions[id];
    const page = lookup(edition, { chapterId: 'body', page: last });
    assert.equal(page.alt, 'Test image ' + (last + 2));
    assert.deepEqual(Buffer.from(await fetchPage(store, id, edition, page)), pixel);
    assert.equal(lookup(edition, { chapterId: 'body', page: last + 1 }), undefined);
  }
  assert.deepEqual([...store.data.keys()].map(key => key.split('/')[0]), ['editions', 'editions', 'private']);
  await assert.rejects(importReader({ store, editions }), /fresh/);
});

test('reject unknown, altered, incomplete, unapproved or misordered inputs before activation', async t => {
  const { save, directory } = await fixture(t);
  const store = memoryStore();
  const load = entry => importReader({ store, editions: [entry] });
  const original = await save();
  await assert.rejects(load({ ...original, manifestSha256: sha('different') }), /Checksum/);
  await assert.rejects(importReader({ store, editions: [original, original] }), /only once/);
  for (const change of [
    m => { m.approved = false; },
    m => { m.bookId = 'absent'; },
    m => { m.revision = '../other'; },
    m => { m.revision = sample.revision; },
    m => { m.sourceSha256 = sha('old proof'); },
    m => { m.chapters[1].id = 'cover'; },
    m => { m.chapters[1].pages.pop(); },
    m => { m.chapters[1].pages.reverse(); },
    m => { m.chapters[0].pages[0].file = '../0001.webp'; },
    m => { m.chapters[0].pages[0].sourcePage = 1; },
    m => { m.chapters[1].pages[0].alt = '  '; },
    m => { m.chapters[1].pages[1].sourcePage = 7; }
  ]) await assert.rejects(load(await save(change)));
  assert.equal(store.data.size, 0);
  await writeFile(join(directory, '0040.webp'), 'not an image');
  await assert.rejects(load(await save()), /Checksum mismatch on 0040/);
  await assert.rejects(load(await save(m => { m.chapters[1].pages.at(-1).sha256 = sha('not an image'); })), /WebP/);
  assert.ok(!store.data.has('private/active'));
  await writeFile(join(directory, '0040.webp'), pixel);
  await load(await save()); // safely re-check any already written blobs
  assert.equal(store.data.get('private/active').editions['book-1'].sourceSha256, master);
});

test('no activation if read-back fails or a different import wins', async t => {
  const editions = [await (await fixture(t)).save()];
  const store = memoryStore();
  store.set = async key => store.setJSON(key, new ArrayBuffer(0));
  await assert.rejects(importReader({ store, editions }), /Page unavailable/);
  assert.ok(!store.data.has('private/active'));
  const other = memoryStore();
  const attempts = await Promise.allSettled([1, 2].map(() => importReader({ store: other, editions })));
  assert.equal(attempts.filter(attempt => attempt.status === 'fulfilled').length, 1);
});

test('code batch accepts only 1,000 distinct lowercase SHA-256 digests', async t => {
  const store = memoryStore();
  const editions = [await (await fixture(t)).save()];
  const valid = batch();
  for (const codeHashes of [[], valid.slice(1), [...valid, sha('extra')], Array(1000).fill(valid[0]),
    ['plaintext', ...valid.slice(1)], new Array(1000)]) {
    await assert.rejects(importReader({ store, editions, codeHashes }), /1,000 unique/);
  }
  assert.equal(store.data.size, 0);
});

test('handler denies demo session and test grants, then opens a private page on a synthetic batch redemption', async t => {
  const store = memoryStore();
  const origin = 'https://preview.example.test';
  let cookie = '';
  const user = { email: 'proof@example.test', password: randomUUID() };
  async function request(action, input = {}) {
    const result = await handleReader(new Request(origin + '/api/reader', {
      method: 'POST', headers: { origin, cookie, 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, ...input })
    }), { deployContext: 'dev', openStore: () => store });
    const set = result.headers.getSetCookie();
    if (set.length) cookie = set.map(header => header.split(';')[0]).join('; ');
    return result;
  }
  // Deliberately pre-seed demo access to exercise the sample/private boundary.
  await request('signup', user);
  await request('purchase');
  const issued = await (await request('issue')).json();
  const demo = await (await request('redeem', issued)).json();
  assert.equal(demo.lifetime, true);
  const { code } = await (await request('issue')).json();
  const codeHashes = batch();
  codeHashes[999] = sha(code.toUpperCase());
  const editions = [await (await fixture(t)).save()];
  assert.equal((await importReader({ store, editions, codeHashes })).codeCount, 1000);
  assert.equal((await request('open', { bookId: 'book-1' })).status, 401);
  const account = await (await request('signup', user)).json();
  assert.equal(account.sampleMode, false);
  assert.equal(account.lifetime, false);
  assert.equal((await request('issue')).status, 404);
  assert.equal((await request('purchase')).status, 404);
  assert.equal((await request('redeem', issued)).status, 400);
  const denied = await request('redeem', { code, id: demo.id, purchases: ['book-1'] });
  assert.equal(denied.status, 403);
  assert.equal((await denied.json()).code, 'purchase_required');
  assert.equal((await (await request('me')).json()).lifetime, false);
  assert.ok(![...store.data.keys()].some(k => /^private\/(redemptions|codes|lifetime)\//.test(k)));
  // Private fulfillment is server-side only. Buying Book Two leaves Book One locked.
  await store.setJSON('private/grants/' + account.id, { purchases: ['book-2'] }, { onlyIfNew: true });
  assert.equal((await request('open', { bookId: 'book-1' })).status, 403);
  assert.equal((await (await request('redeem', { code: ' ' + code + ' ' })).json()).lifetime, true);
  const { study } = await (await request('open', { bookId: 'book-1' })).json();
  assert.equal(study.sample, false);
  assert.deepEqual(study.chapters[1].pages.at(-1), { alt: 'Test image 40' });
  const page = await request('page', { bookId: 'book-1', chapterId: 'body', page: 38, revision: study.revision });
  assert.equal(page.headers.get('content-type'), 'image/webp');
  assert.deepEqual(Buffer.from(await page.arrayBuffer()), pixel);
});
