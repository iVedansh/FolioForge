import {createServer} from 'node:http';
import {readFile,stat,realpath} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import path from 'node:path';
const root=await realpath(path.resolve(process.argv[2]));const port=Number(process.argv[3]);
const types={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml','.woff2':'font/woff2','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.wasm':'application/wasm','.ktx2':'image/ktx2'};
const inside=file=>file===root||file.startsWith(root+path.sep);
createServer(async(req,res)=>{try{
 if(!['GET','HEAD'].includes(req.method)){res.writeHead(405,{Allow:'GET, HEAD'});return res.end()}
 let file=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(!inside(file))throw Error();if((await stat(file)).isDirectory())file=path.join(file,'index.html');file=await realpath(file);if(!inside(file))throw Error();
 const data=await readFile(file),ext=path.extname(file),etag='"'+createHash('sha256').update(data).digest('base64url')+'"';
 const cache=file.includes(path.sep+'_next'+path.sep+'static'+path.sep)?'public, max-age=31536000, immutable':ext==='.html'||ext==='.json'?'no-cache':'public, max-age=3600, must-revalidate';
 const headers={'Content-Type':types[ext]||'application/octet-stream','Cache-Control':cache,ETag:etag,'X-Content-Type-Options':'nosniff'};
 if(req.headers['if-none-match']?.split(',').map(x=>x.trim()).includes(etag)){res.writeHead(304,headers);return res.end()}
 res.writeHead(200,{...headers,'Content-Length':data.length});res.end(req.method==='HEAD'?undefined:data)
}catch{res.writeHead(404);res.end('Not found')}}).listen(port,'127.0.0.1');
