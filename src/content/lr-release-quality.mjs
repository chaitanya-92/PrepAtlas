// Local first-attempt evidence only. Never replace original difficulty labels.
export function conceptCalibration(concepts,bank,attempts){
 const byId=new Map(bank.map(q=>[q.id,q])),first=new Map(),rows=new Map(concepts.map(c=>[c.id,{id:c.id,title:c.title,chapter:c.chapter,bank:0,answered:0,correct:0,skipped:0,times:[],ratios:[]}]));
 for(const q of bank)if(rows.has(q.concept))rows.get(q.concept).bank++;
 for(const a of [...attempts].sort((a,b)=>String(a.at).localeCompare(String(b.at))))if(!a.revision&&byId.has(a.questionId)&&!first.has(a.questionId))first.set(a.questionId,a);
 for(const [id,a] of first){const q=byId.get(id),r=rows.get(q.concept);if(!r)continue;if(a.answer==null){r.skipped++;continue;}r.answered++;if(a.correct)r.correct++;if(Number.isFinite(a.seconds)&&a.seconds>0&&q.expected>0){r.times.push(a.seconds);r.ratios.push(a.seconds/q.expected);}}
 const median=a=>{const s=[...a].sort((x,y)=>x-y),i=s.length>>1;return s.length?s.length%2?s[i]:(s[i-1]+s[i])/2:null;};
 return [...rows.values()].map(({times,ratios,...r})=>{const accuracy=r.answered?Math.round(100*r.correct/r.answered):null,ratio=median(ratios),ready=r.answered>=10&&times.length>=10;return {...r,timed:times.length,accuracy,medianSeconds:median(times),ratio,band:!ready?'Insufficient evidence':accuracy<60?'Challenging':accuracy>=85&&ratio<=1?'Comfortable':'Developing'};}).sort((a,b)=>Number(a.band==='Insufficient evidence')-Number(b.band==='Insufficient evidence')||(a.accuracy??101)-(b.accuracy??101)||b.skipped-a.skipped||a.title.localeCompare(b.title));
}
export function reviewBatch(items,reviews,flags,limit=50,offset=0){
 const priority=x=>{let r=reviews[x.id];return flags[x.id]?0:r?.version===x.version&&['revise','reject'].includes(r.decision)?1:r?.version!==x.version?2:3;};
 const ranked=[...items].sort((a,b)=>priority(a)-priority(b)||a.chapter.localeCompare(b.chapter)||a.id.localeCompare(b.id));
 return ranked.slice(Math.max(0,offset),Math.max(0,offset)+Math.max(1,Math.min(250,limit)));
}
export function reviewProgress(items,reviews){let total=items.length,approved=0,revision=0,pending=0;for(const x of items){let r=reviews[x.id];if(r?.version!==x.version)pending++;else if(r.decision==='approve')approved++;else if(['revise','reject'].includes(r.decision))revision++;else pending++;}return {total,approved,revision,pending};}
