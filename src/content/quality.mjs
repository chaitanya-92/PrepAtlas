// Lesson retrieval is intentionally separate from fresh, scored MCQ practice.
export function makeDrills(concepts) {
 return concepts.flatMap(c=>{
  const entries=[
   ['foundation',c.example,c.answer,c.solution,c.diagrams?.example],
   ['variant',c.variant?.question,c.variant?.answer,c.variant?.solution,c.diagrams?.variant],
   ['advanced',c.advanced?.question,c.advanced?.answer,c.advanced?.solution,undefined],
   ['recall',c.check?.question,c.check?.answer,c.check?.feedback,c.diagrams?.check]
  ];
  return entries.filter(([,prompt,answer,solution])=>typeof prompt==='string'&&prompt.trim()&&typeof answer==='string'&&answer.trim()&&typeof solution==='string'&&solution.trim()).map(([kind,prompt,answer,solution,diagram])=>({id:'drill:'+c.id+':'+kind,conceptId:c.id,chapter:c.chapter,part:c.part,title:c.title,kind,prompt,answer,solution,diagram,options:kind==='recall'?c.check?.options:undefined}));
 });
}
export function conceptCoverage(concepts,drills,questions) {
 const counts=new Map(),mcqs=new Map();
 for(const d of drills)counts.set(d.conceptId,(counts.get(d.conceptId)||0)+1);
 for(const q of questions)if(q.concept)mcqs.set(q.concept,(mcqs.get(q.concept)||0)+1);
 return concepts.map(c=>({id:c.id,chapter:c.chapter,part:c.part,title:c.title,drills:counts.get(c.id)||0,linkedMCQs:mcqs.get(c.id)||0}));
}
export function firstAttemptCalibration(questions,attempts) {
 const byId=new Map(questions.map(q=>[q.id,q])),first=new Map();
 for(const a of attempts.slice().sort((a,b)=>a.at.localeCompare(b.at)))if(!a.revision&&byId.has(a.questionId)&&!first.has(a.questionId))first.set(a.questionId,a);
 const median=values=>{const v=values.slice().sort((a,b)=>a-b);if(!v.length)return null;const i=Math.floor(v.length/2);return v.length%2?v[i]:(v[i-1]+v[i])/2};
 return ['Easy','Medium','Hard'].map(level=>{
  const candidates=questions.filter(q=>q.difficulty===level),records=candidates.flatMap(q=>first.has(q.id)?[{q,a:first.get(q.id)}]:[]),answered=records.filter(({a})=>a.answer!==null),timed=answered.filter(({a,q})=>Number.isFinite(a.seconds)&&a.seconds>0&&q.expected>0);
  const accuracy=answered.length?Math.round(answered.filter(({a})=>a.correct).length/answered.length*100):null;
  const medianSeconds=median(timed.map(({a})=>a.seconds)),ratio=median(timed.map(({a,q})=>a.seconds/q.expected));
  const band=answered.length<10||timed.length<10?'Insufficient personal evidence':accuracy<60?'Currently challenging':accuracy>=85&&ratio<=1?'Currently comfortable':'Developing';
  return {level,bank:candidates.length,answered:answered.length,skipped:records.length-answered.length,timed:timed.length,accuracy,medianSeconds,ratio,band};
 });
}
// Non-cryptographic content version, not an identity/signature check. Exact snapshot is also compared.
export function makeReviewItem(id,kind,chapter,content) {
 const snapshot=JSON.stringify(content);let hash=2166136261;
 for(let i=0;i<snapshot.length;i++){hash^=snapshot.charCodeAt(i);hash=Math.imul(hash,16777619);}
 return {id,kind,chapter,version:(hash>>>0).toString(16).padStart(8,'0'),content};
}
export function importReviewPacket(packet,items) {
 if(!packet||packet.schema!=='prepatlas.educator-review.v1'||!Array.isArray(packet.items))throw Error('Invalid review packet format');
 const lookup=new Map(items.map(x=>[x.id,x])),accepted={},rejected=[];const seen=new Set();
 for(const row of packet.items){
  const item=lookup.get(row?.id),r=row?.review;
  if(!r||r.decision==='pending')continue;
  if(!item||seen.has(row.id)||row.version!==item.version||JSON.stringify(row.content)!==JSON.stringify(item.content)||!['approve','revise','reject'].includes(r.decision)||typeof r.reviewer!=='string'||!r.reviewer.trim()||typeof r.qualification!=='string'||!r.qualification.trim()||typeof r.reviewedAt!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(r.reviewedAt)||!Number.isFinite(Date.parse(r.reviewedAt))||typeof r.note!=='string'||!r.note.trim()){
   rejected.push(typeof row?.id==='string'?row.id:'unknown');continue;
  }
  seen.add(row.id);accepted[row.id]={version:item.version,decision:r.decision,reviewer:r.reviewer.trim(),qualification:r.qualification.trim(),reviewedAt:r.reviewedAt,note:r.note.trim()};
 }
 return {accepted,rejected};
}
