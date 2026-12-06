import {ArrowRight} from 'lucide-react';
import {seriesTrace} from '../content/series-visual.mjs';
import './diagram-layout.css';
export function SeriesTrace({id,prompt,answer}:{id:string;prompt:string;answer:string}){
 const trace=seriesTrace(id,prompt,answer);if(!trace)return null;
 return <figure className="pa-diagram" aria-label="Worked number series"><figcaption className="pa-diagram-heading"><span>Visual calculation</span><small>Read each arrow left to right</small></figcaption><div className="pa-sequence-scroll"><div className="pa-sequence-track">{trace.values.map((v,i)=><div key={i} style={{display:'contents'}}><span className="pa-sequence-value">{v}</span>{i<trace.labels.length&&<span className="pa-sequence-gap"><span>{trace.labels[i]}</span><ArrowRight size={21}/></span>}</div>)}</div></div><p className="pa-sequence-note">{trace.note}</p></figure>
}
