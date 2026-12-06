import type {Concept,Question} from './index';
type RawConcept=Omit<Concept,'subject'|'part'|'chapter'|'number'|'localNumber'>;
type Module={id:string;title:string;concepts:RawConcept[]};
export const syllogismLessons:Module[];
export const inequalityLessons:Module[];
export const questions:Question[];
