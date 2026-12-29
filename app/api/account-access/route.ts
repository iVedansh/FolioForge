import {jsonContentType,sameOrigin} from '../../../server/api-guards.mjs';
import {z} from 'zod';
import {connect,LocalUser} from '../../../server/db';
import {limit,ipKey,sendAccountLink,mailConfigured} from '../../../server/account';
import {digest,validToken} from '../../../server/account-security.mjs';
import {hashPassword} from '../../../server/password';
import {readJson,InputError} from '../../../server/request-body.mjs';
export const runtime='nodejs';
export async function POST(req:Request){
 try{
 if(!sameOrigin(req,process.env.NEXTAUTH_URL))return Response.json({error:'Invalid origin'},{status:403});
 if(!jsonContentType(req.headers))return Response.json({error:'JSON required'},{status:415});
 const body=await readJson(req,4096);const ip=ipKey(req.headers);
 if(!await limit('account-access-ip',ip,15,3600000))return Response.json({error:'Try again later'},{status:429});
 if(body.action==='request-reset'||body.action==='request-verify'){
 const email=z.string().trim().email().max(254).parse(body.email).toLowerCase();
 if(!mailConfigured())return Response.json({error:'Email delivery unavailable'},{status:503});
 if(await limit('account-mail',email,3,3600000)){try{await sendAccountLink(email,body.action==='request-reset'?'reset':'verify')}catch{ /* generic response avoids exposing account existence */ }}
 return Response.json({ok:true});
 }
 if(!validToken(body.token))return Response.json({error:'Invalid or expired link'},{status:400});
 await connect();const hash=digest(body.token);const now=new Date();let result;
 if(body.action==='verify')result=await LocalUser.updateOne({verificationHash:hash,verificationExpires:{$gt:now}},{$set:{emailVerifiedAt:now},$unset:{verificationHash:1,verificationExpires:1}});
 else if(body.action==='reset'){
 const password=z.string().min(8).max(128).parse(body.password);
 result=await LocalUser.updateOne({resetHash:hash,resetExpires:{$gt:now}},{$set:{passwordHash:await hashPassword(password)},$inc:{sessionVersion:1},$unset:{resetHash:1,resetExpires:1}});
 }else return Response.json({error:'Invalid action'},{status:400});
 return result.modifiedCount===1?Response.json({ok:true}):Response.json({error:'Invalid or expired link'},{status:400});
 }catch(e){if(e instanceof InputError)return Response.json({error:e.message},{status:e.status});if(e instanceof z.ZodError)return Response.json({error:'Invalid input'},{status:400});return Response.json({error:'Account service unavailable'},{status:503});}
}
