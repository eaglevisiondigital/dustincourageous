import { randomBytes } from 'node:crypto';
import { accounts, AccountError } from './accounts.mjs';
import { access, catalog, tiers, publicStudy, lookup, sample, sha, fetchPage } from './catalog.mjs';

const headers = {
  'Cache-Control': 'private, no-store, max-age=0',
  'Netlify-CDN-Cache-Control': 'no-store',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'X-Content-Type-Options': 'nosniff',
  'X-Robots-Tag': 'noindex, nofollow, noarchive'
};
const json = (value, status=200) => Response.json(value, { status, headers });
const error = (status,code,message) => json({code,error:message},status);
const invalid = () => error(400,'invalid_request','Check the request and try again.');
const unavailable = () => error(404,'unavailable','This edition is not available yet.');
const get = (store,key) => store.get(key,{type:'json'});

// Previews have their own deployment-specific state. No production adapter.
// 'sampleMode' allows test grants only for public sample material and only
// without any real code hashes, private editions or fulfillment records.
export async function handleReader(request, {deployContext, openStore}) {
  if (!['deploy-preview','dev'].includes(deployContext)) return unavailable();
  if (request.method !== 'POST') return error(405,'method','Use the reader inside your account.');
  if (request.headers.get('origin') !== new URL(request.url).origin ||
      !/^application\/json(?:;|$)/i.test(request.headers.get('content-type') || '')) {
    return error(403,'origin','Open your account and try again.');
  }
  if (+request.headers.get('content-length') > 4096) return invalid();
  let body;
  try {
    const raw = await request.text();
    if (raw.length > 4096) return invalid();
    body = JSON.parse(raw);
    if (!body || typeof body.action !== 'string') return invalid();
  } catch { return invalid(); }

  let auth;
  try {
    const store = openStore();
    const privateSet = await get(store,'private/active');
    const sampleMode = privateSet === null;
    const hashes = new Set(privateSet?.codes || []);
    // Test codes are generated independently for every redemption exercise.
    if (sampleMode && typeof body.code === 'string' && ['redeem','signup'].includes(body.action)) {
      const digest = sha(body.code.trim().toUpperCase());
      if (await get(store,'test/issued/'+digest)) hashes.add(digest);
    }
    auth = accounts({store,request,codeHashes:hashes,namespace:sampleMode?'sample':'private'});
    const reply = await route(body, auth, store, privateSet, sampleMode);
    for (const cookie of auth.cookies) reply.headers.append('Set-Cookie', cookie);
    return reply;
  } catch (e) {
    if (!(e instanceof AccountError)) {
      console.error('Reader service failed', e.name, e.code || 'unknown');
      return error(503,'unavailable','The Club could not connect. Try again shortly.');
    }
    const reply = error(e.status,e.code,e.message);
    for (const cookie of auth?.cookies || []) reply.headers.append('Set-Cookie',cookie);
    return reply;
  }
}

async function route(body, auth, store, privateSet, sampleMode) {
  const {action, bookId, chapterId, page, revision} = body;
  if (action === 'logout') { await auth.logout(); return json({signedOut:true}); }
  let account;
  switch (action) {
    case 'signup': account = await auth.signup(body); break;
    case 'login': account = await auth.login(body); break;
    case 'remove': account = await auth.remove(body); break;
    case 'redeem': account = await auth.redeem(body); break;
    default: account = await auth.current();
  }
  if (!account) return json({signedOut:true});
  const grantsKey = (sampleMode ? 'test/' : 'private/') + 'grants/' + account.id;
  if (action === 'issue' || action === 'purchase') {
    if (!sampleMode) return unavailable();
    if (action === 'issue') {
      const code = 'TEST-KK-' + randomBytes(8).toString('hex').toUpperCase();
      await store.setJSON('test/issued/'+sha(code),true,{onlyIfNew:true});
      return json({code});
    }
    // A deliberately fixed sample purchase. There is no choice of SKU, price,
    // identity, tier or book from the browser. No money or live book involved.
    await store.setJSON(grantsKey,{purchases:['book-1']},{onlyIfNew:true});
  }
  const grants = await get(store,grantsKey) || {};
  const {club, books} = access(account,grants);
  const editions = sampleMode ? {'book-1': sample} : privateSet.editions;
  const key = book => ['place',account.id,book.id,editions[book.id].revision].join('/');
  const progress = async book => {
    const saved = await get(store,key(book));
    return saved && lookup(editions[book.id],saved) ? saved : null;
  };
  if (['signup','login','me','remove','redeem','purchase'].includes(action)) {
    for (const book of books) {
      book.available = Boolean(editions[book.id]);
      if (book.available && book.entitled) book.progress = await progress(book);
    }
    return json({...account,club,books,tiers,sampleMode,freeTierLive:catalog.freeTierLive});
  }
  if (!['open','page','progress'].includes(action)) return invalid();
  const book = books.find(b => b.id === bookId);
  if (!book) return unavailable();
  // Ownership is checked before looking up content, including unreleased titles.
  if (!book.entitled) return error(403,'book_locked','This book is not included in your account.');
  const edition = editions[book.id];
  if (!edition) return unavailable();
  if (action === 'open') return json({study:publicStudy(book,edition),progress:await progress(book)});
  if (edition.revision !== revision) return error(409,'edition_changed','Please reopen this book.');
  const image = lookup(edition,{chapterId,page});
  if (!image) return invalid();
  if (action === 'progress') {
    await store.setJSON(key(book),{chapterId,page});
    return json({saved:true});
  }
  return new Response(await fetchPage(store,book.id,edition,image), {
    headers: {...headers,'Content-Type':'image/webp','Content-Disposition':'inline'}
  });
}
