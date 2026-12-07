// Cohort observations are externally supplied aggregates, not authenticated exam statistics.
const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const integer=x=>Number.isSafeInteger(x)&&x>=0&&x<=1000000;
export const cohortProtocol='first-exposure-one-observation-per-person-no-aids';
export function validCohortRow(r){return object(r)&&typeof r.version==='string'&&r.version.length>0&&typeof r.cohort==='string'&&r.cohort.trim().length>0&&r.cohort.length<=200&&r.protocol===cohortProtocol&&integer(r.presented)&&r.presented>0&&integer(r.answered)&&integer(r.correct)&&r.correct<=r.answered&&r.answered<=r.presented&&typeof r.source==='string'&&r.source.trim().length>0&&r.source.length<=500&&typeof r.date==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(r.date)&&Number.isFinite(Date.parse(r.date))&&new Date(Date.parse(r.date)).toISOString().slice(0,10)===r.date}
export function validCohortRecords(records){return object(records)&&Object.entries(records).every(([id,r])=>id.startsWith('question:')&&validCohortRow(r))}
export function importCohort(packet,items){
 if(!object(packet)||packet.schema!=='prepatlas.cohort-evidence.v1'||!Array.isArray(packet.items)||packet.items.length>100000)throw Error('Invalid cohort evidence packet');
 const lookup=new Map(items.filter(x=>x.kind==='question').map(x=>[x.id,x])),seen=new Set(),accepted={},rejected=[];
 // One row per item per import. Do not sum multiple cohorts or assume unique participants across files.
 for(const row of packet.items){const item=lookup.get(row?.id),r=row?.evidence;if(r==null)continue;if(!item||seen.has(row.id)||!validCohortRow(r)||r.version!==item.version){rejected.push(String(row?.id||'unknown'));continue}seen.add(row.id);accepted[row.id]={version:r.version,cohort:r.cohort.trim(),protocol:r.protocol,presented:r.presented,answered:r.answered,correct:r.correct,source:r.source.trim(),date:r.date};}
 return {accepted,rejected};
}
export function wilson(correct,n){if(!Number.isInteger(n)||!Number.isInteger(correct)||n<=0||correct<0||correct>n)return null;const z=1.959963984540054,p=correct/n,den=1+z*z/n,center=(p+z*z/(2*n))/den,half=z*Math.sqrt(p*(1-p)/n+z*z/(4*n*n))/den;return {low:Math.max(0,center-half),high:Math.min(1,center+half)}}
export function cohortBand(r){const interval=wilson(r.correct,r.presented);const rate=r.correct/r.presented;
 // Explicit training heuristics; band assigned only if the entire interval falls inside it.
 const band=r.presented<30?'Insufficient sample':interval.high<0.4?'Hard':interval.low>=0.75?'Easy':interval.low>=0.4&&interval.high<0.75?'Medium':'Uncertain';
 return {rate,interval,band,skipRate:(r.presented-r.answered)/r.presented};
}
export function questionEvidence(items,records,reviews,flags,structural,semantic){
 const byId=new Map();for(const issue of [...structural,...semantic]){const list=byId.get(issue.id)||[];list.push(issue);byId.set(issue.id,list)}
 return items.filter(x=>x.kind==='question').map(x=>{
 const q=x.content.question,id=q.id,issues=byId.get(id)||[],blocking=issues.some(i=>i.blocking===true||i.severity==='blocking'),r=reviews[x.id],c=records[x.id];
 const review=r?.version===x.version?r.decision:'pending',cohort=c?.version===x.version&&validCohortRow(c)?cohortBand(c):null;
 const priority=blocking||review==='reject'?'Block / investigate':review==='revise'||flags[x.id]||issues.length?'Review required':review!=='approve'?'Awaiting educator':'Recorded approval';
 return {id:x.id,questionId:id,chapter:x.chapter,level:q.difficulty,review,priority,issues:issues.length,cohort,stale:!!c&&!cohort,source:cohort?c.source:null,sample:cohort?c.presented:0,mismatch:!!cohort&&['Easy','Medium','Hard'].includes(cohort.band)&&cohort.band!==q.difficulty};
 });
}
export function benchmarkEvidence(history,attempts,pattern){
 const sessions=new Map();for(const a of attempts){if(!a.sessionId)continue;const list=sessions.get(a.sessionId)||[];list.push(a);sessions.set(a.sessionId,list)}
 // Verify freshness against earlier submitted history including archived records. Same-timestamp or unlinked data is conservative.
 const first=new Map(),ties=new Set();for(const a of attempts){const prev=first.get(a.questionId);if(!prev||String(a.at)<String(prev.at)){first.set(a.questionId,a);ties.delete(a.questionId)}else if(String(a.at)===String(prev.at)&&a.sessionId!==prev.sessionId)ties.add(a.questionId)}
 const rows=[];for(const r of history){if(r.mode!=='Full mock'&&!r.mode.startsWith('Full mock · Series '))continue;const sectionOK=r.sections.length===pattern.sections.length&&pattern.sections.every(s=>{const x=r.sections.find(t=>t.subject===s.subject);return x&&x.total===s.questions&&[x.correct,x.wrong,x.skipped,x.attempted].every(integer)&&x.correct+x.wrong===x.attempted&&x.attempted+x.skipped===x.total});
 const records=sessions.get(r.id)||[],score=r.sections.reduce((n,s)=>n+s.correct,0),skips=r.sections.reduce((n,s)=>n+s.skipped,0);
 const complete=sectionOK&&records.length===pattern.questions&&new Set(records.map(a=>a.questionId)).size===pattern.questions&&records.filter(a=>a.correct&&a.answer!==null).length===score&&records.filter(a=>a.answer===null).length===skips;
 const fresh=r.reused===0&&complete&&records.every(a=>!ties.has(a.questionId)&&first.get(a.questionId)?.sessionId===r.id);
 const timed=Number.isFinite(r.seconds)&&r.seconds>0&&r.seconds<=pattern.minutes*60;
 rows.push({id:r.id,at:r.at,score,skips,seconds:r.seconds,complete,fresh,timed,eligible:complete&&fresh&&timed,reason:!complete?'Incomplete evidence':!fresh?'Previously exposed / reused':!timed?'Invalid timing':'Locally fresh full mock'});
 }
 return rows.sort((a,b)=>b.at.localeCompare(a.at));
}
