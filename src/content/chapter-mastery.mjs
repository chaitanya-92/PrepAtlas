import {candidateIssue} from './lr-option-quality.mjs';
// Strict 60-question mastery pack. Difficulty is editorial, not a measured CET percentile.
export const masteryTarget = Object.freeze({E:10,M:10,C:40});
export const reasoningTarget=Object.freeze({E:5,M:5,C:50});
const bands=['E','M','C'];
export function exactPYQ(q){
  const p=q.pyq;
  return q.source==='exact-pyq' && q.reviewStatus==='verified-exact' && !!p &&
    Number.isInteger(p.year) && p.year>=2000 && typeof p.shift==='string' && !!p.shift.trim() &&
    Number.isInteger(p.questionNumber) && p.questionNumber>0 &&
    typeof p.url==='string' && /^https:\/\//.test(p.url) && p.rightsConfirmed===true && typeof p.permissionEvidence==='string' && !!p.permissionEvidence.trim() &&
    typeof p.paperEvidence==='string' && !!p.paperEvidence.trim() && typeof p.keyEvidence==='string' && !!p.keyEvidence.trim() &&
    typeof q.prompt==='string' && !!q.prompt.trim() && Array.isArray(q.options) && q.options.length===5 &&
    new Set(q.options.map(x=>String(x).trim().toLowerCase())).size===5 && q.options.includes(q.answer) &&
    !q.options.every((x,i)=>String(x).trim()===String.fromCharCode(65+i)) && typeof q.solution==='string' && !!q.solution.trim();
}
export function linkedPYQ(q){
  const p=q.pyq;
  return q.source==='reported-pyq-practice'&&q.reviewStatus==='reference-agrees'&&!!p&&Number.isInteger(p.year)&&Number.isInteger(p.questionNumber)&&p.questionNumber>0&&typeof p.shift==='string'&&!!p.shift.trim()&&typeof p.url==='string'&&/^https:\/\//.test(p.url);
}
export function isPYQ(q){return exactPYQ(q);}
export function paperPYQ(q){return q.source==='private-paper'&&q.reviewStatus==='independent-paper-review'&&!!q.paper&&Number.isInteger(q.paper.year)&&Number.isInteger(q.paper.number);}
export function practicePYQ(q){return isPYQ(q)||paperPYQ(q);}
export function masteryBand(q){
  if(practicePYQ(q)||linkedPYQ(q))return 'C';
  return q.difficulty==='Easy'?'E':q.difficulty==='Medium'?'M':q.difficulty==='Hard'?'C':undefined;
}
export function masteryLabel(q){
  if(paperPYQ(q))return 'P · PDF-derived · '+q.paper.year+' Slot '+q.paper.slot+' Q'+q.paper.number;
  if(linkedPYQ(q))return 'C · CET-style';
  if(exactPYQ(q))return 'P · Exact PYQ';
  return ({E:'E · Easy',M:'M · Moderate',C:'C · CET-style (estimated)'})[masteryBand(q)]||'Uncalibrated';
}
export const masteryStimulus=q=>q.setId?'set:'+q.setId:q.pyqGroup?'pyq-set:'+q.pyqGroup:q.passage?'passage:'+q.passage:'item:'+q.id;
const normalized=s=>String(s??'').normalize('NFKC').replace(/\s+/g,' ').trim().toLowerCase();
export const masteryKey=q=>JSON.stringify([normalized(q.prompt),normalized(q.passage),q.setId||'',q.diagram||null]);
// Approximate structural signature, independent of literal numbers or renamed single-letter actors.
export const patternLimit=2;
const skeleton=s=>String(s??'').normalize('NFKC')
  .replace(/\b[A-Z]\b/g,'@')
  .toLowerCase().replace(/\b\d+(?:[.,]\d+)*(?:st|nd|rd|th)?\b/g,'#')
  .replace(/\s+/g,' ').trim();
