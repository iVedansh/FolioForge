// Legacy dynamic editor payload; field-specific typing requires a separate schema migration.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Data=Record<string,any>;
export type Draft={_id:string,data:Data,updatedAt:string,versions?:{at:string,data:Data}[]};
export function api(url:string,method?:string,data?:unknown,expected?:string):Promise<Response>;
