export function jsonContentType(headers){return (headers.get('content-type')||'').split(';',1)[0].trim().toLowerCase()==='application/json';}
export function sameOrigin(req,base){try{return req.headers.get('origin')===new URL(base||req.url).origin;}catch{return false;}}
export function validApiPath(parts){if(!Array.isArray(parts))return false;const [action,id]=parts;return action==='portfolios'?(parts.length===1||parts.length===2):action==='runtime'?parts.length===2&&!!id:['resume','profile','preview','export'].includes(action)&&parts.length===1;}
