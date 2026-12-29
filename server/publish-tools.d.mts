export function metadataFor(d?:Record<string,unknown>):{title:string;description:string;robots:{index:boolean;follow:boolean};alternates?:{canonical:string};openGraph:{title:string;description:string;type:string};twitter:{card:string;title:string;description:string}};
export function exportFilename(d?:Record<string,unknown>):string;
export function applyMetadata(html:string,d?:Record<string,unknown>):string;

export function publicUrl(value:unknown):string;
export function resumeLink(d?:Record<string,unknown>):string;
export function resumeMarkup(d?:Record<string,unknown>):string;
