import {auditLR} from './lr-integrity.mjs';
import {concepts,curriculum,questions,questionSets,practiceBanks} from './index';
import {makeDrills,conceptCoverage,makeReviewItem} from './quality.mjs';
export const lrConcepts=concepts;
export const lrQuestions=questions;
export const lrDrills=makeDrills(lrConcepts);
export const lrCoverage=conceptCoverage(lrConcepts,lrDrills,lrQuestions);
const sets=new Map(questionSets.map(s=>[s.id,s]));
let reviewCache:ReturnType<typeof makeReviewItem>[]|undefined;
export function getReviewItems(){return reviewCache??=([
 ...lrConcepts.map(c=>makeReviewItem('lesson:'+c.id,'lesson',c.chapter,c)),
 ...lrQuestions.map(q=>makeReviewItem('question:'+q.id,'question',q.chapter==='Number Series'?'Series':q.chapter||'Unknown',{question:q,sharedContext:q.setId?sets.get(q.setId):undefined}))
]);}

// Keep the existing all-subject quality workspace intact; this inventory is strictly LR.
export const actualLRBank=practiceBanks.filter(b=>b.subject==='Logical Reasoning').flatMap(b=>b.questions.map(q=>({...q,chapter:q.chapter||b.title,subject:b.subject})));
export const actualLRAudit=auditLR(concepts.filter(c=>c.subject==='Logical Reasoning'),actualLRBank,questionSets);
