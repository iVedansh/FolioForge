const headings={bio:['summary','profile','objective','about','professional summary','career objective','personal profile','about me'],skills:['skills','technical skills','core competencies','technical proficiencies','skills and tools','skills & technologies','technical expertise','key skills'],projects:['projects','academic projects','personal projects','selected projects','project experience'],experience:['experience','work experience','professional experience','employment','employment history','internships','internship experience','work history'],education:['education','academic background','academic qualifications','qualifications','educational qualifications'],certifications:['certifications','certificates','licenses and certifications','certifications and training','certifications & courses']};
const lookup=new Map(Object.entries(headings).flatMap(([k,vs])=>vs.map(v=>[v,k])));
const extras=/^(awards|achievements|honou?rs(?: and awards)?|publications|research(?: and publications)?|languages|volunteer(?:ing| work| experience)?|leadership|interests|courses|activities|extracurricular activities|professional development|positions of responsibility|hackathons)$/i;
const primary={projects:'title',experience:'role',education:'degree',certifications:'title',extra:'title'};
const dateRx= /\b(?:19|20)\d{2}\b|\b(?:present|current)\b/i;
export function parseResume(text){
 const result={projects:[],experience:[],education:[],certifications:[],customSections:[]}; let section='',extra,row=null;const skills=[];
 const lines=String(text).slice(0,60000).replace(/\u00a0/g,' ').split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
 function append(k,v){result[k]=[result[k],v].filter(Boolean).join('\n').slice(0,8000)}
 function start(v){const list=section==='extra'?extra?.entries:result[section];if(!list||list.length>=30){row=null;return}row={[primary[section]]:v.slice(0,8000)};list.push(row)}
 for(let line of lines){const bullet=/^[•●▪◦*–-]\s*/.test(line);line=line.replace(/^[•●▪◦*–-]\s*/,'').trim();if(!line)continue;
 const [prefix,...rest]=line.split(':');const key=prefix.trim().toLowerCase();const heading=lookup.get(key)|| (extras.test(key)?'extra':'');if(heading){section=heading;row=null;if(section==='extra'){extra={title:prefix.trim().slice(0,100),entries:[]};if(result.customSections.length<20)result.customSections.push(extra);else extra=null}line=rest.join(':').trim();if(!line)continue;}
 const email=line.match(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/i);if(email&&!result.email)result.email=email[0];
 for(const m of line.matchAll(/(?:https?:\/\/)?(?:www\.)?(?:github\.com|linkedin\.com)\/[\w./%+-]+/gi)){const k=m[0].includes('github.com')?'github':'linkedin';if(!result[k])result[k]=m[0].startsWith('http')?m[0]:'https://'+m[0]}
 if(!section){if(email||/https?:|github\.com|linkedin\.com|\d{5}/i.test(line))continue;if(!result.name&&line.length<80&&!/^(resume|curriculum vitae|cv)$/i.test(line)){const identity=line.match(/^(.{2,60}?)\s+[|—–]\s+(.+)$/);result.name=identity?identity[1]:line;if(identity)result.role=identity[2];continue}if(!result.role&&line.length<100)result.role=line;else append('bio',line);continue}
 if(section==='bio'){append('bio',line);continue}if(section==='skills'){skills.push(...line.replace(/^(?:languages|frameworks|tools|programming languages|technologies)\s*:\s*/i,'').split(/[,;|•]/).map(x=>x.trim()).filter(Boolean));continue}
 if(section==='extra'&&!extra)continue;
 const fields={projects:{technologies:'technologies',tech:'technologies',link:'link',description:'description'},experience:{company:'company',organization:'company',dates:'dates',description:'description'},education:{institution:'institution',university:'institution',dates:'dates',description:'description'},certifications:{issuer:'issuer',date:'date','credential id':'credential ID',link:'link'},extra:{date:'date',description:'description',link:'link',subtitle:'subtitle'}}[section];
 if(section==='projects'&&row){const m=line.match(/^(?:github|repository|live(?: demo)?|demo|website|project link)\s*:\s*(https?:\/\/\S+)/i);if(m){if(!row.link||! /github\.com/i.test(m[1]))row.link=m[1];continue}}
 const colon=line.indexOf(':');const label=colon>0?line.slice(0,colon).toLowerCase():'';if(row&&fields?.[label]){row[fields[label]]=line.slice(colon+1).trim();continue}
 if(row&&dateRx.test(line)&&line.length<65&&/^(?:\d|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|present)/i.test(line)){row[section==='certifications'||section==='extra'?'date':'dates']=line;continue}
 if(row&&bullet&&['experience','projects','education'].includes(section)){row.description=[row.description,line].filter(Boolean).join('\n').slice(0,8000);continue}
 if(row&&/^(https?:\/\/)/i.test(line)){row.link=line;continue}
 const parts=line.split(/\s+\|\s+|\s+—\s+|\s+–\s+/);start(parts.shift()||line);if(row&&parts.length){const second={experience:'company',education:'institution',certifications:'issuer',projects:'description',extra:'subtitle'}[section];for(const p of parts){if(dateRx.test(p)&&p.length<65)row[section==='certifications'||section==='extra'?'date':'dates']=p;else row[second]=[row[second],p].filter(Boolean).join(' | ')}}
 }
 if(skills.length)result.skills=[...new Set(skills)].join(', ').slice(0,8000);return result;
}
