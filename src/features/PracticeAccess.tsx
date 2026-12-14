import {PaperCatalog,loadCatalog} from '../content/paper-catalog';
import {useState,useRef,type ReactNode} from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import {savePaperRows,syncLocalPaperRows} from '../content/private-paper-bank';
import {LockKeyhole} from 'lucide-react';
import './practice-access.css';
export function PracticeAccess({children,onCancel,profile}:{children:ReactNode;onCancel?:()=>void;profile:string}){
 // The web gate is intentionally not applied to offline desktop or local development.
 // It controls the Practice UI, not public static assets or browser-owned archives.
 const local=['localhost','127.0.0.1','::1','[::1]'].includes(location.hostname);
 const desktop='__TAURI__' in window||'__TAURI_INTERNALS__' in window;
 const [catalog,setCatalog]=useState<Awaited<ReturnType<typeof loadCatalog>>>({papers:[],items:[]});
 const [unlocked,setUnlocked]=useState(local||desktop);
 const [passcode,setPasscode]=useState(''),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 const field=useRef<HTMLInputElement>(null),inFlight=useRef(false);
 async function unlock(){
  if(inFlight.current||!passcode)return;
  inFlight.current=true;setBusy(true);setError('');
  try{
   const response=await fetch('/api/practice-unlock',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({passcode}),cache:'no-store'});
   const result=await response.json();
   if(!response.ok||result.ok!==true){setError(result.message||'Unable to unlock practice.');return;}
   if(Array.isArray(result.questions))savePaperRows(profile,result.questions);
   await syncLocalPaperRows(profile).catch(()=>{});
   if(result.archive){
    try{setCatalog(await loadCatalog(profile))}
    catch{setCatalog({papers:[],items:[],warning:'Past papers could not be refreshed. Showing questions saved on this device.'})}
   }
   setUnlocked(true);
  }catch{setError('Could not reach the verification service. Try again.');}
  finally{inFlight.current=false;setBusy(false);setPasscode('');}
 }
 if(unlocked)return <PaperCatalog.Provider value={catalog}>{children}</PaperCatalog.Provider>;
 return <div className="page practice-access-placeholder"><Dialog.Root open onOpenChange={open=>{if(!open&&!busy)onCancel?.()}}>
 <Dialog.Portal><Dialog.Overlay className="dialog-overlay"/><Dialog.Content className="dialog-content practice-access-dialog" onOpenAutoFocus={e=>{e.preventDefault();field.current?.focus()}} onEscapeKeyDown={e=>{if(busy||!onCancel)e.preventDefault()}} onPointerDownOutside={e=>e.preventDefault()} onInteractOutside={e=>e.preventDefault()}>
 <div className="practice-access-icon"><LockKeyhole size={22}/></div><Dialog.Title className="dialog-title">Unlock practice</Dialog.Title><Dialog.Description className="dialog-description">Enter your personal passcode to access practice and previous-year questions.</Dialog.Description>
 <form onSubmit={e=>{e.preventDefault();void unlock()}}><label htmlFor="practice-passcode">Passcode</label><input id="practice-passcode" ref={field} type="password" autoComplete="off" value={passcode} maxLength={256} disabled={busy} onChange={e=>{setPasscode(e.target.value);setError('')}} placeholder="Enter passcode" required/>
 {error&&<p role="alert" className="practice-access-error">{error}</p>}
 <div className="dialog-actions">{onCancel&&<button type="button" className="secondary" disabled={busy} onClick={onCancel}>Cancel</button>}<button type="submit" disabled={busy||!passcode}>{busy?'Verifying…':'Unlock practice'}</button></div></form>
 </Dialog.Content></Dialog.Portal></Dialog.Root></div>;
}
