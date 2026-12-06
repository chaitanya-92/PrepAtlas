type Point=[number,number];
const ink='currentColor',accent='var(--primary)';
const mid=(a:Point,b:Point):Point=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
const mix=(a:Point,b:Point,t:number):Point=>[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])];
function Label({p,v,dx=0,dy=0}:{p:Point;v:string;dx?:number;dy?:number}){return v?<text x={p[0]+dx} y={p[1]+dy} textAnchor="middle" dominantBaseline="middle" fontSize="12" fill={ink}>{v}</text>:null}
function Segment({a,b,helper=false}:{a:Point;b:Point;helper?:boolean}){return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={helper?accent:ink} strokeWidth={helper?1.5:1.8} strokeDasharray={helper?'5 3':undefined}/>}
function Triangle({p,names,labels=[]}:{p:[Point,Point,Point];names:string[];labels?:string[]}){const [a,b,c]=p;return <><path d={`M${a.join(' ')} L${b.join(' ')} L${c.join(' ')} Z`} fill="none" stroke={ink} strokeWidth="1.8"/><Label p={a} v={names[0]} dy={-12}/><Label p={b} v={names[1]} dx={-13} dy={8}/><Label p={c} v={names[2]} dx={13} dy={8}/><Label p={mid(a,b)} v={labels[0]||''} dx={-15}/><Label p={mid(b,c)} v={labels[1]||''} dy={15}/><Label p={mid(a,c)} v={labels[2]||''} dx={15}/></>}
export function GeometrySimilarityDiagram({cells}:{cells:string[][]}){
 const [mode,...l]=cells[0]||[];if(!mode)return null;
 if(mode.startsWith('criteria-'))return <div className="pa-diagram" aria-label="Given triangle conditions"><strong>Given information</strong><p>{l[0]}</p><small>Use only the stated conditions; do not assume additional equalities.</small></div>;
 let graphic;
 if(mode==='pair'){
 graphic=<><Triangle p={[[85,67],[24,177],[146,177]]} names={['A','B','C']} labels={l.slice(0,3)}/><Triangle p={[[258,23],[168,177],[348,177]]} names={['D','E','F']} labels={l.slice(3,6)}/></>;
 }else if(mode==='nested'||mode==='nested-test'){
 const A:Point=[180,23],B:Point=[38,183],C:Point=[322,183],D=mix(A,B,.43),E=mix(A,C,mode==='nested-test'?.57:.43);
 graphic=<><Triangle p={[A,B,C]} names={['A','B','C']}/><Segment a={D} b={E}/><Label p={D} v="D" dx={-15}/><Label p={E} v="E" dx={15}/><Label p={mid(A,D)} v={l[0]||''} dx={-16}/><Label p={mid(D,B)} v={l[1]||''} dx={-16}/><Label p={mid(A,E)} v={l[2]||''} dx={16}/><Label p={mid(E,C)} v={l[3]||''} dx={16}/><Label p={mid(D,E)} v={l[4]||''} dy={-12}/><Label p={mid(B,C)} v={l[5]||''} dy={16}/>{mode==='nested'&&<g stroke={accent} strokeWidth="1.6" fill="none"><path d={`M${D[0]+24} ${D[1]-4} l6 4 -6 4 M${B[0]+24} ${B[1]-4} l6 4 -6 4`}/></g>}</>;
 }else if(mode==='shared'){
 const A:Point=[146,25],B:Point=[25,183],C:Point=[335,183],D=mix(B,C,.4);
 graphic=<><Triangle p={[A,B,C]} names={['A','B','C']}/><Segment a={A} b={D}/><Label p={D} v="D" dy={-12}/><Label p={mid(B,D)} v={l[0]||''} dy={15}/><Label p={mid(D,C)} v={l[1]||''} dy={15}/><Label p={[100,143]} v={l[2]||''}/><Label p={[220,143]} v={l[3]||''}/></>;
 }else if(mode==='right-altitude'){
 const A:Point=[30,173],B:Point=[138,29],C:Point=[330,173],D:Point=[138,173];
 graphic=<><Triangle p={[B,A,C]} names={['B','A','C']}/><Segment a={B} b={D} helper/><path d="M138 163 H148 V173 M130 39 L140 47 L148 37" stroke={accent} fill="none" strokeWidth="1.5"/><Label p={D} v="D" dy={15}/><Label p={mid(A,D)} v={l[0]||''} dy={15}/><Label p={mid(D,C)} v={l[1]||''} dy={15}/><Label p={[184,101]} v={l[2]||''}/></>;
 }else if(mode==='shadow'){
 graphic=<><path d="M30 170 H340 M30 170 V114 L114 170 M174 170 V58 L342 170" fill="none" stroke={ink} strokeWidth="1.8"/><path d="M30 160 H40 V170 M174 160 H184 V170" stroke={accent} fill="none"/><Label p={[30,142]} v={l[0]||''} dx={-13}/><Label p={[72,170]} v={l[1]||''} dy={15}/><Label p={[174,114]} v={l[2]||''} dx={-13}/><Label p={[258,170]} v={l[3]||''} dy={15}/></>;
 }else return null;
 return <figure className="pa-diagram" style={{margin:'8px 0'}}><svg viewBox="0 0 370 220" style={{display:'block',width:'100%',maxWidth:540,margin:'auto'}} role="img" aria-label={`Schematic ${mode}; supplied labels: ${l.filter(Boolean).join(', ')}. Not to scale; use only stated conditions.`}>{graphic}</svg><figcaption className="muted" style={{fontSize:12,textAlign:'center'}}>Schematic · not to scale · use only stated relationships</figcaption></figure>;
}
