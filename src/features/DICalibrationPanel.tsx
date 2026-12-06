import {useMemo,useState} from 'react';
import {questions,diHoldoutQuestions,diHoldoutSets} from '../content';
import {evaluateCalibration,benchmarkTiers} from '../content/di-calibration.mjs';
import type {DIResult} from '../content/di-benchmark.mjs';
import type {CETResult} from '../shared/store';
import {Panel} from '../shared/ui';
import calibration from '../content/quant/di-calibration.json';

const bank=[...questions.filter(q=>q.chapter==='Data Interpretation'),...diHoldoutQuestions];
const minimum=calibration.minimumIndependentLearners;
export function DICalibrationPanel({summary,history}:{summary:DIResult;history:CETResult[]}){
 const [records,setRecords]=useState<unknown>(calibration.records);
 const [message,setMessage]=useState('');
 const result=useMemo(()=>evaluateCalibration(bank,records,minimum),[records]);
 const tiers=benchmarkTiers(diHoldoutSets,summary,history);
 const counts=['Easy','Medium','Hard'].map(level=>result.accepted.filter(x=>x.level===level).length);
 function exportTemplate(){
  const packet={schema:'prepatlas.di-calibration.v1',instructions:'Use only independently collected first attempts; count skips as incorrect. Aggregate results only; no participant identities. Check ambiguity before assigning a level. Reviewer identity and evidence are self-reported.',questionIds:bank.map(q=>q.id),records:[],recordFields:calibration.requiredRecordFields};
  const url=URL.createObjectURL(new Blob([JSON.stringify(packet,null,2)],{type:'application/json'}));
  const link=document.createElement('a');link.href=url;link.download='prepatlas-di-calibration-template.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
 }
 async function preview(file?:File){
  if(!file)return;
  try{const packet=JSON.parse(await file.text());if(packet.schema!=='prepatlas.di-calibration.v1'||!Array.isArray(packet.records))throw Error('Invalid calibration packet.');
   const report=evaluateCalibration(bank,packet.records,minimum);setRecords(packet.records);setMessage(report.accepted.length+' valid aggregate records; '+report.rejected.length+' rejected. Preview only; no repository or profile changes.');
  }catch(error){setMessage(error instanceof Error?error.message:'Could not read packet');}
 }
 return <Panel><h2>DI difficulty evidence &amp; speed benchmarks</h2>
  <p>Personal results from original holdout sets, separated by provisional tier. Skips count as missed marks. These are internal training targets, not validated examination norms.</p>
  <div className="quality-table"><table><thead><tr><th>Tier</th><th>Complete</th><th>Accuracy</th><th>On time</th><th>Perfect</th><th>Missed</th></tr></thead><tbody>{tiers.map(t=><tr key={t.tier}><td>{t.tier}</td><td>{t.completed}/{t.total}</td><td>{t.accuracy===null?'—':t.accuracy.toFixed(1)+'%'}</td><td>{t.onTime}/{t.completed}</td><td>{t.perfect}</td><td>{t.wrongOrSkipped}</td></tr>)}</tbody></table></div>
  <h3>Question selection strategy</h3><p>Start with direct totals, differences and readable charts. Defer lengthy reconstruction or multi-step caselets if the route is unclear after 20–30 seconds. Budget 180 seconds for standard sets and 240 for complex sets; revisit marked questions after the first pass. These are suggested training budgets.</p>
  <h3>External aggregate evidence</h3><p>{result.accepted.length}/{result.total} items with structurally valid evidence records · {result.unreviewed} awaiting evidence. Easy {counts[0]} · Medium {counts[1]} · Hard {counts[2]}.</p>
  <p>Minimum {minimum} independent first attempts per item; easy: at least 90% correct and median at most 45s; medium: at least 70% and median at most 75s; otherwise hard, after ambiguity review.</p>
  <div className="row"><button className="secondary" onClick={exportTemplate}>Export calibration template</button><label className="review-file">Preview completed packet<input type="file" accept="application/json,.json" onChange={e=>{void preview(e.target.files?.[0]);e.target.value=''}}/></label></div>
  {message&&<p role="status">{message}</p>}
  {result.rejected.length>0&&<details><summary>Rejected evidence records ({result.rejected.length})</summary><p>{result.rejected.join(', ')}</p></details>}
  <small>Evidence is self-reported; this tool validates format and thresholds, not reviewer identity, learner independence or authenticity. No simulated learner records are included. Previewed evidence does not change question labels.</small>
 </Panel>;
}
