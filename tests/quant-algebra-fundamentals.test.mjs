import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>JSON.parse(readFileSync(new URL('../src/content/quant/'+p+'.json',import.meta.url),'utf8'));
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
function direct(rule,x){const [u,v,w,t]=x;
 switch(rule){
 case 'sub':return Number(BigInt(u)*BigInt(w)**2n-BigInt(v)*BigInt(w)+BigInt(t));
 case 'coeff':return ((u-v)*(w+t)-(-u-v)*(-w+t))/2;
 case 'square':return [u*u+v*v,(u-v)**2,(u+v)**2-(u-v)**2][w];
 case 'diff':return (u+v)*(u-v);
 case 'cube':return u**3+(w?-1:1)*v**3;
 case 'group':return u*w+u*t+v*w+v*t;
 case 'factor':{const S=u+v,P=u*v;return (S+Math.sqrt(S*S-4*P))/2}
 case 'cancel':return ((v+w)**2-u*u)/(v+w-u);
 case 'recip':{const z=(u+Math.sqrt(u*u-4))/2;return Math.round(z**v+z**(-v))}
 case 'sym':return u**w+v**w;
 case 'tel':{let N=0n,B=1n;for(let i=BigInt(u);i<=BigInt(v);i++){const d=i*(i+1n);N=N*d+B;B*=d;const g=gcd(N,B);N/=g;B/=g}return B===1n?String(N):N+'/'+B}
 case 'mix':return (u*u+v*v)**2-(u*u-v*v)**2;
 default:throw Error(rule)
 }}
test('Algebra fundamentals: 168 checked exercises and 120 timed MCQs',()=>{
 const name='algebra-fundamentals',cs=read(name).flatMap(m=>m.concepts),qs=read(name+'-practice'),maps=read(name+'-visuals'),records=read(name+'-verification');
 assert.equal(cs.length,12);assert.equal(new Set(cs.map(c=>c.id)).size,12);assert.equal(qs.length,120);assert.equal(new Set(qs.map(q=>q.id)).size,120);
 const prompts=new Set(),slots=[0,0,0,0,0];
 for(const c of cs){const bank=qs.filter(q=>q.concept===c.id),rec=records.find(r=>r.id===c.id);assert.equal(bank.length,10);assert.equal(rec.inputs.length,14);
 const stems=[c.example,c.variant.question,c.advanced.question,c.check.question,...bank.map(q=>q.prompt)],answers=[c.answer,c.variant.answer,c.advanced.answer,c.check.answer,...bank.map(q=>q.answer)];
 for(let i=0;i<14;i++){assert.ok(!prompts.has(stems[i]),stems[i]);prompts.add(stems[i]);const expected=direct(rec.rule,rec.inputs[i]);assert.equal(String(answers[i]),String(expected),c.id+' item '+i);assert.equal(rec.answers[i],expected)}
 assert.equal(maps[c.id].steps.length,3);assert.ok(maps[c.id].table.length>1);
 for(const q of bank){assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.equal(q.source,'original-training');slots[q.options.indexOf(q.answer)]++}
 }
 assert.equal(prompts.size,168);assert.deepEqual(slots,[24,24,24,24,24]);
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');assert.ok(index.includes("makePart('Algebra','Algebraic Fundamentals and Identities',1,quantAlgebra"));assert.ok(index.includes('questions:quantAlgebraPractice as Question[]'));
});
