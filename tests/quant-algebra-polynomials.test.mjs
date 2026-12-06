import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>JSON.parse(readFileSync(new URL('../src/content/quant/'+p+'.json',import.meta.url),'utf8'));
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const evaluate=(c,x)=>c.reduce((a,v,i)=>a+v*x**(c.length-1-i),0);
function direct(rule,x){const [u,v,w,t,z]=x;
 switch(rule){
 case 'degree':return Math.max(...[u-1,u-2].filter((n,i)=>[v,w][i]!==0));
 case 'eval':return evaluate([u,-v,w,t],z);
 case 'rem':return evaluate([u,v,-w,3],-t);
 case 'factor':return -(u*(-w)**3+v*w)/(-w);
 case 'synthetic':return 2*u-v;
 case 'quadrem':{const P=n=>evaluate([u,v,-w,t],n);return (w*P(1)-P(w))/(w-1)}
 case 'cubic':{const a=u+v+w,b=u*v+u*w+v*w,c=u*v*w;const candidates=[];for(let n=-Math.abs(c);n<=Math.abs(c);n++)if(n**3-a*n*n+b*n-c===0)candidates.push(n);return Math.max(...candidates)}
 case 'rational':{let count=0;for(let p=1;p<=v;p++)for(let q=1;q<=u;q++)if(v%p===0&&u%q===0&&gcd(p,q)===1)count+=2;return count}
 case 'mult':return v+w+t;
 case 'vieta':return u*u+v*v+w*w;
 case 'shift':return -(u+t)*(v+t)*(w+t);
 case 'biquad':{const A=u*u,B=Math.sign(v)*v*v;let count=0;for(let n=-Math.max(u,Math.abs(v));n<=Math.max(u,Math.abs(v));n++)if(n**4-(A+B)*n*n+A*B===0)count++;return count}
 case 'coeff':return [u,v,w].reduce((s,n,i)=>s+n*[3,2,t][i],0);
 case 'ineq':{let count=0;for(let n=u-2;n<=w+2;n++)if((n-u)*(n-v)**2*(n-w)<0)count++;return count}
 default:throw Error(rule)
 }}
test('Polynomial equations: verify all 196 answers and 140 timed MCQs',()=>{
 const name='algebra-polynomials',cs=read(name).flatMap(m=>m.concepts),qs=read(name+'-practice'),maps=read(name+'-visuals'),records=read(name+'-verification');
 assert.equal(cs.length,14);assert.equal(new Set(cs.map(c=>c.id)).size,14);assert.equal(qs.length,140);assert.equal(new Set(qs.map(q=>q.id)).size,140);
 const prompts=new Set(),slots=[0,0,0,0,0];
 for(const c of cs){const bank=qs.filter(q=>q.concept===c.id),rec=records.find(r=>r.id===c.id);assert.equal(bank.length,10);assert.equal(rec.inputs.length,14);
 const stems=[c.example,c.variant.question,c.advanced.question,c.check.question,...bank.map(q=>q.prompt)],answers=[c.answer,c.variant.answer,c.advanced.answer,c.check.answer,...bank.map(q=>q.answer)];
 for(let i=0;i<14;i++){assert.ok(!prompts.has(stems[i]),stems[i]);prompts.add(stems[i]);const expected=direct(rec.rule,rec.inputs[i]);assert.equal(Number(answers[i]),expected,c.id+' item '+i);assert.equal(rec.answers[i],expected)}
 assert.equal(maps[c.id].steps.length,3);assert.ok(maps[c.id].table.length>1);
 for(const q of bank){assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.equal(q.source,'original-training');slots[q.options.indexOf(q.answer)]++}
 }
 assert.equal(prompts.size,196);assert.deepEqual(slots,[28,28,28,28,28]);
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');assert.ok(index.includes("makePart('Algebra','Polynomials and Higher-Degree Equations',5,quantPolynomials"));assert.ok(index.includes('...quantPolynomialsPractice'));
});
