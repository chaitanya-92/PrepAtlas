import {buildTutorialSet} from '../content/tutorial-practice';
import {PracticeSolution,WorkedPracticeSolution} from './PracticeSolution';
import {bandCounts,masteryBand,masteryLabel,linkedPYQ,practicePYQ} from '../content/chapter-mastery.mjs';
import {useEffect,useMemo,useRef,useState} from 'react';
import {tutorialCards,concepts,curriculum,questionById,questionSets,type Question} from '../content';
import {chapterMastery,coreCurriculum,questionKey} from '../content/chapter-course';
import {inlineContent,readInlineData} from '../content/inline-pyq.mjs';
import {practiceWeightage,primaryCounts} from '../content/practice-weightage.mjs';
import snapshot from '../content/practice-weightage.json';
import {practiceTopics,topicMatches} from '../content/practice-topics';
import {paperMatches,practicePapers,usePapers} from '../content/paper-catalog';
import {chapterDrill,chapterProgress,limitGroups,type SessionMode} from '../content/chapter-session';
import {ArrowRight,BookOpenCheck,LibraryBig} from 'lucide-react';
import {PrivatePYQ} from './PrivatePYQ';
import {practiceBank} from '../content/chapter-practice-bank';
import {commitResponse,examPrompt,paletteStatus,statusLabels} from '../content/exam-ui.mjs';
import {questionRefs,resolveCheckpoint,type Checkpoint} from '../content/session-checkpoint.mjs';
import {useSessionCheckpoint} from '../shared/useSessionCheckpoint';
import {ConfirmDialog,SelectField,optionsFrom} from '../shared/controls';
import {AnswerChoices,QuestionPrompt,AnswerComparison,PassageReader} from '../shared/StudyContent';
import {Panel,Progress,ReviewPagination} from '../shared/ui';
import type {Attempt} from '../shared/store';
import {ReasoningVisual} from './ReasoningVisual';
import './cet-exam-shell.css';
import './chapter-studio.css';

