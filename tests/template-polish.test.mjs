import test from 'node:test';
import assert from 'node:assert/strict';
import {page} from '../server/render.mjs';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('creative motion is optional and uses one-shot visibility observer',()=>{for(const template of ['Orbit','Motionfolio','Bento Workspace','3D Keyboard','Minimal Terminal']){assert.match(page({template}),/observer\.unobserve\(e.target\)/);assert.doesNotMatch(page({template,motion:false}),/observer\.unobserve\(e.target\)/)}});
test('developer workspace reserves sidebar width and wraps skills',()=>{const html=page({template:'Developer OS',skills:'A very long skill'});assert.match(html,/width:calc\(100% - 170px\)/);assert.match(html,/\.work \.skills__list-item\{max-width:100%/)});
test('network hero uses validated LinkedIn destination',()=>{const s=read('server/native-network/components/home/hero-section.tsx');assert.match(s,/u.hostname.endsWith\(".linkedin.com"\)/);assert.match(s,/href=\{linkedin \|\| "#contact"\}/);assert.match(s,/noopener noreferrer/)});
test('keyboard adaptation retains model and disposes renderer',()=>{const html=page({template:'3D Keyboard',skills:'React'});assert.match(html,/data:model\/gltf-binary;base64/);assert.match(html,/renderer.dispose\(\)/);assert.match(html,/document.hidden/)});
