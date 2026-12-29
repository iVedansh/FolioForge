export function moveEntry<T>(rows:T[],index:number,direction:number):T[];
export function reviewPortfolio(data:Record<string,any>):{section:string,message:string}[];
export function filterTemplates(templates:string[],query:string,category:string):string[];
export function recommendTemplates(data:Record<string,any>,available:string[]):{template:string,reason:string}[];
