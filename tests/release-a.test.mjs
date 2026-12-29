import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../app/studio.tsx',import.meta.url),'utf8');
test('import modes share an overlay and LinkedIn accepts PDF only',()=>{assert.match(source,/launchImport\('linkedin'\)/);assert.match(source,/ff-import-overlay/);assert.match(readFileSync(new URL('../app/resume-upload.tsx',import.meta.url),'utf8'),/accept=\{mode==='linkedin'\?'\.pdf'/)});
test('favorites and notifications use account-scoped storage',()=>{assert.match(source,/ff-workspace-v1:.*accountKey/);assert.match(source,/JSON.stringify\(\{favorites,notices,templates:featuredTemplates\}\)/)});
test('global search includes drafts and templates',()=>{assert.match(source,/drafts.filter\(d=>\[d.data.name,d.data.role,d.data.template\]/);assert.match(source,/filterTemplates\(featuredTemplates,globalQuery,'all'\)/)});
