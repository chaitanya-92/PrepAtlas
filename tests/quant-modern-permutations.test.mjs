import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>JSON.parse(readFileSync(new URL('../src/content/quant/'+p+'.json',import.meta.url),'utf8'));
const reference=(f,x)=>{const [a,b,c,v]=x;const fact=n=>{let z=1;for(let i=2;i<=n;i++)z*=i;return z;};
if(f===0)return [fact(a),fact(a)/fact(a-b),fact(a)/fact(b)][c];
if(f===1){let count=0;function visit(A,B,C){if(A+B+C===0){count++;return;}if(A)visit(A-1,B,C);if(B)visit(A,B-1,C);if(C)visit(A,B,C-1);}visit(a,b,c);return count;}
if(f===6)return c===0?2*fact(a)*fact(b):c===1?fact(a)*fact(b):0;
const n=a,variant=b;let count=0;
function walk(s,used){if(s.length===n){const pos=j=>s.indexOf(j),adj=(j,k)=>Math.abs(pos(j)-pos(k))===1,cyc=(j,k)=>adj(j,k)||Math.abs(pos(j)-pos(k))===n-1;let ok=false;
if(f===2)ok=variant===0?s[0]===0&&s[n-1]===1:variant===1?pos(0)<pos(1):pos(0)<pos(1)&&pos(1)<pos(2);
if(f===3)ok=variant===0?adj(0,1):variant===1?pos(1)===pos(0)+1&&pos(2)===pos(1)+1:adj(0,1)&&adj(2,3);
if(f===4)ok=!adj(0,1)&&(variant!==1||!adj(0,2)&&!adj(1,2));
if(f===5)ok=s[0]===0&&(variant===0|| (variant===1?cyc(0,1):!cyc(0,1)));
if(f===7){let k=s.filter((j,i)=>j===i).length;ok=variant===0?k===0:variant===1?k>=1:k===1;}
if(ok)count++;return;}for(let j=0;j<n;j++)if(!(used&(1<<j)))walk([...s,j],used|(1<<j));}
walk([],0);return count;};
test('Permutations: 80 MCQs and 112 reference checks',()=>{const cs=read('modern-permutations').flatMap(m=>m.concepts),qs=read('modern-permutations-practice'),rec=read('modern-permutations-verification'),slots=[0,0,0,0,0];assert.equal(cs.length,8);assert.equal(qs.length,80);for(const c of cs){const bank=qs.filter(q=>q.concept===c.id),r=rec.find(z=>z.id===c.id),a=[c.answer,c.variant.answer,c.advanced.answer,c.check.answer,...bank.map(q=>q.answer)];assert.equal(bank.length,10);r.inputs.forEach((x,i)=>assert.equal(reference(r.rule,x),Number(a[i])));for(const q of bank){assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));slots[q.options.indexOf(q.answer)]++;}}assert.deepEqual(slots,[16,16,16,16,16]);assert.ok(readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8').includes("makePart('Modern Mathematics','Permutations',2,quantModernPermutations"));});
