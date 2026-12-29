export function projectLink(v) {
 const match=String(v||'').match(/(?:https?:\/\/|(?:www\.)?github\.com\/)[^\s<>"']+/i);
 if(!match)return '';
 try {const u=new URL(match[0].replace(/[.,;)\]]+$/,'').replace(/^(?!https?:\/\/)/i,'https://'));return ['http:','https:'].includes(u.protocol)?u.href:''}catch{return ''}
}
export function projectPresentation(p={}) {
 const href=projectLink(p.link)||projectLink(p.title)||projectLink(p.description);
 let title=String(p.title||'').trim();
 if(/^(?:(?:github|live|demo|link|website|repository)\s*:\s*)?(?:https?:\/\/|github\.com\/)/i.test(title)){
  try{title=decodeURIComponent(new URL(href).pathname.split('/').filter(Boolean).pop()||'Project').replace(/[-_]+/g,' ')}catch{title='Project'}
 }
 return {title:title||'Project',href};
}
