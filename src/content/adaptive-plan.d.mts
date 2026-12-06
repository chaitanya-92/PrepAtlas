import type {Task} from '../shared/store';
export const subjects:[string,number][];
export function clock(s:number):string;
export function remainingMinutes(goal:number,seconds:number):number;
export function taskRemaining(t:Task):number;
export function allocate(total:number,weights:number[]):number[];
export function buildPlan(input:{date:string;goal:number;study:number;tasks:Task[];revisionMinutes:number;revisionDone:number;mockMinutes?:number;focus:Record<string,{text:string;factor:number}>}):Task[];
export function carryTasks(tasks:Task[],date:string,nextDate:string):Task[];
