const ink='currentColor',accent='var(--primary)';
export function ModernPermutationDiagram({cells}:{cells:string[][]}){
 const mode=cells[0]?.[0],rows=cells.slice(1).filter(r=>r.length===2),data=Object.fromEntries(rows);
 const rect={stroke:ink,strokeWidth:1.3,fill:accent,fillOpacity:.08};
 const txt=(x:number,y:number,v:string,size=12)=><text x={x} y={y} fill={ink} fontSize={size} textAnchor="middle" dominantBaseline="middle">{v}</text>;
 let graphic;
 if(mode==='circle'){
 const n=Number(data.People);if(Number.isInteger(n)&&n>=3&&n<=12){const pts=Array.from({length:n},(_,i)=>[180+72*Math.cos(-Math.PI/2+i*2*Math.PI/n),103+72*Math.sin(-Math.PI/2+i*2*Math.PI/n)]);
 graphic=<><circle cx="180" cy="103" r="50" stroke={ink} fill="none"/>{txt(180,103,'Table')}{pts.map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="13" {...rect}/>{txt(x,y,'?',12)}</g>)}{txt(180,202,'Unnumbered seats · rotations equivalent',11)}</>;}
 }else if(mode==='slots'||mode==='fixed'||mode==='multiset'||mode==='alternating'||mode==='block'||mode==='gaps'){
 const n=Number(data.Positions||data.People||data.Books||data.Letters),valid=Number.isInteger(n)&&n>0&&n<=10;
 const slot=(x:number,y:number,v:string,w=38)=><g><rect x={x} y={y} width={w} height="34" rx="4" {...rect}/>{txt(x+w/2,y+17,v,11)}</g>;
 if(mode==='block'){
 graphic=<>{slot(43,53,'A')}{slot(83,53,'B')}<rect x="36" y="46" width="92" height="48" rx="6" stroke={accent} strokeWidth="1.6" strokeDasharray="4 3" fill="none"/>{slot(153,53,'?')}{slot(203,53,'?')}{slot(253,53,'?')}{txt(82,112,'Example block',11)}{txt(224,112,'Other units',11)}{txt(180,149,'Keep every required group consecutive',11)}</>;
 }else if(mode==='gaps'){
 graphic=<>{[75,155,235].map((x,i)=><g key={i}>{slot(x,54,'?')}</g>)}{[53,133,213,293].map((x,i)=><g key={i}><circle cx={x} cy="71" r="8" stroke={accent} strokeDasharray="3 2" fill="none"/>{txt(x,105,'Gap',10)}</g>)}{txt(180,145,'Illustrative gaps around other objects',11)}</>;
 }else if(mode==='multiset'){
 const groups=['A','B','C'];graphic=<>{groups.map((g,i)=><g key={g}><rect x={30+i*110} y="43" width="80" height="52" rx="5" {...rect}/>{txt(70+i*110,62,g+' copies')}{txt(70+i*110,82,data[g+' copies']||'?')}</g>)}{txt(180,130,'Identical copies within each group',11)}</>;
 }else if(mode==='alternating'){
 graphic=<>{slot(58,52,'A')}{slot(99,52,'B')}{slot(140,52,'A')}{slot(181,52,'B')}{slot(222,52,'A')}{slot(263,52,'…')}{txt(180,120,'Illustrative alternating category pattern',11)}{txt(180,142,'Check whether the actual group sizes permit it',11)}</>;
 }else if(valid){
 const w=Math.min(38,Math.floor((320-(n-1)*6)/n)),start=(360-n*w-(n-1)*6)/2;
 graphic=<>{Array.from({length:n},(_,i)=><g key={i}>{slot(start+i*(w+6),52,i===0&&data.First?data.First:i===n-1&&data.Last?data.Last:'?',w)}{txt(start+i*(w+6)+w/2,100,String(i+1),10)}</g>)}{txt(180,136,'One object per position',11)}</>;
 }
 }
 return <figure className="pa-diagram" style={{margin:'8px 0'}}>{graphic&&<svg viewBox={mode==='circle'?'0 0 360 218':'0 0 360 164'} style={{display:'block',width:'100%',maxWidth:520,margin:'auto'}} role="img" aria-label={`Permutation structure: ${mode}; ${rows.map(([k,v])=>k+': '+v).join('; ')}`}>{graphic}</svg>}<div style={{display:'flex',justifyContent:'center',flexWrap:'wrap',gap:'4px 14px',fontSize:12}}>{rows.map(([k,v],i)=><span key={i}>{k}: <strong>{v}</strong></span>)}</div><figcaption className="muted" style={{fontSize:12,textAlign:'center'}}>Structural illustration · use stated restrictions</figcaption></figure>;
}
