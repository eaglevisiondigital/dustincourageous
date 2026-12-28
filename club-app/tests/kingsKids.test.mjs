import { test } from "node:test";
import assert from "node:assert/strict";
import { checkKingsKids } from "../src/lib/kingsKids.ts";

function fixture(t, unlocked = true) {
  const original = Object.getOwnPropertyDescriptor(globalThis,"sessionStorage");
  const unlock = unlocked ? crypto.randomUUID() : null;
  Object.defineProperty(globalThis,"sessionStorage",{configurable:true,value:{getItem:()=>unlock}});
  t.after(()=> original ? Object.defineProperty(globalThis,"sessionStorage",original) : delete globalThis.sessionStorage);
  const calls = [];
  return { calls, unlock, async rpc(name,args) { calls.push({name,args});return {data:args.p_code ? "lifetime" : "eligible"}; } };
}
test("King's Kids checks current household eligibility before sending a code", async t => {
  const client = fixture(t);
  assert.equal(await checkKingsKids(client,"family"), "eligible");
  assert.equal(await checkKingsKids(client,"family","  synthetic  "), "lifetime");
  assert.deepEqual(client.calls[0],{name:"kings_kids",args:{p_household_id:"family",p_guardian_session_token:client.unlock}});
  assert.equal(client.calls[1].args.p_code,"SYNTHETIC");
});
test("King's Kids rejects a locked parent session and empty or oversized input", async t => {
  const client=fixture(t,false);
  await assert.rejects(checkKingsKids(client,"family","synthetic"));
  assert.equal(client.calls.length,0);
});
test("King's Kids does not display unconfirmed grants or echo a provider error", async t => {
  const client=fixture(t);
  for (const code of [" ", "a".repeat(257)]) assert.equal(await checkKingsKids(client,"family",code),"invalid");
  assert.equal(client.calls.length,0);
  for (const response of [{data:"yes"},{data:"lifetime",error:"hidden"}])
    await assert.rejects(checkKingsKids({rpc:async()=>response},"family"),/Could not confirm access/);
});
