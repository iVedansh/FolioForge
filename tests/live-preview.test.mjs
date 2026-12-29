import test from 'node:test';
import assert from 'node:assert/strict';
import {canUpdateLive,previewOrigin} from '../app/preview-policy.mjs';
const p=(port,data={})=>({port,origin:previewOrigin(port),data});
test('keyboard skill and motion edits preserve iframe',()=>assert.equal(canUpdateLive(p('3019',{skills:'C'}),p('3019',{skills:'JS',motion:false})),true));
test('network edits preserve iframe',()=>assert.equal(canUpdateLive(p('3020'),p('3020')),true));
test('nonreactive runtimes and origin changes reload safely',()=>{for(const port of ['3016','3018'])assert.equal(canUpdateLive(p(port),p(port)),false);assert.equal(canUpdateLive(p('3019'),p('3020')),false);assert.equal(previewOrigin('evil'),null)});
