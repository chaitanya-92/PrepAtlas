import test from 'node:test';
import assert from 'node:assert/strict';
import {lessons,questions} from '../src/content/ar-orbit.mjs';
import {selectSpeedAR} from '../src/content/ar-speed-sectional.mjs';
import {ar} from '../src/content/reasoning-air1.mjs';
import {questions as advanced} from '../src/content/ar-advanced.mjs';
import {questions as spatial} from '../src/content/ar-spatial.mjs';
import {questions as geometry} from '../src/content/ar-geometry.mjs';
import {questions as transforms} from '../src/content/ar-transform.mjs';
import {questions as mixed} from '../src/content/ar-mixed.mjs';
function verify(questions){
 const assert=(ok,m)=>{if(!ok)throw Error(m)},mod=(a,n)=>((a%n)+n)%n,enc=a=>'orbit:'+a.join(','),decode=s=>s.slice(6).split(','),move=(a,n)=>{let out=Array(8);a.forEach((s,i)=>out[mod(i+n,8)]=s);return out;},apply=(a,j)=>move(a,[1,-1,2,-2][j%4]).map(s=>{if(s==='-')return s;let [t,z,f,r]=s,k=Math.floor(j/4);if(k===1)f=String(1-Number(f));if(k===2)z=String(3-Number(z));if(k===3&&t==='a')r=String(mod(Number(r)+1,4));return t+z+f+r;});
 const ends=(a,step)=>{let out=[];for(let j=0;j<8;j++){let before=a[mod(j-1,8)],after=a[mod(j+1,8)];if((before==='-')===(after==='-'))continue;if(step===1&&a[j]==='-'){let b=a.slice();b[j]=before==='-'?after:before;out.push({d:before==='-'?0:1,b});}if(step===-1&&a[j]!=='-'){let b=a.slice();b[j]='-';out.push({d:before==='-'?0:1,b});}}return out;};
 for(let q of questions){assert(q.options.length===5&&new Set(q.options).size===5&&q.options.includes(q.answer)&&q.options.every(o=>typeof o==='string'&&/^orbit:(?:-|[csdanmx][12][01][0-3])(?:,(?:-|[csdanmx][12][01][0-3])){7}$/.test(o)),q.id+' options');let v=q.verification,p=[];
 if(v.kind==='boundary'){let ds=[0,1].filter(d=>v.p.slice(1).every((a,i)=>ends(v.p[i],v.step).some(x=>x.d===d&&enc(x.b)===enc(a))));p=ds.flatMap(d=>ends(v.p[3],v.step).filter(x=>x.d===d).map(x=>enc(x.b)));}
 else if(v.kind==='series'){for(let j=0;j<16;j++)for(let k=0;k<16;k++){let a=v.p[0],ok=true;for(let t=1;t<6;t++){a=apply(a,t%2?j:k);if(enc(a)!==enc(v.p[t])){ok=false;break;}}if(ok)p.push(enc(apply(a,k)));}}
 else if(v.kind==='analogy'){for(let j=0;j<16;j++)if(enc(apply(v.a,j))===enc(v.c))p.push(enc(apply(v.b,j)));}
 else for(let o of q.options){let a=move(decode(o),v.n);if(v.shade)a=a.map(s=>s==='-'?s:s.slice(0,2)+(1-Number(s[2]))+s[3]);if(a.every((s,i)=>!(s!=='-'&&v.fixed[i]!=='-')&&(s==='-'?v.fixed[i]:s)===v.target[i]))p.push(o);}
 let result=[...new Set(p)];assert(result.length===1&&result[0]===q.answer,q.id+' expected '+result+' got '+q.answer);
 }
}
test('Ten orbit concepts, 200 timed items and independently verified keys',()=>{assert.equal(lessons.length,10);assert.equal(questions.length,200);for(let l of lessons){assert.equal(questions.filter(q=>q.concept===l.concept.id).length,20);for(let k of ['example','variant','advanced','check'])assert.ok(l.concept.diagrams[k]);}verify(questions);const all=[...ar,...advanced,...spatial,...geometry,...transforms,...mixed,...questions];assert.equal(all.length,1183);assert.equal(new Set(all.map(q=>q.id)).size,1183);});
test('Twenty strict unseen five-question speed drills',()=>{let seen=new Set();for(let i=0;i<20;i++){let a=selectSpeedAR(questions,seen,()=>0.5);assert.equal(a.length,5);assert.equal(new Set(a.map(q=>q.concept)).size,5);for(let q of a){assert.equal(q.expected,25);assert.ok(!seen.has(q.id));seen.add(q.id);}}assert.equal(seen.size,100);assert.equal(selectSpeedAR(questions,seen),null);});
