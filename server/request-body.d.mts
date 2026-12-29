export class InputError extends Error { status:number; constructor(status:number,message:string); }
export function readJson(req:Request,limit:number):Promise<Record<string,unknown>>;
