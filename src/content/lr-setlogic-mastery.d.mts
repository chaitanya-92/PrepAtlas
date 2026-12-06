import type {Concept,Question,ReasoningSet} from './index';
type Module={id:string;title:string;concepts:Omit<Concept,'subject'|'part'|'chapter'|'number'|'localNumber'>[]};
export const dsLessons:Module[],vennLessons:Module[];
export const sets:ReasoningSet[];
export const questions:Question[];
