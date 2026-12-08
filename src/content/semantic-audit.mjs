// Conservative deterministic checks. Never evaluate source as JavaScript.
const normalize=s=>String(s).normalize('NFKC').replace(/[−–]/g,'-').replace(/\s+/g,' ').trim();
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
function fraction(n,d){if(!d)return null;if(d<0n){n=-n;d=-d}const g=gcd(n,d);return [n/g,d/g]}
function decimal(s){const m=s.match(/^([+-]?)(\d{1,20})(?:\.(\d{1,12}))?$/);if(!m)return null;const digits=m[3]||'';return fraction(BigInt((m[1]||'')+m[2]+digits),10n**BigInt(digits.length))}
export function numericOption(value){const s=normalize(value);const m=s.match(/^([+-]?\d{1,20})\s*\/\s*([+-]?\d{1,20})$/);if(m)return fraction(BigInt(m[1]),BigInt(m[2]));if(s.endsWith('%')){const a=decimal(s.slice(0,-1));return a?fraction(a[0],a[1]*100n):null}return decimal(s)}
const keyOf=v=>{const n=numericOption(v);return n?n.join('/'):'text:'+normalize(v)};
export function evaluateArithmetic(source){
 // Only explicit standalone expressions with =?; no implicit multiplication, dates, units or prose.
 let s=String(source).trim();if(!s.endsWith('=?')||s.length>100)return null;
 s=s.slice(0,-2).replace(/²/g,'^2').replace(/³/g,'^3').replace(/[−–]/g,'-').replace(/×/g,'*').replace(/÷/g,'/').replace(/\s+/g,'');
 if(!/^[\d.+\-*/^()]+$/.test(s))return null;
 const tokens=s.match(/\d+(?:\.\d+)?|[+\-*/^()]/g)||[];if(tokens.join('')!==s||tokens.length>70)return null;
 let i=0;const bounded=x=>{if(!Number.isFinite(x)||Math.abs(x)>1e14)throw Error('range');return x};
 function atom(){const t=tokens[i++];if(t==='('){const n=expr();if(tokens[i++]!==')')throw Error('bracket');return n}if(!/^\d+(?:\.\d+)?$/.test(t||''))throw Error('number');return Number(t)}
 function power(){const a=atom();if(tokens[i]==='^'){i++;const b=unary();if(!Number.isInteger(b)||Math.abs(b)>20)throw Error('power');return bounded(a**b)}return a}
 function unary(){if(tokens[i]==='+'||tokens[i]==='-'){const sign=tokens[i++];return bounded((sign==='-'?-1:1)*unary())}return power()}
 function term(){let n=unary();while(tokens[i]==='*'||tokens[i]==='/'){const t=tokens[i++],b=unary();n=bounded(t==='*'?n*b:n/b)}return n}
 function expr(){let n=term();while(tokens[i]==='+'||tokens[i]==='-'){const t=tokens[i++],b=term();n=bounded(t==='+'?n+b:n-b)}return n}
 try{const n=expr();return i===tokens.length?bounded(n):null}catch{return null}
}
export function recomputePrompt(prompt){
 const arithmetic=evaluateArithmetic(prompt);if(arithmetic!==null)return {rule:'standalone arithmetic',value:arithmetic};
 const p=normalize(prompt);let m;
 if(m=p.match(/^If the ratio is (\d+):(\d+), find the sum of its two terms in simplest form\.$/i)){const a=BigInt(m[1]),b=BigInt(m[2]);if(a>0n&&b>0n)return {rule:'simplified ratio',value:Number((a+b)/gcd(a,b))}}
 if(m=p.match(/^If (\d+):(\d+)=(\d+):x, find x\.$/i)){const [a,b,c]=m.slice(1).map(Number);if(a>0)return {rule:'equivalent ratios',value:b*c/a}}
 if(m=p.match(/^Divide ₹(\d+) in ratio (\d+):(\d+)\. Find the first share in rupees\.$/i)){const [t,a,b]=m.slice(1).map(Number);if(a+b>0)return {rule:'ratio allocation',value:t*a/(a+b)}}
 if(m=p.match(/^₹?(\d+) is split in ratio (\d+):(\d+):(\d+)\. Find the middle share\.$/i)){const [t,a,b,c]=m.slice(1).map(Number);if(a+b+c>0)return {rule:'three-way ratio',value:t*b/(a+b+c)}}
 if(m=p.match(/^Express (\d+) m : (\d+) cm in simplest form\. What is the first term\?$/i)){const a=BigInt(m[1])*100n,b=BigInt(m[2]);if(a>0n&&b>0n)return {rule:'ratio unit conversion',value:Number(a/gcd(a,b))}}
 return null;
}
function equal(a,b){return Math.abs(a-b)<=1e-9*Math.max(1,Math.abs(a),Math.abs(b))}
export function semanticAudit(banks,sets){
 const context=new Map(sets.map(s=>[s.id,s])),rows=banks.flatMap(b=>b.questions.map(q=>({...q,subject:b.subject,chapter:q.chapter||b.title})));
 const seen=new Map(),findings=[],computed=[];const add=(q,code,severity,message)=>findings.push({id:q.id,subject:q.subject,chapter:q.chapter,code,severity,message});
 for(const q of rows){
  if(!Array.isArray(q.options))continue;
  const optionKeys=q.options.map(keyOf),counts=new Map();for(const k of optionKeys)counts.set(k,(counts.get(k)||0)+1);
  if([...counts.values()].some(n=>n>1))add(q,'equivalent-options','review','Two or more choices normalize to the same value; verify unique answer.');
  const stimulus=q.passage||context.get(q.setId)?.context||q.setId||'';
  const sig=JSON.stringify([q.subject,normalize(stimulus),context.get(q.setId)?.diagram||null,q.diagram||null,normalize(q.prompt),optionKeys.slice().sort()]);
  const prior=seen.get(sig);if(prior&&prior.id!==q.id){if(keyOf(prior.answer)!==keyOf(q.answer))add(q,'conflicting-keys','blocking','Identical normalized context, prompt and choices have different keys: '+prior.id);else add(q,'normalized-duplicate','review','Same normalized content as '+prior.id)}else seen.set(sig,q);
  if(q.subject!=='Quantitative Aptitude'||stimulus)continue;
  const solved=recomputePrompt(q.prompt);if(!solved)continue;
  const numeric=numericOption(q.answer);const answer=numeric?Number(numeric[0])/Number(numeric[1]):null;
  if(answer===null||!equal(answer,solved.value)){add(q,'recomputed-mismatch','blocking','Prompt recomputes to '+solved.value+' ('+solved.rule+'); key: '+q.answer);computed.push({id:q.id,rule:solved.rule,value:solved.value,match:false})}
  else computed.push({id:q.id,rule:solved.rule,value:solved.value,match:true});
 }
 return {total:rows.length,computed:computed.length,matched:computed.filter(x=>x.match).length,uncomputed:rows.length-computed.length,blocking:findings.filter(f=>f.severity==='blocking').length,review:findings.filter(f=>f.severity==='review').length,findings,calculations:computed};
}
