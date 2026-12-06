type Point=[number,number];
const ink='currentColor',accent='var(--primary)';
const midpoint=(a:Point,b:Point):Point=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
const dist=(a:Point,b:Point)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const mix=(a:Point,b:Point,t:number):Point=>[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])];
function foot(p:Point,a:Point,b:Point):Point{const dx=b[0]-a[0],dy=b[1]-a[1];return mix(a,b,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy));}
function Text({p,label,dx=0,dy=0}:{p:Point;label:string;dx?:number;dy?:number}){return label?<text x={p[0]+dx} y={p[1]+dy} textAnchor="middle" dominantBaseline="middle" fontSize="11" fill={ink}>{label}</text>:null}
function Line({a,b,helper=false}:{a:Point;b:Point;helper?:boolean}){return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={helper?accent:ink} strokeWidth={helper?1.5:1.8} strokeDasharray={helper?'5 3':undefined}/>}
function Mark({p,label,dx=0,dy=-13}:{p:Point;label:string;dx?:number;dy?:number}){return <g><circle cx={p[0]} cy={p[1]} r="2.7" fill={accent}/><Text p={p} label={label} dx={dx} dy={dy}/></g>}
function RightMark({o,a,b}:{o:Point;a:Point;b:Point}){const u=mix(o,a,10/dist(o,a)),v=mix(o,b,10/dist(o,b)),w:[number,number]=[u[0]+v[0]-o[0],u[1]+v[1]-o[1]];return <path d={`M${u.join(' ')} L${w.join(' ')} L${v.join(' ')}`} stroke={accent} fill="none" strokeWidth="1.3"/>}
export function GeometryTriangleDiagram({cells}:{cells:string[][]}){
 const [mode,...l]=cells[0]||[];if(!mode)return null;
 const right=['right','right30','right45','inright','circumright'].includes(mode),iso=['iso','median'].includes(mode);
 const A:Point=right?[75,38]:iso?[180,37]:[146,34],B:Point=right?[75,185]:[50,185],C:Point=right?[mode==='right30'?160:mode==='right45'?222:275,185]:[310,185];
 const M=midpoint(B,C),G=mix(A,M,2/3),D=foot(A,B,C),AB=dist(A,B),AC=dist(A,C),BC=dist(B,C);
 const bis=mix(B,C,AB/(AB+AC)),H:Point=[A[0],185+(B[0]-A[0])*(C[0]-A[0])/(185-A[1])];
 const O=midpoint(A,C),r=(AB+BC-AC)/2,I:Point=[B[0]+r,B[1]-r];
 const Dext:Point=[352,185],ab=midpoint(A,B),ac=midpoint(A,C),bc=midpoint(B,C);
 const angleLabel=(p:Point,t:string,dx:number,dy:number)=><Text p={p} label={t||''} dx={dx} dy={dy}/>;
 const sideLabels=right?[l[0],l[2],l[1]]:[l[0],l[1],l[2]];
 const drawSides=(vals=sideLabels)=><><Text p={ab} label={vals[0]||''} dx={-14} dy={-3}/><Text p={ac} label={vals[1]||''} dx={15} dy={-5}/><Text p={bc} label={vals[2]||''} dy={15}/></>;
 let extras;
 if(mode==='angles'||mode==='iso'||mode==='ortho'||mode==='exterior'){
 extras=<>{angleLabel(A,l[0],2,26)}{angleLabel(B,l[1],35,-13)}{mode!=='exterior'&&angleLabel(C,l[2],-36,-13)}{mode==='iso'&&<><Line a={mix(A,B,.43)} b={mix(A,B,.43)}/><path d={`M${ab[0]-5} ${ab[1]-4} l10 8 M${ac[0]-5} ${ac[1]+4} l10 -8`} stroke={accent} strokeWidth="2"/></>}{mode==='exterior'&&<><Line a={C} b={Dext}/><Text p={Dext} label="D" dy={15}/><Text p={C} label={l[2]} dx={12} dy={-32}/></>}{mode==='ortho'&&<><Line a={A} b={D} helper/><Line a={B} b={foot(B,A,C)} helper/><Line a={C} b={foot(C,A,B)} helper/><RightMark o={D} a={A} b={C}/><Mark p={H} label="H" dx={-9}/><Text p={H} label={l[3]} dx={44} dy={18}/></>}</>;
 }else if(mode==='right'||mode==='right30'||mode==='right45'){extras=<>{drawSides()}<RightMark o={B} a={A} b={C}/>{mode!=='right'&&angleLabel(A,mode==='right30'?'30°':'45°',15,24)}</>;}
 else if(mode==='sides'){extras=drawSides();}
 else if(mode==='altitude'){extras=<><Line a={A} b={D} helper/><RightMark o={D} a={A} b={C}/><Mark p={D} label="D" dy={-9} dx={-12}/><Text p={bc} label={l[0]} dy={15}/><Text p={midpoint(A,D)} label={l[1]} dx={15}/></>;}
 else if(mode==='centroid'){extras=<><Line a={A} b={M} helper/><Line a={B} b={midpoint(A,C)} helper/><Line a={C} b={midpoint(A,B)} helper/><Mark p={M} label="M" dy={14}/><Mark p={G} label="G" dx={-14}/><Text p={midpoint(A,G)} label={l[0]} dx={34}/><Text p={midpoint(G,M)} label={l[1]} dx={32}/></>;}
 else if(mode==='median'){extras=<>{drawSides()}<Line a={A} b={M} helper/><Mark p={M} label="M" dy={-12}/><Text p={midpoint(A,M)} label={l[3]} dx={24}/></>;}
 else if(mode==='bisector'){extras=<>{drawSides()}<Line a={A} b={bis} helper/><Mark p={bis} label="D" dy={-10}/><Text p={midpoint(B,bis)} label={l[3]} dy={-10}/></>;}
 else if(mode==='inright'){extras=<>{drawSides()}<RightMark o={B} a={A} b={C}/><circle cx={I[0]} cy={I[1]} r={r} stroke={accent} fill="none" strokeWidth="1.5"/><Line a={A} b={I} helper/><Line a={C} b={I} helper/><Line a={I} b={[I[0],B[1]]} helper/><Mark p={I} label="I" dx={-10}/><Text p={I} label={l[3]} dx={27} dy={14}/></>;}
 else if(mode==='circumright'){extras=<>{drawSides()}<RightMark o={B} a={A} b={C}/><circle cx={O[0]} cy={O[1]} r={dist(O,A)} stroke={accent} fill="none" strokeDasharray="5 3"/><Line a={O} b={B} helper/><Mark p={O} label="O" dx={12}/><Text p={midpoint(O,B)} label={l[3]} dx={17}/></>;}
 else return null;
 return <figure className="pa-diagram" style={{margin:'8px 0'}}><svg viewBox={mode==='circumright'?'0 -25 360 285':'0 0 370 225'} style={{display:'block',width:'100%',maxWidth:520,margin:'auto'}} role="img" aria-label={`Schematic triangle ABC, ${mode}; labels: ${l.filter(Boolean).join(', ')}. Not to scale.`}><path d={`M${A.join(' ')} L${B.join(' ')} L${C.join(' ')} Z`} stroke={ink} fill="none" strokeWidth="1.8"/>{extras}<Text p={A} label="A" dy={-13}/><Text p={B} label="B" dx={-14} dy={8}/><Text p={C} label="C" dx={13} dy={8}/></svg><figcaption className="muted" style={{fontSize:12,textAlign:'center'}}>Schematic · not to scale · use stated properties</figcaption></figure>;
}
