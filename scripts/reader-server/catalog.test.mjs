import { test } from 'node:test';
import assert from 'node:assert/strict';
import { access, catalog, sample, tiers, publicStudy } from './catalog.mjs';
import { handleReader } from './handler.mjs';

const account = {lifetime:false};
const active = {sku:tiers[0].sku,active:true,until:1001};
const allowed = result => result.books.filter(b=>b.entitled).map(b=>b.id);
const all = catalog.titles.map(b=>b.id);

test('ownership unlocks only the matching digital titles, and includes the free tier',()=>{
  const one = {purchases:['book-1','BOOK1-HC','BOOK1-PB','not-a-title']};
  assert.deepEqual(allowed(access(account,one)),['book-1']);
  assert.deepEqual(allowed(access(account,{purchases:['book-2']})),['book-2']);
  assert.deepEqual(allowed(access(account,{purchases:all})),all);
  assert.deepEqual(allowed(access(account,{purchases:['BOOK1-HC']})),[]);
  assert.equal(access(account,one).club,'Free');
  assert.equal(access(account,one,1000,{...catalog,freeTierLive:false}).club,'Free at launch');
  const live = access(account,one,1000,{...catalog,freeTierLive:true});
  assert.equal(live.club,'Free');
  assert.deepEqual(allowed(live),['book-1']);
});

test('monthly checks each configured tier, a valid year commitment includes even out-of-tier books',()=>{
  for(const {sku, option, cents, interval} of tiers) {
    assert.ok(cents>0 && interval==='month');
    const membership={...active,sku};
    const result=access(account,{membership},1000);
    assert.equal(result.club,option);
    assert.deepEqual(allowed(result),all);
    const restricted={...catalog,titles:catalog.titles.map((b,i)=>i ? {...b,tiers:[]} : b)};
    assert.deepEqual(allowed(access(account,{membership},1000,restricted)),['book-1']);
    assert.deepEqual(allowed(access(account,{membership:{...membership,commitment:'year'}},1000,restricted)),all);
  }
  for(const change of [{sku:'removed'},{active:false},{until:1000},{until:NaN}]) {
    assert.deepEqual(allowed(access(account,{membership:{...active,commitment:'year',...change},purchases:['book-2']},1000)),['book-2']);
  }
  assert.deepEqual(allowed(access({lifetime:true},{},Number.MAX_SAFE_INTEGER)),all);
});

test('public reader model excludes filenames, digests and page data',()=>{
  const study = publicStudy(catalog.titles[0],sample);
  assert.equal(study.chapters.flatMap(c=>c.pages).length,8);
  for(const page of study.chapters.flatMap(c=>c.pages)) assert.deepEqual(Object.keys(page),['alt']);
});

test('the preview endpoint is closed in other contexts and rejects cross-origin requests', async()=>{
  const request=new Request('https://preview.example.test/api/reader',{method:'POST',body:'{}'});
  for(const deployContext of ['production','branch-deploy',undefined]) {
    const res=await handleReader(request,{deployContext,openStore:()=>assert.fail()});
    assert.equal(res.status,404);
    assert.match(res.headers.get('cache-control'),/no-store/);
  }
  assert.equal((await handleReader(request,{deployContext:'deploy-preview'})).status,403);
});
