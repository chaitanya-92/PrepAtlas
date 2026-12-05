import type {ReactNode} from 'react';
import {motion} from 'motion/react';
export function Panel({children,className=''}:{children:ReactNode;className?:string}){return <section className={'panel '+className}>{children}</section>}
export function Metric({label,value,detail}:{label:string;value:string|number;detail?:string}){return <Panel><div className="muted">{label}</div><strong className="metric">{value}</strong>{detail&&<small>{detail}</small>}</Panel>}
export function Progress({value,max}:{value:number;max:number}){return <div className="progress" role="progressbar" aria-valuenow={value} aria-valuemax={max} aria-valuemin={0}><motion.span initial={false} animate={{width:Math.min(100,max?value/max*100:0)+'%'}} transition={{duration:.22,ease:"easeOut"}}/></div>}
export function Empty({children}:{children:ReactNode}){return <p className="empty">{children}</p>}
