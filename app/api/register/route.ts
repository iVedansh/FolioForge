import {jsonContentType,sameOrigin} from '../../../server/api-guards.mjs';
import {readJson,InputError} from "../../../server/request-body.mjs";
import {connect,LocalUser} from '../../../server/db';
import {hashPassword} from '../../../server/password';
import {limit,ipKey,verificationRequired,mailConfigured,sendAccountLink} from '../../../server/account';
import {z} from 'zod';
export const runtime='nodejs';
export async function POST(req:Request){try{
if(!sameOrigin(req,process.env.NEXTAUTH_URL))return Response.json({error:'Invalid origin'},{status:403});
if(!jsonContentType(req.headers))return Response.json({error:'JSON required'},{status:415});const body=await readJson(req,4096);
const d=z.object({name:z.string().trim().min(2).max(100),email:z.string().trim().email().max(254),password:z.string().min(8).max(128),terms:z.literal(true)}).parse(body);const email=d.email.toLowerCase();
if(!await limit('register-ip',ipKey(req.headers),5,3600000)||!await limit('register-email',email,3,3600000))return Response.json({error:'Try again later'},{status:429});
if(verificationRequired()&&!mailConfigured())return Response.json({error:'Email registration temporarily unavailable'},{status:503});await connect();const passwordHash=await hashPassword(d.password);let created=true;try{await LocalUser.create({name:d.name,email,passwordHash})}catch(e){if((e as {code?:number}).code!==11000)throw e;created=false;}if(created&&verificationRequired()){try{await sendAccountLink(email,'verify')}catch{return Response.json({ok:true,verificationRequired:true},{status:201})}}return Response.json({ok:true,verificationRequired:verificationRequired()},{status:201});
}catch(e){if(e instanceof InputError)return Response.json({error:e.message},{status:e.status});if(e instanceof z.ZodError)return Response.json({error:'Invalid registration details'},{status:400});return Response.json({error:'Registration temporarily unavailable'},{status:503})}}
