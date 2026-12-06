import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import katex from 'katex';
const read=p=>JSON.parse(readFileSync(new URL('../src/content/'+p,import.meta.url),'utf8'));
test('every registered chapter has a distinct subject-qualified three-stage map',()=>{
 const curriculum=read('curriculum.json'),maps=read('chapter-memory-maps.json');
 const keys=curriculum.flatMap(s=>s.chapters.map(c=>s.title+'/'+c));
 assert.deepEqual(Object.keys(maps).sort(),keys.sort());
 for(const key of keys){assert.equal(maps[key].length,3);assert.ok(maps[key].every(s=>s.trim().length>0));}
});
test('KaTeX handles representative exam notation without trusted commands',()=>{
 for(const tex of [String.raw`\frac{a+b}{c}`,String.raw`\sqrt[3]{8}`,String.raw`\begin{aligned}2x&=6\\x&=3\end{aligned}`,String.raw`\binom{10}{3}`,String.raw`\begin{pmatrix}1&2\\3&4\end{pmatrix}`]){
 assert.match(katex.renderToString(tex,{throwOnError:true,trust:false}),/katex-mathml/);
 }
});
test('successive percentage worked example and diagram agree over slider range',()=>{
 for(let p=0;p<=50;p+=5){assert.ok(Math.abs((100+p)*(1-p/100)-(100-p*p/100))<1e-9)}
 const modules=read('quant/arithmetic-percentage.json');
 const c=modules.flatMap(m=>m.concepts).find(c=>c.id==='QA01-4-2');
 assert.equal(Number(c.answer),20-20+(20*-20)/100);
 assert.equal(Number(c.variant.answer),10+20+10*20/100);
 assert.equal(Number(c.advanced.answer),-25+40-25*40/100);
 assert.equal(Number(c.check.answer),25-20-25*20/100);
});
