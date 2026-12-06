import type {Concept,Question} from './index';
type Module={id:string;title:string;concepts:Omit<Concept,'subject'|'part'|'chapter'|'number'|'localNumber'>[]};
export const seriesLessons:Module[],codingLessons:Module[],analogyLessons:Module[],classificationLessons:Module[];
export const questions:Question[];
