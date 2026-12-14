// Only parse explicitly listed answer candidates. Never treat an arbitrary numerical sequence as five choices.
const normal=x=>String(x??'').trim().replace(/\s+/g,' ').toLowerCase();
export function listedCandidates(prompt){
 const raw=String(prompt??'');
 const match=raw.match(/^\s*(?:choose|find|identify|select)\s+(?:the\s+)?(?:odd (?:one|item|man|number|word|term)(?: out)?|(?:wrong|incorrect) term)(?:\s*\(focus:[^)]*\))?[.:\s]+([\s\S]+)$/i);
 if(!match)return null;
 const values=match[1].trim().replace(/[.]\s*$/,'').split(/\s+\/\s+/).map(s=>s.trim());
 return values.length===5&&values.every(Boolean)&&new Set(values.map(normal)).size===5?values:null;
}
export function candidateIssue(q){
 const listed=listedCandidates(q.prompt);
 if(!listed)return '';
 const options=Array.isArray(q.options)?q.options.map(normal):[];
 if(!listed.map(normal).includes(normal(q.answer)))return 'Answer is absent from the listed candidates';
 return options.length!==5||new Set(options).size!==5||listed.some(x=>!options.includes(normal(x)))?'Options do not match the five listed candidates':'';
}
export function authoredLessonChoices(prompt,answer,given){
 const listed=listedCandidates(prompt);
 if(listed){
  if(!listed.map(normal).includes(normal(answer)))return null;
  // Preserve the exact answer representation used by the source.
  return {prompt,options:listed.map(x=>normal(x)===normal(answer)?String(answer):x)};
 }
 if(given?.length===5&&new Set(given.map(normal)).size===5&&given.includes(answer))return {prompt,options:given};
 const match=prompt.match(/(?:^|\n)A[.)]\s+([^\n]+?)\s+B[.)]\s+([^\n]+?)\s+C[.)]\s+([^\n]+?)\s+D[.)]\s+([^\n]+?)\s+E[.)]\s+([^\n]+)\s*$/);
 if(match){
  const options=match.slice(1).map(s=>s.trim());
  if(options.includes(answer)&&new Set(options.map(normal)).size===5)return {prompt:prompt.slice(0,match.index).trim(),options};
 }
 return null;
}
// Specific, auditable quick explanations for the original numerical classification lesson families.
const digits=x=>[...String(Math.abs(x))].map(Number);
const prime=n=>Number.isInteger(n)&&n>=2&&Array.from({length:Math.max(0,Math.floor(Math.sqrt(n))-1)},(_,i)=>i+2).every(d=>n%d!==0);
const factor=n=>Array.from({length:Math.max(0,Math.floor(Math.sqrt(n))-1)},(_,i)=>i+2).find(d=>n%d===0);
export function classificationQuickSteps(q){
 if(q.chapter!=='Classification'||!/^CL-D-\d+$/.test(q.concept||''))return null;
 const opts=q.options.map(Number),a=Number(q.answer);
 if(opts.length!==5||opts.some(x=>!Number.isSafeInteger(x)||x<1)||!opts.includes(a))return null;
 const common=opts.filter(x=>x!==a),sum=n=>digits(n).reduce((x,y)=>x+y,0),prod=n=>digits(n).reduce((x,y)=>x*y,1),root=n=>Math.sqrt(n),cube=n=>Math.cbrt(n),tri=n=>Number.isInteger(root(8*n+1)),fact=n=>{let f=1;for(let i=2;f<n;i++)f*=i;return f===n};
 let test,show,rule;
 switch(Number(q.concept.split('-').at(-1))){
 case 1: test=n=>n%2===0;show=n=>n+(n%2?' is odd':' is even');rule='Check whether the numbers are even.';break;
 case 2: test=prime;show=n=>prime(n)?n+' is prime':n+' = '+factor(n)+' × '+n/factor(n);rule='Check for a divisor other than 1 and the number itself.';break;
 case 3: test=n=>n>1&&!prime(n);show=n=>prime(n)?n+' is prime':n+' = '+factor(n)+' × '+n/factor(n);rule='Check which numbers have a nontrivial factor.';break;
 case 4: test=n=>Number.isInteger(root(n));show=n=>test(n)?n+' = '+root(n)+'²':n+' lies between consecutive squares';rule='Look for exact squares.';break;
 case 5: test=n=>Math.round(cube(n))**3===n;show=n=>test(n)?n+' = '+Math.round(cube(n))+'³':n+' is not an integer cube';rule='Look for exact cubes.';break;
 case 6: test=n=>n%7===0;show=n=>n+' ÷ 7 has remainder '+n%7;rule='Test divisibility by 7.';break;
 case 7: test=n=>sum(n)===12;show=n=>digits(n).join(' + ')+' = '+sum(n);rule='Add the digits of each choice.';break;
 case 8: test=n=>prod(n)===24;show=n=>digits(n).join(' × ')+' = '+prod(n);rule='Multiply the digits of each choice.';break;
 case 9: test=n=>String(n)===[...String(n)].reverse().join('');show=n=>n+' reversed = '+[...String(n)].reverse().join('');rule='Reverse each number.';break;
 case 10: test=tri;show=n=>'8 × '+n+' + 1 = '+(8*n+1)+(tri(n)?', a square':', not a square');rule='A triangular number makes 8n + 1 an odd square.';break;
 case 11: test=fact;show=n=>n+(fact(n)?' is a factorial value':' is not a factorial value');rule='Look for products 1 × 2 × … × k.';break;
 case 12: test=n=>n%15===0;show=n=>n+' ÷ 15 has remainder '+n%15;rule='Test divisibility by both 3 and 5.';break;
 default:return null;
 }
 if(common.length!==4||!common.every(test)||test(a))return null;
 return [rule,common.map(show).join('; ')+'.',show(a)+'. So '+a+' is the odd one.'];
}
export function conciseAuthoredSteps(steps){
 // Remove vacuous standalone boilerplate, never remove a calculation or a case condition.
 const cleaned=steps.map(x=>x.replace(/^\s*(?:Step\s+)?\d+[.):]\s+/i,'').trim()).filter(Boolean);
 const useful=cleaned.filter(x=>!/^(?:compare all five entries|compare all the options|read the question carefully|check all five options|find the rule)\.?$/i.test(x));
 return useful.length>=2?useful:cleaned;
}
