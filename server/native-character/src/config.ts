import saved from './portfolio.json';
type Entry=Record<string,string>;
type Data=Record<string,any>;
let d:Data=saved;
try { if(location.hash.startsWith('#ff=')) d=JSON.parse(decodeURIComponent(location.hash.slice(4))); } catch {}
const text=(v:unknown)=>typeof v==='string'?v.trim():'';
const rows=(v:unknown):Entry[]=>Array.isArray(v)?v.filter(x=>x&&typeof x==='object'&&Object.values(x).some(text)):[];
const link=(v:unknown)=>{try{const u=new URL(text(v));return ['https:','http:'].includes(u.protocol)?u.href:''}catch{return ''}};
const skills=text(d.skills).split(',').map(x=>x.trim()).filter(Boolean);
export const content={customSections:d.customSections,education:rows(d.education),certifications:rows(d.certifications),skills};
export const config={developer:{name:text(d.name)||'Your name',fullName:text(d.name)||'Your name',title:text(d.role),description:text(d.tagline)},social:{github:'',email:text(d.email),location:text(d.location)},about:{title:'About me',description:text(d.bio)},experiences:rows(d.experience).map(x=>({position:text(x.role),company:text(x.company),period:text(x.dates),description:text(x.description),location:'',responsibilities:[],technologies:[]})),projects:rows(d.projects).map((x,i)=>({id:i+1,title:text(x.title),category:'Project',technologies:text(x.technologies),description:text(x.description),image:/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(x.image||'')?x.image:'/folio-placeholder.svg',link:link(x.link)})),contact:{email:text(d.email),github:link(d.github),linkedin:link(d.linkedin),twitter:'',facebook:'',instagram:'',website:link(d.website)},skills:{develop:{title:'SKILLS',description:'',details:'',tools:skills},design:{title:'',description:'',details:'',tools:[] as string[]}}};
document.title=config.developer.fullName+' | Portfolio';
