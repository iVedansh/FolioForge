import data from '../portfolio.json';
const d=data as Record<string,unknown>;
const text=(key:string)=>typeof d[key]==='string'?String(d[key]):'';
const safe=(key:string)=>{try{const u=new URL(text(key));return u.protocol==='https:'&&!u.username&&!u.password?u.href:''}catch{return ''}};
export const config={title:text('name')||'Portfolio',description:{long:text('bio'),short:text('tagline')},keywords:[],author:text('name'),tagline:text('role'),email:text('email'),site:safe('website'),githubUsername:'',githubRepo:'',ogImg:'',portfoliosHere:'',social:{twitter:'',linkedin:safe('linkedin'),instagram:'',facebook:'',github:safe('github')}};
