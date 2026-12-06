import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>JSON.parse(readFileSync(new URL('../src/content/quant/'+p+'.json',import.meta.url),'utf8'));
function direct(rule,x){const [u,v,w,t,z,h]=x;
 switch(rule){
 case 'sub':{const C=u+v,F=w*u+(t+5)*v;return (F-(t+5)*C)/(w-t-5)}
 case 'elim':return (w+1)*u+t*v-(w*u+t*v);
 case 'cramer':{const A=w,B=t,C=z,E=h+5,R=A*u+B*v,S=C*u+E*v;assert.notEqual(A*E-B*C,0);return (S-C*R/A)/(E-C*B/A)}
 case 'fraction':return ((u*t+v*w)+(u*t-v*w))/(2*t);
 case 'param':{const k=2*u;assert.equal(u*2*v-v*k,0);assert.equal(2*w+(t?0:1)===2*w,Boolean(t));return k}
 case 'graph':return ((v+t*u)-(v-w*u))/(w+t);
 case 'three':{const A=u+v+w,B=u+2*v+w,C=(t+3)*u+v+2*w,Y=B-A,X=(C-Y-2*(A-Y))/(t+1);return A-Y-X}
 case 'combo':return (w+t)*u+(w-t)*v;
 case 'tickets':{const N=u+v,V=w*u+t*v;return Array.from({length:N+1},(_,i)=>i).find(i=>w*(N-i)+t*i===V)}
 case 'mixture':{const N=u+v,S=w*u+t*v;return Array.from({length:N+1},(_,i)=>i).find(i=>w*i+t*(N-i)===S)}
 case 'boat':return (((u+v)*w)/w-((u-v)*t)/t)/2;
 case 'digit':{const N=10*u+v,R=10*v+u;return Array.from({length:90},(_,i)=>i+10).find(n=>{let r=10*(n%10)+Math.floor(n/10);return n+r===N+R&&n-r===N-R})}
 case 'recip':return 2*w/((w/u+t/v)+(w/u-t/v));
 case 'integer':{let count=0;for(let y=0;y<=Math.floor(w/v);y++)if((w-v*y)%u===0)count++;return count}
 default:throw Error(rule)
 }}
test('Simultaneous equations: check 196 exercises and 140 timed MCQs',()=>{
 const name='algebra-simultaneous',cs=read(name).flatMap(m=>m.concepts),qs=read(name+'-practice'),maps=read(name+'-visuals'),records=read(name+'-verification');
 assert.equal(cs.length,14);assert.equal(new Set(cs.map(c=>c.id)).size,14);assert.equal(qs.length,140);assert.equal(new Set(qs.map(q=>q.id)).size,140);
 const prompts=new Set(),slots=[0,0,0,0,0];
 for(const c of cs){const bank=qs.filter(q=>q.concept===c.id),rec=records.find(r=>r.id===c.id);assert.equal(bank.length,10);assert.equal(rec.inputs.length,14);
 const stems=[c.example,c.variant.question,c.advanced.question,c.check.question,...bank.map(q=>q.prompt)],answers=[c.answer,c.variant.answer,c.advanced.answer,c.check.answer,...bank.map(q=>q.answer)];
 for(let i=0;i<14;i++){assert.ok(!prompts.has(stems[i]),stems[i]);prompts.add(stems[i]);const expected=direct(rec.rule,rec.inputs[i]);assert.equal(Number(answers[i]),rec.answers[i]);assert.ok(Math.abs(Number(answers[i])-expected)<1e-9,c.id+' item '+i)}
 assert.equal(maps[c.id].steps.length,3);assert.ok(maps[c.id].table.length>1);
 for(const q of bank){assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.equal(q.source,'original-training');slots[q.options.indexOf(q.answer)]++}
 }
 assert.equal(prompts.size,196);assert.deepEqual(slots,[28,28,28,28,28]);
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');assert.ok(index.includes("makePart('Algebra','Simultaneous Equations',3,quantSimultaneous"));assert.ok(index.includes('...quantSimultaneousPractice'));
});
