import {QuestionPager} from '../shared/QuestionPager';
import {subjects,type SubjectKey} from '../content/subject-sectionals';
import {storage,scoped,activeAccount} from '../account/sync';
import {getPapers,paperMatches,usePapers} from '../content/paper-catalog';
import {PracticeExamFrame} from './PracticeExamFrame';
import {commitResponse,paletteStatus,examPrompt} from '../content/exam-ui.mjs';
import {QuestionPrompt,AnswerChoices} from '../shared/StudyContent';
import {PaperSource} from './PaperSource';
import {useEffect,useMemo,useState} from 'react';
import {Panel} from '../shared/ui';
import {curriculum} from '../content';
import {readPaperRows} from '../content/private-paper-bank';
import './private-pyq.css';
type Paper={id:string;year:number;slot:number;filename:string;pages:number;questionPages:number;provenance:string;pageText:string[];pageImages?:Record<string,string>;sha256?:string};
type Item={sourceIncomplete?:boolean;topic?:string;also?:string[];studySolution?:string;pageFirst?:boolean;recovered?:boolean;id:string;paper:string;number:number;page:number;endPage:number;chapter:string;prompt:string;options:string[];answerIndex:number|null;solution:string;raw:string;flags:string[];status:string;reviewedAnswerIndex?:number;reviewedSolution?:string;structuralReview?:{issues:string[];status:string;independentSolution:boolean};duplicateOf?:string};
type Bank={schema:string;papers:Paper[];questions:Item[]};
type Progress={answers:Record<string,number>;approved:Record<string,number>;chapters:Record<string,string>};
function hostedBank(profile:string):Bank|null{const rows=readPaperRows(profile);if(!rows.length)return null;const papers=new Map<string,Paper>();const questions=rows.map(([id,chapter,year,slot,number,page,prompt,options,a,solution])=>{const paper=year+'-s'+slot;const p=papers.get(paper)||{id:paper,year,slot,filename:paper+'.pdf',pages:0,questionPages:0,provenance:year===2023?'Provider-labelled memory-based paper':'Provider-supplied paper',pageText:[]};p.pages=Math.max(p.pages,page);p.questionPages=p.pages;p.pageText=Array.from({length:p.pages},()=> 'Original page image is not included in the hosted reviewed subset.');papers.set(paper,p);return {id,paper,number,page,endPage:page,chapter,prompt,options,answerIndex:a,solution,raw:prompt,flags:[],status:'solved-review',reviewedAnswerIndex:a,reviewedSolution:solution}});return {schema:'prepatlas-private-pyq-v1',papers:[...papers.values()],questions};}
const emptyProgress=():Progress=>({answers:{},approved:{},chapters:{}});
const key=(profile:string)=>'private-pyq-v1:'+profile;
function db():Promise<IDBDatabase>{return new Promise((resolve,reject)=>{const r=indexedDB.open('prepatlas-private-pyq',1);r.onupgradeneeded=()=>r.result.createObjectStore('local');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}
async function load<T>(k:string):Promise<T|undefined>{
 if(activeAccount()&&k.endsWith(':progress'))return JSON.parse(storage.getItem(k)||'null')??undefined;
 k=scoped(k);
 const d=await db();try{return await new Promise<T|undefined>((resolve,reject)=>{const r=d.transaction('local').objectStore('local').get(k);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}finally{d.close()}}
async function save(k:string,v:unknown){
 if(activeAccount()&&k.endsWith(':progress')){storage.setItem(k,JSON.stringify(v));return}
 k=scoped(k);
 const d=await db();try{await new Promise<void>((resolve,reject)=>{const t=d.transaction('local','readwrite');t.objectStore('local').put(v,k);t.oncomplete=()=>resolve();t.onerror=()=>reject(t.error);t.onabort=()=>reject(t.error)})}finally{d.close()}}
const str=(x:unknown):x is string=>typeof x==='string';
function validate(v:unknown):Bank{
 const b=v as Bank;
 if(!b||b.schema!=='prepatlas-private-pyq-v1'||!Array.isArray(b.papers)||!Array.isArray(b.questions)||b.papers.length>100||b.questions.length>30000)throw Error('Unsupported private PYQ bank.');
 const papers=new Map<string,Paper>();
 for(const p of b.papers){if(!p||!str(p.id)||papers.has(p.id)||!Number.isInteger(p.year)||!Number.isInteger(p.slot)||!str(p.filename)||!str(p.provenance)||!Number.isInteger(p.pages)||!Array.isArray(p.pageText)||p.pageText.length!==p.pages||!p.pageText.every(str))throw Error('Invalid source paper.');if(p.pageImages!==undefined){if(!p.pageImages||typeof p.pageImages!=='object'||Array.isArray(p.pageImages))throw Error('Invalid page images');for(const [n,image] of Object.entries(p.pageImages)){if(!/^\d+$/.test(n)||Number(n)<1||Number(n)>p.pages||typeof image!=='string'||image.length>2_000_000||!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(image))throw Error('Invalid embedded source image');}}papers.set(p.id,p);}
 const ids=new Set<string>();
 for(const q of b.questions){const p=papers.get(q?.paper);if(!p||!str(q.id)||ids.has(q.id)||!Number.isInteger(q.number)||!Number.isInteger(q.page)||q.page<1||q.page>p.pages||!Number.isInteger(q.endPage)||q.endPage<q.page||q.endPage>p.pages||!str(q.chapter)||!str(q.prompt)||!str(q.raw)||!str(q.solution)||!Array.isArray(q.options)||!q.options.every(str)||!Array.isArray(q.flags)||!q.flags.every(str)||!str(q.status)||!(q.answerIndex===null||Number.isInteger(q.answerIndex)&&q.answerIndex>=0&&q.answerIndex<q.options.length))throw Error('Invalid question: '+q?.id);if(q.also!=null&&(!Array.isArray(q.also)||!q.also.every(str)))throw Error('Invalid chapter tags');if(q.structuralReview&&(!Array.isArray(q.structuralReview.issues)||!q.structuralReview.issues.every(str)))throw Error('Invalid audit data');ids.add(q.id);}
 return b;
}
// Later year packs are merged. Never silently change the meaning of an already saved option index.
function mergeBanks(old:Bank|null,incoming:Bank):Bank{
 if(!old)return incoming;
 const papers=new Map(old.papers.map(p=>[p.id,p])),questions=new Map(old.questions.map(q=>[q.id,q]));
 for(const p of incoming.papers){const prev=papers.get(p.id);if(prev&&(prev.filename!==p.filename||(prev.sha256&&p.sha256&&prev.sha256!==p.sha256)))throw Error('Conflicting paper identity: '+p.id);papers.set(p.id,{...prev,...p,pageImages:{...prev?.pageImages,...p.pageImages}});}
 for(const q of incoming.questions){const prev=questions.get(q.id);if(prev&&(prev.paper!==q.paper||prev.number!==q.number||JSON.stringify(prev.options)!==JSON.stringify(q.options)||prev.prompt!==q.prompt))throw Error('Changed question identity or options: '+q.id);questions.set(q.id,prev?.status==='solved-review'&&q.status!=='solved-review'?{...q,reviewedAnswerIndex:prev.reviewedAnswerIndex,reviewedSolution:prev.reviewedSolution,status:prev.status}:q);}
 return validate({schema:incoming.schema,papers:[...papers.values()],questions:[...questions.values()]});
}
const letters='ABCDE';
function validChoices(q:Item){return q.options.length===5&&q.options.every(x=>x.trim())&&new Set(q.options.map(x=>x.trim().toLowerCase())).size===5&&!q.options.every((x,i)=>x.trim().toUpperCase()===letters[i])&&!q.options.some(x=>/\n\s*(?:Q\s*\d+|Question\s+\d+)/i.test(x));}
function reviewed(q:Item,p:Progress){if(q.sourceIncomplete)return undefined;const a=p.approved[q.id]??(q.status==='solved-review'?q.reviewedAnswerIndex:undefined);return validChoices(q)&&Number.isInteger(a)&&a!>=0&&a!<5?a:undefined;}

export function PrivatePYQ({profile,initialChapter,initialTopic,initialYear,onBack,exam=false,lrSlot,slotSubject='LR'}:{slotSubject?:SubjectKey;lrSlot?:string;exam?:boolean;profile:string;initialChapter?:string;initialTopic?:string;initialYear?:string;onBack?:()=>void}){
 const catalog=usePapers();
 const slotTitle=subjects[slotSubject];
 const lrCategories=useMemo(()=>new Set(curriculum.find(s=>s.title===slotTitle)!.chapters),[slotTitle]);
 const [topic,setTopic]=useState(initialTopic||'');
 const [unanswered,setUnanswered]=useState(false);
 const [retry,setRetry]=useState(0);
 const [remoteError,setRemoteError]=useState('');
 const [localBank,setLocalBank]=useState<Bank>();
 const [cloud,setCloud]=useState<Bank>();
 // Preserve local-only papers and local images without persisting remote text into IndexedDB.
 const bank=useMemo(()=>{
  if(!cloud)return localBank||hostedBank(profile);
  if(!localBank)return cloud;
  const ids=new Set(cloud.questions.map(q=>q.id));
  const papers=new Map(localBank.papers.map(p=>[p.id,p]));
  for(const p of cloud.papers){const local=papers.get(p.id);if(!local||local.sha256!==p.sha256)papers.set(p.id,p)}
  return {...cloud,papers:[...papers.values()],questions:[...cloud.questions,...localBank.questions.filter(q=>!ids.has(q.id))]};
 },[cloud,localBank,profile]);
 const [progress,setProgress]=useState<Progress>(emptyProgress),[loading,setLoading]=useState(true),[error,setError]=useState(''),[year,setYear]=useState(initialYear||'All years'),[paper,setPaper]=useState(lrSlot||'All slots'),[chapter,setChapter]=useState(initialChapter&&initialChapter!=='All LR chapters'?initialChapter:'All chapters'),[mode,setMode]=useState('All PYQs'),[index,setIndex]=useState(0),[show,setShow]=useState(false),[source,setSource]=useState(false),[pdf,setPdf]=useState<{paper:string;url:string}|null>(null),[page,setPage]=useState(1),[manual,setManual]=useState(''),[busy,setBusy]=useState(false);
 useEffect(()=>{
  if(catalog.loading)return;
  const ctl=new AbortController();
  setLoading(true);setRemoteError('');
  async function loadAll(){
   try{
    const [local,p]=await Promise.all([load<Bank>(key(profile)),load<Progress>(key(profile)+':progress')]);
    if(ctl.signal.aborted)return;
    if(local)setLocalBank(validate(local));
    if(p)setProgress({...emptyProgress(),...p});
   }catch{if(!ctl.signal.aborted)setError('Local progress could not be read.')}
   if(!catalog.papers.length||ctl.signal.aborted)return;
   const years=Array.from(new Set(catalog.papers.map(p=>p.year)))
     .filter(y=>!exam||!initialYear||initialYear==='All years'||String(y)===initialYear);
   const parts=await Promise.all(years.map(year=>getPapers<Item[]>('?year='+year,ctl.signal)));
   if(ctl.signal.aborted)return;
   const papers=catalog.papers.map(p=>({...p,pageText:Array<string>(p.pages).fill('')}));
   const questions=parts.flat();
   if(questions.length!==catalog.items.filter(x=>years.includes(Number(x.paper.slice(0,4)))).length)throw Error('The question bank changed. Reopen Practice to refresh it.');
   setCloud(validate({schema:'prepatlas-private-pyq-v1',papers,questions}));
  }
  loadAll().catch(e=>{if(!ctl.signal.aborted)setRemoteError(String(e.message))}).finally(()=>{if(!ctl.signal.aborted)setLoading(false)});
  return ()=>ctl.abort();
 },[catalog,profile,retry,exam,initialYear]);
 // A local, user-opened installer transfers the archive directly between browser windows.
 // No data is sent to Vercel. The nonce, opener identity and opaque local-file origin must all match.
 useEffect(()=>{
  if(exam||loading||!window.opener)return;
  const opener=window.opener as Window,nonce=new URLSearchParams(location.hash.slice(1)).get('private-pyq-setup');
  if(!nonce||!/^[a-f0-9]{32}$/.test(nonce))return;
  let received=false;
  const receive=async(e:MessageEvent)=>{
   if(received||e.source!==opener||e.origin!=='null'||e.data?.type!=='prep-pyq-install'||e.data?.nonce!==nonce)return;
   received=true;setBusy(true);setError('');
   try{
    if(typeof e.data.archive!=='string'||e.data.archive.length>180_000_000)throw Error('Invalid archive size');
    const latest=await load<Bank>(key(profile));
    const b=mergeBanks(latest?validate(latest):null,validate(JSON.parse(e.data.archive)));
    await save(key(profile),b);setLocalBank(b);setYear('All years');setPaper('All slots');setMode(b.questions.some(q=>reviewed(q,progress)!==undefined)?'Reviewed only':'All PYQs');reset();
    setError('Private PYQ bank installed: '+b.papers.length+' papers and '+b.questions.length+' extracted questions.');
    opener.postMessage({type:'prep-pyq-installed',nonce,papers:b.papers.length,questions:b.questions.length},'*');
    history.replaceState(history.state,'',location.pathname+location.search);
   }catch(err){setError(String(err));opener.postMessage({type:'prep-pyq-error',nonce,message:String(err)},'*');}
   finally{setBusy(false)}
  };
  window.addEventListener('message',receive);
  opener.postMessage({type:'prep-pyq-ready',nonce},'*');
  return()=>window.removeEventListener('message',receive);
 },[loading,profile]);
 useEffect(()=>()=>{if(pdf)URL.revokeObjectURL(pdf.url)},[pdf]);
 const paperMap=useMemo(()=>new Map(bank?.papers.map(p=>[p.id,p])||[]),[bank]);
 const chapters=useMemo(()=>['All chapters',...new Set([...curriculum.flatMap(s=>s.chapters),...(bank?.questions.map(q=>q.chapter)||[])])],[bank]);
 const eligible=useMemo(()=>{const seen=new Set<string>();return (bank?.questions||[]).filter(q=>{const p=paperMap.get(q.paper);if(!p||(lrSlot&&!lrCategories.has(q.chapter))||(unanswered&&progress.answers[q.id]!==undefined)||(year!=='All years'&&String(p.year)!==year)||(paper!=='All slots'&&q.paper!==paper)||(chapter!=='All chapters'&&!paperMatches({...q,chapter:progress.chapters[q.id]||q.chapter},chapter,topic))||(mode==='Reviewed only'&&reviewed(q,progress)===undefined)||(mode==='Self-practice'&&reviewed(q,progress)!==undefined))return false;const signature=JSON.stringify([q.prompt.replace(/\s+/g,' ').trim().toLowerCase(),q.options.map(x=>x.trim().toLowerCase()).sort()]);if(mode==='Reviewed only'&&seen.has(signature))return false;seen.add(signature);return true;})},[bank,paperMap,year,paper,chapter,mode,progress,topic,unanswered,lrSlot,lrCategories]);
 const q=eligible[Math.min(index,Math.max(0,eligible.length-1))],p=q?paperMap.get(q.paper):undefined;
 const correct=q?reviewed(q,progress):undefined,answer=q?progress.answers[q.id]:undefined;
 const topics=useMemo(()=>Array.from(new Set((bank?.questions||[]).flatMap(x=>{
  const parts=x.chapter===chapter&&x.topic?[x.topic]:[];
  for(const tag of x.also||[]){
   const [parent,part]=tag.split('::');
   if(parent===chapter&&part)parts.push(part);
  }
  return parts;
 }))).sort(),[bank,chapter]);
 const remote=!!p&&!!cloud?.papers.some(x=>x.id===p.id);
 const scan=!!q&&(q.pageFirst||!q.prompt||!q.options.length);
 const options=q?.options.length?q.options:scan?['A','B','C','D','E']:[];
 const originalPage=source?page:q?.page||1;
 const scored=eligible.filter(x=>reviewed(x,progress)!==undefined&&progress.answers[x.id]!==undefined),right=scored.filter(x=>progress.answers[x.id]===reviewed(x,progress)).length;
 function reset(){setIndex(0);setShow(false);setSource(false);setManual('')}
 function move(n:number){setIndex(Math.max(0,Math.min(eligible.length-1,n)));requestAnimationFrame(()=>document.querySelector('.private-pyq .paper-progress strong')?.scrollIntoView({block:'start'}));setShow(false);setSource(false);setManual('')}
 async function update(next:Progress){setBusy(true);if(unanswered){setShow(false);setSource(false);setManual('');setIndex(i=>Math.max(0,Math.min(i,eligible.length-2)))}try{await save(key(profile)+':progress',next);setProgress(next);setError('')}catch(e){setError('Could not save progress: '+String(e))}finally{setBusy(false)}}
 async function importBank(file:File){setBusy(true);setError('');try{if(file.size>180_000_000)throw Error('Bank exceeds 180 MB. Import individual year packs.');const b=mergeBanks(localBank||null,validate(JSON.parse(await file.text())));await save(key(profile),b);setLocalBank(b);setYear('All years');setPaper('All slots');setMode(b.questions.some(q=>reviewed(q,progress)!==undefined)?'Reviewed only':'All PYQs');reset();setError('Imported '+b.papers.length+' papers and '+b.questions.length+' extracted questions.')}catch(e){setError(String(e))}finally{setBusy(false)}}
 function openSource(){if(q){setPage(q.page);setSource(true)}}
 const count=bank?.questions.filter(x=>reviewed(x,progress)!==undefined).length||0;
 if(exam&&onBack){
  if(loading||remoteError||!eligible.length)return <div className="page">
    <h1>{topic||chapter} · PYQs</h1>
    <p role="status">{loading?'Loading past papers…':remoteError||'No past papers available for this selection.'}</p>
    {remoteError&&<button onClick={()=>setRetry(n=>n+1)}>Retry</button>}
    <button className="secondary" onClick={onBack}>{lrSlot?'Back to sectionals':'Back to chapter practice'}</button>
  </div>;
  return <PaperExam rows={eligible} papers={paperMap} subject={slotTitle} title={lrSlot?slotTitle+' · '+paperMap.get(lrSlot)?.year+' · Slot '+paperMap.get(lrSlot)?.slot:(topic||chapter)+(year==='All years'?'':' · '+year)}
    remoteIds={new Set(cloud?.papers.map(p=>p.id))} progress={progress} onBack={onBack}
    draftKey={JSON.stringify([key(profile),'exam',chapter,topic,year,...(lrSlot?[lrSlot]:[]),...(slotSubject==="LR"?[]:[slotSubject])])}
    store={answers=>save(key(profile)+':progress',{...progress,answers:{...progress.answers,...answers}})}/>;
 }
 return <div className="page private-pyq"><div className="row"><h1>{onBack?(topic||chapter)+' · PYQs':'PYQ library'}</h1>{onBack&&<button className="secondary" onClick={onBack}>Back to chapter practice</button>}</div><p className="pyq-subtitle">Provider papers may be memory-based. Archive progress is separate from scored chapter sessions.</p>
 {(remoteError||catalog.warning)&&<p role="alert">{remoteError||catalog.warning} {remoteError&&<button onClick={()=>setRetry(n=>n+1)}>Retry</button>}</p>}{!onBack&&<Panel className="pyq-import-panel"><div className="pyq-import-header"><div><h2>Your PYQ bank</h2><p className="pyq-subtitle">Original pages open on demand.</p></div><details><summary>Local archive maintenance</summary><label className="pyq-file-button">Add local archive<input aria-label="Import private PYQ bank (.json)" disabled={busy||loading} type="file" accept=".json,application/json" onChange={e=>{const f=e.target.files?.[0];if(f)void importBank(f);e.target.value=''}}/></label></details></div>{bank&&<div className="pyq-bank-stats"><div><small>Papers</small><strong>{bank.papers.length}</strong></div><div><small>Extracted questions</small><strong>{bank.questions.length}</strong></div><div><small>Reviewed for scoring</small><strong>{count}</strong></div></div>}{error&&<p role="status">{error}</p>}<details><summary>Archive information</summary><p className="mastery-note">Signed-in answers sync with your account. Imported source files stay on this device. Additional JSON files merge into the archive while retaining answers; conflicting records are rejected. Review incomplete records before scoring. Memory-based papers are not official exact-paper certification.</p></details></Panel>}
 {loading?<p>Loading your question bank…</p>:!bank?<Panel><p>No reviewed papers are available for this profile yet.</p></Panel>:<>
 <Panel><div className="private-pyq-filters"><label>Year<select value={year} onChange={e=>{setYear(e.target.value);setPaper('All slots');reset()}}>{['All years',...Array.from(new Set(bank.papers.map(x=>String(x.year)))).sort().reverse()].map(x=><option key={x}>{x}</option>)}</select></label><label>Paper<select value={paper} onChange={e=>{setPaper(e.target.value);reset()}}><option>All slots</option>{bank.papers.filter(x=>year==='All years'||String(x.year)===year).map(x=><option key={x.id} value={x.id}>{x.year} · Slot {x.slot}</option>)}</select></label><label>Category<select value={chapter} onChange={e=>{setChapter(e.target.value);setTopic('');reset()}}>{chapters.map(x=><option key={x}>{x}</option>)}</select></label>{topics.length>0&&<label>Chapter<select value={topic} onChange={e=>{setTopic(e.target.value);reset()}}><option value="">All topics</option>{topics.map(t=><option key={t}>{t}</option>)}</select></label>}<label>Mode<select value={mode} onChange={e=>{setMode(e.target.value);reset()}}><option>Reviewed only</option><option>Self-practice</option><option>All PYQs</option></select></label></div><div className="paper-progress"><span>{eligible.length} questions · {eligible.filter(x=>progress.answers[x.id]!==undefined).length} answered{scored.length>0&&' · '+right+'/'+scored.length+' correct on reviewed items'}</span><button className="secondary" aria-pressed={unanswered} onClick={()=>{setUnanswered(!unanswered);reset()}}>{unanswered?'Show all questions':'Unanswered only'}</button></div><details><summary>Chapter coverage and review progress</summary><div className="private-pyq-coverage">{curriculum.map(section=><div key={section.title}><h3>{section.title}</h3>{section.chapters.map(ch=>{const items=bank.questions.filter(x=>paperMatches({...x,chapter:progress.chapters[x.id]||x.chapter},ch)),ready=items.filter(x=>reviewed(x,progress)!==undefined);return <div className="row" key={ch}><span>{ch}</span><span>{ready.length} reviewed / {items.length} candidates</span></div>})}</div>)}</div></details></Panel>
 {!q||!p?<Panel>{unanswered?'No unanswered questions in this selection.':'No matches. Try another year or choose All PYQs.'}</Panel>:<Panel><div className="paper-progress"><strong>Question {Math.min(index+1,eligible.length)} / {eligible.length}</strong><small>{p.year} · Slot {p.slot} · Q{q.number} · PDF p. {q.page}</small></div><QuestionPager key={index} index={Math.min(index,eligible.length-1)} total={eligible.length} move={move} busy={busy} answered={i=>progress.answers[eligible[i].id]!==undefined}/>{correct===undefined&&<p className="mastery-note">Self-practice · excluded from scores</p>}
 {!scan&&<div className="private-pyq-text">{q.prompt.trim().replace(/^[.]\s+/, '')}</div>}{(scan||source)&&<div className="paper-original">
 <div className="paper-progress"><strong>Find Q{q.number} on page {q.page}</strong><div className="row"><button className="secondary" disabled={originalPage<=1} onClick={()=>{setPage(originalPage-1);setSource(true)}}>Previous page</button><span>{originalPage} / {p.pages}</span><button className="secondary" disabled={originalPage>=p.pages} onClick={()=>{setPage(originalPage+1);setSource(true)}}>Next page</button></div></div>
 <PaperSource key={p.id+'-'+originalPage} paper={p.id} page={originalPage} text={p.pageText[originalPage-1]} localImage={p.pageImages?.[originalPage]} remote={remote}/>
 </div>}{scan&&q.prompt&&<details open={!remote&&!p.pageImages?.[q.page]}><summary>Extracted question</summary><div className="private-pyq-text">{q.prompt}</div></details>}{options.length>0&&<fieldset className="private-pyq-choices" disabled={busy}><legend>{scan?'Select the option shown on the page':'Choose your answer'}</legend>{options.map((o,i)=><label key={i}><input type="radio" name={'pyq-'+q.id} checked={answer===i} onChange={()=>void update({...progress,answers:{...progress.answers,[q.id]:i}})}/><span>{letters[i]||String(i+1)}{!scan&&'. '+o}</span></label>)}</fieldset>}
 <div className="row" style={{flexWrap:'wrap'}}><button className="secondary" onClick={()=>setShow(!show)}>{show?'Hide solution':'View solution'}</button><button className="secondary" onClick={()=>source?setSource(false):openSource()}>{source?(scan?'Reset page':'Hide original page'):scan?'Source details':'View original page / diagrams'}</button><button className="secondary" disabled={busy||answer===undefined} onClick={()=>{const a={...progress.answers};delete a[q.id];void update({...progress,answers:a})}}>Clear answer</button></div>
 {show&&<div className="private-pyq-text"><strong>{correct===undefined?'No reviewed key — do not score':(answer===undefined?'Reviewed answer':answer===correct?'Correct':'Incorrect')+': '+letters[correct]+' · '+q.options[correct]}</strong>{correct!==undefined&&q.reviewedSolution&&<p>{q.reviewedSolution}</p>}{correct===undefined&&q.studySolution&&<p>{q.studySolution}</p>}{correct===undefined&&q.answerIndex!==null&&<p>Automatically extracted provider key (unverified): {letters[q.answerIndex]}</p>}{q.solution&&<details><summary>Extracted source solution (check alignment)</summary><div className="private-pyq-text">{q.solution}</div></details>}</div>}
 {(q.flags.length>0||!!q.structuralReview?.issues.length)&&<details><summary>Extraction and structural checks</summary><ul>{[...new Set([...q.flags,...q.structuralReview?.issues||[]])].map((x,i)=><li key={i}>{x}</li>)}</ul>{q.duplicateOf&&<p>Potential duplicate: {q.duplicateOf}</p>}</details>}
 {source&&<div className="private-pyq-source"><h3>{p.filename}</h3><label>Attach this original PDF to inspect diagrams<input type="file" accept=".pdf,application/pdf" onChange={e=>{const f=e.target.files?.[0];if(f){if(f.name!==p.filename){setError('Select the matching original PDF: '+p.filename);return}setPdf({paper:p.id,url:URL.createObjectURL(f)})}}}/></label>{pdf?.paper===p.id&&<><a href={pdf.url+'#page='+page} target="_blank" rel="noreferrer">Open PDF at this page</a><iframe title="Original local PDF" src={pdf.url+'#page='+page}/></>}<details><summary>Raw question extraction</summary><div className="private-pyq-text">{q.raw}</div></details></div>}
 <details><summary>Review / correct chapter and approve answer</summary><p>Compare the original PDF, shared context and options before approving. Do not approve an image-dependent or incomplete text extraction.</p><label>Chapter<select value={progress.chapters[q.id]||q.chapter} disabled={busy} onChange={e=>void update({...progress,chapters:{...progress.chapters,[q.id]:e.target.value}})}>{chapters.filter(x=>x!=='All chapters').map(x=><option key={x}>{x}</option>)}</select></label><label>Reviewed answer<select value={manual} onChange={e=>setManual(e.target.value)}><option value="">Choose after checking source</option>{q.options.map((x,i)=><option key={i} value={i}>{letters[i]} · {x.slice(0,120)}</option>)}</select></label><button disabled={busy||manual===''||!validChoices(q)} onClick={()=>{if(window.confirm('Confirm the complete question, context, options and correct answer were reviewed?'))void update({...progress,approved:{...progress.approved,[q.id]:Number(manual)}})}}>Approve for local scoring</button></details>
 <QuestionPager key={"bottom"+index} index={Math.min(index,eligible.length-1)} total={eligible.length} move={move} busy={busy} answered={i=>progress.answers[eligible[i].id]!==undefined}/></Panel>}
 </>}</div>
}

type Draft={
 index:number; answers:Record<string,string|number>; marked:Record<string,boolean>; visited:Record<string,boolean>;
};
function paperDraft(name:string,rows:Item[],signature:string):Draft{
 try{
  const d=JSON.parse(storage.getItem(name)||'null');
  if(d?.signature===signature&&Number.isInteger(d.index)&&rows[d.index]&&d.answers&&d.marked&&d.visited)return d;
 }catch{/* A browser can disable local storage. */}
 return {index:0,answers:{},marked:{},visited:{[rows[0].id]:true}};
}
function PaperExam({rows,papers,title,subject,remoteIds,progress,onBack,store,draftKey}:{
 rows:Item[];papers:Map<string,Paper>;title:string;subject:string;remoteIds:Set<string>;progress:Progress;
 onBack:()=>void;store:(answers:Record<string,number>)=>Promise<void>;draftKey:string;
}){
 const signature=useMemo(()=>JSON.stringify(rows.map(x=>x.id)),[rows]);
 const [draft,setDraft]=useState(()=>paperDraft(draftKey,rows,signature));
 const {index,answers,marked,visited}=draft;
 const [pending,setPending]=useState<number|null>();
 const [dialog,setDialog]=useState('');
 const [done,setDone]=useState(false);
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState('');
 const [page,setPage]=useState<number>();
 const [show,setShow]=useState(false);
 const q=rows[index],p=papers.get(q.paper)!;
 const correct=reviewed(q,progress);
 const choice=pending===undefined?answers[q.id]:pending;
 const readable=[4,5].includes(q.options.length)&&q.options.every(o=>o.trim())&&new Set(q.options).size===q.options.length;
 const scan=!!q.sourceIncomplete||!!q.pageFirst||!q.prompt.trim()||!readable;
 const options=scan?Array.from({length:readable?q.options.length:5},(_,i)=>'Option '+letters[i]+' on paper'):q.options;
 const pageNo=page??q.page;
 const answered=rows.filter(x=>answers[x.id]!==undefined);
 const scored=answered.filter(x=>reviewed(x,progress)!==undefined);
 const right=scored.filter(x=>answers[x.id]===reviewed(x,progress)).length;
 const pool=rows.filter(x=>reviewed(x,progress)!==undefined).length;

 function move(n:number,changes:Partial<Draft>={}){
  const next={...draft,...changes,index:n,visited:{...visited,[rows[n].id]:true}};
  setDraft(next);setPending(undefined);setPage(undefined);setShow(false);
  try{storage.setItem(draftKey,JSON.stringify({...next,signature}));setError('')}
  catch{setError('This browser cannot keep a draft after a reload.')}
 }
 function record(flag:boolean){
  move(Math.min(index+1,rows.length-1),commitResponse(answers,marked,q.id,choice,flag));
 }
 function clearDraft(){try{storage.removeItem(draftKey)}catch{/* Storage disabled */}}
 async function finish(){
  if(busy)return;
  setDialog('');setBusy(true);
  try{
   await store(Object.fromEntries(answered.map(x=>[x.id,Number(answers[x.id])])));
   clearDraft();setDone(true);
  }catch{setError('Could not save these responses. Your practice is still open. Please retry.')}
  finally{setBusy(false)}
 }
 if(done)return <div className="page" style={{height:'100%',overflow:'auto'}}>
  <h1>{title} · PYQ review</h1>
  <p>{right} of {scored.length} reviewed answers correct · {answered.length-scored.length} self-practice · {rows.length-answered.length} skipped</p>
  <button onClick={onBack}>Back to practice</button>
  {answered.map(x=>{
   const k=reviewed(x,progress),a=Number(answers[x.id]);
   return <Panel key={x.id}>
    <strong>{x.paper} · Q{x.number} · {k===undefined?'Self-practice':k===a?'Correct':'Incorrect'}</strong>
    <p>{x.prompt||'See the original page.'}</p>
    <p>Your response {letters[a]} {x.options[a]} {k!==undefined&&' · Answer '+letters[k]+' '+x.options[k]}</p>
    {k!==undefined?<p>{x.reviewedSolution}</p>:<p>{x.studySolution||'No reviewed key. Excluded from scoring.'}</p>}
   </Panel>;
  })}
 </div>;
 return <PracticeExamFrame selectedName={title} subject={subject} saved={answered.length}
   summary={'PYQs · '+pool+' scored · '+(rows.length-pool)+' self-practice'} index={index}
   session={rows.map(x=>({id:x.id,tag:'P',band:'C',label:'P · '+papers.get(x.paper)!.year+' Slot '+papers.get(x.paper)!.slot+' Q'+x.number}))}
   statuses={rows.map(x=>paletteStatus(x.id,answers,marked,visited))} context={scan||page!==undefined}
   legend="P · Past paper" scoreNote="Only reviewed answers count towards your score. Other responses are saved as self-practice."
   missingInline={!!q.sourceIncomplete} navigate={n=>move(n,pending===undefined?{}:commitResponse(answers,marked,q.id,choice,!!marked[q.id]))} save={record} clearResponse={()=>setPending(null)} busy={busy}
   dialog={dialog} setDialog={setDialog} finish={finish} discard={()=>{clearDraft();onBack()}}>
  {(scan||page!==undefined)&&<section className="cet-context paper-page">
    <strong>Original paper · Q{q.number} on page {q.page}</strong>
    <div className="paper-tools">
     <button disabled={pageNo===1} onClick={()=>setPage(pageNo-1)}>Previous page</button>
     <span>{pageNo} / {p.pages}</span>
     <button disabled={pageNo===p.pages} onClick={()=>setPage(pageNo+1)}>Next page</button>
     {pageNo!==q.page&&<button onClick={()=>setPage(q.page)}>Return to Q{q.number}</button>}
    </div>
    <PaperSource key={p.id+'-'+pageNo} paper={p.id} page={pageNo} text={p.pageText[pageNo-1]} localImage={p.pageImages?.[pageNo]} remote={remoteIds.has(p.id)}/>
  </section>}
  <section className="cet-question">
   {error&&<p role="alert">{error}</p>}
   <div className="paper-tools">
    <strong>{correct===undefined?'Self-practice · unscored':'Reviewed key · scored'}</strong>
    {!scan&&<button aria-expanded={page!==undefined} onClick={()=>setPage(page===undefined?q.page:undefined)}>{page===undefined?'View original page':'Hide original page'}</button>}
   </div>
   {q.sourceIncomplete?<p role="status">{q.studySolution||'The source question is incomplete. Skip this question.'}</p>:<QuestionPrompt text={scan?'Choose your answer for Q'+q.number+' from the original paper.':examPrompt(q.prompt)}/>}
   {scan&&q.prompt&&<details><summary>Extracted text</summary><p>{q.prompt}</p>{q.options.map((o,i)=><p key={i}>{letters[i]} · {o}</p>)}</details>}
   {!q.sourceIncomplete&&<AnswerChoices options={options} value={typeof choice==='number'?options[choice]:undefined} onChange={v=>setPending(options.indexOf(v))}/>}
   {!q.sourceIncomplete&&<div className="paper-tools"><button aria-expanded={show} onClick={()=>setShow(!show)}>{show?'Hide solution':'View solution'}</button></div>}
   {show&&<div className="paper-solution">
    {correct!==undefined?<><strong>Answer {letters[correct]} · {q.options[correct]}</strong><p>{q.reviewedSolution}</p></>:
      <><strong>No reviewed answer key. Excluded from scoring.</strong>
       {q.studySolution&&<p>{q.studySolution}</p>}
       {q.answerIndex!==null&&<p>Unverified provider key · {letters[q.answerIndex]}</p>}
       {q.solution&&<details><summary>Unverified source solution</summary>{q.solution}</details>}</>}
   </div>}
  </section>
 </PracticeExamFrame>;
}
