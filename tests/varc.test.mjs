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
