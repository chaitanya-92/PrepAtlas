import {concepts,practiceBanks,curriculum} from '../content';
import pattern from '../content/cet-pattern.json';
import {measureConcepts,subjectSummary,ranked,horizon,dailyTargets,indiaDay} from '../content/readiness.mjs';
import type {State} from './store';
export const scopedQuestions=practiceBanks.flatMap(b=>b.questions.map(q=>({...q,subject:b.subject,chapter:q.chapter==='Number Series'?'Series':q.chapter|| (b.title==='Number Series'?'Series':b.title)})));
export function readiness(s:State){const rows=measureConcepts(concepts,scopedQuestions,s.attempts,s.completed,s.recall,s.bookPractice);return {rows,sections:subjectSummary(rows,pattern.sections,curriculum,scopedQuestions)}}
export function planFocus(s:State,date:string,minutes:number,subject:string){const {rows}=readiness(s);const h=horizon(s.examDate,Date.now(),s.goalMinutes,s.study[date]||0);const phase=h?.phase||'Coverage + timed practice';const priorities=ranked(rows,subject);return dailyTargets(priorities,minutes,phase).map(x=>({...x,title:priorities.find(r=>r.id===x.id)!.title}));}
export {indiaDay};
