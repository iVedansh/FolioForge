export function repositoryProject(repo:{html_url:string;name?:string;description?:string|null;language?:string|null;topics?:string[]}):Record<string,string>;
export function mergeProjects(existing:Record<string,string>[],incoming:Record<string,string>[]):Record<string,string>[];
