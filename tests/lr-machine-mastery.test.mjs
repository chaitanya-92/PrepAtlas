import test from 'node:test';
import assert from 'node:assert/strict';
import {lessons,sets,questions} from '../src/content/lr-machine-mastery.mjs';
import {buildExamGroups,selectExact} from '../src/content/cet-exam.mjs';
function verify(sets,questions){
 const A=(b,m)=>{if(!b)throw Error(m)},R=n=>Array.from({length:n},(_,i)=>i),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b),sum=n=>Math.floor(n/10)+n%10;
 const map=new Map();for(let set of sets){let {input,k,rows}=set.verification,a=input.slice(),fixedL=[],fixedR=[];A(same(a,rows[0]),set.id+' input');for(let s=1;s<=6;s++){
 if(k<5){let next=k===0?a.reduce((x,y)=>x<y?x:y):k===1?a.reduce((x,y)=>s%2?(x<y?x:y):(x>y?x:y)):k===2?a.reduce((x,y)=>x>y?x:y):k===3?a.filter(x=>typeof x===(s%2?'string':'number')).reduce((x,y)=>s%2?(x<y?x:y):(x>y?x:y)):a.reduce((x,y)=>sum(x)<sum(y)||sum(x)===sum(y)&&x<y?x:y);a=a.filter(x=>x!==next);if(k===1&&s%2===0)fixedR.unshift(next);else fixedL.push(next);A(same([...fixedL,...a,...fixedR],rows[s]),set.id+' step '+s);}
 else{let b=Array(6);for(let i=0;i<6;i++){let j=k===5?(i+(s%2?5:1))%6:k===6?(i+2)%6:s%2?i^1:5-i;let delta=k===5?(s%2?2:-1):k===6?s:s%2?s:-s;b[j]=a[i]+delta;}a=b;A(same(a,rows[s]),set.id+' step '+s);}
 }if(k===6){let b=rows[6].slice();for(let s=6;s>=1;s--){b=R(6).map(i=>b[(i+2)%6]-s);A(same(b,rows[s-1]),set.id+' inverse '+s);}}map.set(set.id,rows);}
 for(let q of questions){let rows=map.get(q.setId),v=q.verification,r=rows[v.s],ans=v.kind==='cell'?r[v.p]:v.kind==='row'?r.join(' '):r.indexOf(v.token)+1;A(q.options.length===5&&new Set(q.options).size===5&&q.options.includes(q.answer),q.id+' choices');A(String(ans)===q.answer,q.id+' answer');}
}
test('64 machine sets, 320 independently checked keys and full traces',()=>{assert.equal(lessons.length,8);assert.equal(sets.length,64);assert.equal(questions.length,320);assert.equal(new Set(sets.map(s=>s.id)).size,64);assert.equal(new Set(questions.map(q=>q.id)).size,320);for(let s of sets)assert.equal(questions.filter(q=>q.setId===s.id).length,5);verify(sets,questions);});
test('Shared sets remain intact in CET selection',()=>{const groups=buildExamGroups(questions.map(q=>({...q,subject:'Logical Reasoning'})),'Logical Reasoning');assert.equal(groups.length,64);let q=selectExact(groups,60,new Set(),()=>0.5);assert.equal(q.length,60);assert.equal(new Set(q.map(x=>x.setId)).size,12);});
