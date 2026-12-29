import plans from "../../../shared/club-membership-tiers.json" with { type: "json" };
import { churchTotal } from "../../../scripts/store-functions/store-preview/church.mjs";

// A tab-local suggestion only. Never persist prices, account data or an approval.
const storageKey = "dc:test:plan";
export const churchSku = "CLUB-MINISTRY";

export function churchQuote(count: string) {
  if (!/^\d+$/.test(count) || Number(count) > 2147483647) return null;
  try { return churchTotal(plans, Number(count)); }
  catch { return null; }
}

export function planChoice(sku: string, count: string) {
  const tier = plans.find(t => t.sku === sku);
  if (!tier) return null;
  const params = new URLSearchParams({plan: tier.sku});
  const cents = sku === churchSku ? churchQuote(count) : tier.cents;
  if (cents === null) return null;
  if (sku === churchSku) params.set("coveredKids", String(Number(count)));
  return {sku, count: sku === churchSku ? String(Number(count)) : "0",
    cents, label: tier.option, href: "/store-preview/?" + params.toString()};
}

export function rememberPlan(choice: ReturnType<typeof planChoice>) {
  try {
    if (choice) sessionStorage.setItem(storageKey, JSON.stringify([choice.sku, choice.count]));
    else sessionStorage.removeItem(storageKey);
    return true;
  } catch { return false; }
}

export function lastPlan() {
  try {
    const saved: unknown = JSON.parse(sessionStorage.getItem(storageKey) ?? "null");
    if (Array.isArray(saved) && saved.length === 2 && saved.every(v => typeof v === "string"))
      return planChoice(saved[0], saved[1]);
  } catch { /* Private browsing may disable storage. The user can choose again. */ }
  return null;
}
