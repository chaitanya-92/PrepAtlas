import test from 'node:test';
import assert from 'node:assert/strict';
import {seriesLessons,codingLessons,analogyLessons,classificationLessons,questions} from '../src/content/lr-pattern-mastery.mjs';
function verify(qs){const R=n=>Array.from({length:n},(_,i)=>i),A=(b,m)=>{if(!b)throw Error(m)},abc='ABCDEFGHIJKLMNOPQRSTUVWXYZ',shift=(c,n)=>abc[((abc.indexOf(c)+n)%26+26)%26],rel=(k,n)=>[n*(n+1),n*(n-1)*(n+1),[...String(n)].reduce((s,c)=>s+Number(c)**2,0),2*n+3][k];
 for(let q of qs){let v=q.verification,a;A(q.options.length===5&&new Set(q.options).size===5&&q.options.includes(q.answer),q.id+' choices');
 if(v.family==='series'){let {k,j,shown}=v;if(k===0){let x=shown.slice(0,-1);a=4*x.at(-1)-6*x.at(-2)+4*x.at(-3)-x.at(-4);}else if(k===1){let x=shown.filter((_,i)=>i%2===j%2).slice(0,-1);a=3*x.at(-1)-3*x.at(-2)+x.at(-3);}else if(k===2){let x=shown.slice(0,-1),last=x.at(-1),mult=(x[3]-x[1])/(x[2]-x[0]);a=last*mult+(x[1]-mult*x[0]);}else{let candidates=[];for(let m=0;m<shown.length;m++){let x=shown.slice(),known=R(x.length).filter(n=>n!==m),p=known.slice(0,3),predict=n=>p.reduce((s,j)=>s+x[j]*p.filter(k=>k!==j).reduce((z,k)=>z*(n-k)/(j-k),1),0);if(known.every(n=>Math.abs(x[n]-predict(n))<1e-8)&&Math.abs(x[m]-predict(m))>1e-8)candidates.push(m);}A(candidates.length===1,q.id+' ambiguous wrong term');a=shown[candidates[0]];}}
 else if(v.family==='alpha'){let s=v.a,t=v.n;for(let j=0;j<6;j++){s+=v.b+j*v.c;t+=v.d+j*v.e;}a=abc[s%26]+t;}
 else if(v.family==='matrix'){a=[...v.w].map(c=>{let p=v.square.indexOf(c);return ''+(Math.floor(p/5)+1)+(p%5+1);}).join(' ');}
 else if(v.family==='code'){if(v.k===4)a=[...v.encoded].map(c=>shift(c,-v.a)).reverse().join('');else a=[...v.w].map((c,j)=>shift(c,v.k===0?(j%2?-v.b:v.a):v.k===1?v.a+j*v.b:'AEIOU'.includes(c)?v.a:-v.b)).join('');}
 else if(v.family==='analogy'){let rules=R(4).filter(k=>(k!==2||v.a>=10&&v.a+1<100)&&rel(k,v.a)===rel(v.k,v.a)&&rel(k,v.a+1)===rel(v.k,v.a+1));A(rules.length===1,q.id+' ambiguous analogy');a=rel(rules[0],v.b);}
 else if(v.family==='word-analogy')a=[...v.b].reverse().map(c=>shift(c,v.shift)).join('');
 else if(v.family==='classify'){let bad=v.choices.filter(p=>{let [n,m]=p.split(':').map(Number);return rel(v.k,n)!==m;});A(bad.length===1,q.id+' ambiguity');a=bad[0];}
 else if(v.family==='classify-letter'){let bad=v.choices.filter(s=>[...s].slice(1).some((c,j)=>shift(s[j],v.step)!==c));A(bad.length===1,q.id+' ambiguity');a=bad[0];}A(String(a)===q.answer,q.id+' '+a+' != '+q.answer);}
}
test('17 concepts and 408 independently checked pattern questions',()=>{const c=[...seriesLessons,...codingLessons,...analogyLessons,...classificationLessons].flatMap(m=>m.concepts);assert.equal(c.length,17);assert.equal(questions.length,408);assert.equal(new Set(questions.map(q=>q.id)).size,408);for(const x of c)assert.equal(questions.filter(q=>q.concept===x.id).length,24);verify(questions);});
