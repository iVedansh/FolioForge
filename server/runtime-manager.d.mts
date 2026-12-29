export const runtimes: Readonly<Record<string,string>>;
export function portReady(port:string):Promise<boolean>;
export function ensureRuntime(port:string):Promise<boolean>;
