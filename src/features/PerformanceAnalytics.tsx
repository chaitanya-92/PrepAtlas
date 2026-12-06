import {useMemo,useState} from 'react';
import {Panel,Metric} from '../shared/ui';
import {MotionChoice,MotionChoiceGroup} from '../shared/selection-motion';
import {scopedQuestions} from '../shared/readiness';
import {curriculum} from '../content';
import {type State,type Attempt} from '../shared/store';
import {attemptSummary,chapterAttemptGroups} from '../content/bank-performance.mjs';
import {BarRows,Donut,MockTrend} from './ReadinessCharts';
const scope=new Map(scopedQuestions.map(q=>[q.id,q]));
export function PerformanceAnalytics({state,slow,onPractice,onTests}:{state:State;slow:(a:Attempt)=>boolean;onPractice:()=>void;onTests:()=>void}){
 const [subject,setSubject]=useState('All sections'),[query,setQuery]=useState(''),[only,setOnly]=useState(false);
 const selected=useMemo(()=>state.attempts.filter(a=>subject==='All sections'||scope.get(a.questionId)?.subject===subject),[state.attempts,subject]);
 const totals=useMemo(()=>attemptSummary(selected,slow),[selected,slow]),skips=totals.skipped,slowCorrect=totals.slowCorrect,wrong=totals.wrong;
 const chapters=useMemo(()=>{const groups=chapterAttemptGroups(selected,scope);return curriculum.filter(s=>subject==='All sections'||s.title===subject).flatMap(s=>s.chapters.map(ch=>({subject:s.title,chapter:ch,...attemptSummary(groups.get(s.title+'|'+ch)||[])})))},[selected,subject]);
 const visible=chapters.filter(r=>(!only||r.attempted+r.skipped>0)&&[r.subject,r.chapter].join(' ').toLowerCase().includes(query.toLowerCase().trim()));
 const mocks=state.cetHistory.filter(r=>r.mode==='Full mock'&&r.sections.reduce((n,s)=>n+s.total,0)===150).slice(-8).map(r=>({label:r.at.slice(5,10),score:r.sections.reduce((n,s)=>n+s.correct,0)}));
 return <div className="performance-workspace"><header className="workspace-heading"><div><h1>Performance analytics</h1><p>Actual submitted attempts. Repeated attempts count here; distinct coverage is in Exam roadmap.</p></div><button onClick={onPractice}>Open practice</button></header><MotionChoiceGroup className="workspace-filter" label="Analytics section">{['All sections',...curriculum.map(s=>s.title)].map(s=><MotionChoice key={s} active={subject===s} className="secondary" onClick={()=>setSubject(s)}>{s}</MotionChoice>)}</MotionChoiceGroup>
 <div className="dashboard-metrics"><Metric label="Answered" value={totals.attempted}/><Metric label="Accuracy" value={totals.accuracy===null?'—':totals.accuracy+'%'}/><Metric label="Average answer time" value={totals.average===null?'—':totals.average+'s'}/><Metric label="Skipped" value={skips}/></div>
 <div className="dashboard-chart-grid"><Panel><h2>Attempt outcomes</h2>{selected.length?<Donut label="attempts" items={[{label:'Correct within target',value:Math.max(0,totals.correct-slowCorrect),color:'#0D9488'},{label:'Correct but slow',value:slowCorrect,color:'#D97706'},{label:'Wrong',value:wrong,color:'#B91C1C'},{label:'Skipped',value:skips,color:'#64748B'}]}/>:<p className="workspace-empty">No submitted attempts in this selection.</p>}</Panel><Panel><h2>Full mock score trend</h2><MockTrend scores={mocks}/><button className="secondary" onClick={onTests}>Open CET tests</button></Panel></div>
 <Panel><div className="dashboard-section-head"><div><h2>Chapter performance</h2><small>{visible.length} chapters · accuracy excludes skipped questions</small></div></div><div className="workspace-table-tools"><input aria-label="Search chapters" placeholder="Search chapters…" value={query} onChange={e=>setQuery(e.target.value)}/><label className="inline"><input type="checkbox" checked={only} onChange={e=>setOnly(e.target.checked)}/> Assessed only</label></div><div className="rd-table-scroll"><table className="rd-table"><thead><tr><th>Chapter</th><th>Answered</th><th>Accuracy</th><th>Skipped</th><th>Avg. time</th></tr></thead><tbody>{visible.map(r=><tr key={r.subject+'|'+r.chapter}><td><strong>{r.chapter}</strong><small>{r.subject}</small></td><td>{r.attempted}</td><td>{r.accuracy===null?'Not assessed':r.accuracy+'%'}</td><td>{r.skipped}</td><td>{r.average===null?'—':r.average+'s'}</td></tr>)}</tbody></table></div>{!visible.length&&<p className="workspace-empty">No matching chapters.</p>}</Panel></div>
}
