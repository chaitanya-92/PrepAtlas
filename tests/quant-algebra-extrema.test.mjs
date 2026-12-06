import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>JSON.parse(readFileSync(new URL('../src/content/quant/'+p+'.json',import.meta.url),'utf8'));
function direct(r,x){const [a,b,c,d,e]=x;switch(r){
case 0:return a*b*b+c-(2*a*b)**2/(4*a);
case 1:return c-a*b*b+(2*a*b)**2/(4*a);
case 2:return Math.min(a*(d-b)**2+c,a*(e-b)**2+c,...(d<=b&&b<=e?[c]:[]));
case 3:return Math.min(...Array.from({length:2*b+5},(_,n)=>a*(2*n-2*b-1)**2+c));
case 4:return Math.max(...Array.from({length:2*a+1},(_,n)=>n*(2*a-n)));
case 5:return 2*Math.sqrt(a*a);
case 6:return 2*Math.sqrt(a*a*b*b);
case 7:return Math.min(...Array.from({length:2*a+1},(_,n)=>n*n+(2*a-n)**2));
case 8:{let max=0;for(let i=0;i<=3*a;i++)for(let j=0;j<=3*a-i;j++)max=Math.max(max,i*j*(3*a-i-j));return max;}
case 9:return Math.max(...Array.from({length:a-b+1},(_,n)=>(b+n)*(a-b-n)));
case 10:return Math.max(...Array.from({length:a-1},(_,n)=>(n+1)*(a-n-1)));
case 11:return Math.max(...Array.from({length:2*a+1},(_,n)=>n*(4*a-2*n)));
case 12:return Math.max(...Array.from({length:b+1},(_,t)=>(a+t)*(b-t)));
case 13:return (2*a*b*a)/(a*a+a*a);
default:throw Error('unknown rule '+r)}}
test('Maxima and minima: validate 196 answers, 140 MCQs and registration',()=>{
const name='algebra-extrema',cs=read(name).flatMap(m=>m.concepts),qs=read(name+'-practice'),maps=read(name+'-visuals'),records=read(name+'-verification');
assert.equal(cs.length,14);assert.equal(qs.length,140);assert.equal(new Set(qs.map(q=>q.id)).size,140);const stems=new Set(),slots=[0,0,0,0,0];
for(const c of cs){const bank=qs.filter(q=>q.concept===c.id),rec=records.find(r=>r.id===c.id);assert.equal(bank.length,10);assert.equal(rec.inputs.length,14);const ss=[c.example,c.variant.question,c.advanced.question,c.check.question,...bank.map(q=>q.prompt)],aa=[c.answer,c.variant.answer,c.advanced.answer,c.check.answer,...bank.map(q=>q.answer)];for(let i=0;i<14;i++){assert.ok(!stems.has(ss[i]));stems.add(ss[i]);assert.equal(Number(aa[i]),direct(rec.rule,rec.inputs[i]));assert.equal(rec.answers[i],direct(rec.rule,rec.inputs[i]));}assert.equal(maps[c.id].steps.length,3);assert.ok(maps[c.id].table.length>1);for(const q of bank){assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.equal(q.source,'original-training');slots[q.options.indexOf(q.answer)]++;}}
assert.equal(stems.size,196);assert.deepEqual(slots,[28,28,28,28,28]);const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');assert.ok(index.includes("makePart('Algebra','Maxima and Minima',10,quantExtrema"));assert.ok(index.includes('...quantExtremaPractice'));
});
