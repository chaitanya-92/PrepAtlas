type Point=[number,number];
const polar=(o:Point,r:number,a:number):Point=>[o[0]+r*Math.cos(a*Math.PI/180),o[1]-r*Math.sin(a*Math.PI/180)];
const stroke='currentColor',accent='var(--primary)';
function Ray({o,a,r=87,label}:{o:Point;a:number;r?:number;label?:string}){const p=polar(o,r,a),t=polar(o,r+12,a);return <g><line x1={o[0]} y1={o[1]} x2={p[0]} y2={p[1]} stroke={stroke} strokeWidth="1.8"/>{label&&<text x={t[0]} y={t[1]} dominantBaseline="middle" textAnchor="middle" fill={stroke} fontSize="12">{label}</text>}</g>}
function Sector({o,start,end,label,r=24}:{o:Point;start:number;end:number;label:string;r?:number}){if(!label)return null;const a=polar(o,r,start),b=polar(o,r,end),t=polar(o,r+27,(start+end)/2);return <g><path d={`M${a[0]} ${a[1]} A${r} ${r} 0 ${end-start>180?1:0} 0 ${b[0]} ${b[1]}`} stroke={accent} strokeWidth="1.6" fill="none"/><text x={t[0]} y={t[1]} textAnchor="middle" dominantBaseline="middle" fill={stroke} fontSize="11" fontWeight={label==='?'?700:500}>{label}</text></g>}
export function GeometryAngleDiagram({cells}:{cells:string[][]}){
 const [mode,...labels]=cells[0]||[];const o:Point=[180,116],upper:Point=[206,63],lower:Point=[154,157];
 const sector=(start:number,end:number,i:number,origin=o,r=24)=><Sector key={i} o={origin} start={start} end={end} label={labels[i]||''} r={r}/>;
 let graphic;
 if(mode?.startsWith('parallel-')){
 const L1=polar(upper,68,61),L2=polar(lower,68,241);
 graphic=<><line x1="32" x2="328" y1="63" y2="63" stroke={stroke} strokeWidth="1.8"/><line x1="32" x2="328" y1="157" y2="157" stroke={stroke} strokeWidth="1.8"/><line x1={L1[0]} y1={L1[1]} x2={L2[0]} y2={L2[1]} stroke={stroke} strokeWidth="1.8"/><path d="M88 58 L95 63 L88 68 M88 152 L95 157 L88 162" stroke={accent} strokeWidth="1.8" fill="none"/><text x="332" y="56" fill={stroke} fontSize="11">l</text><text x="332" y="150" fill={stroke} fontSize="11">m</text>{sector(180,241,0,upper,21)}{mode==='parallel-alt'?sector(0,61,1,lower,21):mode==='parallel-cor'?sector(180,241,1,lower,21):sector(61,180,1,lower,21)}</>;
 }else{
 let rays:number[]=[],names:string[]=[],angles:[number,number][]=[];
 if(mode==='right'){rays=[0,40,90];names=['A','C','B'];angles=[[0,40],[40,90]];}
 else if(mode==='linear'){rays=[0,65,180];names=['A','C','B'];angles=[[0,65],[65,180]];}
 else if(mode==='point'){rays=[0,70,155,235];names=['','','',''];angles=[[0,70],[70,155],[155,235],[235,360]];}
 else if(mode==='vertical'){rays=[0,50,180,230];names=['A','C','B','D'];angles=[[0,50],[50,180],[180,230],[230,360]];}
 else if(mode==='bisector'){rays=[0,35,70];names=['A','C','B'];angles=[[0,35],[35,70]];}
 else if(mode==='bisector-linear'){rays=[0,40,80,130,180];names=['A','C','D','E','B'];angles=[[0,40],[40,80],[80,130],[130,180]];}
 else return null;
 graphic=<>{rays.map((a,i)=><Ray key={i} o={o} a={a} label={names[i]}/>)}{mode==='right'&&<path d={`M${o[0]+12} ${o[1]} V${o[1]-12} H${o[0]}`} stroke={stroke} fill="none"/>}{angles.map(([start,end],i)=>sector(start,end,i,o,mode==='bisector'||mode==='bisector-linear'?18:24))}<circle cx={o[0]} cy={o[1]} r="2.5" fill={stroke}/><text x={o[0]+6} y={o[1]+16} fontSize="11" fill={stroke}>O</text></>;
 }
 return <figure className="pa-diagram" style={{margin:'8px 0'}}><svg viewBox="0 0 360 230" style={{display:'block',width:'100%',maxWidth:520,margin:'auto'}} role="img" aria-label={`Schematic ${mode} angle diagram; marked sectors: ${labels.filter(Boolean).join(', ')}. Not to scale.`}>{graphic}</svg><figcaption className="muted" style={{fontSize:12,textAlign:'center'}}>Schematic · not to scale · use the stated angle relationships</figcaption></figure>;
}
