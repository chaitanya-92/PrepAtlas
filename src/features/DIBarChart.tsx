import {useState} from 'react';

const palette=['#6366f1','#0d9488','#d97706','#be185d'];
const fmt=(v:number)=>Number.isInteger(v)?String(v):String(Number(v.toFixed(2)));
export function DIBarChart({kind,cells}:{kind:string;cells:string[][]}){
 const [showValues,setShowValues]=useState(false);
 const series=cells[0]?.slice(1)||[],labels=cells.slice(1).map(r=>r[0]),rows=cells.slice(1).map(r=>r.slice(1).map(Number));
 const stacked=kind==='di-bar-stacked'||kind==='di-bar-percent',percent=kind==='di-bar-percent';
 if(!series.length||!rows.length||rows.some(r=>r.length!==series.length||r.some(v=>!Number.isFinite(v)||v<0)))return null;
 const peak=Math.max(1,...rows.map(r=>stacked?r.reduce((a,b)=>a+b,0):Math.max(...r)));
 const raw=peak/5,order=10**Math.floor(Math.log10(raw)),step=[1,2,2.5,5,10].map(v=>v*order).find(v=>v>=raw)||10*order;
 const max=percent?100:Math.ceil(peak/step)*step,tick=percent?20:step;
 const W=600,H=310,left=61,right=16,top=20,bottom=70,pw=W-left-right,ph=H-top-bottom,base=H-bottom,slot=pw/rows.length;
 const y=(v:number)=>base-v/max*ph;
 const ticks=Array.from({length:Math.round(max/tick)+1},(_,i)=>i*tick);
 const width=Math.min(64,slot*.65/(stacked?1:series.length));
 return <section className="pa-diagram" aria-label="Data interpretation bar chart">
  <div className="row" style={{flexWrap:'wrap'}}>{series.map((s,i)=><span key={s} style={{display:'inline-flex',alignItems:'center',gap:6,fontSize:12}}><span aria-hidden="true" style={{width:12,height:12,background:palette[i%palette.length],borderRadius:2}}/>{s}</span>)}<button type="button" className="secondary" aria-pressed={showValues} onClick={()=>setShowValues(v=>!v)}>{showValues?'Hide values':'Show values'}</button></div>
  <div style={{overflowX:'auto'}}><svg viewBox={`0 0 ${W} ${H}`} style={{display:'block',width:'100%',minWidth:320}} role="img" aria-label={`${kind.replace('di-bar-','')} bar chart: ${labels.map((l,i)=>l+': '+series.map((s,j)=>s+' '+fmt(rows[i][j])+(percent?'%':'')).join(', ')).join('; ')}`}>
   {ticks.map(v=><g key={v}><line x1={left} x2={W-right} y1={y(v)} y2={y(v)} stroke="currentColor" opacity=".16"/><text x={left-9} y={y(v)+4} textAnchor="end" fontSize="11" fill="currentColor">{fmt(v)}{percent?'%':''}</text></g>)}
   <path d={`M${left} ${top} V${base} H${W-right}`} stroke="currentColor" fill="none"/>
   {rows.map((row,i)=>{const center=left+slot*(i+.5);let acc=0;return <g key={i}>{row.map((v,j)=>{const lo=stacked?acc:0,hi=lo+v;acc+=v;const x=stacked?center-width/2:center-series.length*width/2+j*width;const h=y(lo)-y(hi);return <g key={j}><rect x={x+1} y={y(hi)} width={Math.max(1,width-2)} height={h} fill={palette[j%palette.length]}><title>{labels[i]} · {series[j]}: {fmt(v)}{percent?'%':''}</title></rect>{showValues&&<text x={x+width/2} y={stacked?y(hi)+h/2+4:y(hi)-5} fontSize="11" fontWeight="600" fill={stacked?'white':'currentColor'} textAnchor="middle">{fmt(v)}{percent?'%':''}</text>}</g>})}<text x={center} y={base+19} textAnchor="middle" fontSize="11" fill="currentColor">{labels[i]}</text></g>})}
   <text x={W/2} y={H-8} textAnchor="middle" fontSize="11" fill="currentColor">{percent?'Share of each group (%)':'Values in units stated in the question'}</text>
  </svg></div>
  <details><summary>Accessible data table</summary><div className="reasoning-grid-wrap" style={{overflowX:'auto'}}><table className="reasoning-grid"><thead><tr><th scope="col">Category</th>{series.map(s=><th key={s} scope="col">{s}{percent?' (%)':''}</th>)}</tr></thead><tbody>{rows.map((r,i)=><tr key={i}><th scope="row">{labels[i]}</th>{r.map((v,j)=><td key={j}>{fmt(v)}</td>)}</tr>)}</tbody></table></div></details>
 </section>;
}
