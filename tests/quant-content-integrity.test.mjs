import test from 'node:test';
import assert from 'node:assert/strict';
import {auditQuant} from '../scripts/audit-quant-content.mjs';
const report=auditQuant();
test('Registered Quant content is structurally valid',()=>{
 assert.equal(report.totals.parts,59);
 assert.deepEqual(report.issues,[],JSON.stringify(report.issues.slice(0,30),null,2));
});
test('Planned Quant inventory and ten-question minimum are maintained',()=>{
 assert.equal(report.chapters.length,7);
 assert.ok(report.totals.concepts>=692);
 assert.ok(report.totals.ordinaryQuestions>=6960);
 assert.equal(report.totals.targetGap,0);
 assert.equal(report.totals.coverageGap,0);
 for(const chapter of report.chapters){
  assert.ok(chapter.questions>=chapter.target,chapter.chapter);
  assert.deepEqual(chapter.coverageGaps,[],chapter.chapter);
 }
});
test('DI practice and holdout sets remain registered',()=>{
 assert.ok(report.totals.registeredSets>=175);
 assert.ok(report.totals.holdoutQuestions>=120);
});
