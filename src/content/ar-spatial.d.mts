import type {Concept,Question} from './index';
type RawConcept=Omit<Concept,'subject'|'part'|'chapter'|'number'|'localNumber'>;
export const lessons:{chapter:string;concept:RawConcept}[];
export const questions:Question[];
