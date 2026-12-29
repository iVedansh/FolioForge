import {test} from 'node:test';
import assert from 'node:assert/strict';
import {keyboardLayout,skillLabels} from '../server/native-keyboard/src/data/skill-layout.mjs';
const original=Array.from({length:24},(_,i)=>({id:i,name:i===0?'js':'skill'+i,label:i===0?'JavaScript':'Skill '+i,keyboardIcon:'/logo'+i+'.svg',icon:'/logo'+i+'.svg',color:'#fff'}));
test('empty keyboard has no misleading logos',()=>{const keys=keyboardLayout(original,'');assert.equal(keys.length,24);assert.ok(keys.every(k=>!k.icon&& !k.keyboardIcon));});
test('known and custom skills retain fixed board',()=>{const keys=keyboardLayout(original,'JavaScript, MATLAB, C++, C#');assert.equal(keys.length,24);assert.equal(keys[0].icon,'/logo0.svg');assert.equal(keys.filter(k=>!k.name.startsWith('decorative-')).length,4);assert.ok(keys.find(k=>k.label==='MATLAB').icon.startsWith('data:image/svg+xml,'));});
test('all skills remain available beyond keyboard capacity',()=>{const text=Array.from({length:30},(_,i)=>'Tool '+i).join(',');assert.equal(skillLabels(text).length,30);assert.equal(keyboardLayout(original,text).length,24);});
