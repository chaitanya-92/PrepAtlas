import {numericOption,recomputePrompt} from './semantic-audit.mjs';
export function automaticBlindCheck(papers){
 let total=0,solved=0,agreed=0;const flagged=[];
 for(const p of papers)for(const q of p.questions){total++;if(q.subject!=='Quantitative Aptitude'||q.passage||q.setId)continue;const independent=recomputePrompt(q.prompt);if(!independent)continue;solved++;const matches=q.options.filter(o=>{const n=numericOption(o);return n&&Math.abs(Number(n[0])/Number(n[1])-independent.value)<=1e-9*Math.max(1,Math.abs(independent.value))});if(matches.length===1&&matches[0]===q.answer)agreed++;else flagged.push({paper:p.id,id:q.id,computed:independent.value,matches:matches.length});}
 return {total,solved,agreed,unverified:total-solved,flagged};
}
export function blindReviewTemplate(p){return {schema:'prepatlas.blind-review.v1',paper:p.id,version:p.version,reviewer:'',items:p.questions.map(q=>({id:q.id,independentAnswer:null,reasoning:'',distractors:'',relevance:null,uniqueAnswer:null,seconds:null}))}}
export function assessBlindReview(packet,p){if(packet?.schema!=='prepatlas.blind-review.v1'||packet.paper!==p.id||packet.version!==p.version||typeof packet.reviewer!=='string'||!packet.reviewer.trim()||!Array.isArray(packet.items)||packet.items.length>p.questions.length)throw Error('Invalid or stale blind review');
 const bank=new Map(p.questions.map(q=>[q.id,q])),seen=new Set(),items=[];let rejected=0;
 for(const r of packet.items){const q=bank.get(r?.id);if(!q||seen.has(r.id)||!q.options.includes(r.independentAnswer)||typeof r.reasoning!=='string'||!r.reasoning.trim()||!['plausible','weak','ambiguous'].includes(r.distractors)||typeof r.uniqueAnswer!=='boolean'||typeof r.relevance!=='boolean'||!Number.isFinite(r.seconds)||r.seconds<=0){rejected++;continue}seen.add(r.id);items.push({id:r.id,keyAgrees:r.independentAnswer===q.answer,distractors:r.distractors,relevance:r.relevance,uniqueAnswer:r.uniqueAnswer,seconds:r.seconds,reasoning:r.reasoning})}
 return {reviewed:items.length,total:p.questions.length,rejected,requiresRevision:items.filter(r=>!r.keyAgrees||r.distractors!=='plausible'||!r.relevance||!r.uniqueAnswer).length,items};
}
