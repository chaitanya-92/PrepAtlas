type Point=[number,number];
const ink='currentColor',accent='var(--primary)',muted='var(--muted)';
export function GeometryCoordinateTrigDiagram({cells}:{cells:string[][]}){
 const mode=cells[0]?.[0],given=cells.filter(row=>row[0]==='given').map(row=>[row[1],row[2]]);
 const points=cells.filter(row=>row[0]==='point'&&Number.isFinite(Number(row[2]))&&Number.isFinite(Number(row[3]))).map(row=>({id:row[1],x:Number(row[2]),y:Number(row[3])}));
 const label=(x:number,y:number,v:string,anchor:'middle'|'start'|'end'='middle')=><text x={x} y={y} fill={ink} textAnchor={anchor} fontSize="11">{v}</text>;
 let graphic;
 if(mode==='plane'&&points.length){
 const minX=Math.min(0,...points.map(p=>p.x)),maxX=Math.max(0,...points.map(p=>p.x)),minY=Math.min(0,...points.map(p=>p.y)),maxY=Math.max(0,...points.map(p=>p.y));
 const spanX=Math.max(1,maxX-minX),spanY=Math.max(1,maxY-minY),scale=Math.min(284/(spanX+2),174/(spanY+2));
 const cx=(minX+maxX)/2,cy=(minY+maxY)/2,X=(x:number)=>180+(x-cx)*scale,Y=(y:number)=>115-(y-cy)*scale;
 const step=(span:number)=>Math.max(1,Math.ceil(span/7)),sx=step(spanX),sy=step(spanY);
 const ticks=(min:number,max:number,delta:number)=>Array.from({length:Math.floor(max/delta)-Math.ceil(min/delta)+1},(_,i)=>(Math.ceil(min/delta)+i)*delta);
 const tx=ticks(minX,maxX,sx),ty=ticks(minY,maxY,sy),left=30,right=330,top=22,bottom=208;
 graphic=<><g stroke={muted} strokeOpacity=".16" strokeWidth="1">{tx.map(x=><line key={'x'+x} x1={X(x)} y1={top} x2={X(x)} y2={bottom}/>)}{ty.map(y=><line key={'y'+y} x1={left} y1={Y(y)} x2={right} y2={Y(y)}/>)}</g><path d={`M${left} ${Y(0)} H${right} m-6 -4 l6 4 -6 4 M${X(0)} ${bottom} V${top} m-4 6 l4 -6 4 6`} stroke={ink} strokeWidth="1.4" fill="none"/>{label(339,Y(0)+4,'x')}{label(X(0)+9,15,'y')}{tx.filter(x=>x!==0).map(x=><g key={'xt'+x}>{label(X(x),Math.min(bottom+12,Y(0)+13),String(x))}</g>)}{ty.filter(y=>y!==0).map(y=><g key={'yt'+y}>{label(Math.max(left,X(0)-7),Y(y)+4,String(y),'end')}</g>)}{cells.filter(row=>row[0]==='segment').map((row,i)=>{const a=points.find(p=>p.id===row[1]),b=points.find(p=>p.id===row[2]);return a&&b?<line key={i} x1={X(a.x)} y1={Y(a.y)} x2={X(b.x)} y2={Y(b.y)} stroke={accent} strokeWidth="2"/>:null;})}{points.map(p=><g key={p.id}><circle cx={X(p.x)} cy={Y(p.y)} r="3.5" fill={accent}/>{label(X(p.x),Y(p.y)-9,p.id)}</g>)}</>;
 }else if(mode==='triangle'){
 graphic=<><path d="M65 180 H295 V40 Z" stroke={ink} strokeWidth="1.8" fill="none"/><path d="M285 180 V170 H295" stroke={accent} fill="none"/>{label(51,194,'A')}{label(306,194,'B')}{label(305,30,'C')}{label(181,197,'Adjacent')}{label(319,111,'Opposite')}{label(166,100,'Hypotenuse')}<path d="M93 180 A28 28 0 0 0 89 165" stroke={accent} fill="none"/>{label(106,169,'θ')}</>;
 }else if(mode==='height'){
 const depression=given.some(([k])=>k==='Depression');
 graphic=<><path d="M34 192 H326 M288 192 V35" stroke={ink} strokeWidth="1.8" fill="none"/><path d="M274 192 V178 H288" stroke={accent} fill="none"/>{depression?<><path d="M55 163 H288 M55 163 L288 35 M288 35 H55" stroke={accent} strokeWidth="1.5" fill="none" strokeDasharray="5 3"/>{label(58,155,'Target','start')}{label(242,49,'45°')}</>:<><path d="M55 163 H288 M55 163 L288 35 M55 163 V192" stroke={accent} strokeWidth="1.5" fill="none" strokeDasharray="5 3"/>{label(58,153,'Observer','start')}{label(104,154,'45°')}</>}{label(309,34,'Top')}{label(180,208,'Horizontal distance')}</>;
 }
 return <figure className="pa-diagram" style={{margin:'8px 0'}}>{graphic&&<svg viewBox="0 0 360 230" style={{display:'block',width:'100%',maxWidth:540,margin:'auto'}} role="img" aria-label={mode==='plane'?'Coordinate plot of supplied points':'Schematic right-triangle relationship'}>{graphic}</svg>}<div style={{display:'flex',justifyContent:'center',flexWrap:'wrap',gap:'4px 14px',fontSize:12}}>{points.map(p=><span key={p.id}>{p.id} ({p.x}, {p.y})</span>)}{given.map(([k,v],i)=><span key={i}>{k}: <strong>{v}</strong></span>)}</div><figcaption className="muted" style={{fontSize:12,textAlign:'center'}}>{mode==='plane'?'Equal x/y scale · only supplied points plotted':graphic?'Schematic · not to scale · use supplied data':'Given information'}</figcaption></figure>;
}
