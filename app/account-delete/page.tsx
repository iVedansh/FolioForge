'use client';
import Link from 'next/link';
import {useEffect,useState} from 'react';
import {signOut,signIn} from 'next-auth/react';
type Identity={owner:string;email?:string|null;method:'google'|'credentials';verified:boolean;expiresAt:number};
const key='ff-delete-expected-owner';
export default function AccountDelete(){
 const [identity,setIdentity]=useState<Identity|null>(null),[confirmation,setConfirmation]=useState(''),[password,setPassword]=useState(''),[error,setError]=useState(''),[busy,setBusy]=useState(false),[loading,setLoading]=useState(true),[mismatch,setMismatch]=useState(false);
 useEffect(()=>{
  const controller=new AbortController();
  let timer:ReturnType<typeof setTimeout>|undefined;
  fetch('/api/account-delete',{cache:'no-store',signal:controller.signal}).then(async r=>{
   const d=await r.json();if(!r.ok)throw Error(d.error);
   const expected=sessionStorage.getItem(key);
   if(expected&&expected!==d.owner){setMismatch(true);setError('You selected a different Google account. Return to the workspace and start again.');return;}
   sessionStorage.setItem(key,d.owner);setIdentity(d);
   if(d.verified)timer=setTimeout(()=>setIdentity(old=>old?{...old,verified:false}:old),Math.max(0,d.expiresAt-Date.now()));
  }).catch(e=>{if(!controller.signal.aborted)setError(String(e.message||e))}).finally(()=>{if(!controller.signal.aborted)setLoading(false)});
  return()=>{controller.abort();clearTimeout(timer)};
 },[]);
 const ready=!!identity&&!mismatch&&(identity.method==='google'?identity.verified:password.length>0)&&confirmation==='DELETE';
 return <main className="ff-delete-account"><section className="ff-delete-card">
 <Link href="/" onClick={()=>sessionStorage.removeItem(key)}>← Back to workspace</Link>
 <div className="ff-delete-kicker">ACCOUNT SETTINGS / SECURITY</div><h1>Delete your account</h1><p>This permanently removes your saved portfolios, profile and saved resume. Download anything you want to keep first. You can sign up again with the same email or Google account, but your deleted data cannot be recovered.</p>
 {loading&&<p role="status">Checking your identity…</p>}
 {identity?.method==='google'&&!mismatch&&<div className="ff-delete-identity">{identity.verified?<p role="status">✓ Identity verified with Google. Type DELETE below to continue.</p>:<><p>Confirm your identity using the same Google account.</p><button disabled={busy} onClick={()=>{setBusy(true);signIn('google',{callbackUrl:'/account-delete'},{prompt:'login'}).catch(()=>{setError('Google sign-in failed. Try again.');setBusy(false)})}}>Verify with Google</button></>}</div>}
 {identity&&!mismatch&&<form onSubmit={async e=>{e.preventDefault();if(!ready||busy)return;setBusy(true);setError('');try{const r=await fetch('/api/account-delete',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({confirmation,password,expectedOwner:identity.owner})});const d=await r.json();if(!r.ok)throw Error(d.error);sessionStorage.removeItem(key);try{localStorage.removeItem('ff-workspace-v1:'+identity.owner);if(identity.email)localStorage.removeItem('ff-workspace-v1:'+identity.email)}catch{}await signOut({callbackUrl:'/'});}catch(e){setError(e instanceof Error?e.message:'Deletion failed');}finally{setBusy(false);}}}>
 {identity.method==='credentials'&&<label>Current password<input type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)}/></label>}
 <label>Type DELETE to confirm<input placeholder="DELETE" autoComplete="off" value={confirmation} onChange={e=>setConfirmation(e.target.value)}/></label>
 <button disabled={!ready||busy} type="submit">{busy?'Please wait…':'Permanently delete account'}</button><Link className="ff-delete-cancel" href="/" onClick={()=>sessionStorage.removeItem(key)}>Cancel and return to workspace</Link></form>}
 {error&&<p role="alert">{error}</p>}</section></main>
}
