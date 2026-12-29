// Both price bands refer to the same catalog used by families.
export function churchTotal(tiers, kids) {
  const first = tiers.find(t => t.churchBand === 'first');
  const repeat = tiers.find(t => t.churchBand === 'repeat');
  const church = tiers.find(t => t.sku === 'CLUB-MINISTRY');
  if (!Number.isSafeInteger(kids) || kids < 0 || kids > 2147483647 ||
      ![first, repeat, church].every(t => Number.isSafeInteger(t?.cents) && t.cents > 0) ||
      !Number.isSafeInteger(first.kids) || !Number.isSafeInteger(repeat.kids) ||
      first.kids < 1 || first.kids >= repeat.kids) throw new Error('Check the church plan and number of kids.');
  const fee = kids === 0 ? 0 : kids <= first.kids ? first.cents : Math.ceil(kids / repeat.kids) * repeat.cents;
  const total = church.cents + fee;
  if (!Number.isSafeInteger(total)) throw new Error('Check the number of kids.');
  return total;
}
