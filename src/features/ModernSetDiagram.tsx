const ink='currentColor',accent='var(--primary)';
export function ModernSetDiagram({cells}:{cells:string[][]}){
 const mode=cells[0]?.[0],rows=cells.slice(1).filter(r=>r.length===2),data=Object.fromEntries(rows);
 const txt=(x:number,y:number,v:string,size=12)=><text x={x} y={y} fill={ink} fontSize={size} textAnchor="middle" dominantBaseline="middle">{v}</text>;
 const circle={stroke:accent,strokeWidth:1.5,fill:accent,fillOpacity:.09};
 let graphic;
 if(mode==='two'){
 graphic=<><rect x="15" y="15" width="330" height="178" rx="5" fill="none" stroke={ink}/><circle cx="136" cy="103" r="67" {...circle}/><circle cx="224" cy="103" r="67" {...circle}/>{txt(95,91,'A only')}{txt(265,91,'B only')}{txt(180,103,'Both',11)}{txt(180,26,'Universe',11)}{txt(307,178,'Neither',10)}</>;
 }else if(mode==='three'||mode==='survey'){
 const label=(key:string,fallback:string)=>mode==='survey'&&data[key]!==undefined?data[key]:fallback;
 graphic=<><rect x="15" y="12" width="330" height="234" rx="5" fill="none" stroke={ink}/><circle cx="137" cy="99" r="68" {...circle}/><circle cx="223" cy="99" r="68" {...circle}/><circle cx="180" cy="171" r="68" {...circle}/>{txt(94,46,'A')}{txt(266,46,'B')}{txt(180,226,'C')}{txt(110,84,label('Only A','A only'),11)}{txt(250,84,label('Only B','B only'),11)}{txt(180,199,label('Only C','C only'),11)}{txt(180,75,label('AB only','AB only'),10)}{txt(132,147,label('AC only','AC only'),10)}{txt(228,147,label('BC only','BC only'),10)}{txt(180,122,label('All three','ABC'),10)}{txt(307,223,label('None','None'),10)}</>;
 }else if(mode==='subsets'){
 graphic=<><rect x="24" y="35" width="110" height="55" rx="6" stroke={ink} fill={accent} fillOpacity=".08"/>{txt(79,62,'One element')}<path d="M134 62 H165 V32 H200 M165 62 V107 H200" stroke={accent} strokeWidth="1.5" fill="none"/><rect x="200" y="15" width="136" height="34" rx="5" stroke={ink} fill="none"/><rect x="200" y="90" width="136" height="34" rx="5" stroke={ink} fill="none"/>{txt(268,32,'Include')}{txt(268,107,'Exclude')}{txt(180,149,'Apply any required or excluded elements',11)}</>;
 }
 return <figure className="pa-diagram" style={{margin:'8px 0'}}>{graphic&&<svg viewBox={mode==='three'||mode==='survey'?'0 0 360 258':mode==='subsets'?'0 0 360 165':'0 0 360 205'} style={{display:'block',width:'100%',maxWidth:520,margin:'auto'}} role="img" aria-label={`Set structure: ${mode}; ${rows.map(([k,v])=>k+': '+v).join('; ')}`}>{graphic}</svg>}<div style={{display:'flex',flexWrap:'wrap',justifyContent:'center',gap:'4px 14px',fontSize:12}}>{rows.map(([k,v],i)=><span key={i}>{k}: <strong>{v}</strong></span>)}</div><figcaption className="muted" style={{fontSize:12,textAlign:'center'}}>Schematic · regions are not proportional to population · only supplied values shown</figcaption></figure>;
}
