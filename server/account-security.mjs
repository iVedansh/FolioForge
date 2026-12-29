import {createHash,randomBytes} from 'node:crypto';
import {isIP} from 'node:net';
export const digest=value=>createHash('sha256').update(value).digest('hex');
export const newToken=()=>randomBytes(32).toString('hex');
export const validToken=value=>typeof value==='string'&&/^[a-f0-9]{64}$/.test(value);
export function clientKey(headers, trustedHeader){
 const value=trustedHeader && headers.get(trustedHeader)?.trim();
 return value && isIP(value) ? value : 'unknown';
}
export function rateBucket(scope,key,windowMs,now=Date.now()){
 const end=(Math.floor(now/windowMs)+1)*windowMs;
 return {id:digest(scope+'\0'+key+'\0'+end),expiresAt:new Date(end)};
}
export function accountLink(base,action,token){
 const url=new URL('/account-access',base);url.searchParams.set('action',action);url.hash=token;return url.toString();
}

// Explicit opt-out permits a closed beta; production defaults to verification.
export function requiresVerification(flag,environment){return flag==='false'?false:flag==='true'||environment==='production';}
