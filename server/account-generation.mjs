import {createHash} from 'node:crypto';
export async function resolveGoogleOwner(owner,isDeleted){
 for(let i=0;i<1000;i++){
  if(!await isDeleted(owner))return owner;
  owner='google:g:'+createHash('sha256').update(owner).digest('hex');
 }
 throw Error('Account generation limit reached');
}
