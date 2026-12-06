import {useEffect,useMemo,useState} from 'react';
import {Command} from 'cmdk';
import {Search,ArrowUpRight} from 'lucide-react';
export type CommandEntry={id:string;label:string;group:string;keywords?:string;action:()=>void};
export function CommandPalette({entries,open,onOpenChange}:{entries:CommandEntry[];open:boolean;onOpenChange:(open:boolean)=>void}){
 const [search,setSearch]=useState('');
 useEffect(()=>{const handle=(e:KeyboardEvent)=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();onOpenChange(!open)}};document.addEventListener('keydown',handle);return()=>document.removeEventListener('keydown',handle)},[open,onOpenChange]);
 useEffect(()=>{if(!open)setSearch('')},[open]);
 const groups=useMemo(()=>{const map=new Map<string,CommandEntry[]>();for(const entry of entries){const rows=map.get(entry.group)||[];rows.push(entry);map.set(entry.group,rows)}return [...map]},[entries]);
 return <Command.Dialog open={open} onOpenChange={onOpenChange} label="PrepAtlas command palette" className="command-dialog" overlayClassName="dialog-overlay" contentClassName="command-content">
 <div className="command-search"><Search size={20}/><Command.Input value={search} onValueChange={setSearch} placeholder="Search pages and concepts…" aria-label="Search pages and concepts"/><kbd>ESC</kbd></div>
 <Command.List><Command.Empty>No matching results.</Command.Empty>{open&&groups.map(([group,rows])=><Command.Group key={group} heading={group}>{rows.map(e=><Command.Item key={e.id} value={e.id+' '+e.label} keywords={e.keywords?[e.keywords]:[]} onSelect={()=>{onOpenChange(false);e.action()}}>{e.label}<ArrowUpRight size={14}/></Command.Item>)}</Command.Group>)}</Command.List><div className="command-footer">↑ ↓ Navigate · ↵ Open · Esc Close</div>
 </Command.Dialog>
}
