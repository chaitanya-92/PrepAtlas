import {questionFingerprint} from './session-checkpoint.mjs';
import {numericOption,recomputePrompt} from './semantic-audit.mjs';
// Original training bank assembly. Public analyses inform proportions, not copied questions.
export const MOCK_COUNT=40;
const levels=['Easy','Medium','Hard'];
const subjects=['Logical Reasoning','Abstract Reasoning','Quantitative Aptitude','VARC'];
const challenge=new Set([13,17,21,24,28,31,34,36]),stretch=new Set([37,38]);
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const norm=x=>String(x??'').normalize('NFKC').replace(/[−–—]/g,'-').replace(/\s+/g,' ').trim().toLowerCase();
const hash=s=>{let n=2166136261;for(let i=0;i<s.length;i++){n^=s.charCodeAt(i);n=Math.imul(n,16777619)}return n>>>0};
const unique=a=>new Set(a).size===a.length;
const optionKey=(x,subject)=>{const n=subject==='Quantitative Aptitude'?numericOption(x):null;return n?'n:'+n.join('/'):norm(x)};
export const mockModePrefix='Full mock · Series ';
export const isSeriesMode=mode=>typeof mode==='string'&&mode.startsWith(mockModePrefix);
export function blueprint(number){
 const tier=stretch.has(number)?'Stretch':challenge.has(number)?'Challenge':'CET-style';
 const mix=tier==='Stretch'?[.15,.60,.25]:tier==='Challenge'?[.20,.60,.20]:number<=4?[.30,.58,.12]:[.25,.60,.15];
 // Mixed prior-slot profiles: standalone-heavy / balanced / set-heavy. Not official quotas.
 const v=(number-1)%8,lrSets=[8,14,24,12,9,24,15,12][v],verbal=[10,9,8,11,8,10,9,12][v],patterns=[20,15,10,16,20,10,15,16][v],spatial=[12,10,9,11,12,9,10,10][v];
 const rc=[5,10,15,10,5,10,5,10][v],vocab=[14,9,7,9,13,9,13,9][v],grammar=[10,10,8,10,11,9,10,10][v],paragraph=[8,8,7,8,8,8,9,8][v];
 return {number,tier,mix,profile:['Standalone LR / VA-heavy','Balanced','Puzzle-rich / RC-heavy','Calculation-speed','Standalone LR / no DI','Set-heavy','Vocabulary-speed','Mixed simulation'][v],maxSharedLR:[0,15,25,12,5,28,15,15][v],targets:{
  [subjects[0]]:{arrangements:lrSets,patterns,spatial,verbal,logic:60-lrSets-patterns-spatial-verbal},
  [subjects[1]]:{pattern:4,transform:3,spatial:3},
  [subjects[2]]:{arithmetic:[19,18,17,20,22,18,20,19][v],di:[8,8,10,6,0,10,6,8][v],numbers:[5,5,5,5,7,5,5,5][v],algebra:[3,3,3,3,5,3,4,3][v],geometry:[3,3,3,3,4,2,3,3][v],modern:[2,3,2,3,2,2,2,2][v]},
  [subjects[3]]:{rc,vocab,grammar,paragraph,critical:40-rc-vocab-grammar-paragraph}
 }};
}
export function topicBucket(q){
 const c=q.chapter==='Number Series'?'Series':q.chapter;
 switch(q.subject){
  case 'Logical Reasoning':
   if(['Seating Arrangements','Puzzles','Machine Input-Output','Selection and Distribution','Games and Tournaments','Routes and Networks'].includes(c))return 'arrangements';
   if(['Series','Alphabet Test','Number Test','Missing Character','Analogy','Classification','Coding-Decoding','Mathematical Operations'].includes(c))return 'patterns';
   if(['Blood Relations','Direction Sense','Ranking and Ordering','Clocks and Calendars'].includes(c))return 'spatial';
   if(['Statement and Conclusion','Statement and Assumption','Statement and Arguments','Course of Action','Cause and Effect','Critical Reasoning','Logical Sequence of Words'].includes(c))return 'verbal';
   return 'logic';
  case 'Abstract Reasoning':
   return ['Figure Series','Figure Analogy','Figure Classification','Figure Matrix','Figure Completion'].includes(c)?'pattern':['Mirror and Water Images','Paper Folding and Cutting','Pattern Assembly'].includes(c)?'transform':'spatial';
  case 'Quantitative Aptitude':
   return ({Arithmetic:'arithmetic','Data Interpretation':'di','Number Systems':'numbers',Algebra:'algebra',Geometry:'geometry',Mensuration:'geometry','Modern Mathematics':'modern'})[c]||'arithmetic';
  case 'VARC':
   return c==='Reading Comprehension'?'rc':c==='Vocabulary'||c==='Fill in the Blanks'?'vocab':c==='Grammar'||c==='Sentence Correction'?'grammar':c==='Critical Reading'?'critical':'paragraph';
  default:return 'other';
 }
}
export function contentSignature(q,context){return JSON.stringify([q.subject,norm(context),norm(q.prompt),q.diagram||null])}
function signature(q,context){return contentSignature(q,context)}
export function prepareMockGroups(bank,sets,blockedIds=[]){
 const blocked=new Set(blockedIds),contexts=new Map(sets.map(s=>[s.id,s])),ids=new Map(),signatures=new Map(),conflicts=new Set(),duplicates=new Set(),raw=new Map();
 for(const q of bank)ids.set(q.id,(ids.get(q.id)||0)+1);
 const valid=q=>!blocked.has(q.id)&&ids.get(q.id)===1&&typeof q.id==='string'&&q.id&&subjects.includes(q.subject)&&typeof q.prompt==='string'&&q.prompt.trim()&&typeof q.solution==='string'&&q.solution.trim()&&levels.includes(q.difficulty)&&Number.isFinite(q.expected)&&q.expected>0&&Array.isArray(q.options)&&q.options.length===5&&q.options.every(x=>typeof x==='string'&&x.trim()||typeof x==='number'&&Number.isFinite(x))&&unique(q.options.map(x=>optionKey(x,q.subject)))&&q.options.includes(q.answer)&&(!q.setId||!!contexts.get(q.setId)?.context?.trim())&&(!q.passage||typeof q.passage==='string');
 for(const q of bank){
  const ctx=q.passage||contexts.get(q.setId)?.context||'';
  const key=q.subject+'|'+(q.setId?'set:'+q.setId:q.passage?'passage:'+norm(q.passage):'single:'+q.id);
  const g=raw.get(key)||{key,contextKey:ctx?JSON.stringify([q.subject,norm(ctx),contexts.get(q.setId)?.diagram||null]):'',questions:[],valid:true};g.questions.push(q);raw.set(key,g);
  if(!valid(q)){g.valid=false;continue}
  if(q.subject==='Quantitative Aptitude'&&!ctx){const solved=recomputePrompt(q.prompt),n=numericOption(q.answer);if(solved&&(!n||Math.abs(Number(n[0])/Number(n[1])-solved.value)>1e-9*Math.max(1,Math.abs(solved.value))))g.valid=false;}
  const sig=signature(q,ctx),prev=signatures.get(sig),answer=optionKey(q.answer,q.subject);
  if(prev&&prev.id!==q.id){if(prev.answer!==answer){conflicts.add(prev.key);conflicts.add(key)}else if(prev.key!==key)duplicates.add(key);else conflicts.add(key)}else signatures.set(sig,{key,id:q.id,answer});
 }
 // If a stimulus contains a blocked item, duplicate or conflicting key, exclude the whole group.
 const list=[...raw.values()].filter(g=>g.valid&&!conflicts.has(g.key)&&!duplicates.has(g.key));
 list.sort((a,b)=>a.key<b.key?-1:a.key>b.key?1:0);
 const seenContext=new Set(),groups=[];
 for(const g of list){if(g.contextKey&&seenContext.has(g.contextKey))continue;if(g.contextKey)seenContext.add(g.contextKey);
  const qs=g.questions,subject=qs[0].subject,bucket=topicBucket(qs[0]);if(!qs.every(q=>q.subject===subject&&topicBucket(q)===bucket))continue;
  const difficulty=levels.map(l=>qs.filter(q=>q.difficulty===l).length);
  groups.push({...g,subject,bucket,size:qs.length,difficulty,seconds:qs.reduce((n,q)=>n+q.expected,0),chapters:[...new Set(qs.map(q=>q.chapter))]});
 }
 return {groups,excluded:bank.length-groups.reduce((n,g)=>n+g.size,0)};
}
function reachable(counts,amount){if(amount===0)return true;if(amount<0)return false;const dp=new Uint8Array(amount+1);dp[0]=1;for(const [size,n] of counts){for(let j=0;j<Math.min(n,Math.floor(amount/size));j++)for(let k=amount;k>=size;k--)if(dp[k-size])dp[k]=1;}return !!dp[amount]}
function pickGroups(pool,requested,ctx,allowShort=false){
 pool=pool.filter(g=>!ctx.usage.has(g.key));
 let left=requested;const selected=[],counts=new Map();for(const g of pool)if(!ctx.chosen.has(g.key)&&g.size<=requested)counts.set(g.size,(counts.get(g.size)||0)+1);
 if(!reachable(counts,left)){if(!allowShort)return null;while(left>0&&!reachable(counts,left))left--;}
 while(left>0){
  const possible=new Set();
  for(const [size,n] of counts){if(n<=0||size>left)continue;counts.set(size,n-1);if(reachable(counts,left-size))possible.add(size);counts.set(size,n)}
  let best=null,bestScore=Infinity;
  for(const g of pool){
   if(ctx.chosen.has(g.key)||!possible.has(g.size))continue;
   if(ctx.maxShared!==undefined&&g.size>1&&ctx.shared+g.size>ctx.maxShared)continue;
   const used=0;
   // A previously selected group is never eligible.
   const n=ctx.actual.reduce((a,b)=>a+b,0),quota=ctx.target.reduce((a,b)=>a+b,0);
   // Prefer the desired mix throughout the section, not merely when a quota is exhausted.
   const difficulty=ctx.target.map((t,i)=>Math.abs(ctx.actual[i]+g.difficulty[i]-t*(n+g.size)/quota)-Math.abs(ctx.actual[i]-t*n/quota)).reduce((sum,v)=>sum+v,0)/g.size;
   // A limited hard-question budget outranks freshness when the two conflict.
   // No repeated group is eligible; prefer suitable fresh items.
   const hardCap=Math.ceil(ctx.target[2]-1e-9);
   const overHard=Math.max(0,ctx.actual[2]+g.difficulty[2]-hardCap)-Math.max(0,ctx.actual[2]-hardCap);
   if(overHard>0)continue;
   const chapterPenalty=g.chapters.reduce((n,c)=>n+(ctx.chapters.get(c)||0),0)/g.chapters.length;
   const conceptPenalty=g.questions.reduce((n,q)=>n+(ctx.concepts.get(q.concept||q.id)||0),0)/g.size;
   const preferredSeconds=ctx.tier==='Stretch'?55:ctx.tier==='Challenge'?50:44;
   const timePenalty=Math.abs(g.seconds/g.size-preferredSeconds)/80;
   const tie=hash(ctx.seed+'|'+g.key)/4294967296;
   const score=overHard*10000+used*1000+difficulty*35+chapterPenalty*.12+conceptPenalty*.8+timePenalty+tie;
   if(score<bestScore){bestScore=score;best=g}
  }
  if(!best)return allowShort?selected:null;
  selected.push(best);ctx.chosen.add(best.key);ctx.shared+=best.size>1?best.size:0;counts.set(best.size,counts.get(best.size)-1);left-=best.size;
  best.difficulty.forEach((n,i)=>ctx.actual[i]+=n);for(const q of best.questions){ctx.chapters.set(q.chapter,(ctx.chapters.get(q.chapter)||0)+1);const c=q.concept||q.id;ctx.concepts.set(c,(ctx.concepts.get(c)||0)+1);}
 }
 return selected;
}
function sectionPlan(pool,subject,quota,bp,usage){
 const targets=bp.targets[subject],chosen=new Set(),actual=[0,0,0],ctx={chosen,actual,target:bp.mix.map(x=>x*quota),chapters:new Map(),concepts:new Map(),usage,seed:'prepatlas-mocks-v1:'+bp.number+':'+subject,tier:bp.tier,shared:0,maxShared:subject==='Logical Reasoning'?bp.maxSharedLR:undefined};
 if(subject==='Logical Reasoning'&&bp.maxSharedLR===0)pool=pool.filter(g=>g.size===1);
 if(subject==='Quantitative Aptitude'&&targets.di===0)pool=pool.filter(g=>g.bucket!=='di');
 const result=[];
 // Group integrity is strict; approximate topic targets may be relaxed if exact groups cannot fill them.
 // Pick RC/DI first to avoid consuming their complete stimulus groups in generic filling.
 const entries=Object.entries(targets).sort(([a],[b])=>a==='rc'||a==='di'?-1:b==='rc'||b==='di'?1:0);
 for(const [bucket,n] of entries){const remaining=quota-result.reduce((s,g)=>s+g.size,0);if(!remaining)break;const g=pickGroups(pool.filter(g=>g.bucket===bucket),Math.min(n,remaining),ctx,true);if(g)result.push(...g);}
 const left=quota-result.reduce((s,g)=>s+g.size,0);
 if(left>0){const fillPool=pool.filter(g=>g.bucket!=='rc'&&g.bucket!=='di');const more=pickGroups(fillPool,left,ctx);if(!more){
  // A quota allocation can leave only an incompatible group size. Retry exact selection from full pool.
  // Do not silently drop required RC/DI groups. A shortfall must be filled by expanding the bank.
  return null;
 }result.push(...more)}
 return result;
}
export function buildMockSeries(bank,sets,pattern,blockedIds=[]){
 const {groups,excluded}=prepareMockGroups(bank,sets,blockedIds),bySubject=new Map(subjects.map(s=>[s,groups.filter(g=>g.subject===s)])),usage=new Map(),papers=[],allIds=new Set();
 const patternOK=pattern.questions===150&&pattern.minutes===120&&pattern.sections.length===4&&subjects.every((s,i)=>pattern.sections.some(x=>x.subject===s&&x.questions===[60,10,40,40][i]));
 if(!patternOK)return {papers,excluded,uniqueQuestions:0,repeatedSlots:0,reason:'Configured exam pattern differs from 150/120 blueprint.'};
 for(let n=1;n<=MOCK_COUNT;n++){
  const bp=blueprint(n),questions=[],sections=[],selected=[];
  for(const s of pattern.sections){
   const gs=sectionPlan(bySubject.get(s.subject)||[],s.subject,s.questions,bp,usage);
   if(!gs)return {papers,excluded,uniqueQuestions:allIds.size,repeatedSlots:papers.length*150-allIds.size,reason:'Insufficient eligible complete groups in '+s.subject+' for paper '+n};
   // Preserve the internal order of each set/passage while mixing groups within section.
   gs.sort((a,b)=>hash(n+'|order|'+a.key)-hash(n+'|order|'+b.key));
   const items=gs.flatMap(g=>g.questions);selected.push(...gs);questions.push(...items);
   const topics={};for(const q of items){const t=topicBucket(q);topics[t]=(topics[t]||0)+1}
   sections.push({subject:s.subject,total:items.length,levels:levels.map(l=>items.filter(q=>q.difficulty===l).length),topics,target:bp.targets[s.subject],seconds:items.reduce((k,q)=>k+q.expected,0),sharedGroups:gs.filter(g=>g.size>1).length,sharedQuestions:gs.filter(g=>g.size>1).reduce((n,g)=>n+g.size,0)});
  }
  if(questions.length!==pattern.questions||!unique(questions.map(q=>q.id)))return {papers,excluded,uniqueQuestions:allIds.size,repeatedSlots:papers.length*150-allIds.size,reason:'Invalid paper '+n};
  const repeats=questions.filter(q=>allIds.has(q.id)).length;
  if(repeats)return {papers,excluded,uniqueQuestions:allIds.size,repeatedSlots:0,reason:'Cross-paper repeat detected in paper '+n};
  const version=hash(questions.map(q=>q.id+':'+questionFingerprint(q)).join('|')).toString(16).padStart(8,'0');
  const id=String(n).padStart(2,'0'),mode=mockModePrefix+id+' · '+version;
  papers.push({id,number:n,tier:bp.tier,profile:bp.profile,version,mode,mix:bp.mix,questions,sections,repeats,levels:levels.map(l=>questions.filter(q=>q.difficulty===l).length),seconds:questions.reduce((s,q)=>s+q.expected,0)});
  for(const g of selected)usage.set(g.key,(usage.get(g.key)||0)+1);for(const q of questions)allIds.add(q.id);
 }
 return {papers,excluded,uniqueQuestions:allIds.size,repeatedSlots:papers.length*150-allIds.size,reason:null};
}

// Numeric-placeholder fingerprints are advisory: related calculation templates can legitimately recur with new data.
export function paperQuality(p){const stems=new Map(),families=new Map(),positions=[0,0,0,0,0];for(const q of p.questions){const key=q.subject+'|'+norm(q.prompt).replace(/\\d+(?:\\.\\d+)?/g,'#');if(!q.passage&&!q.setId)stems.set(key,(stems.get(key)||0)+1);const family=q.subject+'|'+q.chapter+'|'+(q.concept||q.type);families.set(family,(families.get(family)||0)+1);positions[q.options.indexOf(q.answer)]++;}return {answerPositions:positions,repeatedTemplateSlots:[...stems.values()].reduce((n,x)=>n+Math.max(0,x-1),0),maxSameConcept:Math.max(0,...families.values()),distinctConceptFamilies:families.size};}
