import {taskRemaining} from './adaptive-plan.mjs';
import {horizon,preparationBudget,indiaDay} from './readiness.mjs';
export const startDate='2026-12-07';
export const electives=['Fundamentals of Cloud Computing','Fundamentals of Data Science','Introduction to Cyber Security','Web Development'];
export const university={'2026-12-28':'Python Programming','2026-12-29':'Data Structures and Algorithms','2026-12-30':'Advanced DBMS','2026-12-31':'Business Statistics','2027-01-02':'Software Engineering and Project Management','2027-01-04':'Elective'};
export const shift=(d,n)=>new Date(Date.parse(d+'T00:00:00Z')+n*86400000).toISOString().slice(0,10);
export function commitments(d,elective=''){
 const items=[];
 if(d==='2026-12-19')items.push('Internal: Mini Project (time unconfirmed)');
 if(d==='2026-12-20')items.push('Internal: Practical (time unconfirmed)');
 if(d>='2026-12-26'&&d<='2026-12-30')items.push('Internal theory window (subject/time unconfirmed)');
 if(university[d])items.push('University: '+(university[d]==='Elective'?(elective||'Elective — select subject'):university[d])+' · 10:00–12:30 · report by 09:30');
 return {items,conflict:d>='2026-12-28'&&d<='2026-12-30'};
}
export function dayLimit(d){
 if(d<startDate)return 0;
 if(d<='2026-12-17')return 660;
 if(d==='2026-12-18')return 360;
 if(d<='2026-12-20')return 180;
 if(d<='2026-12-23')return 540;
 if(d<='2026-12-25')return 360;
 if(d<='2026-12-31')return 120;
 if(d<='2027-01-04')return university[d]?180:240;
 if(d==='2027-01-27'||d==='2027-03-31'||d==='2027-01-31')return 240;
 if(d>='2027-01-28'&&d<='2027-01-30')return 0;
 if(d>='2027-04-01'&&d<='2027-04-03')return 0;
 return 660;
}
export function dayGoal(d,goal,overrides={}){
 const limit=Math.min(dayLimit(d),Math.max(0,Math.floor(goal)));
 const custom=overrides?.[d];
 return Number.isFinite(custom)?Math.min(limit,Math.max(0,Math.floor(custom))):limit;
}
export function totalMinutes(from,to,goal,overrides={}){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(from)||!/^\d{4}-\d{2}-\d{2}$/.test(to)||!Number.isFinite(Date.parse(from))||!Number.isFinite(Date.parse(to)))return 0;
 let n=0;for(let d=from;d<to;d=shift(d,1))n+=dayGoal(d,goal,overrides);return n;
}
export function calendarBudget(s,d,now=Date.now()){
 return d===indiaDay(now)?preparationBudget(s.examDate,dayGoal(d,s.goalMinutes,s.studyOverrides),s.study[d]||0,s.studyStopTime,now):d>=s.examDate&&s.examDate?0:Math.max(0,dayGoal(d,s.goalMinutes,s.studyOverrides)-Math.floor((s.study[d]||0)/60));
}
export function calendarHorizon(s,now=Date.now()){
 const d=indiaDay(now),h=horizon(s.examDate,now,dayGoal(d,s.goalMinutes,s.studyOverrides),s.study[d]||0,s.studyStopTime);
 if(!h)return null;
 const minutes=h.remainingToday+totalMinutes(shift(d,1),s.examDate,s.goalMinutes,s.studyOverrides);
 const reserveStart=shift(s.examDate,-h.reserveDays),reserveMinutes=Math.min(minutes,totalMinutes(reserveStart>d?reserveStart:d,s.examDate,s.goalMinutes,s.studyOverrides));
 return {...h,minutes,reserveMinutes,foundationMinutes:minutes-reserveMinutes};
}
const firstMocks=new Set(['2026-12-07','2026-12-13','2026-12-17','2027-01-09']);
export function mockMinutes(d,goal,overrides={}){
 const candidate=firstMocks.has(d)||(d>='2027-01-11'&&d<='2027-01-26')||(d>='2027-02-01'&&d<='2027-03-30'&&new Date(d+'T00:00:00Z').getUTCDay()!==0);
 return candidate&&dayGoal(d,goal,overrides)>=480?240:0;
}
export function phaseLabel(d){
 return d<='2026-12-18'?'High-priority coverage':d<='2027-01-04'?'MCA-adjusted revision':d<='2027-01-10'?'First-pass consolidation':d<='2027-01-27'?'Attempt 1 timed practice':d<='2027-01-31'?'Attempt 1 / recovery':d<='2027-02-28'?'Advanced mastery':'Attempt 2 peak practice';
}
const groups=[
 ['2026-12-07','Quantitative Aptitude',['Arithmetic']],
 ['2026-12-08','Logical Reasoning',['Series','Alphabet Test','Number Test','Missing Character','Analogy','Classification']],
 ['2026-12-09','Logical Reasoning',['Coding-Decoding','Blood Relations','Direction Sense','Ranking and Ordering']],
 ['2026-12-10','VARC',['Reading Comprehension','Vocabulary','Grammar','Sentence Correction']],
 ['2026-12-11','Logical Reasoning',['Seating Arrangements','Puzzles']],
 ['2026-12-12','Quantitative Aptitude',['Number Systems']],
 ['2026-12-13','Abstract Reasoning',['Figure Series','Figure Analogy','Figure Classification','Figure Matrix']],
 ['2026-12-14','Logical Reasoning',['Syllogism','Inequalities','Venn Diagrams','Machine Input-Output']],
 ['2026-12-15','VARC',['Para Jumbles','Para Completion','Fill in the Blanks']],
 ['2026-12-16','Quantitative Aptitude',['Data Interpretation','Algebra']],
 ['2026-12-17','Logical Reasoning',['Statement and Conclusion','Statement and Assumption','Statement and Arguments','Critical Reasoning']],
 ['2026-12-18','Abstract Reasoning',['Mirror and Water Images','Paper Folding and Cutting','Embedded Figures']],
 ['2026-12-21','Logical Reasoning',['Course of Action','Cause and Effect','Data Sufficiency','Clocks and Calendars','Mathematical Operations']],
 ['2026-12-22','VARC',['Para Summary','Odd Sentence Out','Critical Reading']],
 ['2026-12-23','Quantitative Aptitude',['Geometry','Mensuration']],
 ['2026-12-24','Abstract Reasoning',['Cubes and Dice','Counting Figures','Figure Completion','Pattern Assembly']],
 ['2027-01-05','Quantitative Aptitude',['Modern Mathematics']],
 ['2027-01-06','Logical Reasoning',['Logical Sequence of Words','Selection and Distribution','Games and Tournaments','Routes and Networks','Binary Logic']]
];
export function chapterPriority(subject,chapter,date){
 const entry=groups.find(g=>g[1]===subject&&g[2].includes(chapter));
 return entry&&entry[0]<=date?1:0;
}
export function dailyChapters(date){return groups.filter(g=>g[0]===date).map(g=>g[1]+': '+g[2].join(', '));}
export function mcaPrep(d){if(d<'2026-12-18'||d>'2027-01-04')return 'No MCA block assumed; adjust for actual college commitments.';return commitments(d).items.length?'Reserve exam, travel, meals, recovery and next-paper study first.':'Reserve 4–6 hours for the next MCA paper; adjust for actual needs.';}

