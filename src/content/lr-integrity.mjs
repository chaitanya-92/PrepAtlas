// Audit the registered LR inventory, not a separately maintained count.
const chapter=q=>q.chapter==='Number Series'?'Series':q.chapter;
export function auditLR(concepts,questions,sets){
 const conceptsById=new Map(concepts.map(c=>[c.id,c])),setById=new Map(sets.map(s=>[s.id,s])),ids=new Map(),issues=[],bad=new Set(),links=new Map(),chapterCounts=new Map(),groups=new Map(),signatures=new Map();
 const issue=(q,code,message,blocking=true)=>{issues.push({id:q.id,chapter:chapter(q)||'Unknown',code,message,blocking});if(blocking)bad.add(q.id);};
 for(const q of questions){
  ids.set(q.id,(ids.get(q.id)||0)+1);const ch=chapter(q)||'Unknown';chapterCounts.set(ch,(chapterCounts.get(ch)||0)+1);
  if(!q.id||!q.prompt?.trim()||!q.solution?.trim()||!Number.isFinite(q.expected)||q.expected<=0)issue(q,'invalid-content','Missing ID, prompt, solution or positive training time');
  if(!Array.isArray(q.options)||q.options.length!==5||new Set(q.options.map(String)).size!==5||!q.options.includes(q.answer))issue(q,'invalid-options','Expected five distinct options and an exact matching key');
  const c=conceptsById.get(q.concept);if(!c)issue(q,'concept-link','No registered primary LR concept',false);else{links.set(c.id,(links.get(c.id)||0)+1);if(c.chapter!==ch)issue(q,'chapter-link','Primary concept belongs to '+c.chapter,false);}
  if(q.setId){const group=groups.get(q.setId)||[];group.push(q);groups.set(q.setId,group);const s=setById.get(q.setId);if(!s||!s.context?.trim()||s.chapter!==ch)issue(q,'shared-context','Missing or mismatched shared context');}
  const signature=JSON.stringify([ch,q.setId||q.passage||'',q.prompt?.trim().replace(/\s+/g,' '),Array.isArray(q.options)?q.options.map(String).sort():[]]);if(signatures.has(signature)&&signatures.get(signature)!==q.id)issue(q,'duplicate-signature','Same prompt and choices as '+signatures.get(signature),false);else signatures.set(signature,q.id);
 }
 for(const q of questions)if(ids.get(q.id)>1)issue(q,'duplicate-id','ID occurs more than once');
 // Reject the whole stimulus if even one member is structurally blocked.
 for(const group of groups.values())if(group.some(q=>bad.has(q.id)))for(const q of group)bad.add(q.id);
 return {total:questions.length,unique:ids.size,concepts:concepts.length,linked:concepts.filter(c=>links.has(c.id)).length,below20:concepts.filter(c=>(links.get(c.id)||0)<20).length,sets:groups.size,blockedIds:[...bad],issues,chapters:[...chapterCounts].map(([chapter,questions])=>({chapter,questions})).sort((a,b)=>a.chapter.localeCompare(b.chapter))};
}
export function eligibleLR(bank,blockedIds,reviewItems,reviews){
 const blocked=new Set(blockedIds),snapshots=new Map(reviewItems.map(x=>[x.id,x.version]));
 for(const q of bank){const key='question:'+q.id,r=reviews[key];if(r&&r.version===snapshots.get(key)&&['reject','revise'].includes(r.decision))blocked.add(q.id);}
 const blockedSets=new Set(bank.filter(q=>blocked.has(q.id)&&q.setId).map(q=>q.setId));
 const blockedPassages=new Set(bank.filter(q=>blocked.has(q.id)&&q.passage).map(q=>q.passage));
 return bank.filter(q=>!blocked.has(q.id)&&!blockedSets.has(q.setId)&&!blockedPassages.has(q.passage));
}
