import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8');
test('upload browse and drop share the file handler',()=>{const s=read('app/resume-upload.tsx');assert.match(s,/choose\(e.dataTransfer.files\[0\]\)/);assert.match(s,/choose\(e.target.files\?\.\[0\]\)/);assert.match(s,/if\(!file\|\|busy\)return/);assert.match(s,/input.current\?\.click\(\)/)});
test('legal navigation uses document headings and native modal',()=>{const s=read('app/legal-dialog.tsx');assert.match(s,/showModal/);assert.match(s,/querySelectorAll\('h2'\)\[i\]/);assert.match(s,/onCancel=\{close\}/)});
test('workspace controls have named close actions and keyboard home',()=>{const s=read('app/studio.tsx');for(const name of ['notifications','documentation','importer'])assert.ok(s.includes('aria-label="Close '+name+'"'));assert.match(s,/<button type="button" className="wordmark ff-home"/);assert.match(s,/setSearchOpen\(false\);setDocsOpen\(false\)/)});


test('studio status toast auto-dismisses after a short success/error duration', async () => {
  const source = read('app/studio.tsx');
  assert.match(source, /const delay=\/error\|failed\|could not\|unavailable\/i\.test\(status\)\?5000:2500/);
  assert.match(source, /window\.setTimeout\(\(\)=>setStatus\(current=>current===status\?'':current\),delay\)/);
});

test('Original Character stays behind the opaque projects section', async () => {
  const css = read('server/native-character/src/components/styles/Work.css');
  assert.match(css, /\.work-section\{position:relative;z-index:12;background:var\(--backgroundColor\)/);
});


test('status auto-dismiss effect is declared after status state initialization', () => {
  const source = read('app/studio.tsx');
  assert.ok(source.indexOf("[status,setStatus]=useState('')") < source.indexOf("if(!status)return"));
});