/** Move whole unfinished overdue tasks to capacity-checked days. Never mutate the input or split records. */
export function redistributeBacklog(s,from,through=from){
 const end=s.examDate, candidates=s.tasks.filter(t=>!t.done&&t.day<=through&&taskRemaining(t)>0).sort((a,b)=>a.day.localeCompare(b.day));
 if(!end||from>=end||!Number.isFinite(Date.parse(end)))return {tasks:s.tasks,moves:[],unplaced:candidates.map(t=>t.id)};
 const candidateIds=new Set(candidates.map(t=>t.id)),busy=new Map(),recall=new Set(),mock=new Set();
 for(const t of s.tasks){if(t.day<from||candidateIds.has(t.id))continue;
  busy.set(t.day,(busy.get(t.day)||0)+taskRemaining(t));
  if(t.planKey==='daily-recall')recall.add(t.day);
  if(t.planKey==='planned-mock')mock.add(t.day);
 }
 const free=new Map();
 for(let d=from;d<end;d=shift(d,1)){
  const goal=dayGoal(d,s.goalMinutes,s.studyOverrides);
  const spent=Math.ceil((s.study[d]||0)/60),reserve=(!recall.has(d)?Math.min(60,goal):0)+(!mock.has(d)?mockMinutes(d,s.goalMinutes,s.studyOverrides):0);
  free.set(d,Math.max(0,goal-spent-(busy.get(d)||0)-reserve));
 }
 const replacements=new Map(),moves=[],unplaced=[];
 for(const t of candidates){
  const minutes=taskRemaining(t);
  // A dated full mock is kept as backlog instead of duplicating a future scheduled mock.
  if(t.planKey==='planned-mock'){unplaced.push(t.id);continue}
  let target;for(const [d,left] of free)if(d>t.day&&left>=minutes){target=d;break}
  if(!target){unplaced.push(t.id);continue}
  free.set(target,free.get(target)-minutes);
  replacements.set(t.id,{...t,day:target,minutes,spentSeconds:0,carried:true,carriedFrom:t.day,carryHistory:[...(t.carryHistory||[]),{day:t.day,spentSeconds:t.spentSeconds||0,minutes:t.minutes??30}]});
  moves.push({id:t.id,text:t.text,from:t.day,to:target,minutes});
 }
 return {tasks:s.tasks.map(t=>replacements.get(t.id)||t),moves,unplaced};
}
