import {createContext,useContext} from 'react';
import {savePaperRows,registerPaperQuestions,type PaperRow} from './private-paper-bank';
import {questionById,type Question} from './index';

export type PaperInfo={id:string;year:number;slot:number;filename:string;pages:number;questionPages:number;provenance:string;sha256?:string};
type PaperTag={chapter:string;topic?:string|null;also?:string[]|null};
export function paperMatches(item:PaperTag,chapter:string,topic?:string){
 if(item.chapter===chapter&&(!topic||topic===item.topic))return true;
 return !!item.also?.some(tag=>{
  const [parent,part]=tag.split('::');
  return parent===chapter&&(!topic||part===topic);
 });
}
type Entry=PaperTag&{id:string;paper:string;number:number;page:number;solved?:{
 prompt:string;options:string[];reviewedAnswerIndex:number;reviewedSolution:string;
}};
export type Catalog={loading?:boolean;papers:PaperInfo[];items:Entry[];warning?:string};
export const PaperCatalog=createContext<Catalog>({papers:[],items:[]});
export const usePapers=()=>useContext(PaperCatalog);
export async function getPapers<T>(suffix='',signal?:AbortSignal):Promise<T>{
 const resp=await fetch('/api/practice-papers'+suffix,{credentials:'omit',signal});
 if(!resp.ok)throw Error('Could not load past papers. Please retry.');
 return resp.json();
}
export async function loadCatalog(profile:string,signal?:AbortSignal){
 const catalog=await getPapers<Catalog>('',signal);
 signal?.throwIfAborted();
 const papers=new Map(catalog.papers.map(p=>[p.id,p]));
 const rows:PaperRow[]=[];
 for(const item of catalog.items){
  const p=papers.get(item.paper),q=item.solved;
  if(p&&q)rows.push([item.id,item.chapter,p.year,p.slot,item.number,item.page,q.prompt,q.options,q.reviewedAnswerIndex,q.reviewedSolution]);
 }
 savePaperRows(profile,rows,true);
 return catalog;
}
export function practicePapers(profile:string,catalog:Catalog):Question[]{
 const byId=new Map(catalog.items.map(x=>[x.id,x]));
 return registerPaperQuestions(profile).map(q=>{
  const row=byId.get(q.id);
  if(!row)return q;
  const current={...q,chapter:row.chapter,paperTopic:row.topic||q.paperTopic};
  questionById.set(current.id,current);
  return current;
 }).filter(q=>!byId.has(q.id)||byId.get(q.id)?.solved);
}
