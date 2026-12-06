import {puzzleFinalLessons,discoveryLessons,questions as finalLRQuestions} from '../src/content/lr-final-mastery.mjs';
import {alphabetMastery,numberMastery,missingMastery,clockMastery,operationMastery,sequenceMastery,questions as remainingQuestions} from '../src/content/lr-remaining-mastery.mjs';
import {seriesLessons,codingLessons,analogyLessons,classificationLessons,questions as patternQuestions} from '../src/content/lr-pattern-mastery.mjs';
import {familyLessons,directionLessons,rankingLessons,binaryLessons,questions as spatialLogicQuestions} from '../src/content/lr-spatial-logic-mastery.mjs';
import {selectionLessons,tournamentLessons,networkLessons,questions as combinatorialQuestions} from '../src/content/lr-combinatorial-mastery.mjs';
import {dsLessons,vennLessons,questions as setLogicQuestions} from '../src/content/lr-setlogic-mastery.mjs';
import {conclusionLessons,assumptionLessons,argumentLessons,actionLessons,causalLessons,criticalLessons,questions as criticalQuestions} from '../src/content/lr-critical-mastery.mjs';
import {syllogismLessons,inequalityLessons,questions as logicQuestions} from '../src/content/lr-logic-mastery.mjs';
import {lessons as machineLessons,questions as machineQuestions} from '../src/content/lr-machine-mastery.mjs';
import {lessons as seatingLessons,questions as seatingQuestions} from '../src/content/lr-seating-mastery.mjs';
import {lessons as puzzleLessons,questions as puzzleQuestions} from '../src/content/lr-puzzle-mastery.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {primaryLRConcept} from '../src/content/lr-tags.mjs';
import {generateSeries} from '../scripts/generate-fresh-series-1.mjs';
import {generateFoundation} from '../scripts/generate-fresh-foundation.mjs';
import {generateAnalogy} from '../scripts/generate-fresh-analogy.mjs';
import {generateClassification} from '../scripts/generate-fresh-classification.mjs';
import {generateCoding} from '../scripts/generate-fresh-coding.mjs';
import {makeDrills,conceptCoverage,firstAttemptCalibration,makeReviewItem,importReviewPacket} from '../src/content/quality.mjs';
const read=p=>JSON.parse(readFileSync(new URL('../src/content/'+p,import.meta.url),'utf8'));
const curriculum=read('curriculum.json')[0].chapters;
const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');
const imported=new Map([...index.matchAll(/import (\w+) from '\.\/([^']+\.json)';/g)].map(m=>[m[1],m[2]]));
const details=read('number-series-lessons.json');
const lr=[];const generated={seatingLessons,puzzleLessons,machineLessons,syllogismLessons,inequalityLessons,conclusionLessons,assumptionLessons,argumentLessons,actionLessons,causalLessons,criticalLessons,dsLessons,vennLessons,selectionLessons,tournamentLessons,networkLessons,familyLessons,directionLessons,rankingLessons,binaryLessons,seriesLessons,codingLessons,analogyLessons,classificationLessons,alphabetMastery,numberMastery,missingMastery,clockMastery,operationMastery,sequenceMastery,puzzleFinalLessons,discoveryLessons};
for(const m of index.matchAll(/makePart\((['"])(.*?)\1,\s*(['"])(.*?)\3,\s*\d+,\s*(\w+)(?:,\s*(['"])(.*?)\6)?\)/g)){
 const [, ,chapter,,part,ident,,subject]=m;if(subject&&subject!=='Logical Reasoning')continue;if(!curriculum.includes(chapter))continue;
 const mods=ident==='numberModules'?read('number-series.json').map(m=>({...m,concepts:m.concepts.map(c=>({...c,...details[c.id]}))})):generated[ident]??read(imported.get(ident));
 lr.push(...mods.flatMap(m=>m.concepts.map(c=>({...c,chapter,part}))));
}
const verbal=read('lr-verbal-practice.json'),freshFiles=["series-1","foundation","analogy","classification","coding","relations","final"],fresh=freshFiles.flatMap(n=>read('lr-fresh-'+n+'.json')),bank=[...read('practice.json'),...read('lr-practice.json'),...read('lr-advanced-practice.json'),...verbal,...fresh].map(q=>({...q,concept:primaryLRConcept(q)}));
test('Every registered LR concept has at least three exact-source retrieval drills',()=>{
 assert.ok(lr.length>=586,'LR inventory must not shrink below foundational target');
 for(const [ident,modules] of Object.entries(generated)){for(const c of modules.flatMap(m=>m.concepts))assert.equal(lr.filter(x=>x.id===c.id).length,1,ident+' '+c.id+' must be registered exactly once');}
 assert.equal(new Set(lr.map(c=>c.id)).size,lr.length);
 const drills=makeDrills(lr),coverage=conceptCoverage(lr,drills,[...bank,...seatingQuestions,...puzzleQuestions,...machineQuestions,...logicQuestions,...criticalQuestions,...setLogicQuestions,...combinatorialQuestions,...spatialLogicQuestions,...patternQuestions,...remainingQuestions,...finalLRQuestions]);
 assert.equal(new Set(drills.map(d=>d.id)).size,drills.length);
 assert.ok(coverage.every(c=>c.drills>=3),JSON.stringify(coverage.filter(c=>c.drills<3)));
 assert.equal(coverage.reduce((s,c)=>s+c.drills,0),drills.length);
 for(const d of drills){const c=lr.find(c=>c.id===d.conceptId);assert.ok(c);const source=d.kind==='foundation'?{question:c.example,answer:c.answer,solution:c.solution}:d.kind==='recall'?{question:c.check.question,answer:c.check.answer,solution:c.check.feedback}:c[d.kind];assert.equal(d.prompt,source.question);assert.equal(d.answer,source.answer);assert.equal(d.solution,source.solution);if(c.diagrams&&d.kind!=='advanced')assert.deepEqual(d.diagram,c.diagrams[d.kind==='foundation'?'example':d.kind==='recall'?'check':'variant']);}
 console.log('LR coverage:',coverage.length,'concepts;',drills.length,'reused drills;',coverage.filter(c=>c.linkedMCQs>0).length,'explicit MCQ-linked concepts;',bank.length,'timed LR questions');
});
test('72 new verbal questions link exactly two original five-option items to each of 36 concepts',()=>{
 const subtopics=lr.filter(c=>/^LR(16|17|18|19|20|21)-1-/.test(c.id));
 assert.equal(subtopics.length,36);assert.equal(verbal.length,72);assert.equal(bank.length,1649);
 assert.equal(new Set(bank.map(q=>q.id)).size,bank.length);
 for(const c of subtopics){const q=verbal.filter(q=>q.concept===c.id);assert.equal(q.length,2,c.id);for(const item of q){assert.equal(item.chapter,c.chapter);assert.equal(item.options.length,5);assert.equal(new Set(item.options).size,5);assert.ok(item.options.includes(item.answer));assert.ok(item.prompt.length>10&&item.solution.length>10);assert.equal(item.reviewStatus,'pending-human-review');}}
 assert.equal(new Set(verbal.map(q=>q.prompt)).size,72);
});
test('Personal calibration excludes repeat and revision attempts, separates skips and requires positive timings',()=>{
 const qs=Array.from({length:13},(_,i)=>({id:'q'+i,difficulty:'Medium',expected:30}));
 const at='2026-01-01T00:00:00Z',later='2026-01-02T00:00:00Z';
 const attempts=qs.slice(0,12).map((q,i)=>({questionId:q.id,answer:i===11?null:'A',correct:i!==10&&i!==11,seconds:i===10?0:20,at}));
 attempts.push({questionId:'q0',answer:'B',correct:false,seconds:100,at:later},{questionId:'q12',answer:'A',correct:true,seconds:10,at,revision:true});
 const r=firstAttemptCalibration(qs,attempts)[1];assert.equal(r.answered,11);assert.equal(r.skipped,1);assert.equal(r.timed,10);assert.equal(r.accuracy,91);assert.equal(r.medianSeconds,20);assert.equal(r.band,'Currently comfortable');
 assert.equal(firstAttemptCalibration(qs,attempts.slice(0,5))[1].band,'Insufficient personal evidence');
});
test('Educator records require exact source, provenance and explicit decision; changed content is rejected',()=>{
 const original=makeReviewItem('question:q','question','Series',{prompt:'2+2?',key:'4'}),changed=makeReviewItem('question:q','question','Series',{prompt:'2+3?',key:'5'});
 const review={reviewer:'Example reviewer (test only)',qualification:'Test credential',reviewedAt:'2026-01-01',decision:'approve',note:'Test record; not actual approval.'};
 const packet={schema:'prepatlas.educator-review.v1',items:[{...original,review}]};
 assert.equal(importReviewPacket(packet,[original]).accepted[original.id].decision,'approve');
 assert.deepEqual(importReviewPacket(packet,[changed]).rejected,[original.id]);
 assert.deepEqual(importReviewPacket({...packet,items:[{...original,content:changed.content,review}]},[original]).rejected,[original.id]);
 assert.deepEqual(importReviewPacket({...packet,items:[{...original,review:{...review,reviewer:''}}]},[original]).rejected,[original.id]);
 assert.equal(Object.keys(importReviewPacket({...packet,items:[{...original,review:{decision:'pending'}}]},[original]).accepted).length,0);
});


