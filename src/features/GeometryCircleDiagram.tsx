type Point=[number,number];
const ink='currentColor',accent='var(--primary)';
const O:Point=[155,112],r=75;
const point=(o:Point,radius:number,deg:number):Point=>[o[0]+radius*Math.cos(deg*Math.PI/180),o[1]+radius*Math.sin(deg*Math.PI/180)];
const add=(a:Point,b:Point):Point=>[a[0]+b[0],a[1]+b[1]];
const sub=(a:Point,b:Point):Point=>[a[0]-b[0],a[1]-b[1]];
const scale=(a:Point,t:number):Point=>[a[0]*t,a[1]*t];
const len=(a:Point)=>Math.hypot(...a);
const unit=(a:Point)=>scale(a,1/len(a));
const dot=(a:Point,b:Point)=>a[0]*b[0]+a[1]*b[1];
function Segment({a,b,helper=false}:{a:Point;b:Point;helper?:boolean}){return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={helper?accent:ink} strokeWidth={helper?1.5:1.8} strokeDasharray={helper?'5 3':undefined}/>}
function Mark({p,name,dx=0,dy=-11}:{p:Point;name:string;dx?:number;dy?:number}){return <g><circle cx={p[0]} cy={p[1]} r="2.6" fill={ink}/><text x={p[0]+dx} y={p[1]+dy} textAnchor="middle" dominantBaseline="middle" fill={ink} fontSize="12">{name}</text></g>}
function RightMark({o,a,b}:{o:Point;a:Point;b:Point}){const u=scale(unit(sub(a,o)),9),v=scale(unit(sub(b,o)),9);return <path d={`M${add(o,u).join(' ')} L${add(add(o,u),v).join(' ')} L${add(o,v).join(' ')}`} stroke={accent} strokeWidth="1.4" fill="none"/>}
function Circle({o=O,radius=r,helper=false}:{o?:Point;radius?:number;helper?:boolean}){return <circle cx={o[0]} cy={o[1]} r={radius} stroke={helper?accent:ink} strokeWidth="1.7" fill="none"/>}
function intersections(p:Point,direction:Point):[Point,Point]{const u=unit(direction),v=sub(p,O),b=dot(v,u),h=Math.sqrt(b*b-dot(v,v)+r*r);return [add(p,scale(u,-b-h)),add(p,scale(u,-b+h))];}
export function GeometryCircleDiagram({cells}:{cells:string[][]}){
 const mode=cells[0]?.[0],labels=cells.slice(1).filter(row=>row.length===2);if(!mode)return null;
 const p=(a:number)=>point(O,r,a),P:Point=[300,112];
 const tangentX=r*r/(P[0]-O[0]),tangentY=Math.sqrt(r*r-tangentX*tangentX),T:Point=[O[0]+tangentX,O[1]-tangentY],U:Point=[O[0]+tangentX,O[1]+tangentY];
 let graphic;
 if(mode==='chord'||mode==='concentric'){
 const M:Point=[O[0],O[1]+45],half=Math.sqrt(r*r-45*45),A:Point=[O[0]-half,M[1]],B:Point=[O[0]+half,M[1]];
 graphic=<><Circle/>{mode==='concentric'&&<Circle radius={45} helper/>}<Segment a={A} b={B}/><Segment a={O} b={M} helper/><Segment a={O} b={A} helper/><RightMark o={M} a={O} b={B}/><Mark p={O} name="O"/><Mark p={M} name="M" dy={14}/><Mark p={A} name="A" dx={-13} dy={8}/><Mark p={B} name="B" dx={13} dy={8}/></>;
 }else if(['inscribed','major-arc','diameter','same-segment','opposite-segments'].includes(mode)){
 const A=mode==='diameter'?p(180):p(145),B=mode==='diameter'?p(0):p(35),C=mode==='major-arc'?p(90):p(245),D=mode==='opposite-segments'?p(90):p(300),two=mode.endsWith('segment')||mode==='opposite-segments';
 graphic=<><Circle/><Segment a={A} b={C}/><Segment a={B} b={C}/><Segment a={A} b={B}/>{two&&<><Segment a={A} b={D} helper/><Segment a={B} b={D} helper/><Mark p={D} name="D" dy={mode==='opposite-segments'?14:-12}/></>}{!two&&mode!=='diameter'&&<><Segment a={O} b={A} helper/><Segment a={O} b={B} helper/></>}{mode==='diameter'&&<RightMark o={C} a={A} b={B}/>}<Mark p={O} name="O" dy={13}/><Mark p={A} name="A" dx={-13} dy={7}/><Mark p={B} name="B" dx={13} dy={7}/><Mark p={C} name="C" dy={mode==='major-arc'?14:-12}/></>;
 }else if(mode==='tangent'||mode==='two-tangents'||mode==='tangent-secant'){
 const A=p(0),B=p(180);
 graphic=<><Circle/><Segment a={P} b={T}/><Segment a={O} b={T} helper/><RightMark o={T} a={O} b={P}/><Mark p={T} name={mode==='two-tangents'?'A':'T'} dy={-14}/><Mark p={O} name="O" dy={-12}/><Mark p={P} name="P" dx={14} dy={0}/>{mode==='two-tangents'&&<><Segment a={P} b={U}/><Segment a={O} b={U} helper/><Segment a={O} b={P} helper/><RightMark o={U} a={O} b={P}/><Mark p={U} name="B" dy={14}/></>}{mode==='tangent'&&<Segment a={O} b={P} helper/>}{mode==='tangent-secant'&&<><Segment a={P} b={B}/><Mark p={A} name="A" dy={13}/><Mark p={B} name="B" dx={-12} dy={10}/></>}</>;
 }else if(mode==='alternate'){
 const A=p(90),B=p(20),C=p(225),X:Point=[A[0]+115,A[1]],Y:Point=[A[0]-115,A[1]];
 graphic=<><Circle/><Segment a={Y} b={X}/><Segment a={A} b={B}/><Segment a={A} b={C}/><Segment a={C} b={B}/><Segment a={O} b={A} helper/><RightMark o={A} a={O} b={X}/><Mark p={A} name="A" dy={15}/><Mark p={B} name="B" dx={12}/><Mark p={C} name="C" dx={-11}/><Mark p={X} name="X" dy={14}/><Mark p={Y} name="Y" dy={14}/></>;
 }else if(mode==='intersecting'){
 const I:Point=[139,120],[A,B]=intersections(I,[1,.3]),[C,D]=intersections(I,[.25,-1]);
 graphic=<><Circle/><Segment a={A} b={B}/><Segment a={C} b={D}/><Mark p={A} name="A" dx={-12}/><Mark p={B} name="B" dx={12} dy={11}/><Mark p={C} name="C" dy={14}/><Mark p={D} name="D"/><Mark p={I} name="P" dx={-10} dy={-12}/></>;
 }else if(mode==='secants'){
 const [A,B]=intersections(P,[-1,-.28]),[C,D]=intersections(P,[-1,.32]);
 graphic=<><Circle/><Segment a={P} b={B}/><Segment a={P} b={D}/><Mark p={P} name="P" dx={14} dy={0}/><Mark p={A} name="A" dy={-13}/><Mark p={B} name="B" dx={-11} dy={-10}/><Mark p={C} name="C" dy={14}/><Mark p={D} name="D" dx={-11} dy={13}/></>;
 }else if(mode==='common-direct'||mode==='common-transverse'){
 const C1:Point=[90,112],C2:Point=[275,112],R=55,s=31,sign=mode==='common-transverse'?-1:1,nx=(R-sign*s)/(C2[0]-C1[0]),normal:Point=[nx,-Math.sqrt(1-nx*nx)],A=add(C1,scale(normal,R)),B=add(C2,scale(normal,sign*s));
 graphic=<><Circle o={C1} radius={R}/><Circle o={C2} radius={s}/><Segment a={C1} b={C2} helper/><Segment a={C1} b={A} helper/><Segment a={C2} b={B} helper/><Segment a={A} b={B}/><RightMark o={A} a={C1} b={B}/><RightMark o={B} a={C2} b={A}/><Mark p={C1} name="O₁"/><Mark p={C2} name="O₂"/><Mark p={A} name="A"/><Mark p={B} name="B" dy={sign===1?-12:14}/></>;
 }else return null;
 return <figure className="pa-diagram" style={{margin:'8px 0'}}><svg viewBox="0 0 370 230" style={{display:'block',width:'100%',maxWidth:540,margin:'auto'}} role="img" aria-label={`Schematic ${mode}. ${labels.map(([k,v])=>k+': '+v).join('; ')}. Not to scale.`}>{graphic}</svg><div style={{display:'flex',flexWrap:'wrap',justifyContent:'center',gap:'4px 14px',fontSize:12}}>{labels.map(([k,v],i)=><span key={i}>{k}: <strong>{v}</strong></span>)}</div><figcaption className="muted" style={{fontSize:12,textAlign:'center'}}>Schematic · not to scale · use stated relationships</figcaption></figure>;
}
