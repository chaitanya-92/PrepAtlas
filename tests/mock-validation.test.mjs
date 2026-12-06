import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {validateFullMocks} from '../src/content/mock-validation.mjs';
const quotas=JSON.parse(readFileSync(new URL('../src/content/cet-pattern.json',import.meta.url),'utf8')).sections;
function fixture(quotas){
 const bank=[],attempts=[],history=[];
 for(let m=0;m<5;m++){
 const id="mock-"+m,at=new Date(Date.UTC(2026,0,m+1)).toISOString(),sections=[];
 for(const s of quotas){
  sections.push({subject:s.subject,total:s.questions,correct:s.questions,attempted:s.questions,wrong:0,skipped:0});
  for(let n=0;n<s.questions;n++){const qid=id+"-"+s.subject+"-"+n;bank.push({id:qid,subject:s.subject,options:[1,2,3,4,5],answer:1,source:"original-training"});attempts.push({id:"a-"+qid,questionId:qid,sessionId:id,answer:1,correct:true,seconds:40,at});}
 }
 history.push({id,at,mode:"Full mock",seconds:6000,reused:0,sections});
 }
 return {bank,attempts,history};
}
function runScenarios(validate,quotas,fixture){
 const scenarios=[
 ["five clean mocks",x=>{},true],
 ["missing question",x=>x.attempts.pop(),false],
 ["duplicate question",x=>{x.attempts.at(-1).questionId=x.attempts.at(-2).questionId},false],
 ["duplicate attempt id",x=>{x.attempts.at(-1).id=x.attempts.at(-2).id},false],
 ["prior exposure",x=>x.attempts.push({...x.attempts.at(-1),id:"prior",sessionId:"practice",at:"2025-12-31T00:00:00Z"}),false],
 ["reused summary",x=>{x.history.at(-1).reused=1},false],
 ["invalid elapsed",x=>{x.history.at(-1).seconds=7201},false],
 ["invalid duration",x=>{x.attempts.at(-1).seconds=-1},false],
 ["unreconciled time",x=>{x.history.at(-1).seconds=10},false],
 ["wrong score flag",x=>{x.attempts.at(-1).answer=2},false],
 ["unlisted answer",x=>{x.attempts.at(-1).answer=99;x.attempts.at(-1).correct=false},false],
 ["wrong section totals",x=>{x.history.at(-1).sections[0].total--},false],
 ["unknown question",x=>{x.attempts.at(-1).questionId="unknown"},false],
 ["incomplete stimulus",x=>{x.bank.at(-1).setId="shared";x.bank.push({...x.bank.at(-1),id:"extra-shared"})},false],
 ["holdout leakage",x=>{x.bank.at(-1).source="original-holdout"},false],
 ["revision record",x=>{x.attempts.at(-1).revision=true},false],
 ["missing history",x=>x.history.pop(),false],
 ["duplicate history",x=>x.history.push({...x.history.at(-1)}),false],
 ["summary only",x=>{x.attempts=[]},false],
 ["chronological sorting",x=>x.history.reverse(),true],
 ["later practice not prior exposure",x=>x.attempts.push({...x.attempts.at(-1),id:"later",sessionId:"practice",at:"2027-01-01T00:00:00Z"}),true],
 ["honest wrong answer",x=>{let a=x.attempts.at(-1);a.answer=2;a.correct=false;let s=x.history.at(-1).sections.at(-1);s.correct--;s.wrong++},false]
 ];
 for(const [label,mutate,gate] of scenarios){const x=fixture(quotas);mutate(x);const r=validate(x.history,x.attempts,x.bank,quotas);if(r.fullGate!==gate)throw Error(label+" unexpected gate "+JSON.stringify(r));if(label==="honest wrong answer"&&(r.validMocks!==5||r.perfectMocks!==4))throw Error(label+" inaccurate valid score");}
 return scenarios.length;
}
test('Full mock gate reconciles actual attempt evidence: 22 synthetic scenarios',()=>assert.equal(runScenarios(validateFullMocks,quotas,fixture),22));
