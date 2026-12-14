import {buildTutorialSet,groupedChapters} from '../content/tutorial-practice';
import {PracticeSolution,WorkedPracticeSolution} from './PracticeSolution';
import {bandCounts,masteryBand,masteryLabel,masteryTarget,exactPYQ,linkedPYQ,isPYQ,patternStats} from '../content/chapter-mastery.mjs';
import {useEffect,useMemo,useRef,useState} from 'react';
import {tutorialCards,concepts,curriculum,questionById,questionSets,type Question} from '../content';
import {chapterMastery,reasoningSetFamily,coreCurriculum,extensions,questionKey,questionFamily,coreSeries} from '../content/chapter-course';
import {inlineContent,inlinePYQKey,importInlineData,readInlineData} from '../content/inline-pyq.mjs';
import {InlinePYQImport} from './InlinePYQImport';
import {practiceBank} from '../content/chapter-practice-bank';
import {chapterPYQLinks,paperSources,lrPaperSources} from '../content/chapter-pyq-links';
import {commitResponse,examPrompt,paletteStatus,statusLabels} from '../content/exam-ui.mjs';
import {questionRefs,resolveCheckpoint,type Checkpoint} from '../content/session-checkpoint.mjs';
import {useSessionCheckpoint} from '../shared/useSessionCheckpoint';
import {ConfirmDialog,SelectField,optionsFrom} from '../shared/controls';
import {AnswerChoices,QuestionPrompt,AnswerComparison,PassageReader} from '../shared/StudyContent';
import {Panel,ReviewPagination} from '../shared/ui';
import type {Attempt} from '../shared/store';
import {ReasoningVisual} from './ReasoningVisual';
import './cet-exam-shell.css';

