export class InputError extends Error {
  constructor(status,message){super(message);this.status=status;}
}
export async function readJson(req,limit){
  const length=req.headers.get('content-length');
  if(length!==null && Number(length)>limit) throw new InputError(413,'Input too large');
  if(!req.body) throw new InputError(400,'JSON body required');
  const reader=req.body.getReader(); const decoder=new TextDecoder('utf-8',{fatal:true}); let size=0,raw='';
  try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>limit){void reader.cancel().catch(()=>{});throw new InputError(413,'Input too large');}raw+=decoder.decode(value,{stream:true});}raw+=decoder.decode();const data=JSON.parse(raw);if(!data||typeof data!=='object'||Array.isArray(data))throw new Error('Expected object');return data;}
  catch(e){if(e instanceof InputError)throw e;throw new InputError(400,'Invalid JSON body');}finally{reader.releaseLock();}
}
