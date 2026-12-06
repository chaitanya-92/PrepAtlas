import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>JSON.parse(readFileSync(new URL('../src/content/quant/'+p+'.json',import.meta.url),'utf8'));
const mod=(n,m)=>Number((n%BigInt(m)+BigInt(m))%BigInt(m));
const power=(a,b)=>BigInt(a)**BigInt(b);
function direct(rule,x){const [a,b,c,d,e]=x;switch(rule){
 case 'single':return mod(power(a,b),10);
 case 'sum':return mod(power(a,b)+(e?-1n:1n)*power(c,d),10);
 case 'product':return mod(power(a,b)*power(c,d)+BigInt(e),10);
 case 'tower':return mod(power(a,power(b,c)),10);
 case 'count':return Array.from({length:b},(_,i)=>mod(power(a,i+1),10)).filter(v=>v===c).length;
 case 'two':return mod(power(a,b),100);
 case 'block':{let total=0n;for(let i=1;i<=b;i++)total+=power(a,i);return mod(total,10)}
 case 'nonzero':{let v=x.reduce((p,n)=>p*BigInt(n),1n);while(v%10n===0n)v/=10n;return mod(v,10)}
 case 'fact':{let n=1n;for(let i=2n;i<=BigInt(b);i++)n*=i;return mod(power(a,n),10)}
 default:throw Error(rule)
}}
test('Unit digits and cyclicity: independently check all 140 answers and 100 MCQs',()=>{
 const name='number-systems-cyclicity',cs=read(name).flatMap(m=>m.concepts),qs=read(name+'-practice'),maps=read(name+'-visuals'),records=read(name+'-verification');
 assert.equal(cs.length,10);assert.equal(new Set(cs.map(c=>c.id)).size,10);assert.equal(qs.length,100);assert.equal(new Set(qs.map(q=>q.id)).size,100);
 const prompts=new Set(),slots=[0,0,0,0,0];
 for(const c of cs){const bank=qs.filter(q=>q.concept===c.id),record=records.find(r=>r.id===c.id);assert.equal(bank.length,10);assert.equal(record.inputs.length,14);
 const stems=[c.example,c.variant.question,c.advanced.question,c.check.question,...bank.map(q=>q.prompt)];const answers=[c.answer,c.variant.answer,c.advanced.answer,c.check.answer,...bank.map(q=>q.answer)];
 for(let i=0;i<14;i++){assert.ok(!prompts.has(stems[i]),stems[i]);prompts.add(stems[i]);const expected=direct(record.rule,record.inputs[i]);assert.equal(Number(answers[i]),expected,c.id+' item '+i);assert.equal(record.answers[i],expected)}
 assert.equal(maps[c.id].steps.length,3);assert.ok(maps[c.id].table.length>1&&maps[c.id].trace.length>0);
 for(const q of bank){assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.equal(q.source,'original-training');slots[q.options.indexOf(q.answer)]++}
 }
 assert.equal(prompts.size,140);assert.deepEqual(slots,[20,20,20,20,20]);
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');assert.ok(index.includes("makePart('Number Systems','Unit Digit and Cyclicity',4,quantCyclicity"));assert.ok(index.includes('...quantCyclicityPractice'));
});
