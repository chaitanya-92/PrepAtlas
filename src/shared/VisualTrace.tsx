import {useState,type ReactNode} from 'react';
import {ArrowDown} from 'lucide-react';
export function VisualTrace({count,children}:{count:number;children:(index:number)=>ReactNode}){
 const [shown,setShown]=useState<number|null>(null),visible=shown===null?count:Math.min(count,shown);
 if(!count)return null;
 return <div className="visual-trace"><div className="visual-trace-tools no-print"><button className="secondary" type="button" onClick={()=>setShown(shown===null?1:null)}>{shown===null?'Explore step by step':'Show all steps'}</button>{shown!==null&&<><button className="secondary" type="button" disabled={visible<=1} onClick={()=>setShown(Math.max(1,visible-1))}>Previous step</button><button className="secondary" type="button" disabled={visible>=count} onClick={()=>setShown(Math.min(count,visible+1))}>Next step</button></>}<small aria-live="polite">{visible} / {count} steps shown</small></div>{Array.from({length:count},(_,i)=><div key={i} className={i>=visible?'visual-trace-hidden':''}>{i>0&&<ArrowDown size={15} className="pa-worked-arrow" aria-hidden="true"/>}{children(i)}</div>)}</div>
}
