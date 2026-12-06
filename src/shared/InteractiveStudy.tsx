import {useState} from 'react';
import type {ReactNode} from 'react';

// Explicit TeX is supported through a safe, offline subset rendered as native MathML.
// Unrecognized input is preserved instead of guessing mathematical meaning.
type Node={tag:string;children?:Node[];text?:string};
const atom=(tag:string,text:string):Node=>({tag,text});
function parse(source:string):Node[]|null{
 let i=0;
 function group():Node[]{if(source[i]!=='{')throw Error('Expected group');i++;const result=sequence('}');if(source[i++]!=='}')throw Error('Unclosed group');return result}
 function sequence(end=''):Node[]{const out:Node[]=[];while(i<source.length&&source[i]!==end){
 const c=source[i++];
 if(/\s/.test(c))continue;
 if(c==='\\'){const name=source.slice(i).match(/^[a-zA-Z]+/)?.[0];if(!name)throw Error('Unknown command');i+=name.length;
 if(name==='frac'){out.push({tag:'mfrac',children:[{tag:'mrow',children:group()},{tag:'mrow',children:group()}]});continue}
 if(name==='sqrt'){out.push({tag:'msqrt',children:group()});continue}
 const commands:Record<string,string>={times:'×',div:'÷',pm:'±',le:'≤',ge:'≥',neq:'≠',approx:'≈',cdot:'·',pi:'π',alpha:'α',beta:'β',theta:'θ',infty:'∞',sum:'∑'};
 if(!(name in commands))throw Error('Unsupported command');out.push(atom(/^(pi|alpha|beta|theta)$/.test(name)?'mi':'mo',commands[name]));continue}
 if(c==='^'||c==='_'){const base=out.pop();if(!base)throw Error('Missing base');const exponent=source[i]==='{'?group():[atom('mn',source[i++]??'')];out.push({tag:c==='^'?'msup':'msub',children:[base,{tag:'mrow',children:exponent}]});continue}
 if(c==='{'){i--;out.push({tag:'mrow',children:group()});continue}
 if(c==='}')throw Error('Unexpected group');
 if(/[0-9.]/.test(c)){const rest=source.slice(i).match(/^[0-9.]*/)?.[0]??'';i+=rest.length;out.push(atom('mn',c+rest));continue}
 out.push(atom(/[a-zA-Zα-ω]/.test(c)?'mi':'mo',c));
 }return out}
 try{const result=sequence();return i===source.length&&result.length?result:null}catch{return null}
}
const render=(n:Node,key:number):ReactNode=>{const children=n.text??n.children?.map(render);switch(n.tag){case 'mn':return <mn key={key}>{children}</mn>;case 'mi':return <mi key={key}>{children}</mi>;case 'mo':return <mo key={key}>{children}</mo>;case 'mfrac':return <mfrac key={key}>{children}</mfrac>;case 'msqrt':return <msqrt key={key}>{children}</msqrt>;case 'msup':return <msup key={key}>{children}</msup>;case 'msub':return <msub key={key}>{children}</msub>;default:return <mrow key={key}>{children}</mrow>}}
export function MathText({text}:{text:string}){
 // Only explicit delimiters trigger parsing; existing prose stays intact.
 return <>{text.split(/(\$\$[^$\n]+\$\$|\$[^$\n]+\$)/g).map((part,i)=>{if(!part.startsWith('$')||!part.endsWith('$'))return part;const source=part.replace(/^\$\$?|\$\$?$/g,'');const nodes=parse(source);return nodes?<math key={i} display={part.startsWith('$$')?'block':'inline'} aria-label={source}><mrow>{nodes.map(render)}</mrow></math>:part})}</>
}
export function HighlightablePassage({paragraphs}:{paragraphs:string[]}){
 const [marks,setMarks]=useState<number[]>([]);
 return <div className="sc-reading"><div className="sc-reading-tools"><small>Select a paragraph to highlight it.</small><button type="button" className="secondary" disabled={!marks.length} onClick={()=>setMarks([])}>Clear highlights</button></div>{paragraphs.map((p,i)=><div key={i} className={'sc-highlight-row'+(marks.includes(i)?' sc-marked':'')}><button type="button" className="secondary sc-mark-button" aria-label={'Highlight paragraph '+(i+1)} aria-pressed={marks.includes(i)} onClick={()=>setMarks(old=>old.includes(i)?old.filter(n=>n!==i):[...old,i])}>{i+1}</button><p>{p}</p></div>)}</div>
}
export function Derivation({steps}:{steps:ReactNode[]}){
 const [visible,setVisible]=useState(1);
 const count=Math.min(visible,steps.length);
 return <><div className="sc-reading-tools"><small>Step {count} of {steps.length}</small><button type="button" className="secondary" disabled={count<=1} onClick={()=>setVisible(1)}>Reset</button><button type="button" className="secondary" disabled={count>=steps.length} onClick={()=>setVisible(n=>n+1)}>Next step</button><button type="button" className="secondary" disabled={count>=steps.length} onClick={()=>setVisible(steps.length)}>Show all</button></div>{steps.slice(0,count)}</>
}
export function PercentageMemoryAid(){const [rate,setRate]=useState(20);return <figure className="sc-memory"><figcaption><strong>Visual memory: successive equal rise and fall</strong><p>The second change acts on the new base, not the original.</p></figcaption><label>Rate: {rate}% <input type="range" min="0" max="50" step="5" value={rate} onChange={e=>setRate(Number(e.target.value))}/></label><svg viewBox="0 0 320 150" role="img" aria-label={'Original 100, increased '+(100+rate)+', final '+(100-rate*rate/100)}>{[100,100+rate,100-rate*rate/100].map((v,i)=><g key={i}><rect x={15+i*106} y={112-v*.65} width="78" height={v*.65} rx="4" fill={i===2?'var(--primary)':'var(--muted)'} opacity={i===2?1:.65}/><text x={54+i*106} y={105-v*.65} textAnchor="middle" fill="currentColor" fontSize="12">{v}</text><text x={54+i*106} y="133" textAnchor="middle" fill="currentColor" fontSize="11">{['Original','After rise','After fall'][i]}</text></g>)}</svg><p><MathText text={'Net change: $-p^{2}/100$% = −'+rate*rate/100+'%'}/></p></figure>}
