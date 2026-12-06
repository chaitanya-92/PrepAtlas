// Transparent training heuristics, not a rank predictor or official chapter weights.
export const policy={foundation:10,standard:20,weak:30,accuracy:95,onTime:90,minWeakSample:5,theoryMinutes:10,practiceMinutes:2};
const dayMs=86400000;
export const indiaDay=(now=Date.now())=>new Date(now+19800000).toISOString().slice(0,10);
export function countdown(date,time,now=Date.now()){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(date||''))return null;
 const start=Date.parse(date+'T00:00:00+05:30');
 if(!Number.isFinite(start)||indiaDay(start)!==date)return null;
 const days=Math.round((Date.parse(date)-Date.parse(indiaDay(now)))/dayMs);
 const timed=/^([01]\d|2[0-3]):[0-5]\d$/.test(time||'');
 const end=timed?Date.parse(date+'T'+time+':00+05:30'):start;
 return {days:Math.max(0,days),calendarDays:days,seconds:Math.max(0,Math.ceil((end-now)/1000)),timed,passed:timed?now>=end:days<0};
}
export function availableToday(goal,studied,stopTime,now=Date.now()){
 const target=Math.max(0,Math.floor(goal-studied/60));if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(stopTime||''))return target;
 const stop=Date.parse(indiaDay(now)+'T'+stopTime+':00+05:30');return Math.min(target,Math.max(0,Math.floor((stop-now)/60000)));
}
export function preparationBudget(date,goal,studied,stopTime,now=Date.now()){const c=countdown(date,'',now);return c&&c.days===0?0:availableToday(goal,studied,stopTime,now);}
export function horizon(date,now,goal,studied,stopTime=''){
 const c=countdown(date,'',now);if(!c)return null;
 const days=c.days,remainingToday=days>0?availableToday(goal,studied,stopTime,now):0;
 const minutes=remainingToday+Math.max(0,days-1)*goal;
 const reserveDays=days>=7?Math.min(14,Math.floor(days*.2)):days>=3?1:0;
 const reserveMinutes=Math.min(minutes,reserveDays*goal);
 return {days,remainingToday,minutes,reserveDays,reserveMinutes,foundationMinutes:minutes-reserveMinutes,phase:days===0?'Exam day / past date':days<=7?'Final consolidation':days<=21?'Timed practice and consolidation':'Coverage + timed practice'};
}
export function measureConcepts(concepts,questions,attempts,completed,recall,book){
 const cById=new Map(concepts.map(c=>[c.id,c])),qById=new Map(),linked=new Map(),first=new Map(),latest=new Map();
 for(const q of questions){if(!qById.has(q.id))qById.set(q.id,q);if(!cById.has(q.concept))continue;const c=cById.get(q.concept);if(q.subject!==c.subject||q.chapter!==c.chapter)continue;const a=linked.get(c.id)||new Map();a.set(q.id,q);linked.set(c.id,a);}
 for(const a of [...attempts].sort((a,b)=>String(a.at).localeCompare(String(b.at)))){if(!qById.has(a.questionId))continue;if(!first.has(a.questionId))first.set(a.questionId,a);latest.set(a.questionId,a);}
 const done=new Set(completed);
 return concepts.map(c=>{
  const qs=[...(linked.get(c.id)?.values()||[])],exposed=qs.filter(q=>first.has(q.id)),answered=exposed.filter(q=>first.get(q.id).answer!==null),correct=answered.filter(q=>first.get(q.id).correct),onTime=correct.filter(q=>{const a=first.get(q.id);return a.seconds>0&&a.seconds<=q.expected}),n=exposed.length;
  const accuracy=n?100*correct.length/n:null,pace=n?100*onTime.length/n:null;
  const weak=n>=policy.minWeakSample&&(accuracy<90||pace<75);
  const target=weak?policy.weak:policy.standard;
  const read=done.has(c.id),recalled=recall[c.id]?.lastCorrect===true;
  const unresolved=exposed.filter(q=>{const a=latest.get(q.id);return !a.correct||a.answer===null||a.seconds>q.expected||a.seconds<=0}).length;
  const good=n>=target&&accuracy>=policy.accuracy&&pace>=policy.onTime&&read&&recalled&&unresolved===0;
  const remaining=Math.max(0,target-n),unseen=qs.length-n,available=Math.min(remaining,unseen),gap=remaining-available;
  const estimate=(read?0:policy.theoryMinutes)+remaining*policy.practiceMinutes+unresolved*2+(recalled?0:2);
  const score=(read?0:25)+(recalled?0:10)+(weak?35:0)+Math.min(20,remaining)+Math.min(10,unresolved);
  return {...c,read,recalled,seen:n,answered:answered.length,correct:correct.length,accuracy,pace,weak,target,remaining,unseen,available,gap,bank:qs.length,unresolved,good,estimate,score,bookAttempted:Math.max(0,book[c.id]?.attempted||0)};
 });
}
export function subjectSummary(rows,sections,curriculum,questions){
 return sections.map(s=>{const rs=rows.filter(r=>r.subject===s.subject),planned=curriculum.find(c=>c.title===s.subject)?.chapters||[];const missing=planned.filter(ch=>!rs.some(r=>r.chapter===ch));const bank=new Set(questions.filter(q=>q.subject===s.subject).map(q=>q.id)).size;
 return {...s,concepts:rs.length,read:rs.filter(r=>r.read).length,ready:rs.filter(r=>r.good).length,missing,bank,target:rs.reduce((n,r)=>n+r.target,0),seen:rs.reduce((n,r)=>n+r.seen,0),remaining:rs.reduce((n,r)=>n+r.remaining,0),gap:rs.reduce((n,r)=>n+r.gap,0),estimate:rs.reduce((n,r)=>n+r.estimate,0),unresolved:rs.reduce((n,r)=>n+r.unresolved,0)};});
}
export function ranked(rows,subject){return rows.filter(r=>!r.good&&(!subject||r.subject===subject)).sort((a,b)=>b.score-a.score||a.number.localeCompare(b.number)||a.id.localeCompare(b.id));}
export function questionGoal(minutes,phase){return Math.max(0,Math.floor(minutes*(phase==='Final consolidation'?.7:phase==='Timed practice and consolidation'?.6:.5)/policy.practiceMinutes));}
export function dailyTargets(rows,minutes,phase){let budget=questionGoal(minutes,phase);const result=[];for(const row of rows){if(!budget)break;const count=Math.min(budget,row.remaining,Math.max(0,row.seen<policy.foundation?policy.foundation-row.seen:10));if(!count)continue;const offline=Math.min(count,row.unseen);result.push({id:row.id,count,offline,external:count-offline});budget-=count;}return result;}

// Keep a shared stimulus intact. Fresh mode excludes the entire group if any member was exposed.
export function freshGroups(groups,attempts){const seen=new Set(attempts.map(a=>a.questionId));return groups.filter(g=>g.length>0&&g.every(q=>!seen.has(q.id)));}
