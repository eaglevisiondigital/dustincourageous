import { churchTotal } from './church.mjs';
import bookPrices from '../../../shared/book-one-prices-cents.json' with { type: 'json' };
import clubMembershipTiers from '../../../shared/club-membership-tiers.json' with { type: 'json' };
import returnsPolicy from './returns-policy.cjs';
import { bookShippingMethods, checkBookShippingQuantity, countBookItems, giftBoxShippingMethods, quoteShipping, readShippingConfig } from './shipping.mjs';

const book = {
  group: 'Book One',
  name: 'The No-Fear Secret™',
  image: 'book1-front.jpeg',
  alt: 'The No-Fear Secret Book One cover',
  shippable: true,
};
const membership = {
  group: 'Adventure Club',
  name: 'Adventure Club',
  image: 'adventure-club-approved.png',
  alt: 'Dustin Courageous Adventure Club artwork',
};
const shirt = {
  group: 'T-shirts',
  name: 'No Fear Here! T-shirt',
  image: 'book1-shirt.jpeg',
  alt: 'No Fear Here! T-shirt design, front and back',
  shippable: true,
};

export const catalog = [
  { ...book, sku: 'BOOK1-PB', option: 'Paperback', cents: bookPrices['BOOK1-PB'] },
  { ...book, sku: 'BOOK1-HC', option: 'Hardcover', cents: bookPrices['BOOK1-HC'] },
  {
    sku: 'BOOK2-PB', group: 'Book Two', name: 'Little Kids Can Do BIG Things Miracle™',
    option: 'Paperback', cents: 1199, shippable: true, previewOnly: true,
    image: 'book2-front.jpeg', alt: 'Little Kids Can Do BIG Things Miracle Book Two cover',
  },
  {
    sku: 'GIFT-BOX', group: 'Gift Box', name: 'No-Fear Gift Box', cents: 6999,
    image: 'giftbox-approved-final.png', alt: 'Approved Dustin Courageous No-Fear Gift Box and contents',
    shippable: true,
    contents: [
      'Signed hardcover Book One, personally signed by Dave Fowler',
      'White No Fear Here! T-shirt',
      '3-inch DC Shield sticker',
      'Two DC wristbands',
      'Dustin’s No-Fear Challenge Card',
      'Official Dustin Courageous autograph',
      'Premium DC Gift Box with an inside message',
    ],
  },
  ...clubMembershipTiers.map(tier => ({ ...membership, ...tier })),
  { ...shirt, sku: 'SHIRT-KIDS', option: 'Kids', cents: 1999 },
  { ...shirt, sku: 'SHIRT-ADULT', option: 'Adult', cents: 2500 },
];

const productsBySku = new Map(catalog.map(product => [product.sku, product]));
const requestIdFormat = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const syntheticContact = { name: 'Preview Tester', email: 'store-preview@example.com' };
const syntheticAddress = { line1: '123 Example Street', city: 'Example City', region: 'TX', postalCode: '00000', country: 'US' };
export const merchant = { legalName: 'Dustin Courageous LLC', tradeName: 'Dustin Courageous' };

export function readPolicy(env) {
  return {
    shipping: readShippingConfig(env),
    returns: returnsPolicy,
  };
}

