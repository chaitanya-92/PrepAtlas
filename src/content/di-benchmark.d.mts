import type {Attempt,CETResult} from '../shared/store';
import type {Question} from './index';
export type DIHoldoutSet={id:string;chapter:string;title:string;context:string;benchmarkTier:string;targetSeconds:number};
export type DIResult={sets:number;completed:number;remaining:number;accuracy:number|null;onTime:number;wrongOrSkipped:number;practiceGate:boolean;fullMocks:number;validMocks:number;perfectMocks:number;qaPerfect:number;fullGate:boolean;rows:{id:string;complete:boolean;correct:number;seconds:number;onTime:boolean;exposed:boolean}[]};
export function diBenchmarkSummary(sets:DIHoldoutSet[],questions:Question[],attempts:Attempt[],history:CETResult[]):DIResult;
export function selectFreshDISet(sets:DIHoldoutSet[],questions:Question[],attempts:Attempt[],random?:()=>number):{set:DIHoldoutSet;questions:Question[]}|null;
