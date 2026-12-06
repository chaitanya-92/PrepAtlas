import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>JSON.parse(readFileSync(new URL('../src/content/quant/'+p+'.json',import.meta.url),'utf8'));
const fmt=(n,b)=>n.toString(b).toUpperCase();
const reverse=n=>Number(String(n).split('').reverse().join(''));
function direct(rule,x){const [u,v,w,t]=x;
 switch(rule){
 case 'to10':return parseInt(fmt(v,u),u);
 case 'from10':case 'group':return fmt(v,u);
 case 'base':return Array.from({length:u*w+v},(_,i)=>i+2).find(b=>b>Math.max(u,v)&&parseInt(String(u)+v,b)===u*w+v);
 case 'base3':return Array.from({length:u*t*t+v*t+w},(_,i)=>i+2).find(b=>b>Math.max(u,v,w)&&parseInt(''+u+v+w,b)===u*t*t+v*t+w);
 case 'add':return fmt(parseInt(fmt(v,u),u)+parseInt(fmt(w,u),u),u);
 case 'reverse':case 'reverse3':{const n=rule==='reverse'?10*u+v:100*u+10*v+w,sum=String(n).split('').reduce((a,b)=>a+Number(b),0),out=[];for(let i=rule==='reverse'?10:100;i<(rule==='reverse'?100:1000);i++){const ds=String(i).split('').map(Number);if(ds.reduce((a,b)=>a+b,0)===sum&&i-reverse(i)===n-reverse(n)&&(rule==='reverse'||ds[1]===v))out.push(i)}assert.equal(out.length,1);return out[0]}
 case 'count':{assert.ok(v<=9&&v>=0);let total=0;for(let n=10**(u-1);n<10**u;n++){const d=String(n).split('').map(Number);if(new Set(d).size===u&&d.every(i=>i<=v)&&(!w||n%2===0))total++}return total}
 case 'missing':{let total=0;for(let a=0;a<10;a++)for(let b=0;b<10;b++)if((1000*u+100*a+10*v+b)%w===0)total++;return total}
 default:throw Error(rule)
 }}
test('Base systems and digit problems: verify 140 answers and 100 timed questions',()=>{
 const name='number-systems-bases',cs=read(name).flatMap(m=>m.concepts),qs=read(name+'-practice'),maps=read(name+'-visuals'),records=read(name+'-verification');
 assert.equal(cs.length,10);assert.equal(new Set(cs.map(c=>c.id)).size,10);assert.equal(qs.length,100);assert.equal(new Set(qs.map(q=>q.id)).size,100);
 const prompts=new Set(),slots=[0,0,0,0,0];
 for(const c of cs){const bank=qs.filter(q=>q.concept===c.id),record=records.find(r=>r.id===c.id);assert.equal(bank.length,10);assert.equal(record.inputs.length,14);
 const stems=[c.example,c.variant.question,c.advanced.question,c.check.question,...bank.map(q=>q.prompt)],answers=[c.answer,c.variant.answer,c.advanced.answer,c.check.answer,...bank.map(q=>q.answer)];
 for(let i=0;i<14;i++){assert.ok(!prompts.has(stems[i]),stems[i]);prompts.add(stems[i]);const expected=direct(record.rule,record.inputs[i]);assert.equal(String(answers[i]),String(expected),c.id+' item '+i);assert.equal(record.answers[i],expected)}
 assert.equal(maps[c.id].steps.length,3);assert.ok(maps[c.id].table.length>1&&maps[c.id].trace.length>0);
 for(const q of bank){assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.equal(q.source,'original-training');slots[q.options.indexOf(q.answer)]++}
 }
 assert.equal(prompts.size,140);assert.deepEqual(slots,[20,20,20,20,20]);
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');assert.ok(index.includes("makePart('Number Systems','Base Systems and Digit Problems',8,quantBases"));assert.ok(index.includes('...quantBasesPractice'));
});
