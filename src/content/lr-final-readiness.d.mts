import type {ExamQuestion} from './cet-exam.mjs';import type {Attempt,CETResult} from '../shared/store';
export function lrReadiness(bank:ExamQuestion[],attempts:Attempt[],history:CETResult[]):{scores:{at:string;correct:number;seconds:number}[];average:number|null;target:number;seen:number;total:number;stage:string};
export function recurringLR(bank:ExamQuestion[],attempts:Attempt[]):{id:string;wrong:number;skipped:number;slow:number;distinct:number;sessions:number}[];
export function strategyReview(questions:ExamQuestion[],records:Attempt[],seconds:number,budget:number):{slow:number;slowMissed:number;slowMissedSeconds:number;skipped:number;remaining:number};
