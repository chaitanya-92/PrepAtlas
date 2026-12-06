const ink='currentColor',accent='var(--primary)';
export function ModernCombinationDiagram({cells}:{cells:string[][]}){
 const mode=cells[0]?.[0],rows=cells.slice(1).filter(r=>r.length===2),data=Object.fromEntries<string>(rows.map(row=>[row[0],row[1]] as const));
 const panel={stroke:ink,strokeWidth:1.3,fill:accent,fillOpacity:.06};
 const txt=(x:number,y:number,v:string,size=12)=><text x={x} y={y} fontSize={size} fill={ink} textAnchor="middle" dominantBaseline="middle">{v}</text>;
 let graphic;
 if(mode==='select'||mode==='restricted'){
 const n=Number(data.Available||data.Candidates||data.People),k=Number(data.Choose||data.Seats||data['Pair size']);
 const valid=Number.isInteger(n)&&n>0&&n<=24;
 if(valid)graphic=<>{Array.from({length:n},(_,i)=><g key={i}><circle cx={42+(i%12)*25} cy={35+Math.floor(i/12)*30} r="9" {...panel}/>{txt(42+(i%12)*25,35+Math.floor(i/12)*30,String(i+1),9)}</g>)}<path d="M180 85 V106 l-5 -6 M180 106 l5 -6" stroke={accent} fill="none"/><rect x="82" y="116" width="196" height="40" rx="6" {...panel}/>{txt(180,136,`Choose ${Number.isFinite(k)?k:'?'} · order irrelevant`)}{mode==='restricted'&&txt(180,177,'Apply compulsory and excluded conditions',11)}</>;
 }else if(mode==='categories'){
 graphic=<><rect x="20" y="23" width="145" height="76" rx="6" {...panel}/><rect x="195" y="23" width="145" height="76" rx="6" {...panel}/>{txt(92,43,data.Analysts?'Analysts':'Group A')}{txt(92,65,data.Analysts||data['Group A']||'?')}{txt(92,85,data['Choose A']?'Choose '+data['Choose A']:'Apply condition',11)}{txt(267,43,data.Developers?'Developers':'Group B')}{txt(267,65,data.Developers||data['Group B']||'?')}{txt(267,85,data['Choose B']?'Choose '+data['Choose B']:'Apply condition',11)}<path d="M92 99 V118 H267 V99 M180 118 V137" stroke={accent} strokeWidth="1.4" fill="none"/><rect x="107" y="137" width="146" height="38" rx="5" {...panel}/>{txt(180,156,'One selected group')}</>;
 }else if(mode==='groups'){
 const sizes=(data['Team sizes']||data['Group sizes']||'').split(',').map(s=>s.trim()).filter(Boolean),n=sizes.length,w=90,gap=15,start=(360-n*w-(n-1)*gap)/2;
 graphic=<>{sizes.map((s,i)=><g key={i}><rect x={start+i*(w+gap)} y="45" width={w} height="68" rx="6" {...panel}/>{txt(start+i*(w+gap)+w/2,65,'Group '+(i+1))}{txt(start+i*(w+gap)+w/2,92,s+' objects')}</g>)}{txt(180,137,'Disjoint groups · use stated labelling',11)}</>;
 }else if(mode==='bars'){
 graphic=<>{[0,1,2,4,6,7,8].map((i)=><circle key={i} cx={52+i*30} cy="65" r="8" fill={accent} fillOpacity=".18" stroke={ink}/>)}{[3,5].map(i=><path key={i} d={`M${52+i*30} 45 V85`} stroke={accent} strokeWidth="2"/>)}{txt(82,105,'Recipient 1',10)}{txt(172,105,'Recipient 2',10)}{txt(262,105,'Recipient 3',10)}{txt(180,143,'Illustrative stars and bars · allocate minimums first',10)}</>;
 }else if(mode==='gaps'){
 graphic=<>{Array.from({length:7},(_,i)=><g key={i}><rect x={23+i*46} y="47" width="38" height="38" rx="5" stroke={i%2===0?accent:ink} strokeDasharray={i%2===0?undefined:'4 3'} fill={accent} fillOpacity={i%2===0?.16:0}/>{txt(42+i*46,66,i%2===0?'✓':'gap',10)}</g>)}{txt(180,114,'Example: keep one unselected position between choices',10)}{txt(180,138,'Actual number of positions and selections below',10)}</>;
 }else if(mode==='points'){
 graphic=<><path d="M60 115 H220" stroke={accent} strokeDasharray="4 3"/>{[[60,115],[140,115],[220,115],[104,42],[287,65]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="4" fill={ink}/>)}{txt(180,145,'Illustrative collinear triple · excluded as a triangle',10)}</>;
 }else if(mode==='grid'){
 const a=Number(data['Vertical lines']),b=Number(data['Horizontal lines']);
 if(Number.isInteger(a)&&Number.isInteger(b)&&a>=2&&b>=2&&a<=20&&b<=20)graphic=<>{Array.from({length:a},(_,i)=><line key={'v'+i} x1={42+i*276/(a-1)} y1="22" x2={42+i*276/(a-1)} y2="148" stroke={ink} strokeOpacity=".6"/>)}{Array.from({length:b},(_,i)=><line key={'h'+i} x1="42" y1={22+i*126/(b-1)} x2="318" y2={22+i*126/(b-1)} stroke={ink} strokeOpacity=".6"/>)}{txt(180,171,'A rectangle uses two lines from each direction',11)}</>;
 }
 return <figure className="pa-diagram" style={{margin:'8px 0'}}>{graphic&&<svg viewBox="0 0 360 195" style={{display:'block',width:'100%',maxWidth:520,margin:'auto'}} role="img" aria-label={`Combination structure: ${mode}; ${rows.map(([k,v])=>k+': '+v).join('; ')}`}>{graphic}</svg>}<div style={{display:'flex',flexWrap:'wrap',justifyContent:'center',gap:'4px 14px',fontSize:12}}>{rows.map(([k,v],i)=><span key={i}>{k}: <strong>{v}</strong></span>)}</div><figcaption className="muted" style={{fontSize:12,textAlign:'center'}}>Structural illustration · use the stated selection conditions</figcaption></figure>;
}
