// All budgets here are practice allocations; official exam duration is composite.
export function buildExamGroups(questions,subject){
 const groups=new Map();
 for(const q of questions){if(q.subject!==subject)continue;const key=q.setId?'set:'+q.setId:q.passage?'passage:'+q.passage:'single:'+q.id;const arr=groups.get(key)||[];arr.push(q);groups.set(key,arr);}
 return [...groups.values()].filter(g=>g.every(q=>q.options.length===5&&new Set(q.options.map(String)).size===5&&q.options.includes(q.answer)));
}
export function selectExact(groups,count,seen=new Set(),random=Math.random){
 // Randomized group order, favor unseen groups and some multi-question stimuli. Dynamic programming never splits a passage or set.
 const rank=groups.map(g=>({g,priority:(g.some(q=>seen.has(q.id))?2:0)+(g.length>1?0:0.35)+random()})).sort((a,b)=>a.priority-b.priority).map(x=>x.g);
 const dp=Array(count+1).fill(null);dp[0]=[];
 for(const g of rank){for(let n=count;n>=g.length;n--)if(dp[n]===null&&dp[n-g.length]!==null)dp[n]=[...dp[n-g.length],g];}
 return dp[count]===null?null:dp[count].flat();
}
export function sectionScore(questions,answers){const correct=questions.filter(q=>answers[q.id]===q.answer).length;const attempted=questions.filter(q=>answers[q.id]!==undefined&&answers[q.id]!==null).length;return {correct,attempted,wrong:attempted-correct,skipped:questions.length-attempted,total:questions.length};}
