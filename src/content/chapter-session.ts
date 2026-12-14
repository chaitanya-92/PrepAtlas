import type {Question} from './index';
import {masteryBand,masteryStimulus,practicePYQ} from './chapter-mastery.mjs';
import type {Attempt} from '../shared/store';

export type SessionMode='Mastery mix'|'CET level'|'Retry mistakes'|'Full bank';
export function chapterProgress(pool:Question[],attempts:Attempt[]){
 const ids=new Set(pool.map(q=>q.id)),last=new Map<string,Attempt>();
 for(const a of attempts){
  if(!ids.has(a.questionId)||a.answer==null)continue;
  const previous=last.get(a.questionId);
  if(!previous||a.at>=previous.at)last.set(a.questionId,a);
 }
 const missed=new Set([...last.values()].filter(a=>!a.correct).map(a=>a.questionId));
 return {attempted:last.size,missed,last};
}
// Filter whole sets together and keep their original question order.
export function chapterDrill(pool:Question[],mode:SessionMode,progress:ReturnType<typeof chapterProgress>,difficulty:string,type:string){
 const groups=new Map<string,Question[]>();
 for(const q of pool){
  const key=masteryStimulus(q);
  if(!groups.has(key))groups.set(key,[]);
  groups.get(key)!.push(q);
 }
 const selected=[...groups.values()].filter(group=>group.some(q=>
  (mode!=='CET level'||masteryBand(q)==='C')&&
  (mode!=='Retry mistakes'||progress.missed.has(q.id))&&
  (difficulty==='All levels'||difficulty===q.difficulty)&&
  (type==='All types'||type===q.type)));
 const priority=(group:Question[])=>Number(group.every(q=>progress.last.has(q.id)))*2+Number(!group.some(practicePYQ));
 return selected.sort((a,b)=>priority(a)-priority(b));
}
export function limitGroups(groups:Question[][],limit:number){
 const rows:Question[]=[];
 for(const group of groups){
  if(rows.length+group.length<=limit)rows.push(...group);
  if(rows.length===limit)break;
 }
 return rows.length?rows:groups[0]||[];
}
