import {concepts,questions} from '../content';
import {buildUnits,replanToday} from '../content/detailed-timetable.mjs';
import type {State} from './store';
export const timetableUnits=buildUnits(concepts,questions);
export function adaptPlan(s:State,date:string,now=Date.now()):State{return replanToday(s,timetableUnits,date,now);}
