import {nextReview} from './daily-revision.mjs';
// Self-assessment is separate from scored questions and the existing fixed 60-minute plan.
export function memoryCards(chapters){return chapters.flatMap(c=>[{id:c.id+':rule',subject:c.subject,chapter:c.chapter,kind:'Application',prompt:c.prompt,answer:c.answer,cue:c.cue,steps:c.steps},{id:c.id+':trap',subject:c.subject,chapter:c.chapter,kind:'Trap check',prompt:c.trapPrompt,answer:c.trapAnswer,cue:c.cue,steps:c.steps}])}
export function memoryQueue(cards,progress,date,scope='due'){
 const list=cards.filter(c=>{const p=progress[c.id];if(scope==='all')return true;if(scope==='new')return !p;return !!p?.due&&p.due<=date&&p.last!==date});
 return list.slice().sort((a,b)=>{const x=progress[a.id]?.due||'9999-12-31',y=progress[b.id]?.due||'9999-12-31';return x.localeCompare(y)});
}
export function assessMemory(progress,id,correct,date){const old=progress[id];if(old?.last===date||old?.due===null||old?.due&&old.due>date)return progress;return {...progress,[id]:nextReview(old,correct,date)}}
