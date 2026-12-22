'use strict';
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {renderMemberships} = require('./club-prices.cjs');
const here = path.resolve(__dirname,'..');
const preview = process.argv.includes('--preview');
const out = path.join(here,preview ? 'store-preview-dist' : 'dist');
const copy = (source, dest = source) => fs.cpSync(path.join(here,source),path.join(out,dest),{ recursive:true });
fs.mkdirSync(out,{recursive:true});
if (!preview) {
  // Only public files go into the artifact. Keep source, test orders, and audit records private.
  for (const file of fs.readdirSync(here,{withFileTypes:true})) {
    if (file.isFile() && (/\.(html|pdf|jpeg|jpg|png|ico|webmanifest)$/.test(file.name)
        || ['_headers','_redirects'].includes(file.name))) copy(file.name);
  }
  for (const dir of ['assets','book-1-coloring-sheets','resources','dustin-courageous-netlify']) copy(dir);
}
for (const entry of fs.readdirSync(path.join(here,'club-app/dist'))) {
  const src = 'club-app/dist/' + entry;
  if (entry === 'index.html') copy(src,'club/index.html');
  else if (['assets','activities','printables'].includes(entry)) copy(src,entry);
}
for (const asset of ['sheets','engine.mjs','boundaries.mjs']) {
  copy('scripts/reader-coloring/'+asset,'activities/book1/reader/'+asset);
}
const read = file => fs.readFileSync(path.join(out,file),'utf8');
const page = read('adventure-club.html');
assert.ok(page.includes(renderMemberships()));
assert.equal((page.match(/<dl class="club-prices">/g) || []).length,1);
assert.doesNotMatch(page,/\$9\.99\b|\$49(?!\.99)|\$29(?!\.99)/);
assert.ok(read('index.html').includes('adventure-club'));
assert.ok(read('books.html').includes('3 devices per account'));
assert.ok(read('_redirects').includes('/join /club/index.html 200'));
assert.ok(read('club/index.html').includes('/assets/'));
assert.ok(read('activities/book1/reader/engine.mjs').includes('openSheet'));
assert.ok(!fs.existsSync(path.join(out,'supabase')));
fs.writeFileSync(path.join(out,'club/revision.json'),JSON.stringify({commit:process.env.COMMIT_REF ?? 'local'}));
