import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>JSON.parse(readFileSync(new URL('../src/content/quant/'+p+'.json',import.meta.url),'utf8'));
const direct=(r,x)=>{const [a,b,c,d,e]=x;switch(r){
case 0:{let z=(a+Math.sqrt(a*a-4))/2,p=b?3:2;return Math.round(z**p+z**(-p))}
case 1:{let z=(a+Math.sqrt(a*a-4*b))/2,w=a-z;return Math.round(c?z**4+w**4:(z-w)**2)}
case 2:{let z=(1+Math.sqrt(1+4*(a+b)))/2;return Math.round(c?z:z+b)}
case 3:{let z=(a+Math.sqrt(a*a-4*b))/2;return Math.round(d?z-c:z)}
case 4:{let z=(a+b+Math.sqrt((a-b)**2+4*2**c))/2;return Math.round(d?z-b:z)}
case 5:return c?a-b/2:a*a-b*b/4;
case 6:{let z=Math.sqrt(2*b-a*a),p=(a+z)/2,q=(a-z)/2;return c?p*q:p-q}
case 7:return c*b;
case 8:{let count=0;for(let i=1;i<2*a;i++){let j=2*a-i;if(i*j>=b&&(!c||i<=j))count++}return count}
case 9:{let z=(-1+Math.sqrt(1+4*b))/2;return c?(a-z)+(a+z):(a-z)*(a+z)}
case 10:{let first=2*b/a-c;return d?first:(c-first)/(a-1)}
case 11:{let best=-Infinity,y=0;for(let n=b;n<=a/2;n++){let p=n*(a-2*n);if(p>best){best=p;y=a-2*n}}return c?y:best}
case 12:{let l=(b-c-a)/2,u=(b+c-a)/2;return d?l+u:l*u}
case 13:{let l=Math.log2((a-Math.sqrt(a*a-4*b))/2),u=Math.log2((a+Math.sqrt(a*a-4*b))/2);return Math.round(c?l*u:l+u)}
default:throw Error('unknown rule '+r)}};
test('Advanced mixed algebra: recompute 196 answers and validate practice registration',()=>{
const name='algebra-mixed',cs=read(name).flatMap(m=>m.concepts),qs=read(name+'-practice'),maps=read(name+'-visuals'),records=read(name+'-verification');assert.equal(cs.length,14);assert.equal(new Set(cs.map(c=>c.id)).size,14);assert.equal(qs.length,140);assert.equal(new Set(qs.map(q=>q.id)).size,140);const stems=new Set(),slots=[0,0,0,0,0];for(const c of cs){const bank=qs.filter(q=>q.concept===c.id),rec=records.find(r=>r.id===c.id);assert.equal(bank.length,10);assert.equal(rec.inputs.length,14);const ss=[c.example,c.variant.question,c.advanced.question,c.check.question,...bank.map(q=>q.prompt)],aa=[c.answer,c.variant.answer,c.advanced.answer,c.check.answer,...bank.map(q=>q.answer)];for(let i=0;i<14;i++){assert.ok(!stems.has(ss[i]));stems.add(ss[i]);assert.equal(Number(aa[i]),direct(rec.rule,rec.inputs[i]));assert.equal(rec.answers[i],direct(rec.rule,rec.inputs[i]));}assert.equal(maps[c.id].steps.length,3);assert.ok(maps[c.id].table.length>1);for(const q of bank){assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.equal(q.source,'original-training');slots[q.options.indexOf(q.answer)]++;}}assert.equal(stems.size,196);assert.deepEqual(slots,[28,28,28,28,28]);const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');assert.ok(index.includes("makePart('Algebra','Advanced Mixed Algebra',11,quantMixedAlgebra"));assert.ok(index.includes('...quantMixedAlgebraPractice'));});
