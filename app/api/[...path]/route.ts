import {publicExportData} from '../../../server/export-privacy.mjs';
import {jsonContentType,sameOrigin,validApiPath} from '../../../server/api-guards.mjs';
import {exportFiles} from '../../../server/export-files.mjs';
import {packHistory,unpackHistory,publicDraft} from '../../../server/history-media.mjs';
import {isNative,nativeTemplates,nativeServices,configuredOrigins} from '../../../server/native-registry.mjs';
import {readJson,InputError} from "../../../server/request-body.mjs";
import {ensureRuntime} from "../../../server/runtime-manager.mjs";
import {metadataFor,resumeLink,resumeMarkup,applyMetadata,exportFilename} from "../../../server/publish-tools.mjs";
import {getServerSession} from 'next-auth';
import {authOptions} from '../../../server/auth';
import {connect,Portfolio,AccountProfile,DeletedAccount} from '../../../server/db';
import {portfolioSchema} from '../../../server/schema';
import {page,originalLicenses} from '../../../server/render.mjs';
import * as archiver from 'archiver';
import mongoose from 'mongoose';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
type ZipArchiveLike = {
 on(event:'data',listener:(chunk:Buffer)=>void):ZipArchiveLike;
 on(event:'end',listener:()=>void):ZipArchiveLike;
 on(event:'error'|'warning',listener:(error:Error)=>void):ZipArchiveLike;
 file(filePath:string,options:{name:string}):ZipArchiveLike;
 append(value:string|Buffer,options:{name:string}):ZipArchiveLike;
 finalize():Promise<void>;
};
const ZipArchive=(archiver as unknown as {ZipArchive:new(options?:{zlib?:{level?:number}})=>ZipArchiveLike}).ZipArchive;
export const runtime='nodejs';
const json=(v:unknown,status=200)=>Response.json(v,{status,headers:{'Cache-Control':'no-store'}});
async function handler(req:Request,{params}:{params:Promise<{path:string[]}>}){try{
 const session=await getServerSession(authOptions);const owner=(session as {owner?:string}|null)?.owner;if(!owner)return json({error:'Sign in required'},401);
 const parts=(await params).path;if(!validApiPath(parts))return json({error:'Not found'},404);const [action,id]=parts;
 if(req.method!=='GET'&&!sameOrigin(req,process.env.NEXTAUTH_URL))return json({error:'Invalid origin'},403);
 if(req.method==='POST'||req.method==='PUT'){if(!jsonContentType(req.headers))return json({error:'JSON required'},415);}
 const transactional=req.method!=='GET'&&['portfolios','profile','resume'].includes(action)&&(process.env.NODE_ENV==='production'||process.env.FF_ENABLE_ACCOUNT_DELETION==='true');
 const cachedBody=transactional&&(req.method==='POST'||req.method==='PUT')?await readJson(req,action==='profile'?12000:1000000):undefined;
 const execute=async()=>{
 const input=async()=>{return portfolioSchema.parse(cachedBody??await readJson(req,1000000));};
 if(action==='runtime'&&req.method==='POST'){try{const origin=configuredOrigins()[id||''];if(!origin||!origin.startsWith('http://127.0.0.1:'))return json({error:'Local runtime unavailable'},503);return json({ready:await ensureRuntime(id||'')})}catch(e){return json({error:e instanceof Error?e.message:'Runtime unavailable'},503)}}
 if(action==='resume'){await connect();if(req.method==='DELETE'){await AccountProfile.updateOne({owner},{$unset:{resume:1}});return json({deleted:true})}if(req.method==='GET')return json((await AccountProfile.findOne({owner}).lean() as {resume?:unknown}|null)?.resume||null);if(req.method==='PUT'){const data=await input();await AccountProfile.findOneAndUpdate({owner},{$set:{resume:data},$setOnInsert:{details:{}}},{upsert:true});return json(data)}return json({error:'Method not allowed'},405);}
 if(action==='profile'){
 await connect();
 if(req.method==='GET')return json((await AccountProfile.findOne({owner}).lean() as {details?:unknown}|null)?.details||{});
 if(req.method==='PUT'){const body=cachedBody??await readJson(req,12000);const details:Record<string,string>={};for(const k of ['name','age','profession','field','specialization','purpose']){if(typeof body[k]==='string')details[k]=(body[k] as string).trim().slice(0,500)}if(details.age&&(!/^\d{1,3}$/.test(details.age)||Number(details.age)>120||Number(details.age)<1))return json({error:'Enter a valid age or leave blank'},400);await AccountProfile.findOneAndUpdate({owner},{$set:{details}},{upsert:true});return json(details);}
 return json({error:'Method not allowed'},405);}
 if(action==='preview' &&req.method==='POST')return json({html:page(await input())});
 if(action==='export'&&req.method==='POST'){const data=publicExportData(await input());const zip=new ZipArchive({zlib:{level:6}});const chunks:Buffer[]=[];const done=new Promise<Buffer>((resolve,reject)=>{zip.on('data',c=>chunks.push(Buffer.from(c)));zip.on('end',()=>resolve(Buffer.concat(chunks)));zip.on('error',reject);zip.on('warning',reject)});if(isNative(data.template)){const service=nativeServices[nativeTemplates[data.template]];const dir=path.join(process.cwd(),'server',service.directory);const metaFile=service.meta;for(const file of await exportFiles(dir,[metaFile,'src/portfolio.json','portfolio.json']))zip.file(file.absolute,{name:file.name});const original=await readFile(path.join(dir,metaFile),'utf8');const meta=metadataFor(data);const updated=metaFile==='index.html'?applyMetadata(original,data).replace("</body>",resumeMarkup(data)+"</body>"):original.replace(/export const metadata=\{[^\n]*\};\s*/,'')+'\nexport const metadata = '+JSON.stringify(meta)+';\n';const resume=resumeLink(data);const withResume=resume&&metaFile!=='index.html'?updated.replace("</body>",`<aside style={{position:"relative",zIndex:5,padding:24,textAlign:"center"}}><a href={${JSON.stringify(resume)}} target="_blank" rel="noopener noreferrer">View resume</a></aside></body>`):updated;zip.append(withResume,{name:metaFile});zip.append(JSON.stringify(data,null,2),{name:service.data});zip.append(data.template==='Original Keyboard'?'Run pnpm install --frozen-lockfile, then pnpm dev. No FolioForge credentials required.':'Run npm ci, then npm run dev. Original runtime; no FolioForge credentials required.',{name:'README-FolioForge.txt'});}else zip.append(page(data),{name:'index.html'});if(!isNative(data.template))zip.append(JSON.stringify(data,null,2),{name:'portfolio.json'});if(!isNative(data.template))zip.append('Open index.html using a local HTTP server. WebGL Studio and 3D Keyboard require internet for Three.js. No FolioForge account or database required.',{name:'README.txt'});const license=(originalLicenses as Record<string,string>)[data.template];if(license)zip.append(license,{name:'LICENSE.txt'});if(data.template==='WebGL Studio')zip.append(await readFile(path.join(process.cwd(),'server/LICENSE-WebGL-Studio.txt')),{name:'LICENSE-WebGL-Studio.txt'});await zip.finalize();const archiveBuffer=await done;if(!archiveBuffer.length)throw new Error('ZIP export produced an empty archive.');return new Response(new Uint8Array(archiveBuffer),{headers:{'Content-Type':'application/zip','Content-Disposition':'attachment; filename="'+exportFilename(data)+'"','Cache-Control':'no-store'}});}
 if(action!=='portfolios')return json({error:'Not found'},404);await connect();
 if(!id&&req.method==='GET')return json(await Portfolio.find({owner}).select('_id updatedAt data.name data.role data.template').sort({updatedAt:-1}).limit(100).lean());
 if(!id&&req.method==='POST'){const data=await input();if(await Portfolio.countDocuments({owner})>=100)return json({error:'Portfolio limit reached'},409);return json(await Portfolio.create({owner,data}),201);}
 if(!id||!mongoose.isValidObjectId(id))return json({error:'Not found'},404);const filter={_id:id,owner};
 if(req.method==='GET'){const item=await Portfolio.findOne(filter).select('-owner').lean();return item?json(publicDraft(item)):json({error:'Not found'},404);}
 if(req.method==='DELETE'){const item=await Portfolio.findOneAndDelete(filter);return json({deleted:!!item},item?200:404);}
 if(req.method==='PUT'){const data=await input();const expected=req.headers.get('if-match');if(!expected)return json({error:'Reload draft before saving (missing revision).'},428);const stamp=new Date(expected);if(!Number.isFinite(stamp.getTime()))return json({error:'Invalid revision'},400);const old=await Portfolio.findOne(filter);if(!old)return json({error:'Not found'},404);if(new Date(old.updatedAt).getTime()!==stamp.getTime())return json({error:'Draft changed in another tab. Copy your edits before reopening the latest draft.'},409);const automatic=new URL(req.url).searchParams.get("autosave")==="1";const last=old.versions?.[old.versions.length-1];const checkpoint=!automatic||!last||Date.now()-new Date(last.at).getTime()>=300000;const nextStamp=new Date(Math.max(Date.now(),stamp.getTime()+1));const update=checkpoint?{$set:{data,updatedAt:nextStamp,...packHistory([...unpackHistory(old.versions,old.historyMedia),{at:new Date(),data:old.data}].slice(-10))}}:{$set:{data,updatedAt:nextStamp}};const item=await Portfolio.findOneAndUpdate({...filter,updatedAt:stamp},update,{returnDocument:'after',timestamps:false});return item?json(publicDraft(item)):json({error:'Draft changed in another tab. Copy your edits before reopening the latest draft.'},409);}
 return json({error:'Method not allowed'},405);
 };
 if(transactional){await connect();mongoose.set('transactionAsyncLocalStorage',true);return await mongoose.connection.transaction(async()=>{const fence=await DeletedAccount.findOneAndUpdate({_id:owner},{$inc:{writeFence:1}},{upsert:true,returnDocument:'after'});if(fence.deletedAt)return json({error:'Account deleted'},401);return execute();});}return await execute();
 }catch(e){if(e instanceof InputError)return json({error:e.message},e.status);console.error('API error',e);if(e instanceof Error && (e.name==='MongooseServerSelectionError'||e.name==='MongoServerSelectionError'||['ETIMEOUT','ECONNREFUSED','ENOTFOUND'].includes(String((e as Error & {code?:string}).code))))return json({error:'Database connection unavailable. Check Atlas network access and connectivity, then retry.'},503);return json({error:e instanceof Error && e.name==='ZodError'?'Invalid portfolio fields.':'Server could not process the request. Check the server terminal.'},e instanceof Error&&e.name==='ZodError'?400:500);}}
export {handler as GET,handler as POST,handler as PUT,handler as DELETE};
