export const subjects=[['Logical Reasoning',60],['Quantitative Aptitude',40],['VARC',40],['Abstract Reasoning',10]];
export const clock=s=>{s=Math.max(0,Math.floor(s||0));return [Math.floor(s/3600),Math.floor(s%3600/60),s%60].map(n=>String(n).padStart(2,'0')).join(':')};
export const remainingMinutes=(goal,seconds)=>Math.max(0,Math.floor(goal-(seconds||0)/60+1e-9));
export const taskRemaining=t=>t.done?0:Math.max(0,Math.ceil((t.minutes??30)-(t.spentSeconds||0)/60-1e-9));
export function allocate(total,weights){total=Math.max(0,Math.floor(total));const sum=weights.reduce((a,b)=>a+b,0);if(!sum)return weights.map(()=>0);const exact=weights.map(w=>total*w/sum),out=exact.map(Math.floor);let left=total-out.reduce((a,b)=>a+b,0);const order=exact.map((x,i)=>({i,r:x-out[i]})).sort((a,b)=>b.r-a.r||a.i-b.i);for(let i=0;i<left;i++)out[order[i].i]++;return out;}
export function buildPlan({date,goal,study,tasks,revisionMinutes,revisionDone,focus,mockMinutes=0}){
 const budget=remainingMinutes(goal,study),today=tasks.filter(t=>t.day===date),existing=today.filter(t=>!t.done);
 const manual=existing.filter(t=>!t.auto||t.carried),reserved=manual.reduce((n,t)=>n+taskRemaining(t),0);
 // Preserve all existing task identities and records; update only planned remaining allocation.
 const available=Math.max(0,budget-reserved);
 const desired=[{key:'daily-recall',subject:'Revision',text:'Daily memory sheet and active recall',weight:1,cap:Math.max(0,60-revisionDone)}, {key:'due-errors',subject:'Revision',text:'Due questions and error-log review',weight:1,cap:revisionMinutes},{key:'planned-mock',subject:'Mock',text:'Full CET mock (120 min) and detailed error analysis (120 min)',weight:1,cap:mockMinutes>0&&budget-reserved>=mockMinutes+Math.max(0,60-revisionDone)+revisionMinutes?mockMinutes:0},...subjects.map(([subject,w],i)=>({key:'subject-'+i,subject,text:focus[subject]?.text||subject+' · learn and practise',weight:w*(focus[subject]?.factor||1)}))];
 const caps=desired.slice(0,3).map(x=>today.some(t=>t.auto&&!t.carried&&t.planKey===x.key&&t.done)?0:x.cap||0);const fixed=[];let free=available;
 for(const cap of caps){const n=Math.min(cap,free);fixed.push(n);free-=n;}
 const weights=desired.slice(3).map(x=>today.some(t=>t.auto&&!t.carried&&t.planKey===x.key&&t.done)?0:x.weight);
 const amounts=[...fixed,...allocate(free,weights)];
 const replacements=new Map(),newTasks=[],ids=new Set(tasks.map(t=>t.id));const uniqueId=key=>{const root='plan:'+date+':'+key;let id=root,n=1;while(ids.has(id))id=root+':'+n++;ids.add(id);return id;};
 desired.forEach((x,i)=>{const old=today.find(t=>t.auto&&!t.carried&&t.planKey===x.key&&!t.done);
 const complete=today.some(t=>t.auto&&!t.carried&&t.planKey===x.key&&t.done);
 if(old){replacements.set(old.id,{...old,text:old.spentSeconds?old.text:x.text,minutes:(old.spentSeconds||0)/60+amounts[i]});}
 else if(!complete&&amounts[i]>0)newTasks.push({id:uniqueId(x.key),text:x.text,day:date,done:false,auto:true,planKey:x.key,subject:x.subject,minutes:amounts[i],spentSeconds:0});
 });
 return [...tasks.map(t=>replacements.get(t.id)||t),...newTasks];
}
export function carryTasks(tasks,date,nextDate){return tasks.map(t=>t.day===date&&!t.done?{...t,day:nextDate,minutes:Math.max(15,taskRemaining(t)),spentSeconds:0,carried:true,carriedFrom:t.day,carryHistory:[...(t.carryHistory||[]),{day:t.day,spentSeconds:t.spentSeconds||0,minutes:t.minutes??30}]}:t);}
