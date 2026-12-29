import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tiers } from "./catalog.mjs";
import { catalog } from "../store-functions/store-preview/store.mjs";
const { renderMemberships } = createRequire(import.meta.url)("../club-prices.cjs");

test("the public page, reader and checkout share the December monthly terms", () => {
  const rows = catalog.filter(row => row.interval === "month");
  assert.deepEqual(rows.map(row => row.cents), [995,1999,2999,4999]);
  assert.equal(tiers.length,rows.length);
  for (const [index,tier] of tiers.entries()) {
    for (const key of ["sku","cents","option","terms","kids","interval"]) assert.equal(rows[index][key],tier[key]);
  }
  const html=readFileSync("adventure-club.html","utf8");
  assert.ok(html.includes(renderMemberships()));
  assert.equal(html.split('<dl class="club-prices">').length,2);
});

test("web copy contains no em dashes or retired monthly prices", () => {
  for (const dir of [".","dustin-courageous-netlify","scripts/store-preview","scripts/reader-preview"]) {
    for (const name of readdirSync(dir).filter(file => file.endsWith(".html"))) {
      const path = dir + "/" + name;
      assert.doesNotMatch(readFileSync(path,"utf8"),/\u2014|&(?:mdash|#8212|#x2014);|\$(?:9\.99\b|(?:29|49)\b(?!\.99\b))/i,path);
    }
  }
});
