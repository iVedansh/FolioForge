export function digest(value:string):string;
export function newToken():string;
export function validToken(value:unknown):value is string;
export function clientKey(headers:Headers,trustedHeader?:string):string;
export function rateBucket(scope:string,key:string,windowMs:number,now?:number):{id:string,expiresAt:Date};
export function accountLink(base:string,action:string,token:string):string;

export function requiresVerification(flag?:string,environment?:string):boolean;
