export function publicUrl(value) {try {const u=new URL(String(value||''));return u.protocol==='https:'&&!u.username&&!u.password?u.href:''}catch{return ''}}
export function resumeLink(d={}) {return publicUrl(d.resumeUrl)}
export function resumeMarkup(d={}) {const u=resumeLink(d);return u?`<aside style="position:relative;z-index:5;padding:24px;text-align:center"><a style="color:inherit;text-decoration:underline" href="${u.replace(/&/g,'&amp;').replace(/"/g,'&quot;')}" target="_blank" rel="noopener noreferrer">View resume</a></aside>`:''}
export function metadataFor(d={}) {
 const tidy=(v,n)=>String(v??'').replace(/\s+/g,' ').trim().slice(0,n);
 const title=tidy(d.seoTitle,120)||tidy([d.name,d.role].filter(Boolean).join(' | '),120)||'Portfolio';
 const description=tidy(d.seoDescription,320)||tidy(d.tagline||d.bio,320)||'Professional portfolio';
 const canonical=publicUrl(d.canonicalUrl);return {title,description,robots:{index:d.allowIndex!==false,follow:d.allowIndex!==false},...(canonical?{alternates:{canonical}}:{}),openGraph:{title,description,type:'website'},twitter:{card:'summary',title,description}};
}
export function exportFilename(d={}) {return (String(d.name||'portfolio').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,64)||'portfolio')+'-portfolio.zip';}
export function applyMetadata(html,d={}) {
 const m=metadataFor(d), esc=v=>v.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
 const tags=`<meta name="robots" content="${m.robots.index?'index,follow':'noindex,nofollow'}">${m.alternates?`<link rel="canonical" href="${esc(m.alternates.canonical)}">`: ''}<title>${esc(m.title)}</title><meta name="description" content="${esc(m.description)}"><meta property="og:title" content="${esc(m.title)}"><meta property="og:description" content="${esc(m.description)}"><meta property="og:type" content="website"><meta name="twitter:card" content="summary"><meta name="twitter:title" content="${esc(m.title)}"><meta name="twitter:description" content="${esc(m.description)}">`;
 return html.replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi,'').replace(/<meta\b[^>]*name=["']robots["'][^>]*>/gi,'').replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi,'').replace(/<meta\b[^>]*(?:name|property)=["'](?:description|og:title|og:description|og:type|twitter:card|twitter:title|twitter:description)["'][^>]*>/gi,'').replace(/<\/head>/i,()=>tags+'</head>');
}
