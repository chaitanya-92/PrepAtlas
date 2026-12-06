import {concepts,practiceBanks,questionById,curriculum} from '../content';
import {readiness} from './readiness';
import {ranked,horizon,dailyTargets,preparationBudget} from '../content/readiness.mjs';
import {buildPlan,subjects} from '../content/adaptive-plan.mjs';
import {elapsedTotal} from '../content/daily-revision.mjs';
import type {State} from './store';
export function adaptPlan(s:State,date:string,now=Date.now()):State{
 const focus:Record<string,{text:string;factor:number}>={};const {rows}=readiness(s);const phase=horizon(s.examDate,now,s.goalMinutes,s.study[date]||0,s.studyStopTime)?.phase||'Coverage + timed practice';
 for(const [subject] of subjects){
 const ids=new Set(practiceBanks.filter(b=>b.subject===subject).flatMap(b=>b.questions.map(q=>q.id)));
 const latest=new Map(s.attempts.filter(a=>ids.has(a.questionId)&&a.answer!==null).map(a=>[a.questionId,a]));
 const a=[...latest.values()],accuracy=a.length?a.filter(x=>x.correct).length/a.length:1;
 const pool=concepts.filter(c=>c.subject===subject);
 const next=ranked(rows,subject)[0]||pool.find(c=>!s.completed.includes(c.id));
 const weak=a.filter(x=>!x.correct||x.seconds>(questionById.get(x.questionId)?.expected||30)).slice(-1)[0];
 const chapter=next?.chapter||questionById.get(weak?.questionId||'')?.chapter||curriculum.find(c=>c.title===subject)?.chapters[0]||subject;
 focus[subject]={text:subject+' · '+(next?chapter+' / '+next.title+' onward; learn, recall, timed practice':pool.length?chapter+' · mixed timed practice and error review':chapter+' · study from your own book, solve and review (app bank pending)'),factor:(a.length>=10?1+Math.max(0,.9-accuracy):1)*(phase==='Final consolidation'&&a.length>=10&&accuracy<.9?1.15:1)};
 }
 const studied=s.study[date]||0;const cap=preparationBudget(s.examDate,s.goalMinutes,studied,s.studyStopTime,now);const tasks=buildPlan({date,goal:cap+studied/60,study:studied,tasks:s.tasks,revisionMinutes:Math.min(45,s.revisions.filter(r=>r.due<=date).length*2),revisionDone:Math.floor(elapsedTotal(s.dailyRevision[date]?.seconds||{})/60),focus});return {...s,tasks:tasks.map(t=>{if(t.day!==date||t.done||!t.auto||t.carried||!subjects.some(([subject])=>subject===t.subject))return t;const targets=dailyTargets(ranked(rows,t.subject),Math.max(0,(t.minutes||0)-(t.spentSeconds||0)/60),phase);return {...t,questionPlan:targets.map(x=>({...x,title:rows.find(r=>r.id===x.id)!.title}))};})};
}
