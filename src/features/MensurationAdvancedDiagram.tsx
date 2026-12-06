const ink='currentColor',accent='var(--primary)';
export function MensurationAdvancedDiagram({cells}:{cells:string[][]}){
 const mode=cells[0]?.[0],labels=cells.slice(1).filter(r=>r.length===2);
 const line={stroke:ink,strokeWidth:1.7,fill:'none'};
 const dash={stroke:accent,strokeWidth:1.4,strokeDasharray:'5 3',fill:'none'};
 const txt=(x:number,y:number,v:string)=><text x={x} y={y} fill={ink} textAnchor="middle" fontSize="12">{v}</text>;
 let graphic;
 if(mode==='wall'){
 graphic=<><path d="M37 45 H323" stroke={ink} strokeWidth="5"/>{Array.from({length:17},(_,i)=><path key={i} d={`M${43+i*16} 45 l10 -12`} stroke={ink} strokeWidth="1"/>)}<path d="M72 45 V180 H288 V45" stroke={accent} strokeWidth="2.4" fill={accent} fillOpacity=".08"/>{txt(180,23,'Existing wall')}{txt(180,200,'y')}{txt(56,116,'x')}{txt(303,116,'x')}{txt(180,115,'Garden')}{txt(180,218,'Fencing: 2x + y')}</>;
 }else if(mode==='fold'){
 graphic=<><path d="M80 25 H260 V65 H310 V165 H260 V205 H80 V165 H30 V65 H80 Z" stroke={ink} strokeWidth="1.7" fill={accent} fillOpacity=".1"/><path d="M80 65 H260 V165 H80 Z" {...dash}/>{[[30,25,50,40],[260,25,50,40],[30,165,50,40],[260,165,50,40]].map(([x,y,w,h],i)=><g key={i}><rect x={x} y={y} width={w} height={h} {...dash}/><path d={`M${x+8} ${y+8} l${w-16} ${h-16} M${x+w-8} ${y+8} l${-w+16} ${h-16}`} stroke={accent} strokeWidth="1"/></g>)}{txt(170,116,'Folded base')}{txt(170,142,'(L − 2x) × (B − 2x)')}{txt(55,18,'Cut x')}{txt(170,219,'Fold along dashed lines')}</>;
 }else if(mode==='transfer'){
 graphic=<><path d="M30 42 V186 H151 V42 M211 42 V186 H330 V42" {...line}/><path d="M31 89 H150 V185 H31 Z M212 139 H329 V185 H212 Z" fill={accent} fillOpacity=".16"/><path d="M30 89 H151 M211 139 H330" stroke={accent} strokeWidth="1.7"/><path d="M151 168 H211 M151 178 H211" {...line}/><path d="M167 173 H195 l-7 -5 M195 173 l-7 5" stroke={accent} fill="none" strokeWidth="1.4"/>{txt(90,28,'Tank 1')}{txt(270,28,'Tank 2')}{txt(90,204,'Base area A₁')}{txt(270,204,'Base area A₂')}{txt(180,223,'Conserve liquid volume')}</>;
 }
 return <figure className="pa-diagram" style={{margin:'8px 0'}}>{graphic&&<svg viewBox="0 0 360 238" style={{display:'block',width:'100%',maxWidth:520,margin:'auto'}} role="img" aria-label={`Schematic ${mode}; ${labels.map(([k,v])=>k+': '+v).join('; ')}`}>{graphic}</svg>}<div style={{display:'flex',flexWrap:'wrap',justifyContent:'center',gap:'4px 14px',fontSize:12}}>{labels.map(([k,v],i)=><span key={i}>{k}: <strong>{v}</strong></span>)}</div><figcaption className="muted" style={{fontSize:12,textAlign:'center'}}>Schematic · not to scale · use supplied measurements</figcaption></figure>;
}
