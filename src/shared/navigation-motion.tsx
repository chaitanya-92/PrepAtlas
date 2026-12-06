import {motion,useReducedMotion} from 'motion/react';
// Adapted from Munnicato PremiumMotion.jsx (31c02bae624027756f845432c61c8b904c8c6e1b).
export const PREMIUM_SPRING={type:'spring',stiffness:420,damping:36,mass:.8} as const;
export type HoverTarget={x:number;y:number;width:number;height:number;visible:boolean};
export function SlidingIndicator({active}:{active:boolean}){const reduce=useReducedMotion();return active?<motion.span aria-hidden="true" className="sidebar-moving-selection" layoutId={reduce?undefined:'sidebar-selection'} initial={false} transition={reduce?{duration:0}:PREMIUM_SPRING}/>:null}
export function MovingHoverSurface({target,className='sidebar-moving-hover'}:{target:HoverTarget|null;className?:string}){const reduce=useReducedMotion();return <motion.span aria-hidden="true" className={className} initial={false} animate={{x:target?.x||0,y:target?.y||0,width:target?.width||0,height:target?.height||0,opacity:target?.visible?1:0}} transition={reduce?{duration:0}:{...PREMIUM_SPRING,opacity:{duration:.12}}}/>}

export const CONTENT_EASE={duration:.22,ease:[.2,.75,.25,1] as const};
