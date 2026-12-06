import test from 'node:test';
import assert from 'node:assert/strict';
import {lessons,questions} from '../src/content/ar-final.mjs';
import {ar} from '../src/content/reasoning-air1.mjs';
import {questions as advanced} from '../src/content/ar-advanced.mjs';
import {questions as spatial} from '../src/content/ar-spatial.mjs';
import {questions as geometry} from '../src/content/ar-geometry.mjs';
import {questions as transforms} from '../src/content/ar-transform.mjs';
import {questions as mixed} from '../src/content/ar-mixed.mjs';
import {questions as orbit} from '../src/content/ar-orbit.mjs';
import {buildExamGroups,selectExact} from '../src/content/cet-exam.mjs';
function verify(questions){
 const A=(b,m)=>{if(!b)throw Error(m)},R=n=>Array.from({length:n},(_,i)=>i),decode=s=>s.split(' / ').reduce((a,r,y)=>a+Array.from(r).reduce((n,x,c)=>n+(x==='■'?2**(y*r.length+c):0),0),0),G=(a,n=4)=>R(n).map(r=>R(n).map(c=>(a>>>(r*n+c))&1)),E=g=>g.flat().reduce((s,x,i)=>s+x*2**i,0),rot=g=>g[0].map((_,c)=>g.map(r=>r[c]).reverse()),T=(a,j,n=4)=>{let g=G(a,n),r=rot(g),rr=rot(r),rrr=rot(rr),h=g.map(r=>r.slice().reverse()),v=g.slice().reverse(),d=g[0].map((_,c)=>g.map(r=>r[c])),other=d.slice().reverse().map(r=>r.slice().reverse()),p=[g,r,rr,rrr,h,v,d,other][j%8];return E(j>=8?p.map(r=>r.map(x=>1-x)):p);},op=(a,b,j)=>E(G(a).map((r,y)=>r.map((x,z)=>{let k=G(b)[y][z];return j===0?+(x!==k):j===1?+(x||k):+(x&&k);})));
 const perm=a=>a.length?a.flatMap((v,i)=>perm(a.filter((_,j)=>j!==i)).map(p=>[v,...p])):[[]],dice=perm(['A','B','C','D','E','F']).map(p=>{let todo=[p],seen=new Set(),vs=new Set();while(todo.length){let v=todo.pop(),s=v.join('');if(seen.has(s))continue;seen.add(s);vs.add(s.slice(0,3));let [t,f,r,l,b,d]=v;todo.push([f,d,r,l,t,b],[t,r,b,f,l,d]);}return {p,vs};});
 for(let q of questions){A(q.options.length===5&&new Set(q.options).size===5&&q.options.includes(q.answer),q.id+' choices');let v=q.verification,ans=[];
 if(v.kind==='matrix')ans=q.options.filter(o=>{let p=v.p.map(r=>r.slice());p[v.r][v.c]=decode(o);return R(16).some(j=>p.every(r=>T(r[0],j)===r[1]&&T(r[1],j)===r[2]))&&R(16).some(j=>R(3).every(c=>T(p[0][c],j)===p[1][c]&&T(p[1][c],j)===p[2][c]));});
 else if(v.kind==='analogy')ans=q.options.filter(o=>R(16).some(j=>T(v.a,j)===v.x&&T(v.b,j)===v.y&&T(v.c,j)===decode(o)));
 else if(v.kind==='fold')ans=q.options.filter(o=>{let p=o.split(' / '),f=v.full.split(' / ');return f.every((row,r)=>Array.from(row).every((x,c)=>{let y=Math.min(r,7-r),z=Math.min(c,7-c);if(v.w===2)z=Math.min(z,3-z);return p[y][z]===x;}));});
 else if(v.kind==='embed'){let hits=[];for(let r=0;r<4;r++)for(let c=0;c<4;c++){let a=E(R(3).map(y=>R(3).map(x=>(v.g[r+y]>>>(c+x))&1)));if(R(8).some(j=>T(v.motif,j,3)===a))hits.push([r+1,c+1]);}ans=v.mode===0?hits.map(p=>p.join(',')):[String(hits.length)];}
 else if(v.kind==='arrow'){let g=R(4).map(()=>Array(4)),vec={'↑':[-1,0],'→':[0,1],'↓':[1,0],'←':[0,-1]};v.a.forEach((row,r)=>row.forEach((x,c)=>{let [y,z]=v.j?[3-c,3-r]:[c,r],p=vec[x];g[y][z]=p?Object.keys(vec).find(k=>vec[k][0]===(v.j?-p[1]:p[1])&&vec[k][1]===(v.j?-p[0]:p[0])):x;}));ans=['shape:'+g.map(r=>r.join('')).join(' / ')];}
 else if(v.kind==='class')ans=q.options.filter(o=>{let a=decode(o),g=G(a);return v.m===0?g.flat().reduce((s,x)=>s+x,0)!==8:v.m===1?g.reduce((s,r,y)=>s+r.reduce((n,x,z)=>n+x*((y+z)%2?1:-1),0),0)!==0:T(a,2)!==a;});
 else if(v.kind==='assembly')ans=q.options.filter(o=>v.rules.some(j=>{let a=T(decode(o),j);return !(a&v.fixed)&&(a|v.fixed)===v.target;}));
 else if(v.kind==='overlay')ans=q.options.filter(o=>R(3).some(j=>R(8).some(k=>T(op(v.a,v.b,j),k)===v.c&&T(op(v.x,v.y,j),k)===decode(o))));
 else ans=dice.filter(d=>v.vs.every(x=>d.vs.has(x.join('')))).map(({p})=>p.filter(x=>x!==v.target&&x!==p[5-p.indexOf(v.target)]).sort().join(''));
 let a=[...new Set(ans)];A(a.length===1&&a[0]===q.answer,q.id+' expected '+a+' got '+q.answer);
 }
}
test('317 final items and independently checked keys',()=>{assert.equal(lessons.length,13);assert.equal(questions.length,317);verify(questions);for(const l of lessons){assert.equal(questions.filter(q=>q.concept===l.concept.id).length,l.concept.id==='AR9-4-1'?29:24);for(const k of ['example','variant','advanced','check'])assert.ok(l.concept.diagrams[k]);}});
test('1500 unique AR timed items and 150 disjoint sectionals',()=>{const bank=[...ar,...advanced,...spatial,...geometry,...transforms,...mixed,...orbit,...questions];assert.equal(bank.length,1500);assert.equal(new Set(bank.map(q=>q.id)).size,1500);let groups=buildExamGroups(bank.map(q=>({...q,subject:'Abstract Reasoning'})),'Abstract Reasoning'),seen=new Set();for(let i=0;i<150;i++){let a=selectExact(groups,10,seen,()=>0.5);assert.equal(a.length,10);for(let q of a){assert.ok(!seen.has(q.id));seen.add(q.id);}}assert.equal(seen.size,1500);});
