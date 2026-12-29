import saved from '../portfolio.json';
let data: Record<string, any> = saved;
if(typeof window !== 'undefined' && window.location.hash.startsWith('#ff=')){try{data=JSON.parse(decodeURIComponent(window.location.hash.slice(4)))}catch{}}
export const ff=data;
export const rows=(key:string):Record<string,string>[]=>Array.isArray(ff[key])?ff[key].filter((r:Record<string,string>)=>Object.values(r).some(v=>typeof v==='string'&&v.trim())):[];
export const safe=(v:string)=>{try{const u=new URL(v);return ['http:','https:'].includes(u.protocol)?u.href:''}catch{return ''}};