test('Every LR concept has fresh timed MCQ coverage and correct primary chapter links',()=>{
 assert.equal(fresh.length,757);assert.equal(new Set(fresh.map(q=>q.concept)).size,550);assert.equal(new Set([...fresh,...verbal].map(q=>q.concept)).size,586);
 const byId=new Map(lr.map(c=>[c.id,c]));const signatures=new Set();
 for(const q of fresh){assert.equal(q.options.length,5,q.id);assert.equal(new Set(q.options).size,5,q.id);assert.ok(q.options.includes(q.answer),q.id);assert.ok(q.prompt.trim()&&q.solution.trim()&&q.expected>0,q.id);assert.equal(q.source,'fresh-concept');assert.equal(q.reviewStatus,'pending-human-review');const signature=q.chapter+'|'+q.prompt+'|'+q.options.slice().sort().join(';');assert.ok(!signatures.has(signature),q.id);signatures.add(signature);}
 for(const q of [...bank,...seatingQuestions,...puzzleQuestions,...machineQuestions,...logicQuestions,...criticalQuestions,...setLogicQuestions,...combinatorialQuestions,...spatialLogicQuestions,...patternQuestions,...remainingQuestions,...finalLRQuestions]){assert.ok(q.concept,q.id+' missing primary concept: '+q.type+' '+q.solution);const c=byId.get(q.concept);assert.ok(c,q.id+' invalid concept '+q.concept);if(q.chapter)assert.equal(q.chapter,c.chapter,q.id);}
 const coverage=conceptCoverage(lr,makeDrills(lr),[...bank,...seatingQuestions,...puzzleQuestions,...machineQuestions,...logicQuestions,...criticalQuestions,...setLogicQuestions,...combinatorialQuestions,...spatialLogicQuestions,...patternQuestions,...remainingQuestions,...finalLRQuestions]);assert.ok(coverage.every(c=>c.linkedMCQs>0));console.log('Timed LR inventory:',bank.length,'questions;',coverage.length,'of',lr.length,'concepts linked;',fresh.length,'new fresh items');
});
test('Generated fresh question datasets reproduce exactly',()=>{const generators=[generateSeries,generateFoundation,generateAnalogy,generateClassification,generateCoding];generators.forEach((fn,i)=>assert.deepEqual(fn(),read('lr-fresh-'+freshFiles[i]+'.json')));});
