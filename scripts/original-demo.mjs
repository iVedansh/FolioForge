import {readFileSync,existsSync} from 'node:fs';
import {spawn} from 'node:child_process';
import {join} from 'node:path';
import {homedir} from 'node:os';
const rows=JSON.parse(readFileSync(new URL('../app/original-catalog.json',import.meta.url),'utf8'));
const row=rows.find(r=>r.folder.startsWith(String(process.argv[2]).padStart(2,'0')+'_'));
if(!row||!row.licensed||row.kind==='manual'){console.error('Demo unavailable or requires manual setup.');process.exit(1)}
const root=process.env.FOLIO_ORIGINALS||join(homedir(),'Downloads','20_portfolio_source_downloader','portfolio_source_downloader','downloaded_portfolios');
const cwd=join(root,row.folder);if(!existsSync(cwd)){console.error('Original folder not found:',cwd);process.exit(1)}
const bin=row.kind==='next'?'next':'vite';const exe=join(cwd,'node_modules','.bin',bin+(process.platform==='win32'?'.cmd':''));
let command,args;if(row.kind==='static'){command=process.platform==='win32'?'python':'python3';args=['-m','http.server',String(row.port),'--bind','127.0.0.1']}else{if(!existsSync(exe)){console.error('Dependencies missing:',exe);process.exit(1)}command=exe;args=row.kind==='next'?['dev','--hostname','127.0.0.1','--port',String(row.port)]:['--host','127.0.0.1','--port',String(row.port),'--strictPort']}
console.log('Original demo: http://127.0.0.1:'+row.port);const child=spawn(command,args,{cwd,stdio:'inherit',shell:process.platform==='win32'&&row.kind!=='static'});child.on('error',e=>{console.error(e.message);process.exitCode=1});child.on('exit',code=>{process.exitCode=code??0});
