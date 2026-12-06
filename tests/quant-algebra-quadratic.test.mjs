import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>JSON.parse(readFileSync(new URL('../src/content/quant/'+p+'.json',import.meta.url),'utf8'));
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const fr=(a,b)=>{const g=gcd(a,b);return b/g===1?String(a/g):a/g+'/'+b/g};
function direct(rule,x){const [u,v,w,t]=x;
 switch(rule){
 case 'monic':{const B=-(u+v),C=u*v;return (-B+Math.sqrt(B*B-4*C))/2}
 case 'nonmonic':{const B=v*w-u,C=-u*w;return fr(-B+Math.sqrt(B*B-4*v*C),2*v)}
 case 'formula':{const B=-2*u,C=u*u-v;return (B*B-4*C)/4}
 case 'disc':{let A=u,B=v,C=Math.floor(B*B/(4*A))+(w===0?2:w===1?-1:0);if(w===2){A=1;C=B*B/4}const d=B*B-4*A*C;return d<0?0:d===0?1:2}
 case 'repeat':{const B=2*u*v;return B*B/(4*u)}
 case 'sign':{const B=(w?-1:1)*(u+v),C=u*v,d=Math.sqrt(B*B-4*C);return new Set([(-B+d)/2,(-B-d)/2].filter(n=>n>0)).size}
 case 'vieta':return u**t+v**t;
 case 'transform':return (u+w)*(v+w);
 case 'ratio':return fr(u*u+v*v,u*v);
 case 'vertex':{const A=t?-u:u,B=-2*A*v,C=A*v*v+w;return C-B*B/(4*A)}
 case 'tangent':return -((2*v*u)**2)/(4*v);
 case 'ineq':{let count=0;for(let n=u-1;n<=v+1;n++){const f=n*n-(u+v)*n+u*v;if(w?f<=0:f<0)count++}return count}
 case 'rect':{const S=u+v,P=u*v;return (S+Math.sqrt(S*S-4*P))/2}
 case 'domain':{const S=u+v,P=u*v;const d=Math.sqrt(S*S-4*P);const valid=[(S+d)/2,(S-d)/2].filter(n=>n!==u);if(valid.length!==1)throw Error('Invalid domain');return valid[0]}
 default:throw Error(rule)
 }}
test('Quadratic equations: independently calculate 196 answers and check 140 timed MCQs',()=>{
 const name='algebra-quadratic',cs=read(name).flatMap(m=>m.concepts),qs=read(name+'-practice'),maps=read(name+'-visuals'),records=read(name+'-verification');
 assert.equal(cs.length,14);assert.equal(new Set(cs.map(c=>c.id)).size,14);assert.equal(qs.length,140);assert.equal(new Set(qs.map(q=>q.id)).size,140);
 const prompts=new Set(),slots=[0,0,0,0,0];
 for(const c of cs){const bank=qs.filter(q=>q.concept===c.id),rec=records.find(r=>r.id===c.id);assert.equal(bank.length,10);assert.equal(rec.inputs.length,14);
 const stems=[c.example,c.variant.question,c.advanced.question,c.check.question,...bank.map(q=>q.prompt)],answers=[c.answer,c.variant.answer,c.advanced.answer,c.check.answer,...bank.map(q=>q.answer)];
 for(let i=0;i<14;i++){assert.ok(!prompts.has(stems[i]),stems[i]);prompts.add(stems[i]);const expected=direct(rec.rule,rec.inputs[i]);assert.equal(String(answers[i]),String(expected),c.id+' item '+i);assert.equal(rec.answers[i],expected)}
 assert.equal(maps[c.id].steps.length,3);assert.ok(maps[c.id].table.length>1);
 for(const q of bank){assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.equal(q.source,'original-training');slots[q.options.indexOf(q.answer)]++}
 }
 assert.equal(prompts.size,196);assert.deepEqual(slots,[28,28,28,28,28]);
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');assert.ok(index.includes("makePart('Algebra','Quadratic Equations',4,quantQuadratic"));assert.ok(index.includes('...quantQuadraticPractice'));
});
