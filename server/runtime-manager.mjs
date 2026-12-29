import {spawn} from 'node:child_process';
import {connect} from 'node:net';
import {nativeServices} from './native-registry.mjs';
export const runtimes=Object.freeze(Object.fromEntries(Object.entries(nativeServices).map(([port,s])=>[port,s.script])));
const pending=new Map();
const failures=new Map();
export function portReady(port){return new Promise(resolve=>{const socket=connect({host:'127.0.0.1',port:Number(port)});const done=ok=>{socket.destroy();resolve(ok)};socket.setTimeout(600);socket.once('connect',()=>done(true));socket.once('error',()=>done(false));socket.once('timeout',()=>done(false));});}
export async function ensureRuntime(port){
 if(!Object.hasOwn(runtimes,port))throw Error('Unknown runtime');
 if(await portReady(port))return true;
 if(process.env.FF_LOCAL_RUNTIME==='0')return false;
 if(process.platform!=='win32'||process.env.FF_LOCAL_RUNTIME!=='1')throw Error('Start the native runtime manually on this host.');
 if((failures.get(port)||0)>Date.now())throw Error("Native runtime exited. Check dependencies and the server terminal; retry after 10 seconds.");
 if(!pending.has(port)){
  const child=spawn('cmd.exe',['/d','/c',runtimes[port]],{cwd:process.cwd(),stdio:'inherit',windowsHide:true});
  pending.set(port,child);const clear=()=>{if(pending.get(port)===child){pending.delete(port);failures.set(port,Date.now()+10000)}};child.once('error',clear);child.once('exit',clear);
 }
 return false;
}
