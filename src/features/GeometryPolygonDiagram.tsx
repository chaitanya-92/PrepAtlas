type Point=[number,number];
const ink='currentColor',accent='var(--primary)';
const mid=(a:Point,b:Point):Point=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
export function GeometryPolygonDiagram({cells}:{cells:string[][]}){
 const mode=cells[0]?.[0],l=Object.fromEntries<string>(cells.slice(1).filter(r=>r.length===2).map(row=>[row[0],row[1]] as const));
 const n=Number(l.n),known=Number.isInteger(n)&&n>=3&&n<=60,center:Point=[180,112],r=82;
 const label=(p:Point,v:string,dx=0,dy=0)=><text x={p[0]+dx} y={p[1]+dy} fill={ink} fontSize="11" textAnchor="middle" dominantBaseline="middle">{v}</text>;
 const pts:Point[]=known?Array.from({length:n},(_,i)=>[center[0]+r*Math.cos(-Math.PI/2+2*Math.PI*i/n),center[1]+r*Math.sin(-Math.PI/2+2*Math.PI*i/n)]):[];
 const seg=(a:Point,b:Point,key:string,helper=true)=><line key={key} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={helper?accent:ink} strokeWidth={helper?1.2:1.7} strokeDasharray={helper?'4 3':undefined}/>;
 if(!mode)return null;
 const step=Number(l.steps),chord=known&&Number.isInteger(step)&&step>0&&step<n;
 const ap=known?mid(pts[0],pts[1]):center;
 return <figure className="pa-diagram" style={{margin:'8px 0'}}>
 {known&&mode!=='generic'&&<svg viewBox="0 0 360 224" style={{display:'block',width:'100%',maxWidth:500,margin:'auto'}} role="img" aria-label={`Schematic ${n}-sided polygon, ${mode}. Only stated regularity and measurements apply.`}>
 <polygon points={pts.map(p=>p.join(',')).join(' ')} stroke={ink} strokeWidth="1.8" fill="none"/>
 {mode==='fan'&&pts.slice(2,-1).map((p,i)=>seg(pts[0],p,'fan'+i))}
 {mode==='diagonals'&&n<=12&&pts.flatMap((a,i)=>pts.map((b,j)=>j>i+1&&!(i===0&&j===n-1)?seg(a,b,'d'+i+'-'+j):null))}
 {mode==='diagonals'&&n>12&&pts.slice(2,-1).map((p,i)=>seg(pts[0],p,'fan'+i))}
 {mode==='hexagon'&&pts.map((p,i)=>seg(center,p,'r'+i))}
 {mode==='apothem'&&<>{seg(center,pts[0],'r0')}{seg(center,pts[1],'r1')}{seg(center,ap,'ap')}{label(mid(center,ap),'a',14)}<circle cx={center[0]} cy={center[1]} r="2.5" fill={accent}/>{label(mid(pts[0],pts[1]),l.side||'s',18,-10)}</>}
 {mode==='chord'&&chord&&<>{seg(center,pts[0],'r0')}{seg(center,pts[step],'r1')}{seg(pts[0],pts[step],'chord',false)}<circle cx={center[0]} cy={center[1]} r="2.5" fill={accent}/>{label(center,'O',-13,10)}{label(pts[0],'A',0,-12)}{label(pts[step],'B',12,8)}</>}
 {mode==='symmetry'&&seg(pts[0],[center[0],center[1]+r],'axis')}
 {mode==='angles'&&<>{seg(pts[0],pts[1],'edge',false)}<circle cx={pts[0][0]} cy={pts[0][1]} r="3" fill={accent}/>{label([180,48],'A',0,4)}</>}
 {n<=18&&mode!=='chord'&&pts.map((p,i)=><circle key={i} cx={p[0]} cy={p[1]} r="2" fill={ink}/>)}
 </svg>}
 {Object.keys(l).length>0&&<div style={{display:'flex',flexWrap:'wrap',justifyContent:'center',gap:'4px 14px',fontSize:12}}>{Object.entries(l).filter(([,v])=>v!=='').map(([k,v])=><span key={k}>{k==='n'?'Sides':k}: <strong>{v}</strong></span>)}</div>}
 <figcaption className="muted" style={{fontSize:12,textAlign:'center'}}>{known&&mode!=='generic'?'Schematic · not to scale · use only stated properties':'Given information · side count not illustrated'}{mode==='diagonals'&&n>12?' · diagonals from one vertex shown':''}</figcaption></figure>;
}
