import {dayGoal,startDate,shift} from './mca-plan.mjs';
import {indiaDay} from './readiness.mjs';
import {taskRemaining} from './adaptive-plan.mjs';
import {air1Day} from './air1-roadmap.mjs';
const QA='Quantitative Aptitude',LR='Logical Reasoning',VA='VARC',AR='Abstract Reasoning',DI='Data Interpretation';
const rotation=[QA,LR,VA,QA,LR,AR,QA,VA,LR,DI,LR,VA];
const complex=new Set(['Seating Arrangements','Puzzles','Data Interpretation','Reading Comprehension','Geometry','Mensuration','Games and Tournaments','Routes and Networks']);
const mins=t=>{const m=/^([01]\d|2[0-3]):([0-5]\d)$/.exec(t||'');return m?Number(m[1])*60+Number(m[2]):null};
export const timeLabel=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
export const localMinute=now=>{const d=new Date(now+19800000);return d.getUTCHours()*60+d.getUTCMinutes()+(d.getUTCSeconds()>0?1:0)};
const daysBetween=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/86400000);
const round5=n=>Math.ceil(n/5)*5;
const studyKind=t=>t.schedule?.kind==='coverage';
const alreadyCovered=(s,today)=>new Set([...s.completed,...s.tasks.filter(t=>t.done&&studyKind(t)&&t.day<=today).flatMap(t=>t.schedule.conceptIds||[])]);
export function buildUnits(concepts,questions,mode='detailed'){
 const groups=new Map(),counts=new Map();
 for(const q of questions)if(q.concept)counts.set(q.concept,(counts.get(q.concept)||0)+1);
 for(const c of concepts){const key=JSON.stringify(mode==='survey'?[c.subject,c.chapter]:[c.subject,c.chapter,c.part]);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(c);}
 const units=[];
 for(const cs of groups.values()){const {subject,chapter,part}=cs[0],size=mode==='survey'?(complex.has(chapter)?8:10):(complex.has(chapter)?3:4);
  for(let i=0;i<cs.length;i+=size){const list=cs.slice(i,i+size);units.push({subject,chapter,part:mode==='survey'?[...new Set(list.map(c=>c.part))].join(' / '):part,ids:list.map(c=>c.id),titles:list.map(c=>c.title),minutes:mode==='survey'?(complex.has(chapter)?30:25):(complex.has(chapter)?45:30),survey:mode==='survey',questions:list.reduce((n,c)=>n+(counts.get(c.id)||0),0)});}
 }
 return units;
}
function remainingUnits(units,covered){return units.flatMap(u=>{const keep=u.ids.map((id,i)=>({id,title:u.titles[i]})).filter(x=>!covered.has(x.id));return keep.length?[{...u,ids:keep.map(x=>x.id),titles:keep.map(x=>x.title)}]:[]});}
function slotText(u){if(u.survey)return {text:u.chapter+' / '+u.part+' — '+u.titles.join('; ')+'. Rapidly scan rules, representative examples and traps. Flag unfamiliar concepts for deeper practice.',target:u.minutes+' min survey · '+u.ids.length+' concepts · separate chapter drills; not full mastery'};const q=Math.min(u.minutes===45?8:5,u.questions);return {text:u.chapter+' / '+u.part+' — '+u.titles.join('; ')+'. Read rules and worked examples, then solve '+(q||'available')+' practice questions; revisit misses.',target:(u.minutes===45?'25 min concepts + 20 min practice':'20 min concepts + 10 min practice')+' · '+u.ids.length+' topics · '+(q?q+' questions (sample)':'review examples / source practice')};}
function createDay(s,units,covered,date,today,now,existing=[],offset=0){
 const end=s.examDate;if(!end||date>=end)return {date,budget:0,rows:existing,phase:'Exam / no new preparation',remaining:remainingUnits(units,covered).length,mock:false};
 const cap=dayGoal(date,s.goalMinutes,s.studyOverrides);
 const study=date===today?Math.floor((s.study[date]||0)/60):0;
 const start=mins(s.timetableStart)??300,stop=mins(s.studyStopTime)??1350;
 let clock=date===today?Math.max(start,round5(localMinute(now))):start,free=Math.max(0,cap-study),since=0,breaks=0,serial=0;
 const rows=[],usedIds=new Set(s.tasks.map(t=>t.id));
 const nextId=()=>{let id;do{id='timetable:'+date+':'+serial++}while(usedIds.has(id));usedIds.add(id);return id};
 const pause=()=>{if(since<90)return 0;return breaks%3===2?30:15;};
 const place=(duration,text,subject,kind,target,ids=[],chapter='',old=null)=>{
  const gap=pause();if(duration<=0||duration>free||clock+gap+duration>stop)return false;
  if(gap){clock+=gap;since=0;breaks++}
  const schedule={start:clock,end:clock+duration,kind,target,conceptIds:ids,chapter};
  rows.push(old?{...old,minutes:(old.spentSeconds||0)/60+duration,schedule}:{id:nextId(),text,subject,day:date,minutes:duration,spentSeconds:0,done:false,auto:true,planKey:kind==='recall'?'daily-recall':kind==='mock'?'planned-mock':'timetable-'+kind,schedule});
  clock+=duration;free-=duration;since+=duration;return true;
 };
 // Existing completed work stays recorded. Manual/carried and partially worked tasks get first claim on time.
 const preserved=existing.filter(t=>t.done);
 rows.push(...preserved);
 // Do not overlap a saved completed slot when the learner finishes early.
 if(date===today)clock=Math.max(clock,...preserved.map(t=>t.schedule?.end||0));
 const pending=existing.filter(t=>!t.done&&(!t.auto||t.carried||(t.spentSeconds||0)>0||!!t.actual?.trim()));
 for(const t of pending){
  const n=taskRemaining(t);
  if(n>0&&place(n,t.text,t.subject||'Study task',t.schedule?.kind||'personal',t.schedule?.target||'Complete existing task',t.schedule?.conceptIds||[],t.schedule?.chapter||'',t)){
   if(studyKind(t))for(const id of t.schedule.conceptIds)covered.add(id);
  }else rows.push({...t,schedule:undefined});
 }
 const left=()=>remainingUnits(units,covered);
 const roadmap=air1Day(date);const phase=roadmap?.phase||(left().length?'First-pass coverage':'Mock-intensive practice');
 const completedRecall=existing.some(t=>t.done&&t.schedule?.kind==='recall');
 const existingRecall=rows.some(t=>!t.done&&t.schedule?.kind==='recall');
 const recall=Math.min(60,Math.max(0,Math.floor(cap/4/5)*5),free);
 if(!completedRecall&&!existingRecall&&recall>=10)place(recall,'Daily memory sheet: calculation speed, formulas, vocabulary and spaced recall','Revision','recall','Recall before reveal; mark errors for tomorrow');
 // Diagnostic on first feasible day, then one full mock every fourth calendar day during coverage.
 // After coverage, use every feasible day except the final two days. Never cut a full mock into fragments.
 const until=daysBetween(date,end),hasMock=rows.some(t=>t.schedule?.kind==='mock'),dueMock=until>2&&(phase==='Mock-intensive practice'||offset%4===0);
 let mock=hasMock;
 const plannedMocks=roadmap?roadmap.mocks:(dueMock?[{label:'Full CET mock'}]:[]);
 if(until>1&&!hasMock)for(const m of plannedMocks){
  if(free<240||clock+pause()+270>stop)break;
  if(place(120,m.label+' — 150 questions, no aids','Mock','mock','150 questions · 120 min · record score')){mock=true;place(120,'Analyse '+m.label+': wrong, guessed, skipped and slow questions','Analysis','analysis','Redo without hints; classify every missed mark');}
 }
 if(!mock&&free>=45&&(!roadmap||roadmap.targets.length===0))place(30,'Due errors and yesterday’s weak topics — redo without notes','Revision','errors','10–15 due questions or all available; record error cause');
 // Explicit baseline chapter question targets are scheduled when time permits. Never exceed the date budget.
 if(roadmap)for(const [i,t] of roadmap.targets.entries()){
  // Read one available matching concept block first if it fits while protecting today's remaining practice quota.
  const needed=roadmap.targets.slice(i).reduce((n,x)=>n+2*x.questions,0);
  const u=left().find(x=>x.subject===t.subject&&x.chapter===t.chapter);
  if(u&&free>=needed+u.minutes&&clock+pause()+u.minutes+needed<=stop){const x=slotText(u);if(place(u.minutes,x.text,u.subject,'coverage',x.target,u.ids,u.chapter))for(const id of u.ids)covered.add(id);}
  const n=Math.min(t.questions,Math.floor(free/2),Math.floor((stop-clock-pause())/2));
  if(n<5)continue;
  place(n*2,t.chapter+' — '+t.focus+'; solve and review',t.subject,'practice',n+' distinct questions'+(n<t.questions?' of '+t.questions+' target; remainder needs rescheduling':''),[],t.chapter);
 }
 let order=offset%rotation.length,guard=0;
 while(free>=15&&guard++<100){
  if(roadmap?.phase==='Final recall / rest'||roadmap?.phase==='Exam window')break;
  const pending=left();
  if(!pending.length){
   const subject=rotation[order++%rotation.length];const label=subject===DI?QA:subject;
   const n=Math.min(30,free);
   if(!place(n,(subject===DI?'Data Interpretation':label)+' · timed mixed practice and error correction',label,'practice',n>=30?'10–20 questions / suitable complete sets; review misses':'Short timed drill and review'))break;
   continue;
  }
  let candidate=null;
  if(roadmap?.targets.length){const priorities=new Set(roadmap.targets.map(t=>t.subject+'|'+t.chapter));candidate=pending.find(u=>priorities.has(u.subject+'|'+u.chapter)&&u.minutes<=free&&clock+pause()+u.minutes<=stop)||null;}
  for(let j=0;!candidate&&j<rotation.length;j++){const subject=rotation[order++%rotation.length];const pool=pending.filter(u=>subject===DI?u.chapter===DI:u.subject===subject&&u.chapter!==DI);if(pool.length&&pool[0].minutes<=free&&clock+pause()+pool[0].minutes<=stop){candidate=pool[0];break;}}
  if(!candidate){candidate=pending.find(u=>u.minutes<=free&&clock+pause()+u.minutes<=stop)||null;}
  if(!candidate){
   const n=Math.min(15,free);if(!place(n,'Short recall and correction of recent mistakes','Revision','practice','Recall key rules; redo available errors'))break;
   continue;
  }
  const {text,target}=slotText(candidate);
  if(!place(candidate.minutes,text,candidate.subject,'coverage',target,candidate.ids,candidate.chapter))break;
  for(const id of candidate.ids)covered.add(id);
 }
 // A small leftover budget is not padded with fake tasks. Show actual available/planned minutes separately.
 const planned=rows.filter(t=>!t.done&&t.schedule).reduce((n,t)=>n+t.schedule.end-t.schedule.start,0);
 return {date,budget:cap,rows,phase,remaining:left().length,mock,planned,unallocated:Math.max(0,cap-study-planned)};
}
export function replanToday(s,units,today,now=Date.now()){
 if(today!==indiaDay(now)||today<startDate)return s;
 const covered=alreadyCovered(s,today),existing=s.tasks.filter(t=>t.day===today),d=createDay(s,units,covered,today,today,now,existing,daysBetween(startDate,today));
 return {...s,tasks:[...s.tasks.filter(t=>t.day!==today),...d.rows]};
}
export function projectTimetable(s,units,today,now=Date.now()){
 const covered=alreadyCovered(s,today),initial=covered.size,days=[];
 let completion=remainingUnits(units,covered).length===0?today:null;
 let mocks=0;
 const end=s.examDate;
 if(!end||!Number.isFinite(Date.parse(end)))return {days,completion,mocks,remaining:remainingUnits(units,covered).length,initial};
 const first=today<startDate?startDate:today;
 const byDate=new Map();for(const t of s.tasks){const a=byDate.get(t.day)||[];a.push(t);byDate.set(t.day,a);}
 for(let d=first,i=0;d<end&&i<370;d=shift(d,1),i++){
  const existing=byDate.get(d)||[];
  let row;
  if(d===today&&existing.some(t=>t.schedule)){
   for(const t of existing)if(t.schedule?.kind==='coverage')for(const id of t.schedule.conceptIds)covered.add(id);
   const mock=existing.some(t=>t.schedule?.kind==='mock'),planned=existing.filter(t=>t.schedule&&!t.done).reduce((n,t)=>n+taskRemaining(t),0);
   row={date:d,budget:dayGoal(d,s.goalMinutes,s.studyOverrides),rows:existing,phase:air1Day(d)?.phase||(remainingUnits(units,alreadyCovered(s,today)).length?'First-pass coverage':'Mock-intensive practice'),remaining:remainingUnits(units,covered).length,mock,planned,unallocated:0};
  }else row=createDay(s,units,covered,d,today,now,existing,daysBetween(startDate,d));
  days.push(row);mocks+=row.rows.filter(t=>t.schedule?.kind==='mock').length;if(!completion&&row.remaining===0)completion=d;
 }
 return {days,completion,mocks,remaining:remainingUnits(units,covered).length,initial};
}
export function validSlot(x){
 return !!x&&Number.isInteger(x.start)&&Number.isInteger(x.end)&&x.start>=0&&x.end>x.start&&x.end<=1440&&['coverage','practice','recall','errors','mock','analysis','personal'].includes(x.kind)&&typeof x.target==='string'&&typeof x.chapter==='string'&&Array.isArray(x.conceptIds)&&x.conceptIds.every(id=>typeof id==='string');
}
