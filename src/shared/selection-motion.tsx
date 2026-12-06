import {useId,useLayoutEffect,useState,type ReactNode,type ButtonHTMLAttributes} from 'react';
import {LayoutGroup,motion,useReducedMotion} from 'motion/react';
import {MovingHoverSurface,PREMIUM_SPRING,type HoverTarget} from './navigation-motion';
import './selection-motion.css';

type Mode='radix'|'choice';
const rowSelector='[data-motion-choice]:not(:disabled)';
const isSelected=(row:HTMLElement)=>row.getAttribute('aria-pressed')==='true'||row.getAttribute('aria-current')==='true'||row.getAttribute('aria-current')==='page'||row.getAttribute('data-state')==='checked';
/** One persistent travelling hover per root. Radix owns highlighting and keyboard
 * focus; ordinary choices own their pressed state. Never change selection on hover. */
export function useMovingChoiceHover(root:HTMLDivElement|null,mode:Mode){
 const [target,setTarget]=useState<HoverTarget|null>(null);
 useLayoutEffect(()=>{
  if(!root)return;
  let pointer:{x:number;y:number}|null=null,frame=0,hideTimer:ReturnType<typeof setTimeout>|undefined;
  const clearDelay=()=>{if(hideTimer!==undefined){clearTimeout(hideTimer);hideTimer=undefined}};
  const hide=()=>{clearDelay();setTarget(old=>old?.visible?{...old,visible:false}:old)};
  const measure=()=>{
   const focused=document.activeElement;
   const node=mode==='radix'?root.querySelector<HTMLElement>('[data-highlighted]:not([data-disabled])'):pointer?document.elementFromPoint(pointer.x,pointer.y)?.closest<HTMLElement>(rowSelector):focused instanceof HTMLElement&&focused.matches(':focus-visible')?focused.closest<HTMLElement>(rowSelector):null;
   if(!node||!root.contains(node)){if(mode==='radix')hide();else if(hideTimer===undefined)hideTimer=setTimeout(hide,90);return}
   clearDelay();
   const a=root.getBoundingClientRect(),b=node.getBoundingClientRect();
   // Radix entrance transforms scale the bounding rectangle, so normalize to local CSS units.
   const sx=root.offsetWidth?a.width/root.offsetWidth:1,sy=root.offsetHeight?a.height/root.offsetHeight:1;
   if(!sx||!sy||!Number.isFinite(sx)||!Number.isFinite(sy)){hide();return;}
   const next={x:(b.left-a.left)/sx-root.clientLeft+root.scrollLeft,y:(b.top-a.top)/sy-root.clientTop+root.scrollTop,width:b.width/sx,height:b.height/sy,visible:!isSelected(node)};
   setTarget(old=>old&&Object.keys(next).every(k=>old[k as keyof HoverTarget]===next[k as keyof HoverTarget])?old:next);
  };
  const schedule=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(measure)};
  const move=(e:PointerEvent)=>{if(e.pointerType==='touch')return;pointer={x:e.clientX,y:e.clientY};schedule()};
  const leave=()=>{pointer=null;hide()};
  const focus=()=>{pointer=null;schedule()};
  const blur=(e:FocusEvent)=>{if(!pointer&&(!e.relatedTarget||!root.contains(e.relatedTarget as Node)))hide();else schedule()};
  const observer=new MutationObserver(schedule);
  observer.observe(root,{subtree:true,childList:true,attributes:true,attributeFilter:['data-highlighted','data-state','aria-pressed','aria-current','disabled','data-disabled']});
  const resize=typeof ResizeObserver==='function'?new ResizeObserver(schedule):null;resize?.observe(root);
  window.addEventListener('blur',leave);root.addEventListener('pointermove',move);root.addEventListener('pointerleave',leave);
  root.addEventListener('focusin',focus);root.addEventListener('focusout',blur);
  root.addEventListener('scroll',schedule,{passive:true});root.addEventListener('animationend',schedule);root.addEventListener('transitionend',schedule);
  schedule();
  return()=>{observer.disconnect();resize?.disconnect();window.removeEventListener('blur',leave);cancelAnimationFrame(frame);clearDelay();root.removeEventListener('pointermove',move);root.removeEventListener('pointerleave',leave);root.removeEventListener('focusin',focus);root.removeEventListener('focusout',blur);root.removeEventListener('scroll',schedule);root.removeEventListener('animationend',schedule);root.removeEventListener('transitionend',schedule)};
 },[root,mode]);
 return target;
}
export function ChoiceHover({target}:{target:HoverTarget|null}){return <MovingHoverSurface target={target} className="choice-moving-hover"/>}
export function MotionChoiceGroup({label,className='',children}:{label:string;className?:string;children:ReactNode}){
 const id=useId(),[node,ref]=useState<HTMLDivElement|null>(null),target=useMovingChoiceHover(node,'choice');
 return <LayoutGroup id={'choice-'+id}><motion.div layoutScroll ref={ref} className={'motion-choice-group '+className} role="group" aria-label={label}><ChoiceHover target={target}/>{children}</motion.div></LayoutGroup>
}
export function MotionChoice({active,children,className='',...props}:ButtonHTMLAttributes<HTMLButtonElement>&{active:boolean;children:ReactNode}){
 const reduce=useReducedMotion();
 return <button {...props} type={props.type||'button'} data-motion-choice="" data-motion-active={active} aria-pressed={props['aria-current']!==undefined?undefined:active} className={'motion-choice '+className}>{active&&<motion.span aria-hidden="true" className="choice-moving-selection" layoutId={reduce?undefined:'choice-selection'} initial={false} transition={reduce?{duration:0}:PREMIUM_SPRING}/>}{children}</button>
}
