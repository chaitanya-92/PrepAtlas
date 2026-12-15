import {useState} from 'react';
import './diagram-layout.css';
import {vennModel} from '../content/venn-model.mjs';
const names:Record<string,string>={a:'Only A',b:'Only B',c:'Only C',ab:'A ∩ B only',ac:'A ∩ C only',bc:'B ∩ C only',abc:'All three'};
const locations2:Record<string,number[]>={a:[83,109],ab:[160,109],b:[237,109]};
const locations3:Record<string,number[]>={a:[85,71],b:[235,71],c:[160,213],ab:[160,65],ac:[112,149],bc:[208,149],abc:[160,119]};
function SetRelations({prompt}:{prompt:string}){
 // Illustrate one explicitly stated premise only, not a complete necessary-conclusion proof.
 const m=prompt.match(/(?:^|[.;:]\s*)(All|No|Some)\s+([^.;?]+?)\s+are\s+(not\s+)?([^.;?]+?)(?=[.;?]|$)/i);
 if(!m)return null;
 const relation=m[1].toLowerCase(),a=m[2].trim(),b=m[4].trim(),negative=!!m[3];
 if(a.length>32||b.length>40)return null;
 return <div className="pa-diagram pa-venn"><div className="pa-diagram-heading">Premise sketch · {a} / {b}</div><svg className="pa-venn-sketch" viewBox="0 0 320 150" role="img" aria-label={m[0]}>{relation==='all'&&!negative?<><ellipse cx="160" cy="78" rx="117" ry="59" fill="var(--selected)" stroke="var(--primary)"/><ellipse cx="139" cy="82" rx="43" ry="30" fill="var(--surface)" stroke="var(--primary)" strokeWidth="1.5"/><text x="139" y="85" textAnchor="middle">A</text><text x="238" y="81">B</text></>:relation==='no'?<><circle cx="85" cy="75" r="55" fill="var(--selected)" stroke="var(--primary)"/><circle cx="235" cy="75" r="55" fill="var(--surface)" stroke="var(--primary)"/><text x="85" y="78" textAnchor="middle">A</text><text x="235" y="78" textAnchor="middle">B</text></>:<><circle cx="117" cy="75" r="61" fill="var(--selected)" stroke="var(--primary)"/><circle cx="203" cy="75" r="61" fill="none" stroke="var(--primary)"/><text x="87" y="40">A</text><text x="224" y="40">B</text>{relation==='some'&&<><circle cx={negative?96:160} cy="80" r="5" fill="var(--primary)"/><text x={negative?96:160} y="99" textAnchor="middle" fontSize="9">witness</text></>}</>}</svg><small>A = {a} · B = {b}. One premise illustration, not a proof of every conclusion. Universal statements do not assert existence.</small></div>
}
export function SetQuestionVisual({chapter,prompt,solved=false,counts,practice=false}:{practice?:boolean;chapter?:string;prompt:string;solved?:boolean;counts?:Record<string,number>}){
 const [draft,setDraft]=useState<Record<string,string>>({});
 if(chapter!=='Venn Diagrams'&&chapter!=='Syllogism')return null;
 const model=vennModel(counts?Object.entries(counts).map(([k,v])=>k+'='+v).join(', '):prompt);
 if(!model)return <SetRelations prompt={prompt}/>;
 const {triple,regions,fields,union,outside,invalid}=model,positions=triple?locations3:locations2;
 const label=(key:string)=>solved?(regions[key]??'?'):(draft[key]||'?');
 const board=<div className="pa-diagram pa-venn"><div className="pa-diagram-heading">{solved?'Solved region map':'Venn workspace'} · {triple?'Three':'Two'} sets</div><div className="pa-venn-layout"><svg viewBox={triple?'0 0 320 265':'0 0 320 210'} role="img" aria-label="Venn region map with exclusive regions"><rect x="5" y="5" width="310" height={triple?255:200} rx="8" fill="none" stroke="var(--border)"/>{triple?<><circle cx="117" cy="100" r="79" fill="#4338ca16" stroke="var(--primary)"/><circle cx="203" cy="100" r="79" fill="#64748b16" stroke="var(--muted)"/><circle cx="160" cy="174" r="79" fill="#0d948818" stroke="#0d9488"/><text x="45" y="30">A</text><text x="268" y="30">B</text><text x="245" y="238">C</text></>:<><circle cx="118" cy="102" r="77" fill="#4338ca16" stroke="var(--primary)"/><circle cx="202" cy="102" r="77" fill="#64748b16" stroke="var(--muted)"/><text x="48" y="38">A</text><text x="260" y="38">B</text></>}{Object.entries(positions).map(([key,[x,y]])=><g key={key}><text x={x} y={y} textAnchor="middle" fontWeight="600">{label(key)}</text><text x={x} y={y+14} textAnchor="middle" fontSize="8">{names[key]}</text></g>)}<text x="16" y={triple?250:194} fontSize="10">Outside: {solved?(outside??'?'):(draft.outside||'?')}</text></svg><div className="cet-set-fields"><small>Given: {Object.entries(fields).map(([k,v])=>k+'='+v).join(' · ')}</small>{solved?<><p>Union: {union??'Not determined by given counts'}</p><p>Outside: {outside??'Not determined'}</p>{invalid&&<strong className="bad">Infeasible: at least one required region is negative or overlap exceeds a set.</strong>}<small>{triple?'Triple first → exclusive pairs → exclusive singles.':'Overlap first → exclusive parts → union.'} Unknown regions stay ?.</small></>:<><div className="pa-region-fields">{[...Object.keys(positions),'outside'].map(k=><label key={k}>{names[k]||'Outside'}<input value={draft[k]||''} onChange={e=>setDraft(d=>({...d,[k]:e.target.value}))} placeholder="?" inputMode="numeric"/></label>)}</div><button type="button" className="secondary" onClick={()=>setDraft({})}>Clear regions</button></>}</div></div></div>

 if(!practice||solved)return board;
 return <details className="practice-scratch"><summary><span>Show Venn workspace</span><span>Hide Venn workspace</span></summary>{board}</details>;
}
