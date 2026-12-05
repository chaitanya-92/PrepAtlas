import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>JSON.parse(readFileSync(new URL('../src/content/'+p,import.meta.url),'utf8'));
test('Reading Comprehension is registered as VARC and 13 concepts are complete',()=>{
 const curr=read('curriculum.json');assert.equal(curr[1].chapters[0],'Reading Comprehension');
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');
 assert.ok(index.includes('makePart("Reading Comprehension","Reading Comprehension",1,readingComprehension,"VARC")'));
 const entries=read('varc/reading-comprehension.json').flatMap(m=>m.concepts);
 assert.equal(entries.length,13);assert.equal(new Set(entries.map(c=>c.id)).size,13);
 for(const c of entries){assert.ok(c.explanation.length>100);for(const k of ['title','clue','method','shortcut','trap','example','answer','solution'])assert.ok(c[k]);for(const e of [c.variant,c.advanced])assert.ok(e.question&&e.answer&&e.solution&&e.question.includes(e.answer));assert.ok(c.example.includes(c.answer));assert.equal(c.check.options.length,5);assert.equal(new Set(c.check.options).size,5);assert.ok(c.check.options.includes(c.check.answer));assert.ok(c.check.feedback);assert.equal(new Set([c.example,c.variant.question,c.advanced.question,c.check.question]).size,4)}
});
test('Three original RC passages have 12 five-option questions with valid concept links and answers',()=>{
 const entries=read('varc/reading-comprehension.json').flatMap(m=>m.concepts),bank=read('varc/reading-practice.json');
 assert.equal(bank.length,12);assert.equal(new Set(bank.map(q=>q.id)).size,12);assert.equal(new Set(bank.map(q=>q.passage)).size,3);
 for(const p of new Set(bank.map(q=>q.passage)))assert.equal(bank.filter(q=>q.passage===p).length,4);
 for(const q of bank){assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.ok(entries.some(c=>c.id===q.concept));assert.ok(q.solution.length>60&&q.expected>0);}
});

test('Vocabulary: all 17 concepts, six independent exercises each, and 34 timed questions',()=>{
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');
 assert.ok(index.includes('makePart("Vocabulary","Vocabulary",1,vocabulary,"VARC")'));
 assert.equal(read('curriculum.json')[1].chapters[1],'Vocabulary');
 const modules=read('varc/vocabulary.json'), entries=modules.flatMap(m=>m.concepts),bank=read('varc/vocabulary-practice.json');
 assert.deepEqual(modules.map(m=>m.concepts.length),[4,3,4,3,3]);
 assert.equal(entries.length,17);assert.equal(new Set(entries.map(c=>c.id)).size,17);
 assert.equal(bank.length,34);assert.equal(new Set(bank.map(q=>q.id)).size,34);
 const rc=read('varc/reading-comprehension.json').flatMap(m=>m.concepts);
 assert.equal(new Set([...entries,...rc].map(c=>c.id)).size,30);
 for(const c of entries){
  for(const k of ['title','clue','explanation','method','shortcut','trap','example','answer','solution'])assert.ok(c[k],c.id+' '+k);
  assert.ok(c.explanation.length>100);assert.ok(c.seconds>0);
  for(const x of [{question:c.example,answer:c.answer,solution:c.solution},c.variant,c.advanced]){
   assert.ok(x.solution.length>50);const options=x.question.split('\n').slice(1).map(s=>s.slice(3));assert.equal(options.length,5);assert.equal(new Set(options).size,5);assert.ok(options.includes(x.answer));
  }
  assert.equal(c.check.options.length,5);assert.equal(new Set(c.check.options).size,5);assert.ok(c.check.options.includes(c.check.answer));assert.ok(c.check.feedback.length>50);
  const qs=bank.filter(q=>q.concept===c.id);assert.equal(qs.length,2);
  assert.deepEqual(qs.map(q=>q.difficulty),['Medium','Hard']);
  const stems=[c.example.split('\n')[0],c.variant.question.split('\n')[0],c.advanced.question.split('\n')[0],c.check.question,...qs.map(q=>q.prompt)];
  assert.equal(new Set(stems).size,6);
  for(const q of qs){assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.ok(q.solution.length>50&&q.expected>0)}
 }
});
