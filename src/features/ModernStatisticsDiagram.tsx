const ink='currentColor',accent='var(--primary)';
export function ModernStatisticsDiagram({cells}:{cells:string[][]}){
 const mode=cells[0]?.[0],rows=cells.slice(1).filter(r=>r.length===2),data=Object.fromEntries<string>(rows.map(row=>[row[0],row[1]] as const));
 const txt=(x:number,y:number,v:string,size=12)=><text x={x} y={y} fill={ink} fontSize={size} textAnchor="middle" dominantBaseline="middle">{v}</text>;
 const panel={stroke:ink,strokeWidth:1.25,fill:accent,fillOpacity:.07};
 let graphic;
 if(mode==='values'){
 const a=(data.Values||data['Known values']||'').split(',').map(z=>Number(z.trim()));
 if(a.length&&a.length<=10&&a.every(Number.isFinite)){const w=Math.min(48,Math.floor((320-6*(a.length-1))/a.length)),start=(360-a.length*w-6*(a.length-1))/2;
 graphic=<>{a.map((v,i)=><g key={i}><rect x={start+i*(w+6)} y="35" width={w} height="40" rx="5" {...panel}/>{txt(start+i*(w+6)+w/2,55,String(v))}</g>)}{txt(180,102,'Observations as supplied',11)}</>;}
 }else if(mode==='frequency'){
 const a=rows.map(([v,f])=>[Number(v),Number(f)]),max=Math.max(...a.map(r=>r[1]));
 if(a.length&&a.length<=10&&max>0&&a.every(r=>r.every(Number.isFinite)&&r[1]>=0)){let w=260/a.length;
 graphic=<><path d="M48 25 V150 H330" stroke={ink} fill="none"/>{a.map(([v,f],i)=><g key={i}><rect x={56+i*w} y={150-110*f/max} width={w*.65} height={110*f/max} fill={accent} fillOpacity=".17" stroke={accent}/>{txt(56+i*w+w*.325,140-110*f/max,String(f),11)}{txt(56+i*w+w*.325,165,String(v),11)}</g>)}{txt(180,185,'Value',11)}<text transform="translate(16 95) rotate(-90)" fontSize="11" fill={ink} textAnchor="middle">Frequency</text></>;}
 }else if(mode==='groups'){
 graphic=<><rect x="25" y="23" width="145" height="60" rx="6" {...panel}/><rect x="190" y="23" width="145" height="60" rx="6" {...panel}/>{txt(97,53,'Group A')}{txt(262,53,'Group B')}<path d="M97 83 V106 H262 V83 M180 106 V124" stroke={accent} fill="none"/><rect x="105" y="124" width="150" height="40" rx="6" {...panel}/>{txt(180,144,'Combined / selected')}</>;
 }else if(mode==='overlap'){
 graphic=<><circle cx="135" cy="88" r="65" stroke={accent} fill={accent} fillOpacity=".1"/><circle cx="225" cy="88" r="65" stroke={accent} fill={accent} fillOpacity=".1"/>{txt(102,88,'A only')}{txt(258,88,'B only')}{txt(180,88,'Both',10)}{txt(180,171,'Shared observations counted once in union',11)}</>;
 }else if(mode==='transform'){
 graphic=<><rect x="20" y="44" width="85" height="45" rx="5" {...panel}/>{txt(62,66,'X')}<path d="M105 66 H138 M132 61 L138 66 L132 71" stroke={accent} fill="none"/><rect x="138" y="44" width="85" height="45" rx="5" {...panel}/>{txt(180,66,'aX + b')}<path d="M223 66 H255 M249 61 L255 66 L249 71" stroke={accent} fill="none"/><rect x="255" y="44" width="85" height="45" rx="5" {...panel}/>{txt(297,66,'Y')}{txt(180,116,'Linear transformation',11)}</>;
 }
 return <figure className="pa-diagram" style={{margin:'8px 0'}}>{graphic&&<svg viewBox={mode==='frequency'?'0 0 360 200':mode==='groups'||mode==='overlap'?'0 0 360 190':'0 0 360 135'} style={{display:'block',width:'100%',maxWidth:520,margin:'auto'}} role="img" aria-label={`Statistical structure: ${mode}; ${rows.map(([k,v])=>k+': '+v).join('; ')}`}>{graphic}</svg>}<div style={{display:'flex',flexWrap:'wrap',gap:'4px 14px',justifyContent:'center',fontSize:12}}>{rows.map(([k,v],i)=><span key={i}>{k}: <strong>{v}</strong></span>)}</div><figcaption className="muted" style={{fontSize:12,textAlign:'center'}}>Supplied data and illustrative structure</figcaption></figure>;
}
