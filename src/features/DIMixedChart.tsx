import {DIBarChart} from './DIBarChart';
import {DILineChart} from './DILineChart';
import {DIPieChart} from './DIPieChart';
import type {DIPanel} from '../content';

export function DIMixedChart({panels}:{panels:DIPanel[]}){
 return <div className="stack" aria-label="Combined data interpretation exhibits">{panels.map((p,i)=><section className="pa-diagram" key={i} aria-label={p.title}><h3 style={{fontSize:14,margin:'0 0 8px'}}>{p.title}</h3>{p.kind.startsWith('di-bar-')?<DIBarChart kind={p.kind} cells={p.cells}/>:p.kind.startsWith('di-line-')?<DILineChart cells={p.cells}/>:p.kind.startsWith('di-pie-')?<DIPieChart kind={p.kind} cells={p.cells}/>:<div className="reasoning-grid-wrap" style={{overflowX:'auto'}}><table className="reasoning-grid" aria-label={p.title}><thead><tr>{(p.cells[0]||[]).map((v,j)=><th scope="col" key={j}>{v}</th>)}</tr></thead><tbody>{p.cells.slice(1).map((row,k)=><tr key={k}>{row.map((v,j)=>j===0?<th scope="row" key={j}>{v}</th>:<td key={j} className={v==='?'?'missing-cell':undefined}>{v}</td>)}</tr>)}</tbody></table></div>}</section>)}</div>;
}
