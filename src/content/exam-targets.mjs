function normalizeExamTargets(s){
 const date=x=>{if(typeof x!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(x))return '';const n=Date.parse(x+'T00:00:00Z');return Number.isFinite(n)&&new Date(n).toISOString().slice(0,10)===x?x:'';};
 const time=x=>typeof x==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(x)?x:'';
 const entry=x=>({date:date(x?.date),time:time(x?.time)});
 const targetAttempt=s.targetAttempt==='attempt-2'?'attempt-2':'attempt-1';
 const examAttempts={'attempt-1':entry(s.examAttempts?.['attempt-1']??{date:s.examDate,time:s.examTime}),'attempt-2':entry(s.examAttempts?.['attempt-2'])};
 const active=examAttempts[targetAttempt];
 return {...s,targetAttempt,examAttempts,examDate:active.date,examTime:active.time};
}
function updateExamTarget(s,action){
 const current=normalizeExamTargets(s);
 if(action.type==='select')return normalizeExamTargets({...current,targetAttempt:action.attempt});
 if(action.type==='edit'){
 const id=action.attempt??current.targetAttempt;
 if(id!=='attempt-1'&&id!=='attempt-2')return current;
 const old=current.examAttempts[id],entry={...old,...action.patch};
 return normalizeExamTargets({...current,examAttempts:{...current.examAttempts,[id]:entry}});
 }
 return current;
}
export {normalizeExamTargets,updateExamTarget};
export const examAttemptLabel=id=>id==='attempt-2'?'Attempt 2':'Attempt 1';
