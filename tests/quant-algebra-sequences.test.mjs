import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>JSON.parse(readFileSync(new URL('../src/content/quant/'+p+'.json',import.meta.url),'utf8'));
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),fr=(a,b)=>{if(b<0){a=-a;b=-b}const d=gcd(a,b);return b/d===1?String(a/d):`${a/d}/${b/d}`},sum=(a)=>a.reduce((p,n)=>p+n,0),seq=(n,f)=>Array.from({length:n},(_,i)=>f(i+1));
function direct(k,x){const [u,v,w,t,z]=x;switch(k){
case "apTerm":{let a=u;for(let i=1;i<w;i++)a+=v;return a}
case "apRecover":{const A=u+(w-1)*v,B=u+(t-1)*v;const d=(B-A)/(t-w);return z?B+2*d:A-(w-1)*d}
case "apSum":return sum(seq(w,i=>u+(i-1)*(t?-v:v)));
case "apCount":{const S=w*(2*u+(w-1)*v)/2;let total=0,n=0;while(total<S){total+=u+n*v;n++}if(total!==S)throw Error("invalid count");return n}
case "gpTerm":{let a=u;for(let i=1;i<w;i++)a*=v;return a}
case "gpSum":return sum(seq(w,i=>u*v**(i-1)));
case "gpInfinite":{const a=u, r=w/v, expected=fr(u*v,v-w);const [N,D="1"]=expected.split("/");assert.ok(Math.abs(Number(N)/Number(D)-sum(seq(60,i=>a*r**(i-1))))<1e-9);return expected}
case "gpMean":{const last=u*v**(w+1);let ratio=1;while(u*ratio**(w+1)<last)ratio++;if(u*ratio**(w+1)!==last)throw Error("ratio");return t?u*ratio*ratio:u*ratio}
case "hp":{let a=u;for(let i=1;i<w;i++)a+=v;return t?fr(2,u+a):fr(1,a)}
case "agp":return sum(seq(t,i=>(u+(i-1)*v)*w**(i-1)));
case "special":return sum(seq(v-u+1,i=>(u+i-1)**(w?2:1)));
case "cubeSum":return sum(seq(u,i=>i**3+v*i**2));
case "tel":{let N=0n,D=1n;const G=(a,b)=>b?G(b,a%b):a<0n?-a:a;for(let i=BigInt(u);i<BigInt(u+w);i++){let b=i*(i+BigInt(v));N=N*b+D;D*=b;let g=G(N,D);N/=g;D/=g}return D===1n?String(N):`${N}/${D}`}
case "second":{let a=u,d=v;for(let i=1;i<t;i++){a+=d;d+=w}return a}
default:throw Error(k)}}
test('Sequences and progressions: recompute 196 exercises and validate 140 MCQs',()=>{
 const name='algebra-sequences',cs=read(name).flatMap(m=>m.concepts),qs=read(name+'-practice'),maps=read(name+'-visuals'),records=read(name+'-verification');
 assert.equal(cs.length,14);assert.equal(new Set(cs.map(c=>c.id)).size,14);assert.equal(qs.length,140);assert.equal(new Set(qs.map(q=>q.id)).size,140);
 const stems=new Set(),slots=[0,0,0,0,0];
 for(const c of cs){const bank=qs.filter(q=>q.concept===c.id),rec=records.find(r=>r.id===c.id);assert.equal(bank.length,10);assert.equal(rec.inputs.length,14);
 const ss=[c.example,c.variant.question,c.advanced.question,c.check.question,...bank.map(q=>q.prompt)],aa=[c.answer,c.variant.answer,c.advanced.answer,c.check.answer,...bank.map(q=>q.answer)];
 for(let i=0;i<14;i++){assert.ok(!stems.has(ss[i]),ss[i]);stems.add(ss[i]);assert.equal(String(aa[i]),String(direct(rec.rule,rec.inputs[i])));assert.equal(rec.answers[i],direct(rec.rule,rec.inputs[i]))}
 assert.equal(maps[c.id].steps.length,3);assert.ok(maps[c.id].table.length>1);
 for(const q of bank){assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.equal(q.source,'original-training');slots[q.options.indexOf(q.answer)]++}
 }
 assert.equal(stems.size,196);assert.deepEqual(slots,[28,28,28,28,28]);
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');assert.ok(index.includes("makePart('Algebra','Sequences and Progressions',8,quantSequences"));assert.ok(index.includes('...quantSequencesPractice'));
});
