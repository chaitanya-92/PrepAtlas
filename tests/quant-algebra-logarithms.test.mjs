import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>JSON.parse(readFileSync(new URL('../src/content/quant/'+p+'.json',import.meta.url),'utf8'));
const g=(a,b)=>b?g(b,a%b):Math.abs(a),fr=(a,b)=>{let d=g(a,b);return b/d===1?String(a/d):`${a/d}/${b/d}`},count=(lo,hi,f)=>{let c=0;for(let n=lo;n<=hi;n++)if(f(n))c++;return c};
function direct(k,x){let [u,v,w,t]=x;switch(k){case"inverse":return Math.round(Math.log(u**v)/Math.log(u));case"laws":return Math.round(Math.log(u**v*u**(t?-w:w))/Math.log(u));case"power":return fr(w,v);case"change":return fr(t,v);case"base":return w?fr(1,u):String(u);case"domain":return count(u-1,u+v+1,n=>n>u&&n<u+v&&n!==u+1);case"product":{let B=u+v,N=(v+w)*w;let a=[];for(let n=B+1;n<=B+N;n++)if((n-u)*(n-B)===N)a.push(n);if(a.length!==1)throw Error(k);return a[0]}case"quotient":{let B=u+(v-1)*w;let a=[];for(let n=B+1;n<=B+100;n++)if(n-u===v*(n-B))a.push(n);if(a.length!==1)throw Error(k);return a[0]}case"exp":{let K=v*t-w;return (v*t-K)/(v+1-v)}case"expquad":{let A=u**v,B=t?-(u**w):u**(v+w),S=A+B,P=A*B,d=Math.sqrt(S*S-4*P);return [(S+d)/2,(S-d)/2].filter(n=>n>0).reduce((s,n)=>s+Math.round(Math.log(n)/Math.log(u)),0)}case"inc":case"dec":return count(v+1,v+u**w+1,n=>t?n-v<=u**w:n-v<u**w);case"varbase":{let a=[];for(let n=u-v-1;n<=u+v+1;n++){let B=(n-u)**2;if(B>0&&B!==1&&B**w===v**(2*w))a.push(n)}if(a.length!==2)throw Error(k);return a[0]+a[1]}case"logquad":{let S=v+w,P=v*w,d=Math.sqrt(S*S-4*P),a=(S+d)/2,b=(S-d)/2,D=u**Math.max(0,-a,-b),A=Math.round(u**a*D),B=Math.round(u**b*D);return t?fr(A+B,D):fr(A*B,D*D)}default:throw Error(k)}}
test('Logarithms: verify 196 answers and 140 timed MCQs',()=>{
 const name='algebra-logarithms',cs=read(name).flatMap(m=>m.concepts),qs=read(name+'-practice'),maps=read(name+'-visuals'),records=read(name+'-verification');
 assert.equal(cs.length,14);assert.equal(new Set(cs.map(c=>c.id)).size,14);assert.equal(qs.length,140);assert.equal(new Set(qs.map(q=>q.id)).size,140);
 const stems=new Set(),slots=[0,0,0,0,0];
 for(const c of cs){const bank=qs.filter(q=>q.concept===c.id),rec=records.find(r=>r.id===c.id);assert.equal(bank.length,10);assert.equal(rec.inputs.length,14);
 const ss=[c.example,c.variant.question,c.advanced.question,c.check.question,...bank.map(q=>q.prompt)],aa=[c.answer,c.variant.answer,c.advanced.answer,c.check.answer,...bank.map(q=>q.answer)];
 for(let i=0;i<14;i++){assert.ok(!stems.has(ss[i]),ss[i]);stems.add(ss[i]);assert.equal(String(aa[i]),String(direct(rec.rule,rec.inputs[i])));assert.equal(rec.answers[i],direct(rec.rule,rec.inputs[i]))}
 assert.equal(maps[c.id].steps.length,3);assert.ok(maps[c.id].table.length>1);
 for(const q of bank){assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.equal(q.source,'original-training');slots[q.options.indexOf(q.answer)]++}
 }
 assert.equal(stems.size,196);assert.deepEqual(slots,[28,28,28,28,28]);
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');assert.ok(index.includes("makePart('Algebra','Logarithms and Exponential Equations',7,quantLogarithms"));assert.ok(index.includes('...quantLogarithmsPractice'));
});
