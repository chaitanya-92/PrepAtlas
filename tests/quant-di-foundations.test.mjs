import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>JSON.parse(readFileSync(new URL('../src/content/quant/'+p+'.json',import.meta.url),'utf8'));
const direct=(r,x)=>{const [a,b,c,d,e]=x;switch(r){
case 0:return (d?a-b:a+b)*c;
case 1:return a/b*100;
case 2:return c?b-a:100*(b-a)/a;
case 3:return (d?b:a)*(c/(a+b));
case 4:return e?a+b+c+d:(a+b+c+d)/4;
case 5:return (a*c+b*d)/(a+b);
case 6:{let z=a+a*b/100;z-=z*c/100;return d?z:(a-z)*100/a}
case 7:return 4*a-b-c-d;
case 8:{let p=100*a/b;return Math.round(p/5)*5}
case 9:return d/c-b/a;
default:throw Error('unknown rule '+r)}};
test('DI foundations: verify 140 calculations and 100 MCQs',()=>{const name='di-foundations',cs=read(name).flatMap(m=>m.concepts),qs=read(name+'-practice'),maps=read(name+'-visuals'),records=read(name+'-verification');assert.equal(cs.length,10);assert.equal(qs.length,100);assert.equal(new Set(qs.map(q=>q.id)).size,100);const stems=new Set(),slots=[0,0,0,0,0];for(const c of cs){const bank=qs.filter(q=>q.concept===c.id),rec=records.find(r=>r.id===c.id);assert.equal(bank.length,10);assert.equal(rec.inputs.length,14);const ss=[c.example,c.variant.question,c.advanced.question,c.check.question,...bank.map(q=>q.prompt)],aa=[c.answer,c.variant.answer,c.advanced.answer,c.check.answer,...bank.map(q=>q.answer)];for(let i=0;i<14;i++){assert.ok(!stems.has(ss[i]));stems.add(ss[i]);assert.ok(Math.abs(Number(aa[i])-direct(rec.rule,rec.inputs[i]))<1e-8);assert.ok(Math.abs(rec.answers[i]-direct(rec.rule,rec.inputs[i]))<1e-8);}assert.equal(maps[c.id].steps.length,3);assert.ok(maps[c.id].table.length>1);for(const q of bank){assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.equal(q.source,'original-training');slots[q.options.indexOf(q.answer)]++;}}assert.equal(stems.size,140);assert.deepEqual(slots,[20,20,20,20,20]);const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');assert.ok(index.includes("makePart('Data Interpretation','DI Foundations and Calculation Shortcuts',1,quantDI"));assert.ok(index.includes('quantDIPractice as Question[]'));});
