// External evidence is supplied by reviewers; this module validates and summarizes, not authenticates it.
export const protocol='paired-first-exposure-counterbalanced-150q-120m-v1';
const integer=(x,min,max)=>Number.isSafeInteger(x)&&x>=min&&x<=max;
const nonempty=x=>typeof x==='string'&&x.trim().length>0&&x.length<=250;
const sameFormat=x=>x?.questions===150&&x?.minutes===120&&x?.sections?.length===4&&[60,10,40,40].every((n,i)=>x.sections[i]===n);
const observed=x=>x&&integer(x.score,0,150)&&integer(x.seconds,1,7200)&&sameFormat(x);
export function calibrationTemplate(papers){
 return {schema:'prepatlas.mock-calibration.v1',protocol,notes:'Use independently recruited learners. One row per participant per paper version. Same participant sits one internal paper and one legitimately accessed independent 2027-format paper. Assign order in advance, balance both orders, no aids, first exposure, no intervening study targeted to either paper. Do not enter names or contact information. Never use invented observations.',papers:papers.map(p=>({id:p.id,version:p.version,tier:p.tier})),observations:[]};
}
export function assessCalibration(packet,papers){
 if(packet?.schema!=='prepatlas.mock-calibration.v1'||packet.protocol!==protocol||!Array.isArray(packet.observations)||packet.observations.length>20000)throw Error('Invalid calibration packet');
 const lookup=new Map(papers.map(p=>[p.id+':'+p.version,p])),seen=new Set(),accepted=[],rejected=[];
 for(const [i,r] of packet.observations.entries()){
  const key=r?.paperId+':'+r?.version,personKey=key+':'+r?.participant;
  const ok=lookup.has(key)&&nonempty(r.participant)&&nonempty(r.provider)&&nonempty(r.externalPaper)&&nonempty(r.evidenceReference)&&['internal-first','external-first'].includes(r.order)&&r.firstExposure===true&&r.noAids===true&&r.counterbalanced===true&&observed(r.internal)&&observed(r.external)&&!seen.has(personKey);
  if(!ok){rejected.push(i+1);continue}seen.add(personKey);accepted.push({...r,key});
 }
 const summaries=papers.map(p=>{
  const a=accepted.filter(r=>r.key===p.id+':'+p.version),n=a.length,providers=new Set(a.map(r=>r.provider.trim().toLowerCase())).size,first=a.filter(r=>r.order==='internal-first').length,other=n-first;
  const delta=a.map(r=>r.internal.score-r.external.score),mean=n?delta.reduce((s,x)=>s+x,0)/n:null;
  const sd=n>1?Math.sqrt(delta.reduce((s,x)=>s+(x-mean)**2,0)/(n-1)):null,margin=sd===null?null:2.05*sd/Math.sqrt(n);
  const interval=margin===null?null:[mean-margin,mean+margin],target=p.tier==='Stretch'?[-16,-5]:p.tier==='Challenge'?[-12,-2]:[-5,5];
  // Preregistered editorial tolerances. 30 pairs and two providers is a minimum screen, not formal certification.
  const sufficient=n>=30&&providers>=2&&first>=12&&other>=12&&interval!==null;
  const status=!sufficient?'Insufficient independent observations':interval[0]>=target[0]&&interval[1]<=target[1]?'Within editorial tolerance':interval[1]<target[0]?'Too difficult in supplied comparison':interval[0]>target[1]?'Too easy in supplied comparison':'Inconclusive / review';
  const avgSeconds=n?Math.round(a.reduce((s,r)=>s+r.internal.seconds-r.external.seconds,0)/n):null;
  return {id:p.id,version:p.version,tier:p.tier,n,providers,internalFirst:first,externalFirst:other,mean,interval,target,status,avgSeconds};
 });
 return {accepted:accepted.length,rejected,summaries};
}
