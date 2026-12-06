type Point=[number,number];
const ink='currentColor',accent='var(--primary)';
const polar=(a:number):Point=>[180+80*Math.cos(a*Math.PI/180),118+80*Math.sin(a*Math.PI/180)];
export function Mensuration2DDiagram({cells}:{cells:string[][]}){
 const mode=cells[0]?.[0],labels=cells.slice(1).filter(r=>r.length===2),given=Object.fromEntries(labels);
 const shape={stroke:ink,strokeWidth:1.8,fill:accent,fillOpacity:.09};
 const helper={stroke:accent,strokeWidth:1.5,strokeDasharray:'5 3',fill:'none'};
 let graphic;
 if(mode==='rectangle')graphic=<><rect x="68" y="48" width="224" height="132" {...shape}/><text x="180" y="198" fill={ink} textAnchor="middle" fontSize="12">Length</text><text x="306" y="114" fill={ink} textAnchor="middle" fontSize="12" transform="rotate(90 306 114)">Breadth</text></>;
 else if(mode==='triangle'||mode==='equilateral'){
 const eq=mode==='equilateral',A:Point=eq?[180,28]:[72,44],B:Point=[72,184],C:Point=eq?[288,184]:[288,184],D:Point=[A[0],184];
 graphic=<><polygon points={[A,B,C].map(p=>p.join(',')).join(' ')} {...shape}/>{eq?<line x1={A[0]} y1={A[1]} x2={D[0]} y2={D[1]} {...helper}/>:null}<path d={eq?'M180 174 H190 V184':'M72 174 H82 V184'} stroke={accent} fill="none"/><text x="180" y="201" textAnchor="middle" fontSize="12" fill={ink}>Base</text>{given.AB&&<g fontSize="12" fill={ink}><text x="58" y="117" textAnchor="end">AB</text><text x="180" y="177" textAnchor="middle">BC</text><text x="196" y="102">AC</text></g>}</>;
 }else if(mode==='parallelogram'||mode==='trapezium'){
 const trap=mode==='trapezium',A:Point=[102,43],B:Point=[trap?247:318,43],C:Point=[286,182],D:Point=[40,182];
 graphic=<><polygon points={[A,B,C,D].map(p=>p.join(',')).join(' ')} {...shape}/><line x1={A[0]} y1={A[1]} x2={A[0]} y2={D[1]} {...helper}/><path d="M102 172 H112 V182" stroke={accent} fill="none"/><text x="115" y="112" fill={ink} fontSize="12">h</text>{trap&&<text x="174" y="31" fill={ink} fontSize="12" textAnchor="middle">Base 1</text>}<text x="164" y="200" fill={ink} fontSize="12" textAnchor="middle">{trap?'Base 2':'Base'}</text></>;
 }else if(mode==='rhombus')graphic=<><polygon points="180,26 302,118 180,210 58,118" {...shape}/><path d="M58 118 H302 M180 26 V210" {...helper}/><path d="M180 108 H190 V118" stroke={accent} fill="none"/><text x="229" y="108" fill={ink} fontSize="12">d₁</text><text x="189" y="68" fill={ink} fontSize="12">d₂</text></>;
 else if(mode==='circle')graphic=<><circle cx="180" cy="118" r="80" {...shape}/><circle cx="180" cy="118" r="2.5" fill={ink}/>{given.Diameter?<line x1="100" y1="118" x2="260" y2="118" {...helper}/>:<line x1="180" y1="118" x2="260" y2="118" {...helper}/>}<text x="219" y="108" fill={ink} fontSize="12">{given.Diameter?'d':'r'}</text></>;
 else if(mode==='semicircle')graphic=<><path d="M100 160 A80 80 0 0 1 260 160 Z" {...shape}/><line x1="180" y1="160" x2="180" y2="80" {...helper}/><text x="190" y="125" fill={ink} fontSize="12">r</text></>;
 else if(mode==='quarter')graphic=<><path d="M125 170 H225 A100 100 0 0 0 125 70 Z" {...shape}/><path d="M125 160 H135 V170" stroke={accent} fill="none"/><text x="112" y="122" fill={ink} fontSize="12">r</text><text x="172" y="187" fill={ink} fontSize="12">r</text></>;
 else if(mode==='sector'||mode==='segment'||mode==='major-segment'){
 const theta=Number.parseFloat(given.Angle||'90'),A=polar(-90-theta/2),B=polar(-90+theta/2),arc=`M${A.join(' ')} A80 80 0 0 1 ${B.join(' ')}`,major=mode==='major-segment';
 const d=mode==='sector'?`M180 118 L${A.join(' ')} A80 80 0 ${theta>180?1:0} 1 ${B.join(' ')} Z`:major?`M${B.join(' ')} A80 80 0 1 1 ${A.join(' ')} Z`:arc+' Z';
 graphic=<><circle cx="180" cy="118" r="80" stroke={ink} strokeOpacity=".5" fill="none"/><path d={d} {...shape} fillOpacity=".18"/><path d={`M${A.join(' ')} L180 118 L${B.join(' ')}`} {...helper}/><circle cx="180" cy="118" r="2.5" fill={ink}/><text x="180" y="108" textAnchor="middle" fill={ink} fontSize="12">{theta}°</text></>;
 }else if(mode==='stadium')graphic=<><path d="M104 61 H256 A57 57 0 0 1 256 175 H104 A57 57 0 0 1 104 61 Z" {...shape}/><path d="M104 61 V175 M256 61 V175" {...helper}/><line x1="104" y1="118" x2="47" y2="118" {...helper}/><text x="75" y="107" fill={ink} fontSize="12">r</text><text x="180" y="194" fill={ink} fontSize="12" textAnchor="middle">Straight length</text></>;
 else if(mode==='cutout')graphic=<><path d="M98 36 H262 V200 H98 Z M262 118 A82 82 0 1 0 98 118 A82 82 0 1 0 262 118 Z" {...shape} fillRule="evenodd" fillOpacity=".2"/><line x1="180" y1="118" x2="262" y2="118" {...helper}/><text x="218" y="108" fill={ink} fontSize="12">r</text></>;
 return <figure className="pa-diagram" style={{margin:'8px 0'}}>{graphic&&<svg viewBox="0 0 360 230" style={{display:'block',width:'100%',maxWidth:500,margin:'auto'}} role="img" aria-label={`Schematic ${mode}. ${labels.map(([k,v])=>k+': '+v).join('; ')}`}>{graphic}</svg>}<div style={{display:'flex',flexWrap:'wrap',justifyContent:'center',gap:'4px 14px',fontSize:12}}>{labels.map(([k,v],i)=><span key={i}>{k}: <strong>{v}</strong></span>)}</div><figcaption className="muted" style={{fontSize:12,textAlign:'center'}}>{graphic?'Schematic · not to scale · use supplied dimensions':'Given information'}</figcaption></figure>;
}
