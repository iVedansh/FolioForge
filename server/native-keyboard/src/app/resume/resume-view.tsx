import Link from 'next/link';
import data from '../../portfolio.json';
export default function ResumeView(){let url='';try{const u=new URL(String((data as Record<string,unknown>).resumeUrl||''));if(u.protocol==='https:'&&!u.username&&!u.password)url=u.href}catch{}return <main className="p-12"><Link href="/">Back to portfolio</Link><h1>Resume</h1>{url?<a href={url} rel="noopener noreferrer">View resume</a>:<p>No resume has been published.</p>}</main>}
