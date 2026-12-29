import test from 'node:test';
import assert from 'node:assert/strict';
import {exportFiles,exportPathAllowed} from '../server/export-files.mjs';
import {publicExportData} from '../server/export-privacy.mjs';
import {readFile} from 'node:fs/promises';
test('export rejects private document and backup paths',()=>{for(const p of ['public/old.pdf','src/private.db','backup.dump','logs/a.txt','docs/screenshot.png','.env.local'])assert.equal(exportPathAllowed(p),false)});
test('export drops unrecognized nested account fields',()=>{const d=publicExportData({name:'Current user',projects:[{title:'Current project',password:'secret',owner:'other'}]});assert.deepEqual(d.projects,[{title:'Current project'}]);});
test('native exports omit legacy resume and tracking destination',async()=>{const root='server/native-keyboard';const files=await exportFiles(root);assert.ok(!files.some(f=>/\.pdf$/i.test(f.name)));const analytics=await readFile(root+'/src/components/analytics.tsx','utf8');assert.doesNotMatch(analytics,/sendBeacon|https:/);});
