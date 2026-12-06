import {GeometryCircleDiagram} from './GeometryCircleDiagram';
type Point=[number,number];
const ink='currentColor',accent='var(--primary)';
const mid=(a:Point,b:Point):Point=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
const mix=(a:Point,b:Point,t:number):Point=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
const dist=(a:Point,b:Point)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
function Line({a,b,helper=false}:{a:Point;b:Point;helper?:boolean}){return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={helper?accent:ink} strokeWidth={helper?1.5:1.8} strokeDasharray={helper?'5 3':undefined}/>}
function Mark({p,name,dx=0,dy=-12}:{p:Point;name:string;dx?:number;dy?:number}){return <g><circle cx={p[0]} cy={p[1]} r="2.5" fill={ink}/><text x={p[0]+dx} y={p[1]+dy} fill={ink} fontSize="12" dominantBaseline="middle" textAnchor="middle">{name}</text></g>}
function Triangle({a,b,c}:{a:Point;b:Point;c:Point}){return <path d={`M${a.join(' ')} L${b.join(' ')} L${c.join(' ')} Z`} fill="none" stroke={ink} strokeWidth="1.8"/>}
export function GeometryMixedDiagram({cells}:{cells:string[][]}){
 const mode=cells[0]?.[0],labels=cells.slice(1).filter(row=>row.length===2),given=Object.fromEntries(labels);
 if(mode==='chord'||mode==='tangent-secant')return <GeometryCircleDiagram cells={cells}/>;
 let graphic;
 if(mode==='bisector'||mode==='nested'){
 const A:Point=[135,28],B:Point=[38,184],C:Point=[299,184],D=mode==='bisector'?mix(B,C,dist(A,B)/(dist(A,B)+dist(A,C))):mix(A,B,.48),E=mix(A,C,.48);
 graphic=<><Triangle a={A} b={B} c={C}/>{mode==='bisector'?<><Line a={A} b={D} helper/><Mark p={D} name="D" dy={14}/>{given['Exterior ACX']&&<><Line a={C} b={[346,184]}/><Mark p={[346,184]} name="X" dy={14}/></>}</>:<><Line a={D} b={E}/><Mark p={D} name="D" dx={-14}/><Mark p={E} name="E" dx={15}/><path d={`M${D[0]+22} ${D[1]-4} l6 4 -6 4 M${B[0]+22} ${B[1]-4} l6 4 -6 4`} stroke={accent} fill="none" strokeWidth="1.4"/></>}<Mark p={A} name="A"/><Mark p={B} name="B" dx={-12} dy={12}/><Mark p={C} name="C" dx={12} dy={12}/></>;
 }else if(mode==='perpendicular-chords'){
 const P:Point=[145,106],A:Point=[100,106],B:Point=[265,106],C:Point=[145,46],D:Point=[145,196],O:Point=[182.5,121],r=dist(O,A);
 graphic=<><circle cx={O[0]} cy={O[1]} r={r} stroke={ink} fill="none" strokeWidth="1.5"/><path d={`M${A.join(' ')} L${C.join(' ')} L${B.join(' ')} L${D.join(' ')} Z`} fill="none" stroke={ink} strokeWidth="1.6"/><Line a={A} b={B} helper/><Line a={C} b={D} helper/><path d="M145 96 H155 V106" fill="none" stroke={accent}/><Mark p={P} name="P" dx={12} dy={13}/><Mark p={A} name="A" dx={-12}/><Mark p={B} name="B" dx={12}/><Mark p={C} name="C"/><Mark p={D} name="D" dy={14}/></>;
 }else if(mode==='coordinate'){
 const A:Point=[60,190],B:Point=[276,190],C:Point=[114,28],D=mid(A,B),E=mid(A,C);
 graphic=<><path d="M35 190 H330 M60 212 V12" stroke={ink} strokeWidth="1.3"/><text x="337" y="194" fill={ink} fontSize="11">x</text><text x="68" y="12" fill={ink} fontSize="11">y</text><Triangle a={A} b={B} c={C}/><Line a={D} b={E} helper/><Mark p={A} name="A" dx={-12} dy={14}/><Mark p={B} name="B" dy={14}/><Mark p={C} name="C"/><Mark p={D} name="D" dy={14}/><Mark p={E} name="E" dx={-13}/></>;
 }else if(mode==='elevation'){
 const eye=given['Eye height']?170:188,top=eye-120,base:Point=[307,188],T:Point=[307,top],near:Point=[187,eye],far:Point=[307-120*Math.sqrt(3),eye];
 graphic=<><path d="M30 188 H337" stroke={ink} strokeWidth="1.8"/><Line a={base} b={T}/><Line a={far} b={[307,eye]} helper/><Line a={far} b={T}/><Line a={near} b={T}/>{eye!==188&&<><Line a={far} b={[far[0],188]} helper/><Line a={near} b={[near[0],188]} helper/></>}<Mark p={T} name="Top" dy={-12}/><Mark p={base} name="Base" dy={14}/><Mark p={far} name="Far" dy={25}/><Mark p={near} name="Near" dy={25}/><text x={far[0]+29} y={eye-8} fill={ink} fontSize="12">30°</text><text x={near[0]+24} y={eye-8} fill={ink} fontSize="12">45°</text></>;
 }else return null;
 return <figure className="pa-diagram" style={{margin:'8px 0'}}><svg viewBox="0 0 370 235" style={{display:'block',width:'100%',maxWidth:540,margin:'auto'}} role="img" aria-label={`Schematic ${mode}. ${labels.map(([k,v])=>k+': '+v).join('; ')}. Not to scale.`}>{graphic}</svg><div style={{display:'flex',flexWrap:'wrap',justifyContent:'center',gap:'4px 14px',fontSize:12}}>{labels.map(([k,v],i)=><span key={i}>{k}: <strong>{v}</strong></span>)}</div><figcaption className="muted" style={{fontSize:12,textAlign:'center'}}>Schematic · not to scale · use stated relationships</figcaption></figure>;
}
