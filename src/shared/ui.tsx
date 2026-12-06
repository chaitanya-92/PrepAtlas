import type {ReactNode} from 'react';
import {motion,useReducedMotion} from 'motion/react';
import {CONTENT_EASE} from './navigation-motion';
export function Panel({children,className=''}:{children:ReactNode;className?:string}){return <section className={'panel '+className}>{children}</section>}
export function Metric({label,value,detail}:{label:string;value:string|number;detail?:string}){return <Panel><div className="muted">{label}</div><strong className="metric">{value}</strong>{detail&&<small>{detail}</small>}</Panel>}
export function Progress({value,max}:{value:number;max:number}){const reduce=useReducedMotion();const safeMax=Math.max(1,max),safeValue=Math.max(0,Math.min(safeMax,value));return <div className="progress" role="progressbar" aria-valuenow={safeValue} aria-valuemax={safeMax} aria-valuemin={0}><motion.span initial={false} animate={{scaleX:max>0?safeValue/safeMax:0}} style={{width:'100%',transformOrigin:'left center'}} transition={reduce?{duration:0}:CONTENT_EASE}/></div>}
export function Empty({children}:{children:ReactNode}){return <p className="empty">{children}</p>}
