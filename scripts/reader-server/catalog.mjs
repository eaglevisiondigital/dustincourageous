import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import catalog from '../../shared/reader-catalog.json' with { type: 'json' };
import tiers from '../../shared/club-membership-tiers.json' with { type: 'json' };
export { catalog, tiers };
export const sha = value => createHash('sha256').update(value).digest('hex');

// A title's release state never grants access. Only trusted fulfillment records
// belong here. Physical SKUs, the client and the store simulator are not issuers.
export function digitalPurchases(grants, config = catalog) {
  const ids = Array.isArray(grants?.purchases) ? grants.purchases : [];
  return new Set(ids.filter(id => config.titles.some(book => book.id === id)));
}

export function access(account, grants = {}, now = Date.now(), config = catalog) {
  const purchases = digitalPurchases(grants, config);
  const plan = grants.membership;
  const tier = plan?.active === true && Number.isFinite(plan.until) && plan.until > now
    ? tiers.find(t => t.sku === plan.sku) : null;
  const annual = Boolean(tier && plan.commitment === 'year');
  const lifetime = account.lifetime === true;
  const free = purchases.size && config.freeTierLive;
  const club = lifetime ? 'Lifetime' : tier ? (annual ? 'Year commitment' : tier.option)
    : free ? 'Free' : purchases.size ? 'Free at launch' : 'No membership';
  return {
    club,
    books: config.titles.map(book => ({
      id: book.id, title: book.title, cover: book.cover,
      owned: purchases.has(book.id),
      entitled: purchases.has(book.id) || lifetime || annual || Boolean(tier && book.tiers.includes(tier.sku))
    }))
  };
}

// These files are the existing public flip-through. They are intentionally
// distinct from the final 40-image edition. Never synthesize missing pages.
export const sample = {
  revision: 'book-1-marketing-samples-v1',
  sample: true,
  chapters: [
    ['cover','Front cover', [['cover','Dustin at the climbing wall on the cover of The No-Fear Secret.']]],
    ['field-trip','Field trip day',[
      ['bike-page1','Dustin riding his bike down a forest trail.'],
      ['field-trip','Dustin getting ready for the field trip.'],
      ['bus-pages1-2','Dustin and his classmates on the bus.']
    ]],
    ['wall','The climbing wall',[
      ['line-pages7-8','Dustin waits in line at the climbing wall.'],
      ['wall-pages17-18','Dustin faces the wall.'],
      ['victory-pages21-22','Dustin laughs as water splashes by the wall.']
    ]],
    ['ending','No fear here!', [['final-pages31-32','Dustin stands tall against the sunrise.']]]
  ].map(([id,title,pages])=>({id,title,pages:pages.map(([file,alt])=>({file,alt}))}))
};
export function publicStudy(book, edition) {
  return {
    title:book.title, revision:edition.revision, sample:edition.sample === true,
    chapters:edition.chapters.map(({id,title,pages})=>({
      id,title,pages:pages.map(({alt})=>({alt}))
    }))
  };
}
export function lookup(edition, {chapterId,page}) {
  const pages = edition.chapters.find(ch => ch.id === chapterId)?.pages;
  return Number.isSafeInteger(page) && page >= 0 ? pages?.[page] : undefined;
}
export async function fetchPage(store, bookId, edition, page) {
  if (edition === sample && bookId === 'book-1') {
    return readFile('assets/images/book1-preview-' + page.file + '.webp');
  }
  const key = 'editions/' + bookId + '/' + edition.revision + '/' + page.sha256;
  const bytes = await store.get(key,{type:'arrayBuffer'});
  if (!bytes || sha(Buffer.from(bytes)) !== page.sha256) throw Error('Page unavailable');
  return bytes;
}
