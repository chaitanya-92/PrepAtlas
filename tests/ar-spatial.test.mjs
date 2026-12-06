import test from 'node:test';
import assert from 'node:assert/strict';
import {lessons,questions} from '../src/content/ar-spatial.mjs';
import {ar} from '../src/content/reasoning-air1.mjs';
import {questions as advanced} from '../src/content/ar-advanced.mjs';
import {buildExamGroups,selectExact} from '../src/content/cet-exam.mjs';
const decode=s=>s.split(' / ').map(r=>Array.from(r,x=>+(x==='■')));
const enc=g=>g.map(r=>r.map(x=>x?'■':'□').join('')).join(' / ');
const turn=g=>g[0].map((_,c)=>g.map(r=>r[c]).reverse());
const matches=(g,t,mode)=>{let forms=[t];if(mode==='rotate')forms.push(turn(t),turn(turn(t)),turn(turn(turn(t))));if(mode==='mirror')forms.push(t.map(r=>[...r].reverse()));let n=0;for(let r=0;r+t.length<=g.length;r++)for(let c=0;c+t[0].length<=g[0].length;c++)if(forms.some(f=>f.every((row,y)=>row.every((x,z)=>x===g[r+y][c+z]))))n++;return n;};
test('12 spatial concepts and 144 timed items; independent key verification',()=>{assert.equal(lessons.length,12);assert.equal(questions.length,144);const all=[...ar,...advanced,...questions];assert.equal(new Set(all.map(q=>q.id)).size,447);assert.equal(all.length,447);for(const l of lessons){assert.equal(questions.filter(q=>q.concept===l.concept.id).length,12);for(const k of ['example','variant','advanced','check'])assert.ok(l.concept.diagrams[k]);}
for(const q of questions){assert.equal(q.options.length,5,q.id);assert.equal(new Set(q.options).size,5,q.id);assert.ok(q.options.includes(q.answer));const v=q.verification;let expected;
if(v.kind==='fold'){let out=Array.from({length:v.n},()=>Array(v.n).fill(0));for(let r=0;r<v.n;r++)for(let c=0;c<v.n;c++){let y=r,x=c;if(v.variant===2){if(r>c){y=c;x=r;}}else{y=Math.min(r,v.n-1-r);x=Math.min(c,v.n-1-c);if(v.variant===1)x=Math.min(x,3-x);}if(v.p.some(([a,b])=>a===y&&b===x))out[r][c]=1;}expected=enc(out);}
else if(v.kind==='embed'){assert.deepEqual(q.options.filter(o=>matches(v.g,decode(o),v.mode)>0),[q.answer],q.id);continue;}
else if(v.kind==='count'){assert.equal(Number(q.answer),matches(v.g,v.t,v.mode),q.id);continue;}
else if(v.kind==='quadrant'){let [r,c]=[[0,0],[0,3],[3,3],[3,0]][(v.m+3)%4];expected=enc(turn(v.shown.slice(r,r+3).map(row=>row.slice(c,c+3))));}
else{let rest=v.g.map((r,y)=>r.map((x,c)=>+(x&&!v.p[y][c]&&!(v.kind==='threepiece'&&v.b[y][c]))));if(v.kind==='rotatepiece')for(let k=0;k<4-v.angle;k++)rest=turn(rest);expected=enc(rest);}
assert.equal(q.answer,expected,q.id);
}});
test('44 disjoint ten-question AR sectionals',()=>{const groups=buildExamGroups([...ar,...advanced,...questions].map(q=>({...q,subject:'Abstract Reasoning'})),'Abstract Reasoning');const seen=new Set();for(let i=0;i<44;i++){let a=selectExact(groups,10,seen,()=>0.5);assert.equal(a.length,10);for(const q of a){assert.ok(!seen.has(q.id));seen.add(q.id);}}assert.equal(seen.size,440);});
