import { test } from "node:test";
import assert from "node:assert/strict";
import { validPrayer } from "../src/lib/prayer.ts";

test("launch prayers have the exact salutation, a body and simple punctuation", () => {
  assert.equal(validPrayer("Dear God,\nThank You for giving me courage."),true);
  for (const prompt of ["Dear God, ", " Dear God, help me.", "Dear god, help me.", "Dear  God, thank You.",
    "Dear God! Help me.", "Dear God, thank You\u2014amen."]) assert.equal(validPrayer(prompt),false);
});
