import {PracticeSolution} from './PracticeSolution';
import {useEffect,useMemo,useRef,useState} from 'react';
import {chapterExtras,concepts,curriculum,questions,questionById,questionSets,type Question} from '../content';
import {buildChapterSet,coreCurriculum,extensions,questionKey} from '../content/chapter-course';
import {ordinaryQuestions,reservedMockIds} from '../content/mock-series-bank';
import {commitResponse,examPrompt,paletteStatus,statusLabels} from '../content/exam-ui.mjs';
import {questionRefs,resolveCheckpoint,type Checkpoint} from '../content/session-checkpoint.mjs';
import {useSessionCheckpoint} from '../shared/useSessionCheckpoint';
import {ConfirmDialog,SelectField,optionsFrom} from '../shared/controls';
import {AnswerChoices,QuestionPrompt,SolutionSteps,AnswerComparison,PassageReader} from '../shared/StudyContent';
import {Panel,ReviewPagination} from '../shared/ui';
import type {Attempt} from '../shared/store';
import {ReasoningVisual} from './ReasoningVisual';
import './cet-exam-shell.css';

const mode='Untimed chapter practice';
const sets=new Map(questionSets.map(s=>[s.id,s]));
const conceptsById=new Map(concepts.map(c=>[c.id,c]));
let bank:Question[]|undefined;
function practiceBank(){
  if(!bank){
    const reserved=reservedMockIds();
    const held=new Set(questions.filter(q=>reserved.has(q.id)).map(questionKey));
    bank=[...ordinaryQuestions(questions),...chapterExtras].filter(q=>!held.has(questionKey(q)));
  }
  return bank;
}
type Props={profile:string; initialChapter?:string; recovered?:Checkpoint; attempts:Attempt[];onActive:(v:boolean)=>void;onFinish:(a:Attempt[])=>boolean;onCustom:()=>void};
export function ChapterPractice({profile,initialChapter,recovered,attempts,onActive,onFinish,onCustom}:Props){
  const [chapter,setChapter]=useState(recovered?.chapter||(initialChapter==='Number Series'?'Series':initialChapter)||'Series');
  const [subject,setSubject]=useState(curriculum.find(s=>s.chapters.includes(chapter))?.title||'Logical Reasoning');
  const [includeEnrichment,setIncludeEnrichment]=useState(extensions.has(chapter));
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
  function start(){
    const rows=buildChapterSet(practiceBank(),chapter,new Set(attempts.map(a=>a.questionId)));
    if(rows.length!==40){setError('This chapter currently has '+rows.length+' distinct eligible questions.');return}
    times.current={};setError('');setSession(rows);setId(crypto.randomUUID());setIndex(0);setPage(0);setAnswers({});setVisited({[rows[0].id]:true});setMarked({});setPending(undefined);setReview(false);submitted.current=false;onActive(true);
  }
  function navigate(next:number){setPending(undefined);setIndex(next);setVisited(v=>({...v,[session[next].id]:true}));}
  const current=pending?.id===q?.id&&pending?pending.value??undefined:q?answers[q.id]:undefined;
  function save(flag:boolean){const next=commitResponse(answers,marked,q.id,current,flag);setAnswers(next.answers);setMarked(next.marked);navigate(Math.min(index+1,session.length-1));}
  function finish(){
    if(submitted.current)return;
    flushTime.current();
    const at=new Date().toISOString();
    const records=session.map(x=>({id:crypto.randomUUID(),sessionId:id,questionId:x.id,answer:answers[x.id]??null,correct:answers[x.id]===x.answer,seconds:Math.round((times.current[x.id]||0)/1000),at,revision:false}));
    if(!onFinish(records)){setDialog('');return}
    submitted.current=true;clear(true);setDialog('');setReview(true);onActive(false);
  }
  if(review)return <div className="page"><h1>{chapter} practice review</h1><p>{session.filter(x=>answers[x.id]===x.answer).length} correct out of 40 · {40-Object.keys(answers).length} skipped</p><button onClick={()=>{setSession([]);setReview(false)}}>Choose another chapter</button><ReviewPagination total={40} page={page} onChange={setPage}/>{session.slice(page*10,page*10+10).map((x,i)=>{
    const context=x.setId?sets.get(x.setId):undefined, skill=conceptsById.get(x.concept||'');
    return <Panel key={x.id}><small>{skill?.title||x.type} · {answers[x.id]===undefined?'Skipped':answers[x.id]===x.answer?'Correct':'Incorrect'}</small>{context&&<PassageReader text={context.context} title={context.title}/>}
      {x.passage&&<PassageReader text={x.passage} title={x.passageTitle}/>}
      {context?.diagram&&<ReasoningVisual spec={context.diagram}/>}<QuestionPrompt number={page*10+i+1} text={x.prompt} math={subject==='Quantitative Aptitude'}/>
      {x.diagram&&<ReasoningVisual spec={x.diagram}/>}<AnswerComparison given={answers[x.id]} correct={x.answer} math={subject==='Quantitative Aptitude'}/><SolutionSteps text={x.solution} math={subject==='Quantitative Aptitude'}/>{skill?.trap&&<p><strong>Common mistake</strong> {skill.trap}</p>}</Panel>
  })}<ReviewPagination total={40} page={page} onChange={setPage}/></div>;
  if(!q){
    const list=(includeEnrichment?curriculum:coreCurriculum).find(s=>s.title===subject)?.chapters||[];
    return <div className="page"><h1>Chapter practice</h1><Panel><div className="practice-config"><SelectField label="Subject" value={subject} options={optionsFrom(coreCurriculum.map(s=>s.title))} onChange={v=>{setSubject(v);setChapter(coreCurriculum.find(s=>s.title===v)!.chapters[0]);setError('')}}/><SelectField label="Chapter" value={chapter} options={optionsFrom(list.includes(chapter)?list:[...list,chapter])} onChange={v=>{setChapter(v);setError('')}}/></div>
    {subject==='Logical Reasoning'&&<label><input type="checkbox" checked={includeEnrichment} onChange={e=>{setIncludeEnrichment(e.target.checked);if(!e.target.checked&&extensions.has(chapter))setChapter('Series');setError('')}}/> Include enrichment chapters</label>}
    <h2>{chapter} · 40 questions</h2><p>Questions 1–20 practise the building blocks. Questions 21–40 apply them in mixed CET-style problems. Use View solution on any question, or review all solutions after submitting.</p>
    {error&&<p role="alert">{error}</p>}<button onClick={start}>Start 40-question practice</button></Panel><button className="secondary" onClick={onCustom}>Custom drills and passage sets</button></div>;
  }
  const statuses=session.map(x=>paletteStatus(x.id,answers,marked,visited)),set=q.setId?sets.get(q.setId):undefined,context=set?.context||q.passage;
  return <div className="cet-shell chapter-exam" aria-label="Untimed chapter practice">
    <header className="cet-shell-header"><div className="cet-brand"><img src="/prepatlas.svg" alt=""/><div><strong>MAH MBA/MMS CET</strong><small>Chapter practice</small></div></div></header>
    <div className="cet-exam-toolbar"><span>{chapter}</span><button onClick={()=>setDialog('discard')}>Discard practice</button></div>
    <div className="cet-exam-body"><div className="cet-exam-main"><div className="cet-section-tabs"><button className="active">{subject}</button></div>
    <div className="cet-question-meta"><h2>Question {index+1} / 40</h2></div><div className={'cet-question-content'+(context?' cet-with-context':'')} key={q.id}>
    {context&&<section className="cet-context"><strong>Directions / Information</strong><div className="cet-stimulus-text">{context}</div>{set?.diagram&&<ReasoningVisual spec={set.diagram}/>}</section>}
    <section className="cet-question"><QuestionPrompt text={examPrompt(q.prompt)} math={subject==='Quantitative Aptitude'}/>{q.diagram&&<ReasoningVisual spec={q.diagram}/>}
    <AnswerChoices options={q.options} value={current} onChange={value=>setPending({id:q.id,value})} math={subject==='Quantitative Aptitude'}/><PracticeSolution key={q.id} question={q} math={subject==='Quantitative Aptitude'} diagram={set?.solutionDiagram}/></section></div>
    <footer className="cet-actions"><div><button disabled={index===0} onClick={()=>navigate(index-1)}>Previous</button><button onClick={()=>save(true)}>Mark for Review &amp; Next</button><button onClick={()=>setPending({id:q.id,value:null})}>Clear Response</button></div><button className="cet-primary" onClick={()=>save(false)}>Save &amp; Next</button></footer></div>
    <aside className="cet-palette" aria-label="Question palette"><div className="cet-candidate"><span className="cet-avatar">PA</span><strong>Candidate</strong></div><div className="cet-legend">{Object.entries(statusLabels).map(([key,label])=><div key={key}><span className={'cet-status cet-'+key}>{statuses.filter(s=>s===key).length}{key==='answeredReview'&&<i>✓</i>}</span><span>{label}</span></div>)}</div>
    <div className="cet-palette-title">{chapter}</div><div className="cet-palette-scroll"><p>Choose a question</p><div className="cet-palette-grid">{statuses.map((s,i)=><button key={session[i].id} aria-label={'Question '+(i+1)+' · '+statusLabels[s]} aria-current={index===i?'step':undefined} className={'cet-status cet-'+s+(i===index?' cet-current':'')} onClick={()=>navigate(i)}>{i+1}{s==='answeredReview'&&<i>✓</i>}</button>)}</div></div>
    <div className="cet-palette-footer"><button className="cet-primary" disabled={!Object.keys(answers).length} onClick={()=>setDialog('submit')}>Submit</button><small>Use Save &amp; Next to record your response.</small></div></aside></div>
    <ConfirmDialog open={!!dialog} onOpenChange={v=>{if(!v)setDialog('')}} title={dialog==='discard'?'Discard practice?':'Submit practice?'} description={dialog==='discard'?'This removes the unsubmitted session.':Object.keys(answers).length+' of 40 responses saved. Only saved responses are scored.'} confirmLabel={dialog==='discard'?'Discard':'Submit'} onConfirm={()=>{if(dialog==='submit'){finish();return}if(clear()){setSession([]);setDialog('');onActive(false)}}}/></div>;
}