const mode='Untimed chapter practice';
const sets=new Map(questionSets.map(s=>[s.id,s]));
const conceptsById=new Map(concepts.map(c=>[c.id,c]));
type Props={lessonLaunch?:boolean;initialConcept?:string;profile:string; initialChapter?:string; recovered?:Checkpoint; attempts:Attempt[];onActive:(v:boolean)=>void;onFinish:(a:Attempt[])=>boolean;onCustom:(chapter:string)=>void};
export function ChapterPractice({profile,lessonLaunch,initialConcept,initialChapter,recovered,attempts,onActive,onFinish,onCustom}:Props){
  const [chapter,setChapter]=useState(()=>{const selected=recovered?.chapter||initialChapter||'Series';return selected==='Number Series'?'Series':selected==='All LR chapters'?'Series':selected.split('::')[0]});
  const [subject,setSubject]=useState(curriculum.find(s=>s.chapters.includes(chapter))?.title||'Logical Reasoning');
  
  const [concept,setConcept]=useState(()=>{const selected=recovered?.chapter||initialChapter||'';return selected.includes('::')?selected.split('::')[1]:selected==='Number Series'?'Number Series':'All concepts (mixed)'});
  const [difficulty,setDifficulty]=useState('All levels');
  const [questionType,setQuestionType]=useState('All types');
  const focused=difficulty!=='All levels'||questionType!=='All types';
  const catalog=usePapers();
  const weights=useMemo(()=>practiceWeightage(curriculum,
    catalog.items.length?primaryCounts(catalog.items):snapshot.counts),[catalog.items]);
  const privateRows=useMemo(()=>practicePapers(profile,catalog),[profile,catalog]);
  const [sessionMode,setSessionMode]=useState<SessionMode>('Mastery mix');
  const [archiveYear,openArchive]=useState('');
  const [size,setSize]=useState(40);
  const selectedPart=concept==='All concepts (mixed)'?undefined:concept;
  const selectedName=selectedPart||chapter;
  const paperEntries=useMemo(()=>catalog.items.filter(item=>paperMatches(item,chapter)),[chapter,catalog]);
  const paperSelection=useMemo(()=>paperEntries.filter(x=>paperMatches(x,chapter,selectedPart)),[paperEntries,chapter,selectedPart]);
  // Select by any matching topic but retain the canonical question ID for history and recovery.
  const matchingRows=useMemo(()=>{
    const ids=new Set(paperSelection.map(x=>x.id));
    return privateRows.map(q=>ids.has(q.id)?{...q,chapter,paperTopic:selectedPart||q.paperTopic}:q);
  },[chapter,selectedPart,privateRows,paperSelection]);
  const [localPYQs]=useState(()=>readInlineData(localStorage,profile));

  const chapterPool=useMemo(()=>[...matchingRows,...practiceBank()].filter(q=>(q.chapter===chapter||
    (chapter==='Series'&&q.chapter==='Number Series'))&&q.options.length===5&&q.options.includes(q.answer)&&(q.source!=='reported-pyq-practice'||linkedPYQ(q))&&(!linkedPYQ(q)||(!!inlineContent(q,localPYQs)))),[chapter,localPYQs,matchingRows]);
  const conceptPool=useMemo(()=>chapterPool.filter(q=>topicMatches(q,chapter,selectedPart)),[chapterPool,chapter,selectedPart]);
  const eligible=useMemo(()=>{
    const distinct=new Map<string,Question>();
    for(const q of conceptPool){
      const key=questionKey(q);
      if(!distinct.has(key))distinct.set(key,q);
    }
    return [...distinct.values()];
  },[conceptPool]);
  const progress=useMemo(()=>chapterProgress(eligible,attempts),[eligible,attempts]);
  const [lessonComplete,setLessonComplete]=useState(false);
  const tutorial=lessonLaunch&&!lessonComplete&&initialConcept;
  const plan=useMemo(()=>!tutorial&&!focused&&sessionMode==='Mastery mix'?chapterMastery(eligible,chapter,new Set(progress.last.keys()),true):undefined,[eligible,chapter,tutorial,focused,progress,sessionMode]);
  const rows=useMemo(()=>plan?.rows||limitGroups(chapterDrill(eligible,sessionMode,progress,difficulty,questionType),size||Infinity),[plan,eligible,sessionMode,progress,difficulty,questionType,size]);
  const count=tutorial?8:rows.length;
  const scoredPapers=useMemo(()=>conceptPool.filter(practicePYQ),[conceptPool]);
  function changeChapter(value:string){
    setSessionMode('Mastery mix');setSize(40);const [parent,part]=value.split('::');setChapter(parent);setConcept(part||'All concepts (mixed)');setQuestionType('All types');setDifficulty('All levels');setError('');
  }
  const [session,setSession]=useState<Question[]>(()=>recovered?resolveCheckpoint(recovered,questionById)||[]:[]);
  const [index,setIndex]=useState(recovered?.index||0);
  const [answers,setAnswers]=useState<Checkpoint['answers']>(recovered?.answers||{});
  const [visited,setVisited]=useState(recovered?.visited||{});
  const [marked,setMarked]=useState(recovered?.marked||{});
  const [pending,setPending]=useState<Checkpoint['pending']>(recovered?.pending);
  const [dialog,setDialog]=useState('');
  const [review,setReview]=useState(false);
  const [page,setPage]=useState(0);
  const [error,setError]=useState('');
  const [id,setId]=useState(recovered?.id||'');
  const submitted=useRef(false);
  const q=session[index],refs=useMemo(()=>questionRefs(session),[session]);
  const times=useRef<Checkpoint['times']>({...recovered?.times});
  const flushTime=useRef<()=>void>(()=>{});
  useEffect(()=>{
    if(!q||review)return;
    let start=document.hidden?0:Date.now();
    function flush(){
      if(start)times.current[q.id]=(times.current[q.id]||0)+Math.max(0,Date.now()-start);
      start=document.hidden?0:Date.now();
    }
    flushTime.current=flush;
    document.addEventListener('visibilitychange',flush);
    window.addEventListener('pagehide',flush,true);
    return ()=>{flush();flushTime.current=()=>{};document.removeEventListener('visibilitychange',flush);window.removeEventListener('pagehide',flush,true)};
  },[q,review]);
  const clear=useSessionCheckpoint(profile,q&&!review?{schema:1,kind:'practice',id,questions:refs,index,answers,visited,marked,pending,times:times.current,scratch:{},elapsed:0,savedAt:Date.now(),mode,chapter:selectedPart?chapter+'::'+selectedPart:chapter,tag:false,deadline:0,duration:0,reused:0}:null);
  function start(pyqOnly=false){
    const seen=new Set(attempts.map(a=>a.questionId));
    const selection=pyqOnly?scoredPapers.slice().sort((a,b)=>Number(seen.has(a.id))-Number(seen.has(b.id))):
      tutorial?buildTutorialSet([...chapterPool,...tutorialCards.filter(c=>c.concept===tutorial)],chapter,tutorial,seen,8):rows;
    if(!selection.length||(tutorial&&selection.length<5)){setError('No complete set for these filters. Try a different selection.');return}
    times.current={};setError('');setSession(selection.map(x=>x.paper?(questionById.get(x.id)??x):x));setId(crypto.randomUUID());setIndex(0);setPage(0);setAnswers({});setVisited({[selection[0].id]:true});setMarked({});setPending(undefined);setReview(false);submitted.current=false;onActive(true);
  }
  const launched=useRef(false);
  useEffect(()=>{
    if(lessonLaunch&&!recovered&&!launched.current){
      launched.current=true;start();
    }
  },[lessonLaunch,recovered]);
  function navigate(next:number){setPending(undefined);setIndex(next);setVisited(v=>({...v,[session[next].id]:true}));}
  const inline=q&&linkedPYQ(q)?inlineContent(q,localPYQs):null;
  const missingInline=!!q&&linkedPYQ(q)&&!inline;
  const current=pending?.id===q?.id&&pending?pending.value??undefined:q?answers[q.id]:undefined;
  function save(flag:boolean){if(missingInline){navigate(Math.min(index+1,session.length-1));return}const next=commitResponse(answers,marked,q.id,current,flag);setAnswers(next.answers);setMarked(next.marked);navigate(Math.min(index+1,session.length-1));}
  function finish(){
    if(submitted.current)return;
    flushTime.current();
    const at=new Date().toISOString();
    const records=session.map(x=>({id:crypto.randomUUID(),sessionId:id,questionId:x.id,answer:answers[x.id]??null,correct:answers[x.id]===x.answer,seconds:Math.round((times.current[x.id]||0)/1000),at,revision:false}));
    if(!onFinish(records)){setDialog('');return}
    submitted.current=true;clear(true);setDialog('');setReview(true);onActive(false);
  }
  if(review)return <div className="page"><h1>{selectedName} practice review</h1><p className="mastery-note">{session.filter(practicePYQ).length} past-paper questions · {session.length-session.filter(practicePYQ).length} practice questions</p><p>{session.filter(x=>answers[x.id]===x.answer).length} correct out of {session.length} · {session.length-Object.keys(answers).length} skipped</p><div className="mastery-summary" aria-label="Accuracy by difficulty">{(['E','M','C'] as const).map(b=><div key={b}><small>{b==='E'?'Easy':b==='M'?'Moderate':'CET-style / PYQ'}</small><strong>{session.filter(x=>masteryBand(x)===b&&answers[x.id]===x.answer).length} / {bandCounts(session)[b]}</strong></div>)}</div><button onClick={()=>{setLessonComplete(true);setSession([]);setReview(false)}}>Choose another chapter</button><ReviewPagination total={session.length} page={page} onChange={setPage}/>{session.slice(page*10,page*10+10).map((x,i)=>{
    const context=x.setId?sets.get(x.setId):undefined, skill=conceptsById.get(x.concept||'');
    return <Panel key={x.id}><small>{masteryLabel(x)} · {skill?.title||x.type} · {answers[x.id]===undefined?'Skipped':answers[x.id]===x.answer?'Correct':'Incorrect'}</small>{context&&<PassageReader text={context.context} title={context.title}/>}
      {x.passage&&<PassageReader text={x.passage} title={x.passageTitle}/>}
      {context?.diagram&&<ReasoningVisual spec={context.diagram}/>}<QuestionPrompt number={page*10+i+1} text={inlineContent(x,localPYQs)?.prompt||x.prompt} math={subject==='Quantitative Aptitude'}/>
      {x.diagram&&<ReasoningVisual spec={x.diagram}/>}<AnswerComparison given={inlineContent(x,localPYQs)?.options['ABCDE'.indexOf(String(answers[x.id]))]||answers[x.id]} correct={inlineContent(x,localPYQs)?.options['ABCDE'.indexOf(String(x.answer))]||x.answer} math={subject==='Quantitative Aptitude'}/><WorkedPracticeSolution question={x} displayAnswer={inlineContent(x,localPYQs)?.options['ABCDE'.indexOf(String(x.answer))]} math={subject==='Quantitative Aptitude'} diagram={context?.solutionDiagram}/>{skill?.trap&&<p><strong>Common mistake</strong> {skill.trap}</p>}</Panel>
  })}<ReviewPagination total={session.length} page={page} onChange={setPage}/></div>;
  if(!q){
    if(archiveYear)return <PrivatePYQ profile={profile} initialChapter={chapter} initialTopic={selectedPart} initialYear={archiveYear} onBack={()=>openArchive('')}/>;
    const categories=curriculum.find(s=>s.title===subject)?.chapters||[];
    const list=practiceTopics(subject,true);
    const topics=list.filter(t=>t.chapter===chapter);
    const chapterOptions=topics.map(t=>({value:t.value,label:t.part?t.label:'All '+chapter+' topics (mixed)'}));
    const {shares,unassigned}=weights.chapterShares(chapter,topics);
    const period=catalog.papers.length?catalog.papers.map(p=>p.year):snapshot.years;
    const first=Math.min(...period),last=Math.max(...period);
    const partial=topics.length>1&&unassigned&&unassigned!=='100%';
    const missing=Object.values(shares).includes('—');
    const years=[...new Set(paperSelection.map(x=>x.paper.split('-')[0]))].sort().reverse();
    const reviewed=scoredPapers;
    const libraryTotal=paperSelection.length||reviewed.length;
    const actual=bandCounts(rows);
    const solved=progress.attempted-progress.missed.size;
    const originalCount=eligible.filter(x=>!practicePYQ(x)).length;
    const modes:SessionMode[]=['Mastery mix','CET level','Retry mistakes','Full bank'];
    return <div className="page mastery-setup chapter-studio">
      <header className="mastery-heading"><div><h1>Chapter practice</h1><p>PYQ weightage · {first}{first!==last&&'–'+last} · Each question counts once under its main topic.</p></div>
      {catalog.loading&&<span className="paper-ready" role="status">Loading past papers…</span>}
      {catalog.items.length>0&&<span className="paper-ready"><BookOpenCheck size={16}/>{catalog.items.length.toLocaleString('en-IN')} PYQs · {catalog.papers.length} papers</span>}</header>
      {catalog.warning&&<p role="alert">{catalog.warning}</p>}
      <Panel className="chapter-practice-controls">
        <SelectField label="Section" value={subject} weightage={{basis:'of all questions',shares:weights.sections}} options={optionsFrom(coreCurriculum.map(s=>s.title))} onChange={value=>{
          setSubject(value);changeChapter(coreCurriculum.find(s=>s.title===value)!.chapters[0]);
        }}/>
        <SelectField label="Category" value={chapter} weightage={{basis:'of section',shares:weights.categories}} options={optionsFrom(categories)} onChange={changeChapter}/>
        <SelectField label="Chapter" value={selectedPart?chapter+'::'+selectedPart:chapter} options={chapterOptions} weightage={{basis:'of category',shares}} onChange={changeChapter}/>
        {(partial||missing)&&<small className="share-note">
          {partial&&unassigned+' of '+chapter+' questions have only a category tag. '}
          {missing&&'A dash means no separate chapter weightage is available.'}
        </small>}
      </Panel>
      <div className="studio-grid">
        <Panel className="studio-main">
          <div className="studio-title"><h2>{selectedName}</h2><span>Untimed</span></div>
          <div className="studio-totals">{originalCount} practice questions · {reviewed.length} scored PYQs{selectedPart&&shares[chapter+'::'+selectedPart]!=='—'&&' · '+weights.inSection(subject,chapter,selectedPart)+' of '+subject}</div>
          <div className="studio-tabs" role="group" aria-label="Practice mode">{modes.map(m=>
            <button key={m} aria-pressed={!focused&&sessionMode===m} disabled={m==='Retry mistakes'&&!progress.missed.size}
              onClick={()=>{setSessionMode(m);setDifficulty('All levels');setQuestionType('All types');setSize(m==='Full bank'?0:40);setError('')}}>{m}{m==='Retry mistakes'?' ('+progress.missed.size+')':''}</button>)}
          </div>
          {!plan&&!tutorial&&<div className="studio-length"><span>{focused?'Filtered practice':'Set size'}</span>{[10,20,40,0].map(n=><button className="secondary" key={n} aria-pressed={size===n} onClick={()=>setSize(n)}>{n||'All'}</button>)}</div>}
          <div className="studio-mix" aria-label="Session difficulty">
            {(['E','M','C'] as const).map((b,i)=><div key={b}><span><i data-band={b}/>{['Easy','Moderate','CET level'][i]}</span><strong>{actual[b]}</strong></div>)}
          </div>
          <div className="studio-bar" aria-hidden>{(['E','M','C'] as const).map(b=><i key={b} data-band={b} style={{flex:actual[b]}}/>)}</div>
          <p className="studio-description">{rows.filter(practicePYQ).length} PYQs in this set · {rows.filter(x=>!progress.last.has(x.id)).length} unattempted
          {rows.some(x=>x.passage||x.setId)&&' · Includes complete sets'}</p>
          <button className="studio-start" disabled={!count} onClick={()=>start()}>{count?'Start '+count+'-question practice':'No matching questions'} <ArrowRight size={16}/></button>
          {error&&<p role="alert">{error}</p>}
        </Panel>
        <Panel className="studio-papers">
          <div className="studio-title"><h2>Previous years</h2><LibraryBig size={19}/></div>
          <div className="paper-number"><strong>{libraryTotal}</strong> PYQs available</div>
          {years.length>0&&<div className="paper-years">{years.map(y=>{
            const n=paperSelection.filter(x=>x.paper.startsWith(y+'-')).length;
            return <button className="secondary" key={y} onClick={()=>openArchive(y)} aria-label={'Open '+n+' PYQs from '+y}><span>{y}</span><strong>{n}</strong></button>;
          })}</div>}
          <p className="studio-description">{catalog.loading?'Checking available years…':libraryTotal? 'Only reviewed answers count towards your score. Open all PYQs to practise with the original pages.':'No matching past papers for this selection. You can still practise the chapter bank.'}</p>
          <div className="studio-paper-buttons">
            <button className="secondary" disabled={!reviewed.length} onClick={()=>start(true)}>Scored PYQs · {reviewed.length}</button>
            <button disabled={!libraryTotal} onClick={()=>openArchive('All years')}>All PYQs · {libraryTotal} <ArrowRight size={15}/></button>
          </div>
        </Panel>
      </div>
      <Panel className="studio-progress">
        <div className="studio-progress-line"><strong>Chapter progress</strong><span>{progress.attempted} of {eligible.length} attempted</span><span>{solved} correct · {progress.missed.size} to retry</span></div>
        <Progress value={progress.attempted} max={eligible.length} label="Chapter questions attempted"/>
        <details className="mastery-advanced"><summary>Customize practice</summary>
          <div className="practice-config">
            <SelectField label="Question type" value={questionType} options={optionsFrom(['All types',...new Set(eligible.map(q=>q.type))])} onChange={v=>{setSessionMode('Full bank');setQuestionType(v)}}/>
            <SelectField label="Difficulty" value={difficulty} options={optionsFrom(['All levels','Easy','Medium','Hard'])} onChange={v=>{setSessionMode('Full bank');setDifficulty(v)}}/>
          </div>
          <button className="secondary" onClick={()=>onCustom(chapter)}>Custom drills and passage sets</button>
        </details>
      </Panel>
    </div>;
  }
  const statuses=session.map(x=>paletteStatus(x.id,answers,marked,visited)),set=q.setId?sets.get(q.setId):undefined,context=set?.context||q.passage;
  return <div className="cet-shell chapter-exam" aria-label="Untimed chapter practice">
    <header className="cet-shell-header"><div className="cet-brand"><img src="/prepatlas.svg" alt=""/><div><strong>MAH MBA/MMS CET</strong><small>Chapter practice</small></div></div></header>
    <div className="cet-exam-toolbar"><span>{selectedName} · {Object.keys(answers).length}/{session.length} saved · E {bandCounts(session).E} / M {bandCounts(session).M} / C {bandCounts(session).C}</span><button onClick={()=>setDialog('discard')}>Discard practice</button></div>
    <div className="cet-exam-body"><div className="cet-exam-main"><div className="cet-section-tabs"><button className="active">{subject}</button></div>
    <div className="cet-question-meta"><h2>Question {index+1} / {session.length}</h2><span className="mastery-item-label" data-band={masteryBand(q)}>{masteryLabel(q)}</span></div><div className={'cet-question-content'+(context?' cet-with-context':'')} key={q.id}>
    {context&&<section className="cet-context"><strong>Directions / Information</strong><div className="cet-stimulus-text">{context}</div>{set?.diagram&&<ReasoningVisual spec={set.diagram}/>}</section>}
    <section className="cet-question">
    {missingInline?<div className="mastery-availability"><strong>Question text is not available in this saved session.</strong><p>Skip this older reference. No empty answer choices will be displayed.</p></div>:<>{inline?.context&&<PassageReader text={inline.context}/>}<QuestionPrompt text={examPrompt(inline?.prompt||q.prompt)} math={subject==='Quantitative Aptitude'}/></>}{q.diagram&&<ReasoningVisual spec={q.diagram}/>}
     {q.source==='tutorial-recall'&&<details><summary>Check your recall</summary><p>{q.solution}</p><small>Mark whether you recalled the answer before checking.</small></details>}
    {!missingInline&&<><AnswerChoices options={inline?.options||q.options} value={inline?inline.options['ABCDE'.indexOf(String(current))]:current} onChange={value=>setPending({id:q.id,value:inline?String.fromCharCode(65+inline.options.indexOf(String(value))):value})} math={subject==='Quantitative Aptitude'}/>{q.source!=='tutorial-recall'&&<PracticeSolution key={q.id} question={q} displayAnswer={inline?.options['ABCDE'.indexOf(String(q.answer))]} math={subject==='Quantitative Aptitude'} diagram={set?.solutionDiagram}/>}</>}</section></div>
    <footer className="cet-actions"><div><button disabled={index===0} onClick={()=>navigate(index-1)}>Previous</button><button onClick={()=>save(true)}>Mark for Review &amp; Next</button><button onClick={()=>setPending({id:q.id,value:null})}>Clear Response</button></div><button className="cet-primary" onClick={()=>save(false)}>{missingInline?'Skip unavailable question':'Save & Next'}</button></footer></div>
    <aside className="cet-palette" aria-label="Question palette"><div className="cet-candidate"><span className="cet-avatar">PA</span><strong>Candidate</strong></div><div className="cet-legend">{Object.entries(statusLabels).map(([key,label])=><div key={key}><span className={'cet-status cet-'+key}>{statuses.filter(s=>s===key).length}{key==='answeredReview'&&<i>✓</i>}</span><span>{label}</span></div>)}</div>
    <div className="cet-palette-title">{selectedName}</div><div className="mastery-palette-key">E · Easy | M · Moderate | C · CET-style | P · Past paper</div><div className="cet-palette-scroll"><p>Choose a question</p><div className="cet-palette-grid">{statuses.map((s,i)=><button key={session[i].id} aria-label={'Question '+(i+1)+' · '+statusLabels[s]} aria-current={index===i?'step':undefined} className={'cet-status cet-'+s+(i===index?' cet-current':'')} aria-description={masteryLabel(session[i])} onClick={()=>navigate(i)}><span>{i+1}</span><small>{practicePYQ(session[i])?'P':masteryBand(session[i])||'–'}</small>{s==='answeredReview'&&<i>✓</i>}</button>)}</div></div>
    <div className="cet-palette-footer"><button className="cet-primary" disabled={!Object.keys(answers).length} onClick={()=>setDialog('submit')}>Submit</button><small>Use Save &amp; Next to record your response.</small></div></aside></div>
    <ConfirmDialog open={!!dialog} onOpenChange={v=>{if(!v)setDialog('')}} title={dialog==='discard'?'Discard practice?':'Submit practice?'} description={dialog==='discard'?'This removes the unsubmitted session.':Object.keys(answers).length+' of '+session.length+' responses saved. Only saved responses are scored.'} confirmLabel={dialog==='discard'?'Discard':'Submit'} onConfirm={()=>{if(dialog==='submit'){finish();return}if(clear()){setLessonComplete(true);setSession([]);setDialog('');onActive(false)}}}/></div>;
}
