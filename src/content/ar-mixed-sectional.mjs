// Strict unseen balanced advanced AR challenge: one item per concept, no seen fallback.
export function selectMixedAR(questions,seen=new Set(),random=Math.random){
 const groups=new Map();
 for(const q of questions){if(!q.id.startsWith('ar-mixed-')||!q.concept||q.options.length!==5||new Set(q.options.map(String)).size!==5||!q.options.includes(q.answer))continue;const a=groups.get(q.concept)||[];a.push(q);groups.set(q.concept,a);}
 if(groups.size!==10)return null;
 const picks=[];for(const a of groups.values()){const fresh=a.filter(q=>!seen.has(q.id));if(!fresh.length)return null;picks.push(fresh[Math.floor(random()*fresh.length)]);}
 for(let i=picks.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[picks[i],picks[j]]=[picks[j],picks[i]];}return picks;
}
