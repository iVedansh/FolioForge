import {readdir} from 'node:fs/promises';
import path from 'node:path';
const excludedDirs=new Set(['node_modules','dist','build','.next','.git','.turbo','.cache','coverage','docs','logs','backups']);
export function exportPathAllowed(name, excluded=[]){
 const parts=name.split('/');
 if(parts.some(p=>!p||p==='.'||p==='..'||p.includes('\\')||p.includes(':')))return false;
 if(excluded.includes(name))return false;
 return !parts.some(p=>{const s=p.toLowerCase();return excludedDirs.has(s)||s.startsWith('.env')||s==='.npmrc'||s==='.netrc'||s==='.git-credentials'||/\.(pdf|docx?|sqlite3?|db|log|bak|dump)$/i.test(s)||/\.(pem|key|p12|pfx)$/i.test(s);});
}
export async function exportFiles(root,excluded=[]){
 const files=[];
 async function walk(dir,prefix=''){
  for(const entry of await readdir(dir,{withFileTypes:true})){
   const name=prefix+entry.name;
   if(!exportPathAllowed(name,excluded)||entry.isSymbolicLink())continue;
   const absolute=path.join(dir,entry.name);
   if(entry.isDirectory())await walk(absolute,name+'/');
   else if(entry.isFile())files.push({name,absolute});
  }
 }
 await walk(root);return files.sort((a,b)=>a.name.localeCompare(b.name));
}
