// Reconcile submitted full mocks against the current question bank and individual attempts.
// Local integrity checks are not authentication or proof of unseen exposure outside the app.
export function validateFullMocks(history,attempts,bank,quotas){
 const quota=new Map(quotas.map(s=>[s.subject,s.questions])),total=quotas.reduce((n,s)=>n+s.questions,0);
 const ids=new Map(),groups=new Map();
 const groupKey=q=>q.subject+"|"+(q.setId?"set:"+q.setId:q.passage?"passage:"+q.passage:"single:"+q.id);
 for(const q of bank){if(ids.has(q.id))ids.set(q.id,null);else ids.set(q.id,q);const key=groupKey(q);const g=groups.get(key)||[];g.push(q.id);groups.set(key,g)}
 const bySession=new Map(),byQuestion=new Map();
 for(const a of attempts){if(a.sessionId){const xs=bySession.get(a.sessionId)||[];xs.push(a);bySession.set(a.sessionId,xs)}const xs=byQuestion.get(a.questionId)||[];xs.push(a);byQuestion.set(a.questionId,xs)}
 const mocks=history.filter(r=>r.mode==="Full mock").slice().sort((a,b)=>String(a.at).localeCompare(String(b.at))).slice(-5);
 const results=mocks.map(r=>{
  const reasons=new Set(),add=x=>reasons.add(x),records=bySession.get(r.id)||[],selected=new Set(records.map(a=>a.questionId)),sections=new Map();
  if(!r.id||history.filter(x=>x.id===r.id).length!==1||!Number.isFinite(Date.parse(r.at)))add("Invalid or duplicate session identity");
  if(!Number.isInteger(r.seconds)||r.seconds<=0||r.seconds>7200)add("Invalid elapsed time");
  if(r.reused!==0)add("Reported reused questions");
  if(records.length!==total||selected.size!==total||new Set(records.map(a=>a.id)).size!==total)add("Missing or duplicate attempt records");
  if(!Array.isArray(r.sections)||r.sections.length!==quota.size||new Set(r.sections.map(s=>s.subject)).size!==quota.size)add("Invalid section structure");
  let time=0;
  for(const a of records){
   const q=ids.get(a.questionId);
   if(!q||!quota.has(q.subject)||q.source==="original-holdout"||q.source==="reported-pyq-linked"){add("Unknown or ineligible question");continue}
   if(a.revision||a.at!==r.at||!a.id)add("Invalid attempt provenance");
   if(!Array.isArray(q.options)||q.options.length!==5||new Set(q.options.map(String)).size!==5||!q.options.includes(q.answer))add("Invalid question options");
   const answered=a.answer!==null,correct=answered&&a.answer===q.answer;
   if((answered&&!q.options.includes(a.answer))||a.correct!==correct)add("Answer or correctness mismatch");
   if(!Number.isInteger(a.seconds)||a.seconds<0||a.seconds>r.seconds+1)add("Invalid question timing");else time+=a.seconds;
   if((byQuestion.get(a.questionId)||[]).some(x=>x.sessionId!==r.id&&(!Number.isFinite(Date.parse(x.at))||Date.parse(x.at)<=Date.parse(r.at))))add("Prior question exposure");
   if((groups.get(groupKey(q))||[]).some(id=>!selected.has(id)))add("Incomplete stimulus group");
   const s=sections.get(q.subject)||{total:0,correct:0,attempted:0,wrong:0,skipped:0};s.total++;if(answered){s.attempted++;if(correct)s.correct++;else s.wrong++}else s.skipped++;sections.set(q.subject,s);
  }
  // Stored per-item durations are rounded to whole seconds; allow only accumulated rounding error.
  if(time<=0||Math.abs(time-r.seconds)>Math.ceil(total/2)+2)add("Question timing does not reconcile");
  for(const [subject,n] of quota){const actual=sections.get(subject),reported=Array.isArray(r.sections)?r.sections.find(s=>s.subject===subject):null;if(!actual||actual.total!==n||!reported||Object.keys(actual).some(k=>reported[k]!==actual[k]))add("Section quota or score mismatch")}
  const valid=reasons.size===0;
  return {id:r.id,at:r.at,valid,reasons:[...reasons],score:valid?[...sections.values()].reduce((n,s)=>n+s.correct,0):null,qa:valid?sections.get("Quantitative Aptitude")?.correct??null:null};
 });
 const valid=results.filter(r=>r.valid),perfect=valid.filter(r=>r.score===total),qaPerfect=valid.filter(r=>r.qa===quota.get("Quantitative Aptitude"));
 return {fullMocks:results.length,validMocks:valid.length,perfectMocks:perfect.length,qaPerfect:qaPerfect.length,fullGate:results.length===5&&perfect.length===5,mockValidation:results};
}
