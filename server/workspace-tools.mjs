export function moveEntry(rows, index, direction) {
 const next = index + direction;
 if (!Array.isArray(rows) || !Number.isInteger(index) || ![-1,1].includes(direction) || index<0 || index>=rows.length || next<0 || next>=rows.length) return rows;
 const result=rows.slice(); [result[index],result[next]]=[result[next],result[index]]; return result;
}
export function reviewPortfolio(data) {
 const issues=[];
 const add=(section,message)=>issues.push({section,message});
 const validLink=v=>{try{return ['http:','https:'].includes(new URL(v).protocol)}catch{return false}};
 for(const k of ['github','linkedin','website']) if(data[k]?.trim()&&!validLink(data[k]))add('contact',`${k}: use a complete https:// or http:// URL.`);
 if(data.email?.trim()&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))add('contact','Check your email address.');
 for(const section of ['projects','certifications','experience','education']) for(const [i,row] of (data[section]||[]).entries()) {
 if(!Object.values(row).some(v=>typeof v==='string'&&v.trim()))continue;
 const key=({projects:'title',certifications:'title',experience:'role',education:'degree'})[section];
 if(!row[key]?.trim())add(section,`Entry ${i+1}: add a ${key}.`);
 if(row.link?.trim()&&!validLink(row.link))add(section,`Entry ${i+1}: check the link format.`);
 if(section==='projects'&&!row.description?.trim())add(section,`Project ${i+1}: describe what you built.`);
 }
 return issues;
}
export function filterTemplates(templates,query,category){return templates.filter(t=>t.toLowerCase().includes(query.trim().toLowerCase())&&(category==='all'||(category==='editorial'?['Motion Grid','Bento Workspace','Orbit','Motionfolio'].includes(t):category==='minimal'?['Developer OS','Minimal Terminal','Cleanfolio'].includes(t):category==='native'?['Original Character','Original Globe','Original Keyboard','Original Network'].includes(t):category==='animated'?['Motion Grid','Motionfolio','Immersive Lab','WebGL Studio','3D Keyboard','Orbit'].includes(t):!['Original Character','Original Globe','Original Keyboard','Original Network','Motion Grid','Motionfolio','Immersive Lab','WebGL Studio','3D Keyboard','Orbit'].includes(t))));}

// Recommendations use only reviewed content, never infer qualifications.
export function recommendTemplates(data={}, available=[]) {
 const words=[data.role,data.bio,data.skills,...(data.projects||[]).map(p=>p.technologies)].filter(v=>typeof v==='string').join(' ').toLowerCase();
 const technical=/\b(developer|software|programming|javascript|typescript|python|react|coding|computer science)\b/.test(words);
 const visual=/\b(design|designer|artist|animation|3d|graphics|creative|architect)\b/.test(words);
 const research=/\b(research|engineering|engineer|science|student|academic)\b/.test(words);
 const candidates=technical?[['Original Keyboard','Interactive technology showcase'],['Developer OS','Developer-oriented project navigation'],['Original Network','Animated technical presentation']]:visual?[['Original Character','Immersive visual presentation'],['Motion Grid','Animated editorial project showcase'],['Original Globe','Spatial storytelling']]:research?[['Original Globe','Spatial presentation for technical work'],['Bento Workspace','Structured academic and project information'],['Motion Grid','Editorial presentation']]:[['Bento Workspace','Flexible content layout'],['Original Globe','Immersive presentation'],['Motion Grid','Animated editorial layout']];
 return candidates.filter(([template])=>available.includes(template)).map(([template,reason])=>({template,reason}));
}
