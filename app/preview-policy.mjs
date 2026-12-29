// Only runtimes with reactive content support can receive live data.
export function canUpdateLive(a,b){return a.origin===b.origin&&['3019','3020'].includes(a.port)}
export function previewOrigin(port){return ['3016','3018','3019','3020'].includes(String(port))?`http://127.0.0.1:${port}`:null}
