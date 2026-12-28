import test from "node:test";
import assert from "node:assert/strict";
import {churchCoverage,churchLink} from "../src/lib/church.ts";

const tag="test-church";
const code="F".repeat(32);
const paidUntil="2026-12-31T00:00:00Z";
const selfPay={tag,seats:0,paidUntil:null};
const covered={tag,seats:3,paidUntil};
const seats={tag,capacity:3,paidUntil,reference:"ref",code,reservations:[{id:"ref",seats:3,claimed:false}]};
function rpc(data,error=null) {
  const calls=[];
  return {calls,async rpc(name,args){calls.push({name,args});return {data,error};}};
}

test("guardian tag read, link and unlink are distinct operations",async()=>{
  const client=rpc(selfPay);
  await churchLink(client,"family");
  await churchLink(client,"family",{tag:" test-church "});
  assert.deepEqual(client.calls,[
    {name:"club_church",args:{p_household_id:"family",p_tag:null,p_code:null}},
    {name:"club_church",args:{p_household_id:"family",p_tag:tag,p_code:null}}
  ]);
  const unlink=rpc({...selfPay,tag:null});
  await churchLink(unlink,"family","unlink");
  assert.equal(unlink.calls[0].args.p_tag,"");
});
test("blank or malformed input never drops a connection",async()=>{
  const client=rpc(null);
  for(const change of [{tag:"   "},{tag,code:"wrong"}]) await assert.rejects(churchLink(client,"family",change));
  assert.equal(client.calls.length,0);
});
test("coverage requires confirmed church, seats and date, with no trusted child count from a parent",async()=>{
  const client=rpc(covered);
  assert.deepEqual(await churchLink(client,"family",{tag,code:code.toLowerCase()}),covered);
  assert.deepEqual(client.calls[0].args,{p_household_id:"family",p_tag:tag,p_code:code});
  for(const response of [null,selfPay,{...covered,tag:"unrelated"},{...covered,paidUntil:""},{...covered,seats:-1}]) {
    await assert.rejects(churchLink(rpc(response),"family",{tag,code}));
  }
});
test("a missing RPC never implies a connected household or paid access",async()=>{
  const client=rpc(null,{code:"PGRST202"});
  await assert.rejects(churchLink(client,"family"),/not open/);
  await assert.rejects(churchCoverage(client,"church"),/not open/);
});
test("manager reserves seats without sending family data or trusted payment fields",async()=>{
  const client=rpc(seats);
  assert.deepEqual(await churchCoverage(client,"church",{kids:3}),seats);
  assert.deepEqual(client.calls,[{name:"club_church_seats",args:{p_church_id:"church",p_kids:3,p_release:null}}]);
  for(const kids of [0,-1,1.1,NaN,Number.MAX_SAFE_INTEGER+1]) await assert.rejects(churchCoverage(client,"church",{kids}));
  assert.equal(client.calls.length,1);
});
test("unsupported reservation responses fail closed and never auto-retry",async()=>{
  for(const response of [null,{...seats,reference:"another"},{...seats,code:null},{...seats,reservations:[]}]) {
    const client=rpc(response);
    await assert.rejects(churchCoverage(client,"church",{kids:3}));
    assert.equal(client.calls.length,1);
  }
});
test("release must remove the reservation and never return a code",async()=>{
  const summary={...seats,code:null,reference:null};
  const client=rpc({...summary,reservations:[]});
  await churchCoverage(client,"church",{release:"ref"});
  assert.deepEqual(client.calls[0].args,{p_church_id:"church",p_kids:null,p_release:"ref"});
  await assert.rejects(churchCoverage(rpc(summary),"church",{release:"ref"}));
  await assert.rejects(churchCoverage(rpc(seats),"church"));
});
