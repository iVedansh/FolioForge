import {test} from 'node:test';
import assert from 'node:assert/strict';
import {projectPresentation} from '../server/native-globe/constants/project-links.mjs';
import {parseResume} from '../server/resume.mjs';
test('legacy URL titles become clickable repository projects',()=>assert.deepEqual(projectPresentation({title:'GitHub: https://github.com/user/EMBER'}),{title:'EMBER',href:'https://github.com/user/EMBER'}));
test('explicit project link wins and normal title is retained',()=>assert.deepEqual(projectPresentation({title:'My project',link:'https://example.com/demo'}),{title:'My project',href:'https://example.com/demo'}));
test('unsafe link rejected',()=>assert.equal(projectPresentation({link:'javascript:alert(1)'}).href,''));
test('resume repository line belongs to existing project',()=>{const d=parseResume('Projects\nEMBER\nGitHub: https://github.com/user/EMBER');assert.equal(d.projects.length,1);assert.equal(d.projects[0].link,'https://github.com/user/EMBER')});
