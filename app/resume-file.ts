export async function extractFile(file: File): Promise<string> {
 if(file.size>10*1024*1024) throw Error('Choose a file under 10 MB.');
 const ext=file.name.split('.').pop()?.toLowerCase();
 if(ext==='txt') return (await file.text()).slice(0,60000);
 if(ext==='docx') {const mammoth=await import('mammoth');return (await mammoth.extractRawText({arrayBuffer:await file.arrayBuffer()})).value.slice(0,60000);}
 if(ext==='pdf') {const pdf=await import('pdfjs-dist');pdf.GlobalWorkerOptions.workerSrc=new URL('pdfjs-dist/build/pdf.worker.min.mjs',import.meta.url).toString();const doc=await pdf.getDocument({data:await file.arrayBuffer(),isEvalSupported:false}).promise;try{if(doc.numPages>40)throw Error('Choose a resume with at most 40 pages.');const pages=[];for(let i=1;i<=doc.numPages;i++){const page=await doc.getPage(i);const content=await page.getTextContent();pages.push(content.items.map(item=>'str' in item?item.str+(item.hasEOL?'\n':' '):'').join(''));}const text=pages.join('\n').trim();if(!text)throw Error('This PDF has no selectable text. Use a text-based PDF or DOCX.');return text.slice(0,60000);}finally{await doc.destroy();}}
 throw Error('Choose PDF, DOCX or TXT.');
}
