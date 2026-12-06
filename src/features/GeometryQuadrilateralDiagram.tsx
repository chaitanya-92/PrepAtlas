type Point=[number,number];
const ink='currentColor',accent='var(--primary)';
const mid=(a:Point,b:Point):Point=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
const mix=(a:Point,b:Point,t:number):Point=>[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])];
const norm=(a:Point,b:Point)=>Math.hypot(b[0]-a[0],b[1]-a[1]);
function Label({p,v,dx=0,dy=0}:{p:Point;v:string;dx?:number;dy?:number}){return v?<text x={p[0]+dx} y={p[1]+dy} textAnchor="middle" dominantBaseline="middle" fontSize="12" fill={ink}>{v}</text>:null}
function Segment({a,b,helper=false}:{a:Point;b:Point;helper?:boolean}){return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={helper?accent:ink} strokeWidth={helper?1.6:1.8} strokeDasharray={helper?'5 3':undefined}/>}
function RightMark({o,a,b}:{o:Point;a:Point;b:Point}){const u=mix(o,a,9/norm(o,a)),v=mix(o,b,9/norm(o,b)),w:Point=[u[0]+v[0]-o[0],u[1]+v[1]-o[1]];return <path d={`M${u.join(' ')} L${w.join(' ')} L${v.join(' ')}`} stroke={accent} fill="none" strokeWidth="1.3"/>}
function Tick({a,b,count=1}:{a:Point;b:Point;count?:number}){const p=mid(a,b),d=norm(a,b),ux=(b[0]-a[0])/d,uy=(b[1]-a[1])/d;return <g stroke={accent} strokeWidth="1.6">{Array.from({length:count},(_,i)=>{const t=(i-(count-1)/2)*6;return <line key={i} x1={p[0]+t*ux-5*uy} y1={p[1]+t*uy+5*ux} x2={p[0]+t*ux+5*uy} y2={p[1]+t*uy-5*ux}/>})}</g>}
function ParallelMark({a,b,count=1}:{a:Point;b:Point;count?:number}){const p=mid(a,b),d=norm(a,b),ux=(b[0]-a[0])/d,uy=(b[1]-a[1])/d;return <g stroke={accent} fill="none" strokeWidth="1.5">{Array.from({length:count},(_,i)=>{const t=(i-(count-1)/2)*8;const x=p[0]+t*ux,y=p[1]+t*uy;return <path key={i} d={`M${x-4*ux-4*uy} ${y-4*uy+4*ux} L${x+3*ux} ${y+3*uy} L${x-4*ux+4*uy} ${y-4*uy-4*ux}`}/>})}</g>}
const shapes:Record<string,[Point,Point,Point,Point]>={
 general:[[75,38],[265,28],[316,174],[43,188]],
 parallelogram:[[95,43],[310,43],[264,185],[49,185]],
 rectangle:[[62,43],[308,43],[308,185],[62,185]],
 square:[[110,40],[260,40],[260,190],[110,190]],
 rhombus:[[185,30],[310,115],[185,200],[60,115]],
 trapezium:[[90,43],[250,43],[321,185],[42,185]],
 'iso-trapezium':[[117,43],[253,43],[325,185],[45,185]],
 kite:[[185,22],[285,90],[185,207],[85,90]],
 split:[[37,118],[160,26],[333,118],[205,204]]
};
const circlePoint=(angle:number):Point=>[185+91*Math.cos(angle*Math.PI/180),115+91*Math.sin(angle*Math.PI/180)];
shapes.cyclic=[circlePoint(220),circlePoint(310),circlePoint(30),circlePoint(145)];
const legendNames:Record<string,string>={mid:'Midsegment',h:'Perpendicular height',hB:'Height from B to AC',hD:'Height from D to AC'};
export function GeometryQuadrilateralDiagram({cells}:{cells:string[][]}){
 const mode=cells[0]?.[0],p=shapes[mode];if(!p)return null;
 const [A,B,C,D]=p,l=Object.fromEntries<string>(cells.slice(1).filter(row=>row.length===2).map(row=>[row[0],row[1]] as const)),center:Point=[p.reduce((s,v)=>s+v[0],0)/4,p.reduce((s,v)=>s+v[1],0)/4];
 const O=mode==='kite'?[185,90] as Point:mid(A,C);
 const diag=mode==='rhombus'||mode==='kite'||!!(l.AC||l.BD||l.AO||l.OC||l.BO)||mode==='split';
 const right=mode==='square'||mode==='rectangle',trap=mode==='trapezium'||mode==='iso-trapezium';
 const labelPoint=(point:Point)=>mix(center,point,1.13);
 const pointName=(v:Point,name:string)=><Label p={labelPoint(v)} v={name}/>;
 const side=(a:Point,b:Point,key:string)=>{const v=mid(a,b),d=norm(center,v);return <Label p={d>0?mix(center,v,1+15/d):v} v={l[key]||''}/>};
 const vertex=(v:Point,key:string)=><Label p={mix(v,center,.23)} v={l[key]||''}/>;
 const hFoot:Point=[A[0],D[1]],hBFoot:Point=[B[0],A[1]],hDFoot:Point=[D[0],A[1]];
 return <figure className="pa-diagram" style={{margin:'8px 0'}}><svg viewBox="0 0 370 235" style={{display:'block',width:'100%',maxWidth:540,margin:'auto'}} role="img" aria-label={`Schematic ${mode} ABCD. ${Object.entries(l).map(([k,v])=>k+' '+v).join('; ')}. Not to scale.`}>
 {mode==='cyclic'&&<circle cx="185" cy="115" r="91" stroke={accent} fill="none" strokeWidth="1.5"/>}
 <path d={`M${A.join(' ')} L${B.join(' ')} L${C.join(' ')} L${D.join(' ')} Z`} stroke={ink} strokeWidth="1.8" fill="none"/>
 {diag&&<Segment a={A} b={C} helper/>}{diag&&mode!=='split'&&(mode==='rhombus'||mode==='kite'||mode==='parallelogram'||!!l.BD)&&<Segment a={B} b={D} helper/>}
 {(mode==='rhombus'||mode==='kite'||!!l.AO)&&<><circle cx={O[0]} cy={O[1]} r="2.5" fill={accent}/><Label p={O} v="O" dx={-12} dy={-10}/></>}
 {(mode==='rhombus'||mode==='kite')&&<RightMark o={O} a={A} b={B}/>}
 {right&&<><RightMark o={A} a={B} b={D}/><RightMark o={B} a={A} b={C}/><RightMark o={C} a={B} b={D}/><RightMark o={D} a={A} b={C}/></>}
 {(mode==='square'||mode==='rhombus')&&<>{p.map((v,i)=><Tick key={i} a={v} b={p[(i+1)%4]}/>)}</>}
 {mode==='kite'&&<><Tick a={A} b={B}/><Tick a={A} b={D}/><Tick a={C} b={B} count={2}/><Tick a={C} b={D} count={2}/></>}
 {(trap||mode==='parallelogram')&&<><ParallelMark a={A} b={B}/><ParallelMark a={D} b={C}/></>}
 {mode==='parallelogram'&&<><ParallelMark a={A} b={D} count={2}/><ParallelMark a={B} b={C} count={2}/></>}
 {mode==='iso-trapezium'&&<><Tick a={A} b={D}/><Tick a={B} b={C}/></>}
 {trap&&(l.h||mode==='iso-trapezium')&&<><Segment a={A} b={hFoot} helper/><RightMark o={hFoot} a={A} b={C}/><Label p={mid(A,hFoot)} v={l.h||''} dx={15}/></>}
 {trap&&l.mid&&<><Segment a={mid(A,D)} b={mid(B,C)} helper/><Label p={mid(mid(A,D),mid(B,C))} v={l.mid} dy={-12}/></>}
 {mode==='split'&&<><Segment a={B} b={hBFoot} helper/><Segment a={D} b={hDFoot} helper/><RightMark o={hBFoot} a={B} b={C}/><RightMark o={hDFoot} a={D} b={C}/><Label p={mid(B,hBFoot)} v={l.hB||''} dx={15}/><Label p={mid(D,hDFoot)} v={l.hD||''} dx={15}/></>}
 {pointName(A,'A')}{pointName(B,'B')}{pointName(C,'C')}{pointName(D,'D')}
 {vertex(A,'A')}{vertex(B,'B')}{vertex(C,'C')}{vertex(D,'D')}
 {side(A,B,'AB')}{side(B,C,'BC')}{side(C,D,'CD')}{side(D,A,'AD')}
 {l.AO&&<Label p={mid(A,O)} v={l.AO} dx={16}/>}
 {l.OC&&<Label p={mid(O,C)} v={l.OC} dx={16}/>}
 {l.BO&&<Label p={mid(B,O)} v={l.BO} dy={-12}/>}
 </svg>
 {Object.keys(l).length>0&&<div style={{display:'flex',flexWrap:'wrap',justifyContent:'center',gap:'4px 14px',fontSize:12}}>{Object.entries(l).map(([k,v])=><span key={k}>{legendNames[k]||k}: <strong>{v}</strong></span>)}</div>}
 <figcaption className="muted" style={{fontSize:12,textAlign:'center'}}>Schematic · not to scale · use the stated relationships</figcaption></figure>;
}
