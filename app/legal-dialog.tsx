'use client';
import {useEffect,useRef} from 'react';
import Privacy from './privacy/page';
import Terms from './terms/page';
export default function LegalDialog({kind,close}:{kind:string,close:()=>void}){
 const ref=useRef<HTMLDialogElement>(null),scroll=useRef<HTMLDivElement>(null);
 const privacy=kind==='privacy', title=privacy?'Privacy Policy':'Terms & Conditions';
 const sections=privacy?['Information stored','Exports','Control']:['Content and ownership','Use of exports'];
 useEffect(()=>{const d=ref.current;if(kind&&!d?.open)d?.showModal();if(!kind&&d?.open)d.close();if(scroll.current)scroll.current.scrollTop=0},[kind]);
 return <dialog ref={ref} className="legal-dialog ff-legal" aria-label={title} onCancel={close} onClick={e=>{if(e.target===ref.current)close()}}><div className="legal-bar"><div><strong>FolioForge. <span>/ LEGAL</span></strong><small>Legal Hub › {title}</small></div><button className="ff-icon-close" onClick={close} aria-label="Close legal document">×</button></div><div className="ff-legal-layout"><aside className="ff-legal-nav"><small>LEGAL DOCUMENTS</small><strong>{title}</strong>{sections.map((s,i)=><button key={s} onClick={()=>scroll.current?.querySelectorAll('h2')[i]?.scrollIntoView({block:'start'})}>{i+1}. {s}</button>)}<small>Draft · Pre-launch review</small></aside><div ref={scroll} className="legal-scroll"><div className="ff-legal-meta">LEGAL HUB · VERSION 1.0 (DRAFT)</div>{privacy?<Privacy/>:<Terms/>}</div></div></dialog>
}
