/// <reference types="vite/client" />
import {createClient} from '@supabase/supabase-js';
import {profiles} from '../content/profile-sessions.mjs';
import {createBackup} from '../content/profile-backup.mjs';
import {decodeProfile} from '../content/profile-storage.mjs';
const url=import.meta.env.VITE_SUPABASE_URL;
const key=import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
export const cloud=url&&key?createClient(url,key):null;
type Remote={profile_id:string;state:unknown;revision:number};
type Meta={revision:number;digest:string};
const localKey=(uid:string,id:string)=>'prepatlas.account.'+uid+'.'+(id==='main'?'prepatlas.v1':'prepatlas.v1.profile.'+id);
const metaKey=(uid:string,id:string)=>'prepatlas.cloud.'+uid+'.'+id;
async function digest(raw:string){const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(raw));return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')}
function meta(uid:string,id:string):Meta|null{try{const raw=localStorage.getItem(metaKey(uid,id));return raw?JSON.parse(raw):null}catch{return null}}
async function remember(uid:string,id:string,revision:number,raw:string){localStorage.setItem(metaKey(uid,id),JSON.stringify({revision,digest:await digest(raw)}))}
async function rows(uid:string){if(!cloud)throw Error('Cloud not configured');const {data,error}=await cloud.from('prepatlas_progress').select('profile_id,state,revision').eq('user_id',uid);if(error)throw error;return (data||[]) as Remote[]}
async function pull(uid:string,row:Remote){const raw=JSON.stringify(row.state);decodeProfile(raw);localStorage.setItem(localKey(uid,row.profile_id),raw);await remember(uid,row.profile_id,row.revision,raw)}
// Hydrate before mounting the workspace. Dirty local copies are never overwritten.
export async function prepareCloud(uid:string){const remote=await rows(uid),conflicts:string[]=[];for(const {id} of profiles){const row=remote.find(r=>r.profile_id===id);if(!row)continue;const raw=localStorage.getItem(localKey(uid,id)),m=meta(uid,id);if(raw!==null)decodeProfile(raw);if(raw===null||(m&&await digest(raw)===m.digest)){await pull(uid,row)}else if(!m||m.revision!==row.revision){conflicts.push(id)}}return conflicts}
export async function pushCloud(uid:string){if(!cloud)throw Error('Cloud not configured');const conflicts:string[]=[];for(const {id} of profiles){const raw=localStorage.getItem(localKey(uid,id));if(raw===null)continue;const state=decodeProfile(raw);const m=meta(uid,id),hash=await digest(raw);if(m?.digest===hash)continue;const {data,error}=await cloud.rpc('prepatlas_save_progress',{p_user:uid,p_profile:id,p_state:state,p_expected:m?.revision??0});if(error)throw error;if(data===null){conflicts.push(id);continue}await remember(uid,id,Number(data),raw)}return conflicts}
export async function replaceWithCloud(uid:string,id:string){const row=(await rows(uid)).find(r=>r.profile_id===id);if(!row)throw Error('No cloud copy');const raw=localStorage.getItem(localKey(uid,id));if(raw!==null){const u=URL.createObjectURL(new Blob([JSON.stringify(createBackup(id,raw),null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download='prepatlas-'+id+'-conflict-local.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}await pull(uid,row)}
