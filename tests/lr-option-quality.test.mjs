import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {listedCandidates,candidateIssue,authoredLessonChoices,classificationQuickSteps,conciseAuthoredSteps} from '../src/content/lr-option-quality.mjs';
const cases=[
 ['56 / 66 / 75 / 84 / 93','56','CL-D-7'],
 ['25 / 17 / 27 / 33 / 35','17','CL-D-3'],
 ['56 / 63 / 77 / 91 / 36','36','CL-D-6']
];
test('the three reported screenshot defects are repaired using the actual five candidates',()=>{
 for(const [list,answer,concept] of cases){
  const prompt='Choose the odd one out. '+list;
  const invalid={chapter:'Classification',concept,prompt,answer,options:[-2,-1,0,1,2].map(x=>String(Number(answer)+x))};
  assert.ok(candidateIssue(invalid));
  const repaired={...invalid,...authoredLessonChoices(prompt,answer)};
  assert.deepEqual(repaired.options,list.split(' / '));
  assert.equal(candidateIssue(repaired),'');
  assert.equal(classificationQuickSteps(repaired)?.length,3);
 }
});
test('all seven authored classification lesson banks use their listed candidates, including word pairs',()=>{
 for(const letter of 'abcdefg'){
  const modules=JSON.parse(readFileSync(new URL('../src/content/classification/cl-'+letter+'.json',import.meta.url)));
  for(const c of modules.flatMap(m=>m.concepts)){
   for(const [prompt,answer,given] of [[c.example,c.answer],[c.variant.question,c.variant.answer],[c.advanced.question,c.advanced.answer],[c.check.question,c.check.answer,c.check.options]]){
    const q=authoredLessonChoices(prompt,answer,given);
    assert.ok(q,c.id+' '+prompt);
    assert.equal(q.options.length,5);
    assert.equal(candidateIssue({...q,answer}),'');
   }
  }
 }
});
test('never invent distractors for numeric worked examples; reject conflicting keys',()=>{
 assert.equal(authoredLessonChoices('Find the total number of people.','42'),null);
 assert.equal(authoredLessonChoices('Choose the odd one out. 11 / 13 / 15 / 17 / 19','14'),null);
 assert.equal(listedCandidates('Find the next term. 1 / 2 / 3 / 4 / 5'),null);
});
test('solution cleanup retains all meaningful reasoning and does not fabricate new steps',()=>{
 assert.deepEqual(conciseAuthoredSteps(['1. Compare all five entries.','2. Four values are multiples of 7.','3. 36 leaves remainder 1.']),['Four values are multiples of 7.','36 leaves remainder 1.']);
});
