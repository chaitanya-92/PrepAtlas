import test from 'node:test';
import assert from 'node:assert/strict';
import {lessons,questions} from '../src/content/ar-transform.mjs';
import {ar} from '../src/content/reasoning-air1.mjs';
import {questions as advanced} from '../src/content/ar-advanced.mjs';
import {questions as spatial} from '../src/content/ar-spatial.mjs';
import {questions as geometry} from '../src/content/ar-geometry.mjs';
import {buildExamGroups,selectExact} from '../src/content/cet-exam.mjs';
function verify(questions){
 const assert=(b,m)=>{if(!b)throw Error(m)},mod=(a,n)=>((a%n)+n)%n,arr=n=>Array.from({length:n},(_,i)=>i),shape='·○●△▲□■◇◆',arrows='↑→↓←',decode=s=>s.slice(s.indexOf(':')+1).split(' / ').map(x=>Array.from(x)),enc=(g,p='shape:')=>p+g.map(r=>r.join('')).join(' / ');
 const transform=(g,j)=>{const n=g.length,m=g[0].length,out=Array.from({length:n},()=>Array(m));for(let r=0;r<n;r++)for(let c=0;c<m;c++){let y=r,x=c,v=g[r][c];switch(j){case 0:case 6:case 8:y=c;x=n-1-r;break;case 1:case 7:case 9:y=m-1-c;x=r;break;case 2:x=m-1-c;break;case 3:y=n-1-r;break;case 4:x=mod(c+1,m);break;case 5:y=mod(r+1,n);break;}if(j===8)x=mod(x+1,m);if(j===9)y=mod(y+1,n);let k=shape.indexOf(v);if(j<2&&k>0)v=shape[k%2?k+1:k-1];if(j>=2&&j<=5&&k>0)v=shape[1+mod(k+1,8)];if((j===6||j===7)&&arrows.includes(v))v=arrows[mod(arrows.indexOf(v)+(j===6?1:-1),4)];out[y][x]=v;}return out;};
 const valid=(g,k)=>{let n=g.length,m=g[0].length;if(k===4)return g.flat().filter(x=>'●▲■◆'.includes(x)).length===g.flat().filter(x=>'○△□◇'.includes(x)).length;for(let r=0;r<n;r++)for(let c=0;c<m;c++){let [y,x]=[[r,m-1-c],[n-1-r,c],[n-1-r,m-1-c],[c,r]][k];if(g[r][c]!==g[y][x])return false;}return true;};
 for(const q of questions){assert(q.options.length===5&&new Set(q.options).size===5&&q.options.includes(q.answer),q.id+' choices');const v=q.verification;let a;if(v.kind==='analogy'){let rules=v.family.filter(j=>enc(transform(v.a,j))===enc(v.c));let possible=[...new Set(rules.map(j=>enc(transform(v.b,j))))];assert(possible.length===1,q.id+' ambiguous');a=possible[0];}
 else if(v.kind==='class'){let odd=q.options.filter(o=>!valid(decode(o),v.rule));assert(odd.length===1,q.id+' odd ambiguity');a=odd[0];}
 else{let g=v.a,n=g.length,m=g[0].length,out=Array.from({length:v.mode==='D'?m:n},()=>Array(v.mode==='D'?n:m));for(let r=0;r<n;r++)for(let c=0;c<m;c++){let y=r,x=c,t=g[r][c];if(v.mode==='H'||v.mode==='AH'||v.mode==='HV')x=m-1-c;if(v.mode==='V'||v.mode==='AV'||v.mode==='HV')y=n-1-r;if(v.mode==='D'){y=c;x=r;}if(v.mode==='AH')t=({'→':'←','←':'→'}[t]||t);if(v.mode==='AV')t=({'↑':'↓','↓':'↑'}[t]||t);out[y][x]=t;}a=enc(out,v.p);}
 assert(a===q.answer,q.id+' wrong key');
 }
}
test('15 transformation concepts, 180 independently checked timed questions',()=>{assert.equal(lessons.length,15);assert.equal(questions.length,180);for(const l of lessons){assert.equal(questions.filter(q=>q.concept===l.concept.id).length,12);for(const k of ['example','variant','advanced','check'])assert.ok(l.concept.diagrams[k]);}verify(questions);});
test('783 unique AR items and 78 disjoint sectionals',()=>{const all=[...ar,...advanced,...spatial,...geometry,...questions];assert.equal(all.length,783);assert.equal(new Set(all.map(q=>q.id)).size,783);const groups=buildExamGroups(all.map(q=>({...q,subject:'Abstract Reasoning'})),'Abstract Reasoning'),seen=new Set();for(let i=0;i<78;i++){const a=selectExact(groups,10,seen,()=>0.5);assert.equal(a.length,10);for(const q of a){assert.ok(!seen.has(q.id));seen.add(q.id);}}assert.equal(seen.size,780);});
