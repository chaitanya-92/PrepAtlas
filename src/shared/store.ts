import {useEffect,useState} from 'react';
import type {ReviewRecord} from '../content/quality.mjs';
export type Attempt={id:string; questionId:string; answer:number|string|null; correct:boolean; seconds:number; at:string; revision?:boolean};
export type Task={id:string; text:string; done:boolean; day:string; minutes?:number; spentSeconds?:number; auto?:boolean; planKey?:string; subject?:string; carried?:boolean; carriedFrom?:string};
export type Revision={questionId:string; stage:number; due:string};
export type Recall={attempts:number;correct:number;lastCorrect:boolean;at:string};
export type BookPractice={done:boolean;pages:string;attempted:number;correct:number;minutes:number;review:string};
export type DrillProgress={attempts:number;recalled:number;last:'recalled'|'again';at:string};
export type CETResult={id:string;at:string;mode:string;seconds:number;sections:{subject:string;correct:number;attempted:number;wrong:number;skipped:number;total:number}[];reused:number};
export type DailyRevisionSession={plan:Record<import('../content/daily-revision.mjs').BlockId,string[]>;seconds:Partial<Record<import('../content/daily-revision.mjs').BlockId,number>>;marks:Record<string,'correct'|'again'>;notes:string};
export type State={dailyRevision:Record<string,DailyRevisionSession>;dailyRecall:Record<string,import('../content/daily-revision.mjs').ReviewProgress>;cetHistory:CETResult[];drillProgress:Record<string,DrillProgress>;reviewFlags:Record<string,string>;educatorReviews:Record<string,ReviewRecord>;bookPractice:Record<string,BookPractice>;recall:Record<string,Recall>;completed:string[]; selected:string; notes:Record<string,string>; attempts:Attempt[]; tasks:Task[]; revisions:Revision[]; study:Record<string,number>; goalMinutes:number; examDate:string; theme:'light'|'dark'};
export const day=(d=new Date())=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
export const later=(days:number)=>{const d=new Date();d.setDate(d.getDate()+days);return day(d)};
const defaults:State={dailyRevision:{},dailyRecall:{},cetHistory:[],drillProgress:{},reviewFlags:{},educatorReviews:{},bookPractice:{},recall:{},completed:[],selected:'1A-1',notes:{},attempts:[],tasks:[],revisions:[],study:{},goalMinutes:600,examDate:'',theme:'light'};
const key='prepatlas.v1';
export function persistState(s:State){localStorage.setItem(key,JSON.stringify(s));}
export function useStore(){const [state,set]=useState<State>(()=>{try{return {...defaults,...JSON.parse(localStorage.getItem(key)||'{}')}}catch{return defaults}});const [error,setError]=useState(false);useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(state));setError(false)}catch{setError(true)}},[state]);return {state,set,error};}
export function stats(a:Attempt[]){const attempted=a.filter(x=>x.answer!==null);const correct=attempted.filter(x=>x.correct).length;return {attempted:attempted.length,correct,accuracy:attempted.length?Math.round(correct/attempted.length*100):null,average:attempted.length?Math.round(attempted.reduce((s,x)=>s+x.seconds,0)/attempted.length):null};}
export function record(s:State,a:Attempt[],slow:(a:Attempt)=>boolean):State{let revisions=[...s.revisions];for(const x of a){if(x.revision){const old=revisions.find(r=>r.questionId===x.questionId);revisions=revisions.filter(r=>r.questionId!==x.questionId);if(!x.correct||slow(x)){revisions.push({questionId:x.questionId,stage:0,due:later(1)})}else if(old&&old.stage<2){const stage=old.stage+1;revisions.push({questionId:x.questionId,stage,due:later(stage===1?6:23)})}}else if(!x.correct||slow(x)){if(!revisions.some(r=>r.questionId===x.questionId))revisions.push({questionId:x.questionId,stage:0,due:later(1)})}}return {...s,attempts:[...s.attempts,...a],revisions};}
