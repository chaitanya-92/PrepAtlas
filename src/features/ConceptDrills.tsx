import {QuestionPrompt,SolutionSteps,AnswerResult} from '../shared/StudyContent';
import {MotionChoice,MotionChoiceGroup} from '../shared/selection-motion';
import {useMemo,useState} from 'react';
import {motion} from 'motion/react';
import {lrConcepts,lrDrills,lrCoverage} from '../content/lr-quality';
import {curriculum} from '../content';
import {SelectField,optionsFrom} from '../shared/controls';
import {Panel,Progress} from '../shared/ui';
import type {DrillProgress} from '../shared/store';
import {LessonDiagram} from './LessonDiagram';
type Props={initialConcept?:string;progress:Record<string,DrillProgress>;onRecord:(id:string,mark:'recalled'|'again')=>void;onPractice:(chapter:string,concept?:string)=>void};
export function ConceptDrills({initialConcept,progress,onRecord,onPractice}:Props){
 const initial=lrConcepts.find(c=>c.id===initialConcept);
 const [chapter,setChapter]=useState(initial?.chapter||curriculum[0].chapters[0]);
 const [conceptId,setConceptId]=useState(initial?.id||'All concepts');const [filter,setFilter]=useState('All retrieval drills');const [position,setPosition]=useState(0);
 const [answer,setAnswer]=useState('');const [revealed,setRevealed]=useState(false);const [marked,setMarked]=useState(false);
 const entries=lrConcepts.filter(c=>c.chapter===chapter),chapterCoverage=lrCoverage.filter(c=>c.chapter===chapter);
 const available=useMemo(()=>lrDrills.filter(d=>d.chapter===chapter&&(conceptId==='All concepts'||d.conceptId===conceptId)&&(filter==='All retrieval drills'||(filter==='Needs another review'&&progress[d.id]?.last!=='recalled')||(filter==='Never attempted'&&!progress[d.id]))),[chapter,conceptId,filter,progress]);
 // Keep a revealed drill stable even if recording changes the current filter.
 const [pinned,setPinned]=useState<string|null>(null);const current=(pinned?lrDrills.find(d=>d.id===pinned):undefined)||available[Math.min(position,Math.max(0,available.length-1))];
 const chapterDrills=lrDrills.filter(d=>d.chapter===chapter),done=chapterDrills.filter(d=>progress[d.id]?.last==='recalled').length;
 function reset(){setPosition(0);setAnswer('');setRevealed(false);setMarked(false);setPinned(null)}
 function go(delta:number){const target=available.findIndex(d=>d.id===current?.id);const next=target<0?Math.min(position,Math.max(0,available.length-1)):Math.max(0,Math.min(available.length-1,target+delta));setPosition(next);setPinned(null);setAnswer('');setRevealed(false);setMarked(false)}
 return <div className="page"><div className="row"><h1>Concept retrieval drills</h1><div className="spacer"/><button className="secondary" onClick={()=>onPractice(chapter,conceptId==='All concepts'?undefined:conceptId)}>Timed MCQs</button></div>
 <p className="muted">Re-solve existing lesson examples without looking at the answer. These are reused retrieval exercises, not new questions or timed mock scores. Self-assess after revealing the worked solution.</p>
 <Panel><div className="practice-config"><SelectField label="Chapter" value={chapter} options={optionsFrom(curriculum[0].chapters)} onChange={v=>{setChapter(v);setConceptId('All concepts');reset()}}/><SelectField label="Concept" value={conceptId} options={[{value:'All concepts',label:'All concepts'},...entries.map(c=>({value:c.id,label:c.number+' · '+c.title}))]} onChange={v=>{setConceptId(v);reset()}}/><SelectField label="Review filter" value={filter} options={optionsFrom(['All retrieval drills','Needs another review','Never attempted'])} onChange={v=>{setFilter(v);reset()}}/></div><p>{chapterCoverage.filter(c=>c.drills>0).length}/{entries.length} concepts have retrieval drills · {chapterDrills.length} drills · {done} last marked recalled.</p><Progress value={done} max={chapterDrills.length}/><p className="muted">{chapterCoverage.filter(c=>c.linkedMCQs>0).length}/{entries.length} concepts have explicitly linked timed MCQs. An unlinked chapter question may also teach a concept; it is not counted as verified concept coverage.</p></Panel>
 {current?<motion.div key={current.id} initial={false} animate={{opacity:1}}><Panel><small>{current.part} · {current.title} · {current.kind} · {available.length} matching drills</small><QuestionPrompt text={current.prompt}/>{current.diagram&&<LessonDiagram diagram={current.diagram}/>}
 {current.options?.length?<MotionChoiceGroup className="options" label="Choose an answer">{current.options.map(o=><MotionChoice key={o} className="secondary" active={answer===o} disabled={revealed} onClick={()=>setAnswer(o)}>{o}</MotionChoice>)}</MotionChoiceGroup>:<label>Your working or answer<textarea rows={3} value={answer} disabled={revealed} onChange={e=>setAnswer(e.target.value)} placeholder="Try solving before revealing"/></label>}
 {!revealed?<button onClick={()=>{setPinned(current.id);setRevealed(true)}}>Reveal worked solution</button>:<div className="solution-reveal"><SolutionSteps text={current.solution} math={current.conceptId.startsWith('QA')}/><AnswerResult answer={current.answer} math={current.conceptId.startsWith('QA')}/><div className="row"><button disabled={marked} onClick={()=>{onRecord(current.id,'recalled');setMarked(true)}}>I recalled it</button><button className="secondary" disabled={marked} onClick={()=>{onRecord(current.id,'again');setMarked(true)}}>Review again</button>{marked&&<small>Saved as self-assessment</small>}</div></div>}</Panel></motion.div>:<Panel>No drills match this filter. Change the filter or chapter.</Panel>}
 <div className="row"><button className="secondary" disabled={!current||position===0} onClick={()=>go(-1)}>Previous</button><button className="secondary" disabled={!available.length||(!pinned&&position>=available.length-1)} onClick={()=>go(1)}>Next drill</button><span className="muted">Self-reported recall is separate from timed practice accuracy.</span></div>
 </div>;
}
