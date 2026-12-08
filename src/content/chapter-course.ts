import {curriculum,concepts,type Question} from './index';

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
function shuffle<T>(items:T[]){
  const result=[...items];
  for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}
  return result;
}
export const questionKey=(q:Question)=>JSON.stringify([q.prompt.trim(),q.passage||'',q.setId||'',q.diagram||null,[...q.options].map(String).sort()]);
export function buildChapterSet(bank:Question[],chapter:string,seen:Set<string>){
  const pool=shuffle(bank.filter(q=>(q.chapter===chapter||(chapter==='Series'&&q.chapter==='Number Series'))
    &&q.options.length===5&&q.options.includes(q.answer))).map(q=>({q,key:questionKey(q),family:questionFamily(q),concept:q.concept||q.type}));
  const result:Question[]=[],used=new Set<string>(),counts=new Map<string,number>(),conceptCounts=new Map<string,number>();
  let cycle:string[]=[];
  for(let i=0;i<40;i++){
    const challenge=i>=20;
    const band=i<8?'Easy':challenge?'Hard':'Medium';
    if(i%4===0)cycle=shuffle(coreSeries);
    const required=chapter==='Series'?(challenge&&i%10===9?'Unlabelled pattern discovery':cycle[i%4]):undefined;
    let best:typeof pool[number]|undefined,bestScore=Infinity;
    for(const item of pool){
      const {q,key,family,concept}=item;
      if(used.has(key)||(challenge?q.difficulty!=='Hard':q.difficulty==='Hard'))continue;
      const score=(required&&family!==required?1000000:0)
        +(counts.get(family)||0)*40+(conceptCounts.get(concept)||0)*8+(q.difficulty===band?0:25)
        +(seen.has(q.id)?500:0)+(q.source==='lesson-practice'?3:0);
      if(score<bestScore){best=item;bestScore=score}
    }
    if(!best)break;
    result.push(best.q);used.add(best.key);
    counts.set(best.family,(counts.get(best.family)||0)+1);
    conceptCounts.set(best.concept,(conceptCounts.get(best.concept)||0)+1);
    if(i===19){counts.clear();conceptCounts.clear();}
  }
  return result;
}
