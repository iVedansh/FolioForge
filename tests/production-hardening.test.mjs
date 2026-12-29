import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {deploymentIssues} from '../server/deployment-config.mjs';
test('proxy configuration warns for missing and malformed header',()=>{assert.equal(deploymentIssues({}).length,1);assert.equal(deploymentIssues({FF_TRUSTED_IP_HEADER:'x-real-ip'}).length,0);assert.equal(deploymentIssues({FF_TRUSTED_IP_HEADER:'bad header'}).length,1)});
test('environment example includes core configuration without secrets',()=>{const env=readFileSync('.env.example','utf8');for(const key of ['NEXTAUTH_SECRET','MONGODB_URI','FF_TRUSTED_IP_HEADER','FF_RESEND_API_KEY','FF_ENABLE_ACCOUNT_DELETION','FF_CHARACTER_URL'])assert.match(env,new RegExp('^'+key+'=','m'));assert.match(env,/^NEXTAUTH_SECRET=$/m)});
test('resume deletion confirmation precedes request',()=>{const source=readFileSync('app/studio.tsx','utf8');assert.match(source,/confirm\('Forget your saved resume suggestions[^']*'\)\)return;try\{await api\('resume','DELETE'\)/)});
