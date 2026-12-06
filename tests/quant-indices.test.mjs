import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>JSON.parse(readFileSync(new URL('../src/content/quant/'+p+'.json',import.meta.url),'utf8'));
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const pow=(a,b)=>BigInt(a)**BigInt(b);
function direct(rule,x,answer){const [u,v,w,t,z]=x;
 switch(rule){
 case 'laws':return pow(u,answer+z)===pow(u,v)**BigInt(w)*pow(u,t);
 case 'negative':{const [p,d='1']=String(answer).split('/').map(String);return pow(u,w)*BigInt(p)===pow(v,w)*BigInt(d)&&gcd(Number(p),Number(d))===1}
 case 'fractional':{const [p,d='1']=String(answer).split('/');const N=pow(u,v);return gcd(Number(p),Number(d))===1&&(t?BigInt(p)**BigInt(v)*N**BigInt(w)===BigInt(d)**BigInt(v):BigInt(p)**BigInt(v)===BigInt(d)**BigInt(v)*N**BigInt(w))}
 case 'equation':return pow(u**v,answer)*pow(u**w,t)===pow(u,v*z+w*t);
 case 'compare':{const A=pow(u**v,w),B=pow(u**t,z);return answer>=0?A===B*pow(u,answer):A*pow(u,-answer)===B}
 case 'simplify':return answer>0&&answer*answer*v===u*u*v;
 case 'like':return Math.abs(Math.sqrt(v*v*u)+Math.sqrt(w*w*u)-Math.sqrt(t*t*u)-answer*Math.sqrt(u))<1e-8;
 case 'conjugate':return Math.abs((u+v*Math.sqrt(w))*(u-v*Math.sqrt(w))-answer)<1e-8;
 case 'rationalise':{const den=u*u-v*v*w;const g=gcd(gcd(t*u,t*v),Math.abs(den));return answer===Math.sign(den)*t*(u-v)/g}
 case 'nested':{const s=u+v,p=u*v;return Array.from({length:s-1},(_,i)=>i+1).filter(m=>m*(s-m)===p).at(-1)===answer}
 case 'radical':{const A=v-w,B=v*w-A*u;return answer>=u&&A*answer+B===(answer-u)**2&&answer===u+v}
 default:throw Error(rule)
 }}
test('Indices, surds and roots: verify 154 exercises and 110 timed MCQs',()=>{
 const name='number-systems-indices',cs=read(name).flatMap(m=>m.concepts),qs=read(name+'-practice'),maps=read(name+'-visuals'),records=read(name+'-verification');
 assert.equal(cs.length,11);assert.equal(new Set(cs.map(c=>c.id)).size,11);assert.equal(qs.length,110);assert.equal(new Set(qs.map(q=>q.id)).size,110);
 const prompts=new Set(),slots=[0,0,0,0,0];
 for(const c of cs){const bank=qs.filter(q=>q.concept===c.id),record=records.find(r=>r.id===c.id);assert.equal(bank.length,10);assert.equal(record.inputs.length,14);
 const stems=[c.example,c.variant.question,c.advanced.question,c.check.question,...bank.map(q=>q.prompt)];const answers=[c.answer,c.variant.answer,c.advanced.answer,c.check.answer,...bank.map(q=>q.answer)];
 for(let i=0;i<14;i++){assert.ok(!prompts.has(stems[i]),stems[i]);prompts.add(stems[i]);assert.equal(String(answers[i]),String(record.answers[i]));assert.ok(direct(record.rule,record.inputs[i],record.answers[i]),c.id+' item '+i)}
 assert.equal(maps[c.id].steps.length,3);assert.ok(maps[c.id].table.length>1&&maps[c.id].trace.length>0);
 for(const q of bank){assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.equal(q.source,'original-training');slots[q.options.indexOf(q.answer)]++}
 }
 assert.equal(prompts.size,154);assert.deepEqual(slots,[22,22,22,22,22]);
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');assert.ok(index.includes("makePart('Number Systems','Indices, Surds and Roots',6,quantIndices"));assert.ok(index.includes('...quantIndicesPractice'));
});
