export const nativeTemplates:Readonly<Record<string,string>>;
export const nativeServices:Readonly<Record<string,{directory:string;script:string;meta:string;data:string}>>;
export function isNative(t:string):boolean;
export function resolveOrigins(config?:Record<string,string|undefined>,local?:boolean):Record<string,string>;
export function configuredOrigins():Record<string,string>;
