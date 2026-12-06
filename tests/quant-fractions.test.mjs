import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>JSON.parse(readFileSync(new URL('../src/content/quant/'+p+'.json',import.meta.url),'utf8'));
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const f=(a,b)=>{a=BigInt(a);b=BigInt(b);const g=gcd(a,b);return [a/g,b/g]};
const add=([a,b],[c,d])=>f(a*d+b*c,b*d);
const mul=([a,b],[c,d])=>f(a*c,b*d);
const div=(a,[c,d])=>mul(a,[d,c]);
const show=([a,b])=>b===1n?String(a):a+'/'+b;
function direct(rule,x){const [u,v,w,t,z,h]=x;
 switch(rule){
 case 'compare':return Number(BigInt(u)*BigInt(t)-BigInt(w)*BigInt(v));
 case 'operations':return show(add(f(u,v),mul(f(w,t),f(z,h))));
 case 'complex':return show(div(add(f(u,v),f(w,t)),f(z,h)));
 case 'decimal':return show(f(u,10n**BigInt(v)));
 case 'pure':case 'mixed':{const p=rule==='pure'?'':u,r=rule==='pure'?u:v;const prefix=f(BigInt(p||'0'),10n**BigInt(p.length));const tail=f(BigInt(r),(10n**BigInt(r.length)-1n)*10n**BigInt(p.length));return show(add(prefix,tail))}
 case 'terminate':case 'period':{let rem=BigInt(u)%BigInt(v),n=0;const seen=new Map();while(rem!==0n&&!seen.has(rem)){seen.set(rem,n++);rem=rem*10n%BigInt(v)}return rule==='terminate'?(rem===0n?n:-1):rem===0n?0:n-seen.get(rem)}
 case 'between':return Array.from({length:z+1},(_,i)=>i).filter(i=>BigInt(i)*BigInt(v)>BigInt(u)*BigInt(z)&&BigInt(i)*BigInt(t)<BigInt(w)*BigInt(z)).length;
 case 'shift':return show(mul(div(f(u,10n**BigInt(v)),f(w,10n**BigInt(t))),f(10n**BigInt(z),1)));
 default:throw Error(rule)
 }}
test('Fractions and decimals: exact rational and long-division checks for 140 exercises',()=>{
 const name='number-systems-fractions',cs=read(name).flatMap(m=>m.concepts),qs=read(name+'-practice'),maps=read(name+'-visuals'),records=read(name+'-verification');
 assert.equal(cs.length,10);assert.equal(new Set(cs.map(c=>c.id)).size,10);assert.equal(qs.length,100);assert.equal(new Set(qs.map(q=>q.id)).size,100);
 const prompts=new Set(),slots=[0,0,0,0,0];
 for(const c of cs){const bank=qs.filter(q=>q.concept===c.id),record=records.find(r=>r.id===c.id);assert.equal(bank.length,10);assert.equal(record.inputs.length,14);
 const stems=[c.example,c.variant.question,c.advanced.question,c.check.question,...bank.map(q=>q.prompt)],answers=[c.answer,c.variant.answer,c.advanced.answer,c.check.answer,...bank.map(q=>q.answer)];
 for(let i=0;i<14;i++){assert.ok(!prompts.has(stems[i]),stems[i]);prompts.add(stems[i]);const expected=direct(record.rule,record.inputs[i]);assert.equal(String(answers[i]),String(expected),c.id+' item '+i);assert.equal(record.answers[i],expected)}
 assert.equal(maps[c.id].steps.length,3);assert.ok(maps[c.id].table.length>1&&maps[c.id].trace.length>0);
 for(const q of bank){assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.equal(q.source,'original-training');slots[q.options.indexOf(q.answer)]++}
 }
 assert.equal(prompts.size,140);assert.deepEqual(slots,[20,20,20,20,20]);
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');assert.ok(index.includes("makePart('Number Systems','Fractions and Decimal Numbers',7,quantFractions"));assert.ok(index.includes('...quantFractionsPractice'));
});
