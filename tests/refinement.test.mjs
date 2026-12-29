import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const s=readFileSync(new URL('../app/studio.tsx',import.meta.url),'utf8');
test('import guards and independent expanded states',()=>{assert.match(s,/disabled=\{busy\|\|!resumeText.trim\(\)\}/);assert.match(s,/resumeOpen&&importMode==='linkedin'/);assert.match(s,/resumeOpen&&importMode==='resume'/)});
test('notification deduplication and readiness wiring',()=>{assert.match(s,/Date.now\(\)-Date.parse\(v.at\)<60000/);assert.match(s,/qualityChecks.every\(q=>q.ok\)/)});
