import {curriculum,concepts,questions,questionSets,type Question} from './index';
import {buildMasteryPack,masteryStimulus} from './chapter-mastery.mjs';

// Enrichment remains addressable from saved progress and the optional learning view.
export const extensions=new Set(['Routes and Networks','Games and Tournaments','Binary Logic']);
export const coreCurriculum=curriculum.map(s=>({...s,chapters:s.chapters.filter(c=>!extensions.has(c))}));
const byConcept=new Map(concepts.map(c=>[c.id,c]));
export const coreSeries=['Number Series','Alphabet Series','Alphanumeric Series','Continuous Pattern Series'];
export function questionFamily(q:Question){
  const part=byConcept.get(q.concept||'')?.part||q.type;
  if(q.chapter==='Number Series'||(q.chapter==='Series'&&part==='Advanced layered series'&&q.options.every(option=>Number.isFinite(Number(option)))))return 'Number Series';
  return part;
}
export const questionKey=(q:Question)=>JSON.stringify([q.prompt.trim(),q.passage||'',q.setId||'',q.diagram||null,[...q.options].map(String).sort()]);
const setsById=new Map(questionSets.map(s=>[s.id,s]));
// Different generated sets with the same clue/answer format are reinforcement, not new patterns.
export function reasoningSetFamily(q:Question){
  const set=q.setId?setsById.get(q.setId):undefined;
  return (q.chapter||'')+'|'+(set?.title||q.type).replace(/\s*[·–—-]\s*\d+\s*$/,'').replace(/\s+\d+\s*$/,'').trim().toLowerCase();
}
const completeGroups=new Map<string,Set<string>>();
for(const q of questions){
  if(!q.setId&&!q.passage)continue;
  const key=masteryStimulus(q),group=completeGroups.get(key)||new Set<string>();
  group.add(q.id);completeGroups.set(key,group);
}
export function chapterMastery(bank:Question[],chapter:string,seen:Set<string>,allowFallback=false){
  const pool=bank.filter(q=>q.chapter===chapter||(chapter==='Series'&&q.chapter==='Number Series'));
  return buildMasteryPack(pool,{seen,completeGroups,allowFallback,setFamily:curriculum[0].chapters.includes(chapter)?reasoningSetFamily:undefined,family:q=>chapter==='Series'?questionFamily(q):(byConcept.get(q.concept||'')?.part||q.concept||q.type)});
}
export function buildChapterSet(bank:Question[],chapter:string,seen:Set<string>){
  return chapterMastery(bank,chapter,seen).rows;
}
