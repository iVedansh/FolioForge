import {test} from 'node:test';
import assert from 'node:assert/strict';
import {page} from '../server/render.mjs';
for(const template of ["WebGL Studio", "Developer OS", "Cleanfolio", "Immersive Lab", "3D Keyboard", "Bento Workspace", "Minimal Terminal", "Motionfolio"])test(template,()=>{
 const empty=page({template,name:'A & B'});assert.match(empty,/A &amp; B/);assert.doesNotMatch(empty,/<section[^>]*id="projects"/);
 const full=page({template,name:'A & B',bio:'Hello',projects:[{title:'Test project',description:'<img src=x onerror=alert(1)>',link:'https://example.com'}],certifications:[{title:'Test credential',issuer:'Example'}]});assert.match(full,/Test project/);assert.match(full,/Test credential/);assert.doesNotMatch(full,/<img src=x onerror=/);
});

test('keyboard uses original embedded GLB and omits empty skill deck',()=>{
 const full=page({template:'3D Keyboard',skills:'React, C'});assert.match(full,/data:model\/gltf-binary;base64,Z2xURg/);assert.match(full,/data-key="0"/);assert.doesNotMatch(page({template:'3D Keyboard'}),/id="scene"/);
});
test('custom sections render and escape; empty sections omitted',()=>{for(const template of ['Cleanfolio','Developer OS','Immersive Lab']){const html=page({template,customSections:[{title:'Research & awards',entries:[{title:'Paper one',description:'<script>alert(1)</script>',link:'javascript:alert(1)'}]},{title:'Empty section sentinel',entries:[{}]}]});assert.match(html,/Research &amp; awards/);assert.match(html,/Paper one/);assert.doesNotMatch(html,/Empty section sentinel|<script>alert\(1\)<\/script>|href="javascript:alert/);}});
test('project image and safe external links across static templates',()=>{for(const template of ['WebGL Studio','Developer OS','Cleanfolio','Immersive Lab','3D Keyboard','Bento Workspace','Minimal Terminal','Motionfolio','Orbit']){const html=page({template,projects:[{title:'Image test',image:'data:image/jpeg;base64,YWJj',link:'https://github.com/example/project'}]});assert.match(html,/<img class="ff-project-image"/);assert.match(html,/href="https:\/\/github.com\/example\/project"[^>]*target="_blank"/);assert.doesNotMatch(page({template,projects:[{title:'Unsafe',image:'javascript:alert(1)'}]}),/src="javascript:/)}});
test('certificate images render safely in static templates',()=>{for(const template of ['WebGL Studio','Developer OS','Cleanfolio','Immersive Lab','3D Keyboard','Bento Workspace','Minimal Terminal','Motionfolio','Orbit']){const html=page({template,certifications:[{title:'Credential',image:'data:image/jpeg;base64,YWJj',link:'https://example.com/verify'}]});assert.match(html,/src="data:image\/jpeg;base64,YWJj"/);assert.doesNotMatch(page({template,certifications:[{title:'Unsafe',image:'javascript:alert(1)'}]}),/src="javascript:/)}});
