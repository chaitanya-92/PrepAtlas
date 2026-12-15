import {createServer} from 'vite';
import {writeFileSync} from 'node:fs';
const vite=await createServer({server:{middlewareMode:true},appType:'custom'});
try{
 const [{curriculum,concepts},{practiceBank},{chapterMastery},{authoredSteps,bandCounts,exactPYQ,eligibleMastery,patternStats,linkedPYQ}]=await Promise.all([
 vite.ssrLoadModule('/src/content/index.ts'),
 vite.ssrLoadModule('/src/content/chapter-practice-bank.ts'),
 vite.ssrLoadModule('/src/content/chapter-course.ts'),
 vite.ssrLoadModule('/src/content/chapter-mastery.mjs')]);
 const {candidateIssue}=await vite.ssrLoadModule('/src/content/lr-option-quality.mjs');
 const {inlineContent}=await vite.ssrLoadModule('/src/content/inline-pyq.mjs');
 const bank=practiceBank(),report=[];
 const invalid=bank.filter(candidateIssue);if(invalid.length)throw Error('Mismatched candidate choices: '+invalid.map(q=>q.id).join(', '));
 for(const s of curriculum)for(const chapter of s.chapters){
  const pool=bank.filter(q=>q.chapter===chapter||(chapter==='Series'&&q.chapter==='Number Series'));
  const ready=pool.filter(q=>!linkedPYQ(q)||inlineContent(q));
  const result=chapterMastery(ready,chapter,new Set());
  const usable=chapterMastery(ready,chapter,new Set(),true);
  if(s.title==='Logical Reasoning'&&!usable.rows.length)throw Error('Reasoning chapter cannot open: '+chapter);
  const parts=[...new Set(concepts.filter(c=>c.chapter===chapter).map(c=>c.part))];
  const byId=new Map(concepts.map(c=>[c.id,c]));
  const covered=[...new Set(result.rows.map(q=>byId.get(q.concept)?.part).filter(Boolean))];
  report.push({subject:s.title,chapter,available:result.available,packSize:result.rows.length,availablePracticeSize:usable.rows.length,availablePracticeCounts:bandCounts(usable.rows),packCounts:bandCounts(result.rows),reason:result.reason,exactPYQ:result.rows.filter(exactPYQ).length,linkedPYQ:usable.rows.filter(linkedPYQ).length,patternDiversity:patternStats(result.rows),bankPatternDiversity:patternStats(pool.filter(eligibleMastery)),briefSolutionsInPack:result.rows.filter(q=>authoredSteps(q.solution).length<2).length,eligibleBankBrief:pool.filter(q=>eligibleMastery(q)&&authoredSteps(q.solution).length<2).length,sourceLinkedBank:pool.filter(linkedPYQ).length,inlinePYQBank:ready.filter(linkedPYQ).length,referenceOnlyPYQ:pool.filter(q=>linkedPYQ(q)&&!inlineContent(q)).length,pyqTarget:30,parts,coveredParts:covered,uncoveredParts:parts.filter(p=>!covered.includes(p))});
 }
 const data={target:{E:10,M:10,C:40},reasoningTarget:{E:5,M:5,C:50},note:'Editorial difficulty, structural audit only; not a mastery or external calibration certificate.',chapters:report};
 writeFileSync('chapter-mastery-audit.json',JSON.stringify(data,null,2));
 console.log(JSON.stringify(report.map(({chapter,packSize,availablePracticeSize,availablePracticeCounts,available,briefSolutionsInPack,exactPYQ,reason})=>({chapter,packSize,availablePracticeSize,availablePracticeCounts,available,briefSolutionsInPack,exactPYQ,reason})),null,2));
}finally{await vite.close();}
