import test from 'node:test';
import assert from 'node:assert/strict';
import {api} from '../app/studio-api.mjs';
test('save request forwards revision and JSON body', async t=>{
 t.mock.method(globalThis,'fetch',async (url,options)=>{
  assert.equal(url,'/api/portfolios/123');
  assert.equal(options.method,'PUT');
  assert.equal(options.headers['If-Match'],'revision');
  assert.deepEqual(JSON.parse(options.body),{name:'Example'});
  return Response.json({ok:true});
 });
 assert.deepEqual(await (await api('portfolios/123','PUT',{name:'Example'},'revision')).json(),{ok:true});
});
test('conflict error is surfaced to editor',async t=>{
 t.mock.method(globalThis,'fetch',async()=>Response.json({error:'Save conflict'},{status:409}));
 await assert.rejects(api('portfolios/123','PUT',{},'old'),/Save conflict/);
});
test('non-JSON server failure retains HTTP status',async t=>{
 t.mock.method(globalThis,'fetch',async()=>new Response('Unavailable',{status:503}));
 await assert.rejects(api('portfolios'),/503/);
});
