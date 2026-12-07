import {lrShortcutCards} from './lr-shortcuts';
import {shortcutCards} from './alphabet-shortcuts.mjs';
import formulas from './daily-formulas.json';
import verbal from './daily-verbal.json';
import shortcuts from './maths-shortcuts.json';
import {concepts,questionById,questionSets} from './index';
import {speedCards,pickCards,type BlockId,type RecallCard,type ReviewProgress} from './daily-revision.mjs';
import type {Attempt,Revision} from '../shared/store';
export {formulas,verbal};
const ar=[['Rotation','Track the orientation of each feature separately.','90° clockwise repeated four times restores orientation.'],['Reflection','Reflect across the stated axis; do not rotate.','Vertical mirror reverses left/right, not top/bottom.'],['Figure series','Track movement, count, shading and orientation independently.','Test every transition before predicting.'],['Figure analogy','Apply the same transformation from A→B to C.','Keep transformation order.'],['Figure classification','Find the exact common feature shared by four figures.','Do not rely on superficial resemblance.'],['Paper folding','Reverse folds in reverse order, mirroring each hole.','Holes on a crease may not duplicate.'],['Embedded figures','Trace required edges and angles without changing scale unless allowed.','Do not treat rotation as reflection.'],['Counting figures','Count by size and orientation systematically.','Avoid counting the same region twice.']];
export const fixedCards:RecallCard[]=[...speedCards(),...shortcutCards(),...lrShortcutCards,...shortcuts.map(s=>({id:'speed:shortcut-'+s.id,title:s.question,answer:s.answer,detail:s.solution+' · '+s.rule,block:'speed' as const})),...formulas.map(x=>({id:'formula:'+x.id,title:x.title,answer:x.formula,detail:x.example,block:'formula' as const})),...verbal.map(x=>({id:'verbal:'+x.id,title:x.title,answer:x.answer,detail:x.example,block:'verbal' as const})),...concepts.filter(c=>c.subject==='Logical Reasoning').map(c=>({id:'reason:'+c.id,title:c.chapter+' · '+c.title,answer:c.method,detail:c.trap,block:'reasoning' as const})),...ar.map(([title,answer,detail],i)=>({id:'ar:'+i,title:'Abstract · '+title,answer,detail,block:'reasoning' as const}))];
export function errorCard(id:string):RecallCard|undefined{const q=questionById.get(id);if(!q)return;const set=questionSets.find(s=>s.id===q.setId);return {id:'error:'+id,title:q.prompt,answer:String(q.answer),detail:q.solution,context:[set?.context,q.passage,q.options.map((o,i)=>String.fromCharCode(65+i)+'. '+o).join('\n')].filter(Boolean).join('\n\n'),block:'recall',questionId:id}}
export function dailyPlan(date:string,progress:Record<string,ReviewProgress>,attempts:Attempt[],revisions:Revision[]):Record<BlockId,string[]>{
 const p=(block:BlockId,count:number,salt:number)=>pickCards(fixedCards.filter(c=>c.block===block),count,date,progress,salt).map(c=>c.id);
 const speedGroups:[string,number][]=[['table-',4],['sq-',3],['cube-',2],['pow-',2],['root-',1],['cuberoot-',1],['frac-',3],['shortcut-',4]];
 const speed=speedGroups.flatMap(([prefix,count],i)=>pickCards(fixedCards.filter(c=>c.id.startsWith('speed:'+prefix)),count,date,progress,3+i).map(c=>c.id));
 const alphabet=fixedCards.filter(c=>c.id.startsWith('alphabet:'));
 const lr=fixedCards.filter(c=>c.id.startsWith('reason:')),abstract=fixedCards.filter(c=>c.id.startsWith('ar:'));
 const vocab=fixedCards.filter(c=>c.id.startsWith('verbal:')&&verbal.find(v=>'verbal:'+v.id===c.id)?.kind==='v'),grammar=fixedCards.filter(c=>c.id.startsWith('verbal:')&&verbal.find(v=>'verbal:'+v.id===c.id)?.kind==='g');
 const latest=new Map<string,Attempt>();for(const a of attempts)latest.set(a.questionId,a);
 const due=revisions.filter(r=>r.due<=date).map(r=>r.questionId);
 const missed=[...latest.values()].reverse().filter(a=>!a.correct||a.seconds>(questionById.get(a.questionId)?.expected??30)).map(a=>a.questionId);
 const errors=[...new Set([...due,...missed])].filter(id=>errorCard(id)&&(!progress['error:'+id]?.due||progress['error:'+id].due!<=date)&&progress['error:'+id]?.last!==date).slice(0,2).map(id=>'error:'+id);
 const formula=p('formula',8,7),verbalIds=[...pickCards(vocab,6,date,progress,2),...pickCards(grammar,4,date,progress,9)].map(c=>c.id),reasoning=[...pickCards(alphabet,2,date,progress,11),...pickCards(lrShortcutCards,2,date,progress,17),...pickCards(lr,2,date,progress,5),...pickCards(abstract,2,date,progress,1)].map(c=>c.id);
 const used=new Set([...speed,...formula,...verbalIds,...reasoning]);const random=pickCards(fixedCards.filter(c=>!used.has(c.id)),5-errors.length,date,progress,23).map(c=>c.id);
 return {speed,formula,verbal:verbalIds,reasoning,recall:[...errors,...random]};
}
