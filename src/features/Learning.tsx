import openers from '../content/chapter-openers.json';
import chapterMemory from '../content/chapter-memory.json';
import {coreCurriculum,extensions} from '../content/chapter-course';
import {MotionChoice,MotionChoiceGroup} from '../shared/selection-motion';
import {ReasoningVisual} from './ReasoningVisual';
import {AnalogyBookTracker} from './AnalogyBookTracker';
import {AbstractPanels} from './AbstractPanels';
import {ConceptLesson} from './ConceptLesson';
import * as Accordion from '@radix-ui/react-accordion';
import {motion,AnimatePresence} from 'motion/react';
import {SelectField} from '../shared/controls';
import {useEffect,useLayoutEffect,useRef,useState} from 'react';
import {Check,ChevronLeft,ChevronRight,BookOpen,Search} from 'lucide-react';
import {concepts,findChapter,curriculum,type Concept,type DiagramSpec} from '../content';
import {Panel,Progress} from '../shared/ui';
import type {State,BookPractice} from '../shared/store';
type Props={onDrill?:(id:string)=>void;onPractice?:(chapter:string,concept?:string)=>void;state:State;select:(id:string)=>void;complete:(id:string)=>void;save:(id:string,note:string)=>void;check:(id:string,correct:boolean)=>void;saveBook:(id:string,value:BookPractice)=>void};
function DifferenceDemo(){const [step,set]=useState(0);return <div className="diagram" aria-live="polite"><div className="sequence">{[5,11,21,35,53,step===3?75:'?'].map((n,i)=><span key={i}>{n}</span>)}</div><AnimatePresence initial={false}>{step>=1&&<motion.div initial={{opacity:0,y:-6}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-6}} className="sequence offset">{[6,10,14,18,step===3?22:'?'].map((n,i)=><span key={i}>+{n}</span>)}</motion.div>}</AnimatePresence><AnimatePresence initial={false}>{step>=2&&<motion.div initial={{opacity:0,y:-6}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-6}} className="sequence second">{[4,4,4,4].map((n,i)=><span key={i}>+{n}</span>)}</motion.div>}</AnimatePresence><p>{['Observe the terms.','Subtract consecutive terms.','The second differences are constant.','Extend the gap: 18 + 4 = 22; then 53 + 22 = 75.'][step]}</p><button className="secondary" disabled={step===0} onClick={()=>set(s=>s-1)}>Previous</button> <button onClick={()=>set(s=>(s+1)%4)}>{step===3?'Replay':'Next step'}</button></div>}
function AlphabetStrip(){const [reverse,setReverse]=useState(false);return <Panel><div className="lesson-section-heading">Alphabet position reference</div><button className="secondary" onClick={()=>setReverse(v=>!v)}>{reverse?'Show forward positions':'Show reverse positions'}</button><div className="alphabet-strip">{Array.from({length:26},(_,i)=><div key={i}><strong>{String.fromCharCode(65+i)}</strong><small>{reverse?26-i:i+1}</small></div>)}</div><small>Opposite positions add to 27.</small></Panel>}
const teachingDiagrams:Record<string,DiagramSpec>={
 'LR08-1-1':{kind:'family',labels:['R','S'],relations:['mother']},
 'LR08-1-3':{kind:'family',labels:['A','B','C'],relations:['mother','father']},
 'LR09-1-1':{kind:'route',points:[[0,0],[0,5],[3,5],[3,0]]},
 'LR09-1-4':{kind:'route',points:[[0,0],[3,0],[3,4]]},
 'LR11-1-1':{kind:'seats',labels:['A','B','C','D','E']},
 'LR11-2-1':{kind:'ring',size:8,anchor:1,inward:true},
 'LR12-1-1':{kind:'floors',labels:['C','D','B','A']},
 'LR24-1-1':{kind:'clock',hour:3,minute:0},
 'LR29-1-4':{kind:'network',nodes:['A','B','C'],edges:[['A','B',3],['B','C',4],['A','C',10]]}
};
const numbered=(values:string[])=>values.map((value,i)=>({value,label:String(i+1).padStart(2,'0')+' · '+value}));
export function Learning({state,select,complete,save,check,saveBook,onPractice,onDrill}:Props){
 const [curriculumVisible,setCurriculumVisible]=useState(false);
 const selected=concepts.find(x=>x.id===state.selected)||concepts[0];
 const [subject,setSubject]=useState(selected.subject);const [chapter,setChapter]=useState(selected.chapter);const [part,setPart]=useState(selected.part);
 const [search,setSearch]=useState('');const [opened,setOpened]=useState<string[]>([selected.id.split('-').slice(0,-1).join('-')]);
 useEffect(()=>{setSubject(selected.subject);setChapter(selected.chapter);setPart(selected.part);setOpened(o=>Array.from(new Set([...o,selected.id.split('-').slice(0,-1).join('-')])));setSearch('')},[selected.id,selected.subject,selected.chapter,selected.part]);
 const chapterData=findChapter(subject,chapter);
 const current=chapterData?.parts.find(p=>p.title===part)||chapterData?.parts[0];const groups=current?.modules||[];const entries=groups.flatMap(m=>m.concepts);
 const c=entries.find(x=>x.id===selected.id)||entries[0];const index=c?entries.indexOf(c):-1;const read=entries.filter(x=>state.completed.includes(x.id)).length;
 const globalIndex=c?concepts.indexOf(c):-1;const active=!!c;const lessonScroll=useRef<HTMLDivElement>(null);
 useLayoutEffect(()=>{if(lessonScroll.current){lessonScroll.current.scrollTop=0;lessonScroll.current.scrollLeft=0;}},[c?.id]);
 const [showExtensions,setShowExtensions]=useState(extensions.has(selected.chapter));
 const visibleCurriculum=showExtensions||extensions.has(chapter)?curriculum:coreCurriculum;
 const chapterList=visibleCurriculum.find(x=>x.title===subject)?.chapters||[];
 const overview=chapterMemory.find(item=>item.subject===subject&&item.chapter===chapter);
 const opener=openers[chapter as keyof typeof openers];
 const firstLesson=chapterData?.parts[0]?.modules[0]?.concepts[0]?.id===c?.id;
 const chapterExample=opener&&(
   <section className="chapter-example">
     <h2>Opening problem · {chapter}</h2>
     <p>{opener.question}</p>
     {'panels' in opener&&<AbstractPanels cells={[opener.panels]}/>}
     <details>
       <summary>Work through the answer</summary>
       <p>{opener.solution}</p>
       <p><strong>Try a variation.</strong> {opener.followUp}</p>
       <details><summary>Check your reasoning</summary><p>{opener.reasoning}</p></details>
     </details>
   </section>
 );
 const module=groups.find(m=>m.concepts.some(x=>x.id===c?.id));
 function choose(x:Concept){select(x.id);setSubject(x.subject);setChapter(x.chapter);setPart(x.part);setOpened(o=>Array.from(new Set([...o,x.id.split('-').slice(0,-1).join('-')])));setSearch('')}
 function openEntries(list:Concept[]){const next=list.find(x=>x.id===selected.id)||list.find(x=>!state.completed.includes(x.id))||list[0];if(next)choose(next)}
 function chooseChapter(value:string){setChapter(value);setSearch('');const p=findChapter(subject,value)?.parts[0];if(p){setPart(p.title);openEntries(p.modules.flatMap(m=>m.concepts))}}
 function choosePart(value:string){setPart(value);setSearch('');openEntries((chapterData?.parts.find(p=>p.title===value)?.modules||[]).flatMap(m=>m.concepts))}
 return <div className={'learning-layout'+(curriculumVisible?' curriculum-expanded':'')}><button type="button" className="secondary curriculum-mobile-toggle" aria-expanded={curriculumVisible} aria-controls="lesson-curriculum" onClick={()=>setCurriculumVisible(v=>!v)}>{curriculumVisible?'Hide curriculum':'Show curriculum'}</button><aside id="lesson-curriculum" className="chapter-nav" aria-label="Lesson curriculum"><div className="curriculum-fixed"><div className="section-label">Curriculum</div>
 <SelectField label="Subject" value={subject} options={numbered(curriculum.map(s=>s.title))} onChange={value=>{setSubject(value);const first=curriculum.find(x=>x.title===value)!.chapters[0];setChapter(first);setSearch('');const p=findChapter(value,first)?.parts[0];if(p){setPart(p.title);openEntries(p.modules.flatMap(m=>m.concepts))}}}/>
 {subject==='Logical Reasoning'&&<label><input type="checkbox" checked={showExtensions||extensions.has(chapter)} onChange={e=>{setShowExtensions(e.target.checked);if(!e.target.checked&&extensions.has(chapter))chooseChapter('Series')}}/> Include enrichment chapters</label>}
 <SelectField label="Chapter" value={chapter} options={numbered(chapterList)} onChange={chooseChapter}/>
 {chapterData&&chapterData.parts.length>1&&<SelectField label="Part" value={current?.title||part} options={numbered(chapterData.parts.map(p=>p.title))} onChange={choosePart}/>}
 {active&&<><div className="search"><Search size={14}/><input aria-label="Search concepts" placeholder="Search concepts" value={search} onChange={e=>setSearch(e.target.value)}/></div><small>{read} / {entries.length} theory entries · {entries.filter(x=>state.recall[x.id]?.lastCorrect).length} recall checks passed</small><Progress value={read} max={entries.length}/></>}</div>
 <MotionChoiceGroup className="curriculum-scroll" label="Concept navigation">{active&&<Accordion.Root type="multiple" value={search?groups.map(m=>m.id):opened} onValueChange={setOpened}>{groups.map(m=><Accordion.Item key={m.id} value={m.id} className="accordion-item"><Accordion.Header className="accordion-heading"><Accordion.Trigger className="group-title">{m.number} · {m.title}<ChevronRight className="accordion-chevron" size={14}/></Accordion.Trigger></Accordion.Header><Accordion.Content className="accordion-content"><div className="accordion-inner">{m.concepts.filter(x=>(x.localNumber+' '+x.title).toLowerCase().includes(search.toLowerCase())).map(x=><MotionChoice className="concept-link" active={c.id===x.id} key={x.id} aria-current={c.id===x.id?'true':false} onClick={()=>choose(x)}><span className="concept-number">{(c.chapter==='Analogy'||c.chapter==='Classification'||c.chapter==='Coding-Decoding')?current?.number+'.'+String(entries.indexOf(x)+1).padStart(2,'0'):x.localNumber}</span><span className="concept-name">{x.title}{state.completed.includes(x.id)&&<Check className="concept-completed" size={12} aria-label="Theory read"/>}</span></MotionChoice>)}</div></Accordion.Content></Accordion.Item>)}</Accordion.Root>}</MotionChoiceGroup>
 </aside>{!active?<section className="lesson-main" aria-label="Lesson outline"><Panel><BookOpen/><h1>{chapter}</h1><p>Curriculum outline only. Detailed lessons have not been added yet.</p></Panel></section>:<motion.section key={c.id} className="lesson-main lesson-workspace" aria-label="Lesson workspace" initial={false} animate={{opacity:1}}><div className="lesson-scroll" ref={lessonScroll} tabIndex={0} role="region" aria-label="Lesson content"><div className="eyebrow">{c.subject} / {String(chapterList.indexOf(c.chapter)+1).padStart(2,'0')} · {c.chapter}{(chapterData?.parts.length??0)>1?' / '+current?.number+' · '+c.part:''} / {module?.number} · {module?.title}</div><h1>{(c.chapter==='Analogy'||c.chapter==='Classification'||c.chapter==='Coding-Decoding')?current?.number+'.'+String(index+1).padStart(2,'0'):c.localNumber} · {c.title}</h1><p className="muted">{c.part} · Lesson {index+1} of {entries.length}</p>
 {firstLesson&&chapterExample}
 <details className="chapter-overview"><summary>{chapter} overview</summary>
   {overview&&<><p>{overview.cue}</p><ol>{overview.steps.map(step=><li key={step}>{step}</li>)}</ol></>}
   {!firstLesson&&chapterExample}
   <strong>Chapter contents</strong><ul>{chapterData?.parts.map(p=><li key={p.title}><button className="secondary" onClick={()=>choosePart(p.title)}>{p.title}</button></li>)}</ul>
 </details>
 {(c.part==='Alphabet Series'||c.chapter==='Alphabet Test'||c.part==='Alphabet Analogy'||c.part==='Letter Coding'||c.part==='Number and Symbol Coding'||c.part==='Choosing the Odd Letter Group'||(c.part==='Alphanumeric Series'&&c.id.startsWith('3A-')))&&<AlphabetStrip/>}
 <ConceptLesson key={c.id} concept={c} note={state.notes[c.id]||''} save={note=>save(c.id,note)} onCheck={correct=>check(c.id,correct)} diagram={c.id==='1B-3'?<DifferenceDemo/>:teachingDiagrams[c.id]?<ReasoningVisual key={c.id} spec={teachingDiagrams[c.id]} solution/>:undefined}/>
 <div className="lesson-meta" aria-label="Practice after this lesson">
   {onPractice&&<><button onClick={()=>onPractice(c.chapter,c.id)}>Practise this concept · 5–8 questions</button><button className="secondary" onClick={()=>onPractice(c.chapter)}>Test this chapter · 40 mixed questions</button></>}
   {onDrill&&c.subject==='Logical Reasoning'&&<button className="secondary" onClick={()=>onDrill(c.id)}>Open recall cards</button>}
 </div>
 {c.chapter==='Analogy'&&index===entries.length-1&&<AnalogyBookTracker values={state.bookPractice} save={saveBook}/>}</div><footer className="lesson-actions"><button type="button" className="lesson-nav-button lesson-nav-prev" disabled={globalIndex<=0} onClick={()=>choose(concepts[globalIndex-1])}><ChevronLeft size={14}/> Previous</button><span className="lesson-nav-position" aria-label="Concept position">{index+1} / {entries.length}</span><button type="button" className="lesson-nav-button lesson-nav-next" onClick={()=>{complete(c.id);if(globalIndex<concepts.length-1)choose(concepts[globalIndex+1])}}>{globalIndex===concepts.length-1?'Mark theory read':index===entries.length-1?'Complete & continue to next section':state.completed.includes(c.id)?'Continue':'Mark theory read & continue'} <ChevronRight size={14}/></button></footer>
 </motion.section>}</div>
}
