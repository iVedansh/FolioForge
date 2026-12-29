import test from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:net';
import {runtimes,ensureRuntime,portReady} from '../server/runtime-manager.mjs';
import {readFileSync} from 'node:fs';
test('runtime manager rejects unknown ports and command strings',async()=>{await assert.rejects(ensureRuntime('3016 & echo bad'),/Unknown runtime/);assert.deepEqual(Object.keys(runtimes),['3016','3018','3019','3020']);});
test('loopback probe detects listening and closed sockets',async()=>{const server=createServer(s=>s.end());await new Promise(r=>server.listen(0,'127.0.0.1',r));const port=String(server.address().port);assert.equal(await portReady(port),true);await new Promise(r=>server.close(r));assert.equal(await portReady(port),false);});
test('dashboard contours are scoped and respect reduced motion',()=>{const css=readFileSync(new URL('../public/style.css',import.meta.url),'utf8');assert.match(css,/#dashboard::before.*pointer-events:none/);assert.match(css,/prefers-reduced-motion:reduce\)\{#dashboard \.dashintro::before\{animation:none/);});
