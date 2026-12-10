import {scopedStorageKey} from './storage-scope.mjs';
export const profiles=[{id:'main',name:'Main preparation'},{id:'sandbox',name:'Sandbox'},{id:'mock',name:'Mock practice'},{id:'revision',name:'Revision practice'},{id:'extra',name:'Profile 5'}];
export const profileKey=id=>scopedStorageKey(id==='main'?'prepatlas.v1':'prepatlas.v1.profile.'+id);
export const validProfile=id=>profiles.some(p=>p.id===id)?id:'main';
export const hasAnswers=answers=>Object.values(answers).some(a=>a!==null&&a!==undefined);
export function sessions(attempts,history){
 const groups=new Map();
 for(const a of attempts){const id=a.sessionId||'legacy:'+a.at;let g=groups.get(id);if(!g){g={id,at:a.at,attempts:[],results:[],legacy:!a.sessionId};groups.set(id,g)}g.attempts.push(a)}
 for(const r of history){const id=groups.has(r.id)?r.id:'legacy:'+r.at;let g=groups.get(id);if(!g){g={id,at:r.at,attempts:[],results:[],legacy:id.startsWith('legacy:')};groups.set(id,g)}g.results.push(r)}
 return [...groups.values()].sort((a,b)=>b.at.localeCompare(a.at));
}
function nextDate(at,days){const d=new Date(at);d.setDate(d.getDate()+days);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
export function rebuildAffected(revisions,attempts,affected,slow){
 const ids=new Set(affected),out=revisions.filter(r=>!ids.has(r.questionId)),map=new Map();
 for(const x of attempts.filter(a=>ids.has(a.questionId)).sort((a,b)=>a.at.localeCompare(b.at))){
  const old=map.get(x.questionId),miss=!x.correct||slow(x);
  if(x.revision){map.delete(x.questionId);if(miss)map.set(x.questionId,{questionId:x.questionId,stage:0,due:nextDate(x.at,1)});else if(old&&old.stage<2){const stage=old.stage+1;map.set(x.questionId,{questionId:x.questionId,stage,due:nextDate(x.at,stage===1?6:23)})}}
  else if(miss&&!old)map.set(x.questionId,{questionId:x.questionId,stage:0,due:nextDate(x.at,1)});
 }
 return [...out,...map.values()];
}
export function archiveSession(s,id,slow){
 const g=sessions(s.attempts,s.cetHistory).find(g=>g.id===id);if(!g)return s;
 const aid=new Set(g.attempts.map(a=>a.id)),rid=new Set(g.results.map(r=>r.id)),attempts=s.attempts.filter(a=>!aid.has(a.id)),cetHistory=s.cetHistory.filter(r=>!rid.has(r.id)),affected=[...new Set(g.attempts.map(a=>a.questionId))];
 return {...s,attempts,cetHistory,revisions:rebuildAffected(s.revisions,attempts,affected,slow),archivedSessions:[...(s.archivedSessions||[]),g]};
}
export function restoreSession(s,id,slow){
 const g=(s.archivedSessions||[]).find(g=>g.id===id);if(!g)return s;
 const aid=new Set(s.attempts.map(a=>a.id)),rid=new Set(s.cetHistory.map(r=>r.id)),attempts=[...s.attempts,...g.attempts.filter(a=>!aid.has(a.id))].sort((a,b)=>a.at.localeCompare(b.at)),cetHistory=[...s.cetHistory,...g.results.filter(r=>!rid.has(r.id))].sort((a,b)=>a.at.localeCompare(b.at));
 return {...s,attempts,cetHistory,revisions:rebuildAffected(s.revisions,attempts,g.attempts.map(a=>a.questionId),slow),archivedSessions:s.archivedSessions.filter(x=>x.id!==id)};
}
