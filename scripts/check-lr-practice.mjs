// Run with node scripts/check-lr-practice.mjs. Offline coverage must not depend on any hosted key.
import assert from 'node:assert/strict';
import {createServer} from 'vite';

const vite=await createServer({server:{middlewareMode:true,hmr:false},appType:'custom'});
try{
 const content=file=>vite.ssrLoadModule('/src/content/'+file);
 const {actualLRAudit}=await content('lr-quality.ts');
 const {practiceBank}=await content('chapter-practice-bank.ts');
 const {practiceTopics,topicMatches}=await content('practice-topics.ts');
 const {chapterMastery,questionKey,reasoningPracticePool}=await content('chapter-course.ts');
 const {bandCounts,eligibleMastery,masteryKey}=await content('chapter-mastery.mjs');
 const {reasoningDrills}=await content('lr-practice-extra.ts');
 assert.deepEqual(actualLRAudit.blockedIds,[]);
 const extra=reasoningDrills();
 assert.equal(new Set(extra.map(x=>x.id)).size,extra.length);
 for(const q of extra)assert.ok(eligibleMastery(q),q.id);
 const topics=practiceTopics('Logical Reasoning',true);
 const local=practiceBank().filter(q=>!q.pyq&&!q.paper);
 let full=0;
 for(const t of topics){
  const category=local.filter(q=>topicMatches(q,t.chapter));
  const exact=category.filter(q=>topicMatches(q,t.chapter,t.part));
  const pool=reasoningPracticePool(exact,category,t.chapter,t.part);
  const unique=[...new Map(pool.map(q=>[questionKey(q),q])).values()];
  const seen=new Set();
  let size=Infinity;
  for(let attempt=0;attempt<3;attempt++){
   const {rows}=chapterMastery(unique,t.chapter,seen,true);
   const {E,M,C}=bandCounts(rows);
   assert.deepEqual([E,M],[5,5],t.value+' needs five warm-ups per level');
   assert.ok(C>0&&C<=50,t.value+' needs a CET exercise');
   assert.equal(new Set(rows.map(masteryKey)).size,rows.length,t.value);
   rows.forEach(q=>seen.add(q.id));
   size=Math.min(size,rows.length);
  }
  if(size===60)full++;
 }
 console.log('Checked',topics.length,'LR selections,',full,'full offline sets,',extra.length,'additional drills and',actualLRAudit.total,'registered questions.');
}finally{await vite.close()}
