// Readiness is descriptive, never a rank or percentile prediction.
export function lrReadiness(bank,attempts,history){
 const ids=new Set(bank.map(q=>q.id)),eligible=history.filter(r=>r.mode.startsWith('LR mastery · Unseen 60-question')&&r.reused===0&&r.sections.some(s=>s.subject==='Logical Reasoning'&&s.total===60)).sort((a,b)=>a.at.localeCompare(b.at)).slice(-5);
 const scores=eligible.map(r=>({at:r.at,correct:r.sections.find(s=>s.subject==='Logical Reasoning').correct,seconds:r.seconds}));
 const recent=scores.slice(-3),average=recent.length?recent.reduce((s,r)=>s+r.correct,0)/recent.length:null,target=average===null?45:Math.min(60,Math.max(45,Math.ceil(average)+2));
 const seen=new Set(attempts.filter(a=>ids.has(a.questionId)).map(a=>a.questionId));
 return {scores,average,target,seen:seen.size,total:ids.size,stage:recent.length<3?'Insufficient evidence':recent.every(r=>r.correct===60&&r.seconds<=2640)?'Training target demonstrated':average>=55?'Near target':'Building mastery'};
}
export function recurringLR(bank,attempts){
 const byId=new Map(bank.map(q=>[q.id,q])),groups=new Map();
 for(const a of attempts){const q=byId.get(a.questionId);if(!q)continue;const id=q.concept||'unclassified',s=groups.get(id)||{id,wrong:0,skipped:0,slow:0,questions:new Set(),sessions:new Set()};if(a.answer==null)s.skipped++;else if(!a.correct)s.wrong++;else if(a.seconds>q.expected)s.slow++;else continue;s.questions.add(q.id);s.sessions.add(a.sessionId||a.at);groups.set(id,s);}
 return [...groups.values()].filter(s=>s.sessions.size>=2).map(s=>({id:s.id,wrong:s.wrong,skipped:s.skipped,slow:s.slow,distinct:s.questions.size,sessions:s.sessions.size})).sort((a,b)=>b.wrong+b.skipped+b.slow-a.wrong-a.skipped-a.slow);
}
export function strategyReview(questions,records,seconds,budget){const map=new Map(records.map(a=>[a.questionId,a])),slow=questions.filter(q=>(map.get(q.id)?.seconds||0)>q.expected),missed=slow.filter(q=>!map.get(q.id)?.correct),skipped=records.filter(a=>a.answer==null).length;return {slow:slow.length,slowMissed:missed.length,slowMissedSeconds:missed.reduce((s,q)=>s+(map.get(q.id)?.seconds||0),0),skipped,remaining:Math.max(0,budget-seconds)};}
