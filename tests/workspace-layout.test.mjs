import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8');
test('all editing steps share a keyed scroll region and separate actions',()=>{const s=read('app/studio.tsx');assert.match(s,/className="ff-editor-scroll" key=\{step\}/);assert.match(s,/<\/div><\/div><div className="actions">/);assert.match(s,/aria-current=\{step===s\?'step'/)});
test('desktop workspace bounds scrolling and native preview height',()=>{const css=read('public/style.css');assert.match(css,/height:calc\(100dvh - 76px\)/);assert.match(css,/\.ff-editor-scroll\{flex:1;min-height:0;overflow:auto/);assert.match(read('app/native-preview.tsx'),/className="ff-native-host"/)});
