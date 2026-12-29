'use client';
import {useRef,useState} from 'react';
export default function ResumeUpload({mode,busy,onFile}:{mode:'resume'|'linkedin',busy:boolean,onFile:(file:File)=>Promise<void>}){
 const input=useRef<HTMLInputElement>(null);const [drag,setDrag]=useState(false);const [name,setName]=useState('');
 const choose=(file?:File)=>{if(!file||busy)return;setName(file.name);void onFile(file)};
 return <div className="ff-dropzone" data-drag={drag} onDragOver={e=>{e.preventDefault();if(!busy)setDrag(true)}} onDragLeave={()=>setDrag(false)} onDrop={e=>{e.preventDefault();setDrag(false);choose(e.dataTransfer.files[0])}}>
 <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 4h16l10 10v29H12zM28 4v11h10M24 35V21m-6 6 6-6 6 6"/></svg>
 <strong>Drag &amp; drop your {mode==='linkedin'?'LinkedIn PDF':'resume'} here</strong><p>{mode==='linkedin'?'PDF':'PDF, DOCX or TXT'} · Up to 10 MB</p>
 <input ref={input} hidden type="file" accept={mode==='linkedin'?'.pdf':'.pdf,.docx,.txt'} disabled={busy} onChange={e=>{choose(e.target.files?.[0]);e.target.value=''}}/>
 <button type="button" className="ff-browse" disabled={busy} onClick={()=>input.current?.click()}>↑ Browse files</button>
 <div className="ff-file-types">{(mode==='linkedin'?['LinkedIn PDF']:['PDF','DOCX','TXT']).map(t=><span key={t}>{t}</span>)}</div>{name&&<small role="status">Selected: {name}</small>}
 </div>
}
