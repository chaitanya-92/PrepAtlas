const ink='currentColor',accent='var(--primary)';
export function ModernProbabilityDiagram({cells}:{cells:string[][]}){
 const mode=cells[0]?.[0],rows=cells.slice(1).filter(r=>r.length===2),data=Object.fromEntries(rows);
 const outline={stroke:ink,strokeWidth:1.25,fill:accent,fillOpacity:.06};
 const txt=(x:number,y:number,v:string,size=12)=><text x={x} y={y} fill={ink} fontSize={size} textAnchor="middle" dominantBaseline="middle">{v}</text>;
 let graphic;
 if(mode==='venn'){
 const a=data.French?'French':'Python',b=data.German?'German':'Java';
 graphic=<><rect x="18" y="15" width="324" height="166" rx="5" {...outline}/><circle cx="137" cy="99" r="64" stroke={accent} fill={accent} fillOpacity=".1"/><circle cx="223" cy="99" r="64" stroke={accent} fill={accent} fillOpacity=".1"/>{txt(111,92,a)}{txt(111,110,'only',10)}{txt(249,92,b)}{txt(249,110,'only',10)}{txt(180,99,'Both',10)}{txt(180,25,'Population',10)}{txt(304,166,'Neither',10)}</>;
 }else if(mode==='dice'){
 graphic=<>{Array.from({length:6},(_,i)=><g key={'axis'+i}>{txt(82+i*36,24,String(i+1))}{txt(42,55+i*25,String(i+1))}</g>)}{Array.from({length:36},(_,i)=><g key={i}><rect x={65+i%6*36} y={43+Math.floor(i/6)*25} width="34" height="23" rx="2" {...outline}/>{txt(82+i%6*36,55+Math.floor(i/6)*25,'·')}</g>)}{txt(180,209,'Ordered pairs: first die × second die',11)}</>;
 }else if(mode==='bayes'||mode==='urn'||mode==='trials'){
 const bayes=mode==='bayes',urn=mode==='urn',a=bayes?'Factory A':urn?'Red first':'Success',b=bayes?'Factory B':urn?'Blue first':'Failure',a1=bayes?'Defective':urn?'Red':'Success',b1=bayes?'Nondefective':urn?'Blue':'Failure';
 graphic=<><rect x="12" y="86" width="74" height="36" rx="5" {...outline}/>{txt(49,104,bayes?'Source':urn?'Draw 1':'Trial 1',11)}{[57,151].map((y,i)=><g key={i}><path d={`M86 104 H102 V${y} H122`} stroke={accent} fill="none"/><rect x="122" y={y-18} width="88" height="36" rx="5" {...outline}/>{txt(166,y,i===0?a:b,11)}{[-20,20].map((dy,j)=><g key={j}><path d={`M210 ${y} H227 V${y+dy} H244`} stroke={accent} fill="none"/><rect x="244" y={y+dy-15} width="106" height="30" rx="4" {...outline}/>{txt(297,y+dy,j===0?a1:b1,10)}</g>)}</g>)}{txt(180,207,bayes?'Source × conditional outcome':urn?'Update counts after the first draw':'Illustrative two-stage tree',11)}</>;
 }else if(mode==='selection'){
 graphic=<><rect x="26" y="24" width="145" height="70" rx="5" {...outline}/><rect x="189" y="24" width="145" height="70" rx="5" {...outline}/>{txt(98,45,'Engineers')}{txt(98,72,data.Engineers||'?')}{txt(261,45,'Designers')}{txt(261,72,data.Designers||'?')}<path d="M98 94 V119 H261 V94 M180 119 V140" stroke={accent} fill="none"/><rect x="105" y="140" width="150" height="38" rx="5" {...outline}/>{txt(180,159,'Team size: '+(data['Team size']||'?'))}</>;
 }else if(mode==='cards'){
 graphic=<>{['♥','♦','♣','♠'].map((s,i)=><g key={s}><rect x={28+i*78} y="38" width="66" height="99" rx="6" {...outline}/><text x={61+i*78} y="85" fontSize="30" fill={i<2?'#b94b55':ink} textAnchor="middle">{s}</text>{txt(61+i*78,119,'13 ranks',10)}</g>)}{txt(180,164,'Standard deck · four suits',11)}</>;
 }
 return <figure className="pa-diagram" style={{margin:'8px 0'}}>{graphic&&<svg viewBox={mode==='dice'||mode==='bayes'||mode==='urn'||mode==='trials'?'0 0 360 225':'0 0 360 195'} style={{display:'block',width:'100%',maxWidth:520,margin:'auto'}} role="img" aria-label={`Probability structure: ${mode}; ${rows.map(([k,v])=>k+': '+v).join('; ')}`}>{graphic}</svg>}<div style={{display:'flex',flexWrap:'wrap',justifyContent:'center',gap:'4px 14px',fontSize:12}}>{rows.map(([k,v],i)=><span key={i}>{k}: <strong>{v}</strong></span>)}</div><figcaption className="muted" style={{fontSize:12,textAlign:'center'}}>Structural illustration · use the stated event and conditions</figcaption></figure>;
}
