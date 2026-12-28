import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { churchQuote, lastPlan, planChoice, rememberPlan } from "../src/lib/planChoice.ts";
import { planSelection } from "../../scripts/store-functions/store-preview/plan-selection.mjs";
import plans from "../../shared/club-membership-tiers.json" with {type:"json"};

test("four December selections reach the store without carrying any account or price data", () => {
  const products = new Map(plans.map(t => [t.sku, t]));
  assert.deepEqual(plans.map(t => [t.sku,t.cents,t.kids]), [
    ["CLUB-CHILD",995,1],["CLUB-FAMILY",1999,3],["CLUB-FAMILY-7",2999,7],["CLUB-MINISTRY",4999,0]
  ]);
  for (const [sku, product] of products) {
    const selection = planChoice(sku,"8");
    const url = new URL(selection.href,"https://example.test");
    assert.equal(url.pathname,"/store-preview/");
    const church = sku === "CLUB-MINISTRY";
    assert.deepEqual([...url.searchParams.keys()],church ? ["plan","coveredKids"] : ["plan"]);
    assert.deepEqual(planSelection(url.searchParams,products), {product, coveredKids:church ? 8 : 0});
    assert.equal(selection.cents,church ? 10997 : product.cents);
  }
  assert.equal(planChoice("BOOK1-PB","0"),null);
});

test("church calculator rejects invalid input and uses the server bands", () => {
  assert.deepEqual(["0","3","4","7","8","14","15"].map(churchQuote),[4999,6998,7998,7998,10997,10997,13996]);
  for (const n of [""," ", "-1", "2.5","1e3","2147483648"]) assert.equal(planChoice("CLUB-MINISTRY",n),null);
});

test("signup and settings share a tab-local suggestion, recomputed from the catalog", t => {
  let entry;
  const original = Object.getOwnPropertyDescriptor(globalThis,"sessionStorage");
  Object.defineProperty(globalThis,"sessionStorage",{configurable:true,value:{
    setItem(_k,v){entry=v},getItem(){return entry},removeItem(){entry=null}
  }});
  t.after(()=>{if(original)Object.defineProperty(globalThis,"sessionStorage",original);else delete globalThis.sessionStorage});
  assert.equal(lastPlan(),null);
  const selection = planChoice("CLUB-MINISTRY","08");
  assert.ok(rememberPlan(selection));
  assert.equal(entry,'["CLUB-MINISTRY","8"]');
  assert.deepEqual(lastPlan(),selection);
  rememberPlan(null);
  assert.equal(lastPlan(),null);
  for(const invalid of ['[1,3]','["other","0"]','["CLUB-CHILD","1",0]','{']) {
    entry=invalid;
    assert.equal(lastPlan(),null);
  }
});

test("checkout returns and referrals land on published React routes",()=>{
  const read = path=>readFileSync(new URL(path,import.meta.url),"utf8");
  const checkout=read("../../supabase/functions/commerce-checkout/index.ts");
  for(const outcome of ["success","canceled"]) assert.ok(checkout.includes("/club/?checkout="+outcome));
  assert.ok(read("../src/components/ReferralSupportCard.tsx").includes("/join?ref="));
  assert.match(read("../../_redirects"),/^\/join \/club\/index.html 200$/m);
});