// The live adapter shares this parser. Only the gated preview handler can
// opt into test products, and the request body cannot set this option.
export function parseCart(payload, { preview = false } = {}) {
  if (!payload || typeof payload !== 'object' || typeof payload.requestId !== 'string' || !requestIdFormat.test(payload.requestId) ||
    Object.keys(payload).some(key => !['requestId', 'items', 'shippingMethod', 'giftBoxShippingMethod'].includes(key)) ||
    !Array.isArray(payload.items) || payload.items.length < 1 || payload.items.length > catalog.length) {
    throw new Error('Send a preview request ID and a nonempty cart.');
  }

  const seen = new Set();
  const items = payload.items.map(line => {
    const product = productsBySku.get(line?.sku);
    if (!product || (product.previewOnly && !preview) || seen.has(line.sku) ||
      Object.keys(line).some(key => !['sku', 'quantity'].includes(key) && !(line.sku === 'CLUB-MINISTRY' && key === 'coveredKids')) ||
      !Number.isInteger(line.quantity) || line.quantity < 1 || line.quantity > (product.interval ? 1 : 20)) {
      throw new Error('Choose a valid item and quantity for each cart line.');
    }
    seen.add(line.sku);
    const { sku, name, option, cents, interval, shippable } = product;
    const church = sku === 'CLUB-MINISTRY';
    const kids = Object.hasOwn(line, 'coveredKids') ? line.coveredKids : 0;
    const unitCents = church ? churchTotal(clubMembershipTiers, kids) : cents;
    return {
      sku, name, option: option ?? null, quantity: line.quantity, unitCents,
      ...(church ? { coveredKids: kids } : {}),
      interval: interval ?? null, shippable: Boolean(shippable),
    };
  }).sort((left, right) => left.sku.localeCompare(right.sku));

  if (items.filter(item => item.interval).length > 1) {
    throw new Error('Choose one Adventure Club tier per test order.');
  }
  const shippingMethod = payload.shippingMethod === undefined ? 'standard' : payload.shippingMethod;
  if (typeof shippingMethod !== 'string' || !Object.hasOwn(bookShippingMethods, shippingMethod)) {
    throw new Error('Choose a supported book shipping method.');
  }
  checkBookShippingQuantity(shippingMethod, countBookItems(items));
  const giftBoxShippingMethod = payload.giftBoxShippingMethod === undefined ? 'standard' : payload.giftBoxShippingMethod;
  if (typeof giftBoxShippingMethod !== 'string' || !Object.hasOwn(giftBoxShippingMethods, giftBoxShippingMethod)
      || (giftBoxShippingMethod !== 'standard' && !seen.has('GIFT-BOX'))) {
    throw new Error('Choose a supported Gift Box shipping method.');
  }
  return { requestId: payload.requestId.toLowerCase(), items, shippingMethod, giftBoxShippingMethod };
}

export function priceCart(cart, shippingConfig) {
  const shipping = quoteShipping(cart.items, shippingConfig, cart.shippingMethod, cart.giftBoxShippingMethod);
  const merchandiseCents = cart.items.filter(item => !item.interval)
    .reduce((total, item) => total + item.unitCents * item.quantity, 0);
  const monthlyCents = cart.items.filter(item => item.interval)
    .reduce((total, item) => total + item.unitCents, 0);
  const knownShippingCents = shipping.components.reduce((total, item) => total + (item.cents ?? 0), 0);
  if (!Number.isSafeInteger(merchandiseCents + monthlyCents + knownShippingCents)) {
    throw new Error('The cart total is too large. Check the church coverage and quantities.');
  }
  return { shipping, merchandiseCents, monthlyCents, knownShippingCents };
}

export function makeOrder(cart, policy) {
  const requiresShipping = cart.items.some(item => item.shippable);
  const { shipping, merchandiseCents, monthlyCents } = priceCart(cart, policy.shipping);
  return {
    id: `TEST-${cart.requestId}`,
    createdAt: new Date().toISOString(),
    synthetic: true,
    merchant,
    currency: 'USD',
    status: 'payment_gated',
    payment: { status: 'disabled', chargeCents: 0 },
    fulfillment: 'disabled',
    contact: syntheticContact,
    shipping: {
      ...shipping,
      selection: cart.shippingMethod,
      ...(cart.items.some(item => item.sku === 'GIFT-BOX') && { giftBoxSelection: cart.giftBoxShippingMethod }),
      address: requiresShipping ? syntheticAddress : null,
    },
    returnsPolicy: policy.returns,
    totals: { merchandiseCents, monthlyCents },
    items: cart.items,
  };
}
