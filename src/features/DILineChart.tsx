import {useState} from 'react';
const colors=['#6366f1','#0d9488','#d97706','#be185d'];
const fmt=(v:number)=>String(Number(v.toFixed(2)));
export function DILineChart({cells}:{cells:string[][]}){
 const [values,setValues]=useState(false);
 const series=cells[0]?.slice(1)||[],labels=cells.slice(1).map(r=>r[0]),rows=cells.slice(1).map(r=>r.slice(1).map(Number));
 if(!series.length||!rows.length||rows.some(r=>r.length!==series.length||r.some(v=>!Number.isFinite(v)||v<0)))return null;
 const peak=Math.max(1,...rows.flat()),raw=peak/5,order=10**Math.floor(Math.log10(raw)),step=[1,2,2.5,5,10].map(v=>v*order).find(v=>v>=raw)||10*order,max=Math.ceil(peak/step)*step;
 const W=600,H=310,left=62,right=35,top=25,base=247;
 const x=(i:number)=>left+(W-left-right)*i/Math.max(1,rows.length-1),y=(v:number)=>base-(base-top)*v/max;
 return <section className="pa-diagram" aria-label="Data interpretation line graph">
 <div className="row" style={{flexWrap:'wrap'}}>{series.map((s,i)=><span key={i} style={{display:'inline-flex',alignItems:'center',gap:6,fontSize:12}}><span aria-hidden="true" style={{width:12,height:3,background:colors[i%colors.length]}}/>{s}</span>)}<button type="button" className="secondary" aria-pressed={values} onClick={()=>setValues(v=>!v)}>{values?'Hide values':'Show values'}</button></div>
 <div style={{overflowX:'auto'}}><svg viewBox={`0 0 ${W} ${H}`} style={{display:'block',width:'100%',minWidth:320}} role="img" aria-label={labels.map((l,i)=>l+': '+series.map((s,j)=>s+' '+fmt(rows[i][j])).join(', ')).join('; ')}>
 {Array.from({length:Math.round(max/step)+1},(_,i)=>i*step).map(v=><g key={v}><line x1={left} x2={W-right} y1={y(v)} y2={y(v)} stroke="currentColor" opacity=".16"/><text x={left-8} y={y(v)+4} fontSize="11" textAnchor="end" fill="currentColor">{fmt(v)}</text></g>)}
 <path d={`M${left} ${top} V${base} H${W-right}`} stroke="currentColor" fill="none"/>
 {labels.map((l,i)=><text key={i} x={x(i)} y={base+20} fontSize="11" textAnchor="middle" fill="currentColor">{l}</text>)}
 {series.map((s,j)=><g key={j}><polyline points={rows.map((r,i)=>x(i)+','+y(r[j])).join(' ')} fill="none" stroke={colors[j%colors.length]} strokeWidth="2.5" strokeDasharray={j%2?'6 3':undefined}/>{rows.map((r,i)=><g key={i}><circle cx={x(i)} cy={y(r[j])} r="4" fill={colors[j%colors.length]} stroke="var(--surface)" strokeWidth="1"><title>{labels[i]} · {s}: {fmt(r[j])}</title></circle>{values&&<text x={x(i)} y={y(r[j])+(j%2?16:-9)} fontSize="11" textAnchor="middle" fill="currentColor">{fmt(r[j])}</text>}</g>)}</g>)}
 <text x={W/2} y={H-8} fontSize="11" textAnchor="middle" fill="currentColor">Marked observations · units as stated</text></svg></div>
 <details><summary>Accessible data table</summary><div className="reasoning-grid-wrap" style={{overflowX:'auto'}}><table className="reasoning-grid"><thead><tr><th scope="col">Period</th>{series.map((s,i)=><th key={i} scope="col">{s}</th>)}</tr></thead><tbody>{rows.map((r,i)=><tr key={i}><th scope="row">{labels[i]}</th>{r.map((v,j)=><td key={j}>{fmt(v)}</td>)}</tr>)}</tbody></table></div></details>
 </section>;
}
