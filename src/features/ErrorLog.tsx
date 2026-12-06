import {PassageReader,QuestionPrompt,SolutionSteps,AnswerComparison} from '../shared/StudyContent';
import {useMemo,useState} from 'react';
import {Archive,CheckCircle2,Clock3,ListChecks,Search,AlertCircle,MinusCircle} from 'lucide-react';
import {MotionChoiceGroup,MotionChoice} from '../shared/selection-motion';
import {Panel} from '../shared/ui';
import {SessionHistory} from './SessionHistory';
import {sessions} from '../content/profile-sessions.mjs';
import {questionById} from '../content';
import type {State,Attempt} from '../shared/store';
import './session-history.css';

type View='mistakes'|'submitted'|'archived';
const kind=(a:Attempt)=>a.correct?'Slow':a.answer===null?'Skipped':'Wrong';
export function ErrorLog({state,onChange,slow,onPractice}:{state:State;onChange:(fn:(s:State)=>State)=>void;slow:(a:Attempt)=>boolean;onPractice:()=>void}){
 const [view,setView]=useState<View>('mistakes'),[filter,setFilter]=useState('All'),[query,setQuery]=useState(''),[page,setPage]=useState(0);
 const errors=useMemo(()=>state.attempts.filter(a=>!a.correct||slow(a)).slice().reverse(),[state.attempts,slow]);
 const groups=useMemo(()=>sessions(state.attempts,state.cetHistory),[state.attempts,state.cetHistory]);
 const archived=state.archivedSessions||[];
 const counts={Wrong:errors.filter(a=>kind(a)==='Wrong').length,Skipped:errors.filter(a=>kind(a)==='Skipped').length,Slow:errors.filter(a=>kind(a)==='Slow').length};
 const filtered=errors.filter(a=>{const q=questionById.get(a.questionId);return (filter==='All'||kind(a)===filter)&&[q?.prompt,q?.chapter,q?.type,a.questionId].join(' ').toLowerCase().includes(query.trim().toLowerCase())});
 const pages=Math.max(1,Math.ceil(filtered.length/15)),current=Math.min(page,pages-1);
 const tabs:{id:View;label:string;count:number;Icon:typeof Archive}[]=[{id:'mistakes',label:'Mistakes',count:errors.length,Icon:AlertCircle},{id:'submitted',label:'Submitted sessions',count:groups.length,Icon:ListChecks},{id:'archived',label:'Archived sessions',count:archived.length,Icon:Archive}];
 return <section className="error-workspace"><header className="error-heading"><div><h1>Error &amp; speed log</h1><p>Review mistakes, improve speed and manage submitted sessions.</p></div></header>
 <div className="error-metrics">{[{label:'Wrong answers',n:counts.Wrong,Icon:AlertCircle,tone:'wrong'},{label:'Skipped questions',n:counts.Skipped,Icon:MinusCircle,tone:'neutral'},{label:'Slow correct answers',n:counts.Slow,Icon:Clock3,tone:'slow'}].map(m=><button type="button" className="error-metric" key={m.label} onClick={()=>{setView('mistakes');setFilter(m.tone==='wrong'?'Wrong':m.tone==='slow'?'Slow':'Skipped');setPage(0)}}><span className={'error-stat-icon '+m.tone}><m.Icon size={18}/></span><span><small>{m.label}</small><strong>{m.n}</strong></span></button>)}</div>
 <MotionChoiceGroup className="error-tabs" label="Error log views">{tabs.map(({id,label,count,Icon})=><MotionChoice key={id} active={view===id} className="secondary" onClick={()=>setView(id)}><Icon size={15}/><span>{label}</span><span className="error-count">{count}</span></MotionChoice>)}</MotionChoiceGroup>
 {view!=='mistakes'?<SessionHistory state={state} onChange={onChange} slow={slow} mode={view}/>:<Panel className="error-results">
 <header className="error-section-head"><div><h2>Active mistakes</h2><p>{errors.length?filtered.length+' matching attempts':'Mistakes from submitted sessions appear here.'}</p></div>{errors.length>0&&<label className="error-search"><Search size={16}/><input aria-label="Search mistakes" placeholder="Search questions or topics…" value={query} onChange={e=>{setQuery(e.target.value);setPage(0)}}/></label>}</header>
 {errors.length>0&&<MotionChoiceGroup label="Filter mistakes" className="error-filters">{['All','Wrong','Skipped','Slow'].map(x=><MotionChoice className="secondary" key={x} active={filter===x} onClick={()=>{setFilter(x);setPage(0)}}>{x}</MotionChoice>)}</MotionChoiceGroup>}
 {!errors.length?<div className="error-empty"><span className="error-empty-icon"><CheckCircle2 size={28}/></span><h3>No active mistakes</h3><p>{groups.length?'There are no wrong, skipped or slow answers in your active records.':'No submitted practice errors yet. Start a practice set when you are ready.'}{archived.length?' Archived sessions are excluded from this view.':''}</p><button onClick={onPractice}>Open practice</button>{archived.length>0&&<button className="secondary" onClick={()=>setView('archived')}>View archived sessions ({archived.length})</button>}</div>:!filtered.length?<div className="error-empty"><Search size={26}/><h3>No matching mistakes</h3><p>Try a different search or filter.</p><button className="secondary" onClick={()=>{setFilter('All');setQuery('');setPage(0)}}>Clear filters</button></div>:<div className="error-list">{filtered.slice(current*15,current*15+15).map(a=>{const q=questionById.get(a.questionId);return <article key={a.id} className="error-question"><div className="error-question-meta"><span className={'error-kind '+kind(a).toLowerCase()}>{kind(a)==='Slow'?'Slow answer':kind(a)}</span><small>{q?.chapter||'Question unavailable'} · {a.seconds}s · {a.at.slice(0,10)}</small></div><QuestionPrompt text={q?.prompt||a.questionId}/><AnswerComparison given={a.answer} correct={q?.answer??'Unavailable'} seconds={a.seconds}/>{q?.solution&&<details className="error-solution"><summary>Worked solution</summary>{q.passage&&<PassageReader text={q.passage} title={q.passageTitle}/>}<SolutionSteps text={q.solution} math={q.concept?.startsWith('QA')}/></details>}</article>})}</div>}
 {pages>1&&<div className="error-pagination"><button className="secondary" disabled={!current} onClick={()=>setPage(current-1)}>Previous</button><small>Page {current+1} of {pages}</small><button className="secondary" disabled={current>=pages-1} onClick={()=>setPage(current+1)}>Next</button></div>}
 </Panel>}</section>
}
