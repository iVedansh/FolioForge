// Only editor-supported fields may leave the server. Custom section text is intentional.
const fields={projects:['title','description','link','technologies','image','github','live'],experience:['role','company','employment type','dates','description'],education:['degree','institution','dates','description'],certifications:['title','issuer','date','credential ID','link','image']};
export function publicExportData(data){
 const result={...data};
 for(const [group,keys] of Object.entries(fields))result[group]=(data[group]||[]).map(row=>Object.fromEntries(keys.filter(k=>Object.hasOwn(row,k)).map(k=>[k,row[k]])));
 return result;
}
