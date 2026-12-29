export function deletionAuthorized({owner,authenticatedAt,now=Date.now(),passwordVerified=false}) {
 if(typeof owner!=='string') return false;
 if(owner.startsWith('credentials:')) return passwordVerified===true;
 return owner.startsWith('google:') && Number.isFinite(authenticatedAt) && authenticatedAt<=now && now-authenticatedAt<=300000;
}
