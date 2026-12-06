import test from 'node:test';
import assert from 'node:assert/strict';
import {lessons,sets,questions} from '../src/content/lr-puzzle-mastery.mjs';
import {buildExamGroups,selectExact} from '../src/content/cet-exam.mjs';
function verify(sets,questions){
 const A=(b,m)=>{if(!b)throw Error(m)},R=n=>Array.from({length:n},(_,i)=>i);
 const check=(o,c)=>{let [k,a,b,d]=c,x=o.indexOf(a),y=o.indexOf(b);switch(k){case'at':return o[b]===a;case'not':return o[b]!==a;case'gap':return o[y+d]===a;case'before':return x<y;case'distance':return x===y+d||x===y-d;case'floor':return (x>>1)===(y>>1);case'vertical':return x===y+2||x===y-2;case'xor':return +check(o,a)+ +check(o,b)===1;default:throw Error(k);}};
 const solutions=clues=>{let out=[];function search(o,left){if(out.length>1)return;if(!left.length){if(clues.every(c=>check(o,c)))out.push(o);return;}for(let x of left)search([...o,x],left.filter(y=>x!==y));}search([],R(6));return out;};
 const solved=new Map();for(let s of sets){let v=s.verification,orders=v.clues.map((cs,j)=>{let a=solutions(cs);A(a.length===1,s.id+' category '+j+' not unique');A(a[0].every((x,i)=>v.maps[j][x]===i),s.id+' mismatch');return a[0];});if(v.k===6)A(solutions(v.clues[0].filter(c=>c[0]!=='xor')).length===2,s.id+' redundant conditional');solved.set(s.id,{v,orders});}
 for(let q of questions){let {v,orders}=solved.get(q.setId),c=q.verification,a;A(q.options.length===5&&new Set(q.options).size===5&&q.options.includes(q.answer),q.id+' options');if(c.kind==='link')a=v.labels[c.to][orders[c.to][orders[c.from].indexOf(c.index)]];else if(c.kind==='position')a=v.slots[orders[c.from].indexOf(c.index)];else a=v.labels[0][orders[0][orders[0].indexOf(c.index)+c.delta]];A(a===q.answer,q.id+' key');}
}
test('64 unique linked-category puzzles, 320 independently verified timed questions',()=>{assert.equal(lessons.length,8);assert.equal(sets.length,64);assert.equal(questions.length,320);assert.equal(new Set(sets.map(s=>s.id)).size,64);assert.equal(new Set(questions.map(q=>q.id)).size,320);for(let s of sets)assert.equal(questions.filter(q=>q.setId===s.id).length,5);verify(sets,questions);});
test('shared puzzle sets stay intact in 60-question LR selections',()=>{const groups=buildExamGroups(questions.map(q=>({...q,subject:'Logical Reasoning'})),'Logical Reasoning');assert.equal(groups.length,64);const q=selectExact(groups,60,new Set(),()=>0.5);assert.equal(q.length,60);assert.equal(new Set(q.map(x=>x.setId)).size,12);});
