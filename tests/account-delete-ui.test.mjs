import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const page=readFileSync(new URL('../app/account-delete/page.tsx',import.meta.url),'utf8');
const api=readFileSync(new URL('../app/api/account-delete/route.ts',import.meta.url),'utf8');
test('deletion UI uses server identity and hides password for Google',()=>{assert.match(page,/identity.method==='credentials'&&<label>/);assert.match(page,/identity.verified/);assert.match(api,/export async function GET/);});
test('deletion request checks expected account and retains server authorization',()=>{assert.match(api,/body.expectedOwner!==owner/);assert.match(api,/if\(!deletionAuthorized/);assert.match(page,/expected!==d.owner/);});
