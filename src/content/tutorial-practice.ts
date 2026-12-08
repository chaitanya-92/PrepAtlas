import {questions,type Question} from './index';
import {questionKey} from './chapter-course';

export const groupedChapters=new Set(['Reading Comprehension','Data Interpretation','Puzzles']);
const stimulus=(q:Question)=>q.setId?'set:'+q.setId:q.passage?'passage:'+q.passage:'item:'+q.id;
const originalGroups=new Map<string,Set<string>>();
for(const q of questions){
  if(!q.setId&&!q.passage)continue;
  const key=stimulus(q),ids=originalGroups.get(key)??new Set<string>();
  ids.add(q.id);originalGroups.set(key,ids);
}

// Pack intact groups to the requested count, preserving each group's source order.
export function buildTutorialSet(bank:Question[],chapter:string,concept:string|undefined,seen:Set<string>,limit:number){
  const groups=new Map<string,Question[]>(),ids=new Set<string>();
  for(const q of bank){
    if((q.chapter!==chapter&&!(chapter==='Series'&&q.chapter==='Number Series'))||ids.has(q.id))continue;
    ids.add(q.id);
    const key=stimulus(q),rows=groups.get(key)??[];
    rows.push(q);groups.set(key,rows);
  }
  const used=new Set<string>();
  const candidates=[...groups.entries()].filter(([key,rows])=>{
    if(rows.length>limit||(concept&&!rows.some(q=>q.concept===concept)))return false;
    if(originalGroups.has(key)&&originalGroups.get(key)!.size!==rows.length)return false;
    const keys=rows.map(questionKey);
    if(keys.some(k=>used.has(k))||new Set(keys).size!==keys.length)return false;
    keys.forEach(k=>used.add(k));return true;
  }).map(([,rows])=>({rows,order:Math.random(),cost:
    (rows[0].source==='tutorial-recall'?10000:0)+
    (rows.some(q=>seen.has(q.id))?20:0)+
    (groupedChapters.has(chapter)&&rows.length===1?100:0)}))
    .sort((a,b)=>a.cost-b.cost||a.order-b.order);
  const packs=new Map<number,Question[][]>([[0,[]]]);
  for(const {rows} of candidates){
    for(const [size,pack] of [...packs]){
      const next=size+rows.length;
      if(next<=limit&&!packs.has(next))packs.set(next,[...pack,rows]);
    }
    if(packs.has(limit))break;
  }
  const pack=packs.get(Math.max(...packs.keys()))!;
  return pack.map(rows=>({rows,roll:Math.random(),hard:rows.filter(q=>q.difficulty==='Hard').length/rows.length}))
    .sort((a,b)=>a.hard-b.hard||a.roll-b.roll).flatMap(group=>group.rows);
}
