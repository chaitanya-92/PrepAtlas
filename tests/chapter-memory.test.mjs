import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {memoryCards,memoryQueue,assessMemory} from '../src/content/chapter-memory.mjs';
const load=n=>JSON.parse(readFileSync(new URL('../src/content/'+n,import.meta.url),'utf8')),chapters=load('chapter-memory.json'),curriculum=load('curriculum.json'),cards=memoryCards(chapters);
test('Every curriculum chapter has one map, application and trap card with distinct stable IDs',()=>{assert.equal(chapters.length,58);assert.equal(cards.length,116);assert.equal(new Set(cards.map(c=>c.id)).size,116);assert.deepEqual(chapters.map(c=>c.subject+'|'+c.chapter),curriculum.flatMap(s=>s.chapters.map(ch=>s.title+'|'+ch)));for(const c of chapters){assert.equal(c.steps.length,3);for(const k of ['cue','prompt','answer','trapPrompt','trapAnswer'])assert.ok(typeof c[k]==='string'&&c[k].trim().length>0,c.id+' '+k);assert.notEqual(c.prompt,c.trapPrompt)}});
test('Memory queue prioritises due cards and cannot advance early or twice on the same day',()=>{const id=cards[0].id;let p=assessMemory({},id,true,'2026-12-06');assert.equal(p[id].due,'2026-12-07');assert.equal(assessMemory(p,id,true,'2026-12-06'),p);assert.equal(memoryQueue(cards,p,'2026-12-06','due').length,0);assert.equal(memoryQueue(cards,p,'2026-12-06','new').length,115);p=assessMemory(p,id,true,'2026-12-07');assert.equal(p[id].due,'2026-12-09');assert.equal(assessMemory(p,id,true,'2026-12-08'),p);p=assessMemory(p,id,false,'2026-12-09');assert.equal(p[id].stage,0);assert.equal(p[id].due,'2026-12-10');assert.equal(memoryQueue(cards,p,'2026-12-10','due')[0].id,id);});
test('On-time review completes the cycle without changing any unrelated recall records',()=>{const id=cards[1].id,other={stage:0,due:'2026-12-10',last:'2026-12-09',correct:true};let p={'speed:table-1-1':other};for(const date of ['2026-12-06','2026-12-07','2026-12-09','2026-12-13','2026-12-21','2027-01-05'])p=assessMemory(p,id,true,date);assert.equal(p[id].due,null);assert.equal(p['speed:table-1-1'],other);assert.equal(assessMemory(p,id,false,'2027-01-06'),p);});

test('Each chapter opens with a worked question and a separate follow-up to try',()=>{
  const openers=load('chapter-openers.json');
  const names=curriculum.flatMap(subject=>subject.chapters);
  assert.deepEqual(Object.keys(openers).sort(),names.sort());
  for(const name of names){
    const entry=openers[name];
    for(const key of ['question','solution','followUp','reasoning']){
      assert.ok(typeof entry[key]==='string' && entry[key].trim(),name+' is missing '+key);
    }
    assert.notEqual(entry.followUp,entry.question,name);
    assert.notEqual(entry.reasoning,entry.solution,name);
  }
});
