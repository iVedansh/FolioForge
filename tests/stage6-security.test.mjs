import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,mkdir,writeFile,symlink,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {exportFiles,exportPathAllowed} from '../server/export-files.mjs';
import {jsonContentType,sameOrigin,validApiPath} from '../server/api-guards.mjs';
test('export traversal rejects nested secrets and unsafe paths',async()=>{
 const dir=await mkdtemp(path.join(tmpdir(),'ff-export-'));
 try{
 await mkdir(path.join(dir,'src'));await mkdir(path.join(dir,'node_modules'));
 for(const name of ['src/main.js','src/.env.local','src/.ENV','src/private.pem','src/.npmrc','node_modules/package.json','README.md','portfolio.json'])await writeFile(path.join(dir,name),'fixture');
 assert.deepEqual((await exportFiles(dir,['portfolio.json'])).map(x=>x.name),['README.md','src/main.js']);
 for(const name of ['../secret','/absolute','src/../secret','C:/secret','src\\secret'])assert.equal(exportPathAllowed(name),false);
 }finally{await rm(dir,{recursive:true,force:true});}
});
test('export traversal excludes symbolic links',async(t)=>{
 const dir=await mkdtemp(path.join(tmpdir(),'ff-export-link-'));
 try{
  await writeFile(path.join(dir,'.env.local'),'fixture');
  await writeFile(path.join(dir,'README.md'),'fixture');
  try{await symlink(path.join(dir,'.env.local'),path.join(dir,'alias.txt'),'file');}
  catch(error){if(process.platform==='win32'&&['EPERM','EACCES'].includes(error.code)){t.skip('Windows symbolic-link permission unavailable; enable Developer Mode and rerun');return;}throw error;}
  assert.deepEqual((await exportFiles(dir)).map(x=>x.name),['README.md']);
 }finally{await rm(dir,{recursive:true,force:true});}
});
test('JSON media type is exact and permits charset',()=>{
 for(const value of ['application/json','Application/JSON; charset=utf-8'])assert.equal(jsonContentType(new Headers({'content-type':value})),true);
 for(const value of ['application/jsonp','text/plain','application/json-evil',''])assert.equal(jsonContentType(new Headers({'content-type':value})),false);
});
test('origin check rejects missing and cross-origin requests',()=>{
 for(const origin of ['https://app.example','https://evil.example','null','']){const req=new Request('https://app.example/api',{headers:origin?{origin}:{}});assert.equal(sameOrigin(req,'https://app.example'),origin==='https://app.example');}
});
test('API paths reject ignored extra segments',()=>{
 for(const parts of [['portfolios'],['portfolios','id'],['runtime','keyboard'],['profile']])assert.equal(validApiPath(parts),true);
 for(const parts of [[],['profile','id'],['portfolios','id','extra'],['runtime'],['unknown']])assert.equal(validApiPath(parts),false);
});
