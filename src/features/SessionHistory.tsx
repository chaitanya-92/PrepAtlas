import {useState} from 'react';
import {Archive,RotateCcw,ListChecks} from 'lucide-react';
import {sessions,archiveSession,restoreSession,type SessionGroup} from '../content/profile-sessions.mjs';
import {ConfirmDialog} from '../shared/controls';
import {MotionChoiceGroup,MotionChoice} from '../shared/selection-motion';
import {Panel} from '../shared/ui';
import type {State,Attempt} from '../shared/store';
import './session-history.css';
type Mode='submitted'|'archived';
export function SessionHistory({state,onChange,slow,mode}:{state:State;onChange:(fn:(s:State)=>State)=>void;slow:(a:Attempt)=>boolean;mode?:Mode}){
 const [tab,setTab]=useState<Mode>('submitted'),[page,setPage]=useState(0),[pending,setPending]=useState<{group:SessionGroup;action:'archive'|'restore'}|null>(null);
 const view=mode||tab,groups=sessions(state.attempts,state.cetHistory),archives=state.archivedSessions||[],items=view==='submitted'?groups:archives.slice().sort((a,b)=>b.at.localeCompare(a.at)),last=Math.max(0,Math.ceil(items.length/15)-1),p=Math.min(page,last);
 const describe=(g:SessionGroup)=>{const answered=g.attempts.filter(a=>a.answer!==null).length;return {total:g.attempts.length,answered,skipped:g.attempts.length-answered}};
 const archive=view==='archived',action=archive?'restore':'archive';
 return <Panel className="session-history">
 <header className="error-section-head"><div><h2>{mode?(archive?'Archived sessions':'Submitted sessions'):'Session history'}</h2><p>{archive?'These sessions are excluded from active scores, errors and revision scheduling. Restore only if you want them counted again.':'Archive accidental submissions without deleting your other progress.'}</p></div></header>
 {!mode&&<MotionChoiceGroup label="Session history view" className="error-filters"><MotionChoice active={view==='submitted'} className="secondary" onClick={()=>{setTab('submitted');setPage(0)}}>Submitted ({groups.length})</MotionChoice><MotionChoice active={view==='archived'} className="secondary" onClick={()=>{setTab('archived');setPage(0)}}>Archived ({archives.length})</MotionChoice></MotionChoiceGroup>}
 {!items.length?<div className="error-empty session-empty"><span className="error-empty-icon">{archive?<Archive size={26}/>:<ListChecks size={26}/>}</span><h3>{archive?'No archived sessions':'No submitted sessions'}</h3><p>{archive?'Accidental submissions you archive will be kept here.':'Submitted practice sets and CET tests will appear here.'}</p></div>:<div className="session-history-list">{items.slice(p*15,p*15+15).map(g=>{const c=describe(g);return <article className="session-history-row" key={g.id}><span className="session-type-icon">{archive?<Archive size={19}/>:<ListChecks size={19}/>}</span><div className="session-history-main"><h3>{g.results.map(r=>r.mode).join(', ')||'Practice / revision'}</h3><small>{new Date(g.at).toLocaleString()}{g.legacy?' · Legacy timestamp group':''}</small><div className="session-stats"><span>{c.total} questions</span><span>{c.answered} answered</span><span>{c.skipped} skipped</span></div></div><button className="secondary session-action" onClick={()=>setPending({group:g,action})}>{archive?<RotateCcw size={15}/>:<Archive size={15}/>} {archive?'Restore':'Archive'}</button></article>})}</div>}
 {items.some(g=>g.legacy)&&<details className="session-help"><summary>About older sessions</summary><p>Older practice records are grouped by their saved timestamp. One session may appear in multiple groups. Check the counts before archiving or restoring.</p></details>}
 {last>0&&<div className="error-pagination"><button className="secondary" disabled={!p} onClick={()=>setPage(p-1)}>Previous</button><small>Page {p+1} of {last+1}</small><button className="secondary" disabled={p>=last} onClick={()=>setPage(p+1)}>Next</button></div>}
 <ConfirmDialog open={pending!==null} onOpenChange={v=>{if(!v)setPending(null)}} title={pending?.action==='restore'?'Restore this session?':'Archive this submitted session?'} description={pending?(describe(pending.group).total+' question records. '+(pending.action==='restore'?'Scores, errors and revision scheduling from this session will count again.':'These attempts and linked test results will be excluded from active analytics and revision scheduling. You can restore the session later.')):''} confirmLabel={pending?.action==='restore'?'Restore session':'Archive session'} onConfirm={()=>{if(pending)onChange(s=>pending.action==='restore'?restoreSession(s,pending.group.id,slow):archiveSession(s,pending.group.id,slow));setPending(null)}}/>
 </Panel>
}
