import { churchTotal } from './church.mjs';

// A link may suggest one catalog plan. It cannot provide prices, identity,
// order references, payment instructions or a membership grant.
export function planSelection(params, products) {
  const [sku, ...duplicates] = params.getAll('plan');
  const product = products.get(sku);
  if (duplicates.length || product?.interval !== 'month') return null;
  const [count, ...extra] = params.getAll('coveredKids');
  if (extra.length || (count !== undefined && (sku !== 'CLUB-MINISTRY' || !/^\d+$/.test(count)))) return null;
  const coveredKids = Number(count ?? 0);
  if (sku === 'CLUB-MINISTRY') {
    try {
      churchTotal([...products.values()], coveredKids);
    } catch {
      return null;
    }
  }
  return { product, coveredKids };
}
