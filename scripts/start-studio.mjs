import {spawn} from 'node:child_process';
import {existsSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const production=process.argv.includes('--production');
const children=[];
const env={...process.env,FF_LOCAL_RUNTIME:'0',FF_ALLOW_LOCAL_PREVIEWS:'1'};
function launch(cwd,entry,args){
 const child=spawn(process.execPath,[entry,...args],{cwd,env,stdio:'inherit'});children.push(child);
 child.on('error',error=>{console.error(error.message);stop(1)});
 child.on('exit',code=>{if(code)stop(code)});return child;
}
function stop(code=0){for(const child of children)child.kill();process.exitCode=code;}
for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>stop());
const specs=[['native-character','vite/bin/vite.js',[...(production?['preview']:[]),'--host','127.0.0.1','--port','3016','--strictPort']],['native-globe','next/dist/bin/next',[production?'start':'dev','--hostname','127.0.0.1','--port','3018']],['native-keyboard','next/dist/bin/next',[production?'start':'dev','--hostname','127.0.0.1','--port','3019']],['native-network','next/dist/bin/next',['dev','--hostname','127.0.0.1','--port','3020']]];
const main=resolve(root,'node_modules/next/dist/bin/next');
const jobs=specs.map(([dir,bin,args])=>{const cwd=resolve(root,'server',dir);return production&&dir==='native-network'?[cwd,resolve(root,'scripts/serve-preview.mjs'),[resolve(cwd,'out'),'3020']]:[cwd,resolve(cwd,'node_modules',bin),args]});
for(const [,entry] of [...jobs,[root,main]])if(!existsSync(entry)){console.error('Missing dependency: '+entry);process.exit(1)}
for(const job of jobs)launch(...job);
launch(root,main,[production?'start':'dev','--port','3000']);
launch(root,resolve(root,'scripts/prepare-previews.mjs'),[]);
