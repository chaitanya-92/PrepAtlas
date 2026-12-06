import {useState,useRef} from 'react';
import type {ReactNode} from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {validProfile} from '../content/profile-sessions.mjs';

export function MathText({text}:{text:string}){
 const pattern=/(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\$[^$\n]+?\$)/g;
 return <>{text.split(pattern).map((part,i)=>{
 const display=part.startsWith('$$')||part.startsWith('\\[');
 const delimited=display||part.startsWith('\\(')||(part.startsWith('$')&&part.endsWith('$')&&part.length>2);
 if(!delimited)return part;
 const source=part.slice(display||part.startsWith('\\(')?2:1,display||part.startsWith('\\(')?-2:-1);
 try{return <span key={i} className={display?'sc-math-display':'sc-math-inline'} dangerouslySetInnerHTML={{__html:katex.renderToString(source,{displayMode:display,throwOnError:true,trust:false,strict:'warn',maxExpand:1000,maxSize:20,output:'htmlAndMathml'})}}/>}catch{return <span key={i} title="Formula requires editorial review">{part}</span>}
 })}</>
}
type Mark={start:number;end:number};
function readMarks(key:string,total:number):Mark[]{try{const data=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(data)?data.filter((x:Mark)=>Number.isInteger(x?.start)&&Number.isInteger(x?.end)&&x.start>=0&&x.end>x.start&&x.end<=total):[]}catch{return []}}
function mergeMarks(marks:Mark[]):Mark[]{const out:Mark[]=[];for(const m of [...marks].sort((a,b)=>a.start-b.start)){const last=out.at(-1);if(last&&m.start<=last.end)last.end=Math.max(last.end,m.end);else out.push({...m})}return out}
export function HighlightablePassage({paragraphs}:{paragraphs:string[]}){
 const source=paragraphs.join('\n\n');
 let profile='main';try{profile=validProfile(localStorage.getItem('prepatlas.active-profile'))}catch{}
 // Exact text identity prevents stale offsets after a passage is edited.
 const key='prepatlas.highlights.v2:'+profile+':'+source;
 const [marks,setMarks]=useState<Mark[]>(()=>readMarks(key,source.length));
 const [pending,setPending]=useState<Mark|null>(null);
 const [notice,setNotice]=useState('');
 const root=useRef<HTMLDivElement>(null);
 function capture(){const selection=window.getSelection();if(!selection||selection.isCollapsed||!root.current||!selection.rangeCount){setPending(null);return}const range=selection.getRangeAt(0);const a=range.startContainer,b=range.endContainer;const paragraph=(node:Node)=>(node.nodeType===Node.ELEMENT_NODE?node as Element:node.parentElement)?.closest<HTMLElement>('[data-passage-offset]');
 const first=paragraph(a),last=paragraph(b);if(!first||!last||!root.current.contains(first)||!root.current.contains(last)){setPending(null);return}
 const offset=(element:HTMLElement,node:Node,n:number)=>{const r=document.createRange();r.selectNodeContents(element);r.setEnd(node,n);return Number(element.dataset.passageOffset)+r.toString().length};
 const start=offset(first,a,range.startOffset),end=offset(last,b,range.endOffset);setPending(end>start?{start,end}:null)}
 function save(next:Mark[]){setMarks(next);try{localStorage.setItem(key,JSON.stringify(next));setNotice('Highlights saved on this device.')}catch{setNotice('Storage unavailable. Highlights may not survive closing the app.')}setPending(null);window.getSelection()?.removeAllRanges()}
 function pieces(p:string,offset:number){const bounds=[...new Set([0,p.length,...marks.flatMap(m=>[Math.max(0,Math.min(p.length,m.start-offset)),Math.max(0,Math.min(p.length,m.end-offset))])])].sort((a,b)=>a-b);return bounds.slice(0,-1).map((a,i)=>{const b=bounds[i+1];const text=p.slice(a,b);return marks.some(m=>m.start<=offset+a&&m.end>=offset+b)?<mark key={a}>{text}</mark>:<span key={a}>{text}</span>})}
 let offset=0;
 return <div className="sc-reading"><div className="sc-reading-tools"><small>Select words with your mouse or keyboard.</small><button type="button" className="secondary" onMouseDown={e=>e.preventDefault()} disabled={!pending} onClick={()=>pending&&save(mergeMarks([...marks,pending]))}>Highlight</button><button type="button" className="secondary" onMouseDown={e=>e.preventDefault()} disabled={!pending} onClick={()=>pending&&save(marks.flatMap(m=>m.end<=pending.start||m.start>=pending.end?[m]:[{start:m.start,end:Math.min(m.end,pending.start)},{start:Math.max(m.start,pending.end),end:m.end}].filter(x=>x.end>x.start)))}>Remove selection</button><button type="button" className="secondary" disabled={!marks.length} onClick={()=>save([])}>Clear all</button></div><div ref={root} onMouseUp={capture} onKeyUp={capture} onTouchEnd={capture}>{paragraphs.map((p,i)=>{const at=offset;offset+=p.length+2;return <p key={i} data-passage-offset={at}>{pieces(p,at)}</p>})}</div><small role="status">{notice}</small></div>
}
export function Derivation({steps}:{steps:ReactNode[]}){
 const [visible,setVisible]=useState(1);
 const count=Math.min(visible,steps.length);
 return <><div className="sc-reading-tools"><small>Step {count} of {steps.length}</small><button type="button" className="secondary" disabled={count<=1} onClick={()=>setVisible(1)}>Reset</button><button type="button" className="secondary" disabled={count>=steps.length} onClick={()=>setVisible(n=>n+1)}>Next step</button><button type="button" className="secondary" disabled={count>=steps.length} onClick={()=>setVisible(steps.length)}>Show all</button></div>{steps.slice(0,count)}</>
}
export function PercentageMemoryAid(){const [rate,setRate]=useState(20);return <figure className="sc-memory"><figcaption><strong>Visual memory: successive equal rise and fall</strong><p>The second change acts on the new base, not the original.</p></figcaption><label>Rate: {rate}% <input type="range" min="0" max="50" step="5" value={rate} onChange={e=>setRate(Number(e.target.value))}/></label><svg viewBox="0 0 320 150" role="img" aria-label={'Original 100, increased '+(100+rate)+', final '+(100-rate*rate/100)}>{[100,100+rate,100-rate*rate/100].map((v,i)=><g key={i}><rect x={15+i*106} y={112-v*.65} width="78" height={v*.65} rx="4" fill={i===2?'var(--primary)':'var(--muted)'} opacity={i===2?1:.65}/><text x={54+i*106} y={105-v*.65} textAnchor="middle" fill="currentColor" fontSize="12">{v}</text><text x={54+i*106} y="133" textAnchor="middle" fill="currentColor" fontSize="11">{['Original','After rise','After fall'][i]}</text></g>)}</svg><p><MathText text={'Net change: $-\\frac{p^{2}}{100}$% = −'+rate*rate/100+'%'}/></p></figure>}
