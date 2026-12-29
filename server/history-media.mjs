import {createHash} from 'node:crypto';
const prefix='ff-media:';
export function packHistory(versions){
 const media={};
 const packed=versions.map(v=>({...v,data:mapImages(v.data,image=>{
  if(!image.startsWith('data:image/jpeg;base64,'))return image;
  const key=createHash('sha256').update(image).digest('hex');media[key]=image;return prefix+key;
 })}));
 return {versions:packed,historyMedia:media};
}
function mapImages(data,fn){const out={...data};for(const field of ['projects','certifications'])if(Array.isArray(data[field]))out[field]=data[field].map(row=>typeof row.image==='string'?{...row,image:fn(row.image)}:row);return out;}
export function unpackHistory(versions=[],media={}){return versions.map(v=>({...v,data:mapImages(v.data,image=>{if(!image.startsWith(prefix))return image;const value=media[image.slice(prefix.length)];if(typeof value!=='string')throw Error('Missing history media');return value;})}));}
export function publicDraft(doc){const item=typeof doc.toObject==='function'?doc.toObject():doc;const {historyMedia,owner,...rest}=item;return {...rest,versions:unpackHistory(rest.versions,historyMedia)};}
