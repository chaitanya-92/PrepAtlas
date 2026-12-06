import type {ReactNode} from 'react';
import {motion,useReducedMotion} from 'motion/react';
import {CONTENT_EASE} from './navigation-motion';
export function Panel({children,className=''}:{children:ReactNode;className?:string}){return <section className={'panel '+className}>{children}</section>}
export function Metric({label,value,detail}:{label:string;value:string|number;detail?:string}){return <Panel><div className="muted">{label}</div><strong className="metric">{value}</strong>{detail&&<small>{detail}</small>}</Panel>}
export function Progress({value,max,label='Progress'}:{value:number;max:number;label?:string}){const reduce=useReducedMotion();const safeMax=Number.isFinite(max)&&max>0?max:1,safeValue=Number.isFinite(value)?Math.max(0,Math.min(safeMax,value)):0;return <div className="progress" role="progressbar" aria-label={label} aria-valuenow={safeValue} aria-valuemax={safeMax} aria-valuemin={0}><motion.span initial={false} animate={{scaleX:max>0?safeValue/safeMax:0}} style={{width:'100%',transformOrigin:'left center'}} transition={reduce?{duration:0}:CONTENT_EASE}/></div>}
export function Empty({children}:{children:ReactNode}){return <p className="empty">{children}</p>}

export function ReviewPagination({total,page,onChange}:{total:number;page:number;onChange:(page:number)=>void}){const pages=Math.ceil(total/10);if(pages<=1)return null;return <nav className="review-pagination" aria-label="Solution review pages"><button className="secondary" disabled={page===0} onClick={()=>onChange(page-1)}>Previous 10</button><span aria-live="polite">Questions {page*10+1}–{Math.min(total,page*10+10)} of {total}</span><button className="secondary" disabled={page+1>=pages} onClick={()=>onChange(page+1)}>Next 10</button></nav>}
