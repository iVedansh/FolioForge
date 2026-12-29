const norm = s => String(s).trim().toLowerCase().replace(/[\s._-]/g, '');
export function skillLabels(text) {
 const seen = new Set();
 return String(text || '').split(/[,;\n]+/).map(s=>s.trim()).filter(s=>{const k=norm(s);if(!k||seen.has(k))return false;seen.add(k);return true;});
}
function artwork(label) {
 const text = Array.from(label).slice(0,5).join('').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 return 'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><text x="128" y="145" fill="white" font-family="Arial,sans-serif" font-weight="bold" font-size="${text.length>4?44:62}" text-anchor="middle">${text}</text></svg>`);
}
export function keyboardLayout(original,text) {
 const remaining=skillLabels(text);
 const fixed=original.map((skill,i)=>{
  const idx=remaining.findIndex(label=>[skill.label,skill.name].some(v=>norm(v)===norm(label)));
  if(idx>=0){const label=remaining.splice(idx,1)[0];return {...skill,label,shortDescription:'Portfolio skill',icon:skill.keyboardIcon||'',keyboardIcon:skill.keyboardIcon||''};}
  return {...skill,name:'decorative-'+i,label:'Decorative key',shortDescription:'Not a claimed skill',icon:'',keyboardIcon:'',keyboardColor:'#343c49'};
 });
 for(const label of remaining){const idx=fixed.findIndex(s=>s.name.startsWith('decorative-'));if(idx<0)break;const icon=artwork(label);fixed[idx]={...fixed[idx],name:'custom-'+idx,label,shortDescription:'Portfolio skill',icon,keyboardIcon:icon,keyboardColor:'#356a91'};}
 return fixed;
}
