import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const route = await readFile(new URL('../app/api/[...path]/route.ts', import.meta.url), 'utf8');
const studio = await readFile(new URL('../app/studio.tsx', import.meta.url), 'utf8');

test('ZIP export uses the Archiver 8 ZipArchive class', () => {
  assert.match(route, /import \* as archiver from ['"]archiver['"]/);
  assert.match(route, /new ZipArchive\(\{zlib:\{level:6\}\}\)/);
  assert.doesNotMatch(route, /archiver\(['"]zip['"]\)/);
});

test('ZIP export rejects archive warnings and empty output', () => {
  assert.match(route, /zip\.on\(['"]warning['"],reject\)/);
  assert.match(route, /archiveBuffer=await done/);
  assert.match(route, /ZIP export produced an empty archive/);
});

test('resume and LinkedIn uploads wait for explicit extraction', () => {
  assert.match(studio, /setResumeResult\(null\);setStatus\('File ready\. Click Extract information/);
  assert.doesNotMatch(studio, /setResumeText\(text\);setResumeResult\(parseResume\(text\)\)/);
  assert.match(studio, /onClick=\{\(\)=>\{setImportError\(''\);setResumeResult\(parseResume\(resumeText\)\)\}\}/);
});

test('saving reviewed resume checks success and closes only after save', () => {
  assert.match(studio, /if\(!response\.ok\)throw Error\(result\.error\|\|'Could not save reviewed resume\.'\)/);
  assert.match(studio, /setSavedResume\(result\);setImportError\(''\);setStatus\('Resume suggestions saved privately'\);setResumeOpen\(false\)/);
});

test('editable draft uses the selected template', () => {
  assert.match(studio, /Choose a portfolio template/);
  assert.match(studio, /template:importTemplate/);
});


test('Archiver fluent declaration uses a valid named interface return type', async () => {
  const source = await readFile(new URL('../app/api/[...path]/route.ts', import.meta.url), 'utf8');
  const declaration = source.split('type ZipArchiveLike = {')[1]?.split('};')[0] || '';
  assert.match(declaration, /\):ZipArchiveLike;/);
  assert.doesNotMatch(declaration, /\):this;/);
});
