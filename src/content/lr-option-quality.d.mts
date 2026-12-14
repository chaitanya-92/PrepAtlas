import type {Question} from './index';
export function listedCandidates(prompt:string):string[]|null;
export function candidateIssue(q:Question):string;
export function authoredLessonChoices(prompt:string,answer:string,given?:string[]):{prompt:string;options:string[]}|null;
export function classificationQuickSteps(q:Question):string[]|null;
export function conciseAuthoredSteps(steps:string[]):string[];
