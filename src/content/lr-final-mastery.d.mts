import type {Concept,Question,ReasoningSet} from './index';
type Module={id:string;title:string;concepts:Omit<Concept,'subject'|'chapter'|'part'|'number'|'localNumber'>[]};
export const puzzleFinalLessons:Module[],discoveryLessons:Module[];
export const sets:ReasoningSet[];
export const questions:Question[];
