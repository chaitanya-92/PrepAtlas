import type {Concept,Question} from './index';import type {Attempt} from '../shared/store';import type {ReviewItem,ReviewRecord} from './quality.mjs';
export type ConceptCalibration={id:string;title:string;chapter:string;bank:number;answered:number;correct:number;skipped:number;timed:number;accuracy:number|null;medianSeconds:number|null;ratio:number|null;band:string};
export function conceptCalibration(concepts:Concept[],bank:Question[],attempts:Attempt[]):ConceptCalibration[];
export function reviewBatch(items:ReviewItem[],reviews:Record<string,ReviewRecord>,flags:Record<string,string>,limit?:number,offset?:number):ReviewItem[];
export function reviewProgress(items:ReviewItem[],reviews:Record<string,ReviewRecord>):{total:number;approved:number;revision:number;pending:number};
