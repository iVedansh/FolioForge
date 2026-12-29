import test from 'node:test';
import assert from 'node:assert/strict';
import {requiresVerification} from '../server/account-security.mjs';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('explicit beta opt-out works in production; unset remains secure',()=>{assert.equal(requiresVerification('false','production'),false);assert.equal(requiresVerification('true','development'),true);assert.equal(requiresVerification(undefined,'production'),true);assert.equal(requiresVerification(undefined,'development'),false)});
test('mail availability controls recovery links and registration retains rate limits',()=>{assert.match(read('app/page.tsx'),/mailAvailable=\{mailConfigured\(\)\}/);assert.match(read('app/studio.tsx'),/mailAvailable\?<p>/);assert.match(read('app/api/register/route.ts'),/verificationRequired\(\)&&!mailConfigured\(\)/);assert.match(read('app/api/register/route.ts'),/limit\('register-ip'/);assert.match(read('server/auth.ts'),/account.provider\+':'\+account.providerAccountId/)});
