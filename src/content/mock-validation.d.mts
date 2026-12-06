import type {Attempt,CETResult} from '../shared/store';
import type {ExamQuestion} from './cet-exam.mjs';
export type MockValidationRow={id:string;at:string;valid:boolean;reasons:string[];score:number|null;qa:number|null};
export type MockValidation={fullMocks:number;validMocks:number;perfectMocks:number;qaPerfect:number;fullGate:boolean;mockValidation:MockValidationRow[]};
export function validateFullMocks(history:CETResult[],attempts:Attempt[],bank:ExamQuestion[],quotas:{subject:string;questions:number}[]):MockValidation;
