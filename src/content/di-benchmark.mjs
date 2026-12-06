// Readiness metrics use submitted first attempts, not claims of exam rank.
export function diBenchmarkSummary(sets,questions,attempts,history){
 const first=new Map();
 for(const a of [...attempts].sort((a,b)=>String(a.at).localeCompare(String(b.at))))if(!first.has(a.questionId))first.set(a.questionId,a);
 const rows=sets.map(s=>{const qs=questions.filter(q=>q.setId===s.id),records=qs.map(q=>first.get(q.id)),complete=qs.length===4&&records.every(Boolean)&&!!records[0].sessionId&&records.every(a=>a.sessionId===records[0].sessionId),correct=records.filter(a=>a?.correct&&a.answer!==null).length,seconds=records.reduce((t,a)=>t+(a?.seconds||0),0);return {id:s.id,complete,correct,seconds,onTime:complete&&seconds>0&&seconds<=s.targetSeconds,exposed:records.some(Boolean)};});
 const completed=rows.filter(r=>r.complete),correct=completed.reduce((n,r)=>n+r.correct,0),count=completed.length*4,accuracy=count?100*correct/count:null,onTime=completed.filter(r=>r.onTime).length;
 const mocks=history.filter(r=>r.mode==='Full mock').slice(-5),valid=mocks.filter(r=>r.reused===0&&r.seconds<=7200&&r.seconds>0&&r.sections.reduce((n,s)=>n+s.total,0)===150&&r.sections.some(s=>s.subject==='Quantitative Aptitude'&&s.total===40)),perfect=valid.filter(r=>r.sections.every(s=>s.correct===s.total)).length,qaPerfect=valid.filter(r=>r.sections.some(s=>s.subject==='Quantitative Aptitude'&&s.correct===40)).length;
 return {sets:sets.length,completed:completed.length,remaining:rows.filter(r=>!r.exposed).length,accuracy,onTime,wrongOrSkipped:count-correct,practiceGate:completed.length>=30&&accuracy>=95&&onTime>=27,fullMocks:mocks.length,validMocks:valid.length,perfectMocks:perfect,qaPerfect,fullGate:valid.length===5&&perfect===5,rows};
}
export function selectFreshDISet(sets,questions,attempts,random=Math.random){
 const seen=new Set(attempts.map(a=>a.questionId)),fresh=sets.filter(s=>{const qs=questions.filter(q=>q.setId===s.id);return qs.length===4&&qs.every(q=>!seen.has(q.id));});
 if(!fresh.length)return null;const set=fresh[Math.min(fresh.length-1,Math.floor(random()*fresh.length))];return {set,questions:questions.filter(q=>q.setId===set.id)};
}
