import type {Concept,Question} from './index';
type Module={id:string;title:string;concepts:Omit<Concept,'subject'|'part'|'chapter'|'number'|'localNumber'>[]};
export const alphabetMastery:Module[],numberMastery:Module[],missingMastery:Module[],clockMastery:Module[],operationMastery:Module[],sequenceMastery:Module[];
export const questions:Question[];
