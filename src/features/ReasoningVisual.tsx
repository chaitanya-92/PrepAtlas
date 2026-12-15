import {ModernStatisticsDiagram} from './ModernStatisticsDiagram';
import {ModernSetDiagram} from './ModernSetDiagram';
import {ModernProbabilityDiagram} from './ModernProbabilityDiagram';
import {ModernCombinationDiagram} from './ModernCombinationDiagram';
import {ModernPermutationDiagram} from './ModernPermutationDiagram';
import {ModernCountingDiagram} from './ModernCountingDiagram';
import {MensurationAdvancedDiagram} from './MensurationAdvancedDiagram';
import {MensurationCompositeDiagram} from './MensurationCompositeDiagram';
import {Mensuration3DDiagram} from './Mensuration3DDiagram';
import {Mensuration2DDiagram} from './Mensuration2DDiagram';
import {GeometryMixedDiagram} from './GeometryMixedDiagram';
import {GeometryCoordinateTrigDiagram} from './GeometryCoordinateTrigDiagram';
import {GeometryCircleDiagram} from './GeometryCircleDiagram';
import {GeometryPolygonDiagram} from './GeometryPolygonDiagram';
import {GeometryQuadrilateralDiagram} from './GeometryQuadrilateralDiagram';
import {GeometrySimilarityDiagram} from './GeometrySimilarityDiagram';
import {GeometryTriangleDiagram} from './GeometryTriangleDiagram';
import {GeometryAngleDiagram} from './GeometryAngleDiagram';
import {DIMixedChart} from './DIMixedChart';
import {DIPieChart} from './DIPieChart';
import {DILineChart} from './DILineChart';
import {DIBarChart} from './DIBarChart';
import {SpatialScratch} from './SpatialScratch';
import {WeightedNetwork} from './WeightedNetwork';
import {SetRegionBoard} from './SetRegionBoard';
import {LogicTable} from './LogicTable';
import {SeatingBoard} from './SeatingBoard';
import {AbstractGeometry} from './AbstractGeometry';
import {AbstractPanels} from './AbstractPanels';
import {useState} from 'react';
import {motion} from 'motion/react';
import type {DiagramSpec} from '../content';
const ink='var(--text)',accent='var(--primary)',muted='var(--muted)',surface='var(--surface)',border='var(--border)';
// Optional solving aids stay mounted when collapsed so typed work survives toggling.
// Keep the data in question grids, graphs and all worked solutions visible.
const scratchKinds=new Set(['logic-table','family-scratch','route-scratch','seating-layout','set-regions','seats','floors']);
export function ReasoningVisual({spec,solution=false,practice=false}:{spec:DiagramSpec;solution?:boolean;practice?:boolean}){
 const scratch=scratchKinds.has(spec.kind)||spec.kind==='grid';
 const body=<VisualBody spec={spec} solution={solution}/>;
 if(!practice||solution||!scratch)return body;
 return <details className="practice-scratch">
   <summary><span>Show scratch table</span><span>Hide scratch table</span></summary>
   {body}
 </details>;
}
function VisualBody({spec,solution}:{spec:DiagramSpec;solution:boolean}){
 const [step,setStep]=useState(0);const [selected,setSelected]=useState<number|null>(null);const [draft,setDraft]=useState<Record<string,string>>({});const write=(key:string,value:string)=>setDraft(d=>({...d,[key]:value}));
 const {kind}=spec,labels=spec.labels||[];const label=(x:number,y:number,s:string)=><text x={x} y={y} textAnchor="middle" dominantBaseline="middle" fill={ink} fontSize="12">{s}</text>;
 const node=(x:number,y:number,s:string,i:number,r=18)=><g key={i}><circle cx={x} cy={y} r={r} fill={selected===i?accent:surface} stroke={selected===i?accent:border} strokeWidth="1.5"/><text x={x} y={y} textAnchor="middle" dominantBaseline="middle" fontSize="12" fill={selected===i?'white':ink}>{s}</text></g>;
 let graphic;let total=0;let explanation='';
 if(kind==='modern-statistics')return <ModernStatisticsDiagram cells={spec.cells||[]}/>;
 if(kind==='modern-sets')return <ModernSetDiagram cells={spec.cells||[]}/>;
 if(kind==='modern-probability')return <ModernProbabilityDiagram cells={spec.cells||[]}/>;
 if(kind==='modern-combinations')return <ModernCombinationDiagram cells={spec.cells||[]}/>;
 if(kind==='modern-permutations')return <ModernPermutationDiagram cells={spec.cells||[]}/>;
 if(kind==='modern-counting')return <ModernCountingDiagram cells={spec.cells||[]}/>;
 if(kind==='mensuration-advanced')return <MensurationAdvancedDiagram cells={spec.cells||[]}/>;
 if(kind==='mensuration-composite')return <MensurationCompositeDiagram cells={spec.cells||[]}/>;
 if(kind==='mensuration-3d')return <Mensuration3DDiagram cells={spec.cells||[]}/>;
 if(kind==='mensuration-2d')return <Mensuration2DDiagram cells={spec.cells||[]}/>;
 if(kind==='geometry-mixed')return <GeometryMixedDiagram cells={spec.cells||[]}/>;
 if(kind==='geometry-coordinate-trig')return <GeometryCoordinateTrigDiagram cells={spec.cells||[]}/>;
 if(kind==='geometry-circle')return <GeometryCircleDiagram cells={spec.cells||[]}/>;
 if(kind==='geometry-polygon')return <GeometryPolygonDiagram cells={spec.cells||[]}/>;
 if(kind==='geometry-quadrilateral')return <GeometryQuadrilateralDiagram cells={spec.cells||[]}/>;
 if(kind==='geometry-similarity')return <GeometrySimilarityDiagram cells={spec.cells||[]}/>;
 if(kind==='geometry-triangle')return <GeometryTriangleDiagram cells={spec.cells||[]}/>;
 if(kind==='geometry-angle')return <GeometryAngleDiagram cells={spec.cells||[]}/>;
 if(kind==='di-mixed')return <DIMixedChart key={JSON.stringify(spec.panels)} panels={spec.panels||[]}/>;
 if(kind.startsWith('di-pie-'))return <DIPieChart key={JSON.stringify(spec.cells)} kind={kind} cells={spec.cells||[]}/>;
 if(kind.startsWith('di-line-'))return <DILineChart key={JSON.stringify(spec.cells)} cells={spec.cells||[]}/>;
 if(kind.startsWith('di-bar-'))return <DIBarChart key={JSON.stringify(spec.cells)} kind={kind} cells={spec.cells||[]}/>;
 if(kind==='data-table')return <div className="reasoning-grid-wrap" style={{overflowX:'auto'}}><table className="reasoning-grid" aria-label="Data interpretation table"><thead><tr>{(spec.cells?.[0]||[]).map((v,j)=><th scope="col" key={j}>{v}</th>)}</tr></thead><tbody>{(spec.cells||[]).slice(1).map((row,i)=><tr key={i}>{row.map((v,j)=>j===0?<th scope="row" key={j}>{v}</th>:<td key={j}>{v}</td>)}</tr>)}</tbody></table></div>;
 if(kind==='family-scratch'||kind==='route-scratch')return <SpatialScratch key={JSON.stringify(spec.cells)} kind={kind} cells={spec.cells||[]}/>;
 if(kind==='weighted-network')return <WeightedNetwork key={JSON.stringify(spec.cells)} cells={spec.cells||[]}/>;
 if(kind==='set-regions')return <SetRegionBoard key={JSON.stringify(spec.cells)} cells={spec.cells||[]}/>;
 if(kind==='logic-table')return <LogicTable key={JSON.stringify(spec.cells)} cells={spec.cells||[]} solved={solution}/>;
 if(kind==='seating-layout')return <SeatingBoard layout={spec.relations?.[0]||'rows'} labels={labels} solved={solution}/>;
 if(kind==='abstract-geometry')return <AbstractGeometry cells={spec.cells||[]}/>;
 if(kind==='abstract-panels')return <AbstractPanels cells={spec.cells||[]}/>;
 if(kind==='route'){
 const pts=spec.points||[[0,0]];total=pts.length-1;const scale=82/Math.max(1,...pts.flat().map(Math.abs));const point=(v:number[])=>[160+v[0]*scale,110-v[1]*scale];
 graphic=<><path d="M160 8V212 M12 110H308" stroke={border} strokeDasharray="4 4"/>{label(160,9,'N')}{label(305,100,'E')}{label(160,211,'S')}{label(15,100,'W')}{pts.slice(1,step+1).map((v,i)=>{const a=point(pts[i]),b=point(v);return <motion.line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={accent} strokeWidth="3" initial={{pathLength:0}} animate={{pathLength:1}}/>})}{pts.slice(0,step+1).map((v,i)=>{const [x,y]=point(v);return node(x,y,i?'P'+i:'Start',i,i?13:19)})}{solution&&step===total&&<line x1={160} y1={110} x2={point(pts[total])[0]} y2={point(pts[total])[1]} stroke={muted} strokeDasharray="6 4"/>}</>;explanation='Trace each movement on the compass.';
 }else if(kind==='family'){
 total=Math.max(0,labels.length-1);graphic=<>{labels.slice(0,step+1).map((s,i)=><g key={i}>{i>0&&<><line x1="160" y1={25+(i-1)*78+17} x2="160" y2={25+i*78-17} stroke={muted}/>{label(224,25+(i-.5)*78,spec.relations?.[i-1]||'parent')}</>}{node(160,25+i*78,s,i)}</g>)}</>;explanation='Trace generations from parent to child.';
 }else if(kind==='ring'){
 const n=spec.size||8,anchor=spec.anchor||1;graphic=<><circle cx="160" cy="110" r="80" fill="none" stroke={border} strokeDasharray="4 4"/>{Array.from({length:n},(_,i)=>{const a=2*Math.PI*i/n-Math.PI/2,x=160+80*Math.cos(a),y=110+80*Math.sin(a);return <g key={i}>{i+1===anchor&&<line x1={x} y1={y} x2={x+(160-x)*(spec.inward ? .35 : -.24)} y2={y+(110-y)*(spec.inward ? .35 : -.24)} stroke={accent} strokeWidth="3"/>}{node(x,y,solution&&labels[i]?labels[i]:i+1===anchor?'A':draft['seat-'+i]||String(i+1),i,n>12?11:15)}</g>})}{label(160,110,'Centre')}</>;explanation='Seats run clockwise. Select a seat to highlight it.';
 }else if(kind==='clock'){
 const h=(spec.hour||0)*30+(spec.minute||0)*.5,m=(spec.minute||0)*6,end=(a:number,r:number)=>[160+r*Math.sin(a*Math.PI/180),110-r*Math.cos(a*Math.PI/180)];graphic=<><circle cx="160" cy="110" r="88" fill="none" stroke={border} strokeWidth="2"/>{Array.from({length:12},(_,i)=>{const [x,y]=end(i*30,72);return <g key={i}>{label(x,y,String(i||12))}</g>})}{[[h,48,4],[m,66,2]].map(([a,r,w],i)=>{const [x,y]=end(a,r);return <line key={i} x1="160" y1="110" x2={x} y2={y} stroke={i?accent:ink} strokeWidth={w} strokeLinecap="round"/>})}<circle cx="160" cy="110" r="4" fill={accent}/></>;explanation='The hour hand moves continuously as minutes advance.';
 }else if(kind==='venn'){
 graphic=<><circle cx="125" cy="110" r="66" fill="#4338ca12" stroke={accent}/><circle cx="195" cy="110" r="66" fill="#64748b18" stroke={muted}/>{label(100,70,labels[0]||'A')}{label(220,70,labels[1]||'B')}{label(160,110,'Both')}{label(97,120,'Only A')}{label(223,120,'Only B')}{label(160,200,'Neither')}</>;explanation='Fill the intersection first; distinguish only, both and neither.';
 }else if(kind==='network'){
 const coords:Record<string,number[]>={A:[55,165],B:[160,35],C:[265,165]};graphic=<>{(spec.edges||[]).map(([a,b,w],i)=>{const x=coords[String(a)],y=coords[String(b)];if(!x||!y)return null;return <g key={i}><line x1={x[0]} y1={x[1]} x2={y[0]} y2={y[1]} stroke={muted} strokeWidth="2"/>{label((x[0]+y[0])/2,(x[1]+y[1])/2-10,String(w))}</g>})}{Object.entries(coords).map(([s,[x,y]],i)=>node(x,y,s,i))}</>;explanation='Compare route costs.';
 }else if(kind==='grid')return <div className="reasoning-grid-wrap"><table className="reasoning-grid"><tbody>{(spec.cells||[]).map((r,i)=><tr key={i}>{r.map((v,j)=><td key={j} className={v==='?'?'missing-cell':''}>{v==='?'&&!solution?<input className="diagram-input" aria-label={'Row '+(i+1)+', column '+(j+1)} value={draft[i+'-'+j]||''} placeholder="?" onChange={e=>write(i+'-'+j,e.target.value)}/>:v}</td>)}</tr>)}</tbody></table></div>;
 else if(kind==='seats'||kind==='floors')return <div className="interactive-reasoning"><div className={kind==='floors'?'visual-floors':'visual-seats'}>{labels.map((s,i)=><div key={i} className="visual-slot"><small>{kind==='floors'?'Floor':'Seat'} {i+1}</small>{solution?<strong>{s}</strong>:<input className="diagram-input" aria-label={(kind==='floors'?'Floor ':'Seat ')+(i+1)} placeholder="—" value={draft['slot-'+i]||''} onChange={e=>write('slot-'+i,e.target.value)}/>}</div>)}</div><small>{solution?'Verified arrangement.':'Fill the positions as you work through the clues. This scratch diagram is not graded.'}</small></div>;
 else return null;
 return <div className="interactive-reasoning"><svg viewBox="0 0 320 220" role="img" aria-label={explanation}>{graphic}</svg><small>{explanation}</small>{total>0&&<div className="row"><button type="button" className="secondary" disabled={step===0} onClick={()=>setStep(v=>v-1)}>Previous step</button><span>{step}/{total}</span><button type="button" onClick={()=>setStep(v=>v===total?0:v+1)}>{step===total?'Replay':'Next step'}</button></div>}{kind==='ring'&&<div className="visual-seat-controls">{Array.from({length:spec.size||8},(_,i)=><button className="secondary" type="button" key={i} aria-pressed={selected===i} onClick={()=>setSelected(i===selected?null:i)}>{i+1}</button>)}</div>}{kind==='ring'&&selected!==null&&!solution&&selected+1!==spec.anchor&&<label>Working label for seat {selected+1}<input className="diagram-input" maxLength={5} value={draft['seat-'+selected]||''} onChange={e=>write('seat-'+selected,e.target.value)} placeholder="Person"/></label>}{kind==='venn'&&!solution&&<div className="visual-venn-inputs">{['Only A','Both','Only B','Neither'].map(s=><label key={s}>{s}<input className="diagram-input" inputMode="numeric" value={draft[s]||''} onChange={e=>write(s,e.target.value)} placeholder="?"/></label>)}</div>}{!solution&&Object.keys(draft).length>0&&<button type="button" className="secondary" onClick={()=>setDraft({})}>Clear diagram</button>}</div>;
}
