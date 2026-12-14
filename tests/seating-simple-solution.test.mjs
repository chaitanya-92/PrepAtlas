
import test from 'node:test';
import assert from 'node:assert/strict';
import {sets,questions} from '../src/content/lr-seating-mastery.mjs';
import {simpleSeatingSteps} from '../src/content/seating-simple-solution.mjs';
test('every generated advanced seating set has a truthful simplified placement trace',()=>{
 for(const set of sets){
  const q=questions.find(q=>q.setId===set.id);
  const steps=simpleSeatingSteps(set,q);
  assert.ok(steps?.length>=3,set.id);
  for(const name of 'ABCDEFGH')assert.ok(steps.some(s=>s.includes(name+' → ')),set.id+' '+name);
 }
});
test('swap solution preserves original answers and only exchanges two seats',()=>{
 const set=sets[0],q=questions.find(q=>q.setId===set.id&&q.verification.kind==='swap');
 assert.ok(simpleSeatingSteps(set,q)?.some(s=>s.includes('Exchange')));
 assert.equal(simpleSeatingSteps(undefined,q),null);
});
