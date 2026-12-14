import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {exactPYQ,linkedPYQ,isPYQ,masteryLabel,masteryBand,eligibleMastery,authoredSteps} from '../src/content/chapter-mastery.mjs';
const items=JSON.parse(readFileSync(new URL('../src/content/lr/source-linked-pyq.json',import.meta.url)));
test('source-linked paper questions are scored as P without claiming exact transcription',()=>{
 assert.ok(items.length>=30);assert.equal(new Set(items.map(q=>q.id)).size,items.length);assert.equal(new Set(items.map(q=>[q.pyq.year,q.pyq.shift,q.pyq.questionNumber].join('|'))).size,items.length);
 for(const q of items.filter(q=>q.reviewStatus==='reference-agrees')){assert.equal(exactPYQ(q),false);assert.equal(linkedPYQ(q),true);assert.equal(isPYQ(q),true);assert.equal(masteryBand(q),'C');assert.match(masteryLabel(q),/^P · Source-linked PYQ/);assert.ok(eligibleMastery(q));assert.ok(authoredSteps(q.solution).length>=3);}
});

test('quarantined references do not receive P labels',()=>{for(const q of items.filter(q=>q.reviewStatus!=='reference-agrees')){assert.equal(linkedPYQ(q),false);assert.equal(eligibleMastery(q),false);}});
