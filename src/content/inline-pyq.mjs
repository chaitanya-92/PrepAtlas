import bundled from './lr/inline-pyq-data.json' with {type:'json'};
export const inlinePYQKey=profile=>'prepatlas.inline-pyq.v1.'+profile;
export function validateInline(q,v){
 if(!q||!v||typeof v.prompt!=='string'||!v.prompt.trim()||v.prompt.length>20000||
 !Array.isArray(v.options)||v.options.length!==5||v.options.some(x=>typeof x!=='string'||!x.trim()||x.length>4000)||
 new Set(v.options.map(x=>x.trim().toLowerCase())).size!==5||
 !/^[A-E]$/.test(v.answer)||v.answer!==q.answer||
 v.options.every((x,i)=>x.trim()===String.fromCharCode(65+i)))return null;
 if(v.context!==undefined&&(typeof v.context!=='string'||v.context.length>30000))return null;
 return {prompt:v.prompt.trim(),options:v.options.map(x=>x.trim()),answer:v.answer,...(v.context?.trim()?{context:v.context.trim()}:{})};
}
export function inlineContent(q,local={}){
 return validateInline(q,local[q.id])||validateInline(q,bundled[q.id]);
}
export function importInlineData(raw,bank,previous={}){
 const data=JSON.parse(raw);
 if(!data||typeof data!=='object'||Array.isArray(data))throw Error('Expected a JSON object keyed by PYQ reference ID.');
 const next={...previous};let count=0;
 for(const [id,v] of Object.entries(data)){
  const q=bank.get(id);
  if(!q||q.source!=='reported-pyq-practice'||q.reviewStatus!=='reference-agrees'||!validateInline(q,v))throw Error('Invalid question, choices or answer key: '+id);
  next[id]=validateInline(q,v);count++;
 }
 if(!count)throw Error('No questions to import.');
 return {next,count};
}
export function readInlineData(storage,profile){
 try{const v=JSON.parse(storage.getItem(inlinePYQKey(profile))||'{}');return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch{return {}}
}
