import {concepts,curriculum,questions,questionSets} from './index';
import {makeDrills,conceptCoverage,makeReviewItem} from './quality.mjs';
export const lrConcepts=concepts;
export const lrQuestions=questions;
export const lrDrills=makeDrills(lrConcepts);
export const lrCoverage=conceptCoverage(lrConcepts,lrDrills,lrQuestions);
const sets=new Map(questionSets.map(s=>[s.id,s]));
export const lrReviewItems=[
 ...lrConcepts.map(c=>makeReviewItem('lesson:'+c.id,'lesson',c.chapter,c)),
 ...lrQuestions.map(q=>makeReviewItem('question:'+q.id,'question',q.chapter==='Number Series'?'Series':q.chapter||'Unknown',{question:q,sharedContext:q.setId?sets.get(q.setId):undefined}))
];
