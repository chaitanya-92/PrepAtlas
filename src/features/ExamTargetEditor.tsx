import {SelectField} from '../shared/controls';
import {examAttemptLabel,type ExamTargetAction,type ExamAttemptId} from '../content/exam-targets.mjs';
import type {State} from '../shared/store';
export function ExamTargetEditor({state,onChange,showDates=true}:{state:State;onChange:(action:ExamTargetAction)=>void;showDates?:boolean}){
 const id=state.targetAttempt,active=state.examAttempts[id];
 return <div className="rd-attempt-editor"><SelectField label="Target attempt" value={id} options={(['attempt-1','attempt-2'] as ExamAttemptId[]).map(a=>({value:a,label:examAttemptLabel(a)+(state.examAttempts[a].date?' · '+state.examAttempts[a].date:' · Date not set')}))} onChange={v=>onChange({type:'select',attempt:v as ExamAttemptId})}/>
 {showDates&&<><label>{examAttemptLabel(id)} exam date (IST)<input type="date" value={active.date} onChange={e=>onChange({type:'edit',attempt:id,patch:{date:e.target.value}})}/></label><label>Start time (IST, optional)<input type="time" value={active.time} onChange={e=>onChange({type:'edit',attempt:id,patch:{time:e.target.value}})}/></label></>}
 </div>;
}
