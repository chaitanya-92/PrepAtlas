import type {Question} from './index';
import type {DIHoldoutSet,DIResult} from './di-benchmark.mjs';
import type {CETResult} from '../shared/store';
export type CalibrationRecord={questionId:string;independentSampleSize:number;correctFirstAttempts:number;medianSeconds:number;reviewer:string;evidenceReference:string;reviewDate:string;ambiguityChecked:boolean};
export type CalibrationResult={total:number;accepted:{questionId:string;sample:number;accuracy:number;medianSeconds:number;level:'Easy'|'Medium'|'Hard'}[];rejected:string[];unreviewed:number};
export type BenchmarkTier={tier:string;total:number;completed:number;accuracy:number|null;onTime:number;perfect:number;wrongOrSkipped:number};
export function evaluateCalibration(questions:Pick<Question,'id'>[],records:unknown,minimum?:number):CalibrationResult;
export function benchmarkTiers(sets:DIHoldoutSet[],summary:DIResult,history:CETResult[]):BenchmarkTier[];
