// Local test harness, with the same Fetch handler and immutable slot claims.
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname,resolve,sep} from 'node:path';
import {handleReader} from './reader-server/handler.mjs';
const types={'.svg':'image/svg+xml','.html':'text/html','.css':'text/css','.mjs':'text/javascript','.png':'image/png','.jpeg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2','.json':'application/json'};
const root=resolve('store-preview-dist');
const data=new Map();
const store={
  async get(key){return data.has(key) ? structuredClone(data.get(key)) : null},
  async setJSON(key,value,opts) {
    if(opts?.onlyIfNew && data.has(key))return {modified:false};
    data.set(key, structuredClone(value));
    return {modified:true};
  },
  async delete(key){data.delete(key)}
};
createServer(async(req,res)=>{
  try {
    const url=new URL(req.url, 'http://127.0.0.1:'+req.socket.localPort);
    if(url.pathname==='/api/reader'){
      const request=new Request(url,{method:req.method,headers:req.headers,
        ...(['GET','HEAD'].includes(req.method)?{}:{body:req,duplex:'half'})});
      const reply=await handleReader(request,{deployContext:'dev',openStore:()=>store});
      res.writeHead(reply.status,{...Object.fromEntries(reply.headers),'set-cookie':reply.headers.getSetCookie()});
      res.end(Buffer.from(await reply.arrayBuffer()));
    }else{
      const path=resolve(root,'.'+(url.pathname==='/'?'/index.html':url.pathname));
      if(!path.startsWith(root+sep) || !types[extname(path)])throw Error();
      const bytes=await readFile(path);
      res.writeHead(200,{'content-type':types[extname(path)],'cache-control':'no-store'});
      res.end(bytes);
    }
  }catch {res.writeHead(404);res.end();}
}).listen(Number(process.env.PORT || 8273),'127.0.0.1');
