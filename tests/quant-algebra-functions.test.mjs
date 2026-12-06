import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>JSON.parse(readFileSync(new URL('../src/content/quant/'+p+'.json',import.meta.url),'utf8'));
const count=(l,h,p)=>{let n=0;for(let i=l;i<=h;i++)if(p(i))n++;return n};
function direct(k,x){const [u,v,w,t,z]=x;switch(k){
case "eval":return ((u*t-v)*t+w);
case "domain":return count(u,u+v,n=>n-u>=0&&n!==u+w);
case "range":{let L=z?v-w-t:v+w,H=z?v-w:v+w+t;return Math.max(...Array.from({length:H-L+1},(_,i)=>u*(L+i-v)**2+w))}
case "compose":return u*(t*t+w)+v;
case "inverse":{let Y=u*w+v;return (Y-v)/u}
case "invquad":return u+(t?-1:1)*Math.sqrt((v+w*w)-v);
case "piece":{let X=u+t;return X<u?v*X+w:X*X-w}
case "floor":{let N=-(u*v+w);return Math.floor(N/v)-Math.floor(-N/v)}
case "sym":{let f=x=>u*x*x+v*x+w;return (f(t)+(z?1:-1)*f(-t))/2}
case "shift":return u+w;
case "scale":return u/w;
case "intersect":{let S=u+v,P=u*v;return (S+Math.sqrt(S*S-4*P))/2}
case "iterate":{let a=u+w;for(let i=0;i<t;i++)a=v*a+(1-v)*u;return a}
case "preimage":{let L=t===0?u-w-1:t===1?u:u+w+1;return count(u-w-1,u+w+1,n=>n>=L&&Math.abs(v*(n-u))===v*w)}
default:throw Error(k)}}
test('Functions and graphs: recompute 196 exercises and validate 140 MCQs',()=>{
 const name='algebra-functions',cs=read(name).flatMap(m=>m.concepts),qs=read(name+'-practice'),maps=read(name+'-visuals'),records=read(name+'-verification');
 assert.equal(cs.length,14);assert.equal(new Set(cs.map(c=>c.id)).size,14);assert.equal(qs.length,140);assert.equal(new Set(qs.map(q=>q.id)).size,140);
 const stems=new Set(),slots=[0,0,0,0,0];
 for(const c of cs){const bank=qs.filter(q=>q.concept===c.id),rec=records.find(r=>r.id===c.id);assert.equal(bank.length,10);assert.equal(rec.inputs.length,14);
 const ss=[c.example,c.variant.question,c.advanced.question,c.check.question,...bank.map(q=>q.prompt)],aa=[c.answer,c.variant.answer,c.advanced.answer,c.check.answer,...bank.map(q=>q.answer)];
 for(let i=0;i<14;i++){assert.ok(!stems.has(ss[i]),ss[i]);stems.add(ss[i]);assert.equal(Number(aa[i]),direct(rec.rule,rec.inputs[i]));assert.equal(rec.answers[i],direct(rec.rule,rec.inputs[i]))}
 assert.equal(maps[c.id].steps.length,3);assert.ok(maps[c.id].table.length>1);
 for(const q of bank){assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.equal(q.source,'original-training');slots[q.options.indexOf(q.answer)]++}
 }
 assert.equal(stems.size,196);assert.deepEqual(slots,[28,28,28,28,28]);
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');assert.ok(index.includes("makePart('Algebra','Functions and Graphs',9,quantFunctions"));assert.ok(index.includes('...quantFunctionsPractice'));
});
