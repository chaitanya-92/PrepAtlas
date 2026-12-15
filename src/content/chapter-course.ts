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
// Advanced tracks can use prerequisite drills from their own category.
// Never borrow another chapter's paper, reserve or progress record.
export function reasoningPracticePool(rows:Question[],pool:Question[],chapter:string,part?:string){
  if(!part||chapter==='Series'||!curriculum[0].chapters.includes(chapter))return rows;
  const advanced=part.startsWith('Advanced ')||part==='Fully interconnected puzzles';
  const broad=!['Analogy','Classification','Coding-Decoding'].includes(chapter);
  const related:Record<string,string[]>={
    'Letter Coding':['Direct Letter Coding','Progressive position shifts','Alternating position shifts'],
    'Analogy Fundamentals':['Word Analogy','Number Analogy','Alphabet Analogy'],
    'Number Analogy':['Paired operations','Quadratic number analogies','Cubic number analogies'],
    'Advanced rule analogies':['Number analogy','Alphabet Analogy','Paired operations'],
    'Advanced invariant classification':['Choosing the Odd Numeral','Choosing the Odd Letter Group','Choosing the Odd Numeral Pair or Group'],
    'Advanced reversible and conditional coding':['Letter coding','Letter Coding','Direct Letter Coding']
  };
  if(!advanced&&!related[part])return rows;
  const exact=new Set(rows.map(x=>x.id));
  return rows.concat(pool.filter(q=>{
    if(exact.has(q.id)||q.chapter!==chapter||q.paper||q.pyq||q.setId)return false;
    const skill=questionFamily(q);
    if(related[part]?.some(x=>skill===x||q.type===x))return true;
    return advanced&&broad&&(skill===chapter||q.source==='chapter-original'||q.id.startsWith('lr-drill-'));
  }));
}
export function chapterMastery(bank:Question[],chapter:string,seen:Set<string>,allowFallback=false){
  const pool=bank.filter(q=>q.chapter===chapter||(chapter==='Series'&&q.chapter==='Number Series'));
  const reasoning=curriculum[0].chapters.includes(chapter);
  return buildMasteryPack(pool,{seen,completeGroups,allowFallback,reasoning,setFamily:reasoning?reasoningSetFamily:undefined,family:q=>chapter==='Series'?questionFamily(q):(byConcept.get(q.concept||'')?.part||q.concept||q.type)});
}
export function buildChapterSet(bank:Question[],chapter:string,seen:Set<string>){
  return chapterMastery(bank,chapter,seen).rows;
}
