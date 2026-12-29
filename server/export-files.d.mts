export function exportPathAllowed(name:string,excluded?:string[]):boolean;
export function exportFiles(root:string,excluded?:string[]):Promise<{name:string;absolute:string}[]>;
