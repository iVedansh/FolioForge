import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('bookmark lives inside thumbnail and exposes pressed state',()=>{const s=read('app/studio.tsx').split('visibleTemplates.map')[1].split('<div className="cardinfo">')[0];assert.match(s,/className="ff-favorite"/);assert.match(s,/aria-pressed/);assert.match(s,/<svg/);assert.match(read('public/style.css'),/#gallery \.ff-favorite\{position:absolute/)});
test('manual preview refresh uses current URL and cancels pending updates',()=>{const s=read('app/native-preview.tsx');assert.match(s,/previousRefresh.current!==refresh.*setApplied\(url\);setGeneration/);assert.match(s,/clearTimeout\(t\)/);assert.match(s,/next.origin===origin/)});