export function patternKey(q){
  if(q.patternId)return 'editorial:'+normalized(q.patternId);
  // A bare series or picture can share a generic question prompt despite different rules.
  // Use the authored skill/rule label as part of its signature rather than merging all figures.
  const p=skeleton(q.prompt), type=normalized(q.type);
  const short=p.replace(/[^a-z]/g,'').length<25;
  return (q.chapter||'')+'|'+(short||q.diagram?type+'|'+normalized(q.concept)+'|':'')+p;
}
export function groupPatternKey(rows,setFamily){
  const q=rows[0];
  // A passage is its own source context, not a duplicate because it asks the same RC question type.
  if(q.passage)return 'passage:'+normalized(q.passage);
  if(q.pyqGroup)return 'pyq-set:'+q.pyqGroup;
  if(q.setId&&setFamily)return 'set-format:'+setFamily(q);
  if(q.setId)return 'set-template:'+rows.map(patternKey).sort().join('||');
  return patternKey(q);
}
export function patternStats(rows,setFamily){
  const counts=new Map(),groups=new Map();
  for(const q of rows){const k=masteryStimulus(q);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(q);}
  for(const group of groups.values()){const k=groupPatternKey(group,setFamily);counts.set(k,(counts.get(k)||0)+1);}
  return {distinct:counts.size,repeated:[...counts.values()].reduce((a,n)=>a+Math.max(0,n-1),0),max:Math.max(0,...counts.values())};
}
export function eligibleMastery(q){
  return !candidateIssue(q)&&!!masteryBand(q)&&q.source!=='tutorial-recall'&&q.source!=='reported-pyq-linked'&&
    (q.source!=='exact-pyq'||exactPYQ(q))&&(q.source!=='reported-pyq-practice'||linkedPYQ(q))&&!/disputed|blocked|rejected/i.test(q.reviewStatus||'')&&
    !!q.prompt?.trim()&&!!q.solution?.trim()&&Array.isArray(q.options)&&q.options.length===5&&
    new Set(q.options.map(normalized)).size===5&&q.options.includes(q.answer);
}
export function bandCounts(rows){
  const result={E:0,M:0,C:0};
  for(const q of rows){const b=masteryBand(q);if(b)result[b]++;}
  return result;
}
// Round-robin concept families within each priority class to avoid taking one repeated subtype.
function spread(groups,family,seen){
  const buckets=new Map();
  for(const group of groups){
    const first=group.rows[0], quality=group.rows.every(practicePYQ)?0:group.rows.every(q=>q.source==='chapter-mastery-original')?1:group.rows.every(q=>authoredSteps(q.solution).length>=2&&q.source!=='lesson-practice')?2:3;
    const priority=(group.rows.some(q=>seen.has(q.id))?4:0)+quality;
    const k=priority+'|'+family(first);
    if(!buckets.has(k))buckets.set(k,[]);
    buckets.get(k).push(group);
  }
  const out=[];
  for(let p=0;p<8;p++){
    const queues=[...buckets].filter(([k])=>k.startsWith(p+'|')).map(([,v])=>v);
    let active=true;while(active){active=false;for(const queue of queues){const g=queue.shift();if(g){out.push(g);active=true;}}}
  }
  return out;
}
// All members of a shared stimulus must be present; no reserved or filtered set fragments.
export function buildMasteryPack(bank,{seen=new Set(),family=q=>q.concept||q.type,completeGroups=new Map(),random=Math.random,allowFallback=false,setFamily,reasoning=false}={}){
  const target=reasoning?reasoningTarget:masteryTarget;
  const groups=new Map(), ids=new Set(), keys=new Set(), candidates=[];
  for(const q of bank){
    if(ids.has(q.id))continue;
    ids.add(q.id);
    const k=masteryStimulus(q);
    if(!groups.has(k))groups.set(k,[]);
    groups.get(k).push(q);
  }
  const shuffled=[...groups].map(([key,rows])=>({key,rows,roll:random()})).sort((a,b)=>a.roll-b.roll);
  // Prefer exact originals / non-lesson items to duplicated lesson examples.
  const quality=g=>g.rows.every(practicePYQ)?0:g.rows.every(q=>q.source==='chapter-mastery-original')?1:g.rows.every(q=>q.source!=='lesson-practice')?2:3;
  shuffled.sort((a,b)=>quality(a)-quality(b));
  for(const group of shuffled){
    const {key,rows}=group, expected=completeGroups.get(key);
    if(expected&&(expected.size!==rows.length||rows.some(q=>!expected.has(q.id))))continue;
    if(rows.some(q=>!eligibleMastery(q)))continue;
    const local=rows.map(q=>{
      // The same numerical past paper can occur with different instructions and spacing.
      if(reasoning&&practicePYQ(q)&&q.paperTopic==='Number Series'){
        const terms=q.prompt.match(/-?\d+(?:\.\d+)?|\?/g);
        if(terms?.length>=5)return 'series:'+terms.join(',');
      }
      return masteryKey(q);
    });
    if(new Set(local).size!==local.length||local.some(k=>keys.has(k)))continue;
    const counts=bandCounts(rows);
    if(bands.some(b=>counts[b]>target[b]))continue;
    local.forEach(k=>keys.add(k));
    candidates.push({...group,counts});
  }
  const rawAvailable=bandCounts(candidates.flatMap(g=>g.rows));
  // Prefer genuinely distinct templates, then a single reinforcement variant.
  // Keep each set intact; cap its template as a group, not its individual questions.
  const patternCounts=new Map(),first=[],second=[],extra=[];
  for(const group of spread(candidates,family,seen)){
    const key=groupPatternKey(group.rows,setFamily),n=patternCounts.get(key)||0;
    if(n>=patternLimit){
      if(reasoning)extra.push(group);
      continue;
    }
    patternCounts.set(key,n+1);
    (n===0?first:second).push(group);
  }
  const diverse=[...first,...second,...extra];
  if(reasoning){
    // Retain distinct past-paper questions even when they share a format.
    const tier=g=>(g.rows.every(practicePYQ)?0:2)+Number(g.rows.some(q=>seen.has(q.id)));
    diverse.sort((a,b)=>tier(a)-tier(b));
  }
  // Keep each shared stimulus intact, but alternate different formats within a band.
  const orderGroups=groups=>{
    const result=[];
    const level=g=>g.counts.C?2:g.counts.M?1:0;
    const format=g=>{const q=g.rows[0];return q.setId&&setFamily?setFamily(q):normalized(q.type)||family(q);};
    for(let band=0;band<3;band++){
      const queues=new Map();
      for(const g of groups.filter(x=>level(x)===band)){
        const k=format(g);if(!queues.has(k))queues.set(k,[]);queues.get(k).push(g);
      }
      let previous=result.length?format(result.at(-1)):'';
      while(queues.size){
        const ordered=[...queues].sort((a,b)=>b[1].length-a[1].length);
        const [k,queue]=ordered.find(([k])=>k!==previous)||ordered[0];
        result.push(queue.shift());previous=k;
        if(!queue.length)queues.delete(k);
      }
    }
    return result.flatMap(g=>g.rows);
  };
  const available=bandCounts(diverse.flatMap(g=>g.rows));
  const shortage=bands.some(b=>available[b]<target[b]);
  const reason=shortage?(bands.every(b=>rawAvailable[b]>=target[b])?'Insufficient distinct question templates':'Insufficient eligible questions'):`Complete sets cannot meet the exact ${target.E}/${target.M}/${target.C} mix`;
  const fallback=()=>{
    if(!allowFallback)return {rows:[],available,reason};
    // Maximise usable complete questions, preserve actual difficulty, favour the target mix.
    const dp=new Map([[0,{groups:[],counts:{E:0,M:0,C:0},cost:0,pyqs:0}]]);
    for(const group of diverse){
      for(const [size,previous] of [...dp]){
        const next=size+group.rows.length;if(next>60)continue;
        const counts=Object.fromEntries(bands.map(b=>[b,previous.counts[b]+group.counts[b]]));
        const cost=bands.reduce((sum,b)=>sum+Math.abs(counts[b]-target[b]),0);
        const old=dp.get(next);
        const pyqs=previous.pyqs+group.rows.filter(practicePYQ).length;
        if(!old||cost<old.cost||(cost===old.cost&&pyqs>old.pyqs))dp.set(next,{groups:[...previous.groups,group],counts,cost,pyqs});
      }
    }
    const best=dp.get(Math.max(...dp.keys()));
    return {rows:orderGroups(best.groups),available,reason};
  };
  if(shortage&&!reasoning)return fallback();
  if(reasoning&&diverse.every(g=>g.rows.length===1)){
    const selected=bands.flatMap(b=>diverse.filter(g=>g.counts[b]).slice(0,target[b]));
    return {rows:shortage&&!allowFallback?[]:orderGroups(selected),available,reason:shortage?reason:''};
  }
  // 3-dimensional bounded subset sum: groups are indivisible, but may contain mixed levels.
  const width=target.C+1,plane=(target.M+1)*width;
  const encode=(e,m,c)=>e*plane+m*width+c,goal=encode(target.E,target.M,target.C);
  const dp=new Map([[0,null]]);
  for(const group of diverse){
    const {E,M,C}=group.counts;
    for(const [state,previous] of [...dp]){
      const c=state%width,m=Math.floor(state/width)%(target.M+1),e=Math.floor(state/plane);
      if(e+E>target.E||m+M>target.M||c+C>target.C)continue;
      const next=encode(e+E,m+M,c+C);
      if(!dp.has(next))dp.set(next,{group,previous});
    }
    if(dp.has(goal))break;
  }
  if(!dp.has(goal)&&!reasoning)return fallback();
  if(!dp.has(goal)&&!allowFallback)return {rows:[],available,reason};
  // Short LR banks keep the warm-up caps and never pad with lower-level items.
  const best=dp.has(goal)?goal:Math.max(...dp.keys());
  const selected=[];for(let node=dp.get(best);node;node=node.previous)selected.push(node.group);
  selected.reverse();
  // Singletons progress E → M → C; mixed sets stay adjacent in original question order.
  return {rows:orderGroups(selected),available,reason:best===goal?'':reason};
}
// Split only authored text. Do not invent mathematical operations or passage evidence.
export function authoredSteps(text){
  const source=String(text??'').trim();
  if(!source)return [];
  return source.split(/\r?\n+/).flatMap(line=>{
    if(/^\s*(?:Step\s+)?\d+[.)]\s/i.test(line))return [line.trim()];
    return line.split(/(?<=[.!?])\s+(?=[A-Z][a-z]|\d+\s)/).map(s=>s.trim());
  }).filter(Boolean);
}
