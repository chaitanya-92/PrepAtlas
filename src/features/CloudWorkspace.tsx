import {useEffect,useState,useRef,type FormEvent} from 'react';
import type {Session} from '@supabase/supabase-js';
import {ArrowRight,BookOpen,ChartNoAxesCombined,Clock,Cloud,GraduationCap,Layers,ShieldCheck,Target} from 'lucide-react';
import {App} from '../app/App';
import {cloud,prepareCloud,pushCloud,replaceWithCloud} from '../shared/cloud';
import {setStorageAccount} from '../content/storage-scope.mjs';
import {native} from '../shared/native-exit';
import './cloud-workspace.css';

const features=[
 {icon:BookOpen,title:'Learn with structure',text:'Chapterwise lessons, concept drills, shortcuts and daily revision.'},
 {icon:Target,title:'Practice with purpose',text:'Timed questions, section tests, full CET mocks and error review.'},
 {icon:ChartNoAxesCombined,title:'Measure what matters',text:'Accuracy, speed, weak areas and performance analytics.'},
 {icon:Clock,title:'Stay on track',text:'Adaptive planner, study timer and examination countdown.'},
 {icon:Layers,title:'One study workspace',text:'Logical reasoning, abstract reasoning, quantitative aptitude and VARC.'},
 {icon:ShieldCheck,title:'Own your progress',text:'Independent study profiles, local saving and portable backups.'}
];
export function CloudWorkspace(){
 const [session,setSession]=useState<Session|null>(null),[ready,setReady]=useState(!cloud),[guest,setGuest]=useState(!!native()),[opened,setOpened]=useState(false),[mode,setMode]=useState<'signin'|'signup'|'reset'|'recover'>('signin'),[email,setEmail]=useState(''),[password,setPassword]=useState(''),[notice,setNotice]=useState(''),[busy,setBusy]=useState(false),[status,setStatus]=useState('Local only'),[conflicts,setConflicts]=useState<string[]>([]),[hydrated,setHydrated]=useState(false);
 const uid=session?.user.id||'', running=useRef(false), generation=useRef(0);
 useEffect(()=>{if(!cloud)return;let alive=true;const {data:{subscription}}=cloud.auth.onAuthStateChange((event,s)=>{if(!alive)return;if(event==='PASSWORD_RECOVERY'){setMode('recover');setOpened(false)}setSession(s);setReady(true)});cloud.auth.getSession().then(({data,error})=>{if(alive){if(error)setNotice(error.message);setSession(data.session);setReady(true)}});return()=>{alive=false;subscription.unsubscribe()}},[]);
 useEffect(()=>{setOpened(false);setHydrated(false);setConflicts([]);if(!uid){setStatus('Local only');return}const version=++generation.current;setStatus('Checking cloud…');prepareCloud(uid).then(ids=>{if(generation.current!==version)return;setConflicts(ids);setStatus(ids.length?'Conflict — local copy kept':'Cloud connected');setHydrated(true)}).catch(()=>{if(generation.current!==version)return;setStatus('Cloud unavailable — local copy kept');setHydrated(true)});return()=>{generation.current++}},[uid]);
 async function sync(){if(!uid||running.current||!hydrated||!cloud)return;const version=generation.current;running.current=true;try{const ids=await pushCloud(uid);if(version!==generation.current)return;setConflicts(ids);setStatus(ids.length?'Conflict — local copy kept':'Cloud saved')}catch{if(version===generation.current)setStatus('Pending — saved on this device')}finally{running.current=false}}
 useEffect(()=>{if(!uid||!hydrated||!opened)return;const timer=window.setInterval(()=>void sync(),10000);const online=()=>void sync();window.addEventListener('online',online);return()=>{window.clearInterval(timer);window.removeEventListener('online',online)}},[uid,hydrated,opened]);
 async function submit(e:FormEvent){e.preventDefault();if(!cloud)return;setBusy(true);setNotice('');try{
  if(mode==='recover'){const {error}=await cloud.auth.updateUser({password});if(error)throw error;setNotice('Password updated.');setMode('signin')}
  else if(mode==='reset'){const {error}=await cloud.auth.resetPasswordForEmail(email,{redirectTo:window.location.origin});if(error)throw error;setNotice('Check your email for the reset link.')}
  else if(mode==='signup'){const {error,data}=await cloud.auth.signUp({email,password,options:{emailRedirectTo:window.location.origin}});if(error)throw error;setNotice(data.session?'Account created.':'Check your email to confirm your account.')}
  else{const {error}=await cloud.auth.signInWithPassword({email,password});if(error)throw error}
  setPassword('');
 }catch(e){setNotice(e instanceof Error?e.message:'Unable to complete request. Please retry.')}finally{setBusy(false)}}
 async function leave(){if(!window.confirm('Finish or pause your study session before leaving. Interrupted sessions remain on this device. Return to account page?'))return;await sync();setOpened(false);setGuest(false)}
 async function signOut(){if(!cloud)return;setBusy(true);try{await sync();const {error}=await cloud.auth.signOut({scope:'local'});if(error)throw error;setOpened(false);setGuest(false);setNotice('Signed out. Local progress is retained for this account.')}catch{setNotice('Sign-out failed. Retry.')}finally{setBusy(false)}}
 async function useCloud(id:string){if(!window.confirm('Replace this local profile with its cloud copy? A local recovery file will be downloaded first.'))return;setBusy(true);try{await replaceWithCloud(uid,id);setConflicts(old=>old.filter(x=>x!==id));setNotice('Cloud copy restored. Keep the downloaded recovery file.')}catch{setNotice('Could not restore cloud data. Your local copy was retained.')}finally{setBusy(false)}}
 if(!ready)return <main className="pa-landing"><p role="status">Opening PrepAtlas…</p></main>;
 if((uid&&opened&&hydrated&&mode!=='recover')||(!uid&&guest)){
  setStorageAccount(uid&&opened?uid:'');
  if(native()&&!cloud)return <App/>;
  return <div className="pa-workspace"><div className="pa-accountbar"><span><Cloud size={15}/> {uid?status:'Guest · local progress only'}</span><div>{uid&&<button className="secondary" onClick={()=>void sync()}>Sync now</button>}<button className="secondary" onClick={()=>void leave()}>{uid?'Account':'Home / sign in'}</button></div></div><App key={uid||'guest'}/></div>;
 }
 setStorageAccount('');
 return <main className="pa-landing">
  <nav className="pa-nav"><a href="#top" className="pa-brand"><GraduationCap size={26}/> PrepAtlas<span> / Mission JBIMS</span></a><a href="#features">Features</a><a href="#account">Account</a></nav>
  <section className="pa-hero" id="top"><div><div className="pa-eyebrow"><Target size={16}/> MAH MBA CET PREPARATION</div><h1>Prepare with clarity.<br/>Study with purpose.</h1><p>One focused workspace for learning, timed practice, mock tests, revision and progress tracking. Built for your CET preparation journey.</p><div className="pa-actions"><a className="pa-primary" href="#account">Start studying <ArrowRight size={18}/></a><button className="secondary" onClick={()=>{if(uid){setOpened(true)}else setGuest(true)}} disabled={!!uid&&!hydrated}>Open workspace</button></div><small>Existing PrepAtlas lessons and question banks. No separate syllabus.</small></div>
  <div className="pa-preview" aria-label="Illustrative workspace overview"><div className="pa-preview-head"><span>PREPATLAS / WORKSPACE</span><span>STUDY SYSTEM</span></div><h2>Your preparation.<br/>All in one place.</h2><div className="pa-preview-grid">{[['01','Learn','Chapterwise lessons'],['02','Practice','Timed questions'],['03','Test','Full CET mocks'],['04','Review','Analytics & revision']].map(([n,t,d])=><div key={n}><small>{n}</small><strong>{t}</strong><span>{d}</span></div>)}</div><div className="pa-preview-foot">Daily planner <span>•</span> Notes <span>•</span> Error log</div></div></section>
  <section id="features" className="pa-section"><div className="pa-eyebrow">THE WORKSPACE</div><h2>Everything you need to prepare.</h2><div className="pa-feature-grid">{features.map(({icon:Icon,title,text})=><article key={title}><Icon size={24}/><h3>{title}</h3><p>{text}</p></article>)}</div></section>
  <section id="account" className="pa-section pa-account"><div><div className="pa-eyebrow">YOUR STUDY PROFILE</div><h2>{uid?'Welcome back.':'Make your progress yours.'}</h2><p>Sign in to use account-specific cloud progress when configured. Guest study stays on this device; transfer existing desktop data using Settings → Backup and restore.</p><small>Active session checkpoints stay on their original device. Cloud conflicts are not automatically overwritten.</small></div><div className="pa-form">
  {uid&&mode!=='recover'?<><h3>{session?.user.email||'Your account'}</h3><p role="status">{status}</p>{conflicts.map(id=><div key={id} className="pa-conflict"><p>Both local and cloud copies exist for {id}. Keep your local copy or restore cloud after downloading a recovery file.</p><button className="secondary" disabled={busy} onClick={()=>void useCloud(id)}>Restore cloud copy</button></div>)}<button disabled={!hydrated||busy} onClick={()=>setOpened(true)}>Continue to workspace <ArrowRight size={16}/></button><button className="secondary" disabled={busy} onClick={()=>void signOut()}>Sign out</button></>:<><h3>{mode==='signup'?'Create your account':mode==='reset'?'Reset password':mode==='recover'?'Choose a new password':'Sign in to PrepAtlas'}</h3>{!cloud?<p role="status">Cloud account setup is pending. You can still study locally.</p>:<form onSubmit={submit}>{mode!=='recover'&&<label>Email<input required type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)}/></label>}{mode!=='reset'&&<label>Password<input required type="password" minLength={8} autoComplete={mode==='signin'?'current-password':'new-password'} value={password} onChange={e=>setPassword(e.target.value)}/></label>}<button disabled={busy} type="submit">{busy?'Working…':mode==='signup'?'Create account':mode==='reset'?'Send reset email':mode==='recover'?'Update password':'Sign in'}</button></form>}{cloud&&mode!=='recover'&&<div className="pa-auth-links"><button className="secondary" onClick={()=>{setMode(mode==='signin'?'signup':'signin');setNotice('')}}>{mode==='signin'?'Create account':'Back to sign in'}</button>{mode==='signin'&&<button className="secondary" onClick={()=>setMode('reset')}>Forgot password?</button>}</div>}<button className="secondary" onClick={()=>setGuest(true)}>Continue as guest</button></>}
  {notice&&<p role="status">{notice}</p>}</div></section>
  <footer className="pa-footer"><strong>PrepAtlas</strong><span>Personal mission: JBIMS · Independent study tool</span><a href="#top">Back to top</a></footer>
 </main>
}
