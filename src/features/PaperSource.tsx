import {useEffect,useState} from 'react';
import {getPapers} from '../content/paper-catalog';

type Source={body:string;image?:string};
export function PaperSource({paper,page,localImage,text,remote}:{paper:string;page:number;localImage?:string;text?:string;remote:boolean}){
 const [result,setResult]=useState<Source>();
 const [error,setError]=useState('');
 const [retry,setRetry]=useState(0);
 useEffect(()=>{
  if(localImage||!remote)return;
  const ctl=new AbortController();
  setError('');
  getPapers<Source>('?paper='+encodeURIComponent(paper)+'&page='+page,ctl.signal)
   .then(data=>{if(!ctl.signal.aborted)setResult(data)})
   .catch(e=>{if(!ctl.signal.aborted)setError(String(e.message))});
  return ()=>ctl.abort();
 },[paper,page,localImage,remote,retry]);
 const src=localImage||(result?.image?'data:image/jpeg;base64,'+result.image:'');
 const body=result?.body||text;
 if(error)return <p role="alert">{error} <button className="secondary" onClick={()=>setRetry(retry+1)}>Retry</button></p>;
 if(remote&&!src&&!result)return <p role="status">Opening page {page}…</p>;
 return <>{src&&<img className="private-pyq-page-image" src={src} alt={'Original paper page '+page}/>}
 {body?<details open={!src}><summary>Extracted page text</summary><div className="private-pyq-text">{body}</div></details>:!src&&<p>No scan or text is available for this page.</p>}</>;
}
