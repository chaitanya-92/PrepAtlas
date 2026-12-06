const ink='currentColor',accent='var(--primary)';
export function ModernCountingDiagram({cells}:{cells:string[][]}){
 const mode=cells[0]?.[0],rows=cells.slice(1).filter(r=>r.length===2),data=Object.fromEntries(rows);
 const n=Number(data.Positions),validN=Number.isInteger(n)&&n>=1&&n<=10;
 const border={stroke:ink,strokeWidth:1.3,fill:accent,fillOpacity:.07};
 const link={stroke:accent,strokeWidth:1.5,fill:'none'};
 const txt=(x:number,y:number,v:string,size=12)=><text x={x} y={y} fontSize={size} fill={ink} textAnchor="middle" dominantBaseline="middle">{v}</text>;
 let graphic;
 if(mode==='alternatives'||mode==='branches'){
 const branch=mode==='branches',count=branch?2:Math.min(3,rows.length),ys=Array.from({length:count},(_,i)=>count===2?53+i*80:35+i*57);
 graphic=<><rect x="12" y="69" width="86" height="42" rx="6" {...border}/>{txt(55,90,'Choose one')}{ys.map((y,i)=><g key={i}><path d={`M98 90 H119 V${y} H144`} {...link}/><rect x="144" y={y-17} width="84" height="34" rx="5" {...border}/>{txt(186,y,branch?'Route '+(i+1):'Case '+(i+1))}{branch&&<><path d={`M228 ${y} H254`} {...link}/><rect x="254" y={y-17} width="96" height="34" rx="5" {...border}/>{txt(302,y,'Continue')}</>}</g>)}{txt(180,185,branch?'Multiply within a route; add disjoint routes':'Only one alternative is selected',11)}</>;
 }else if(mode==='stages'||mode==='digits'){
 const count=mode==='digits'&&validN?n:rows.filter(r=>r[0]!=='Total outfits').length;
 const shown=Math.min(5,Math.max(1,count)),w=52,gap=12,start=(360-(shown*w+(shown-1)*gap))/2;
 graphic=<>{Array.from({length:shown},(_,i)=><g key={i}><rect x={start+i*(w+gap)} y="42" width={w} height="48" rx="5" {...border}/>{txt(start+i*(w+gap)+w/2,66,mode==='digits'?'D'+(i+1):'Step '+(i+1),11)}{i<shown-1&&txt(start+i*(w+gap)+w+gap/2,66,'×',14)}</g>)}{txt(180,115,mode==='digits'?'One digit per position':'Complete every stage',12)}{mode==='digits'&&txt(180,135,data['Leading zero']==='Allowed'?'First digit may be zero':'First digit cannot be zero',11)}</>;
 }else if(mode==='complement'){
 graphic=<><rect x="32" y="30" width="296" height="122" rx="7" {...border}/><rect x="48" y="65" width="122" height="69" rx="5" stroke={accent} strokeDasharray="4 3" fill="none"/>{txt(180,46,'All outcomes')}{txt(109,99,'No occurrence')}{txt(247,99,'At least one')}{txt(180,173,'Two disjoint, exhaustive cases',11)}</>;
 }else if(mode==='overlap'){
 graphic=<><rect x="30" y="20" width="300" height="140" rx="5" {...border}/><circle cx="140" cy="90" r="52" stroke={accent} fill={accent} fillOpacity=".12"/><circle cx="220" cy="90" r="52" stroke={accent} fill={accent} fillOpacity=".12"/>{txt(123,90,'A')}{txt(237,90,'B')}{txt(180,90,'Both',10)}{txt(180,178,'Intersection belongs to both sets',11)}</>;
 }
 return <figure className="pa-diagram" style={{margin:'8px 0'}}>{graphic&&<svg viewBox={mode==='stages'||mode==='digits'?'0 0 360 150':'0 0 360 200'} style={{display:'block',width:'100%',maxWidth:520,margin:'auto'}} role="img" aria-label={`Counting structure: ${mode}; ${rows.map(([k,v])=>k+': '+v).join('; ')}`}>{graphic}</svg>}<div style={{display:'flex',flexWrap:'wrap',justifyContent:'center',gap:'4px 14px',fontSize:12}}>{rows.map(([k,v],i)=><span key={i}>{k}: <strong>{v}</strong></span>)}</div><figcaption className="muted" style={{fontSize:12,textAlign:'center'}}>Structural illustration · not a count of actual outcomes</figcaption></figure>;
}
