export type ExamAttemptId='attempt-1'|'attempt-2';
export type ExamSchedule={date:string;time:string;source:'tentative'|'manual'};
export type ExamTargets={targetAttempt:ExamAttemptId;examAttempts:Record<ExamAttemptId,ExamSchedule>;examDate:string;examTime:string};
export type ExamTargetAction={type:'select';attempt:ExamAttemptId}|{type:'edit';attempt?:ExamAttemptId;patch:Partial<Pick<ExamSchedule,'date'|'time'>>}|{type:'reset';attempt?:ExamAttemptId};
export function normalizeExamTargets<T extends Partial<ExamTargets>>(s:T):T&ExamTargets;
export function updateExamTarget<T extends Partial<ExamTargets>>(s:T,action:ExamTargetAction):T&ExamTargets;
export function examAttemptLabel(id:ExamAttemptId):string;

export const tentativeExamSchedule:Record<ExamAttemptId,{date:string;end:string;window:string}>;
