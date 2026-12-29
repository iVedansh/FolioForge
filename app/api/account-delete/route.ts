import {getServerSession} from 'next-auth';
import {authOptions} from '../../../server/auth';
import {connect,LocalUser,Portfolio,AccountProfile,DeletedAccount} from '../../../server/db';
import {verifyPassword} from '../../../server/password';
import {limit,ipKey} from '../../../server/account';
import {sameOrigin,jsonContentType} from '../../../server/api-guards.mjs';
import {readJson,InputError} from '../../../server/request-body.mjs';
import {deletionAuthorized} from '../../../server/deletion-policy.mjs';
import mongoose from 'mongoose';
export const runtime='nodejs';
const reply=(error:string,status:number)=>Response.json({error},{status,headers:{'Cache-Control':'no-store'}});
export async function GET(){
 const session=await getServerSession(authOptions) as {owner?:string;authenticatedAt?:number;user?:{email?:string|null}}|null;
 const owner=session?.owner;
 if(!owner)return reply('Sign in required',401);
 const method=owner.startsWith('google:')?'google':owner.startsWith('credentials:')?'credentials':null;
 if(!method)return reply('Unsupported account',403);
 return Response.json({owner,method,email:session?.user?.email||null,verified:method==='google'&&deletionAuthorized({owner,authenticatedAt:session?.authenticatedAt}),expiresAt:method==='google'?(session?.authenticatedAt||0)+300000:0},{headers:{'Cache-Control':'no-store'}});
}
export async function POST(req:Request){
 try {
  if(process.env.NODE_ENV!=='production'&&process.env.FF_ENABLE_ACCOUNT_DELETION!=='true')return reply('Account deletion requires a replica set and FF_ENABLE_ACCOUNT_DELETION=true',503);
  if(!sameOrigin(req,process.env.NEXTAUTH_URL))return reply('Invalid origin',403);
  if(!jsonContentType(req.headers))return reply('JSON required',415);
  const session=await getServerSession(authOptions) as {owner?:string;authenticatedAt?:number}|null;
  const owner=session?.owner;if(!owner)return reply('Sign in required',401);
  const body=await readJson(req,4096);if(body.expectedOwner!==owner)return reply('Account changed. Return to the workspace and start again.',403);if(body.confirmation!=='DELETE')return reply('Type DELETE to confirm',400);
  if(!await limit('delete-ip',ipKey(req.headers),10)||!await limit('delete-owner',owner,5))return reply('Try again later',429);
  await connect();let passwordVerified=false;let passwordHash:string|undefined;
  if(owner.startsWith('credentials:')){const user=await LocalUser.findById(owner.slice(12));if(user&&typeof body.password==='string'&&body.password.length<=128){passwordHash=user.passwordHash;passwordVerified=await verifyPassword(body.password,passwordHash!);}}
  if(!deletionAuthorized({owner,authenticatedAt:session?.authenticatedAt,passwordVerified}))return reply('Confirm your password or sign in again before deleting',403);
  const dbSession=await mongoose.startSession();
  try{await dbSession.withTransaction(async()=>{
   if(owner.startsWith('credentials:')){const removed=await LocalUser.deleteOne({_id:owner.slice(12),passwordHash},{session:dbSession});if(removed.deletedCount!==1)throw Error('Account changed');}
   await DeletedAccount.updateOne({_id:owner},{$min:{deletedAt:new Date()}},{upsert:true,session:dbSession});
   await Portfolio.deleteMany({owner},{session:dbSession});await AccountProfile.deleteMany({owner},{session:dbSession});
  });}finally{await dbSession.endSession();}
  return Response.json({ok:true},{headers:{'Cache-Control':'no-store'}});
 }catch(e){if(e instanceof InputError)return reply(e.message,e.status);return reply('Account deletion unavailable; contact support before retrying',503);}
}
