import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>JSON.parse(readFileSync(new URL('../src/content/'+p,import.meta.url),'utf8'));
const concepts=read('number-series.json').flatMap(m=>m.concepts), qs=read('practice.json');
test('62 distinct concept entries',()=>{assert.equal(concepts.length,62);assert.equal(new Set(concepts.map(c=>c.id)).size,62)});
test('30 distinct practice questions, correct distribution and valid options',()=>{assert.equal(qs.length,30);assert.equal(new Set(qs.map(q=>q.id)).size,30);assert.deepEqual(['Easy','Medium','Hard'].map(d=>qs.filter(q=>q.difficulty===d).length),[12,12,6]);for(const q of qs){assert.equal(new Set(q.options).size,4);assert.ok(q.options.includes(q.answer));assert.ok(concepts.some(c=>c.id===q.concept));assert.ok(q.solution.length)}});

test('Every Number Series concept has expanded teaching content, an extra example and a recall check',()=>{const details=read('number-series-lessons.json');assert.equal(Object.keys(details).length,62);for(const c of concepts){const d=details[c.id];assert.ok(d.explanation.length>50);assert.ok(d.shortcut.length>25);for(const k of ['question','answer','solution'])assert.ok(d.variant[k]);for(const k of ['question','answer','feedback'])assert.ok(d.check[k]);assert.notEqual(d.variant.question,d.check.question)}});

test('Alphabet Series contains 30 distinct concepts with original examples and checks',()=>{const a=read('alphabet-series.json').flatMap(m=>m.concepts);assert.equal(a.length,30);assert.equal(new Set([...concepts,...a].map(c=>c.id)).size,92);for(const c of a){for(const k of ['title','explanation','method','clue','example','answer','solution','shortcut','trap'])assert.ok(c[k]);for(const k of ['question','answer','solution'])assert.ok(c.variant[k]);for(const k of ['question','answer','feedback'])assert.ok(c.check[k]);assert.notEqual(c.variant.question,c.check.question)}});
