// Offline provisioning for an isolated preview. Never mount this as a route.
import { constants } from 'node:fs';
import { open } from 'node:fs/promises';
import { join } from 'node:path';
import { catalog, fetchPage, sample, sha } from './catalog.mjs';

// docs/book1/DIGITAL_EDITION_V04_SOURCE_PREPARATION.md on build/adventure-club-app.
const BOOK_ONE_MASTER = 'e42b17fc11cd69b21fb1f99426862d842cc39632551c4cd7bdf3059244f15afb';
const digest = value => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value);
const slug = value => typeof value === 'string' && /^[a-zA-Z0-9][a-zA-Z0-9_-]{0,95}$/.test(value);
const text = value => typeof value === 'string' && value.trim() && value.length <= 8192;
const nonEmpty = value => Array.isArray(value) && value.length > 0;
const onlyNew = { onlyIfNew: true };
const mib = 1024 * 1024;

async function checkedFile(directory, name, checksum, limit) {
  const handle = await open(join(directory, name), constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
  try {
    const stat = await handle.stat();
    if (!stat.isFile() || stat.size === 0 || stat.size > limit) throw Error('Invalid input file size');
    const bytes = await handle.readFile();
    if (bytes.length !== stat.size || sha(bytes) !== checksum) throw Error('Checksum mismatch on ' + name);
    return bytes;
  } finally {
    await handle.close();
  }
}

// Check the RIFF envelope and a still-image bitstream. The approved digest,
// rather than parsing or rewriting pixels, authenticates the original artwork.
function isWebP(bytes) {
  if (bytes.length < 26 || bytes.toString('latin1', 0, 4) !== 'RIFF' ||
      bytes.readUInt32LE(4) !== bytes.length - 8 || bytes.toString('latin1', 8, 12) !== 'WEBP') return false;
  let still = false;
  for (let offset = 12; offset < bytes.length;) {
    if (offset + 8 > bytes.length) return false;
    const kind = bytes.toString('latin1', offset, offset + 4);
    const length = bytes.readUInt32LE(offset + 4);
    offset += 8;
    if (offset + length + (length % 2) > bytes.length || kind === 'ANIM' || kind === 'ANMF') return false;
    if (kind === 'VP8L' || kind === 'VP8 ') {
      if (still) return false;
      still = kind === 'VP8L' ? length > 5 && bytes[offset] === 0x2f
        : length > 10 && bytes.readUIntBE(offset + 3, 3) === 0x9d012a;
      if (!still) return false;
    }
    offset += length + (length % 2);
  }
  return still;
}

async function readEdition({ directory, manifestSha256 }) {
  if (!digest(manifestSha256)) throw Error('Expected the reviewed manifest checksum');
  const raw = await checkedFile(directory, 'manifest.json', manifestSha256, 4 * mib);
  let input;
  try { input = JSON.parse(raw.toString('utf8')); }
  catch { throw Error('Invalid manifest JSON'); }
  const { bookId, revision, approved, chapters, sourceSha256 } = input ?? {};
  if (approved !== true || !catalog.titles.some(book => book.id === bookId) || !slug(revision) ||
      revision === sample.revision || !digest(sourceSha256) || !nonEmpty(chapters)) {
    throw Error('Expected an approved catalog edition');
  }
  if (bookId === 'book-1' && sourceSha256 !== BOOK_ONE_MASTER) throw Error('Expected Book One v04 master');

  const ids = new Set();
  const files = [];
  const clean = chapters.map(({ id, title, pages }) => {
    if (!slug(id) || ids.has(id) || !text(title) || !nonEmpty(pages)) throw Error('Invalid or duplicate chapter');
    ids.add(id);
    return { id, title, pages: pages.map(({ file, sourcePage, sha256, alt }) => {
      const index = files.length;
      if (file !== String(index + 1).padStart(4, '0') + '.webp' ||
          sourcePage !== (index === 0 ? null : index) || !digest(sha256) || !text(alt)) {
        throw Error('Invalid page order, source mapping, digest or alt text');
      }
      files.push({ file, sha256 });
      return { alt, sha256 };
    }) };
  });
  if (files.length < 2 || files.length > 300 || (bookId === 'book-1' && files.length !== 40)) {
    throw Error('Wrong number of pages');
  }
  return { bookId, directory, files, edition: { revision, chapters: clean, sourceSha256, manifestSha256 } };
}

function batchOne(hashes) {
  if (hashes === undefined) return [];
  if (!Array.isArray(hashes) || hashes.length !== 1000 || new Set(hashes).size !== 1000 ||
      !Array.from(hashes).every(digest)) throw Error('Expected 1,000 unique SHA-256 digests');
  return [...hashes];
}

async function stagePages(store, { bookId, directory, files, edition }) {
  const written = new Set();
  let total = 0;
  for (const page of files) {
    const bytes = await checkedFile(directory, page.file, page.sha256, 20 * mib);
    total += bytes.length;
    if (total > 512 * mib || !isWebP(bytes)) throw Error('Invalid or oversized WebP edition');
    if (written.has(page.sha256)) continue;
    const key = ['editions', bookId, edition.revision, page.sha256].join('/');
    const data = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length);
    await store.set(key, data, onlyNew);
    // Also checks existing identical content on retry after a partial import.
    await fetchPage(store, bookId, edition, page);
    written.add(page.sha256);
  }
}

// The caller supplies a fresh, inaccessible-to-browsers preview store with
// strong reads and conditional creates. Only this last write enables access.
export async function importReader({ store, editions, codeHashes }) {
  const codes = batchOne(codeHashes);
  if (!nonEmpty(editions) || editions.length > catalog.titles.length) throw Error('Expected edition directories');
  if (await store.get('private/active', { type: 'json', consistency: 'strong' }) !== null) {
    throw Error('Use a fresh private preview store');
  }
  const prepared = await Promise.all(editions.map(readEdition));
  const byBook = Object.fromEntries(prepared.map(({ bookId, edition }) => [bookId, edition]));
  if (!byBook['book-1'] || Object.keys(byBook).length !== prepared.length) {
    throw Error('Include Book One and supply each title only once');
  }
  for (const entry of prepared) await stagePages(store, entry);
  const result = await store.setJSON('private/active', { editions: byBook, codes }, onlyNew);
  if (!result.modified) throw Error('A different import already activated this preview');
  return { books: Object.keys(byBook), codeCount: codes.length };
}
