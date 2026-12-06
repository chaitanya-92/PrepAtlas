import test from 'node:test';
import assert from 'node:assert/strict';
import {lessons,questions} from '../src/content/ar-mixed.mjs';
import {ar} from '../src/content/reasoning-air1.mjs';
import {questions as advanced} from '../src/content/ar-advanced.mjs';
import {questions as spatial} from '../src/content/ar-spatial.mjs';
import {questions as geometry} from '../src/content/ar-geometry.mjs';
import {questions as transforms} from '../src/content/ar-transform.mjs';
import {selectMixedAR} from '../src/content/ar-mixed-sectional.mjs';
function verify(questions){
 const assert=(ok,m)=>{if(!ok)throw Error(m)},S='·○●□■◇◆',mod=(x,n)=>((x%n)+n)%n,enc=g=>'shape:'+g.map(r=>r.join('')).join(' / '),decode=s=>s.slice(6).split(' / ').map(r=>Array.from(r)),E=g=>g.map(r=>r.map(x=>x?'■':'□').join('')).join(' / '),rules=Array.from({length:24},(_,i)=>i);
 const transform=(g,j)=>Array.from({length:4},(_,r)=>Array.from({length:4},(_,c)=>{let [y,x]=[[3-c,r],[c,3-r],[r,3-c],[3-r,c],[3-r,3-c],[c,r],[r,mod(c-1,4)],[mod(r-1,4),c]][j%8],v=g[y][x],k=S.indexOf(v);return k===0||j<8?v:j<16?S[k%2?k+1:k-1]:S[1+mod(k+1,6)];}));
 const seq=(g,a,b,n)=>{let p=[g];for(let i=1;i<n;i++)p.push(transform(p[i-1],i%2?a:b));return p;};
 const prop=(g,k)=>{if(k<4)return enc(g)===enc(transform(g,[2,3,4,5][k]));let p=g.flat();return k===4?p.filter(x=>'●■◆'.includes(x)).length===p.filter(x=>'○□◇'.includes(x)).length:p.filter(x=>'○●'.includes(x)).length===p.filter(x=>'□■'.includes(x)).length;};
 const op=(a,b,j)=>a.map((r,y)=>r.map((x,z)=>j===0?+(x||b[y][z]):j===1?+(x&&b[y][z]):+(x!==b[y][z])));
 // Independent geometric verifier: intersect infinite lines using determinant equations, split each segment into adjacent vertices, then check straight-path connectivity.
 const tol=1e-6,eq=(a,b)=>Math.abs(a-b)<tol,same=(a,b)=>eq(a[0],b[0])&&eq(a[1],b[1]),det=(a,b,c)=>((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]));
 const on=(p,s)=>eq(det(s[0],s[1],p),0)&&p.every((x,k)=>x>=Math.min(s[0][k],s[1][k])-tol&&x<=Math.max(s[0][k],s[1][k])+tol);
 const geometry=(segments,target)=>{let pts=[];const add=p=>{if(!pts.some(q=>same(p,q)))pts.push(p);};segments.flat().forEach(add);
 let lines=segments.map(([p,q])=>[q[1]-p[1],p[0]-q[0],(q[1]-p[1])*p[0]+(p[0]-q[0])*p[1]]);
 for(let i=0;i<lines.length;i++)for(let j=i+1;j<lines.length;j++){let [a,b,c]=lines[i],[d,e,f]=lines[j],z=a*e-b*d;if(eq(z,0))continue;let p=[(c*e-b*f)/z,(a*f-c*d)/z];if(on(p,segments[i])&&on(p,segments[j]))add(p);}
 let adj=pts.map(()=>new Set());for(let s of segments){let ids=pts.map((p,i)=>on(p,s)?i:-1).filter(i=>i>=0).sort((i,j)=>pts[i][0]-pts[j][0]||pts[i][1]-pts[j][1]);for(let i=1;i<ids.length;i++){adj[ids[i]].add(ids[i-1]);adj[ids[i-1]].add(ids[i]);}}
 const linked=(i,j)=>{let a=pts[i],b=pts[j],seen=new Set([i]),todo=[i];while(todo.length){let k=todo.pop();if(k===j)return true;for(let u of adj[k])if(!seen.has(u)&&eq(det(a,b,pts[u]),0)){seen.add(u);todo.push(u);}}return false;};let link=pts.map((_,i)=>pts.map((_,j)=>i!==j&&linked(i,j))),n=pts.length,count=0;
 if(target===0){for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(link[i][j]&&link[j][k]&&link[k][i]&&!eq(det(pts[i],pts[j],pts[k]),0))count++;return count;}
 const dist=(i,j)=>pts[i].reduce((s,x,k)=>s+(x-pts[j][k])**2,0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)for(let l=k+1;l<n;l++){let ids=[i,j,k,l],pairs=[];for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)pairs.push([ids[a],ids[b],dist(ids[a],ids[b])]);pairs.sort((a,b)=>a[2]-b[2]);let d=pairs[0][2];if(d>tol&&pairs.slice(0,4).every(p=>eq(p[2],d)&&link[p[0]][p[1]])&&pairs.slice(4).every(p=>eq(p[2],2*d)))count++;}return count;};
 for(let q of questions){assert(q.options.length===5&&new Set(q.options).size===5&&q.options.includes(q.answer),q.id+' choices');let v=q.verification,a;
 if(v.kind==='series'){let p=new Set();for(let j of rules)for(let k of rules){let x=seq(v.panels[0],j,k,v.panels.length);if(v.panels.every((g,i)=>i===v.missing||enc(g)===enc(x[i])))p.add(enc(x[v.missing]));}assert(p.size===1,q.id+' ambiguous series');a=[...p][0];}
 else if(v.kind==='analogy'){let p=new Set(rules.filter(j=>enc(transform(v.a,j))===enc(v.c)).map(j=>enc(transform(v.b,j))));assert(p.size===1,q.id+' ambiguous analogy');a=[...p][0];}
 else if(v.kind==='matrix'){let possible=[];for(let j=0;j<3;j++){let ok=true;for(let i=0;i<3;i++){if(i!==v.r&&E(op(v.p[i][0],v.p[i][1],j))!==E(v.p[i][2]))ok=false;if(i!==v.col&&E(op(v.p[0][i],v.p[1][i],j))!==E(v.p[2][i]))ok=false;}if(ok)possible.push(j);}assert(possible.length===1,q.id+' matrix');a=E(op(v.p[v.r][0],v.p[v.r][1],possible[0]));}
 else if(v.kind==='odd'){let p=new Set();for(let j=0;j<6;j++){let fail=q.options.filter(o=>!prop(decode(o),j));if(fail.length===1)p.add(fail[0]);}assert(p.size===1,q.id+' odd');a=[...p][0];}
 else a=String(geometry(v.segments,v.target));
 assert(a===q.answer,q.id+' expected '+a+' got '+q.answer);
 }
}
test('200 mixed questions, ten concepts and independent key checks',()=>{assert.equal(lessons.length,10);assert.equal(questions.length,200);for(const c of lessons){assert.equal(questions.filter(q=>q.concept===c.concept.id).length,20);for(const k of ['example','variant','advanced','check'])assert.ok(c.concept.diagrams[k]);}verify(questions);const all=[...ar,...advanced,...spatial,...geometry,...transforms,...questions];assert.equal(all.length,983);assert.equal(new Set(all.map(q=>q.id)).size,983);});
test('Twenty balanced strict-unseen sectionals, no repeat and no fallback',()=>{const seen=new Set();for(let i=0;i<20;i++){const a=selectMixedAR(questions,seen,()=>0.5);assert.equal(a.length,10);assert.equal(new Set(a.map(q=>q.concept)).size,10);for(const q of a){assert.ok(!seen.has(q.id));seen.add(q.id);}}assert.equal(seen.size,200);assert.equal(selectMixedAR(questions,seen,()=>0.5),null);const exhausted=new Set(questions.filter(q=>q.concept===questions[0].concept).map(q=>q.id));assert.equal(selectMixedAR(questions,exhausted),null);});
