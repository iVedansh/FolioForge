import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveGoogleOwner} from '../server/account-generation.mjs';
test('fresh Google login after repeated deletion gets isolated owner namespace',async()=>{
 const deleted=new Set(), exists=async owner=>deleted.has(owner);
 const original='google:123';
 assert.equal(await resolveGoogleOwner(original,exists),original);
 deleted.add(original);
 const second=await resolveGoogleOwner(original,exists);
 assert.notEqual(second,original);
 assert.equal(await resolveGoogleOwner(original,exists),second);
 deleted.add(second);
 const third=await resolveGoogleOwner(original,exists);
 assert.notEqual(third,second);assert.notEqual(third,original);
 assert.ok(deleted.has(original)&&deleted.has(second));
 assert.equal(await resolveGoogleOwner('google:456',exists),'google:456');
});
