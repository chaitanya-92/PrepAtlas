import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>JSON.parse(readFileSync(new URL('../src/content/quant/'+p+'.json',import.meta.url),'utf8'));
const divisors=n=>{const out=[];for(let d=1;d*d<=n;d++)if(n%d===0){out.push(d);if(d*d!==n)out.push(n/d)}return out.sort((a,b)=>a-b)};
const coprime=(a,b)=>!divisors(a).some(d=>d>1&&b%d===0);
const perfect=(n,k)=>Math.round(n**(1/k))**k===n;
function brute(rule,args,expected){const [a,b,c,d]=args;
 switch(rule){
 case 'restricted':return divisors(a).filter(v=>v%b===0&&v%c!==0).length;
 case 'powerdiv':return divisors(a).filter(v=>perfect(v,b)).length;
 case 'adjust':if(c==='divide')return divisors(a).find(v=>perfect(a/v,b));for(let v=1;v<=expected;v++)if(perfect(a*v,b))return v;break;
 case 'pairs':return divisors(a).filter(v=>v*v<=a&&(!b||coprime(v,a/v))).length;
 case 'mincount':for(let v=1;v<=expected;v++)if(divisors(v).length===a)return v;break;
 case 'hcfpairs':return divisors(b).filter(v=>v*v<=b&&coprime(v,b/v)).length;
 case 'common':return divisors(a).filter(v=>b%v===0&&c%v===0&&(d==='odd'?v%2===1:d==='even'?v%2===0:d==='square'?perfect(v,2):v%6===0)).length;
 }throw Error('No solution: '+rule+' '+args);
}
test('Advanced Factors: independently enumerate all 112 answers and validate 80 fresh-bank MCQs',()=>{
 const base='number-systems-advanced-factors',cs=read(base).flatMap(m=>m.concepts),qs=read(base+'-practice'),maps=read(base+'-visuals'),records=read(base+'-verification');
 assert.equal(cs.length,8);assert.equal(qs.length,80);assert.equal(new Set(qs.map(q=>q.id)).size,80);assert.equal(new Set(qs.map(q=>q.prompt)).size,80);
 const allPrompts=new Set();const slots=[0,0,0,0,0];
 for(const c of cs){const related=qs.filter(q=>q.concept===c.id),record=records.find(r=>r.id===c.id);assert.equal(related.length,10);assert.equal(record.inputs.length,14);
 const prompts=[c.example,c.variant.question,c.advanced.question,c.check.question,...related.map(q=>q.prompt)];
 for(const p of prompts){assert.ok(!allPrompts.has(p),p);allPrompts.add(p)}
 const answers=[Number(c.answer),Number(c.variant.answer),Number(c.advanced.answer),Number(c.check.answer),...related.map(q=>q.answer)];
 assert.deepEqual(answers,record.answers);
 for(let i=0;i<14;i++)assert.equal(brute(record.rule,record.inputs[i],answers[i]),answers[i],c.id+' item '+i);
 assert.equal(maps[c.id].steps.length,3);assert.ok(maps[c.id].table.length>1&&maps[c.id].trace.length>0);
 for(const q of related){assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.equal(q.source,'original-training');slots[q.options.indexOf(q.answer)]++}
 }
 assert.equal(allPrompts.size,112);assert.deepEqual(slots,[16,16,16,16,16]);
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');assert.ok(index.includes("makePart('Number Systems','Advanced Factors and Prime Factorisation',2,quantAdvancedFactors"));assert.ok(index.includes('...quantAdvancedFactorsPractice'));
});
