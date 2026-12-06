import type {Concept,Question} from './index';
type RawConcept=Omit<Concept,'subject'|'part'|'chapter'|'number'|'localNumber'>;
export const lessons:{chapter:string;modules:{id:string;title:string;concepts:RawConcept[]}[]}[];
export const ar:Question[];
export const lr:Question[];
