import type {Concept,Question,ReasoningSet} from './index';import type {ReviewItem,ReviewRecord} from './quality.mjs';
export type AuditIssue={id:string;chapter:string;code:string;message:string;blocking:boolean};
export type LRAudit={total:number;unique:number;concepts:number;linked:number;below20:number;sets:number;blockedIds:string[];issues:AuditIssue[];chapters:{chapter:string;questions:number}[]};
export function auditLR(concepts:Concept[],questions:Question[],sets:ReasoningSet[]):LRAudit;
export function eligibleLR<T extends Question>(bank:T[],blockedIds:string[],reviewItems:ReviewItem[],reviews:Record<string,ReviewRecord>):T[];
