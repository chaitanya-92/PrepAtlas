import {useEffect,useId,useLayoutEffect,useRef,useState,type FocusEvent,type PointerEvent} from 'react';
import {LayoutGroup,motion,useReducedMotion} from 'motion/react';
import * as Accordion from '@radix-ui/react-accordion';
import {LayoutDashboard,Target,ChartNoAxesCombined,CalendarDays,BookMarked,BookOpen,ListChecks,Timer,Layers,RotateCcw,NotebookPen,AlertCircle,ScanSearch,Settings,ChevronDown,Calculator,Languages,Flame,MessageSquareText,BookOpenCheck,Brain,Shapes} from 'lucide-react';
import {MovingHoverSurface,SlidingIndicator,CONTENT_EASE,type HoverTarget} from '../shared/navigation-motion';
import './sidebar.css';

export const groups=[
 {id:'planning',label:'Planning',items:[['Dashboard',LayoutDashboard],['Exam roadmap',Target],['Daily planner',CalendarDays],['PYQ weightage',ChartNoAxesCombined]]},
 {id:'learning',label:'Learning',items:[['Chapterwise Learning',BookOpen],['Daily 60m revision',BookMarked],['Notebook',NotebookPen]]},
 {id:'daily',label:'Daily training',items:[['Daily training',Flame],['Calculation practice',Calculator],['Vocab practice',Languages],['Verbal practice',MessageSquareText],['Reading comprehension',BookOpenCheck],['Reasoning speed',Brain],['Abstract reasoning',Shapes]]},
 {id:'practice',label:'Practice & tests',items:[['Practice',ListChecks],['PYQ library',BookMarked],['Concept drills',Layers],['CET tests',Timer]]},
 {id:'review',label:'Review & progress',items:[['Revision',RotateCcw],['Error log',AlertCircle],['Analytics',ChartNoAxesCombined]]},
 {id:'system',label:'Workspace',items:[['Content quality',ScanSearch],['Settings',Settings]]},
] as const;
export type Page=(typeof groups)[number]['items'][number][0];
export const nav=groups.flatMap(group=>[...group.items] as (typeof groups)[number]['items'][number][]);
const allGroups=groups.map(g=>g.id);
export function Sidebar({page,collapsed,onNavigate}:{page:Page;collapsed:boolean;onNavigate:(page:Page)=>void}){
 const id=useId(),reduce=useReducedMotion();
 const [open,setOpen]=useState<string[]>(()=>[...allGroups]);
 const [hover,setHover]=useState<HoverTarget|null>(null);
 const root=useRef<HTMLElement>(null),content=useRef<HTMLDivElement>(null);
 const pointer=useRef<{x:number;y:number}|null>(null),gap=useRef<ReturnType<typeof setTimeout>|null>(null);
 const cancelGap=()=>{if(gap.current!==null){clearTimeout(gap.current);gap.current=null}};
 const clear=()=>{cancelGap();setHover(old=>old?.visible?{...old,visible:false}:old)};
 function measure(row:HTMLElement){
  const el=root.current;if(!el||!el.contains(row))return;
  const a=el.getBoundingClientRect(),b=row.getBoundingClientRect();
  const next={x:b.left-a.left-el.clientLeft+el.scrollLeft,y:b.top-a.top-el.clientTop+el.scrollTop+1,width:b.width,height:Math.max(0,b.height-2),visible:row.getAttribute('aria-current')!=='page'};
  setHover(old=>old&&old.x===next.x&&old.y===next.y&&old.width===next.width&&old.height===next.height&&old.visible===next.visible?old:next);
 }
 function refresh(){
  const el=root.current,p=pointer.current;if(!el)return;
  const focused=document.activeElement;
  const target=p?document.elementFromPoint(p.x,p.y):focused instanceof HTMLElement&&focused.matches(':focus-visible')?focused:null;
  const row=target?.closest<HTMLElement>('[data-sidebar-row]');
  if(row&&el.contains(row)){cancelGap();measure(row)}else clear();
 }
 function move(e:PointerEvent<HTMLElement>){
  if(e.pointerType==='touch')return;
  pointer.current={x:e.clientX,y:e.clientY};
  const row=(e.target as HTMLElement).closest<HTMLElement>('[data-sidebar-row]');
  if(row){cancelGap();measure(row)}else if(gap.current===null){gap.current=setTimeout(clear,90)}
 }
 function focus(e:FocusEvent<HTMLElement>){if(!e.target.matches(':focus-visible'))return;const row=e.target.closest<HTMLElement>('[data-sidebar-row]');if(row)measure(row)}
 useEffect(()=>()=>cancelGap(),[]);
 useLayoutEffect(()=>{const group=groups.find(g=>g.items.some(item=>item[0]===page));if(group)setOpen(old=>old.includes(group.id)?old:[...old,group.id]);},[page]);
 useLayoutEffect(()=>{refresh()},[page,collapsed,open]);
 useEffect(()=>{const el=root.current,body=content.current;if(!el||!body||typeof ResizeObserver==='undefined')return;const observer=new ResizeObserver(refresh);observer.observe(el);observer.observe(body);return()=>observer.disconnect()},[]);
 useEffect(()=>{const frame=requestAnimationFrame(()=>{const el=root.current,row=el?.querySelector('[aria-current="page"]');if(!el||!row)return;const a=el.getBoundingClientRect(),b=row.getBoundingClientRect();if(b.top<a.top)el.scrollTop+=b.top-a.top-8;else if(b.bottom>a.bottom)el.scrollTop+=b.bottom-a.bottom+8});return()=>cancelAnimationFrame(frame)},[page,collapsed]);
 const renderItems=(group:(typeof groups)[number])=>group.items.map(([name,Icon])=><button key={name} type="button" data-sidebar-row={name} className={'nav sidebar-route'+(page===name?' is-current':'')} aria-label={name} aria-current={page===name?'page':undefined} onClick={()=>onNavigate(name)}><SlidingIndicator active={page===name}/><span className="sidebar-route-content"><Icon size={17} strokeWidth={1.8} aria-hidden="true"/>{!collapsed&&<span>{name}</span>}</span></button>);
 return <aside className="sidebar" aria-label="PrepAtlas sidebar"><div className="brand"><img className="brand-mark prepatlas-logo" src="/prepatlas.svg" alt=""/>{!collapsed&&<strong>PrepAtlas</strong>}</div><LayoutGroup id={'prep-sidebar-'+id}><motion.nav layoutScroll ref={root} aria-label="Main navigation" className="sidebar-navigation" onPointerMove={move} onPointerLeave={()=>{pointer.current=null;clear()}} onFocusCapture={focus} onBlurCapture={e=>{if(!pointer.current&&!e.currentTarget.contains(e.relatedTarget))clear()}} onScroll={refresh}><MovingHoverSurface target={hover}/><div className="sidebar-navigation-content" ref={content}>{collapsed?groups.map(g=><section className="sidebar-mini-group" aria-label={g.label} key={g.id}>{renderItems(g)}</section>):<Accordion.Root type="multiple" value={open} onValueChange={setOpen} className="sidebar-groups">{groups.map(g=><Accordion.Item value={g.id} key={g.id} className="sidebar-group"><Accordion.Header className="sidebar-group-heading"><Accordion.Trigger className={'sidebar-group-toggle'+(g.items.some(x=>x[0]===page)?' contains-current':'')}><span>{g.label}</span><motion.span className="sidebar-chevron" animate={{rotate:open.includes(g.id)?0:-90}} transition={reduce?{duration:0}:CONTENT_EASE}><ChevronDown size={14} aria-hidden="true"/></motion.span></Accordion.Trigger></Accordion.Header><Accordion.Content className="sidebar-group-content"><div className="sidebar-group-items">{renderItems(g)}</div></Accordion.Content></Accordion.Item>)}</Accordion.Root>}</div></motion.nav></LayoutGroup></aside>
}
