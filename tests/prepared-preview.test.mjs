import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('default startup prepares all runtimes before template selection',()=>{const s=read('start-studio.cmd');assert.match(s,/if \/i not "%~1"=="on-demand"/);for(const n of ['character','globe','keyboard','network'])assert.match(s,new RegExp('start-'+n+'\\.cmd'));assert.match(s,/prepare-previews\.mjs/)});
test('refresh does not restart readiness polling',()=>assert.match(read('app/native-preview.tsx'),/\[port,attempt,remote,hasUrl\]\)/));
test('production startup uses built runtimes',()=>{assert.match(read('start-character.cmd'),/vite\.cmd preview/);assert.match(read('start-globe.cmd'),/next\.cmd start/);assert.match(read('start-keyboard.cmd'),/next start/);assert.match(read('start-network.cmd'),/serve-preview\.mjs/)});
