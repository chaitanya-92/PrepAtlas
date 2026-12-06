import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>JSON.parse(readFileSync(new URL('../src/content/quant/'+p+'.json',import.meta.url),'utf8'));
function direct(rule,x,answer){const [u,v,w,t,z]=x;
 switch(rule){
 case 'simple':return u*answer-v===u*t-v;
 case 'bracket':return u*(answer+v)===w*(answer-t)+u*(z+v)-w*(z-t);
 case 'fraction':return (answer+u)*w+(answer-t)*v===(z+u)*w+(z-t)*v;
 case 'rational':return w===0?answer==='No solution':Number(answer)!==u&&(Number(answer)**2-u*u)===(2*u+w)*(Number(answer)-u);
 case 'param':{const k=Number(answer),C=w?0:1;return k+v===u+v&&(w?C===0:C!==0)}
 case 'isolate':return u*answer+v*w===u*t+v*w;
 case 'consecutive':{const start=w===2?2*u+1:u;let sum=0,expected=0;for(let i=0;i<v;i++){sum+=answer+w*i;expected+=start+w*i}return sum===expected&&(w!==2||answer%2===1)}
 case 'age':return answer+v*(u+w)+w===(v+1)*(answer+w)&&answer>=0;
 case 'tariff':return u+(v+w)*answer===u+w*t+v*answer;
 case 'mix':return u*w*v*w===(u*w+answer)*v&&answer>=0;
 case 'reverse':return answer*v+w-t===u*v+w-t;
 case 'piece':{const B=u*v,C=u*w,bound=-v+(t===0?0:t===1?-w-1:w+1);let count=0;for(let j=-v-w-2;j<=-v+w+2;j++)if(j>=bound&&Math.abs(u*j+B)===C)count++;return answer===count}
 default:throw Error(rule)
 }}
test('Linear equations: validate 168 exercises and 120 timed MCQs',()=>{
 const name='algebra-linear',cs=read(name).flatMap(m=>m.concepts),qs=read(name+'-practice'),maps=read(name+'-visuals'),records=read(name+'-verification');
 assert.equal(cs.length,12);assert.equal(new Set(cs.map(c=>c.id)).size,12);assert.equal(qs.length,120);assert.equal(new Set(qs.map(q=>q.id)).size,120);
 const prompts=new Set(),slots=[0,0,0,0,0];
 for(const c of cs){const bank=qs.filter(q=>q.concept===c.id),rec=records.find(r=>r.id===c.id);assert.equal(bank.length,10);assert.equal(rec.inputs.length,14);
 const stems=[c.example,c.variant.question,c.advanced.question,c.check.question,...bank.map(q=>q.prompt)],answers=[c.answer,c.variant.answer,c.advanced.answer,c.check.answer,...bank.map(q=>q.answer)];
 for(let i=0;i<14;i++){assert.ok(!prompts.has(stems[i]),stems[i]);prompts.add(stems[i]);assert.equal(String(answers[i]),String(rec.answers[i]));assert.ok(direct(rec.rule,rec.inputs[i],rec.answers[i]),c.id+' item '+i)}
 assert.equal(maps[c.id].steps.length,3);assert.ok(maps[c.id].table.length>1);
 for(const q of bank){assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.equal(q.source,'original-training');slots[q.options.indexOf(q.answer)]++}
 }
 assert.equal(prompts.size,168);assert.deepEqual(slots,[24,24,24,24,24]);
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');assert.ok(index.includes("makePart('Algebra','Linear Equations',2,quantLinear"));assert.ok(index.includes('...quantLinearPractice'));
});
