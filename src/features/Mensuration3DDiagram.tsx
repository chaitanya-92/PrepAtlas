const ink='currentColor',accent='var(--primary)';
export function Mensuration3DDiagram({cells}:{cells:string[][]}){
 const mode=cells[0]?.[0],labels=cells.slice(1).filter(r=>r.length===2),given=Object.fromEntries(labels);
 const solid={stroke:ink,strokeWidth:1.6,fill:accent,fillOpacity:.09};
 const edge={stroke:ink,strokeWidth:1.6,fill:'none'};
 const helper={stroke:accent,strokeWidth:1.4,strokeDasharray:'5 3',fill:'none'};
 const text=(x:number,y:number,label:string)=><text x={x} y={y} textAnchor="middle" fill={ink} fontSize="12">{label}</text>;
 let graphic;
 if(['cube','cuboid','open-box','prism','displacement'].includes(mode)){
 const left=mode==='cube'||mode==='prism'?110:70,right=mode==='cube'||mode==='prism'?230:245,top=80,bottom=205,dx=46,dy=-35;
 const open=mode==='open-box'||mode==='displacement';
 graphic=<><path d={`M${left} ${top} H${right} V${bottom} H${left} Z M${right} ${top} l${dx} ${dy} V${bottom+dy} L${right} ${bottom} Z`} {...solid}/><path d={`M${left} ${top} l${dx} ${dy} H${right+dx} L${right} ${top} Z`} {...solid} fillOpacity={open?0:.15}/><path d={`M${left+dx} ${top+dy} V${bottom+dy} H${right+dx} M${left} ${bottom} l${dx} ${dy}`} {...helper}/>{mode==='displacement'?<><path d="M84 122 H232 L278 87 H130 Z" fill={accent} fillOpacity=".13" stroke={accent} strokeWidth="1.3"/><path d="M142 128 H192 V178 H142 Z M192 128 l20 -15 v50 l-20 15 Z M142 128 l20 -15 h50 l-20 15 Z" {...solid}/>{text(178,220,'Tank base area B')}</>:<>{text((left+right)/2,bottom+19,mode==='cube'?'a':'l')}{text(right+dx/2+8,bottom+dy/2+12,mode==='cube'?'a':'b')}{text(left-15,(top+bottom)/2,mode==='cube'?'a':'h')}</>}{mode==='cube'&&given.Edge&&<path d={`M${left} ${bottom} L${right+dx} ${top+dy}`} {...helper}/>}</>;
 }else if(mode==='cylinder'||mode==='open-cylinder'||mode==='tube'){
 const tube=mode==='tube',open=mode!=='cylinder',cx=180,rx=76,ry=25,y1=50,y2=188;
 graphic=<><path d={`M104 ${y1} V${y2} A76 25 0 0 0 256 ${y2} V${y1}`} {...solid}/><ellipse cx={cx} cy={y1} rx={rx} ry={ry} {...solid} fillOpacity={open?0:.16}/><path d={`M104 ${y2} A76 25 0 0 1 256 ${y2}`} {...helper}/>{tube&&<><ellipse cx={cx} cy={y1} rx="45" ry="15" {...edge}/><path d="M135 50 V188 M225 50 V188 M135 188 A45 15 0 0 0 225 188" {...helper}/><line x1="180" y1="50" x2="225" y2="50" {...helper}/>{text(201,40,'r')}{text(241,40,'R')}</>}{!tube&&<><line x1={given.Diameter?104:180} y1="50" x2="256" y2="50" {...helper}/>{text(213,40,given.Diameter?'d':'r')}</>}<path d="M278 50 V188 M273 50 H283 M273 188 H283" {...edge}/>{text(291,123,'h')}</>;
 }else if(mode==='cone'||mode==='frustum'){
 const fr=mode==='frustum',t=fr?50:0,top=45,base=190;
 graphic=<><path d={`M${180-t} ${top} L92 ${base} A88 26 0 0 0 268 ${base} L${180+t} ${top} Z`} {...solid}/>{fr&&<ellipse cx="180" cy={top} rx={t} ry="16" {...solid}/>}<path d="M92 190 A88 26 0 0 1 268 190" {...helper}/><path d="M180 45 V190 H268" {...helper}/>{text(165,119,'h')}{text(226,181,fr?'R':'r')}{text(254,116,'l')}{fr&&<><path d="M180 45 H230" {...helper}/>{text(207,36,'r')}</>}</>;
 }else if(mode==='sphere'||mode==='hemisphere'){
 const hemi=mode==='hemisphere';
 graphic=<>{hemi?<><path d="M100 83 A80 80 0 0 0 260 83" {...solid}/><ellipse cx="180" cy="83" rx="80" ry="25" {...solid}/><path d="M180 83 H260" {...helper}/>{text(220,73,'r')}</>:<><circle cx="180" cy="119" r="80" {...solid}/><path d="M100 119 A80 27 0 0 0 260 119" {...edge}/><path d="M100 119 A80 27 0 0 1 260 119" {...helper}/><path d="M180 119 H260" {...helper}/>{text(220,109,'r')}</>}</>;
 }else if(mode==='pyramid'){
 graphic=<><path d="M180 32 L83 175 L231 175 L277 136 Z M180 32 L231 175" {...solid}/><path d="M83 175 L129 136 H277 M180 32 L129 136" {...helper}/><path d="M180 32 V155 L157 175" {...helper}/>{text(166,108,'h')}{text(174,194,'a')}{text(208,111,'l')}</>;
 }
 return <figure className="pa-diagram" style={{margin:'8px 0'}}>{graphic&&<svg viewBox="0 0 360 238" style={{display:'block',width:'100%',maxWidth:500,margin:'auto'}} role="img" aria-label={`Schematic ${mode}; ${labels.map(([k,v])=>k+': '+v).join('; ')}`}>{graphic}</svg>}<div style={{display:'flex',justifyContent:'center',flexWrap:'wrap',gap:'4px 14px',fontSize:12}}>{labels.map(([k,v],i)=><span key={i}>{k}: <strong>{v}</strong></span>)}</div><figcaption className="muted" style={{fontSize:12,textAlign:'center'}}>{graphic?'Schematic · not to scale · use supplied dimensions':'Given information'}</figcaption></figure>;
}
