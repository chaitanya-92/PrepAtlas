import {storage,scoped} from '../account/sync';
import {questionById,type Question} from './index';
export type PaperRow=[string,string,number,number,number,number,string,string[],number,string];
const cacheKey=(profile:string)=>'prepatlas.reviewed-papers.v1.'+profile;
function validRow(row:unknown):row is PaperRow{
 if(!Array.isArray(row)||row.length!==10)return false;
 const [id,ch,y,s,n,p,stem,options,a,solution]=row;
 return typeof id==='string'&&/^pdf-\d{4}-s\d+-\d+-\d+$/.test(id)&&typeof ch==='string'&&!!ch&&[y,s,n,p].every(Number.isInteger)&&y>=2017&&y<=2026&&s>0&&n>0&&p>0&&typeof stem==='string'&&!!stem.trim()&&Array.isArray(options)&&options.length===5&&options.every(x=>typeof x==='string'&&!!x.trim())&&new Set(options.map(x=>x.trim().toLowerCase())).size===5&&Number.isInteger(a)&&a>=0&&a<5&&typeof solution==='string'&&!!solution.trim();
}
function partFor(ch:string,stem:string,id:string){
 if(id==='pdf-2025-s6-9-1')return 'Problems on Ages';
 if(id==='pdf-2026-s3-22-1')return 'Combinations';
 // Infer series families only from distinctive stem format; keep unclear records in the parent mixed pool.
 if(ch==='Series'){
  const body=stem.split(/\n/).at(-1)||stem;
  if(/(?:[A-Z]{2,}\s*,\s*){2,}/.test(body))return 'Alphabet Series';
  if(/(?:[A-Z]\d|\d[A-Z])/.test(body))return 'Alphanumeric Series';
  if(/(?:\d[,\s]+){3}/.test(body))return 'Number Series';
 }
 return undefined;
}
export function rowQuestion(row:PaperRow):Question{
 const [id,chapter,year,slot,number,page,prompt,options,a,solution]=row;
 return {id,chapter,paperTopic:partFor(chapter,prompt,id),paper:{year,slot,number,page,provenance:year===2023?'Provider-labelled memory-based paper':'Provider-supplied paper'},type:'PDF past-paper question',difficulty:'Hard',prompt,options,answer:options[a],solution,expected:45,source:'private-paper',reviewStatus:'independent-paper-review'};
}
export function readPaperRows(profile:string):PaperRow[]{try{const v=JSON.parse(storage.getItem(cacheKey(profile))||'[]');return Array.isArray(v)?v.filter(validRow):[]}catch{return []}}
export function registerPaperQuestions(profile:string){
 const qs=readPaperRows(profile).map(rowQuestion);for(const q of qs)questionById.set(q.id,q);return qs;
}
export function savePaperRows(profile:string,raw:unknown,hosted=false){
 if(!Array.isArray(raw)||raw.some(x=>!validRow(x)))throw Error('Private paper bank has an invalid record.');
 const combined=new Map(readPaperRows(profile).map(q=>[q[0],q]));
 for(const row of raw as PaperRow[]){const prev=combined.get(row[0]);if(hosted){combined.set(row[0],row);continue}if(prev&&JSON.stringify(prev.slice(1,9))!==JSON.stringify(row.slice(1,9)))continue;combined.set(row[0],prev||row);}
 const result=[...combined.values()];storage.setItem(cacheKey(profile),JSON.stringify(result));registerPaperQuestions(profile);return result;
}
// Use an existing local archive automatically, without needing to choose a file.
export async function syncLocalPaperRows(profile:string){
 if(typeof indexedDB==='undefined')return;
 const archive=await new Promise<any>((resolve,reject)=>{const r=indexedDB.open('prepatlas-private-pyq',1);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains('local'))r.result.createObjectStore('local')};r.onerror=()=>reject(r.error);r.onsuccess=()=>{const db=r.result;const q=db.transaction('local').objectStore('local').get(scoped('private-pyq-v1:'+profile));q.onsuccess=()=>{resolve(q.result);db.close()};q.onerror=()=>{reject(q.error);db.close()}}});
 if(!archive||!Array.isArray(archive.questions)||!Array.isArray(archive.papers))return;
 const papers=new Map<string,any>(archive.papers.map((p:any)=>[p.id,p]));const rows:PaperRow[]=[];
 for(const q of archive.questions){const p=papers.get(q.paper);if(!p||q.status!=='solved-review')continue;const row=[q.id,q.chapter,p.year,p.slot,q.number,q.page,q.prompt,q.options,q.reviewedAnswerIndex,q.reviewedSolution];if(validRow(row))rows.push(row);}
 savePaperRows(profile,rows);
}
