import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {evaluateCalibration,benchmarkTiers} from '../src/content/di-calibration.mjs';
const load=name=>JSON.parse(readFileSync(new URL('../src/content/quant/'+name+'.json',import.meta.url),'utf8'));
const qs=[{id:'a'},{id:'b'},{id:'c'}];
const synthetic=(id,correct,median)=>({questionId:id,independentSampleSize:20,correctFirstAttempts:correct,medianSeconds:median,reviewer:'Synthetic fixture only',evidenceReference:'Unit test fixture, not learner data',reviewDate:'2026-12-06',ambiguityChecked:true});
test('classifies exact threshold boundaries and rejects duplicates',()=>{
 const r=evaluateCalibration(qs,[synthetic('a',18,45),synthetic('b',14,75),synthetic('c',13,75),synthetic('a',20,1)]);
 assert.deepEqual(r.accepted.map(x=>x.level),['Easy','Medium','Hard']);
 assert.deepEqual(r.rejected,['a']);assert.equal(r.unreviewed,0);
});
test('insufficient, implausible, malformed and unreviewed evidence is rejected',()=>{
 const valid=synthetic('a',18,45);
 for(const bad of [{independentSampleSize:19},{correctFirstAttempts:21},{correctFirstAttempts:-1},{medianSeconds:0},{medianSeconds:Infinity},{ambiguityChecked:false},{reviewer:' '},{evidenceReference:''},{reviewDate:'2026-02-30'},{questionId:'not-in-bank'}]){
  const r=evaluateCalibration(qs,[{...valid,...bad}]);assert.equal(r.accepted.length,0);assert.equal(r.rejected.length,1);assert.equal(r.unreviewed,3);
 }
 assert.throws(()=>evaluateCalibration(qs,{},20));assert.throws(()=>evaluateCalibration(qs,[],19));
 assert.equal(evaluateCalibration(qs,[]).unreviewed,3);
});
test('holdout tier metrics exclude incomplete scores and include misses',()=>{
 const sets=load('di-holdout-sets');const standard=sets.filter(s=>s.benchmarkTier==='standard'),complex=sets.filter(s=>s.benchmarkTier==='complex');
 assert.equal(standard.length,23);assert.equal(complex.length,7);
 const rows=sets.map(s=>({id:s.id,complete:false,correct:0,onTime:false}));
 Object.assign(rows.find(r=>r.id===standard[0].id),{complete:true,correct:3,onTime:true});
 Object.assign(rows.find(r=>r.id===complex[0].id),{complete:true,correct:4,onTime:false});
 const [a,b]=benchmarkTiers(sets,{rows},[]);
 assert.deepEqual([a.total,a.completed,a.accuracy,a.onTime,a.perfect,a.wrongOrSkipped],[23,1,75,1,0,1]);
 assert.deepEqual([b.total,b.completed,b.accuracy,b.onTime,b.perfect,b.wrongOrSkipped],[7,1,100,0,1,0]);
});
test('repository calibration evidence remains empty until collected externally',()=>{
 const r=load('di-calibration');assert.equal(r.status,'awaiting-independent-evidence');assert.equal(r.records.length,0);
});
