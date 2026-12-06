import type {ReactNode} from 'react';
export function isAbstractFigure(v:string|number):v is string{return typeof v==='string'&&(/^(shape|glyph):/.test(v)||/^[■□]+(?: \/ [■□]+)+$/.test(v))}
export function AbstractFigure({value,compact=false}:{value:string;compact?:boolean}){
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
