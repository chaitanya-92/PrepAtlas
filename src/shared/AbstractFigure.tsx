import type {ReactNode} from 'react';
export function isAbstractFigure(v:string|number):v is string{return typeof v==='string'&&(/^(shape|glyph|orbit):/.test(v)||/^[■□]+(?: \/ [■□]+)+$/.test(v))}
export function AbstractFigure({value,compact=false}:{value:string;compact?:boolean}){
 if(value.startsWith('orbit:'))return <OrbitFigure value={value} compact={compact}/>;
 const kind=value.startsWith('shape:')?'shape':value.startsWith('glyph:')?'glyph':'grid',content=kind==='grid'?value:value.slice(value.indexOf(':')+1),rows=content.split(' / '),w=Math.max(...rows.map(r=>Array.from(r).length)),h=rows.length;
 function cell(v:string):ReactNode{
 if(kind==='glyph')return v==='■'?<rect width="20" height="20" fill="currentColor"/>:null;
 if(kind==='grid')return <rect x="1" y="1" width="18" height="18" rx="1" fill={v==='■'?'currentColor':'none'} stroke="currentColor" strokeWidth=".7"/>;
 const filled='●▲■◆'.includes(v),fill=filled?'currentColor':'none',common={fill,stroke:'currentColor',strokeWidth:1.6};
 if(v==='·')return null;if('○●'.includes(v))return <circle cx="10" cy="10" r="6" {...common}/>;
 if('△▲'.includes(v))return <path d="M10 3 L17 16 H3Z" {...common}/>;
 if('□■'.includes(v))return <rect x="4" y="4" width="12" height="12" {...common}/>;
 if('◇◆'.includes(v))return <path d="M10 2 L18 10 10 18 2 10Z" {...common}/>;
 const k='↑→↓←'.indexOf(v);return k>=0?<path d="M10 17 V3 M4 9 L10 3 16 9" transform={'rotate('+k*90+' 10 10)'} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>:null;
 }
 return <svg viewBox={'0 0 '+w*20+' '+h*20} role="img" aria-label={kind+' figure: '+content} style={compact?{display:'block',width:Math.min(168,Math.max(48,w*14)),height:'auto',maxWidth:'100%'}:{display:'block',width:'100%',height:'auto'}}>{rows.flatMap((line,y)=>Array.from(line,(v,x)=><g key={y+'-'+x} transform={'translate('+x*20+' '+y*20+')'}>{cell(v)}</g>))}</svg>;
}

function OrbitFigure({value,compact}:{value:string;compact:boolean}){
 const slots=value.slice(6).split(','),names:Record<string,string>={c:'circle',s:'square',d:'diamond',a:'arrow',n:'circle inside square',m:'square inside circle',x:'overlapping circles'};return <svg viewBox="0 0 120 120" role="img" aria-label={'Eight slots clockwise from top: '+slots.map((s,i)=>(i+1)+': '+(s==='-'?'empty':names[s[0]]+', '+(s[1]==='1'?'small':'large')+', '+(s[2]==='1'?'shaded':'outline')+(s[0]==='a'?', '+['up','right','down','left'][Number(s[3])]:''))).join('; ')} style={{display:'block',width:compact?112:'100%',maxWidth:'100%',height:'auto'}}>
 <circle cx="60" cy="60" r="41" stroke="currentColor" strokeOpacity=".18" strokeDasharray="2 3" fill="none"/><path d="M60 4 L57 9 H63Z" fill="currentColor" opacity=".45"/>
 {slots.map((s,i)=>{const a=i*Math.PI/4-Math.PI/2,x=60+41*Math.cos(a),y=60+41*Math.sin(a),z=s[1]==='1'?.7:1,st={stroke:'currentColor',strokeWidth:1.6,fill:s[2]==='1'?'currentColor':'none'};return <g key={i} transform={'translate('+x+' '+y+') scale('+z+')'}>{s==='-'?<circle r="1.5" fill="currentColor" opacity=".25"/>:s[0]==='c'?<circle r="8" {...st}/>:s[0]==='s'?<rect x="-8" y="-8" width="16" height="16" {...st}/>:s[0]==='d'?<path d="M0 -9 L9 0 0 9 -9 0Z" {...st}/>:s[0]==='a'?<path d="M-3 9 V0 H-8 L0 -9 8 0 H3 V9Z" {...st} transform={'rotate('+Number(s[3])*90+')'}/>:s[0]==='n'?<><rect x="-9" y="-9" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5"/><circle r="5" {...st}/></>:s[0]==='m'?<><circle r="10" fill="none" stroke="currentColor" strokeWidth="1.5"/><rect x="-4.5" y="-4.5" width="9" height="9" {...st}/></>:<><circle cx="-4" r="7" fill="none" stroke="currentColor" strokeWidth="1.5"/><circle cx="4" r="7" {...st}/></>}</g>})}</svg>;
}
