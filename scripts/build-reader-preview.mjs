import {cpSync, mkdirSync, writeFileSync, rmSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {catalog} from './reader-server/catalog.mjs';

if (!['dev','deploy-preview'].includes(process.env.CONTEXT)) throw Error('Only run in a reader preview');
const out = 'store-preview-dist';
rmSync(out,{recursive:true,force:true});
mkdirSync(out);
cpSync('scripts/reader-preview',out,{recursive:true});
cpSync('scripts/reader-coloring/sheets',out+'/coloring/sheets',{recursive:true});
for (const file of ['engine.mjs', 'boundaries.mjs']) {
  cpSync('scripts/reader-coloring/' + file, out + '/coloring/' + file);
}
for (const asset of ['dc-shield-transparent.png', ...catalog.titles.map(t=>t.cover)]) {
  cpSync('assets/images/'+asset,out+'/'+asset);
}
const commit = process.env.COMMIT_REF || execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim();
writeFileSync(out+'/revision.json', JSON.stringify({commit}));
writeFileSync(out+'/robots.txt','User-agent: *\nDisallow: /\n');
writeFileSync(out+'/_headers',`/*
  Cache-Control: private, no-store
  X-Robots-Tag: noindex, nofollow, noarchive
  Content-Security-Policy: default-src 'self'; base-uri 'none'; object-src 'none'; img-src 'self' blob:; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; form-action 'self'
  Referrer-Policy: no-referrer
  Permissions-Policy: camera=(), microphone=(), geolocation=()
`);
