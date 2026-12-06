import {memo,useMemo} from 'react';
import katex from 'katex';
import {mathSegments} from '../content/math-presentation.mjs';
// Untrusted content cannot request HTML extensions, links or network images.
export const MathExpression=memo(function MathExpression({tex,source,display=false}:{tex:string;source:string;display?:boolean}){
 const html=useMemo(()=>{try{return katex.renderToString(tex,{displayMode:display,output:'htmlAndMathml',throwOnError:true,strict:'error',trust:false,maxExpand:100,maxSize:20})}catch{return null}},[tex,display]);
 return html?<span className={display?'math-display':'math-inline'} data-math-source={source} dangerouslySetInnerHTML={{__html:html}}/>:<span className="math-fallback">{source}</span>;
});
export const MathText=memo(function MathText({text,legacy=false,display=false}:{text:string|number;legacy?:boolean;display?:boolean}){
 const parts=useMemo(()=>mathSegments(String(text),legacy),[text,legacy]);
 return <>{parts.map((p,i)=>p.kind==='text'?<span key={i}>{p.source}</span>:<MathExpression key={i} tex={p.tex} source={p.source} display={display||p.display}/>)}</>;
});
