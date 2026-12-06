import type {Concept,Question,ReasoningSet} from './index';
type RawConcept=Omit<Concept,'subject'|'part'|'chapter'|'number'|'localNumber'>;
export const lessons:{id:string;title:string;concepts:RawConcept[]}[];
export const sets:ReasoningSet[];
export const questions:Question[];
