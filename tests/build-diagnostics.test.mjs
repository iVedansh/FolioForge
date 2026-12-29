import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('legal pages use framework navigation',()=>{for(const p of ['privacy','terms']){const s=read('app/'+p+'/page.tsx');assert.match(s,/import Link from 'next\/link'/);assert.match(s,/<Link href="\/">/);assert.doesNotMatch(s,/<a href="\/">/);}});
test('save readiness is declared before save handler',()=>{const s=read('app/studio.tsx');assert.ok(s.indexOf('const qualityChecks=')>=0);assert.ok(s.indexOf('const qualityChecks=')<s.indexOf('async function save('));});
