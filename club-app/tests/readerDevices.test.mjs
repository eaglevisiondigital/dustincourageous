import test from "node:test";
import assert from "node:assert/strict";
import { getDigitalBook, manageReaderDevices } from "../src/lib/digitalBooks.ts";
import { readPage, pageHeaders } from "../../supabase/functions/reader-page/page.ts";

const childId = crypto.randomUUID();
const bookId = crypto.randomUUID();
const revision = "test-edition";
const path = [bookId, revision, "001.webp"].join("/");
const deviceKey = crypto.randomUUID();
const body = { deviceKey, childId, bookId, revision, page: 1 };
const book = { availability: "ready", reader_registered: true, revision, page_number: 1, pages: [{ path, alt: "Fixture" }] };
const required = { availability: "device_required" };
const device = { id: crypto.randomUUID(), slot: 1, registeredAt: new Date().toISOString(), current: true };

function browser(t) {
  const storage = () => {
    const map = new Map();
    return { getItem: k => map.get(k) ?? null, setItem: (k,v) => map.set(k,v) };
  };
  for (const name of ["localStorage","sessionStorage"]) {
    const original = Object.getOwnPropertyDescriptor(globalThis, name);
    Object.defineProperty(globalThis, name, { value: storage(), configurable: true });
    t.after(() => original ? Object.defineProperty(globalThis, name, original) : delete globalThis[name]);
  }
}
function rpc(...responses) {
  const calls = [];
  return { calls, rpc: async (name,args) => { calls.push({name,args}); return {data: responses.shift()}; } };
}
test("new browser cannot auto-enroll or remove devices without a Family Hub unlock", async t => {
  browser(t);
  const client = rpc(required);
  assert.deepEqual(await getDigitalBook(client,childId,bookId), required);
  await assert.rejects(manageReaderDevices(client, childId, "register"));
  await assert.rejects(manageReaderDevices(client, childId, "remove", device.id));
  assert.equal(client.calls.length, 1);
});
test("returning browser binds a new login without the PIN or a new registration, then rechecks ownership", async t => {
  browser(t);
  sessionStorage.setItem("dc_guardian_session_token", crypto.randomUUID());
  const client = rpc({devices:[device]}, required, {bound:true}, book);
  assert.deepEqual(await manageReaderDevices(client,childId,"register"), [device]);
  assert.equal((await getDigitalBook(client,childId,bookId)).availability, "ready");
  const [first,,bind] = client.calls;
  assert.equal(first.args.p_action,"register");
  assert.deepEqual(bind.args,{p_action:"bind", p_device_key:first.args.p_device_key,p_child_profile_id:childId});
  assert.equal(client.calls.at(-1).name,"get_digital_book");
  const removed = rpc(required,{bound:false});
  assert.deepEqual(await getDigitalBook(removed,childId,bookId), required);
  assert.equal(removed.calls.length, 2);
});
test("removal identifies the specific registration and the device list is validated", async t => {
  browser(t);
  sessionStorage.setItem("dc_guardian_session_token",crypto.randomUUID());
  const client = rpc({devices:[]});
  assert.deepEqual(await manageReaderDevices(client,childId,"remove",device.id), []);
  assert.equal(client.calls[0].args.p_remove_id,device.id);
  for (const devices of [[device,device],[{...device,slot:4}],[{...device,current:"true"}],null]) {
    await assert.rejects(manageReaderDevices(rpc({devices}),childId,"list"));
  }
});

test("one inline page uses only the server-approved path under the caller's scope", async () => {
  const calls=[];
  const image = new Blob(["fixture"],{type:"image/webp"});
  const page = await readPage({...body,path:"ignored"},{
    async manifest(...args){ calls.push(args); return book; },
    async image(path){ calls.push(path); return image; }
  });
  assert.equal(page,image);
  assert.deepEqual(calls, [[childId,bookId,deviceKey], path]);
  const headers = pageHeaders("https://dustincourageous.com");
  assert.equal(headers.get("Cache-Control"),"private, no-store");
  assert.equal(headers.get("Access-Control-Allow-Origin"),"https://dustincourageous.com");
  assert.equal(pageHeaders("https://deploy-preview-17--dustincourageous.netlify.app").has("Access-Control-Allow-Origin"), true);
  assert.equal(pageHeaders("https://example.test").has("Access-Control-Allow-Origin"), false);
});
test("no image request without a fresh registration, released edition, valid page and exact object path", async () => {
  for (const manifest of [null, required, {...book,reader_registered:false},{...book,availability:"locked"},
    {...book,revision:"other"}, {...book,pages:[{path:"outside"}]}, {...book,pages:[{path:path.replace("001","../001")}]}]) {
    assert.equal(await readPage(body,{async manifest(){return manifest;},async image(){assert.fail();}}),null);
  }
  for (const change of [{deviceKey:null},{bookId:""}, {childId:1}, {page:0}, {page:301}, {page:2}, {page:1.5}, {revision:".."}]) {
    assert.equal(await readPage({...body,...change},{async manifest(){return book;},async image(){assert.fail();}}),null);
  }
  for (const blob of [null, new Blob([], {type:"image/webp"}), new Blob(["bad"],{type:"text/html"})]) {
    assert.equal(await readPage(body,{async manifest(){return book;},async image(){return blob;}}),null);
  }
});
