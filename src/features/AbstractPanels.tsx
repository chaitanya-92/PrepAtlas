import {AbstractFigure} from '../shared/AbstractFigure';
import './abstract-panels.css';
export function AbstractPanels({cells}:{cells:string[][]}){
 const cols=Math.max(1,...cells.map(r=>r.length));
 return <div className="ar-panel-scroll"><div className="ar-panel-grid" style={{gridTemplateColumns:'repeat('+cols+', minmax(62px,1fr))'}} role="group" aria-label="Abstract reasoning figure panels">
 {cells.flatMap((row,r)=>row.map((value,c)=>{const label='Panel '+(r*cols+c+1);return <figure className="ar-panel" key={r+'-'+c}>
 {value==='?'?<div className="ar-panel-missing" aria-label={label+' missing'}>?</div>:<AbstractFigure value={value}/>}
 <figcaption>{label}</figcaption></figure>}))}
 </div></div>;
}
