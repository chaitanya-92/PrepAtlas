import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {exactPYQ,linkedPYQ,isPYQ,masteryLabel,masteryBand,eligibleMastery,authoredSteps} from '../src/content/chapter-mastery.mjs';
const items=JSON.parse(readFileSync(new URL('../src/content/lr/source-linked-pyq.json',import.meta.url)));
test('source-linked paper questions are scored as P without claiming exact transcription',()=>{
 assert.equal(items.length,6);assert.equal(new Set(items.map(q=>q.pyq.url)).size,6);
 for(const q of items){assert.equal(exactPYQ(q),false);assert.equal(linkedPYQ(q),true);assert.equal(isPYQ(q),true);assert.equal(masteryBand(q),'C');assert.match(masteryLabel(q),/^P · Source-linked PYQ/);assert.ok(eligibleMastery(q));assert.ok(authoredSteps(q.solution).length>=3);}
});
