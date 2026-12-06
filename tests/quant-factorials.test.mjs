import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>JSON.parse(readFileSync(new URL('../src/content/quant/'+p+'.json',import.meta.url),'utf8'));
const fact=n=>{let v=1n;for(let i=2;i<=n;i++)v*=BigInt(i);return v};
const exponent=(v,p)=>{let e=0;const P=BigInt(p);while(v%P===0n){v/=P;e++}return e};
function direct(rule,x){const [a,b,c,d]=x;
 switch(rule){
 case 'prime':case 'composite':case 'base':return exponent(fact(a),b);
 case 'decimal':return exponent(fact(a),10);
 case 'ratio':return exponent(fact(a)/fact(b),10);
 case 'product':return exponent(fact(a)**BigInt(c)*fact(b)**BigInt(d),10);
 case 'reverse':{let n=0;while(exponent(fact(n),10)<a)n++;return n}
 case 'exact':{const ns=[];for(let n=0;n<=5*a+5;n++)if(exponent(fact(n),10)===a)ns.push(n);return b==='sum'?ns.reduce((p,v)=>p+v,0):ns.length}
 case 'minfactor':{let n=0;const target=BigInt(a)**BigInt(b);while(fact(n)%target!==0n)n++;return n}
 case 'binomial':return exponent(fact(a)/(fact(b)*fact(a-b)),10);
 case 'nonzero':{let n=fact(a);while(n%10n===0n)n/=10n;return Number(n%10n)}
 default:throw Error(rule)
 }}
test('Factorials: independently check all 154 exercises and 110 timed MCQs',()=>{
 const name='number-systems-factorials',cs=read(name).flatMap(m=>m.concepts),qs=read(name+'-practice'),maps=read(name+'-visuals'),records=read(name+'-verification');
 assert.equal(cs.length,11);assert.equal(new Set(cs.map(c=>c.id)).size,11);assert.equal(qs.length,110);assert.equal(new Set(qs.map(q=>q.id)).size,110);
 const prompts=new Set(),slots=[0,0,0,0,0];
 for(const c of cs){const bank=qs.filter(q=>q.concept===c.id),record=records.find(r=>r.id===c.id);assert.equal(bank.length,10);assert.equal(record.inputs.length,14);
 const stems=[c.example,c.variant.question,c.advanced.question,c.check.question,...bank.map(q=>q.prompt)];const answers=[c.answer,c.variant.answer,c.advanced.answer,c.check.answer,...bank.map(q=>q.answer)];
 for(let i=0;i<14;i++){assert.ok(!prompts.has(stems[i]),stems[i]);prompts.add(stems[i]);const expected=direct(record.rule,record.inputs[i]);assert.equal(Number(answers[i]),expected,c.id+' item '+i);assert.equal(record.answers[i],expected)}
 assert.equal(maps[c.id].steps.length,3);assert.ok(maps[c.id].table.length>1&&maps[c.id].trace.length>0);
 for(const q of bank){assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.equal(q.source,'original-training');slots[q.options.indexOf(q.answer)]++}
 }
 assert.equal(prompts.size,154);assert.deepEqual(slots,[22,22,22,22,22]);
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');assert.ok(index.includes("makePart('Number Systems','Factorials and Trailing Zeros',5,quantFactorials"));assert.ok(index.includes('...quantFactorialsPractice'));
});
