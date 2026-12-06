import test from 'node:test';
import assert from 'node:assert/strict';
import {lessons,questions} from '../src/content/ar-advanced.mjs';
import {ar} from '../src/content/reasoning-air1.mjs';
import {buildExamGroups,selectExact} from '../src/content/cet-exam.mjs';
const decode=s=>s.split(' / ').map(r=>Array.from(r,x=>x==='■'?1:0));
const mask=m=>m.flat().reduce((a,x,i)=>a+x*2**i,0);
const transform=(n,j)=>{const m=Array.from({length:4},(_,r)=>Array.from({length:4},(_,c)=>(n>>>(4*r+c))&1));const z=Array.from({length:4},(_,r)=>Array.from({length:4},(_,c)=>{const v=[m[3-c][r],m[c][3-r],m[r][3-c],m[3-r][c],m[r][(c+3)%4],m[(r+3)%4][c]][Math.floor(j/2)];return j%2?1-v:v}));return mask(z)};
const predict=(start,j,k,len)=>{const p=[start];for(let n=0;n<len-1;n++)p.push(transform(p[n],n%2?k:j));return p};
const op=(a,b,j)=>{let n=0;for(let k=0;k<16;k++){let x=(a>>>k)&1,y=(b>>>k)&1;if([x||y,x&&y,x!==y][j])n+=2**k;}return n};
test('Eight advanced concepts and 96 distinct timed items; keys independently recomputed',()=>{
 assert.equal(lessons.length,8);assert.equal(questions.length,96);assert.equal(new Set([...ar,...questions].map(q=>q.id)).size,ar.length+questions.length);assert.equal(new Set(questions.map(q=>JSON.stringify(q.diagram.cells))).size,questions.length);
 for(const q of questions){assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));const v=q.verification;let correct;
 if(v.kind==='series'){const answers=new Set();for(let j=0;j<12;j++)for(let k=0;k<12;k++){if(v.alternating?j===k:j!==k)continue;const p=predict(v.panels[0],j,k,6);if(v.panels.every((x,i)=>i===v.missing||x===p[i]))answers.add(p[v.missing]);}assert.equal(answers.size,1,q.id);correct=[...answers][0];}
 else if(v.kind==='wrong'){const positions=new Set();for(let j=0;j<12;j++){let p=predict(v.panels[0],j,j,6),bad=p.map((x,i)=>x!==v.panels[i]?i:-1).filter(i=>i>=0);if(bad.length===1)positions.add(bad[0]+1);}assert.equal(positions.size,1,q.id);assert.equal(Number(q.answer),[...positions][0],q.id);continue;}
 else if(v.kind==='analogy'){const hits=new Set();for(let j=0;j<12;j++)if(transform(v.a,j)===v.c)hits.add(transform(v.b,j));assert.equal(hits.size,1,q.id);correct=[...hits][0];}
 else{const [r,c]=v.missing,p=v.p,hits=[];for(let j=0;j<3;j++){let ok=true;for(let k=0;k<3;k++){if(k!==r&&op(p[k][0],p[k][1],j)!==p[k][2])ok=false;if(k!==c&&op(p[0][k],p[1][k],j)!==p[2][k])ok=false;}if(ok)hits.push(j);}assert.equal(hits.length,1,q.id);correct=op(p[r][0],p[r][1],hits[0]);if(r===2)assert.equal(correct,op(p[0][c],p[1][c],hits[0]),q.id);}
 assert.equal(mask(decode(q.answer)),correct,q.id);assert.equal(q.diagram.cells.flat().filter(x=>x==='?').length,1,q.id);
 }
 for(const l of lessons){const c=l.concept;assert.ok(c.diagrams.example&&c.diagrams.variant&&c.diagrams.advanced&&c.diagrams.check);assert.equal(questions.filter(q=>q.concept===c.id).length,12);}
});
test('Combined AR supports thirty non-overlapping ten-question training sectionals',()=>{const bank=[...ar,...questions].map(q=>({...q,subject:'Abstract Reasoning'}));const groups=buildExamGroups(bank,'Abstract Reasoning');const used=new Set();for(let i=0;i<30;i++){const q=selectExact(groups,10,used,()=>0.5);assert.equal(q.length,10);for(const x of q){assert.ok(!used.has(x.id));used.add(x.id);}}assert.equal(used.size,300);});
