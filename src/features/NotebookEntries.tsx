import {useState} from 'react';
import {Panel} from '../shared/ui';
import {ConfirmDialog} from '../shared/controls';

const prefix='notebook-entry:';
const kinds=['Note','Formula','Shortcut','Mistake','Question'];
type Entry={title:string;kind:string;body:string};
const blank:Entry={title:'',kind:'Note',body:''};

export function NotebookEntries({notes,onSave}:{notes:Record<string,string>;onSave:(key:string,value:string|null)=>void}){
  const [editing,setEditing]=useState('');
  const [draft,setDraft]=useState<Entry>(blank);
  const [removing,setRemoving]=useState('');
  const entries=Object.entries(notes).filter(([key])=>key.startsWith(prefix)).map(([key,text])=>{
    try{
      const entry=JSON.parse(text);
      if(typeof entry?.title==='string'&&typeof entry.body==='string'&&kinds.includes(entry.kind))return {key,...entry as Entry};
    }catch{/* Imported plain text is still readable. */}
    return {key,title:'Imported note',kind:'Note',body:text};
  });
  function edit(key:string,entry:Entry){setEditing(key);setDraft(entry)}
  return <section aria-label="Personal notebook entries">
    <button className="no-print" onClick={()=>edit(prefix+crypto.randomUUID(),blank)} disabled={!!editing}>Add entry</button>
    {editing&&<form className="panel stack no-print" onSubmit={event=>{
      event.preventDefault();if(!draft.body.trim())return;
      onSave(editing,JSON.stringify({...draft,title:draft.title.trim()||draft.kind,body:draft.body.trim()}));setEditing('');
    }}>
      <label>Entry type <select value={draft.kind} onChange={e=>setDraft({...draft,kind:e.target.value})}>{kinds.map(k=><option key={k}>{k}</option>)}</select></label>
      <label>Title <input value={draft.title} onChange={e=>setDraft({...draft,title:e.target.value})}/></label>
      <label>Entry text <textarea autoFocus rows={5} required value={draft.body} onChange={e=>setDraft({...draft,body:e.target.value})}/></label>
      <div className="row"><button disabled={!draft.body.trim()}>Save entry</button><button type="button" className="secondary" onClick={()=>setEditing('')}>Cancel</button></div>
    </form>}
    {entries.map(entry=><Panel key={entry.key}><small>{entry.kind}</small><h2>{entry.title}</h2>
      <p style={{whiteSpace:'pre-wrap'}}>{entry.body}</p>
      <div className="row no-print"><button className="secondary" disabled={!!editing} onClick={()=>edit(entry.key,entry)}>Edit</button>
      <button className="secondary" onClick={()=>setRemoving(entry.key)}>Delete</button></div></Panel>)}
    <ConfirmDialog open={!!removing} onOpenChange={open=>{if(!open)setRemoving('')}} title="Delete notebook entry?"
      description="This removes the entry from this study profile." confirmLabel="Delete entry" danger
      onConfirm={()=>{onSave(removing,null);if(editing===removing)setEditing('');setRemoving('')}}/>
  </section>;
}
