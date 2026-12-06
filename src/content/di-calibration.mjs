// Calibration accepts aggregate, reviewer-supplied evidence only; it does not authenticate participants or reviewers.
export function evaluateCalibration(questions,records,minimum=20){
 const ids=new Set(questions.map(q=>q.id)),seen=new Set(),accepted=[],rejected=[];
 if(!Array.isArray(records))throw Error("Calibration records must be an array.");
 if(!Number.isInteger(minimum)||minimum<20)throw Error("Minimum sample must be at least 20.");
 for(const r of records){
  const id=r?.questionId;
  const valid=ids.has(id)&&!seen.has(id)&&Number.isInteger(r.independentSampleSize)&&r.independentSampleSize>=minimum&&Number.isInteger(r.correctFirstAttempts)&&r.correctFirstAttempts>=0&&r.correctFirstAttempts<=r.independentSampleSize&&Number.isFinite(r.medianSeconds)&&r.medianSeconds>0&&r.ambiguityChecked===true&&typeof r.reviewer==="string"&&!!r.reviewer.trim()&&typeof r.evidenceReference==="string"&&!!r.evidenceReference.trim()&&typeof r.reviewDate==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(r.reviewDate)&&Number.isFinite(Date.parse(r.reviewDate))&&new Date(r.reviewDate).toISOString().slice(0,10)===r.reviewDate;
  if(!valid){rejected.push(typeof id==="string"?id:"unknown");continue}
  seen.add(id);
  const accuracy=100*r.correctFirstAttempts/r.independentSampleSize,level=accuracy>=90&&r.medianSeconds<=45?"Easy":accuracy>=70&&r.medianSeconds<=75?"Medium":"Hard";
  accepted.push({questionId:id,sample:r.independentSampleSize,accuracy,medianSeconds:r.medianSeconds,level});
 }
 return {total:ids.size,accepted,rejected,unreviewed:ids.size-accepted.length};
}
export function benchmarkTiers(sets,summary,history){
 const results=sets.map(s=>{
  const r=summary.rows.find(x=>x.id===s.id);
  return {...r,tier:s.benchmarkTier,targetSeconds:s.targetSeconds};
 });
 return ["standard","complex"].map(tier=>{
  const rows=results.filter(r=>r.tier===tier),complete=rows.filter(r=>r.complete),correct=complete.reduce((n,r)=>n+r.correct,0);
  return {tier,total:rows.length,completed:complete.length,accuracy:complete.length?100*correct/(4*complete.length):null,onTime:complete.filter(r=>r.onTime).length,perfect:complete.filter(r=>r.correct===4).length,wrongOrSkipped:4*complete.length-correct};
 });
}
