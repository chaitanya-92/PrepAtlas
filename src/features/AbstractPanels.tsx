import './abstract-panels.css';
export function AbstractPanels({cells}:{cells:string[][]}){
 const cols=Math.max(1,...cells.map(r=>r.length));
 return <div className="ar-panel-scroll"><div className="ar-panel-grid" style={{gridTemplateColumns:'repeat('+cols+', minmax(62px,1fr))'}} role="group" aria-label="Abstract reasoning figure panels">
 {cells.flatMap((row,r)=>row.map((value,c)=>{const label='Panel '+(r*cols+c+1);return <figure className="ar-panel" key={r+'-'+c}>
 {value==='?'?<div className="ar-panel-missing" aria-label={label+' missing'}>?</div>:<svg viewBox={'0 0 '+(value.split(' / ')[0].length*20)+' '+(value.split(' / ').length*20)} role="img" aria-label={label+': '+value}>{value.split(' / ').flatMap((line,y)=>Array.from(line,(v,x)=><rect key={y+'-'+x} x={x*20+1} y={y*20+1} width="18" height="18" rx="1" fill={v==='■'?'currentColor':'none'} stroke="currentColor" strokeWidth=".7"/>))}</svg>}
 <figcaption>{label}</figcaption></figure>}))}
 </div></div>;
}
