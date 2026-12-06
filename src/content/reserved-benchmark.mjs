import {sectionScore} from './cet-exam.mjs';
const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const text=(x,max=20000)=>typeof x==='string'&&x.trim().length>0&&x.length<=max;
const scalar=x=>text(x,2000)||typeof x==='number'&&Number.isFinite(x);
const norm=x=>String(x).normalize('NFKC').toLowerCase().replace(/[−–—]/g,'-').replace(/\s+/g,' ').trim();
const stem=q=>norm(q.prompt);
const validId=x=>typeof x==='string'&&/^[a-zA-Z0-9_-]{1,80}$/.test(x);
export const benchmarkMode='Reserved benchmark';
export function isBenchmarkMode(mode){return mode===benchmarkMode}
function validateQuestion(q,packetId,pattern){
 return object(q)&&typeof q.id==='string'&&q.id.startsWith('holdout:'+packetId+':')&&validId(q.id.slice(('holdout:'+packetId+':').length))&&pattern.sections.some(s=>s.subject===q.subject)&&text(q.chapter,150)&&text(q.type,150)&&text(q.prompt)&&text(q.solution)&&['Easy','Medium','Hard'].includes(q.difficulty)&&Number.isFinite(q.expected)&&q.expected>0&&q.expected<=7200&&Array.isArray(q.options)&&q.options.length===5&&q.options.every(scalar)&&new Set(q.options.map(norm)).size===5&&q.options.includes(q.answer)&&!q.setId&&!q.diagram&&(!('passage' in q)||text(q.passage))&&(!('passageTitle' in q)||text(q.passageTitle,200));
}
export function validatePacket(p,pattern){
 if(!object(p)||p.schema!=='prepatlas.reserved-benchmark.v1'||!validId(p.id)||!text(p.title,200)||!text(p.author,200)||!text(p.source,500)||p.rightsConfirmed!==true||!Array.isArray(p.questions)||p.questions.length!==pattern.questions)return false;
 if(!p.questions.every(q=>validateQuestion(q,p.id,pattern))||new Set(p.questions.map(q=>q.id)).size!==pattern.questions||new Set(p.questions.map(q=>JSON.stringify([norm(q.passage||''),stem(q)]))).size!==pattern.questions)return false;
 return pattern.sections.every(s=>p.questions.filter(q=>q.subject===s.subject).length===s.questions);
}
export function importBenchmark(packet,existing,regular,pattern){
 if(!validatePacket(packet,pattern))throw Error('Invalid packet: exact subject quotas, unique reserved IDs, five distinct options, answers, solutions, source and reuse permission required. Text and passage questions only.');
 if(existing.some(p=>p.id===packet.id))throw Error('Packet ID already exists; consumed papers cannot be replaced.');
 const prior=[...regular,...existing.flatMap(p=>p.questions)],stems=new Set(prior.map(stem)),passages=new Set(prior.filter(q=>q.passage).map(q=>norm(q.passage)));
 if(packet.questions.some(q=>stems.has(stem(q))||q.passage&&passages.has(norm(q.passage))))throw Error('Packet overlaps existing practice or reserved content. Use a distinct paper.');
 // Copy the payload; input metadata is self-reported. Unknown properties are not persisted.
 return {schema:packet.schema,id:packet.id,title:packet.title,author:packet.author,source:packet.source,rightsConfirmed:true,questions:packet.questions.map(q=>({id:q.id,subject:q.subject,chapter:q.chapter,type:q.type,difficulty:q.difficulty,expected:q.expected,prompt:q.prompt,options:[...q.options],answer:q.answer,solution:q.solution,...(q.passage?{passage:q.passage}:{}),...(q.passageTitle?{passageTitle:q.passageTitle}:{})})),started:null,result:null};
}
export function validBenchmarkBook(book,pattern){
 if(!Array.isArray(book)||new Set(book.map(p=>p?.id)).size!==book.length)return false;
 const ids=new Set();for(const p of book){
  if(!validatePacket(p,pattern)||p.questions.some(q=>ids.has(q.id)))return false;for(const q of p.questions)ids.add(q.id);
  if(p.started!==null&&(!object(p.started)||!text(p.started.sessionId,100)||!Number.isFinite(p.started.at)||p.started.at<=0))return false;
  if(p.result!==null){const r=p.result;if(!p.started||!object(r)||r.id!==p.started.sessionId||r.mode!==benchmarkMode||r.reused!==0||!text(r.at,100)||!Number.isFinite(r.seconds)||r.seconds<0||r.seconds>pattern.minutes*60||!Array.isArray(r.sections)||r.sections.length!==pattern.sections.length||!pattern.sections.every(s=>{const t=r.sections.find(x=>x.subject===s.subject);return t&&t.total===s.questions&&[t.correct,t.wrong,t.attempted,t.skipped].every(n=>Number.isInteger(n)&&n>=0)&&t.correct+t.wrong===t.attempted&&t.attempted+t.skipped===t.total}))return false;}
 }return true;
}
export function consumeBenchmark(book,id,sessionId,now=Date.now()){
 const p=book.find(x=>x.id===id);if(!p||p.started||!text(sessionId,100)||!Number.isFinite(now)||now<=0)throw Error('Paper already exposed or unavailable.');
 return book.map(x=>x.id===id?{...x,started:{sessionId,at:now}}:x);
}
export function completeBenchmark(book,result,attempts,pattern){
 const p=book.find(x=>x.started?.sessionId===result.id);if(!p)throw Error('Missing exposure record');if(p.result)return book;
 if(result.mode!==benchmarkMode||result.reused!==0||attempts.length!==pattern.questions||new Set(attempts.map(a=>a.questionId)).size!==pattern.questions||attempts.some(a=>a.sessionId!==result.id)||p.questions.some(q=>!attempts.some(a=>a.questionId===q.id&&(a.answer===null||q.options.includes(a.answer))&&a.correct===(a.answer===q.answer))))throw Error('Benchmark evidence does not reconcile.');
 const answers=Object.fromEntries(attempts.filter(a=>a.answer!==null).map(a=>[a.questionId,a.answer]));
 const sections=pattern.sections.map(s=>({subject:s.subject,...sectionScore(p.questions.filter(q=>q.subject===s.subject),answers)}));
 const verified={...result,sections};const next=book.map(x=>x===p?{...x,result:verified}:x);if(!validBenchmarkBook(next,pattern))throw Error('Invalid benchmark result');return next;
}
export function benchmarkRecoveryBank(book,draft){const p=book.find(x=>x.started?.sessionId===draft.id&&!x.result);return new Map((p?.questions||[]).map(q=>[q.id,q]));}
