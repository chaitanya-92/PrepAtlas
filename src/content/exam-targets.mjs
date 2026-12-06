export const tentativeExamSchedule={
  "attempt-1": {
    "date": "2027-01-28",
    "end": "2027-01-30",
    "window": "28–30 January 2027"
  },
  "attempt-2": {
    "date": "2027-04-01",
    "end": "2027-04-03",
    "window": "1–3 April 2027"
  }
};
function normalizeExamTargets(s){
 const date=x=>{if(typeof x!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(x))return '';const n=Date.parse(x+'T00:00:00Z');return Number.isFinite(n)&&new Date(n).toISOString().slice(0,10)===x?x:'';};
 const time=x=>typeof x==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(x)?x:'';
 const entry=(x,id)=>{const d=date(x?.date),t=time(x?.time),fallback=tentativeExamSchedule[id].date;if(x?.source==='manual')return {date:d,time:t,source:'manual'};if(d&&d!==fallback||t)return {date:d,time:t,source:'manual'};return {date:fallback,time:'',source:'tentative'};};
 const targetAttempt=s.targetAttempt==='attempt-2'?'attempt-2':'attempt-1';
 const examAttempts={'attempt-1':entry(s.examAttempts?.['attempt-1']??{date:s.examDate,time:s.examTime},'attempt-1'),'attempt-2':entry(s.examAttempts?.['attempt-2'],'attempt-2')};
 const active=examAttempts[targetAttempt];return {...s,targetAttempt,examAttempts,examDate:active.date,examTime:active.time};
}
function updateExamTarget(s,action){const current=normalizeExamTargets(s);if(action.type==='select')return normalizeExamTargets({...current,targetAttempt:action.attempt});if(action.type==='edit'){const id=action.attempt??current.targetAttempt;if(id!=='attempt-1'&&id!=='attempt-2')return current;return normalizeExamTargets({...current,examAttempts:{...current.examAttempts,[id]:{...current.examAttempts[id],...action.patch,source:'manual'}}});}if(action.type==='reset'){const id=action.attempt??current.targetAttempt;if(id!=='attempt-1'&&id!=='attempt-2')return current;return normalizeExamTargets({...current,examAttempts:{...current.examAttempts,[id]:{date:tentativeExamSchedule[id].date,time:'',source:'tentative'}}});}return current;}
export {normalizeExamTargets,updateExamTarget};
export const examAttemptLabel=id=>id==='attempt-2'?'Attempt 2':'Attempt 1';
