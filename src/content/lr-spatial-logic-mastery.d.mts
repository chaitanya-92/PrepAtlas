import type {Concept,Question} from './index';
type Module={id:string;title:string;concepts:Omit<Concept,'subject'|'part'|'chapter'|'number'|'localNumber'>[]};
export const familyLessons:Module[],directionLessons:Module[],rankingLessons:Module[],binaryLessons:Module[];
export const questions:Question[];
