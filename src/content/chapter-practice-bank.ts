import {reasoningLevel} from './lr-practice-level';
import {curriculum,chapterExtras,concepts,practiceBanks,questions,questionSets,type Question} from './index';
import {ordinaryQuestions,reservedMockIds} from './mock-series-bank';
import {questionKey} from './chapter-course';
import {auditBank} from './global-integrity.mjs';
import {actualLRAudit} from './lr-quality';
import {candidateIssue} from './lr-option-quality.mjs';
import {masteryKey} from './chapter-mastery.mjs';
const reasoning=new Set([...curriculum[0].chapters,'Number Series']);
export const practiceLevel=(q:Question)=>reasoning.has(q.chapter||'')?reasoningLevel(q):q;
let bank:Question[]|undefined;
export function practiceBank(){
  if(!bank){
    const reserved=reservedMockIds();
    const held=new Set(questions.filter(q=>reserved.has(q.id)).flatMap(q=>[questionKey(q),masteryKey(q)]));
    const blocked=new Set([...actualLRAudit.blockedIds,...auditBank(practiceBanks,concepts,questionSets).issues.filter(i=>i.blocking).map(i=>i.id)]);
    bank=[...ordinaryQuestions(questions),...chapterExtras].filter(q=>!blocked.has(q.id)&&!candidateIssue(q)&&!held.has(questionKey(q))&&!held.has(masteryKey(q))).map(practiceLevel);
  }
  return bank;
}
