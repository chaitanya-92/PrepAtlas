import {useState} from 'react';
import type {Question} from '../content';
import {inlineContent,type InlineBank} from '../content/inline-pyq.mjs';
export function InlinePYQImport({items,local,onImport}:{items:Question[];local:InlineBank;onImport:(raw:string)=>void}){
 const [raw,setRaw]=useState('');
 const missing=items.filter(q=>!inlineContent(q,local));
 const template=(q:Question)=>JSON.stringify({[q.id]:{prompt:'',options:['','','','',''],answer:''}},null,2);
 return <details className="mastery-pyq-links"><summary>Import PYQs for in-app practice ({missing.length} references missing question text)</summary>
 <p className="mastery-note">Import a JSON file containing question material you have permission to use. It stays in this study profile on this device. Each entry must match the source option order and key. This is not an automatic scraper.</p>
 <label>Import JSON file<input type="file" accept=".json,application/json" onChange={async e=>{const file=e.target.files?.[0];if(file&&file.size<=2_000_000)onImport(await file.text());else if(file)onImport('');e.target.value='';}}/></label>
 <details><summary>References missing inline content</summary><ul>{missing.map(q=><li key={q.id}><a href={q.pyq?.url} target="_blank" rel="noreferrer">{q.pyq?.year} {q.pyq?.shift} Q{q.pyq?.questionNumber}</a> <button type="button" className="secondary" onClick={()=>setRaw(template(q))}>Use template</button></li>)}</ul></details>
 <label>Question JSON<textarea rows={8} value={raw} onChange={e=>setRaw(e.target.value)} placeholder={'{"reference-id":{"prompt":"Question","options":["first","second","third","fourth","fifth"],"answer":"A"}}'}/></label>
 <button type="button" className="secondary" disabled={!raw.trim()} onClick={()=>onImport(raw)}>Import question content</button>
 </details>
}
