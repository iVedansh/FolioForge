import 'server-only';
import {connect,AuthRate,LocalUser} from './db';
import {clientKey,rateBucket,digest,newToken,accountLink,requiresVerification} from './account-security.mjs';
export const verificationRequired=()=>requiresVerification(process.env.FF_REQUIRE_EMAIL_VERIFICATION,process.env.NODE_ENV);
export const mailConfigured=()=>Boolean(process.env.FF_RESEND_API_KEY&&process.env.FF_MAIL_FROM&&process.env.NEXTAUTH_URL);
export async function limit(scope:string,key:string,max:number,windowMs=600000){
 if(process.env.NODE_ENV==='production' && !/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\/?$/.test(process.env.NEXTAUTH_URL||'') && (key==='unknown'||key.startsWith('unknown|'))) return false;
 await connect();const {id,expiresAt}=rateBucket(scope,key,windowMs);
 let row;try{row=await AuthRate.findOneAndUpdate({_id:id},{$inc:{count:1},$setOnInsert:{expiresAt}},{upsert:true,returnDocument:'after'});}catch(e){if((e as {code?:number}).code!==11000)throw e;row=await AuthRate.findOneAndUpdate({_id:id},{$inc:{count:1}},{returnDocument:'after'});}
 return Boolean(row&&row.count<=max);
}
export function ipKey(headers:Headers){return clientKey(headers,process.env.FF_TRUSTED_IP_HEADER)}
export async function sendAccountLink(email:string,action:'verify'|'reset'){
 if(!mailConfigured())throw Error('Email delivery is not configured');
 const base=process.env.NEXTAUTH_URL!;if(process.env.NODE_ENV==='production'&&!base.startsWith('https://'))throw Error('HTTPS required');
 const token=newToken(),hash=digest(token),expires=new Date(Date.now()+(action==='verify'?86400000:1800000));
 const filter=action==='verify'?{email,emailVerifiedAt:null}:{email};
 const fields=action==='verify'?{verificationHash:hash,verificationExpires:expires}:{resetHash:hash,resetExpires:expires};
 const user=await LocalUser.findOneAndUpdate(filter,{$set:fields});if(!user)return;
 const link=accountLink(base,action,token);
 const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+process.env.FF_RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:process.env.FF_MAIL_FROM,to:[email],subject:action==='verify'?'Verify your FolioForge email':'Reset your FolioForge password',text:'Open this link to continue: '+link+'\nIf you did not request this, ignore this email.'}),signal:AbortSignal.timeout(10000)});
 if(!response.ok)throw Error('Email delivery failed');
}
