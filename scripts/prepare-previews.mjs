// Warm HTML and initial scripts without creating WebGL contexts.
const ports=[3016,3018,3019,3020];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function warm(port){
 const origin=`http://127.0.0.1:${port}`;
 for(let i=0;i<90;i++){
  try{const response=await fetch(origin,{signal:AbortSignal.timeout(45000)});if(!response.ok)throw Error(String(response.status));const html=await response.text();
   const urls=[...html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/gi)].map(m=>new URL(m[1],origin)).filter(u=>u.origin===origin);
   for(const url of new Set(urls.map(u=>u.href))){try{const r=await fetch(url,{signal:AbortSignal.timeout(20000)});await r.arrayBuffer()}catch{}}
   console.log(`Preview ${port}: HTML prepared`);return true;
  }catch{await sleep(2000)}
 }
 console.error(`Preview ${port}: preparation timed out`);return false;
}
// Sequential warming avoids simultaneous compilation spikes.
for(const port of ports)if(!await warm(port))process.exitCode=1;
