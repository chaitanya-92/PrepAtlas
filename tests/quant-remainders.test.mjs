import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>JSON.parse(readFileSync(new URL('../src/content/quant/'+p+'.json',import.meta.url),'utf8'));
const mod=(a,m)=>((a%m)+m)%m;
const bigMod=(a,m)=>Number((a%BigInt(m)+BigInt(m))%BigInt(m));
function direct(rule,x){
 const [a,b,c,d,e,f,g]=x;
 switch(rule){
 case 'division':{const r=bigMod(BigInt(a),b);return c==='quotient'?(a-r)/b:r}
 case 'operations':return mod([a+b-c,a*b+c,a*(b-c),a*a-b*c][e],d);
 case 'power':case 'fermat':return bigMod(BigInt(a)**BigInt(b),c);
 case 'inverse':return Array.from({length:c},(_,i)=>i).find(i=>mod(a*i-b,c)===0);
 case 'noncoprime':{const s=Array.from({length:c},(_,i)=>i).filter(i=>mod(a*i-b,c)===0);return d==='sum'?s.reduce((p,v)=>p+v,0):s.length}
 case 'crt':case 'shared':{const start=rule==='crt'?e+1:0;for(let v=start;v<start+b*d;v++)if(v%b===a&&v%d===c)return v;return 'No solution'}
 case 'poly':{const t=BigInt(g?a%7-3:a),value=BigInt(b)*t**3n+BigInt(c)*t**2n+BigInt(d)*t+BigInt(e);return g?Number(value):bigMod(value,f)}
 case 'sum':{let total=0n;for(let i=0;i<b;i++)total+=BigInt(a)**BigInt(i);return bigMod(total,c)}
 default:throw Error(rule);
 }
}
test('Modular arithmetic: independently recompute 140 answers and verify 100 MCQs',()=>{
 const name='number-systems-remainders',cs=read(name).flatMap(m=>m.concepts),qs=read(name+'-practice'),maps=read(name+'-visuals'),records=read(name+'-verification');
 assert.equal(cs.length,10);assert.equal(new Set(cs.map(c=>c.id)).size,10);assert.equal(qs.length,100);assert.equal(new Set(qs.map(q=>q.id)).size,100);
 const prompts=new Set(),slots=[0,0,0,0,0];
 for(const c of cs){const bank=qs.filter(q=>q.concept===c.id),record=records.find(r=>r.id===c.id);assert.equal(bank.length,10);assert.equal(record.inputs.length,14);
 const stems=[c.example,c.variant.question,c.advanced.question,c.check.question,...bank.map(q=>q.prompt)];
 const answers=[c.answer,c.variant.answer,c.advanced.answer,c.check.answer,...bank.map(q=>q.answer)];
 for(let i=0;i<14;i++){assert.ok(!prompts.has(stems[i]),stems[i]);prompts.add(stems[i]);const expected=direct(record.rule,record.inputs[i]);assert.equal(String(answers[i]),String(expected),c.id+' exercise '+i);assert.equal(record.answers[i],expected)}
 assert.equal(maps[c.id].steps.length,3);assert.ok(maps[c.id].table.length>1&&maps[c.id].trace.length>0);
 for(const q of bank){assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.equal(q.source,'original-training');slots[q.options.indexOf(q.answer)]++}
 }
 assert.equal(prompts.size,140);assert.deepEqual(slots,[20,20,20,20,20]);
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');assert.ok(index.includes("makePart('Number Systems','Remainder Theorems and Modular Arithmetic',3,quantRemainders"));assert.ok(index.includes('...quantRemaindersPractice'));
});
