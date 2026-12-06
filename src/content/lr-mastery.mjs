import {buildExamGroups} from './cet-exam.mjs';
export const lrChapter=q=>q.chapter==='Number Series'?'Series':q.chapter||'Unclassified';
export const masteryModes={sectional:{count:60,seconds:44*60},chapter:{count:20,seconds:15*60},weak:{count:20,seconds:15*60},speed15:{count:10,seconds:150},speed30:{count:10,seconds:300},speed60:{count:10,seconds:600},strategy:{count:30,seconds:1200},challenge:{count:20,seconds:1200}};
export function conceptEvidence(bank,attempts){
 const byId=new Map(bank.map(q=>[q.id,q])),first=new Map();
 for(const a of [...attempts].sort((x,y)=>String(x.at).localeCompare(String(y.at))))if(!a.revision&&!first.has(a.questionId)&&byId.has(a.questionId))first.set(a.questionId,a);
 const stats=new Map();
 for(const [id,a] of first){const q=byId.get(id),key=q.concept||'unclassified',s=stats.get(key)||{id:key,chapter:lrChapter(q),total:0,correct:0,skipped:0,slow:0,seconds:0,attempted:0};s.total++;if(a.answer==null)s.skipped++;else{s.attempted++;s.seconds+=Number(a.seconds)||0;if(a.correct)s.correct++;if(a.seconds>q.expected)s.slow++;}stats.set(key,s);}
 return [...stats.values()].map(s=>({...s,accuracy:Math.round(100*s.correct/s.total),average:s.attempted?Math.round(s.seconds/s.attempted):null,priority:(s.total-s.correct)*2+s.slow,mastered:s.total>=5&&s.correct/s.total>=.9&&s.slow/s.total<=.2})).sort((a,b)=>b.priority-a.priority||a.accuracy-b.accuracy||a.id.localeCompare(b.id));
}
export function selectLRMastery(bank,attempts,config,extraSeen=[],random=Math.random){
 const mode=masteryModes[config.mode];if(!mode)return null;
 const lr=bank.filter(q=>q.subject==='Logical Reasoning'),seen=new Set([...attempts.map(a=>a.questionId),...extraSeen]),evidence=new Map(conceptEvidence(lr,attempts).map(s=>[s.id,s]));
 let groups=buildExamGroups(lr,'Logical Reasoning').filter(g=>g.every(q=>!seen.has(q.id)));
 if(config.mode==='chapter')groups=groups.filter(g=>g.every(q=>lrChapter(q)===config.chapter));
 if(config.mode.startsWith('speed'))groups=groups.filter(g=>g.length===1&&!g[0].setId);
 if(config.difficulty&&config.difficulty!=='All levels'&&config.difficulty!=='Adaptive')groups=groups.filter(g=>g.every(q=>q.difficulty===config.difficulty));
 if(config.mode==='challenge')groups=groups.filter(g=>g.every(q=>q.id.startsWith('lr-final-')));
 if(config.mode==='weak')groups=groups.filter(g=>g.some(q=>(evidence.get(q.concept)?.priority||0)>0));
 const scored=groups.map(g=>{let weakness=g.reduce((s,q)=>s+(evidence.get(q.concept)?.priority||0),0)/g.length,adaptive=config.difficulty==='Adaptive'?g.reduce((s,q)=>s+(evidence.get(q.concept)?.mastered?(q.difficulty==='Hard'?0:1):(q.difficulty==='Hard'?1:0)),0)/g.length:0;return {g,rank:(config.mode==='weak'?-Math.min(weakness,20):0)+adaptive+random()*.3};}).sort((a,b)=>a.rank-b.rank);
 // Round-robin chapter queues keep the mixed sectional broad without claiming official chapter weights.
 let ranked=scored.map(x=>x.g);
 if(config.mode==='sectional'||config.mode==='strategy'){let buckets=new Map();for(const g of ranked){let key=lrChapter(g[0]);if(!buckets.has(key))buckets.set(key,[]);buckets.get(key).push(g);}let queues=[...buckets.values()];ranked=[];while(queues.some(x=>x.length)){for(const x of queues)if(x.length)ranked.push(x.shift());}}
 // Prefer earlier groups, never split a stimulus. Exact capacity is mandatory.
 const dp=Array(mode.count+1).fill(null);dp[0]=[];
 for(const g of ranked){for(let n=mode.count;n>=g.length;n--)if(dp[n]===null&&dp[n-g.length]!==null)dp[n]=[...dp[n-g.length],g];if(dp[mode.count])break;}
 if(!dp[mode.count])return null;
 const questions=dp[mode.count].flat();return {questions,seconds:mode.seconds,chapters:new Set(questions.map(lrChapter)).size,groups:dp[mode.count].length};
}
export function masteryReview(questions,records){
 const byId=new Map(records.map(a=>[a.questionId,a])),rows=new Map();
 for(const q of questions){const key=q.concept||'unclassified',a=byId.get(q.id),r=rows.get(key)||{id:key,chapter:lrChapter(q),total:0,correct:0,skipped:0,slow:0,seconds:0};r.total++;if(a?.correct)r.correct++;if(a?.answer==null)r.skipped++;if(a?.answer!=null&&a.seconds>q.expected)r.slow++;r.seconds+=a?.seconds||0;rows.set(key,r);}
 return [...rows.values()].sort((a,b)=>(b.total-b.correct+b.slow)-(a.total-a.correct+a.slow)||a.id.localeCompare(b.id));
}
