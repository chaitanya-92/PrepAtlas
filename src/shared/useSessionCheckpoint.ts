import {storage} from '../account/sync';
import {useEffect,useLayoutEffect,useRef} from 'react';
import {toast} from 'sonner';
import {clearCheckpoint,saveCheckpoint,type Checkpoint} from '../content/session-checkpoint.mjs';
// Immediate writes for user actions; periodic writes for clocks. Pagehide covers normal reload/close.
export function useSessionCheckpoint(profile:string,draft:Checkpoint|null){
 const latest=useRef(draft);latest.current=draft;
 const warn=()=>toast.error('Session recovery could not be saved. Keep the app open or submit when ready.',{id:'checkpoint-'+profile});
 const flush=()=>{if(!latest.current)return;try{saveCheckpoint(storage,profile,{...latest.current,savedAt:Date.now()})}catch{warn()}};
 useLayoutEffect(flush,[profile,draft?.id,draft?.index,draft?.answers,draft?.scratch,draft?.marked,draft?.tag,draft?.readingAnnotations,draft?.guesses,draft?.visited,draft?.pending]);
 useEffect(()=>{if(!draft?.id)return;const timer=window.setInterval(flush,2000);window.addEventListener('pagehide',flush);return()=>{window.clearInterval(timer);window.removeEventListener('pagehide',flush)}},[profile,draft?.id]);
 return (committed=false)=>{try{clearCheckpoint(storage,profile);latest.current=null;return true}catch{if(committed)latest.current=null;warn();return false}};
}
