const ink='currentColor',accent='var(--primary)';
export function MensurationCompositeDiagram({cells}:{cells:string[][]}){
 const mode=cells[0]?.[0],labels=cells.slice(1).filter(r=>r.length===2&&r[1]!==''),given=Object.fromEntries(labels);
 const outline={stroke:ink,strokeWidth:1.6,fill:'none'};
 const shade={stroke:ink,strokeWidth:1.6,fill:accent,fillOpacity:.17};
 const guide={stroke:accent,strokeWidth:1.4,strokeDasharray:'5 3',fill:'none'};
 const txt=(x:number,y:number,v:string)=><text x={x} y={y} fill={ink} fontSize="12" textAnchor="middle">{v}</text>;
 let graphic;
 if(mode==='outside'||mode==='inside'){
 const outside=mode==='outside';
 graphic=<><path d="M48 39 H312 V201 H48 Z M72 63 H288 V177 H72 Z" fillRule="evenodd" {...shade}/><path d="M72 51 V63 M48 51 H72" {...guide}/>{txt(60,33,'w')}{txt(180,outside?170:219,outside?'Lawn length':'Field length')}{txt(180,119,outside?'Lawn':'Remaining field')}{txt(180,54,'Path')}</>;
 }else if(mode==='cross'){
 graphic=<><rect x="40" y="35" width="280" height="165" {...outline}/><path d="M40 102 H156 V35 H191 V102 H320 V129 H191 V200 H156 V129 H40 Z" {...shade}/><rect x="156" y="102" width="35" height="27" fill={accent} fillOpacity=".22" stroke={accent} strokeDasharray="3 3"/>{txt(92,95,'Lengthwise')}{txt(243,148,'Breadthwise')}{txt(174,119,'Overlap')}</>;
 }else if(mode==='ring'){
 graphic=<><path d="M270 115 A90 90 0 1 0 90 115 A90 90 0 1 0 270 115 Z M244 115 A64 64 0 1 0 116 115 A64 64 0 1 0 244 115 Z" {...shade} fillRule="evenodd"/><path d="M180 115 H270 M180 115 V51" {...guide}/><circle cx="180" cy="115" r="2.5" fill={ink}/>{txt(223,107,'R')}{txt(171,83,'r')}{txt(258,105,'w')}</>;
 }else if(mode==='cutout'||mode==='two-holes'){
 const two=mode==='two-holes';
 graphic=<>{two?<path d="M40 48 H320 V188 H40 Z M180 118 A70 70 0 1 0 40 118 A70 70 0 1 0 180 118 Z M320 118 A70 70 0 1 0 180 118 A70 70 0 1 0 320 118 Z" {...shade} fillRule="evenodd"/>:<path d="M100 38 H260 V198 H100 Z M260 118 A80 80 0 1 0 100 118 A80 80 0 1 0 260 118 Z" {...shade} fillRule="evenodd"/>}{txt(two?110:180,122,'Cutout')}{two&&txt(250,122,'Cutout')}</>;
 }else if(mode==='tiles'){
 graphic=<><rect x="48" y="42" width="264" height="154" {...shade}/>{Array.from({length:11},(_,i)=><path key={'v'+i} d={`M${48+24*i} 42 V196`} stroke={ink} strokeOpacity=".45"/>)}{Array.from({length:7},(_,i)=><path key={'h'+i} d={`M48 ${42+22*i} H312`} stroke={ink} strokeOpacity=".45"/>)}{txt(180,31,'Floor')}{txt(180,215,'Illustrative tile grid')}</>;
 }else if(mode==='fence'){
 graphic=<><path d="M147 191 H45 V40 H315 V191 H213" stroke={ink} strokeWidth="2.5" fill="none"/><path d="M147 191 H213" stroke={accent} strokeDasharray="4 3" strokeWidth="2"/>{txt(180,210,'Gate')}{txt(180,30,'Length')}{txt(180,115,'Field')}</>;
 }else if(mode==='circular-fence'){
 graphic=<><path d="M149 198 A86 86 0 1 1 211 198" stroke={ink} strokeWidth="2.5" fill="none"/><path d="M149 198 A86 86 0 0 0 211 198" stroke={accent} strokeDasharray="4 3" strokeWidth="2" fill="none"/><path d="M180 118 H266" {...guide}/>{txt(224,107,'r')}{txt(180,223,'Opening')}</>;
 }else if(mode==='room'){
 graphic=<><path d="M55 62 H255 V204 H55 Z M255 62 L309 24 V166 L255 204 Z" {...shade}/><path d="M55 62 L109 24 H309 M109 24 V166 L55 204 M109 166 H309" {...guide}/><path d="M83 204 V126 H122 V204 Z M172 93 H222 V133 H172 Z" fill="var(--background)" stroke={ink} strokeWidth="1.5"/>{txt(153,83,'Wall')}{txt(102,119,'Door')}{txt(197,85,'Window')}{txt(180,220,'Openings excluded')}</>;
 }else if(mode==='cap'||mode==='cone-cap'){
 const cap=mode==='cap';
 graphic=<><path d="M104 98 V189 A76 22 0 0 0 256 189 V98" {...shade}/>{cap?<path d="M104 98 A76 76 0 0 1 256 98" {...shade}/>:<path d="M104 98 L180 19 L256 98" {...shade}/>}<ellipse cx="180" cy="98" rx="76" ry="22" {...guide}/><path d="M104 189 A76 22 0 0 1 256 189 M180 98 H256" {...guide}/>{txt(220,89,'r')}{txt(273,148,'h')}{txt(180,224,'Dashed interface is internal')}</>;
 }else if(mode==='drill'){
 graphic=<><path d="M68 67 H250 V196 H68 Z M68 67 L114 32 H296 L250 67 Z M250 67 L296 32 V161 L250 196 Z" {...shade}/><ellipse cx="182" cy="49" rx="38" ry="13" fill="var(--background)" stroke={ink} strokeWidth="1.6"/><path d="M144 49 V178 M220 49 V178 M144 178 A38 13 0 0 0 220 178" {...guide}/>{txt(182,17,'Through-hole')}{txt(309,112,'h')}{txt(158,215,'Remaining block')}</>;
 }
 return <figure className="pa-diagram" style={{margin:'8px 0'}}>{graphic&&<svg viewBox="0 0 360 238" style={{display:'block',width:'100%',maxWidth:520,margin:'auto'}} role="img" aria-label={`Schematic ${mode}; ${labels.map(([k,v])=>k+': '+v).join('; ')}`}>{graphic}</svg>}<div style={{display:'flex',flexWrap:'wrap',justifyContent:'center',gap:'4px 14px',fontSize:12}}>{labels.map(([k,v],i)=><span key={i}>{k}: <strong>{v}</strong></span>)}</div><figcaption className="muted" style={{fontSize:12,textAlign:'center'}}>{graphic?'Schematic · not to scale · use supplied measurements':'Given information'}</figcaption></figure>;
}