const mode='Untimed chapter practice';
const sets=new Map(questionSets.map(s=>[s.id,s]));
const conceptsById=new Map(concepts.map(c=>[c.id,c]));
type Props={lessonLaunch?:boolean;initialConcept?:string;profile:string; initialChapter?:string; recovered?:Checkpoint; attempts:Attempt[];onActive:(v:boolean)=>void;onFinish:(a:Attempt[])=>boolean;onCustom:(chapter:string)=>void;onPrivatePYQ?:(chapter:string)=>void};
export function ChapterPractice({profile,lessonLaunch,initialConcept,initialChapter,recovered,attempts,onActive,onFinish,onCustom,onPrivatePYQ}:Props){
  const [chapter,setChapter]=useState(recovered?.chapter||(initialChapter==='Number Series'?'Series':initialChapter)||'Series');
  const [subject,setSubject]=useState(curriculum.find(s=>s.chapters.includes(chapter))?.title||'Logical Reasoning');
  const [includeEnrichment,setIncludeEnrichment]=useState(extensions.has(chapter));
  const [concept,setConcept]=useState('All concepts (mixed)');
  const [difficulty,setDifficulty]=useState('All levels');
  const [questionType,setQuestionType]=useState('All types');
  const focused=concept!=='All concepts (mixed)'||difficulty!=='All levels'||questionType!=='All types';
  const [localPYQs,setLocalPYQs]=useState(()=>readInlineData(localStorage,profile));
  const [includeLinkedPYQ,setIncludeLinkedPYQ]=useState(true);
  const sourceReferences=useMemo(()=>practiceBank().filter(q=>(q.chapter===chapter||(chapter==='Series'&&q.chapter==='Number Series'))&&linkedPYQ(q)),[chapter]);
  function importPYQ(raw:string){try{const {next,count}=importInlineData(raw,questionById,localPYQs);localStorage.setItem(inlinePYQKey(profile),JSON.stringify(next));setLocalPYQs(next);setError('Imported '+count+' question(s) locally.');}catch(e){setError(e instanceof Error?e.message:'Import failed');}}
  const chapterPool=useMemo(()=>practiceBank().filter(q=>(q.chapter===chapter||
    (chapter==='Series'&&q.chapter==='Number Series'))&&q.options.length===5&&q.options.includes(q.answer)&&(q.source!=='reported-pyq-practice'||linkedPYQ(q))&&(!linkedPYQ(q)||(includeLinkedPYQ&&!!inlineContent(q,localPYQs)))),[chapter,includeLinkedPYQ,localPYQs]);
  const conceptName=(q:Question)=>chapter==='Series'?questionFamily(q):(conceptsById.get(q.concept||'')?.title||q.type);
  const conceptNames=chapter==='Series'?coreSeries:[...new Set(chapterPool.map(conceptName))];
  const conceptPool=concept==='All concepts (mixed)'?chapterPool:chapterPool.filter(q=>conceptName(q)===concept);
  const eligible=useMemo(()=>{
    const distinct=new Map<string,Question>();
    for(const q of conceptPool){
      if((difficulty==='All levels'||q.difficulty===difficulty)&&(questionType==='All types'||q.type===questionType))distinct.set(questionKey(q),q);
    }
    return [...distinct.values()];
  },[conceptPool,difficulty,questionType]);
  const [lessonComplete,setLessonComplete]=useState(false);
  const tutorial=lessonLaunch&&!lessonComplete&&initialConcept;
  const plan=useMemo(()=>!tutorial&&!focused?chapterMastery(chapterPool,chapter,new Set(attempts.map(a=>a.questionId)),true):undefined,[chapterPool,chapter,tutorial,focused,attempts]);
  const count=tutorial?8:focused?Math.min(60,eligible.length):plan?.rows.length||0;
  const plannedCounts=plan?bandCounts(plan.rows):masteryTarget;
  function changeChapter(value:string){
    setChapter(value);setConcept('All concepts (mixed)');setQuestionType('All types');setDifficulty('All levels');setError('');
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
  const clear=useSessionCheckpoint(profile,q&&!review?{schema:1,kind:'practice',id,questions:refs,index,answers,visited,marked,pending,times:times.current,scratch:{},elapsed:0,savedAt:Date.now(),mode,chapter,tag:false,deadline:0,duration:0,reused:0}:null);
  function start(pyqOnly=false){
    const seen=new Set(attempts.map(a=>a.questionId));
    const pack=pyqOnly?undefined:plan;
    if(pack&&!pack.rows.length){setError('No complete eligible questions in this selection. Try a focused drill.');return}
    const rows=pyqOnly?chapterPool.filter(isPYQ):pack?pack.rows:tutorial?buildTutorialSet([...chapterPool,...tutorialCards.filter(c=>c.concept===tutorial)],chapter,tutorial,seen,8)
      :groupedChapters.has(chapter)?buildTutorialSet(eligible,chapter,undefined,seen,count)
      :eligible.map(q=>({q,priority:Number(seen.has(q.id))+Math.random()}))
      .sort((a,b)=>a.priority-b.priority).slice(0,count).map(item=>item.q)
      .sort((a,b)=>['Easy','Medium','Hard'].indexOf(a.difficulty)-['Easy','Medium','Hard'].indexOf(b.difficulty));
    if(!rows.length||(!pyqOnly&&(tutorial?rows.length<5:!focused&&rows.length!==count))){setError('This selection has '+rows.length+' eligible questions. Choose a different filter.');return}
    times.current={};setError('');setSession(rows);setId(crypto.randomUUID());setIndex(0);setPage(0);setAnswers({});setVisited({[rows[0].id]:true});setMarked({});setPending(undefined);setReview(false);submitted.current=false;onActive(true);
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
  if(review)return <div className="page"><h1>{chapter} practice review</h1><p className="mastery-note">{session.filter(exactPYQ).length} exact PYQs · {session.filter(linkedPYQ).length} reconstructed questions · {patternStats(session,subject==='Logical Reasoning'?reasoningSetFamily:undefined).distinct} detected distinct templates / stimuli</p><p>{session.filter(x=>answers[x.id]===x.answer).length} correct out of {session.length} · {session.length-Object.keys(answers).length} skipped</p><div className="mastery-summary" aria-label="Accuracy by difficulty">{(['E','M','C'] as const).map(b=><div key={b}><small>{b==='E'?'Easy':b==='M'?'Moderate':'CET-style / PYQ'}</small><strong>{session.filter(x=>masteryBand(x)===b&&answers[x.id]===x.answer).length} / {bandCounts(session)[b]}</strong></div>)}</div><button onClick={()=>{setLessonComplete(true);setSession([]);setReview(false)}}>Choose another chapter</button><ReviewPagination total={session.length} page={page} onChange={setPage}/>{session.slice(page*10,page*10+10).map((x,i)=>{
    const context=x.setId?sets.get(x.setId):undefined, skill=conceptsById.get(x.concept||'');
    return <Panel key={x.id}><small>{masteryLabel(x)} · {skill?.title||x.type} · {answers[x.id]===undefined?'Skipped':answers[x.id]===x.answer?'Correct':'Incorrect'}</small>{context&&<PassageReader text={context.context} title={context.title}/>}
      {x.passage&&<PassageReader text={x.passage} title={x.passageTitle}/>}
      {context?.diagram&&<ReasoningVisual spec={context.diagram}/>}<QuestionPrompt number={page*10+i+1} text={inlineContent(x,localPYQs)?.prompt||x.prompt} math={subject==='Quantitative Aptitude'}/>
      {x.diagram&&<ReasoningVisual spec={x.diagram}/>}<AnswerComparison given={inlineContent(x,localPYQs)?.options['ABCDE'.indexOf(String(answers[x.id]))]||answers[x.id]} correct={inlineContent(x,localPYQs)?.options['ABCDE'.indexOf(String(x.answer))]||x.answer} math={subject==='Quantitative Aptitude'}/><WorkedPracticeSolution question={x} displayAnswer={inlineContent(x,localPYQs)?.options['ABCDE'.indexOf(String(x.answer))]} math={subject==='Quantitative Aptitude'} diagram={context?.solutionDiagram}/>{skill?.trap&&<p><strong>Common mistake</strong> {skill.trap}</p>}</Panel>
  })}<ReviewPagination total={session.length} page={page} onChange={setPage}/></div>;
  if(!q){
    const list=(includeEnrichment?curriculum:coreCurriculum).find(s=>s.title===subject)?.chapters||[];
    return <div className="page mastery-setup"><h1>Chapter mastery</h1><Panel>
      <div className="chapter-practice-controls">
        <SelectField label="Section" value={subject} options={optionsFrom(coreCurriculum.map(s=>s.title))} onChange={value=>{
          setSubject(value);changeChapter(coreCurriculum.find(s=>s.title===value)!.chapters[0]);
        }}/>
        <SelectField label="Chapter" value={chapter} options={optionsFrom(list.includes(chapter)?list:[...list,chapter])} onChange={changeChapter}/>
        <SelectField label="Concept" value={concept} options={optionsFrom(['All concepts (mixed)',...conceptNames])} onChange={value=>{
          setConcept(value);setQuestionType('All types');setError('');
        }}/>
        <button disabled={!count} onClick={()=>start()}>{count?'Start '+count+'-question practice':'No matching questions'}</button>
      </div>
      {!focused&&!tutorial&&<div className="mastery-summary" aria-label="Mastery practice distribution">{(['E','M','C'] as const).map(b=><div key={b}><small>{b==='E'?'E · Easy':b==='M'?'M · Moderate':'C · CET-style / exact PYQ'}</small><strong>{plannedCounts[b]}</strong></div>)}</div>}
      <p className="mastery-note">Target: 10 E / 10 M / 40 C. Counts above are the actual selected questions.</p>{plan?.reason&&<div className="mastery-availability" role="status"><strong>Available practice · {count} questions</strong><p>The full mastery mix is not yet available. Start the best available diverse set now. Difficulty labels remain unchanged; this is not a certified 60-question mastery pack.</p></div>}
      {onPrivatePYQ&&<button className="secondary" onClick={()=>onPrivatePYQ(chapter)}>Practise imported PDF PYQs · {chapter}</button>}{chapterPool.some(isPYQ)&&<button className="secondary" onClick={()=>start(true)}>Practise exact PYQs only · {chapterPool.filter(isPYQ).length} questions</button>}
      {subject==='Logical Reasoning'&&<p className="mastery-note">Verified exact PYQs ready here: {chapterPool.filter(isPYQ).length} / 30 target · Archive-only references are not counted as ready.</p>}
      <p className="mastery-note">P in selected practice: {plan?.rows.filter(exactPYQ).length||0} verified exact PYQs. {plan?.rows.filter(linkedPYQ).length||0} reconstructed questions are counted as C, not P.</p>
      <label className="mastery-note"><input type="checkbox" checked={includeLinkedPYQ} onChange={e=>setIncludeLinkedPYQ(e.target.checked)}/> Include reconstructed CET-style questions (C)</label><p className="mastery-note">{sourceReferences.filter(q=>inlineContent(q,localPYQs)).length} reconstructed questions ready to answer here · {sourceReferences.filter(q=>!inlineContent(q,localPYQs)).length} reference-only, excluded from new practice.</p><InlinePYQImport items={sourceReferences} local={localPYQs} onImport={importPYQ}/>
      <details className="mastery-pyq-links"><summary>Actual-paper practice sources</summary><p className="mastery-note">Open the provider's original page to practise reported past-paper items. Some are reconstructed; official provenance may differ. Only questions with complete in-app content are selected. Archive references alone do not count as questions.</p><ul>{(chapterPYQLinks[chapter]|| (subject==='Logical Reasoning'?lrPaperSources:[])).map(x=><li key={x.url}><a href={x.url} target="_blank" rel="noreferrer">{x.label}</a></li>)}</ul><details><summary>All paper archives</summary><ul>{(subject==='Logical Reasoning'?[...lrPaperSources,...paperSources]:paperSources).map(x=><li key={x.url}><a href={x.url} target="_blank" rel="noreferrer">{x.label}</a></li>)}</ul></details></details>
      <p className="mastery-note">{focused?'Focused drill · up to 60 matching questions.':tutorial?'Concept practice · 5–8 questions.':count+' unique questions available. No timer.'} At most two sets per detected reasoning format; different formats alternate wherever possible. Shared passages and sets remain intact, so mixed-level sets may cross difficulty bands. CET-style difficulty is an editorial estimate; P is reserved for verified exact imports. Provider-reported reconstructions are C.</p>
      <details><summary>Customize practice</summary>
        <div className="practice-config">
          <SelectField label="Question type" value={questionType} options={optionsFrom(['All types',...new Set(conceptPool.map(q=>q.type))])} onChange={setQuestionType}/>
          <SelectField label="Difficulty" value={difficulty} options={optionsFrom(['All levels','Easy','Medium','Hard'])} onChange={setDifficulty}/>
        </div>
        {subject==='Logical Reasoning'&&<label><input type="checkbox" checked={includeEnrichment} onChange={e=>{
          setIncludeEnrichment(e.target.checked);if(!e.target.checked&&extensions.has(chapter))changeChapter('Series');
        }}/> Include enrichment chapters</label>}
        <button className="secondary" onClick={()=>onCustom(chapter)}>Custom drills and passage sets</button>
      </details>
      {error&&<p role="alert">{error}</p>}
    </Panel></div>;
  }
  const statuses=session.map(x=>paletteStatus(x.id,answers,marked,visited)),set=q.setId?sets.get(q.setId):undefined,context=set?.context||q.passage;
  return <div className="cet-shell chapter-exam" aria-label="Untimed chapter practice">
    <header className="cet-shell-header"><div className="cet-brand"><img src="/prepatlas.svg" alt=""/><div><strong>MAH MBA/MMS CET</strong><small>Chapter practice</small></div></div></header>
    <div className="cet-exam-toolbar"><span>{chapter} · {Object.keys(answers).length}/{session.length} saved · E {bandCounts(session).E} / M {bandCounts(session).M} / C {bandCounts(session).C}</span><button onClick={()=>setDialog('discard')}>Discard practice</button></div>
    <div className="cet-exam-body"><div className="cet-exam-main"><div className="cet-section-tabs"><button className="active">{subject}</button></div>
    <div className="cet-question-meta"><h2>Question {index+1} / {session.length}</h2><span className="mastery-item-label" data-band={masteryBand(q)}>{masteryLabel(q)}</span></div><div className={'cet-question-content'+(context?' cet-with-context':'')} key={q.id}>
    {context&&<section className="cet-context"><strong>Directions / Information</strong><div className="cet-stimulus-text">{context}</div>{set?.diagram&&<ReasoningVisual spec={set.diagram}/>}</section>}
    <section className="cet-question">{(linkedPYQ(q)||exactPYQ(q))&&q.pyq&&<div className="mastery-note"><strong>{q.pyq.year} · {q.pyq.shift} · Q{q.pyq.questionNumber}</strong> · {exactPYQ(q)?'Verified exact paper':'Provider-reported reconstruction'} <a href={q.pyq.url} target="_blank" rel="noreferrer">Source</a></div>}
    {missingInline?<div className="mastery-availability"><strong>Question text is not available in this saved session.</strong><p>Import permitted question content below or skip this reference. No empty answer choices will be displayed.</p><InlinePYQImport items={[q]} local={localPYQs} onImport={importPYQ}/>{error&&<p role="status">{error}</p>}</div>:<>{inline?.context&&<PassageReader text={inline.context}/>}<QuestionPrompt text={examPrompt(inline?.prompt||q.prompt)} math={subject==='Quantitative Aptitude'}/></>}{q.diagram&&<ReasoningVisual spec={q.diagram}/>}
     {q.source==='tutorial-recall'&&<details><summary>Check your recall</summary><p>{q.solution}</p><small>Mark whether you recalled the answer before checking.</small></details>}
    {!missingInline&&<><AnswerChoices options={inline?.options||q.options} value={inline?inline.options['ABCDE'.indexOf(String(current))]:current} onChange={value=>setPending({id:q.id,value:inline?String.fromCharCode(65+inline.options.indexOf(String(value))):value})} math={subject==='Quantitative Aptitude'}/>{q.source!=='tutorial-recall'&&<PracticeSolution key={q.id} question={q} displayAnswer={inline?.options['ABCDE'.indexOf(String(q.answer))]} math={subject==='Quantitative Aptitude'} diagram={set?.solutionDiagram}/>}</>}</section></div>
    <footer className="cet-actions"><div><button disabled={index===0} onClick={()=>navigate(index-1)}>Previous</button><button onClick={()=>save(true)}>Mark for Review &amp; Next</button><button onClick={()=>setPending({id:q.id,value:null})}>Clear Response</button></div><button className="cet-primary" onClick={()=>save(false)}>{missingInline?'Skip unavailable question':'Save & Next'}</button></footer></div>
    <aside className="cet-palette" aria-label="Question palette"><div className="cet-candidate"><span className="cet-avatar">PA</span><strong>Candidate</strong></div><div className="cet-legend">{Object.entries(statusLabels).map(([key,label])=><div key={key}><span className={'cet-status cet-'+key}>{statuses.filter(s=>s===key).length}{key==='answeredReview'&&<i>✓</i>}</span><span>{label}</span></div>)}</div>
    <div className="cet-palette-title">{chapter}</div><div className="mastery-palette-key">E · Easy | M · Moderate | C · CET-style | P · Exact PYQ</div><div className="cet-palette-scroll"><p>Choose a question</p><div className="cet-palette-grid">{statuses.map((s,i)=><button key={session[i].id} aria-label={'Question '+(i+1)+' · '+statusLabels[s]} aria-current={index===i?'step':undefined} className={'cet-status cet-'+s+(i===index?' cet-current':'')} aria-description={masteryLabel(session[i])} onClick={()=>navigate(i)}><span>{i+1}</span><small>{isPYQ(session[i])?'P':masteryBand(session[i])||'–'}</small>{s==='answeredReview'&&<i>✓</i>}</button>)}</div></div>
    <div className="cet-palette-footer"><button className="cet-primary" disabled={!Object.keys(answers).length} onClick={()=>setDialog('submit')}>Submit</button><small>Use Save &amp; Next to record your response.</small></div></aside></div>
    <ConfirmDialog open={!!dialog} onOpenChange={v=>{if(!v)setDialog('')}} title={dialog==='discard'?'Discard practice?':'Submit practice?'} description={dialog==='discard'?'This removes the unsubmitted session.':Object.keys(answers).length+' of '+session.length+' responses saved. Only saved responses are scored.'} confirmLabel={dialog==='discard'?'Discard':'Submit'} onConfirm={()=>{if(dialog==='submit'){finish();return}if(clear()){setLessonComplete(true);setSession([]);setDialog('');onActive(false)}}}/></div>;
}
