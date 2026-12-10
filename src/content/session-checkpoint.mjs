import {scopedStorageKey} from './storage-scope.mjs';
import {validAnnotationBook} from './reading-annotations.mjs';
// Unsubmitted work lives outside scored history, independently per study profile.
const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const nonnegative=x=>Number.isFinite(x)&&x>=0;
const answer=x=>typeof x==='string'||typeof x==='number'&&Number.isFinite(x);
export const checkpointKey=profile=>scopedStorageKey('prepatlas.session.v1.'+profile);
export function questionFingerprint(q){
 const raw=JSON.stringify([q.id,q.prompt,q.options,q.answer,q.solution,q.passage,q.passageTitle,q.setId,q.diagram,q.chapter,q.expected]);
 let hash=2166136261;for(let i=0;i<raw.length;i++){hash^=raw.charCodeAt(i);hash=Math.imul(hash,16777619)}return (hash>>>0).toString(16);
}
export function questionRefs(questions){return questions.map(q=>({id:q.id,version:questionFingerprint(q)}))}
export function validCheckpoint(d){
 if(!object(d)||d.schema!==1||!['practice','revision','cet'].includes(d.kind)||typeof d.id!=='string'||!d.id||!Array.isArray(d.questions)||!d.questions.length||!d.questions.every(q=>object(q)&&typeof q.id==='string'&&typeof q.version==='string')||new Set(d.questions.map(q=>q.id)).size!==d.questions.length||!Number.isInteger(d.index)||d.index<0||d.index>=d.questions.length||!nonnegative(d.elapsed)||!nonnegative(d.savedAt))return false;
 if(!object(d.answers)||!object(d.times)||!object(d.scratch)||!object(d.marked)||!Object.values(d.answers).every(answer)||!Object.values(d.times).every(nonnegative)||!Object.values(d.scratch).every(x=>typeof x==='string')||!Object.values(d.marked).every(x=>typeof x==='boolean'))return false;
 const ids=new Set(d.questions.map(q=>q.id));if([...Object.keys(d.answers),...Object.keys(d.times),...Object.keys(d.marked)].some(id=>!ids.has(id)))return false;
 if(typeof d.mode!=='string'||typeof d.chapter!=='string'||typeof d.tag!=='boolean'||!nonnegative(d.deadline)||!nonnegative(d.duration)||!nonnegative(d.reused))return false;
 if(d.visited!==undefined&&(!object(d.visited)||(d.kind!=='cet'&&!(d.kind==='practice'&&d.mode==='Untimed chapter practice'))||Object.entries(d.visited).some(([id,v])=>!ids.has(id)||typeof v!=='boolean')))return false;
 if(d.pending!==undefined&&(!object(d.pending)||(d.kind!=='cet'&&!(d.kind==='practice'&&d.mode==='Untimed chapter practice'))||d.pending.id!==d.questions[d.index].id||!(d.pending.value===null||answer(d.pending.value))))return false;
 if(d.guesses!==undefined&&(!object(d.guesses)||d.kind!=='cet'||Object.entries(d.guesses).some(([id,v])=>!ids.has(id)||typeof v!=='boolean')))return false;
 if(d.readingAnnotations!==undefined&&(!validAnnotationBook(d.readingAnnotations,true)||d.kind!=='cet'))return false;
 return d.kind!=='cet'||d.duration>0&&d.deadline>0;
}
export function resolveCheckpoint(d,bank){
 if(!validCheckpoint(d))return null;
 const questions=d.questions.map(ref=>bank.get(ref.id));
 if(questions.some((q,i)=>!q||questionFingerprint(q)!==d.questions[i].version))return null;
 if(questions.some(q=>Object.hasOwn(d.answers,q.id)&&!q.options.includes(d.answers[q.id])))return null;
 if(d.pending&&d.pending.value!==null&&!questions[d.index].options.includes(d.pending.value))return null;
 return questions;
}
export function readCheckpoint(storage,profile){try{const raw=storage.getItem(checkpointKey(profile));if(raw===null)return null;const d=JSON.parse(raw);return validCheckpoint(d)?{draft:d,invalid:false}:{draft:null,invalid:true}}catch{return {draft:null,invalid:true}}}
export function saveCheckpoint(storage,profile,d){if(!validCheckpoint(d))throw Error('Invalid checkpoint');storage.setItem(checkpointKey(profile),JSON.stringify(d))}
export function clearCheckpoint(storage,profile){storage.removeItem(checkpointKey(profile))}
export function checkpointStatus(d,bank,committed,now=Date.now()){
 if(committed.has(d.id))return 'submitted';
 if(!resolveCheckpoint(d,bank))return 'changed';
 if(d.kind==='cet'&&d.deadline<=now)return 'expired';
 return 'ready';
}
