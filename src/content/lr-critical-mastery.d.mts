import type {Concept,Question} from './index';
type Module={id:string;title:string;concepts:Omit<Concept,'subject'|'part'|'chapter'|'number'|'localNumber'>[]};
export const conclusionLessons:Module[],assumptionLessons:Module[],argumentLessons:Module[],actionLessons:Module[],causalLessons:Module[],criticalLessons:Module[];
export const questions:Question[];
