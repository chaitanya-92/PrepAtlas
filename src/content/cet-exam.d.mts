import type {Question} from './index';
export type ExamQuestion=Question&{subject:string};
export function buildExamGroups(questions:ExamQuestion[],subject:string):ExamQuestion[][];
export function selectExact(groups:ExamQuestion[][],count:number,seen?:Set<string>,random?:()=>number):ExamQuestion[]|null;
export function sectionScore(questions:ExamQuestion[],answers:Record<string,string|number>):{correct:number;attempted:number;wrong:number;skipped:number;total:number};