import {useEffect,useState,type ReactNode} from 'react';
import {PaperCatalog,loadCatalog,type Catalog} from '../content/paper-catalog';
import {syncLocalPaperRows} from '../content/private-paper-bank';

// Render the chapter bank immediately. Online papers are supplemental, including
// when opening a lesson, resuming a session or using an offline desktop profile.
export function PracticeData({profile,children}:{profile:string;children:ReactNode}){
 const desktop='__TAURI__' in window||'__TAURI_INTERNALS__' in window;
 const local=['localhost','127.0.0.1','::1','[::1]'].includes(location.hostname);
 const online=!desktop&&!local;
 const [catalog,setCatalog]=useState<Catalog>({papers:[],items:[],loading:online});
 useEffect(()=>{
  if(!online)return;
  const ctl=new AbortController();
  async function refresh(){
   try{
    const remote=await loadCatalog(profile,ctl.signal);
    if(!ctl.signal.aborted)setCatalog(remote);
   }catch{
    if(ctl.signal.aborted)return;
    await syncLocalPaperRows(profile).catch(()=>{});
    if(!ctl.signal.aborted)setCatalog({papers:[],items:[],warning:'Showing questions saved on this device. Online papers are unavailable.'});
   }
  }
  void refresh();
  return ()=>ctl.abort();
 },[profile,online]);
 return <PaperCatalog.Provider value={catalog}>{children}</PaperCatalog.Provider>;
}
