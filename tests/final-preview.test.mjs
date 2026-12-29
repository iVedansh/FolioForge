import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8');
test('preview refresh does not mutate undo history',()=>{assert.match(read('app/studio.tsx'),/onClick=\{\(\)=>\{setNativeRefresh\(n=>n\+1\)\}\}>Refresh/)});
test('preview status is local and external link is compact',()=>{const s=read('app/studio.tsx');assert.doesNotMatch(s,/Preview document received; waiting for frame/);assert.match(s,/className="ff-preview-external"/);assert.match(s,/setPreviewLoading\(false\)/)});
test('expanded preview uses viewport and desktop is left aligned',()=>{assert.match(read('public/style.css'),/\.preview\.expanded\{position:fixed;inset:4px/);assert.match(read('app/native-preview.tsx'),/left:mobile\?Math.max\(0,\(size.w-width\*scale\)\/2\):0/)});
