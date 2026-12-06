import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>JSON.parse(readFileSync(new URL('../src/content/quant/'+p+'.json',import.meta.url),'utf8'));
function direct(rule,x){const [u,v,w,t]=x;let n=0;const count=(l,h,p)=>{let c=0;for(let i=l;i<=h;i++)if(p(i))c++;return c};
switch(rule){
case 'linear':return Math.ceil((v-(v-u*w))/u);
case 'compound':return count(-u-1,v+w+1,i=>t?i>=-u&&i<=v+w:i>-u&&i<v+w);
case 'fraction':{let d=w<=v?v+1:w;let C=(t+u)*d-(t-u)*v;return Math.floor((C-u*(d+v))/(d-v))+1}
case 'quad':return count(u-1,v+1,i=>w?-(i-u)*(i-v)>=0:-(i-u)*(i-v)>0);
case 'rational':return count(u-1,v+1,i=>i!==v&&(w?(i-u)/(i-v)<=0:(i-u)/(i-v)<0));
case 'pole':return count(u-1,v+1,i=>i!==w&&(i-u)*(i-v)/(i-w)**2<0);
case 'distance':return count(u-v-1,u+v+1,i=>w?Math.abs(i-u)<=v:Math.abs(i-u)<v);
case 'absolute':{for(let i=v-w-1;i<=v+w+1;i++)if(Math.abs(u*i-u*v)===u*w)n+=i;return n}
case 'outside':return count(u-v-w,u+v+w,i=>Math.abs(i-u)>v);
case 'sumabs':return count(u-w-1,u+v+w+1,i=>Math.abs(i-u)+Math.abs(i-u-v)<=v+2*w);
case 'diffabs':return (2*w-v+u+(u+v))/2;
case 'amgm':return Math.round(v*v*(u/v)+u*u/(u/v));
case 'param':return (2*u*v)**2/(4*v);
case 'mixed':return count(u-v,u+v,i=>(i-u+1)*(i-u-w)<0);
default:throw Error(rule)}}
test('Inequalities and modulus: verify 196 answers and 140 timed questions',()=>{
 const name='algebra-inequalities',cs=read(name).flatMap(m=>m.concepts),qs=read(name+'-practice'),maps=read(name+'-visuals'),records=read(name+'-verification');
 assert.equal(cs.length,14);assert.equal(new Set(cs.map(c=>c.id)).size,14);assert.equal(qs.length,140);assert.equal(new Set(qs.map(q=>q.id)).size,140);
 const stems=new Set(),slots=[0,0,0,0,0];
 for(const c of cs){const bank=qs.filter(q=>q.concept===c.id),rec=records.find(r=>r.id===c.id);assert.equal(bank.length,10);assert.equal(rec.inputs.length,14);
 const ss=[c.example,c.variant.question,c.advanced.question,c.check.question,...bank.map(q=>q.prompt)],aa=[c.answer,c.variant.answer,c.advanced.answer,c.check.answer,...bank.map(q=>q.answer)];
 for(let i=0;i<14;i++){assert.ok(!stems.has(ss[i]),ss[i]);stems.add(ss[i]);assert.equal(Number(aa[i]),direct(rec.rule,rec.inputs[i]));assert.equal(rec.answers[i],direct(rec.rule,rec.inputs[i]))}
 assert.equal(maps[c.id].steps.length,3);assert.ok(maps[c.id].table.length>1);
 for(const q of bank){assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.equal(q.source,'original-training');slots[q.options.indexOf(q.answer)]++}
 }
 assert.equal(stems.size,196);assert.deepEqual(slots,[28,28,28,28,28]);
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');assert.ok(index.includes("makePart('Algebra','Inequalities and Modulus',6,quantInequalities"));assert.ok(index.includes('...quantInequalitiesPractice'));
});
