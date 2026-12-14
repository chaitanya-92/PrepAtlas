import {useId,useRef,useState,type ReactNode} from 'react';
import {ChoiceHover,useMovingChoiceHover} from './selection-motion';
import * as Select from '@radix-ui/react-select';
import * as AlertDialog from '@radix-ui/react-alert-dialog';
import * as Tooltip from '@radix-ui/react-tooltip';
import * as Checkbox from '@radix-ui/react-checkbox';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import {Check,ChevronDown,ChevronUp,MoreHorizontal} from 'lucide-react';

export type Option = {value:string; label:string};
type Weightage={basis:string;shares:Record<string,string>};
function shareDescription(weightage:Weightage|undefined,value:string){
  if(!weightage)return undefined;
  const share=weightage.shares[value];
  return share&&share!=='—'?share+' '+weightage.basis:'No separate breakdown';
}
export function SelectField({label,value,options,onChange,weightage}:{label:string;value:string;options:Option[];onChange:(value:string)=>void;weightage?:Weightage}){
  return <div className="field"><span className="field-label">{label}{weightage&&<span className="share-basis">% {weightage.basis}</span>}</span><Select.Root value={value} onValueChange={onChange}>
    <Select.Trigger className="select-trigger" aria-label={label} aria-description={shareDescription(weightage,value)}>
      <Select.Value/>
      {weightage&&<span className="choice-share">{weightage.shares[value]??'—'}</span>}
      <Select.Icon asChild><ChevronDown size={15}/></Select.Icon>
    </Select.Trigger>
    <Select.Portal><Select.Content className="select-content dropdown-surface" position="popper" sideOffset={6} collisionPadding={10}>
      <Select.ScrollUpButton className="select-scroll"><ChevronUp size={14}/></Select.ScrollUpButton>
      <AnimatedSelectOptions options={options} weightage={weightage}/>
      <Select.ScrollDownButton className="select-scroll"><ChevronDown size={14}/></Select.ScrollDownButton>
    </Select.Content></Select.Portal>
  </Select.Root></div>
}
function AnimatedSelectOptions({options,weightage}:{options:Option[];weightage?:Weightage}){
  const [node,ref]=useState<HTMLDivElement|null>(null),hover=useMovingChoiceHover(node,'radix');
  return <Select.Viewport ref={ref} className="motion-radix-root">
    <ChoiceHover target={hover}/>
    {options.map(o=><Select.Item key={o.value} value={o.value} textValue={o.label}
      aria-description={shareDescription(weightage,o.value)} className={weightage?'select-item weighted-option':'select-item'}>
      <Select.ItemText>{o.label}</Select.ItemText>
      {weightage&&<span className="choice-share">{weightage.shares[o.value]??'—'}</span>}
      <Select.ItemIndicator><Check size={15}/></Select.ItemIndicator>
    </Select.Item>)}
  </Select.Viewport>
}
export const optionsFrom=(values:string[])=>values.map(value=>({value,label:value}));
export function ConfirmDialog({open,onOpenChange,title,description,confirmLabel,onConfirm,danger=false}:{open:boolean;onOpenChange:(open:boolean)=>void;title:string;description:string;confirmLabel:string;onConfirm:()=>void;danger?:boolean}){
  const priorFocus=useRef<HTMLElement|null>(null);
  return <AlertDialog.Root open={open} onOpenChange={onOpenChange}><AlertDialog.Portal>
    <AlertDialog.Overlay className="dialog-overlay"/>
    <AlertDialog.Content className="dialog-content" onOpenAutoFocus={()=>{priorFocus.current=document.activeElement instanceof HTMLElement?document.activeElement:null}} onCloseAutoFocus={e=>{e.preventDefault();const target=priorFocus.current;requestAnimationFrame(()=>{if(target?.isConnected&&!target.matches(':disabled'))target.focus({preventScroll:true});else document.getElementById('main-workspace')?.focus({preventScroll:true})})}}>
      <AlertDialog.Title className="dialog-title">{title}</AlertDialog.Title>
      <AlertDialog.Description className="dialog-description">{description}</AlertDialog.Description>
      <div className="dialog-actions"><AlertDialog.Cancel asChild><button className="secondary">Cancel</button></AlertDialog.Cancel><AlertDialog.Action asChild><button className={danger?'danger-button':''} onClick={onConfirm}>{confirmLabel}</button></AlertDialog.Action></div>
    </AlertDialog.Content>
  </AlertDialog.Portal></AlertDialog.Root>
}
export function Tip({label,children}:{label:string;children:ReactNode}){return <Tooltip.Root><Tooltip.Trigger asChild>{children}</Tooltip.Trigger><Tooltip.Portal><Tooltip.Content className="tooltip-content" sideOffset={7} collisionPadding={10}>{label}<Tooltip.Arrow className="tooltip-arrow"/></Tooltip.Content></Tooltip.Portal></Tooltip.Root>}
export function CheckField({checked,onChange,label}:{checked:boolean;onChange:(checked:boolean)=>void;label:string}){const id=useId();return <div className="check-field"><Checkbox.Root id={id} className="check-control" checked={checked} onCheckedChange={v=>onChange(v===true)} aria-label={label}><Checkbox.Indicator><Check size={13}/></Checkbox.Indicator></Checkbox.Root><label htmlFor={id} className="check-label">{label}</label></div>}
export function ActionMenu({items,label='More actions'}:{label?:string;items:{label:string;action:()=>void;danger?:boolean}[]}){return <DropdownMenu.Root><DropdownMenu.Trigger asChild><button className="icon-btn" aria-label={label}><MoreHorizontal size={18}/></button></DropdownMenu.Trigger><DropdownMenu.Portal><AnimatedActionItems items={items}/></DropdownMenu.Portal></DropdownMenu.Root>}

function AnimatedActionItems({items}:{items:{label:string;action:()=>void;danger?:boolean}[]}){const [node,ref]=useState<HTMLDivElement|null>(null),hover=useMovingChoiceHover(node,'radix');return <DropdownMenu.Content ref={ref} className="menu-content dropdown-surface motion-radix-root" align="end" sideOffset={6}><ChoiceHover target={hover}/>{items.map(item=><DropdownMenu.Item key={item.label} className={'menu-item '+(item.danger?'bad':'')} onSelect={item.action}>{item.label}</DropdownMenu.Item>)}</DropdownMenu.Content>}
