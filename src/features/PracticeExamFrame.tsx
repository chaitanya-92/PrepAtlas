import type {ReactNode} from 'react';
import {statusLabels,type PaletteStatus} from '../content/exam-ui.mjs';
import {ConfirmDialog} from '../shared/controls';

type Props={
  selectedName:string; subject:string; saved:number; summary:string; index:number;
  session:{id:string;label:string;band?:string;tag?:string}[]; statuses:PaletteStatus[];
  context:boolean; missingInline?:boolean; busy?:boolean; legend?:string; scoreNote?:string;
  navigate:(n:number)=>void; save:(mark:boolean)=>void; clearResponse:()=>void;
  dialog:string; setDialog:(s:string)=>void; finish:()=>void; discard:()=>void; children:ReactNode;
};
export function PracticeExamFrame({
  selectedName,subject,saved,summary,index,session,statuses,context,children,missingInline,busy,
  navigate,save,clearResponse,dialog,setDialog,finish,discard,
  legend='E · Easy | M · Moderate | C · CET-style | P · Past paper',
  scoreNote='Only saved responses are scored.'
}:Props){
  const q=session[index];
  return <div className="cet-shell chapter-exam" aria-label="Untimed chapter practice">
    <header className="cet-shell-header" style={{flexWrap:'wrap'}}>
      <div className="cet-brand"><img src="/prepatlas.svg" alt=""/><div><strong>MAH MBA/MMS CET</strong><small>Chapter practice</small></div></div>
      <nav aria-label="Question navigation" style={{display:'flex',alignItems:'center',justifyContent:'flex-end',flexWrap:'wrap',gap:6,marginLeft:'auto'}}>
        <button type="button" disabled={!!busy||index===0} onClick={()=>navigate(index-1)} title="Go to the previous question without saving a new response">← Previous</button>
        <button type="button" disabled={!!busy||(!!missingInline&&index===session.length-1)} className="cet-primary" onClick={()=>save(false)}>{missingInline?'Skip unavailable question':index===session.length-1?'Save Response':'Save & Next →'}</button>
      </nav>
    </header>
    <div className="cet-exam-toolbar"><span>{selectedName} · {saved}/{session.length} saved · {summary}</span><button disabled={busy} onClick={()=>setDialog('discard')}>Discard practice</button></div>
    <div className="cet-exam-body"><div className="cet-exam-main"><div className="cet-section-tabs"><button className="active">{subject}</button></div>
    <div className="cet-question-meta"><h2>Question {index+1} / {session.length}</h2><span className="mastery-item-label" data-band={q.band}>{q.label}</span></div><div className={'cet-question-content'+(context?' cet-with-context':'')} key={q.id}>
    {children}</div>
    <footer className="cet-actions"><div><button disabled={index===0} onClick={()=>navigate(index-1)}>Previous</button><button onClick={()=>save(true)}>Mark for Review &amp; Next</button><button onClick={()=>clearResponse()}>Clear Response</button></div><button className="cet-primary" onClick={()=>save(false)}>{missingInline?'Skip unavailable question':'Save & Next'}</button></footer></div>
    <aside className="cet-palette" aria-label="Question palette"><div className="cet-candidate"><span className="cet-avatar">PA</span><strong>Candidate</strong></div><div className="cet-legend">{Object.entries(statusLabels).map(([key,label])=><div key={key}><span className={'cet-status cet-'+key}>{statuses.filter(s=>s===key).length}{key==='answeredReview'&&<i>✓</i>}</span><span>{label}</span></div>)}</div>
    <div className="cet-palette-title">{selectedName}</div><div className="mastery-palette-key">{legend}</div><div className="cet-palette-scroll"><p>Choose a question</p><div className="cet-palette-grid">{statuses.map((s,i)=><button key={session[i].id} aria-label={'Question '+(i+1)+' · '+statusLabels[s]} aria-current={index===i?'step':undefined} className={'cet-status cet-'+s+(i===index?' cet-current':'')} aria-description={session[i].label} onClick={()=>navigate(i)}><span>{i+1}</span><small>{session[i].tag}</small>{s==='answeredReview'&&<i>✓</i>}</button>)}</div></div>
    <div className="cet-palette-footer"><button className="cet-primary" disabled={!saved||busy} onClick={()=>setDialog('submit')}>Submit</button><small>Use Save &amp; Next to record your response.</small></div></aside></div>
    <ConfirmDialog open={!!dialog} onOpenChange={v=>{if(!v)setDialog('')}} title={dialog==='discard'?'Discard practice?':'Submit practice?'} description={dialog==='discard'?'This removes the unsubmitted session.':saved+' of '+session.length+' responses saved. '+scoreNote} confirmLabel={dialog==='discard'?'Discard':'Submit'} onConfirm={()=>{if(dialog==='submit'){finish();return}discard()}}/></div>;
}
