import {validateFullMocks} from './mock-validation.mjs';
// Readiness metrics use submitted first attempts, not claims of exam rank.
export function diBenchmarkSummary(sets,questions,attempts,history,bank=[],quotas=[{subject:'Logical Reasoning',questions:60},{subject:'Abstract Reasoning',questions:10},{subject:'Quantitative Aptitude',questions:40},{subject:'VARC',questions:40}]){
 const first=new Map();
 for(const a of [...attempts].sort((a,b)=>String(a.at).localeCompare(String(b.at))))if(!first.has(a.questionId))first.set(a.questionId,a);
 const rows=sets.map(s=>{const qs=questions.filter(q=>q.setId===s.id),records=qs.map(q=>first.get(q.id)),complete=qs.length===4&&records.every(Boolean)&&!!records[0].sessionId&&records.every(a=>a.sessionId===records[0].sessionId),correct=records.filter(a=>a?.correct&&a.answer!==null).length,seconds=records.reduce((t,a)=>t+(a?.seconds||0),0);return {id:s.id,complete,correct,seconds,onTime:complete&&seconds>0&&seconds<=s.targetSeconds,exposed:records.some(Boolean)};});
 const completed=rows.filter(r=>r.complete),correct=completed.reduce((n,r)=>n+r.correct,0),count=completed.length*4,accuracy=count?100*correct/count:null,onTime=completed.filter(r=>r.onTime).length;
 const mocks=validateFullMocks(history,attempts,bank,quotas);
 return {sets:sets.length,completed:completed.length,remaining:rows.filter(r=>!r.exposed).length,accuracy,onTime,wrongOrSkipped:count-correct,practiceGate:completed.length>=30&&accuracy>=95&&onTime>=27,...mocks,rows};
}
export function selectFreshDISet(sets,questions,attempts,random=Math.random){
 const seen=new Set(attempts.map(a=>a.questionId)),fresh=sets.filter(s=>{const qs=questions.filter(q=>q.setId===s.id);return qs.length===4&&qs.every(q=>!seen.has(q.id));});
 if(!fresh.length)return null;const set=fresh[Math.min(fresh.length-1,Math.floor(random()*fresh.length))];return {set,questions:questions.filter(q=>q.setId===set.id)};
}
