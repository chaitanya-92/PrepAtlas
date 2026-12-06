import type {Concept,Question,ReasoningSet} from './index';
type Module={id:string;title:string;concepts:Omit<Concept,'subject'|'part'|'chapter'|'number'|'localNumber'>[]};
export const selectionLessons:Module[],tournamentLessons:Module[],networkLessons:Module[];
export const questions:Question[];
export const sets:ReasoningSet[];
