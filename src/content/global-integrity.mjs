// Structural evidence only: no claim that a matching answer key proves mathematical correctness.
export function auditBank(banks,concepts,sets){
 const knownConcepts=new Set(concepts.map(c=>c.id)),knownSets=new Set(sets.map(s=>s.id)),ids=new Map(),signatures=new Map(),issues=[],subjects=new Map();
 const rows=banks.flatMap(b=>b.questions.map(q=>({...q,subject:b.subject,chapter:q.chapter||b.title})));
 function issue(q,code,blocking,message){issues.push({id:q.id,subject:q.subject,chapter:q.chapter,code,blocking,message})}
 for(const q of rows){
  const s=subjects.get(q.subject)||{subject:q.subject,total:0,issues:0};s.total++;subjects.set(q.subject,s);
  ids.set(q.id,(ids.get(q.id)||0)+1);
  if(!q.id||typeof q.prompt!=='string'||!q.prompt.trim()||typeof q.solution!=='string'||!q.solution.trim())issue(q,'missing-content',true,'Missing identifier, prompt or solution');
  if(!Array.isArray(q.options)||q.options.length<4||q.options.length>5||new Set(q.options.map(String)).size!==q.options.length||!q.options.includes(q.answer))issue(q,'invalid-options',true,'Expected four/five distinct choices and matching answer');
  if(!Number.isFinite(q.expected)||q.expected<=0)issue(q,'invalid-time',true,'Training time must be positive');
  if(!['Easy','Medium','Hard'].includes(q.difficulty))issue(q,'invalid-difficulty',true,'Unknown difficulty label');
  if(q.concept&&!knownConcepts.has(q.concept))issue(q,'unknown-concept',false,'Concept link does not resolve');
  if(q.setId&&!knownSets.has(q.setId))issue(q,'unknown-set',true,'Shared stimulus does not resolve');
  const key=JSON.stringify([q.subject,q.passage||q.setId||'',q.diagram||null,String(q.prompt).trim().replace(/\s+/g,' '),Array.isArray(q.options)?q.options.map(String).sort():[]]);
  if(signatures.has(key)&&signatures.get(key)!==q.id)issue(q,'duplicate-prompt',false,'Same prompt and choices as '+signatures.get(key));else signatures.set(key,q.id);
 }
 for(const q of rows)if(ids.get(q.id)>1)issue(q,'duplicate-id',true,'Question ID is not unique');
 for(const i of issues)subjects.get(i.subject).issues++;
 return {total:rows.length,unique:ids.size,blocking:issues.filter(i=>i.blocking).length,advisory:issues.filter(i=>!i.blocking).length,subjects:[...subjects.values()],issues};
}
