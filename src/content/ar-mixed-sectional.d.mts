import type {ExamQuestion} from './cet-exam.mjs';
export function selectMixedAR(questions:ExamQuestion[],seen?:Set<string>,random?:()=>number):ExamQuestion[]|null;
